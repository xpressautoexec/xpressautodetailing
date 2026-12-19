import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { FIELDD_KEEP, TRAINING, fielddUrl } from "@/data/pricing";

/** Pages with booking buttons, rendered the way the prerender renders them. */
const ROUTES = [
  "/",
  "/detailing",
  "/auto-detailing",
  "/ceramic-coating",
  "/paint-correction",
  "/paint-protection-film",
  "/windshield-ppf",
  "/headlight-restoration",
  "/rv-trailer",
  "/rv-trailer/ppf",
  "/fleet",
  "/xpress-pass",
  "/training",
  "/training/ppf-installation",
  "/gift-cards",
  "/lp/interior-detailing",
];

/** Fieldd links allowed to stay: the keep-list courses. */
const KEEP_URLS = TRAINING.filter((c) => FIELDD_KEEP[`training:${c.id}`] && c.book).map((c) => fielddUrl(c.book!));

const anchors = (html: string) => [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1]?.replace(/&amp;/g, "&");

describe("rendered booking links", () => {
  it.each(ROUTES)("%s has no Fieldd booking link outside the keep-list, and every hub button has a valid fallback", async (route) => {
    const { html } = await render(route);
    expect(html.length).toBeGreaterThan(500);
    for (const a of anchors(html)) {
      const href = attr(a, "href") ?? "";
      if (/fieldd/i.test(href)) expect(KEEP_URLS, `${route}: ${href}`).toContain(href);
      const mode = attr(a, "data-xpress-book");
      if (mode) {
        expect(["popup", "sidebar"]).toContain(mode);
        const url = new URL(href);
        expect(url.origin).toBe("https://xpresshub-ochre.vercel.app");
        expect(url.pathname).toBe("/book");
        if (url.searchParams.get("service")) expect(attr(a, "data-service")).toBe(url.searchParams.get("service"));
      }
    }
    expect(html).not.toMatch(/xpressauto\.fieldd\.co\/gift-cards/);
  }, 30_000);
});

import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { FIELDD_KEEP, TRAINING, TRAINING_PRO, fielddUrl } from "@/data/pricing";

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

  const courseLinks = (html: string) => anchors(html).filter((a) => (attr(a, "href") ?? "").includes("/book/course"));

  it.each(["/training", "/training/ppf-installation"])("%s course buttons are same-tab hub course links with no promo code", async (route) => {
    const { html } = await render(route);
    const links = courseLinks(html);
    expect(links.length).toBeGreaterThan(0);
    for (const a of links) {
      const url = new URL(attr(a, "href")!);
      expect(url.origin).toBe("https://xpresshub-ochre.vercel.app");
      expect(url.pathname).toBe("/book/course");
      expect(attr(a, "data-xpress-course")).toBe(url.searchParams.get("course"));
      expect(attr(a, "data-xpress-book")).toBeUndefined();
      expect(attr(a, "target")).toBeUndefined();
      expect(url.searchParams.has("promo")).toBe(false);
    }
    expect(html).not.toMatch(/TRAINING10/);
    expect(html).not.toMatch(/fieldd/i);
  }, 30_000);

  it("/training links every course and the Pro Path; the PPF page links the PPF course", async () => {
    const ids = (html: string) => new Set(courseLinks(html).map((a) => attr(a, "data-xpress-course")));
    expect([...ids((await render("/training")).html)].sort()).toEqual([...TRAINING, TRAINING_PRO].map((c) => c.hubCourse).sort());
    expect([...ids((await render("/training/ppf-installation")).html)]).toEqual(["course-ppf"]);
  }, 30_000);
});

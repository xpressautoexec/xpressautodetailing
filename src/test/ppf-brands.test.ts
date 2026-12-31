import { describe, expect, it } from "vitest";
import { CAR_PPF, carPpfBrandPrice } from "@/data/pricing";
import { COMPARE_ROWS, FINDER_QUESTIONS, FINDER_WEIGHTS, PPF_BRANDS, PRIORITIES, productById, runFinder, type FinderAnswers } from "@/data/ppf-brands";

const pick = (a: FinderAnswers) => {
  const r = runFinder(a);
  return { brands: r.brands.map((b) => b.brand.id), products: r.brands.map((b) => b.product.id), r };
};

describe("PPF brand catalogue", () => {
  it("only claims installer authorization for SunTek", () => {
    expect(PPF_BRANDS.filter((b) => b.authorized).map((b) => b.id)).toEqual(["suntek"]);
  });

  it("prices every package The Vault < SunTek < STEK in every size", () => {
    for (const p of CAR_PPF)
      for (const size of ["car", "suv", "truck"] as const) {
        const [v, s, k] = (["vault", "suntek", "stek"] as const).map((b) => carPpfBrandPrice(b, p, size));
        expect(v, `${p.id}/${size}`).toBeLessThan(s);
        expect(s, `${p.id}/${size}`).toBeLessThan(k);
      }
  });

  it("keeps supplier names and model codes out of customer-facing data", () => {
    expect(JSON.stringify({ PPF_BRANDS, COMPARE_ROWS, PRIORITIES })).not.toMatch(/transformod|yb\d{3}/i);
  });

  it("gives every comparison row a value for all three brands", () => {
    for (const r of COMPARE_ROWS) for (const b of PPF_BRANDS) expect(r.values[b.id], `${r.id}/${b.id}`).toBeTruthy();
  });

  it("points priorities and finder weights at things that exist", () => {
    for (const p of PRIORITIES) for (const id of p.products) expect(productById(id), id).toBeTruthy();
    for (const [q, opts] of Object.entries(FINDER_WEIGHTS)) {
      const question = FINDER_QUESTIONS.find((x) => x.id === q);
      expect(question, q).toBeTruthy();
      for (const o of Object.keys(opts)) expect(question!.options.some((x) => x.id === o), `${q}/${o}`).toBe(true);
    }
  });
});

describe("film finder", () => {
  it("budget full-body protection: The Vault", () => {
    const { brands, products } = pick({ vehicle: ["sedan"], use: ["city"], keep: ["3to5"], matters: ["afford", "coverage"], finish: ["gloss"], coverage: ["full-vehicle"], budget: ["2to5"] });
    expect(brands[0]).toBe("vault");
    expect(products[0]).toBe("vault-clear");
  });

  it("new daily driver: SunTek Ultra", () => {
    const { brands, products } = pick({ vehicle: ["suv"], use: ["mixed"], keep: ["5to8"], matters: [], finish: ["gloss"], coverage: ["full-front"], budget: ["2to5"] });
    expect(brands).toEqual(["suntek"]);
    expect(products).toEqual(["suntek-ultra"]);
  });

  it("gravel and highway commuter: SunTek Ultra Defense with a Track suggestion", () => {
    const { brands, products, r } = pick({ vehicle: ["pickup"], use: ["gravel"], keep: ["8plus"], matters: ["protect"], finish: ["gloss"], coverage: ["unsure"], budget: ["2to5"] });
    expect(brands[0]).toBe("suntek");
    expect(products[0]).toBe("suntek-ultra-defense");
    expect(r.coverage).toMatchObject({ id: "track-pack", suggested: true });
    expect(r.prices.suntek).toBeGreaterThan(0);
  });

  it("long-term owner who wants easy washing: SunTek Reaction", () => {
    const { brands, products } = pick({ vehicle: ["sedan"], use: ["highway"], keep: ["8plus"], matters: ["easy", "warranty"], finish: ["gloss"], coverage: ["full-front"], budget: ["2to5"] });
    expect(brands[0]).toBe("suntek");
    expect(products[0]).toBe("suntek-reaction");
  });

  it("luxury vehicle that puts appearance first: STEK DYNOshield", () => {
    const { brands, products, r } = pick({ vehicle: ["luxury"], use: ["weekend"], keep: ["5to8"], matters: ["appearance", "premium"], finish: ["enhanced"], coverage: ["full-front"], budget: ["flex"] });
    expect(brands).toEqual(["stek"]);
    expect(products).toEqual(["stek-dynoshield"]);
    expect(r.prices.stek).toBeGreaterThan(r.prices.suntek!);
  });

  it("colour change shows The Vault and STEK side by side", () => {
    const { brands, products } = pick({ vehicle: ["coupe"], use: ["weekend"], keep: ["unsure"], matters: ["colour"], finish: ["colour"], coverage: ["full-vehicle"], budget: ["2to5"] });
    expect([...brands].sort()).toEqual(["stek", "vault"]);
    expect([...products].sort()).toEqual(["stek-colour", "vault-colour"]);
  });

  it("gives no price for an exotic", () => {
    const { r } = pick({ vehicle: ["exotic"], use: ["weekend"], keep: ["8plus"], matters: ["premium"], finish: ["gloss"], coverage: ["full-vehicle"], budget: ["flex"] });
    expect(r.prices.suntek).toBeNull();
    expect(r.prices.stek).toBeNull();
  });
});

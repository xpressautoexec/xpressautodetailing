import { describe, expect, it } from "vitest";
import { GIFT_CARD_BONUS, GIFT_CARD_TIERS, giftCardBonusFor } from "@/data/pricing";

describe("holiday gift-card bonus", () => {
  it("gives a single $50 bonus for purchases of $250 or more", () => {
    expect(GIFT_CARD_BONUS.tiers).toEqual([{ min: 250, bonus: 50 }]);
    expect(giftCardBonusFor(249.99)).toBe(0);
    for (const amount of [250, 300, 350, 500, 1000]) {
      expect(giftCardBonusFor(amount)).toBe(50);
    }
  });

  it("preserves the deadline and preset amounts", () => {
    expect(GIFT_CARD_BONUS.deadline).toBe(Date.parse("2026-12-25T06:59:59Z"));
    expect(GIFT_CARD_TIERS).toEqual([100, 150, 250, 500]);
  });
});
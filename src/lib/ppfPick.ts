import { trackEvent } from "@/lib/tracking";

/**
 * The film a visitor picked on the brand comparison page (from a brand card, the comparison
 * table or the film finder), carried into the quote form so they do not answer twice.
 * Kept in localStorage for a day; nothing here identifies the person.
 */
const KEY = "xp_ppf_pick_v1";
const MAX_AGE_MS = 24 * 3600e3;
export const PPF_PICK_EVENT = "xp:ppf-pick";

export type PpfPick = {
  /** Brand name as shown to the customer, or "Not sure, help me choose". */
  film?: string;
  product?: string;
  finish?: string;
  coverage?: string;
  /** One-line summary of film finder answers, for the person writing the quote. */
  finder?: string;
  at?: number;
};

export const savePpfPick = (pick: PpfPick, via: string) => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...pick, at: Date.now() }));
    window.dispatchEvent(new Event(PPF_PICK_EVENT));
  } catch {
    /* storage unavailable: the quote form simply starts empty */
  }
  trackEvent("ppf_selection", { via, film: pick.film, product: pick.product, finish: pick.finish, coverage: pick.coverage });
};

export const readPpfPick = (): PpfPick | null => {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? "null") as PpfPick | null;
    return p && Date.now() - (p.at ?? 0) <= MAX_AGE_MS ? p : null;
  } catch {
    return null;
  }
};

/** Lines added to the quote's notes so the selection reaches the lead email and CRM. */
export const ppfPickLines = (p: PpfPick) =>
  [
    p.film && `Film preference: ${p.film}`,
    p.product && `Film product: ${p.product}`,
    p.finish && `Finish: ${p.finish}`,
    p.coverage && `Coverage: ${p.coverage}`,
    p.finder && `Film finder: ${p.finder}`,
  ].filter(Boolean) as string[];

/** Scrolls to the quote form on this page and carries the chosen film into it. */
export const quoteWith = (brand: { name: string }, via: string, extra: Omit<PpfPick, "film" | "at"> = {}) => {
  savePpfPick({ film: brand.name, ...extra }, via);
  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

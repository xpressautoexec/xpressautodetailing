import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Per-visit state shared by the header, the mobile bar, the finder sheet and the 3-minute offer:
 * which overlay is open (only one may be on screen at a time), the last package the visitor
 * chose to book, and whether they have already pressed a Book button this visit.
 */

const LAST_PKG = "xp_last_pkg";
const BOOK_CLICKED = "xp_book_clicked";

type Overlay = "finder" | "offer";
const open = new Set<Overlay>();
const listeners = new Set<() => void>();
let version = 0;
const emit = () => {
  version++;
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const setOverlay = (name: Overlay, on: boolean) => {
  const had = open.has(name);
  if (on) open.add(name);
  else open.delete(name);
  if (had !== on) emit();
};
export const overlayOpen = (name?: Overlay) => (name ? open.has(name) : open.size > 0);

/** Re-renders when the finder sheet or the offer opens or closes. */
export const useOverlays = () => {
  useSyncExternalStore(subscribe, () => version, () => 0);
  return { finder: open.has("finder"), offer: open.has("offer"), any: open.size > 0 };
};

/** The hub embed kit's booking window (div.xpb-backdrop[data-open="1"], appended to <body>). */
export const bookingModalOpen = () =>
  typeof document !== "undefined" && !!document.querySelector('.xpb-backdrop[data-open="1"]');

/** True while the hub booking window is open. */
export const useBookingModalOpen = () => {
  const [isOpen, setOpen] = useState(false);
  useEffect(() => {
    const check = () => setOpen(bookingModalOpen());
    check();
    const mo = new MutationObserver(check);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-open"] });
    return () => mo.disconnect();
  }, []);
  return isOpen;
};

export type LastPackage = { href: string; service?: string; size?: string; name?: string; path: string; at: number };

const read = <T,>(key: string): T | null => {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
};
const write = (key: string, value: unknown) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: the visit just isn't remembered */
  }
};

/** Called for every hub booking open (card, header, mobile bar, offer). */
export const recordBookClick = (href: string, name?: string) => {
  let service: string | undefined;
  let size: string | undefined;
  try {
    const q = new URL(href).searchParams;
    service = q.get("service") ?? undefined;
    size = q.get("size") ?? undefined;
  } catch {
    /* not a URL */
  }
  write(BOOK_CLICKED, true);
  if (service) write(LAST_PKG, { href, service, size, name, path: window.location.pathname, at: Date.now() });
};

export const lastPackage = () => read<LastPackage>(LAST_PKG);
export const bookClickedThisVisit = () => read<boolean>(BOOK_CLICKED) === true;

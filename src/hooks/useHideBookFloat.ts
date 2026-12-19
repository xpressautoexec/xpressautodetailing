import { useEffect } from "react";

/** Hides the hub embed's floating "Book now" button while the calling page is mounted. */
export const useHideBookFloat = () => {
  useEffect(() => {
    document.body.setAttribute("data-hide-book-float", "");
    return () => document.body.removeAttribute("data-hide-book-float");
  }, []);
};

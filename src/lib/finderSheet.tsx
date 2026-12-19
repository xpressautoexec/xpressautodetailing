import { createContext, lazy, Suspense, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import SiteModal from "@/components/site/SiteModal";
import { setOverlay } from "@/lib/visit";
import { trackEvent } from "@/lib/tracking";

const PackageFinder = lazy(() => import("@/components/home/PackageFinder"));

const FinderContext = createContext<{ open: (cta?: string) => void }>({ open: () => undefined });

/**
 * "Find your package" from anywhere: on the home page it scrolls to the finder section (#price);
 * on every other page it opens the same finder in a sheet.
 */
export const FinderProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOverlay("finder", isOpen), [isOpen]);
  useEffect(() => setOpen(false), [pathname]);

  const open = useCallback(
    (cta = "unknown") => {
      trackEvent("finder_open", { cta });
      const section = pathname === "/" ? document.getElementById("price") : null;
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      setOpen(true);
    },
    [pathname],
  );

  return (
    <FinderContext.Provider value={{ open }}>
      {children}
      <SiteModal
        open={isOpen}
        onOpenChange={setOpen}
        size="lg"
        tall
        eyebrow="Find your package"
        title="See your price now"
        description="Tell us what you drive and what it needs. We'll show you the right package and its price for your vehicle."
      >
        {isOpen && (
          <Suspense fallback={<div className="min-h-[320px]" />}>
            <PackageFinder inSheet onDone={() => setOpen(false)} />
          </Suspense>
        )}
      </SiteModal>
    </FinderContext.Provider>
  );
};

export const useFinder = () => useContext(FinderContext);

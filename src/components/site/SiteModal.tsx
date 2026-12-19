import type { ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

/**
 * The site's one modal shell (package finder sheet, 3-minute offer): a centered card on desktop,
 * a bottom sheet on phones. Portaled to <body>, so it re-applies the .main-site theme scope.
 */
const SiteModal = ({
  open,
  onOpenChange,
  title,
  description,
  eyebrow,
  children,
  size = "md",
  tall = false,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  children: ReactNode;
  /** md = ~420px (offer), lg = ~720px (finder). */
  size?: "md" | "lg";
  /** Full-height sheet on phones (finder). */
  tall?: boolean;
}) => (
  <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
    <DialogPrimitive.Portal>
      <div className="main-site">
        <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-ink/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className={`fixed inset-x-0 bottom-0 z-[71] flex flex-col overflow-hidden rounded-t-[20px] border border-line bg-canvas shadow-[0_24px_60px_-20px_hsl(var(--ink)/0.45)] duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-8 sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-[calc(100%-2rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-card sm:data-[state=open]:slide-in-from-bottom-0 sm:data-[state=open]:zoom-in-95 ${
            size === "lg" ? "sm:max-w-[720px]" : "sm:max-w-[420px]"
          } ${tall ? "top-[calc(env(safe-area-inset-top)+0.75rem)] sm:max-h-[88vh]" : "max-h-[92vh] sm:max-h-[88vh]"}`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 pb-4 pt-5 sm:px-7">
            <div>
              {eyebrow && <p className="eyebrow">{eyebrow}</p>}
              <DialogPrimitive.Title className="mt-1 font-heading text-2xl font-bold leading-tight text-ink">
                {title}
              </DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description className="mt-1.5 text-sm leading-relaxed text-ink-2">
                  {description}
                </DialogPrimitive.Description>
              ) : (
                <DialogPrimitive.Description className="sr-only">{title}</DialogPrimitive.Description>
              )}
            </div>
            <DialogPrimitive.Close
              aria-label="Close"
              className="-mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-ink transition-colors hover:bg-tint hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-5 sm:px-7 sm:pb-7">
            {children}
          </div>
        </DialogPrimitive.Content>
      </div>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
);

export default SiteModal;

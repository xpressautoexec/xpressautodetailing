import { useId } from "react";
import { Camera, X } from "lucide-react";
import { MAX_PHOTOS, type useQuotePhotos } from "@/hooks/useQuotePhotos";

export function QuotePhotos({ picker, disabled, help = "A few photos help us assess your project." }: {
  picker: ReturnType<typeof useQuotePhotos>;
  disabled: boolean;
  help?: string;
}) {
  const uid = useId();
  const { photos, fileRef, addPhotos, removePhoto } = picker;
  return (
    <div>
      <p className="block text-sm font-semibold text-ink">Photos <span className="font-normal text-muted-ink">(optional)</span></p>
      <p className="mt-0.5 text-sm text-muted-ink">{help} Up to {MAX_PHOTOS} photos, 15 MB each.</p>
      <input disabled={disabled} ref={fileRef} id={`${uid}-photos`} type="file" accept="image/*,.heic,.heif" multiple onChange={(e) => addPhotos(e.target.files)} className="peer sr-only" />
      <div className="mt-3 grid rounded-md peer-focus-visible:ring-2 peer-focus-visible:ring-action grid-cols-3 gap-2 sm:grid-cols-6">
        {photos.map((p, i) => (
          <div key={p.url} className="relative aspect-square overflow-hidden rounded-md border border-line bg-tint">
            <img src={p.url} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
            <button type="button" disabled={disabled} onClick={() => removePhoto(i)} aria-label={`Remove photo ${i + 1}`} className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/80 text-primary-foreground">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
        {photos.length < MAX_PHOTOS && (
          <label htmlFor={`${uid}-photos`} className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-md border border-dashed border-ink/25 bg-tint text-xs font-semibold text-ink-2 hover:border-electric hover:text-electric">
            <Camera className="h-5 w-5" aria-hidden="true" />
            {photos.length ? "Add more" : "Add photos"}
          </label>
        )}
      </div>
    </div>
  );
}

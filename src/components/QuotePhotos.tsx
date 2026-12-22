import { useEffect, useId, useRef, useState } from "react";
import { Camera, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MAX_PHOTOS = 6;
const MAX_EDGE = 1800;
const MAX_RAW_BYTES = 15 * 1024 * 1024;
export const quoteId = () => {
  try {
    return crypto.randomUUID();
  } catch {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
  }
};

export const shrink = async (file: File): Promise<{ blob: Blob; ext: string; type: string }> => {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", 0.82));
    if (blob) return { blob, ext: "jpg", type: "image/jpeg" };
  } catch {
    /* e.g. HEIC outside Safari: send the original */
  }
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().slice(0, 5);
  return { blob: file, ext, type: file.type || "image/jpeg" };
};

export function useQuotePhotos() {
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const photosRef = useRef(photos);
  photosRef.current = photos;
  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  const addPhotos = (list: FileList | null) => {
    if (!list) return;
    const room = MAX_PHOTOS - photos.length;
    const picked = Array.from(list)
      .filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name))
      .filter((f) => f.size <= MAX_RAW_BYTES);
    if (picked.length < list.length) toast({ title: "Choose image files up to 15 MB each. Some files were skipped." });
    if (picked.length > room) toast({ title: `Up to ${MAX_PHOTOS} photos. We kept the first ${room}.` });
    setPhotos((p) => [...p, ...picked.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }))]);
    if (fileRef.current) fileRef.current.value = "";
  };
  const removePhoto = (i: number) =>
    setPhotos((p) => {
      URL.revokeObjectURL(p[i].url);
      return p.filter((_, j) => j !== i);
    });

  return { photos, fileRef, addPhotos, removePhoto };
}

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

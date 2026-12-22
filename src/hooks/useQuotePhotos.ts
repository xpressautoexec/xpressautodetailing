import { useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const MAX_PHOTOS = 6;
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

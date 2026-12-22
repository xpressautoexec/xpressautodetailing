import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Undo2 } from "lucide-react";
import bmw from "@/assets/ppf/coverage-full.webp";
import audi from "@/assets/ppf/suv/coverage-full.webp";
import ford from "@/assets/ppf/truck/coverage-full.webp";
import ferrari from "@/assets/ppf/exotic/coverage-full.webp";
import { preparePreview, type Finish } from "./paint";

export const cars = [
  { name: "BMW M4", image: bmw, glass: "M126 60 Q166 19 188 18 Q233 13 288 17 L278 61 Z M27 114L33 95L60 109L52 119Z M151 110L237 94L246 99L225 117L174 122Z" },
  { name: "Audi RS Q8", image: audi, glass: "M119 68 Q145 41 164 31 Q222 22 269 27 L250 68Z M151 94L216 88L209 104L170 107Z M40 105L48 90L65 95L53 106Z" },
  { name: "Ford F-150", image: ford, glass: "M99 74 Q129 45 151 40 L217 39 L194 72Z M108 93L147 92L139 125L108 125Z M110 138L137 137L134 149L110 149Z" },
  { name: "Ferrari 458", image: ferrari, glass: "M123 72 Q168 21 266 35 L256 74Z M155 119L215 82L225 82L173 119Z M35 110L53 89L55 101Z" },
];

type Stroke = { size: number; points: [number, number][] };
type Props = { car: typeof cars[number]; photo?: string; hex: string; finish: Finish };

export default function VehiclePreview({ car, photo, hex, finish }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [render, setRender] = useState<ReturnType<typeof preparePreview>>();
  const [failed, setFailed] = useState(false);
  const [size, setSize] = useState(7);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [mask, setMask] = useState<ImageData>();
  const drawing = useRef(false);
  const src = photo || car.image;

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const el = canvas.current;
      const ctx = el?.getContext("2d", { willReadFrequently: true });
      if (!el || !ctx) return setFailed(true);
      const scale = Math.min(1, 1122 / Math.max(image.width, image.height));
      el.width = Math.round(image.width * scale);
      el.height = Math.round(image.height * scale);
      ctx.drawImage(image, 0, 0, el.width, el.height);
      const draw = preparePreview(ctx, photo ? undefined : car.glass);
      setRender(() => draw);
    };
    image.onerror = () => setFailed(true);
    image.src = src;
    return () => { image.onload = null; image.onerror = null; };
  }, [src, car.glass, photo]);

  useEffect(() => {
    if (!photo || !render || !canvas.current) return;
    const id = requestAnimationFrame(() => {
      const el = document.createElement("canvas");
      el.width = canvas.current!.width;
      el.height = canvas.current!.height;
      const ctx = el.getContext("2d")!;
      ctx.lineCap = ctx.lineJoin = "round";
      for (const stroke of strokes) {
        ctx.lineWidth = el.width * stroke.size / 100;
        ctx.beginPath();
        ctx.moveTo(...stroke.points[0]);
        for (const point of stroke.points) ctx.lineTo(...point);
        ctx.stroke();
      }
      setMask(ctx.getImageData(0, 0, el.width, el.height));
    });
    return () => cancelAnimationFrame(id);
  }, [strokes, render, photo]);

  useEffect(() => {
    if (!render) return;
    const id = requestAnimationFrame(() => render(hex, finish, mask));
    return () => cancelAnimationFrame(id);
  }, [render, hex, finish, mask]);

  const draw = (e: PointerEvent<HTMLCanvasElement>, start: boolean) => {
    if (!photo || !render || !e.isPrimary) return;
    if (start) {
      e.currentTarget.setPointerCapture(e.pointerId);
      drawing.current = true;
    }
    if (!drawing.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const point: [number, number] = [
      (e.clientX - rect.left) * e.currentTarget.width / rect.width,
      (e.clientY - rect.top) * e.currentTarget.height / rect.height,
    ];
    setStrokes(previous => {
      if (start || !previous.length) return [...previous, { size, points: [point] }];
      const last = previous[previous.length - 1];
      return [...previous.slice(0, -1), { ...last, points: [...last.points, point] }];
    });
  };

  return (
    <div>
      {photo && (
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
          <label className="flex items-center gap-2">Brush size
            <input type="range" min={1} max={18} value={size} className="w-24 accent-action" onChange={e => setSize(+e.target.value)} />
          </label>
          <button type="button" disabled={!strokes.length} onClick={() => setStrokes(s => s.slice(0, -1))} className="flex min-h-10 items-center gap-1 font-semibold text-action disabled:opacity-50"><Undo2 size={16} />Undo</button>
        </div>
      )}
      {failed && <p role="alert">Preview unavailable. Try a JPEG or choose another vehicle.</p>}
      <canvas ref={canvas} width={1122} height={580} role="img" aria-label={`${photo ? "Your photo" : car.name} in ${finish} ${hex}`}
        className={`mx-auto block h-auto max-h-[430px] max-w-full rounded-lg ${photo ? "w-auto cursor-crosshair touch-none" : "w-full"}`}
        onPointerDown={e => draw(e, true)} onPointerMove={e => draw(e, false)}
        onLostPointerCapture={() => { drawing.current = false; }} />
    </div>
  );
}

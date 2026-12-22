import { useEffect, useState, type PointerEvent } from "react";
import { ArrowDown, Camera, RotateCcw, Sun } from "lucide-react";
import { COLOUR_GUIDE } from "@/data/copy";
import { Section, SectionHeading } from "@/components/site/Section";
import QuoteLink from "@/components/site/QuoteLink";
import VehiclePreview, { cars } from "./VehiclePreview";
import { hexShade, readShade, type Finish, type Shade } from "./paint";

export const initialDesign = { shade: readShade("#861531"), finish: "Gloss" as Finish, coverage: "Discuss coverage" };
export type Design = typeof initialDesign;
const swatches = [...COLOUR_GUIDE.options, { label: "Pearl white", hex: "#f5f4ed" }, { label: "Onyx", hex: "#20232b" }];

export const shadeName = (hex: string) => swatches.find(s => s.hex === hex.toLowerCase())?.label;
const style = "min-h-11 rounded-full border px-3 text-sm font-semibold transition-colors ";
const option = (active: boolean) => style + (active ? "border-action bg-action text-primary-foreground" : "border-line bg-canvas text-ink hover:border-action");

function Wheel({ shade, change }: { shade: Shade; change: (shade: Shade) => void }) {
  const angle = shade.hue * Math.PI / 180;
  const point = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = 2 * (e.clientX - rect.left) / rect.width - 1;
    const y = 2 * (e.clientY - rect.top) / rect.height - 1;
    change({ ...shade, hue: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, saturation: Math.min(1, Math.hypot(x, y)) });
  };
  return (
    <div className="flex items-center justify-center gap-6 py-1">
      <div className="relative aspect-square w-[61%] max-w-[202px] touch-none cursor-crosshair rounded-full"
        data-colour-wheel aria-hidden="true"
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); point(e); }}
        onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) point(e); }}>
        <div className="pointer-events-none absolute inset-0 rounded-full" style={{
          background: "radial-gradient(circle closest-side, white, transparent), conic-gradient(red, yellow, lime, cyan, blue, magenta, red)",
          filter: `brightness(${Math.max(0.35, shade.value)})`,
        }} />
        <span className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-canvas shadow-lg ring-1 ring-ink/50"
          style={{ left: (50 + 50 * shade.saturation * Math.sin(angle)) + "%", top: (50 - 50 * shade.saturation * Math.cos(angle)) + "%", backgroundColor: hexShade(shade) }} />
      </div>
      <div className="flex flex-col items-center gap-2">
        <Sun size={18} aria-hidden="true" />
        <input type="range" min={0} max={100} value={Math.round(shade.value * 100)} aria-label="Brightness"
          style={{ writingMode: "vertical-lr", direction: "rtl" }} className="h-32 w-7 cursor-pointer accent-action"
          onChange={e => change({ ...shade, value: +e.target.value / 100 })} />
        <span className="text-xs font-semibold">{Math.round(shade.value * 100)}%</span>
      </div>
    </div>
  );
}

export default function ColourStudio({ design, update }: { design: Design; update: (design: Design) => void }) {
  const [car, setCar] = useState(cars[0]);
  const [photo, setPhoto] = useState<string>();
  const [error, setError] = useState("");
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);
  const { shade, finish, coverage } = design;
  const hex = hexShade(shade);
  const pick = (shade: Shade) => update({ ...design, shade });
  return (
    <Section id="designer">
      <SectionHeading eyebrow="Colour studio" title={COLOUR_GUIDE.studio} intro={COLOUR_GUIDE.studioIntro} />
      <div className="grid overflow-hidden rounded-card border border-line bg-tint text-ink lg:grid-cols-[minmax(0,1fr)_370px]">
        <div className="flex min-w-0 flex-col gap-4 p-4 sm:gap-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <label className="flex items-center gap-2 text-sm font-semibold">
              Vehicle
              <select aria-label="Preview vehicle" value={photo ? "custom" : car.name}
                onChange={e => { setCar(cars.find(c => c.name === e.target.value) ?? cars[0]); setPhoto(undefined); setError(""); }}
                className="min-h-11 rounded-lg border border-line bg-canvas px-2 text-base">
                {photo && <option value="custom">Your photo</option>}
                {cars.map(c => <option key={c.name}>{c.name}</option>)}
              </select>
            </label>
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-action has-[:focus-visible]:ring-2">
              <Camera size={18} />{photo ? "Replace photo" : "Use my car photo"}
              <input type="file" className="sr-only" accept="image/jpeg,image/png,image/webp" onChange={e => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                if (file.size > 15 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
                  setError("Use a JPEG, PNG or WebP up to 15 MB.");
                  return;
                }
                setError("");
                setPhoto(URL.createObjectURL(file));
              }} />
            </label>
          </div>
          {error && <p role="alert">{error}</p>}
          {photo && <p className="text-sm text-ink-2">Brush over the panels you want to colour. This photo stays on your device. Attach it separately in the quote if you want us to see it.</p>}
          <div className="my-auto">
            <VehiclePreview key={photo || car.name} car={car} photo={photo} hex={hex} finish={finish} />
          </div>
          <div className="flex items-center gap-3 border-t border-line pt-4">
            <label className="relative h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-full border border-ink/20 has-[:focus-visible]:ring-2" style={{ background: hex }}>
              <input aria-label="Choose exact colour" type="color" value={hex} onChange={e => pick(readShade(e.target.value))}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
            </label>
            <div className="mr-auto">
              <p className="font-heading text-xl leading-tight">{shadeName(hex) ?? "Custom shade"}</p>
              <p className="text-sm text-ink-2">{hex} · {finish}</p>
            </div>
            <button type="button" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-action" onClick={() => update(initialDesign)}>
              <RotateCcw size={16} />Reset
            </button>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 border-line bg-canvas p-4 sm:p-6 lg:border-l">
          <Wheel shade={shade} change={pick} />
          <div className="grid grid-cols-8">
            {swatches.map(s => (
              <button key={s.hex} type="button" onClick={() => pick(readShade(s.hex))} title={s.label} aria-label={s.label}
                aria-pressed={s.hex === hex.toLowerCase()} className="group grid min-h-11 place-items-center">
                <span className="block h-7 w-7 rounded-full border border-ink/15 ring-action ring-offset-2 group-aria-pressed:ring-2" style={{ background: s.hex }} />
              </button>
            ))}
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Finish</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["Gloss", "Satin", "Matte", "Metallic"] as const).map(f => (
                <button type="button" key={f} className={option(f === finish)} aria-pressed={f === finish} onClick={() => update({ ...design, finish: f })}>{f}</button>
              ))}
            </div>
          </fieldset>
          <label className="text-sm font-semibold">Coverage for your quote
            <select value={coverage} onChange={e => update({ ...design, coverage: e.target.value })} className="mt-2 block h-11 w-full rounded-lg border border-line bg-canvas px-3 text-base">
              <option>Discuss coverage</option>
              <option>Full exterior</option>
              <option>Accent panels</option>
            </select>
          </label>
          <QuoteLink href="#quote" className="pill-action gap-2 bg-action text-primary-foreground hover:bg-ink">
            Get a quote <ArrowDown size={16} />
          </QuoteLink>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-2">The preview illustrates colour and sheen. We’ll confirm the closest available film with a physical sample. Enter your actual make and model in the quote.</p>
    </Section>
  );
}

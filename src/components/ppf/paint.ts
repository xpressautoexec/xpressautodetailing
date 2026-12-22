// HSV maps directly to the wheel angle, distance from the centre and brightness.
export type Shade = { hue: number; saturation: number; value: number };
export type Finish = "Gloss" | "Satin" | "Matte" | "Metallic";
const clamp = (v: number) => Math.max(0, Math.min(1, v));

export function readShade(hex: string): Shade {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const value = Math.max(r, g, b);
  const delta = value - Math.min(r, g, b);
  const h = delta === 0 ? 0 : value === r ? (g - b) / delta : value === g ? 2 + (b - r) / delta : 4 + (r - g) / delta;
  return { hue: (h * 60 + 360) % 360, saturation: value ? delta / value : 0, value };
}

export function hexShade({ hue, saturation, value }: Shade) {
  const channel = (n: number) => {
    const k = (n + hue / 60) % 6;
    const c = value * (1 - saturation * clamp(Math.min(k, 4 - k)));
    return Math.round(c * 255).toString(16).padStart(2, "0");
  };
  return ("#" + channel(5) + channel(3) + channel(1)).toUpperCase();
}

// Precompute the painted area once. The blue coverage diagrams also tint
// glass and lamps, so neutralize those regions separately before recolouring.
export function preparePreview(ctx: CanvasRenderingContext2D, glass?: string) {
  const { width, height } = ctx.canvas;
  const original = ctx.getImageData(0, 0, width, height);
  const frame = ctx.createImageData(width, height);
  const body = new Uint8ClampedArray(width * height);
  const light = new Float32Array(width * height);
  const src = original.data;
  if (glass) {
    ctx.save();
    ctx.clearRect(0, 0, width, height);
    ctx.scale(width / 410, height / 212);
    ctx.fill(new Path2D(glass));
    ctx.restore();
    const trim = ctx.getImageData(0, 0, width, height).data;
    for (let p = 0; p < body.length; p++) {
      const i = 4 * p;
      const r = src[i], g = src[i + 1], b = src[i + 2];
      const blue = clamp((b - r - 9) / 44) * clamp((b - g - 3) / 23);
      const glassMix = trim[i + 3] / 255;
      const l = 0.21 * r + 0.68 * g + 0.11 * b;
      body[p] = 255 * blue * (1 - glassMix);
      light[p] = l / 121;
      for (let c = 0; c < 3; c++) src[i + c] += (l - src[i + c]) * glassMix * blue * 0.92;
    }
  } else {
    for (let p = 0; p < body.length; p++) {
      const i = 4 * p;
      light[p] = (0.21 * src[i] + 0.68 * src[i + 1] + 0.11 * src[i + 2]) / 128;
    }
  }

  return (hex: string, finish: Finish, customMask?: ImageData) => {
    const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const contrast = { Gloss: 1, Satin: 0.78, Matte: 0.57, Metallic: 1.1 }[finish];
    const shine = { Gloss: 0.86, Satin: 0.42, Matte: 0.14, Metallic: 0.7 }[finish];
    const out = frame.data;
    out.set(src);
    for (let p = 0; p < body.length; p++) {
      const i = 4 * p;
      const mix = (customMask ? customMask.data[i + 3] : body[p]) / 255;
      if (!mix) continue;
      const l = light[p];
      const glitter = finish === "Metallic" ? ((Math.imul(p, 2654435761) >>> 24) / 255 - 0.5) * 24 : 0;
      const reflection = clamp((l - 1) * 1.22) * shine;
      const gain = Math.max(0, 0.89 + (l - 1) * contrast);
      for (let c = 0; c < 3; c++) {
        const painted = rgb[c] * gain * (1 - reflection) + 255 * reflection + glitter;
        out[i + c] = src[i + c] + (painted - src[i + c]) * mix;
      }
    }
    ctx.putImageData(frame, 0, 0);
  };
}

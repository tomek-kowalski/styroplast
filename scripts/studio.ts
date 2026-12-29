/**
 * Turns the client's dark technical renders into light catalogue pictures. Plain image processing, no AI:
 * the product keeps its own pixels and outline, only background, tone, shadow and a fine matte grain change.
 */
import sharp from "sharp";

const lum = (r: number, g: number, b: number) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
/** Repeatable noise, so the same picture always gives the same file. */
const noise = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x) - 0.5; };
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export type Treatment = "studio" | "daylight";
const GRAPHITE = [47, 51, 52] as const;

async function raw(input: Buffer | string) {
  const { data, info } = await sharp(input).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}

/** True when the picture is a product on the flat graphite render background. */
export async function isGraphite(input: Buffer | string) {
  const { data, w, h } = await raw(input);
  const at = (x: number, y: number) => { const i = (y * w + x) * 3; return Math.max(Math.abs(data[i]! - GRAPHITE[0]), Math.abs(data[i + 1]! - GRAPHITE[1]), Math.abs(data[i + 2]! - GRAPHITE[2])) < 9; };
  return [at(3, 3), at(w - 4, 3), at(3, h - 4), at(w - 4, h - 4)].filter(Boolean).length >= 3;
}

/** Background: everything reachable from the frame edge, plus large flat openings inside the product. */
function backgroundMask(data: Buffer, w: number, h: number) {
  const near = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) near[i] = Math.max(Math.abs(data[i * 3]! - GRAPHITE[0]), Math.abs(data[i * 3 + 1]! - GRAPHITE[1]), Math.abs(data[i * 3 + 2]! - GRAPHITE[2])) < 11 ? 1 : 0;
  const mask = new Uint8Array(w * h), seen = new Uint8Array(w * h);
  for (let start = 0; start < w * h; start++) {
    if (!near[start] || seen[start]) continue;
    const region = [start]; seen[start] = 1;
    let edge = false;
    for (let k = 0; k < region.length; k++) {
      const p = region[k]!, x = p % w, y = (p / w) | 0;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) edge = true;
      for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, y > 0 ? p - w : -1, y < h - 1 ? p + w : -1]) if (q >= 0 && near[q] && !seen[q]) { seen[q] = 1; region.push(q); }
    }
    if (edge || region.length > w * h * 0.0015) for (const p of region) mask[p] = 1;
  }
  return mask;
}

/** Compression noise leaves tiny islands around small pictures; they belong to the background. */
function dropSpecks(mask: Uint8Array, w: number, h: number) {
  const seen = new Uint8Array(mask);
  for (let start = 0; start < w * h; start++) {
    if (seen[start]) continue;
    const region = [start]; seen[start] = 1;
    for (let k = 0; k < region.length; k++) {
      const p = region[k]!, x = p % w;
      for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < w * h && !seen[q]) { seen[q] = 1; region.push(q); }
    }
    if (region.length < w * h * 0.0006) for (const p of region) mask[p] = 1;
  }
  return mask;
}

const blur = async (values: Uint8Array, w: number, h: number, sigma: number) => (await sharp(Buffer.from(values), { raw: { width: w, height: h, channels: 1 } }).blur(sigma).extractChannel(0).raw().toBuffer());

/** Graphite render to a white product on warm white with a soft shadow. */
export async function studio(input: Buffer | string) {
  const { data, w, h } = await raw(input);
  const mask = dropSpecks(backgroundMask(data, w, h), w, h);
  const L = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) L[i] = lum(data[i * 3]!, data[i * 3 + 1]!, data[i * 3 + 2]!);
  const base = lum(...GRAPHITE);
  const alpha = new Float32Array(w * h), tone = new Float32Array(L);
  const inside: number[] = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (mask[i]) continue;
    // On the outline, pixels are a mix of product and background: recover how much of each.
    let border = false, best = L[i]!;
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const X = x + dx, Y = y + dy;
      if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
      if (mask[Y * w + X]) { if (Math.abs(dx) <= 2 && Math.abs(dy) <= 2) border = true; } else best = Math.max(best, L[Y * w + X]!);
    }
    // Only pixels clearly darker than the product next to them are mixed; real shading near the edge stays.
    const mixed = border && L[i]! < base + (best - base) * 0.8;
    alpha[i] = mixed ? clamp((L[i]! - base) / Math.max(12, best - base)) : 1;
    if (mixed) tone[i] = best; else inside.push(L[i]!);
  }
  inside.sort((a, b) => a - b);
  const top = inside[Math.floor(inside.length * 0.985)] ?? 200;
  const solid = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) solid[i] = Math.round(alpha[i]! * 255);
  const contact = await blur(solid, w, h, w / 160), soft = await blur(solid, w, h, w / 26);
  const out = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    const pick = (b: Buffer, dx: number, dy: number) => b[Math.max(0, y - dy) * w + Math.max(0, x - dx)]! / 255;
    // Backdrop: warm white, a little deeper towards the lower corner.
    const depth = 1 - 0.055 * (y / h) - 0.03 * (x / w);
    const shade = 1 - 0.2 * pick(contact, Math.round(w / 260), Math.round(w / 150)) - 0.24 * pick(soft, Math.round(w / 60), Math.round(w / 34));
    const bg = [238 * depth * shade, 234 * depth * shade * 0.998, 227 * depth * shade * 0.992];
    const t = clamp((tone[i]! - base * 0.55) / (top - base * 0.55), 0, 1.06);
    const v = 78 + 172 * Math.pow(t, 0.92) + noise(i) * 3.2;
    const warm = 1 - clamp((v - 90) / 160); // Shadows on white foam pick up the warm surroundings.
    const own = [data[i * 3]!, data[i * 3 + 1]!, data[i * 3 + 2]!];
    // Printed colour, such as the HIT badge, stays as it is.
    const fg = Math.max(...own) - Math.min(...own) > 45 ? own : [v, v * (1 - 0.018 * warm - 0.004), v * (1 - 0.055 * warm - 0.012)];
    for (let c = 0; c < 3; c++) out[i * 3 + c] = clamp(Math.round(fg[c]! * alpha[i]! + bg[c]! * (1 - alpha[i]!)), 0, 255);
  }
  return sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer();
}

/** Room renders: grey walls become light and warm; wood and LED light keep their own colour. */
export async function daylight(input: Buffer | string) {
  const { data, w, h } = await raw(input);
  const out = Buffer.alloc(w * h * 3);
  const greys: number[] = [];
  for (let i = 0; i < w * h; i += 7) { const p = [data[i * 3]!, data[i * 3 + 1]!, data[i * 3 + 2]!] as const; if (Math.max(...p) - Math.min(...p) < 20) greys.push(lum(...p)); }
  greys.sort((a, b) => a - b);
  const white = Math.max(150, greys[Math.floor(greys.length * 0.985)] ?? 230); // The lit face of the moulding.
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 3]!, g = data[i * 3 + 1]!, b = data[i * 3 + 2]!, l = lum(r, g, b);
    const colourful = clamp((Math.max(r, g, b) - Math.min(r, g, b) - 14) / 40);
    const lifted = 249 * Math.pow(clamp(l / white, 0, 1.02), 0.74) + noise(i) * 2.4;
    const k = lifted / Math.max(l, 1), warm = 1 - clamp((lifted - 80) / 175);
    const grey = [lifted, lifted * (0.993 - 0.012 * warm), lifted * (0.978 - 0.034 * warm)];
    const own = [r, g, b].map((v) => v * (1 + (k - 1) * 0.45));
    for (let c = 0; c < 3; c++) out[i * 3 + c] = clamp(Math.round(own[c]! * colourful + grey[c]! * (1 - colourful)), 0, 255);
  }
  return sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer();
}

export async function treat(input: Buffer | string): Promise<{ buffer: Buffer; treatment: Treatment }> {
  return (await isGraphite(input)) ? { buffer: await studio(input), treatment: "studio" } : { buffer: await daylight(input), treatment: "daylight" };
}

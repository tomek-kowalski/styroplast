/**
 * Photographs for the installation guides. The website only has 200 px thumbnails of most of them,
 * so the larger versions are copied out of the client's own PDF instructions. Nothing is upscaled or generated.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { SiteImage } from "../src/types";
import { ROOT, WP_UPLOADS } from "./lib";

type Box = [left: number, top: number, width: number, height: number];
interface Source { id: string; alt: string; from: string; /** Which embedded JPEG of a PDF. */ jpeg?: number; box?: Box }

const PDF_2024 = "2024/03/montaz_deski_elewacyjnej_styroplast_2024.pdf"; // Scanned pages, 2261 px wide.
const PDF_2017 = "2023/04/montaz_deski_elewacyjnej_2017.pdf"; // Separate photographs, about 900 px wide.
const STRIP = "2023/04/montaz_sztukaterii_elewacyjnej_styroplast_kielce.webp";
const IN = "2023/04/styroplast_montaz_sztukaterii_wew_";
const END = "2023/04/montaz_zakonczenia_";

const SOURCES: Source[] = [
  { id: "montaz-docinanie", alt: "Docinanie listwy w skrzynce uciosowej ręczną piłą", from: `${IN}001.webp` },
  { id: "montaz-klejenie", alt: "Dociskanie listew w narożniku przy suficie", from: `${IN}002.webp` },
  { id: "montaz-malowanie", alt: "Malowanie zamontowanej listwy pędzlem", from: `${IN}003.webp` },
  { id: "montaz-tasma", alt: "Rolka samoprzylepnej taśmy aluminiowej", from: "2023/04/tasma-odbijajaca_swiatlo.webp" },
  { id: "montaz-klej-profil", alt: "Nakładanie kleju szpachelką na krawędź profilu", from: STRIP, box: [412, 297, 208, 208] },
  { id: "montaz-fugowanie", alt: "Wypełnianie szczeliny przy zamontowanym profilu", from: STRIP, box: [454, 822, 230, 230] },
  { id: "montaz-szlifowanie", alt: "Wygładzanie połączenia papierem ściernym", from: STRIP, box: [120, 945, 280, 280] },
  { id: "montaz-zakonczenie-1", alt: "Rysunek: linie cięcia elementu pod kątem 45 stopni", from: `${END}001.webp` },
  { id: "montaz-zakonczenie-2", alt: "Rysunek: element po usunięciu środkowej części", from: `${END}002.webp` },
  { id: "montaz-zakonczenie-3", alt: "Rysunek: gotowe zakończenie profilu", from: `${END}003.webp` },
  { id: "deska-narzedzia", alt: "Klej, pace, szpachelka, pędzel, gąbka i wiadro", from: PDF_2024, jpeg: 0, box: [798, 919, 744, 416] },
  { id: "deska-poziomica", alt: "Wyznaczanie linii poziomicą i ołówkiem", from: PDF_2024, jpeg: 0, box: [274, 2334, 764, 434] },
  { id: "deska-klej-wiadro", alt: "Nabieranie wymieszanego kleju z wiadra na pacę", from: PDF_2024, jpeg: 1, box: [116, 1012, 516, 408] },
  { id: "deska-klej-paca", alt: "Rozprowadzanie kleju pacą zębatą na ścianie", from: PDF_2024, jpeg: 1, box: [734, 1006, 664, 408] },
  { id: "deska-klej-rowki", alt: "Rowki w kleju po przeciągnięciu pacy zębatej", from: PDF_2024, jpeg: 1, box: [1486, 1000, 598, 408] },
  { id: "deska-przykladanie", alt: "Przykładanie panelu do warstwy kleju", from: PDF_2024, jpeg: 1, box: [250, 1918, 710, 466] },
  { id: "deska-dociskanie", alt: "Dociskanie panelu dłońmi do ściany", from: PDF_2024, jpeg: 1, box: [1138, 1918, 734, 454] },
  { id: "deska-krawedz", alt: "Zabezpieczanie górnej krawędzi panelu szpachelką", from: PDF_2017, jpeg: 5 },
  { id: "deska-szpachla", alt: "Nakładanie kleju na boczną krawędź panelu", from: PDF_2017, jpeg: 4 },
  { id: "deska-laczenie", alt: "Wygładzanie łączenia pionowego mokrym pędzlem", from: PDF_2017, jpeg: 3 },
  { id: "deska-naroznik-pedzel", alt: "Wygładzanie kleju na narożniku pędzlem", from: PDF_2017, jpeg: 2 },
  { id: "deska-gorna-krawedz", alt: "Zabezpieczona górna krawędź panelu", from: PDF_2017, jpeg: 1 },
  { id: "deska-lazura", alt: "Nakładanie lazury na panele", from: PDF_2017, jpeg: 9 },
  { id: "deska-druga-warstwa", alt: "Nakładanie drugiej warstwy lazury na narożnik", from: PDF_2017, jpeg: 7 },
  { id: "deska-przecieranie", alt: "Przecieranie mokrej lazury pacą z gąbką", from: PDF_2017, jpeg: 6 },
  { id: "deska-efekt", alt: "Gotowa powierzchnia z rysunkiem starego drewna", from: PDF_2017, jpeg: 10 },
];

const jpegs = new Map<string, Promise<Buffer[]>>();
/** A PDF stores photographs as whole JPEG files; this returns the ones large enough to be pictures. */
function embedded(file: string) {
  const known = jpegs.get(file);
  if (known) return known;
  const job = (async () => {
    const pdf = fs.readFileSync(WP_UPLOADS + file);
    const out: Buffer[] = [];
    for (let at = pdf.indexOf(Buffer.from([0xff, 0xd8, 0xff])); at >= 0; at = pdf.indexOf(Buffer.from([0xff, 0xd8, 0xff]), at)) {
      const end = pdf.indexOf("endstream", at);
      const data = pdf.subarray(at, end < 0 ? undefined : end);
      at = end < 0 ? pdf.length : end;
      const meta = await sharp(data, { failOn: "none" }).metadata().catch(() => null);
      if (meta && meta.width >= 250 && meta.height >= 140) out.push(data);
    }
    return out;
  })();
  jpegs.set(file, job);
  return job;
}

export async function buildGuideImages(): Promise<Record<string, SiteImage & { owner: null }>> {
  const out: Record<string, SiteImage & { owner: null }> = {};
  fs.mkdirSync(path.join(ROOT, "public/images/guides"), { recursive: true });
  for (const s of SOURCES) {
    let img = sharp(s.jpeg === undefined ? WP_UPLOADS + s.from : (await embedded(s.from))[s.jpeg]!, { failOn: "none" }).flatten({ background: "#fff" });
    if (s.box) img = img.extract({ left: s.box[0], top: s.box[1], width: s.box[2], height: s.box[3] });
    const src = `/images/guides/${s.id}.webp`;
    const info = await img.resize({ width: 800, withoutEnlargement: true }).toColourspace("srgb").webp({ quality: 80, effort: 5 }).toFile(path.join(ROOT, "public", src));
    out[s.id] = { src, width: info.width, height: info.height, alt: s.alt, kind: "photo", owner: null };
  }
  return out;
}

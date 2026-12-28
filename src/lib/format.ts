import type { PriceUnit } from "@/types";

const pln = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" });
const day = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });

export const formatPrice = (grosze: number) => pln.format(grosze / 100);
export const formatDate = (iso: string) => day.format(new Date(`${iso}T12:00:00`));
export const unitLabel: Record<PriceUnit, string> = { mb: "za metr", "szt.": "za sztukę", "m²": "za m²" };

/** Polish plural: 1 produkt, 2 produkty, 5 produktów. */
export function plural(n: number, one: string, few: string, many: string) {
  const d = n % 10, h = n % 100;
  return `${n} ${n === 1 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many}`;
}

/** Lower-case text without Polish diacritics, for forgiving search. */
export const fold = (s: string) => s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

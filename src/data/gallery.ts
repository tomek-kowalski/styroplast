import "server-only";
import type { SiteImage } from "@/types";
import galleryJson from "./generated/gallery.json";

export interface GallerySection { slug: string; title: string; lead: string; shop: { label: string; href: string } | null; groups: Record<string, { label: string; alt: string }> }
export type GalleryPhoto = SiteImage & { group: string };

/** The four sections and their addresses are the same as on the original site. */
export const GALLERY: GallerySection[] = [
  { slug: "sztukateria-zewnetrzna", title: "Sztukateria zewnętrzna", lead: "Domy, kamienice i obiekty z naszymi gzymsami, boniami i obramowaniami okien.", shop: { label: "Sztukateria elewacyjna w sklepie", href: "/produkty/sztukateria-zewnetrzna" },
    groups: { domy: { label: "Domy", alt: "Dom ze sztukaterią elewacyjną" }, budynki: { label: "Kamienice i obiekty", alt: "Budynek ze sztukaterią elewacyjną" }, zagranica: { label: "Realizacje zagraniczne", alt: "Realizacja zagraniczna ze sztukaterią elewacyjną" } } },
  { slug: "sztukateria-wewnetrzna", title: "Sztukateria wewnętrzna", lead: "Listwy przysufitowe, ścienne, LED i maskujące karnisz w gotowych wnętrzach.", shop: { label: "Listwy wewnętrzne w sklepie", href: "/produkty/sztukateria-wewnetrzna-xps" },
    groups: { domy: { label: "Domy i mieszkania", alt: "Wnętrze mieszkalne ze sztukaterią" }, obiekty: { label: "Centrum konferencyjne", alt: "Sztukateria w centrum konferencyjnym" } } },
  { slug: "deska-elewacyjna", title: "Deska elewacyjna", lead: "Styropianowa deska o rysunku drewna na domach i podczas montażu.", shop: { label: "Deska elewacyjna w sklepie", href: "/produkty/deska-elewacyjna" },
    groups: { domy: { label: "Domy", alt: "Dom z deską elewacyjną" }, targi: { label: "Targi", alt: "Deska elewacyjna na stoisku targowym" } } },
  { slug: "inne", title: "Inne", lead: "Herby, detale, litery, dekoracje i stoiska targowe. Tu widać, co jeszcze potrafimy wykonać.", shop: { label: "Zapytaj o wykonanie", href: "/kontakt?temat=przemysl" },
    groups: { detale: { label: "Detale i herby", alt: "Detal wykonany na zamówienie" }, profile: { label: "Profile", alt: "Profil sztukatorski" }, litery: { label: "Litery i napisy", alt: "Litery i dekoracje ze styropianu" }, koscioly: { label: "Dekoracje kościołów", alt: "Dekoracja kościoła" }, targi: { label: "Targi", alt: "Stoisko Styroplast na targach w Kielcach" }, ozdoby: { label: "Ozdoby wielkanocne", alt: "Ozdoby wielkanocne ze styropianu" } } },
];
const rows = galleryJson as Record<string, { src: string; width: number; height: number; group: string }[]>;
export const getSection = (slug: string) => GALLERY.find((s) => s.slug === slug);
export function photosOf(section: GallerySection): GalleryPhoto[] {
  const seen: Record<string, number> = {};
  return rows[section.slug]!.map((r) => ({ ...r, kind: "photo" as const, alt: `${section.groups[r.group]!.alt}, zdjęcie ${(seen[r.group] = (seen[r.group] ?? 0) + 1)}` }));
}

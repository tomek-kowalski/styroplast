import type { ReactNode } from "react";
import { ArticleCard } from "@/components/articles/article-card";
import { CategoryTile } from "@/components/categories/category-tile";
import { ProductBuy } from "@/components/products/product-buy";
import { ProductCard } from "@/components/products/product-card";
import { PageHeader } from "@/components/ui/page-header";
import { articles, byCode, summarise } from "@/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("System projektowy", "Tokeny i komponenty nowego serwisu Styroplast.", "/design-system");
const COLORS = [
  ["Żar", "--brand-zar", "#F16522", "Akcje i linia cięcia. Kolor z logo."], ["Żar ciemny", "--brand-zar-dark", "#B8430C", "Pomarańcz do tekstu na jasnym tle."], ["Grafit", "--brand-grafit", "#2F3334", "Tekst, nagłówek, tło wizualizacji produktów."], ["Grafit głęboki", "--brand-grafit-deep", "#212526", "Galeria i stany aktywne."],
  ["Styropian", "--neutral-0", "#FFFFFF", "Główne tło."], ["Tynk", "--neutral-50", "#F3F4F3", "Spokojne sekcje."], ["Linia", "--neutral-200", "#DCDFDE", "Podziały."], ["Tekst drugorzędny", "--neutral-600", "#596163", "Opisy, 6,3:1 na bieli."], ["Hydrostyr", "--material-hydro", "#D3E4EE", "Tylko strefa przemysłowa. Kolor płyt XPS."],
] as const;
const RATIOS = [["4:3", "Produkty"], ["3:2", "Realizacje, elewacje"], ["4:5", "Wnętrza pionowe"], ["16:9", "Artykuły"]] as const;

function Block({ title, children }: { title: string; children: ReactNode }) { return <section className="border-t border-line py-14"><h2 className="t-heading mb-8">{title}</h2>{children}</section>; }

export default function DesignSystemPage() {
  const g12 = byCode("LW7");
  return (
    <>
      <PageHeader title="System projektowy" lead="Strona do przeglądu wewnętrznego. Wartości pochodzą z src/styles/tokens.css." crumbs={[{ label: "System projektowy", href: "/design-system" }]} />
      <div className="wrap pb-20">
        <div id="kolory" /><Block title="Kolory"><ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5">{COLORS.map(([n, v, hex, use]) => <li key={v}><div className="h-28 outline outline-1 -outline-offset-1 outline-line" style={{ background: `var(${v})` }} /><p className="mt-3 font-semibold">{n}</p><p className="t-data text-muted">{hex}<br />{v}</p><p className="mt-1 text-[0.9375rem] text-muted">{use}</p></li>)}</ul></Block>
        <Block title="Typografia"><div className="space-y-8">{[["t-display", "Nagłówek główny"], ["t-title", "Tytuł strony i sekcji"], ["t-heading", "Nagłówek bloku"], ["t-sub", "Podtytuł, nazwa kategorii"], ["t-lead", "Wprowadzenie do strony lub sekcji"], ["", "Tekst podstawowy, 17 px. Zażółć gęślą jaźń."], ["t-data", "Dane: 2000 × 1500 × 300 mm, od 18,00 zł za metr"]].map(([c, t]) => <div key={t} className="grid items-baseline gap-x-8 gap-y-1 lg:grid-cols-[9rem_1fr]"><code className="t-data text-muted">{c || "body"}</code><p className={c}>{t}</p></div>)}</div><p className="mt-8 max-w-[40rem] text-muted">Jedna rodzina, Archivo, w trzech szerokościach: 116% w nagłówkach, 100% w tekście i 88% w danych.</p></Block>
        <Block title="Przyciski i linki"><div className="flex flex-wrap items-center gap-4"><button type="button" className="btn btn-primary">Główna akcja</button><button type="button" className="btn btn-dark">Akcja dla firm</button><button type="button" className="btn btn-outline">Akcja drugorzędna</button><button type="button" disabled className="btn btn-primary">Niedostępna</button><a href="#kolory" className="link">Link w treści</a></div><div className="on-dark mt-6 flex flex-wrap items-center gap-4 bg-grafit p-8 text-white"><button type="button" className="btn btn-primary">Główna akcja</button><button type="button" className="btn btn-outline">Akcja drugorzędna</button></div></Block>
        <Block title="Formularze"><div className="grid max-w-3xl gap-5 sm:grid-cols-2"><div><label htmlFor="ds-1" className="field-label">Pole tekstowe</label><input id="ds-1" className="field" placeholder="np. G12" /></div><div><label htmlFor="ds-2" className="field-label">Lista</label><select id="ds-2" className="field"><option>100 × 100 mm</option></select></div></div></Block>
        <Block title="Proporcje zdjęć"><ul className="grid grid-cols-2 items-end gap-5 lg:grid-cols-4">{RATIOS.map(([r, u]) => <li key={r}><div className="grid place-items-center bg-tynk" style={{ aspectRatio: r.replace(":", "/") }}><span className="t-heading t-data">{r}</span></div><p className="mt-2 text-muted">{u}</p></li>)}</ul></Block>
        <Block title="Odstępy i siatka"><dl className="t-data grid gap-x-10 sm:grid-cols-2">{[["Kontener", "90 rem"], ["Kolumna do czytania", "43 rem"], ["Margines boczny", "18–64 px"], ["Odstęp sekcji", "72–144 px"], ["Zaokrąglenie kontrolek", "6 px"], ["Zdjęcia i panele", "bez zaokrągleń"], ["Punkty przełamania", "640, 768, 1024, 1360 px"], ["Animacje", "140 ms, 240 ms, linia cięcia 1,9 s"]].map(([k, v]) => <div key={k} className="flex justify-between border-b border-line py-3"><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></Block>
        <Block title="Karty"><div className="grid grid-cols-2 gap-6 lg:grid-cols-4"><ProductCard product={summarise(byCode("G12"))} /><ProductCard product={summarise(byCode("G15"))} /><ProductCard product={summarise(byCode("KSZ3"))} /><CategoryTile slug="gzymsy" ratio="aspect-[4/3]" sizes="25vw" /></div><div className="mt-12 max-w-md"><ArticleCard article={articles[0]!} /></div></Block>
        <Block title="Zakup"><div className="max-w-md"><ProductBuy slug={g12.slug} name={g12.name} image={g12.images[0]!.src} price={g12.priceMin} unit={g12.unit} step={g12.step} variantLabel={g12.variantLabel} variants={g12.variants} /></div></Block>
      </div>
    </>
  );
}

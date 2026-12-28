import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBuy } from "@/components/products/product-buy";
import { ProductCard } from "@/components/products/product-card";
import { ProductGallery } from "@/components/products/product-gallery";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { categoryPath, getCategory, getProduct, products, summarise } from "@/data";
import { COMPANY } from "@/data/company";
import { formatPrice, unitLabel } from "@/lib/format";
import { pageMeta, SITE_URL } from "@/lib/seo";
import type { Product } from "@/types";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const price = p.priceMin ? ` Cena ${p.priceMax > p.priceMin ? "od " : ""}${formatPrice(p.priceMin)} ${unitLabel[p.unit]}.` : " Wycena indywidualna.";
  return pageMeta(p.name, `${p.name}${p.specs.find((s) => s.label === "Materiał") ? `, ${p.specs.find((s) => s.label === "Materiał")!.value}` : ""}.${price}`, `/produkt/${p.slug}`, p.images[0]!.src);
}

/** Same profile number in the sibling interior series first, then neighbours from the category. */
function related(p: Product) {
  const number = p.code?.match(/^(?:LW|LG|LD|LK)(\d+)$/)?.[1];
  const siblings = number ? products.filter((x) => x.slug !== p.slug && new RegExp(`^(?:LW|LG|LD|LK)${number}$`).test(x.code ?? "")) : [];
  const same = products.filter((x) => x.category === p.category && x.slug !== p.slug);
  const at = products.filter((x) => x.category === p.category).findIndex((x) => x.slug === p.slug);
  return { siblings, list: [...siblings, ...same.slice(at), ...same.slice(0, at)].slice(0, 4) };
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const path = categoryPath(p.category);
  const { siblings, list } = related(p);
  return (
    <>
      <div className="wrap pt-6 md:pt-8"><Breadcrumbs items={[{ label: "Produkty", href: "/produkty" }, ...path.map((c) => ({ label: c.name, href: `/produkty/${c.slug}` })), { label: p.name, href: `/produkt/${p.slug}` }]} /></div>
      <div className="wrap grid gap-x-14 gap-y-9 pt-7 pb-16 md:pt-9 lg:grid-cols-12">
        <div className="lg:col-span-7"><ProductGallery images={p.images} name={p.name} /></div>
        <div className="lg:col-span-5">
          <h1 className="t-title">{p.name}</h1>
          <p className="mt-4 mb-8 text-muted">{p.summary ?? `${getCategory(p.category)!.name}. Wymiar spoza listy wykonamy na zamówienie.`}</p>
          {p.priceMin > 0 ? <ProductBuy slug={p.slug} name={p.name} image={p.images[0]!.src} price={p.priceMin} unit={p.unit} step={p.step} variantLabel={p.variantLabel} variants={p.variants} /> : (
            <div className="bg-hydro p-6"><p className="t-heading">Wycena indywidualna</p><p className="mt-2">Podaj wymiary, materiał i liczbę sztuk. Wystarczy szkic odręczny albo zdjęcie elementu.</p><Link href={`/kontakt?produkt=${p.slug}`} className="btn btn-dark mt-5">Zapytaj o cenę</Link></div>
          )}
          {p.specs.length > 0 && <dl className="t-data mt-9 border-t border-line">{p.specs.map((s) => <div key={s.label} className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-line py-3"><dt className="text-muted">{s.label}</dt><dd className="font-medium">{s.value}</dd></div>)}</dl>}
          <p className="mt-6 text-muted">Pytania? Zadzwoń: <a href={COMPANY.phones[0].href} className="t-data whitespace-nowrap text-grafit underline underline-offset-4">{COMPANY.phones[0].label}</a></p>
        </div>
      </div>
      <div className="bg-tynk"><div className="wrap grid gap-x-14 gap-y-12 py-16 md:py-20 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="opis">
          <h2 id="opis" className="t-heading">Opis</h2>
          <div className="mt-5 max-w-[var(--container-read)] space-y-4">{p.description.map((d) => <p key={d}>{d}</p>)}</div>
          {p.features.length > 0 && <ul className="mt-6 list-disc space-y-1.5 pl-5 marker:text-zar-dark">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
        </section>
        {p.variants.length > 1 && (
          <section className="lg:col-span-5" aria-labelledby="wymiary"><h2 id="wymiary" className="t-heading">Wymiary i ceny</h2>
            <div className="mt-5 max-h-[26rem] overflow-y-auto" tabIndex={0} role="region" aria-labelledby="wymiary"><table className="t-data w-full border-collapse text-left"><thead className="sticky top-0 bg-tynk"><tr><th scope="col" className="border-b-2 border-grafit py-2 font-semibold">{p.variantLabel}</th><th scope="col" className="border-b-2 border-grafit py-2 text-right font-semibold">Cena {unitLabel[p.unit]}</th></tr></thead><tbody>{p.variants.map((v) => <tr key={v.label}><td className="border-b border-line py-2">{v.label}</td><td className="border-b border-line py-2 text-right">{formatPrice(v.price)}</td></tr>)}</tbody></table></div>
          </section>
        )}
      </div></div>
      {list.length > 0 && <section className="wrap section" aria-labelledby="podobne"><h2 id="podobne" className="t-heading mb-8">{siblings.length ? "Ten sam wzór w innych zastosowaniach" : "Z tej samej kategorii"}</h2><ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">{list.map((x) => <li key={x.slug}><ProductCard product={summarise(x)} /></li>)}</ul></section>}
      <JsonLd data={{ "@type": "Product", name: p.name, ...(p.code && { sku: p.code }), image: p.images.map((i) => SITE_URL + i.src), brand: { "@type": "Brand", name: "Styroplast" }, category: getCategory(p.category)!.name, ...(p.priceMin > 0 && { offers: { "@type": "AggregateOffer", priceCurrency: "PLN", lowPrice: (p.priceMin / 100).toFixed(2), highPrice: (p.priceMax / 100).toFixed(2), offerCount: Math.max(1, p.variants.length) } }) }} />
    </>
  );
}

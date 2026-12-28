import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBrowser } from "@/components/products/product-browser";
import { PageHeader } from "@/components/ui/page-header";
import { categories, categoryCopy, categoryPath, childrenOf, getCategory, image, productsIn, summarise } from "@/data";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return pageMeta(c.name, categoryCopy(c.slug)?.short ?? `${c.name} – wymiary, ceny i rysunki.`, `/produkty/${c.slug}`);
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const copy = categoryCopy(category);
  const list = productsIn(category);
  const leaves = [...new Set(list.map((p) => p.category))].map((s) => ({ slug: s, name: getCategory(s)!.name }));
  const children = childrenOf(category);
  const crumbs = [{ label: "Produkty", href: "/produkty" }, ...categoryPath(category).map((x) => ({ label: x.name, href: `/produkty/${x.slug}` }))];
  return (
    <>
      <PageHeader title={c.name} lead={copy?.short} crumbs={crumbs} image={copy?.cover ? image(copy.cover) : undefined} />
      {children.length > 0 && (
        <nav aria-label="Podkategorie" className="wrap pb-8"><ul className="flex flex-wrap gap-2">{children.map((x) => <li key={x.slug}><Link href={`/produkty/${x.slug}`} className="flex min-h-11 items-center gap-2 rounded-control bg-tynk px-4 font-medium hover:bg-line">{x.name}<span className="t-data text-muted">{x.count}</span></Link></li>)}</ul></nav>
      )}
      <ProductBrowser products={list.map(summarise)} types={leaves} />
    </>
  );
}

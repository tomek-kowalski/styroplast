import { CategoryTile } from "@/components/categories/category-tile";
import { ProductBrowser } from "@/components/products/product-browser";
import { PageHeader } from "@/components/ui/page-header";
import { getCategory, products, summarise } from "@/data";
import { pageMeta } from "@/lib/seo";

const description = "Pełny katalog Styroplast: listwy XPS, sztukateria elewacyjna, kształtki, otuliny i deska elewacyjna. Ceny, wymiary i rysunki przekrojów.";
export const metadata = pageMeta("Produkty", description, "/produkty");

export default function ProductsPage() {
  const used = [...new Set(products.map((p) => p.category))]; // Already in catalogue order.
  return (
    <>
      <PageHeader title="Produkty" lead="Rysunki przekrojów, wymiary i ceny w jednym miejscu. Elementy spoza katalogu wykonujemy według rysunku lub zdjęcia." crumbs={[{ label: "Produkty", href: "/produkty" }]} />
      <div className="wrap grid grid-cols-2 gap-x-4 gap-y-8 pb-16 sm:gap-x-6 lg:grid-cols-5">
        {["sztukateria-wewnetrzna-xps", "sztukateria-zewnetrzna", "deska-elewacyjna", "ksztaltki-styropianowe", "otuliny-izolacyjne"].map((s, i) => <CategoryTile key={s} slug={s} ratio="aspect-square" sizes="(min-width: 1024px) 20vw, 50vw" className={i === 4 ? "max-lg:col-span-2 max-lg:[&>div]:aspect-[2/1]" : ""} />)}
      </div>
      <h2 className="wrap t-heading mb-8">Cały katalog</h2>
      <ProductBrowser products={products.map(summarise)} types={used.map((slug) => ({ slug, name: getCategory(slug)!.name }))} />
    </>
  );
}

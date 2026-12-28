import { CategoryGrid } from "@/components/categories/category-grid";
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
      <div className="wrap pb-10"><CategoryGrid heading="h2" /></div>
      <h2 className="wrap t-heading mb-6">Cały katalog</h2>
      <ProductBrowser products={products.map(summarise)} types={used.map((slug) => ({ slug, name: getCategory(slug)!.name }))} />
    </>
  );
}

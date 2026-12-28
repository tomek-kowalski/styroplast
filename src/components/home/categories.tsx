import Link from "next/link";
import { CategoryGrid } from "@/components/categories/category-grid";

export function HomeCategories() {
  return (
    <section className="wrap pt-8 pb-10 md:pt-10 md:pb-12" aria-labelledby="kategorie">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-2"><h2 id="kategorie" className="t-title">Kategorie produktów</h2><Link href="/produkty" className="link">Wszystkie produkty</Link></div>
      <CategoryGrid />
    </section>
  );
}

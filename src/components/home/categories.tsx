import Link from "next/link";
import { CategoryTile } from "@/components/categories/category-tile";

export function HomeCategories() {
  return (
    <section className="section wrap" aria-labelledby="oferta">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-14"><h2 id="oferta" className="t-title max-w-[18ch]">Od listwy w salonie po gzyms pod dachem</h2><Link href="/produkty" className="link">Wszystkie produkty</Link></div>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-12 lg:gap-x-10">
        <CategoryTile slug="sztukateria-zewnetrzna" ratio="aspect-[3/2]" sizes="(min-width: 768px) 60vw, 100vw" className="md:col-span-7" large />
        <CategoryTile slug="sztukateria-wewnetrzna-xps" ratio="aspect-[4/5]" sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5 md:row-span-2" large fill />
        <CategoryTile slug="deska-elewacyjna" ratio="aspect-[2/1]" sizes="(min-width: 768px) 60vw, 100vw" className="md:col-span-7" />
        <CategoryTile slug="ksztaltki-styropianowe" href="/ksztaltki-styropianowe" ratio="aspect-[3/2]" sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5" />
        <CategoryTile slug="otuliny-izolacyjne" ratio="aspect-[3/2] md:aspect-[2.14/1]" sizes="(min-width: 768px) 60vw, 100vw" className="md:col-span-7" />
      </div>
      <p className="mt-12 text-muted">Mamy też <Link href="/produkty/postumenty" className="link text-grafit">postumenty</Link>, <Link href="/produkty/ozdoby-okolicznosciowe" className="link text-grafit">ozdoby okolicznościowe</Link> i <Link href="/produkty/akcesoria-do-montazu" className="link text-grafit">akcesoria do montażu</Link>.</p>
    </section>
  );
}

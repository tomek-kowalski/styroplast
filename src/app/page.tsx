import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/articles/article-card";
import { ProjectGallery } from "@/components/gallery/project-gallery";
import { HomeApplications } from "@/components/home/applications";
import { HomeCategories } from "@/components/home/categories";
import { Hero } from "@/components/home/hero";
import { HomeIndustry } from "@/components/home/industry";
import { HomeProfiles } from "@/components/home/profiles";
import { ProductCard } from "@/components/products/product-card";
import { ContactCta } from "@/components/ui/contact-cta";
import { articles, byCode, getProduct, image, summarise } from "@/data";
import { projects } from "@/data/projects";

const FEATURED = ["G12", "LK29", "LG7", "GK1", "LM11", "N4", "OT1"].map(byCode).concat(getProduct("deska-elewacyjna-18")!);

export default function HomePage() {
  const plaque = image("dyplom");
  return (
    <>
      <Hero />
      <HomeCategories />
      <HomeProfiles />
      <HomeApplications />
      <HomeIndustry />
      <section className="section wrap" aria-labelledby="polecane">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4"><h2 id="polecane" className="t-title">Prosto z katalogu</h2><Link href="/produkty" className="link">Przejdź do katalogu</Link></div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-12">{FEATURED.map((p) => <li key={p.slug}><ProductCard product={summarise(p)} /></li>)}</ul>
      </section>
      <section className="bg-tynk" aria-labelledby="firma">
        <div className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="firma" className="t-title">Producent z Kielc, nie tylko sklep</h2>
            <p className="t-lead mt-6 max-w-[40rem]">Specjalizujemy się w wyrobach ze styropianu i styroduru. Przygotowujemy projekt pod zlecenie, a po akceptacji wykonujemy elementy na własnych maszynach.</p>
            <p className="mt-4 max-w-[40rem] text-muted">Obsługujemy klientów indywidualnych, hurtownie i firmy budowlane. Gzyms, bonię czy listwę zrobimy też w wymiarze, którego nie ma w katalogu.</p>
            <Link href="/o-firmie" className="btn btn-outline mt-8">Poznaj firmę</Link>
          </div>
          <figure className="flex items-center gap-6 lg:col-span-5 lg:flex-col lg:items-start"><Image src={plaque.src} alt={plaque.alt} width={plaque.width} height={plaque.height} sizes="280px" className="h-auto w-32 shrink-0 mix-blend-multiply sm:w-44 lg:w-64" /><figcaption className="max-w-[22rem]"><strong className="font-semibold">Orły Polskiego Budownictwa 2008</strong><br />Wyróżnienie w kategorii usługi dla budownictwa.</figcaption></figure>
        </div>
      </section>
      <section className="section wrap" aria-labelledby="realizacje">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-14"><h2 id="realizacje" className="t-title">Realizacje</h2><Link href="/realizacje" className="link">Wszystkie realizacje</Link></div>
        <ProjectGallery projects={projects.slice(0, 5)} layout={[{ cell: "md:col-span-8", ratio: "aspect-[3/2]" }, { cell: "md:col-span-4", ratio: "aspect-[3/4]" }, { cell: "md:col-span-4", ratio: "aspect-[4/5]" }, { cell: "md:col-span-4", ratio: "aspect-[4/5]" }, { cell: "md:col-span-4", ratio: "aspect-[4/5]" }]} />
      </section>
      <section className="wrap pb-[var(--space-section)]" aria-labelledby="porady">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4"><h2 id="porady" className="t-title">Zanim zaczniesz montaż</h2><Link href="/inspiracje" className="link">Wszystkie porady</Link></div>
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12"><div className="lg:col-span-7"><ArticleCard article={articles[1]!} large /></div><div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-y-8">{[articles[3]!, articles[7]!].map((a) => <ArticleCard key={a.slug} article={a} />)}</div></div>
      </section>
      <ContactCta />
    </>
  );
}

import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Photo } from "@/components/ui/photo";
import { getArticle, image, productsIn, summarise } from "@/data";
import { pageMeta } from "@/lib/seo";

const description = "Kształtki styropianowe na zamówienie: kątowniki, ceowniki, wkłady, walce i bryły. Sześć wzorów w stałej ofercie, pozostałe według rysunku.";
export const metadata = pageMeta("Kształtki styropianowe", description, "/ksztaltki-styropianowe", "/images/original/ksztaltki-wzory.webp");

const STEPS = [
  { title: "Wyślij wymiary", text: "Szkic, rysunek techniczny, plik albo zdjęcie elementu. Podaj materiał i liczbę sztuk." },
  { title: "Zaakceptuj wzór", text: "Doradzimy materiał, przygotujemy wzór i wycenę." },
  { title: "Odbierz serię", text: "Po akceptacji ruszamy z produkcją. Termin zależy od wielkości zamówienia." },
];
const USES = ["Kątowniki i ceowniki do transportu mebli", "Zabezpieczenia drzwi i okien", "Narożniki", "Kształtki żebrowane", "Wkłady do puf i siedzisk", "Walce, stożki i bryły", "Opakowania do AGD i RTV", "Opakowania i tacki do żywności", "Płyty odporne na ściskanie"];

export default function ShapesPage() {
  const guide = getArticle("ksztaltki-styropianowe-na-zamowienie-jak-kupic")!;
  return (
    <>
      <PageHeader title="Kształtki styropianowe" lead="Sześć wzorów mamy w stałej ofercie. Każdy inny kształt wycinamy z EPS lub XPS według projektu." crumbs={[{ label: "Dla przemysłu", href: "/dla-przemyslu" }, { label: "Kształtki styropianowe", href: "/ksztaltki-styropianowe" }]} />
      <div className="wrap grid grid-cols-2 gap-4 md:grid-cols-12 lg:gap-6">
        <Photo image={image("ksztaltki-stos")} preload sizes="(min-width: 768px) 60vw, 100vw" className="col-span-2 aspect-[3/2] md:col-span-7" />
        <Photo image={image("ksztaltki-formatki")} sizes="(min-width: 768px) 40vw, 50vw" className="aspect-square md:col-span-5 md:aspect-auto" />
        <Photo image={image("ksztaltki-teownik")} sizes="(min-width: 768px) 30vw, 50vw" className="aspect-square md:col-span-4 md:aspect-[4/3]" />
        <Photo image={image("ksztaltki-grzebien")} sizes="(min-width: 768px) 66vw, 100vw" className="col-span-2 aspect-[2/1] md:col-span-8 md:aspect-auto" />
      </div>
      <section className="section wrap" aria-labelledby="wzory"><h2 id="wzory" className="t-title mb-10">Wzory w stałej ofercie</h2><ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6">{productsIn("ksztaltki-styropianowe").map((p) => <li key={p.slug}><ProductCard product={summarise(p)} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 50vw" /></li>)}</ul></section>
      <section className="bg-hydro" aria-labelledby="zamowienie"><div className="section wrap">
        <h2 id="zamowienie" className="t-title">Jak zamówić</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">{STEPS.map((s, i) => <li key={s.title} className="border-t-2 border-grafit pt-5"><span className="t-heading t-data">{i + 1}. {s.title}</span><p className="mt-2">{s.text}</p></li>)}</ol>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"><Link href="/kontakt?temat=przemysl" className="btn btn-dark">Wyślij zapytanie</Link><Link href={`/inspiracje/${guide.slug}`} className="link">Jakie informacje przygotować?</Link></div>
      </div></section>
      <section className="section wrap grid gap-x-14 gap-y-8 lg:grid-cols-12" aria-labelledby="zastosowanie"><h2 id="zastosowanie" className="t-title lg:col-span-5">Co najczęściej wycinamy</h2><ul className="border-t border-line lg:col-span-7 lg:columns-2 lg:gap-10">{USES.map((u) => <li key={u} className="break-inside-avoid border-b border-line py-3.5">{u}</li>)}</ul></section>
      <ContactCta />
    </>
  );
}

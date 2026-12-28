import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Photo } from "@/components/ui/photo";
import { image } from "@/data";
import { COMPANY } from "@/data/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("O firmie", "Styroplast z Kielc produkuje sztukaterię, kształtki i elementy izolacyjne ze styropianu i styroduru.", "/o-firmie", "/images/original/targi-stoisko.webp");
const WORK = [
  { title: "Projekt pod zlecenie", text: "Dopasowujemy projekt do potrzeb klienta i zaczynamy produkcję po jego akceptacji." },
  { title: "Własne maszyny", text: "Wycinamy styropian i styrodur, frezujemy też płyty, drewno i aluminium na ploterze CNC." },
  { title: "Wymiary spoza katalogu", text: "Gzyms, bonię i otulinę wykonujemy według podanych wymiarów, rysunku albo zdjęcia." },
  { title: "Dwa lata gwarancji", text: "Tyle obejmuje gwarancja na nasze produkty." },
];

export default function AboutPage() {
  const plaque = image("dyplom");
  return (
    <>
      <PageHeader title="Styropian w kształcie, którego potrzebujesz" lead="Styroplast to producent wyrobów ze styropianu i styroduru z siedzibą w Kielcach." crumbs={[{ label: "O firmie", href: "/o-firmie" }]} />
      <div className="wrap grid gap-6 md:grid-cols-12">
        <figure className="md:col-span-8"><Photo image={image("willa-front")} preload sizes="(min-width: 768px) 66vw, 100vw" className="aspect-[3/2]" /><figcaption className="mt-3 text-muted">Willa z gzymsami, boniami i kolumnami Styroplast</figcaption></figure>
        <figure className="md:col-span-4 md:self-end"><Photo image={image("targi-stoisko")} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[4/3]" /><figcaption className="mt-3 text-muted">Nasze stoisko na targach w Kielcach</figcaption></figure>
      </div>
      <section className="section wrap grid gap-x-14 gap-y-10 lg:grid-cols-12" aria-labelledby="praca"><h2 id="praca" className="t-title lg:col-span-5">Jak pracujemy</h2><dl className="border-t border-line lg:col-span-7">{WORK.map((w) => <div key={w.title} className="grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[14rem_1fr]"><dt className="t-sub">{w.title}</dt><dd className="text-muted">{w.text}</dd></div>)}</dl></section>
      <section className="bg-tynk" aria-labelledby="wyroznienie"><div className="wrap section grid items-center gap-x-14 gap-y-10 md:grid-cols-12">
        <Image src={plaque.src} alt={plaque.alt} width={plaque.width} height={plaque.height} sizes="300px" className="h-auto w-56 mix-blend-multiply md:col-span-4 md:w-72" />
        <div className="md:col-span-8"><h2 id="wyroznienie" className="t-heading">Wyróżnienie w konkursie Orły Polskiego Budownictwa 2008</h2><p className="mt-4 max-w-[38rem]">Otrzymaliśmy je w kategorii usługi dla budownictwa. Dziś wspieramy też lokalny sport jako partner projektu Iskra Business.</p></div>
      </div></section>
      <section className="section wrap grid gap-x-14 gap-y-6 lg:grid-cols-12" aria-labelledby="partnerzy"><h2 id="partnerzy" className="t-title lg:col-span-7">Prowadzisz hurtownię, sklep lub firmę okienną?</h2><div className="lg:col-span-5"><p className="t-lead">Szukamy partnerów handlowych w całej Polsce.</p><Link href="/kontakt?temat=wspolpraca" className="btn btn-dark mt-6">Zapytaj o współpracę</Link><p className="t-data mt-8 text-muted">{COMPANY.street}, {COMPANY.postalCode} {COMPANY.city}<br />NIP {COMPANY.nip}, REGON {COMPANY.regon}</p></div></section>
      <ContactCta />
    </>
  );
}

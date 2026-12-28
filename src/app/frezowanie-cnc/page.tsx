import Image from "next/image";
import Link from "next/link";
import { PhotoGrid } from "@/components/gallery/photo-grid";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { image } from "@/data";
import { COMPANY } from "@/data/company";
import { MACHINE, MATERIALS, MILLING_IMAGES } from "@/data/milling";
import { pageMeta } from "@/lib/seo";

const description = "Frezowanie i wycinanie CNC w Kielcach na własnym ploterze 2.5D o polu roboczym 2000 × 1500 × 300 mm. Pojedyncze elementy i serie, materiał własny lub powierzony.";
export const metadata = pageMeta("Frezowanie CNC", description, "/frezowanie-cnc", "/images/original/cnc-plyta.webp");

export default function MillingPage() {
  const machine = image("cnc-maszyna");
  return (
    <>
      <PageHeader title="Frezowanie CNC" lead="Frezujemy i wycinamy na własnym ploterze. Zrobimy jeden element albo całą serię, z naszego materiału lub z Twojego." crumbs={[{ label: "Frezowanie CNC", href: "/frezowanie-cnc" }]} />
      <section className="wrap grid items-center gap-x-12 gap-y-8 pb-[var(--space-section)] lg:grid-cols-2" aria-labelledby="maszyna">
        <div className="grid place-items-center bg-tynk p-6 md:p-10"><Image src={machine.src} alt={machine.alt} width={machine.width} height={machine.height} preload sizes="(min-width: 1024px) 40vw, 90vw" className="h-auto w-full max-w-[36rem] mix-blend-multiply" /></div>
        <div>
          <h2 id="maszyna" className="t-heading">Własna maszyna, bez pośredników</h2>
          <dl className="t-data mt-5 border-t border-line">{MACHINE.map(([k, v]) => <div key={k} className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-line py-3"><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
          <p className="mt-5"><strong className="font-semibold">Stół próżniowy</strong> przysysa płytę do powierzchni. Cięcie jest szybkie i czyste, a mocowania mechaniczne nie uszkadzają materiału.</p>
          <p className="mt-3"><strong className="font-semibold">Skaner dotykowy</strong> odczytuje obrys płaskiego elementu i obiekty 2.5D. Dzięki temu powielimy część, którą już masz.</p>
        </div>
      </section>
      <section className="bg-hydro" aria-labelledby="materialy"><div className="wrap section grid gap-x-12 gap-y-10 lg:grid-cols-2">
        <div><h2 id="materialy" className="t-title">Co obrabiamy</h2><ul className="mt-6 grid grid-cols-2 gap-x-8 border-t border-grafit/25">{MATERIALS.map((m) => <li key={m} className="border-b border-grafit/25 py-2.5 font-medium">{m}</li>)}</ul></div>
        <div><h2 className="t-title">Co przygotować do wyceny</h2>
          <ol className="mt-6 list-decimal space-y-2 pl-5 marker:font-semibold"><li>Rysunek techniczny lub plik graficzny. Wystarczy też szkic odręczny.</li><li>Rodzaj materiału i informację, czy go dostarczysz.</li><li>Liczbę detali.</li></ol>
          <p className="mt-4">Cena zależy od czasu pracy maszyny i ceny materiału. Rysunek wyślij na <a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a>.</p>
          <Link href="/kontakt?temat=przemysl" className="btn btn-primary mt-7">Zapytaj o wycenę frezowania</Link>
        </div>
      </div></section>
      <section className="wrap section" aria-labelledby="przyklady"><h2 id="przyklady" className="t-title mb-6">Przykłady obróbki</h2><PhotoGrid images={MILLING_IMAGES.map(image)} title="Przykłady obróbki CNC" /></section>
      <ContactCta />
    </>
  );
}

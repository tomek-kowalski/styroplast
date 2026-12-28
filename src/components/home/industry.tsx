import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { image } from "@/data";
import { INDUSTRY } from "@/data/industry";

export function HomeIndustry() {
  return (
    <section className="bg-hydro" aria-labelledby="przemysl">
      <div className="grid lg:grid-cols-2">
        <Photo image={image("ksztaltki-wzory")} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-full" />
        <div className="px-[var(--gutter)] py-[var(--space-section)] lg:max-w-[45rem] lg:pl-16">
          <h2 id="przemysl" className="t-title">Produkujemy na własnych maszynach</h2>
          <p className="t-lead mt-5">Wycinamy styropian i styrodur, a płyty, drewno i aluminium frezujemy na ploterze CNC. Prześlij rysunek, wykonamy jedną sztukę albo serię.</p>
          <dl className="mt-6 border-t border-grafit/25">
            {INDUSTRY.map((x) => <div key={x.id} className="border-b border-grafit/25 py-2.5"><dt className="font-semibold"><Link href={x.href} className="underline decoration-grafit/40 underline-offset-4 hover:decoration-zar-dark">{x.title}</Link></dt><dd className="mt-0.5">{x.short}</dd></div>)}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><Link href="/kontakt?temat=przemysl" className="btn btn-dark">Zapytaj o wykonanie</Link><Link href="/frezowanie-cnc" className="link inline-flex min-h-11 items-center">Zobacz frezowanie CNC</Link></div>
        </div>
      </div>
    </section>
  );
}

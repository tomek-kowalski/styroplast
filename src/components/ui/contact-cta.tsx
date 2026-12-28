import Link from "next/link";
import { COMPANY } from "@/data/company";

export function ContactCta() {
  return (
    <section className="on-dark bg-grafit text-white" aria-labelledby="kontakt-cta">
      <div className="wrap grid gap-x-16 gap-y-12 py-[var(--space-section)] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="kontakt-cta" className="t-title">Porozmawiajmy o Twoim elemencie</h2>
          <p className="t-lead mt-5 max-w-[32rem] text-white/80">Doradzimy profil do pokoju, policzymy gzyms na elewację i wycenimy kształtkę według rysunku.</p>
        </div>
        <div className="lg:col-span-6">
          <ul className="border-t border-white/25">
            {COMPANY.phones.map((p) => <li key={p.href} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-white/25 py-4"><span className="text-white/80">{p.person}</span><a href={p.href} className="t-heading t-data underline-offset-4 hover:underline">{p.label}</a></li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/kontakt?temat=dom" className="btn btn-primary">Zapytaj o produkt do domu</Link><Link href="/kontakt?temat=przemysl" className="btn btn-outline">Wyślij zapytanie dla firmy</Link></div>
        </div>
      </div>
    </section>
  );
}

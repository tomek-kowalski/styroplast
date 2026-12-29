import { Suspense } from "react";
import { ContactForm } from "@/components/ui/contact-form";
import { CopyButton } from "@/components/ui/copy-button";
import { PageHeader } from "@/components/ui/page-header";
import { COMPANY } from "@/data/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Kontakt", "Telefon, e-mail i adres firmy Styroplast w Kielcach. Zapytaj o wycenę elementu.", "/kontakt");

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Kontakt" lead="Do wyceny przygotuj wymiary, materiał i liczbę sztuk. Rysunek lub zdjęcie wyślij e-mailem." crumbs={[{ label: "Kontakt", href: "/kontakt" }]} />
      <div className="wrap grid gap-x-14 gap-y-14 pb-[var(--space-section)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ul className="on-dark bg-grafit p-6 text-white md:p-9">{COMPANY.phones.map((p) => <li key={p.href} className="border-b border-white/25 pb-5 not-first:pt-5"><span className="block text-white/80">{p.person}</span><a href={p.href} className="t-heading t-data underline-offset-4 hover:underline">{p.label}</a></li>)}<li className="pt-5"><span className="block text-white/80">E-mail</span><a href={`mailto:${COMPANY.email}`} className="t-sub underline-offset-4 hover:underline">{COMPANY.email}</a></li></ul>
          <address className="mt-9 not-italic"><h2 className="t-sub">Siedziba</h2><p className="mt-2">{COMPANY.street}<br />{COMPANY.postalCode} {COMPANY.city}</p><a href={COMPANY.map} target="_blank" rel="noreferrer" className="link mt-3 inline-block">Pokaż na mapie<span className="sr-only"> (otwiera się w nowej karcie)</span></a><p className="t-data mt-6 text-muted">NIP {COMPANY.nip}<br />REGON {COMPANY.regon}</p></address>
        </div>
        <section className="lg:col-span-7" aria-labelledby="formularz"><h2 id="formularz" className="t-heading mb-6">Napisz do nas</h2><Suspense fallback={<div className="min-h-[36rem]" />}><ContactForm /></Suspense></section>
      </div>
      <section id="dane-do-przelewu" className="bg-tynk" aria-labelledby="przelew"><div className="wrap section">
        <h2 id="przelew" className="t-title mb-6">Dane do przelewu</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {COMPANY.accounts.map((a) => (
            <li key={a.title} className="bg-white p-5 md:p-7">
              <h3 className="t-heading">{a.title}</h3><p className="text-muted">{a.use}</p>
              <dl className="mt-5 space-y-3">
                <div><dt className="text-[0.9375rem] text-muted">Bank</dt><dd className="font-semibold">{a.bank}</dd></div>
                <div><dt className="text-[0.9375rem] text-muted">{a.label}</dt><dd className="t-data t-sub">{a.number}</dd></div>
                {a.swift && <div><dt className="text-[0.9375rem] text-muted">SWIFT</dt><dd className="t-data t-sub">{a.swift}</dd></div>}
              </dl>
              <div className="mt-5 flex flex-wrap items-center gap-3"><CopyButton value={a.number} label={`Kopiuj numer: ${a.title}`} /></div>
            </li>
          ))}
        </ul>
      </div></section>
    </>
  );
}

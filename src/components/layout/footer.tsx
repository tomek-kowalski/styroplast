import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/data/company";
import { ASSEMBLY_NAV, GALLERY_NAV, MAIN_NAV, MILLING_LINK, PRODUCT_NAV } from "@/data/navigation";
import payments from "../../../public/images/payments/platnosci1.webp";
import cards from "../../../public/images/payments/platnosci2.webp";
import { Logo } from "./logo";

const live = COMPANY.live;
export function Footer() {
  const link = "inline-block py-1 text-white/80 underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="on-dark bg-grafit text-white">
      <section aria-label="Metody płatności" className="border-y border-white/20">
        <div className="wrap grid items-end gap-x-10 gap-y-6 py-7 md:grid-cols-2">
          <Image src={payments} alt="Przelewy24, Apple Pay i Google Pay" sizes="(min-width: 768px) 45vw, 90vw" className="h-auto w-full max-w-[38.4rem]" />
          <Image src={cards} alt="BLIK, PayPo, Visa i Mastercard" sizes="(min-width: 768px) 45vw, 90vw" className="h-auto w-full max-w-[38.4rem] md:ml-auto" />
        </div>
      </section>
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo className="block w-48" />
          <address className="mt-7 not-italic text-white/80">
            {COMPANY.street}<br />{COMPANY.postalCode} {COMPANY.city}
            <span className="t-data mt-4 block">{COMPANY.phones.map((p) => <a key={p.href} href={p.href} className="block w-fit py-1 underline-offset-4 hover:text-white hover:underline">{p.label}</a>)}</span>
            <a href={`mailto:${COMPANY.email}`} className={link}>{COMPANY.email}</a>
            <span className="t-data mt-4 block text-[0.9375rem]">NIP {COMPANY.nip}<br />REGON {COMPANY.regon}</span>
          </address>
        </div>
        <FooterNav title="Produkty" className="lg:col-span-4" links={[...PRODUCT_NAV.slice(0, 2).map((g) => ({ label: g.title, href: g.href })), ...PRODUCT_NAV[2]!.links.slice(0, 2), ...PRODUCT_NAV[3]!.links, PRODUCT_NAV[0]!.links[6]!]} link={link} />
        <FooterNav title="Firma" className="lg:col-span-2" links={[MILLING_LINK, { label: GALLERY_NAV.title, href: GALLERY_NAV.href }, { label: "Realizacje", href: "/realizacje" }, ...MAIN_NAV]} link={link} />
        <nav aria-label="Obsługa klienta" className="lg:col-span-2">
          <h2 className="t-sub">Obsługa klienta</h2>
          <ul className="mt-4">
            <li><Link href="/koszyk" className={link}>Koszyk</Link></li>
            <li><Link href={ASSEMBLY_NAV.href} className={link}>Instrukcje montażu</Link></li>
            <li><a href={live.downloads} className={link}>Pliki do pobrania</a></li>
            <li><a href={live.terms} className={link}>Regulamin sklepu</a></li>
          </ul>
        </nav>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/20 py-6 text-[0.9375rem] text-white/80">
        <p>© {new Date().getFullYear()} Styroplast. Wersja demonstracyjna nowego serwisu.</p>
        <p className="flex flex-wrap gap-x-6"><a href={live.privacy} className="underline-offset-4 hover:underline">Polityka prywatności</a><a href={live.cookies} className="underline-offset-4 hover:underline">Pliki cookies</a></p>
      </div>
    </footer>
  );
}

function FooterNav({ title, links, link, className }: { title: string; links: { label: string; href: string }[]; link: string; className: string }) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="t-sub">{title}</h2>
      <ul className="mt-4">{links.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
    </nav>
  );
}

import clsx from "clsx";
import { FileText } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/products/product-card";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { getProduct, image, summarise } from "@/data";
import { getGuide, GUIDES, type GuideStep } from "@/data/guides";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g ? pageMeta(g.title, g.lead, `/montaz/${g.slug}`, image(g.cover).src) : {};
}

function Step({ step, number }: { step: GuideStep; number: number }) {
  return (
    <li className="grid items-start gap-x-12 gap-y-5 border-t border-line py-8 lg:grid-cols-2">
      <div className="flex gap-5"><span aria-hidden="true" className="t-title t-data w-9 shrink-0 text-zar-dark">{number}</span><div className="min-w-0"><h3 className="t-heading">{step.title}</h3><div className="mt-3 max-w-[var(--container-read)] space-y-3">{step.text.map((t) => <p key={t}>{t}</p>)}</div></div></div>
      <ul className={clsx("flex flex-wrap gap-3", !step.round && step.images.length > 1 && "sm:grid sm:grid-cols-2")}>
        {step.images.map((id) => { const x = image(id); return <li key={id} className={step.round ? "w-44 sm:w-52" : step.images.length > 1 ? "w-full" : "w-full max-w-[34rem]"}><Image src={x.src} alt={x.alt} width={x.width} height={x.height} sizes={step.round ? "208px" : "(min-width: 1024px) 34vw, 90vw"} className={clsx("w-full object-cover", step.round ? "aspect-square rounded-full" : "aspect-[3/2]")} /></li>; })}
      </ul>
    </li>
  );
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const tape = g.note?.image ? image(g.note.image) : null;
  return (
    <>
      <PageHeader title={g.title} lead={g.lead} crumbs={[{ label: "Montaż", href: "/montaz" }, { label: g.menu, href: `/montaz/${g.slug}` }]} />
      <nav aria-label="Instrukcje montażu" className="wrap pb-8"><ul className="flex flex-wrap gap-2">{GUIDES.map((x) => <li key={x.slug}><Link href={`/montaz/${x.slug}`} aria-current={x.slug === g.slug ? "page" : undefined} className={clsx("flex min-h-11 items-center rounded-control px-4 font-medium", x.slug === g.slug ? "bg-grafit text-white" : "bg-tynk hover:bg-line")}>{x.menu}</Link></li>)}</ul></nav>
      <section className="wrap pb-10" aria-labelledby="kroki"><h2 id="kroki" className="sr-only">Kolejne kroki</h2><ol>{g.steps.map((s, i) => <Step key={s.title} step={s} number={i + 1} />)}</ol></section>
      {g.note && <section className="bg-tynk" aria-labelledby="uwaga"><div className="wrap flex flex-wrap items-center gap-x-12 gap-y-6 py-10 md:flex-nowrap">{tape && <Image src={tape.src} alt={tape.alt} width={tape.width} height={tape.height} sizes="160px" className="w-40 shrink-0 mix-blend-multiply" />}<div><h2 id="uwaga" className="t-heading">{g.note.title}</h2><div className="mt-3 max-w-[var(--container-read)] space-y-3">{g.note.text.map((t) => <p key={t}>{t}</p>)}</div></div></div></section>}
      {g.extra && <section className="bg-tynk" aria-labelledby="dodatek"><div className="wrap py-10 md:py-12"><h2 id="dodatek" className="t-title mb-6">{g.extra.title}</h2><ol className="grid gap-5 sm:grid-cols-3">{g.extra.steps.map((s, i) => { const x = image(s.images[0]!); return <li key={s.title}><Image src={x.src} alt={x.alt} width={x.width} height={x.height} sizes="(min-width: 640px) 30vw, 90vw" className="w-full bg-white" /><h3 className="t-sub mt-3">{i + 1}. {s.title}</h3><p className="mt-1 text-muted">{s.text[0]}</p></li>; })}</ol></div></section>}
      <section className="wrap section" aria-labelledby="produkty-montaz">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-2"><h2 id="produkty-montaz" className="t-title">Kup do tego montażu</h2><Link href={g.shop.href} className="link">{g.shop.label}</Link></div>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4">{g.products.map((s) => <li key={s}><ProductCard product={summarise(getProduct(s)!)} /></li>)}</ul>
        {g.pdf && <a href={g.pdf.href} className="mt-10 flex min-h-14 items-center gap-3 border-y border-line py-3 underline-offset-4 hover:underline"><FileText size={20} aria-hidden="true" className="shrink-0 text-zar-dark" /><span className="font-semibold">{g.pdf.label}</span><span className="t-data ml-auto text-muted">{g.pdf.size}</span></a>}
        <p className="mt-5 max-w-[46rem] text-[0.9375rem] text-muted">Wymienione kleje i zaprawy są propozycją. Styroplast nie odpowiada za montaż wykonany przez klienta ani za spękane złączenia.</p>
      </section>
      <ContactCta />
    </>
  );
}

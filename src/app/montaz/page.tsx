import { FileText } from "lucide-react";
import Link from "next/link";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Photo } from "@/components/ui/photo";
import { image } from "@/data";
import { GUIDES } from "@/data/guides";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Montaż", "Instrukcje montażu sztukaterii wewnętrznej, sztukaterii elewacyjnej i deski elewacyjnej Styroplast krok po kroku.", "/montaz");

export default function AssemblyPage() {
  const files = [...new Map(GUIDES.flatMap((g) => (g.pdf ? [[g.pdf.href, g.pdf] as const] : []))).values()];
  return (
    <>
      <PageHeader title="Montaż" lead="Jak zamontować sztukaterię i deskę elewacyjną, krok po kroku, według instrukcji producenta." crumbs={[{ label: "Montaż", href: "/montaz" }]} />
      <ul className="wrap grid gap-4 pb-10 sm:grid-cols-3">
        {GUIDES.map((g) => (
          <li key={g.slug}><article className="group relative flex h-full flex-col bg-tynk p-4 transition-colors hover:bg-line">
            <Photo image={image(g.cover)} alt="" sizes="(min-width: 640px) 30vw, 90vw" className="aspect-[4/3]" />
            <h2 className="t-sub mt-4"><Link href={`/montaz/${g.slug}`} className="decoration-zar decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{g.title}</Link></h2>
            <p className="mt-1.5 text-muted">{g.lead}</p>
          </article></li>
        ))}
      </ul>
      <section className="wrap pb-[var(--space-section)]" aria-labelledby="pliki"><h2 id="pliki" className="t-heading mb-4">Instrukcje do pobrania</h2>
        <ul className="border-t border-line">{files.map((f) => <li key={f.href}><a href={f.href} className="flex min-h-14 items-center gap-3 border-b border-line py-3 underline-offset-4 hover:underline"><FileText size={20} aria-hidden="true" className="shrink-0 text-zar-dark" /><span className="font-semibold">{f.label}</span><span className="t-data ml-auto text-muted">{f.size}</span></a></li>)}</ul>
      </section>
      <ContactCta />
    </>
  );
}

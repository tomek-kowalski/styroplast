import Link from "next/link";
import { ContactCta } from "@/components/ui/contact-cta";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Photo } from "@/components/ui/photo";
import { image } from "@/data";
import { INDUSTRY } from "@/data/industry";
import { pageMeta } from "@/lib/seo";

const description = "Kształtki, zabezpieczenia transportowe, otuliny, szalunek tracony, ciepły parapet i frezowanie CNC. Produkcja z EPS i XPS na zamówienie w Kielcach.";
export const metadata = pageMeta("Dla przemysłu", description, "/dla-przemyslu", "/images/original/ksztaltki-perforacja.webp");

export default function IndustryPage() {
  return (
    <>
      <div className="bg-hydro">
        <div className="wrap pt-6 md:pt-8"><Breadcrumbs items={[{ label: "Dla przemysłu", href: "/dla-przemyslu" }]} /></div>
        <div className="wrap grid items-end gap-x-14 gap-y-10 pt-10 lg:grid-cols-12 lg:pt-14">
          <div className="lg:col-span-5 lg:pb-16"><h1 className="t-title">Elementy z EPS i XPS pod Twój projekt</h1><p className="t-lead mt-5">Od pojedynczej sztuki po duże nakłady. Do wyceny wystarczą wymiary, materiał i liczba sztuk.</p><Link href="/kontakt?temat=przemysl" className="btn btn-dark mt-8">Skontaktuj się z działem technicznym</Link></div>
          <Photo image={image("ksztaltki-perforacja")} preload sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[3/2] lg:col-span-7" />
        </div>
      </div>
      <nav aria-label="Usługi" className="wrap py-10"><ul className="flex flex-wrap gap-2">{INDUSTRY.map((x) => <li key={x.id}><Link href={x.href} className="flex min-h-11 items-center rounded-control bg-hydro px-4 font-medium hover:bg-hydro-deep">{x.title}</Link></li>)}</ul></nav>
      <div className="wrap pb-[var(--space-section)]">
        {INDUSTRY.slice(1).map((x, i) => (
          <section key={x.id} id={x.id} aria-labelledby={`${x.id}-h`} className="grid items-start gap-x-14 gap-y-8 border-t border-line py-14 md:py-20 lg:grid-cols-12">
            <div className={i % 2 ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
              <h2 id={`${x.id}-h`} className="t-heading">{x.title}</h2><p className="mt-4">{x.text}</p>
              <ul className="mt-5 list-disc space-y-1.5 pl-5 marker:text-zar-dark">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {x.id === "otuliny" && <Link href="/produkty/otuliny-izolacyjne" className="link mt-6 inline-block">Wzory i ceny otulin</Link>}
              {x.id === "frezowanie-cnc" && <p className="t-data mt-6 bg-hydro p-5"><strong className="font-semibold">Pole robocze</strong><br />2000 × 1500 × 300 mm<br /><Link href="/frezowanie-cnc" className="link mt-3 inline-block">Maszyna, materiały i przykłady</Link></p>}
              {x.id === "szalunek-tracony" && <div className="mt-6 max-w-sm"><Photo image={image("szalunek-szkic")} sizes="380px" className="aspect-[1000/550] !bg-white" imgClassName="!object-contain" /></div>}
            </div>
            <div className={`grid gap-4 lg:col-span-7 ${x.images.length > 1 ? "grid-cols-2" : ""}`}>{x.images.map((id) => <Photo key={id} image={image(id)} sizes={x.images.length > 1 ? "(min-width: 1024px) 28vw, 50vw" : "(min-width: 1024px) 56vw, 100vw"} className={x.images.length > 1 ? "aspect-[4/5]" : "aspect-[3/2]"} />)}</div>
          </section>
        ))}
      </div>
      <ContactCta />
    </>
  );
}

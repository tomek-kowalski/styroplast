import Link from "next/link";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Photo } from "@/components/ui/photo";
import { GALLERY, photosOf } from "@/data/gallery";
import { plural } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Galeria", "Zdjęcia realizacji Styroplast: sztukateria zewnętrzna i wewnętrzna, deska elewacyjna, detale, litery i dekoracje.", "/galeria", "/images/gallery/sztukateria-zewnetrzna-001.webp");

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Galeria" lead="Zdjęcia domów, wnętrz i detali z elementami, które wykonaliśmy." crumbs={[{ label: "Galeria", href: "/galeria" }]} />
      <ul className="wrap grid grid-cols-1 gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        {GALLERY.map((s) => { const photos = photosOf(s); return (
          <li key={s.slug}><article className="group relative flex h-full flex-col bg-tynk p-4 transition-colors hover:bg-line">
            <Photo image={photos[0]!} alt="" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="aspect-[4/3]" />
            <h2 className="t-sub mt-4"><Link href={`/galeria/${s.slug}`} className="decoration-zar decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{s.title}</Link></h2>
            <p className="t-data text-muted">{plural(photos.length, "zdjęcie", "zdjęcia", "zdjęć")}</p>
          </article></li>); })}
      </ul>
      <p className="wrap pb-[var(--space-section)]"><Link href="/realizacje" className="link">Zobacz wybrane realizacje z opisami</Link></p>
      <ContactCta />
    </>
  );
}

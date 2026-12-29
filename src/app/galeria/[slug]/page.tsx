import clsx from "clsx";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryBrowser } from "@/components/gallery/gallery-browser";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { GALLERY, getSection, photosOf } from "@/data/gallery";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => GALLERY.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSection((await params).slug);
  return s ? pageMeta(`Galeria: ${s.title}`, s.lead, `/galeria/${s.slug}`, photosOf(s)[0]!.src) : {};
}

export default async function GallerySectionPage({ params }: Props) {
  const s = getSection((await params).slug);
  if (!s) notFound();
  const photos = photosOf(s);
  const groups = Object.entries(s.groups).map(([id, g]) => ({ id, label: g.label, count: photos.filter((p) => p.group === id).length }));
  return (
    <>
      <PageHeader title={s.title} lead={s.lead} crumbs={[{ label: "Galeria", href: "/galeria" }, { label: s.title, href: `/galeria/${s.slug}` }]} />
      <nav aria-label="Działy galerii" className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 pb-6"><ul className="flex flex-wrap gap-2">{GALLERY.map((x) => <li key={x.slug}><Link href={`/galeria/${x.slug}`} aria-current={x.slug === s.slug ? "page" : undefined} className={clsx("flex min-h-11 items-center rounded-control px-4 font-medium", x.slug === s.slug ? "bg-hydro" : "bg-tynk hover:bg-line")}>{x.title}</Link></li>)}</ul>{s.shop && <Link href={s.shop.href} className="link lg:ml-auto">{s.shop.label}</Link>}</nav>
      <div className="wrap pb-[var(--space-section)]"><GalleryBrowser key={s.slug} photos={photos} groups={groups} title={`Galeria: ${s.title}`} /></div>
      <ContactCta />
    </>
  );
}

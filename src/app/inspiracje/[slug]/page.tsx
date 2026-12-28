import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody, anchor } from "@/components/articles/article-body";
import { ArticleCard } from "@/components/articles/article-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { articles, getArticle } from "@/data";
import { formatDate } from "@/lib/format";
import { pageMeta, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? pageMeta(a.title, a.excerpt, `/inspiracje/${a.slug}`, a.image.src) : {};
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const toc = a.blocks.flatMap((b) => (b.type === "h2" ? [b.text] : []));
  return (
    <>
      <article>
        <header className="wrap pt-6 md:pt-8"><Breadcrumbs items={[{ label: "Inspiracje i porady", href: "/inspiracje" }, { label: a.title, href: `/inspiracje/${a.slug}` }]} /><h1 className="t-title mt-8 max-w-[24ch] md:mt-12">{a.title}</h1><p className="mt-5 text-muted"><time dateTime={a.date}>{formatDate(a.date)}</time>, {a.minutes} min czytania</p></header>
        <div className="wrap mt-10"><Photo image={a.image} alt="" preload sizes="(min-width: 1600px) 1440px, 100vw" className="aspect-[16/9] md:aspect-[21/9]" /></div>
        <div className="wrap grid gap-x-14 gap-y-10 py-12 md:py-16 lg:grid-cols-12">
          {toc.length > 1 && <nav aria-label="Spis treści" className="min-w-0 lg:col-span-4"><div className="lg:sticky lg:top-28 lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto"><h2 className="t-sub">W tym artykule</h2><ul className="mt-3">{toc.map((t) => <li key={t}><a href={`#${anchor(t)}`} className="block py-1.5 text-muted underline-offset-4 hover:text-grafit hover:underline">{t}</a></li>)}</ul></div></nav>}
          <div className="min-w-0 lg:col-span-8"><ArticleBody blocks={a.blocks} /></div>
        </div>
      </article>
      <section className="bg-tynk" aria-labelledby="dalej"><div className="wrap section"><h2 id="dalej" className="t-heading mb-8">Czytaj dalej</h2><ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{articles.filter((x) => x.slug !== a.slug).slice(0, 3).map((x) => <li key={x.slug}><ArticleCard article={x} /></li>)}</ul></div></section>
      <JsonLd data={{ "@type": "Article", headline: a.title, datePublished: a.date, image: SITE_URL + a.image.src, publisher: { "@type": "Organization", name: "Styroplast" } }} />
    </>
  );
}

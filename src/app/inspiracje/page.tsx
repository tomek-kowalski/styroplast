import { ArticleCard } from "@/components/articles/article-card";
import { PageHeader } from "@/components/ui/page-header";
import { articles } from "@/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Inspiracje i porady", "Poradniki o doborze, montażu i malowaniu sztukaterii oraz o materiałach EPS i XPS.", "/inspiracje");

export default function ArticlesPage() {
  const [first, ...rest] = articles;
  return (
    <>
      <PageHeader title="Inspiracje i porady" lead="Jak dobrać profil, czym go przykleić i kiedy wybrać EPS, a kiedy XPS." crumbs={[{ label: "Inspiracje i porady", href: "/inspiracje" }]} />
      <div className="wrap pb-[var(--space-section)]"><ArticleCard article={first!} large heading="h2" /><ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">{rest.map((a) => <li key={a.slug}><ArticleCard article={a} heading="h2" /></li>)}</ul></div>
    </>
  );
}

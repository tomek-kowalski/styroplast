import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { formatDate } from "@/lib/format";
import type { Article } from "@/types";

export function ArticleCard({ article: a, large, heading: H = "h3" }: { article: Article; large?: boolean; heading?: "h2" | "h3" }) {
  return (
    <article className="group relative">
      <Photo image={a.image} alt="" sizes={large ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"} className="aspect-[16/9]" />
      <H className={`mt-4 ${large ? "t-heading" : "t-sub"}`}><Link href={`/inspiracje/${a.slug}`} className="decoration-zar decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{a.title}</Link></H>
      {large && <p className="mt-2 max-w-[42rem] text-muted">{a.excerpt}</p>}
      <p className="mt-2 text-[0.9375rem] text-muted"><time dateTime={a.date}>{formatDate(a.date)}</time>, {a.minutes} min czytania</p>
    </article>
  );
}

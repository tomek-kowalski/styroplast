import clsx from "clsx";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { categoryCopy, getCategory, image } from "@/data";

export function CategoryTile({ slug, ratio, sizes, className, href, large, fill }: { slug: string; ratio: string; sizes: string; className?: string; href?: string; large?: boolean; fill?: boolean }) {
  const c = getCategory(slug)!;
  const copy = categoryCopy(slug)!;
  return (
    <article className={clsx("group relative", fill && "md:flex md:flex-col", className)}>
      <Photo image={image(copy.cover!)} alt="" sizes={sizes} className={clsx(ratio, fill && "md:aspect-auto md:grow")} />
      <h3 className={clsx("mt-5", large ? "t-heading" : "t-sub")}><Link href={href ?? `/produkty/${slug}`} className="decoration-zar decoration-2 underline-offset-[0.3em] after:absolute after:inset-0 group-hover:underline">{c.name}</Link></h3>
      <p className="mt-1.5 max-w-[30rem] text-muted">{copy.short}</p>
    </article>
  );
}

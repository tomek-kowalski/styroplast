import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { categoryCopy, getCategory, image } from "@/data";

/** Every category gets the same card: a 4:3 picture at most 200 px high, and its name. */
export function CategoryCard({ slug, name, cover, heading: H = "h3" }: { slug: string; name?: string; cover?: string; heading?: "h2" | "h3" }) {
  return (
    <article data-testid="category-card" className="group relative flex h-full flex-col bg-tynk p-2.5 transition-colors hover:bg-line sm:p-3 lg:p-4">
      <Photo image={image(cover ?? categoryCopy(slug)!.cover!)} alt="" sizes="(min-width: 640px) 267px, 45vw" className="mx-auto aspect-[4/3] w-full max-w-[16.65rem]" />
      <H className="mx-auto flex w-full max-w-[16.65rem] grow items-center justify-between gap-2 pt-2.5 text-[0.9375rem] leading-snug font-semibold sm:text-base">
        <Link href={`/produkty/${slug}`} className="decoration-zar decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{name ?? getCategory(slug)!.name}</Link>
        <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-zar-dark max-sm:hidden" />
      </H>
    </article>
  );
}

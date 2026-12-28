import Image from "next/image";
import Link from "next/link";
import { plural } from "@/lib/format";
import type { ProductSummary } from "@/types";
import { CardAction } from "./card-action";
import { Price } from "./price";

/** Render by default; hovering or focusing shows the technical drawing, which is how professionals tell profiles apart. */
export function ProductCard({ product: p, sizes = "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 50vw", heading: H = "h3" }: { product: ProductSummary; sizes?: string; heading?: "h2" | "h3" }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className={`relative aspect-[4/3] overflow-hidden ${p.image.kind === "drawing" ? "bg-white outline outline-1 -outline-offset-1 outline-line" : "bg-grafit"}`}>
        <Image src={p.image.src} alt="" fill sizes={sizes} className={p.image.kind === "drawing" ? "object-contain p-3" : "object-cover"} />
        {p.drawing && p.drawing.src !== p.image.src && (
          <span aria-hidden="true" className="absolute inset-0 hidden bg-white opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:hover)]:block">
            <Image src={p.drawing.src} alt="" fill sizes={sizes} className="object-contain p-5" />
          </span>
        )}
        {p.hit && <span className="absolute top-0 left-0 bg-zar px-2.5 py-1 text-sm font-semibold text-grafit-deep">Hit</span>}
      </div>
      <H className="mt-2.5 leading-snug font-semibold"><Link href={`/produkt/${p.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{p.name}</Link></H>
      <p className="mt-0.5 text-[0.9375rem] text-muted"><Price min={p.priceMin} max={p.priceMax} unit={p.unit} /></p>
      {p.sizes > 1 && <p className="t-data text-[0.9375rem] text-muted">{plural(p.sizes, "wariant", "warianty", "wariantów")}</p>}
      <div className="mt-auto pt-3"><CardAction product={p} /></div>
    </article>
  );
}

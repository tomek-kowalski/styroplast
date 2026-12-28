"use client";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Price } from "@/components/products/price";
import type { ProductSummary } from "@/types";

export interface ProfileUse { series: string; title: string; text: string; product: ProductSummary }

export function ProfileSwitcher({ patterns }: { patterns: { number: string; uses: ProfileUse[] }[] }) {
  const [pattern, setPattern] = useState(0);
  const [use, setUse] = useState(0);
  const { uses } = patterns[pattern]!;
  const { product } = uses[use]!;
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        <div className="relative aspect-[4/3] overflow-hidden bg-grafit-deep"><Image src={product.image.src} alt={product.name} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" /></div>
      </div>
      <div className="flex flex-col lg:col-span-6">
        <fieldset><legend className="mb-3 text-white/80">Wzór profilu</legend>
          <div className="flex flex-wrap gap-2">{patterns.map((p, i) => <label key={p.number} className={clsx("t-data grid h-12 min-w-14 place-items-center rounded-control border-[1.5px] px-3 font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-zar", i === pattern ? "border-white bg-white text-grafit" : "border-white/40 hover:border-white")}><input type="radio" name="wzor" className="sr-only" checked={i === pattern} onChange={() => setPattern(i)} />{p.number}</label>)}</div>
        </fieldset>
        <fieldset className="mt-5"><legend className="mb-1 text-white/80">Zastosowanie</legend>
          {uses.map((u, i) => (
            <label key={u.series} className={clsx("flex gap-4 border-b border-white/20 py-2.5 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-zar", i !== use && "text-white/80 hover:text-white")}>
              <input type="radio" name="zastosowanie" className="sr-only" checked={i === use} onChange={() => setUse(i)} />
              <span aria-hidden="true" className={clsx("mt-1.5 h-4 w-1 shrink-0", i === use ? "bg-zar" : "bg-white/25")} />
              <span><span className="block font-semibold">{u.title}</span>{i === use && <span className="block text-white/80">{u.text}</span>}</span>
            </label>
          ))}
        </fieldset>
        <div className="mt-auto flex items-center gap-6 pt-8" aria-live="polite">
          {product.drawing && <span className="relative h-24 w-32 shrink-0 bg-white"><Image src={product.drawing.src} alt={product.drawing.alt} fill sizes="128px" className="object-contain p-1" /></span>}
          <p><Link href={`/produkt/${product.slug}`} className="link">{product.name}</Link><span className="mt-1.5 block text-white/80"><Price min={product.priceMin} max={product.priceMax} unit={product.unit} /></span></p>
        </div>
      </div>
    </div>
  );
}

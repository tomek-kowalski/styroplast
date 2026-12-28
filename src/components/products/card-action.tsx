"use client";
import { Check, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cart } from "@/lib/cart";
import type { ProductSummary } from "@/types";

/** One size goes straight to the cart, several sizes need a choice, products without a price need a quote. */
export function CardAction({ product: p }: { product: ProductSummary }) {
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2500);
    return () => clearTimeout(t);
  }, [added]);
  const base = "btn btn-sm relative z-10 w-full";
  if (!p.priceMin) return <Link href={`/kontakt?produkt=${p.slug}`} aria-label={`Zapytaj o wycenę: ${p.name}`} className={`${base} btn-outline`}>Zapytaj o wycenę</Link>;
  if (p.sizes > 1) return <Link href={`/produkt/${p.slug}`} aria-label={`Wybierz wariant: ${p.name}`} className={`${base} btn-outline`}>Wybierz wariant</Link>;
  return (
    <>
      <button type="button" aria-label={`Dodaj do koszyka: ${p.name}`} className={`${base} btn-primary`} onClick={() => { cart.add({ slug: p.slug, name: p.name, image: p.image.src, price: p.priceMin, unit: p.unit, step: p.step, quantity: p.step, variant: p.variant }); setAdded(true); }}>
        {added ? <><Check size={17} aria-hidden="true" />Dodano {p.step} {p.unit}</> : <><ShoppingCart size={17} aria-hidden="true" className="max-sm:hidden" />Dodaj do koszyka</>}
      </button>
      <span aria-live="polite" className="sr-only">{added && `Dodano do koszyka: ${p.name}, ${p.step} ${p.unit}`}</span>
    </>
  );
}

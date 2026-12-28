"use client";
import { Check, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cart } from "@/lib/cart";
import { formatPrice, unitLabel } from "@/lib/format";
import type { PriceUnit, ProductVariant } from "@/types";
import { Quantity } from "./quantity";

interface Props { slug: string; name: string; image: string; price: number; unit: PriceUnit; step: number; variantLabel: string | null; variants: ProductVariant[] }

export function ProductBuy({ slug, name, image, price, unit, step, variantLabel, variants }: Props) {
  const [chosen, setChosen] = useState(0);
  const [quantity, setQuantity] = useState(step);
  const [added, setAdded] = useState<string | null>(null);
  const variant = variants[chosen] ?? null;
  const unitPrice = variant?.price ?? price;
  const amount = `${quantity} ${unit}`;
  return (
    <div>
      <p className="t-data text-[2rem] leading-none font-semibold" data-testid="price">{formatPrice(unitPrice)} <span className="text-base font-normal text-muted">{unitLabel[unit]}, brutto</span></p>
      {variants.length > 0 && (
        <div className="mt-7"><label htmlFor="wariant" className="field-label">{variantLabel}</label>
          <select id="wariant" className="field t-data" value={chosen} onChange={(e) => { setChosen(Number(e.target.value)); setAdded(null); }}>{variants.map((v, i) => <option key={v.label} value={i}>{v.label} – {formatPrice(v.price)}</option>)}</select>
        </div>
      )}
      <div className="mt-5 flex flex-wrap items-end gap-x-4 gap-y-3">
        <div><span className="field-label">Ilość ({unit})</span><Quantity value={quantity} step={step} label={`Ilość, ${unit}`} onChange={(n) => { setQuantity(n); setAdded(null); }} /></div>
        <button type="button" className="btn btn-primary grow" onClick={() => { cart.add({ slug, name, image, price: unitPrice, unit, step, quantity, variant: variant?.label ?? null }); setAdded(amount); }}><ShoppingCart size={19} aria-hidden="true" />Dodaj do koszyka</button>
      </div>
      <p className="t-data mt-3 text-[0.9375rem] text-muted">Razem {formatPrice(unitPrice * quantity)}.{step > 1 && ` Sprzedajemy po ${step} ${unit}, bo tyle ma jedna listwa.`}</p>
      <p role="status" className={added ? "mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 bg-tynk px-4 py-3" : ""}>{added && <><Check size={19} aria-hidden="true" className="text-zar-dark" />Dodano do koszyka: {added}<Link href="/koszyk" className="link ml-auto">Przejdź do koszyka</Link></>}</p>
    </div>
  );
}

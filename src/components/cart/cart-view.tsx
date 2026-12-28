"use client";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Quantity } from "@/components/products/quantity";
import { useCart, useHydrated } from "@/hooks/use-cart";
import { cart, subtotal } from "@/lib/cart";
import { formatPrice, plural, unitLabel } from "@/lib/format";

export function CartView() {
  const lines = useCart();
  const ready = useHydrated();
  const [notice, setNotice] = useState(false);
  if (!ready) return <div className="wrap min-h-[24rem]" aria-busy="true" />;
  if (!lines.length) return <div className="wrap pb-[var(--space-section)]"><div className="bg-tynk p-8 md:p-14"><h2 className="t-heading">Koszyk jest pusty</h2><p className="mt-3 max-w-[36rem] text-muted">Wybierz profil i rozmiar w katalogu. Koszyk zapamiętamy w tej przeglądarce.</p><Link href="/produkty" className="btn btn-primary mt-7">Przejdź do katalogu</Link></div></div>;
  return (
    <div className="wrap grid items-start gap-x-14 gap-y-10 pb-[var(--space-section)] lg:grid-cols-12">
      <ul className="border-t border-line lg:col-span-8">
        {lines.map((l) => (
          <li key={`${l.slug}|${l.variant}`} data-testid="cart-line" className="grid grid-cols-[6rem_1fr] gap-x-5 gap-y-4 border-b border-line py-6 sm:grid-cols-[8.5rem_1fr_auto]">
            <div className="relative aspect-[4/3] self-start overflow-hidden bg-grafit"><Image src={l.image} alt="" fill sizes="136px" className="object-cover" /></div>
            <div><h2 className="font-semibold"><Link href={`/produkt/${l.slug}`} className="underline-offset-4 hover:underline">{l.name}</Link></h2>{l.variant && <p className="t-data text-muted">{l.variant}</p>}<p className="t-data text-muted">{formatPrice(l.price)} {unitLabel[l.unit]}</p></div>
            <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end">
              <p className="t-data t-sub order-2 sm:order-1" data-testid="line-total">{formatPrice(l.price * l.quantity)}</p>
              <div className="order-1 flex items-center gap-1 sm:order-2"><button type="button" aria-label={`Usuń: ${l.name}`} onClick={() => cart.remove(l)} className="icon-btn hover:!bg-tynk"><Trash2 size={19} aria-hidden="true" /></button><Quantity value={l.quantity} step={l.step} label={`${l.name}, ilość w ${l.unit}`} onChange={(n) => cart.setQuantity(l, n)} /></div>
            </div>
          </li>
        ))}
      </ul>
      <aside aria-label="Podsumowanie" className="bg-tynk p-6 md:p-8 lg:sticky lg:top-28 lg:col-span-4">
        <h2 className="t-heading">Podsumowanie</h2>
        <dl className="t-data mt-5"><div className="flex justify-between py-2"><dt className="text-muted">Produkty ({plural(lines.length, "pozycja", "pozycje", "pozycji")})</dt><dd data-testid="subtotal" className="font-semibold">{formatPrice(subtotal(lines))}</dd></div><div className="flex justify-between gap-6 border-t border-line py-2"><dt className="text-muted">Dostawa</dt><dd className="text-right">do ustalenia przy zamówieniu</dd></div></dl>
        <p className="mt-3 text-[0.9375rem] text-muted">Ceny zawierają VAT 23%.</p>
        <button type="button" onClick={() => setNotice(true)} className="btn btn-primary mt-6 w-full">Złóż zamówienie</button>
        <p role="status" className={notice ? "mt-4" : ""}>{notice && "W wersji demonstracyjnej zamówienia są wyłączone. Nic nie zostało wysłane."}</p>
        <button type="button" onClick={() => cart.clear()} className="mt-4 min-h-11 text-muted underline underline-offset-4 hover:text-grafit">Opróżnij koszyk</button>
      </aside>
    </div>
  );
}

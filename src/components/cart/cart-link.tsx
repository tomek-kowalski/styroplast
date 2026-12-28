"use client";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/hooks/use-cart";
import { plural } from "@/lib/format";

export function CartLink() {
  const count = useCart().length;
  return (
    <Link href="/koszyk" aria-label={count ? `Koszyk, ${plural(count, "pozycja", "pozycje", "pozycji")}` : "Koszyk, pusty"} className="icon-btn icon-btn-label relative">
      <ShoppingCart size={21} aria-hidden="true" /><span className="hidden lg:inline">Koszyk</span>
      {count > 0 && <span data-testid="cart-count" className="t-data absolute top-0.5 right-0 lg:right-auto lg:left-6 grid h-5 min-w-5 place-items-center rounded-full bg-zar px-1 text-xs font-bold text-grafit-deep">{count}</span>}
    </Link>
  );
}

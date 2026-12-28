"use client";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ASSEMBLY_NAV, MAIN_NAV, MILLING_LINK, PRODUCT_NAV, SHOP_NAV } from "@/data/navigation";

export function MainNav() {
  const pathname = usePathname();
  const [opened, setOpened] = useState<{ menu: "products" | "assembly"; on: string } | null>(null);
  const menu = opened?.on === pathname ? opened.menu : null; // Navigating away closes the panel.
  const root = useRef<HTMLElement>(null);
  const triggers = { products: useRef<HTMLButtonElement>(null), assembly: useRef<HTMLButtonElement>(null) };
  const { products, assembly } = triggers;

  useEffect(() => {
    if (!menu) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpened(null); (menu === "products" ? products : assembly).current?.focus(); } };
    const outside = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpened(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); document.removeEventListener("focusin", outside); };
  }, [menu, products, assembly]);
  const toggle = (m: "products" | "assembly") => setOpened(menu === m ? null : { menu: m, on: pathname });

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const item = "relative flex h-full items-center whitespace-nowrap font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-transparent hover:after:bg-mist";
  const productsActive = active("/produkty") || active("/produkt");

  return (
    <nav ref={root} aria-label="Główna nawigacja" className="hidden border-t border-white/15 lg:block">
      <ul className="wrap flex h-12 gap-6">
        <li>
          <button ref={products} type="button" aria-expanded={menu === "products"} aria-controls="menu-produkty" onClick={() => toggle("products")} className={clsx(item, "gap-1.5", (menu === "products" || productsActive) && "after:!bg-zar")}>
            Produkty <ChevronDown size={17} aria-hidden="true" className={clsx("transition-transform", menu === "products" && "rotate-180")} />
          </button>
          <div id="menu-produkty" hidden={menu !== "products"} className="panel-in absolute inset-x-0 top-full max-h-[calc(100dvh-7.5rem)] overflow-auto bg-white text-grafit shadow-panel">
            <div className="wrap grid grid-cols-[1.1fr_1.7fr_1.1fr] gap-x-12 py-10">
              <MenuGroup group={PRODUCT_NAV[0]!} />
              <MenuGroup group={PRODUCT_NAV[1]!} columns />
              <div className="space-y-8"><MenuGroup group={PRODUCT_NAV[2]!} /><MenuGroup group={PRODUCT_NAV[3]!} /></div>
            </div>
            <div className="bg-tynk"><div className="wrap flex justify-between py-4"><span className="text-muted">Nie ma Twojego wymiaru? Wykonujemy elementy według rysunku lub zdjęcia.</span><Link href="/produkty" className="link">Wszystkie produkty</Link></div></div>
          </div>
        </li>
        {SHOP_NAV.map((l, i) => (
          <li key={l.href} className={clsx("hidden", i < 2 ? "min-[1440px]:block" : "min-[1600px]:block")}><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={clsx(item, active(l.href) && "after:!bg-zar")}>{l.label}</Link></li>
        ))}
        <li><Link href={MILLING_LINK.href} aria-current={active(MILLING_LINK.href) ? "page" : undefined} className={clsx(item, active(MILLING_LINK.href) && "after:!bg-zar")}>{MILLING_LINK.label}</Link></li>
        <li className="relative">
          <button ref={assembly} type="button" aria-expanded={menu === "assembly"} aria-controls="menu-montaz" onClick={() => toggle("assembly")} className={clsx(item, "gap-1.5", (menu === "assembly" || active(ASSEMBLY_NAV.href)) && "after:!bg-zar")}>
            {ASSEMBLY_NAV.title} <ChevronDown size={17} aria-hidden="true" className={clsx("transition-transform", menu === "assembly" && "rotate-180")} />
          </button>
          <ul id="menu-montaz" hidden={menu !== "assembly"} className="panel-in absolute top-full left-0 -ml-4 w-72 bg-white py-3 text-grafit shadow-panel">
            {ASSEMBLY_NAV.links.map((l) => <li key={l.href}><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className="flex min-h-11 items-center px-4 underline-offset-4 hover:bg-tynk hover:underline">{l.label}</Link></li>)}
            <li className="mt-2 border-t border-line pt-2"><Link href={ASSEMBLY_NAV.href} className="flex min-h-11 items-center px-4 font-semibold underline-offset-4 hover:bg-tynk hover:underline">Wszystkie instrukcje</Link></li>
          </ul>
        </li>
        {MAIN_NAV.map((l, i) => (
          <li key={l.href} className={i === 0 ? "ml-auto" : undefined}><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={clsx(item, "text-[0.9375rem] !font-normal text-white/80 hover:text-white", active(l.href) && "after:!bg-zar")}>{l.label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

function MenuGroup({ group, columns }: { group: (typeof PRODUCT_NAV)[number]; columns?: boolean }) {
  return (
    <div>
      <Link href={group.href} className="t-sub underline-offset-4 hover:underline">{group.title}</Link>
      <ul className={clsx("mt-3", columns && "columns-2 gap-10")}>
        {group.links.map((l) => <li key={l.href}><Link href={l.href} className="block py-1.5 text-muted underline-offset-4 hover:text-grafit hover:underline">{l.label}</Link></li>)}
      </ul>
    </div>
  );
}

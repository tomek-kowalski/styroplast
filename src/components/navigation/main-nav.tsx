"use client";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type RefObject, useEffect, useRef, useState } from "react";
import { ASSEMBLY_NAV, GALLERY_NAV, MAIN_NAV, MILLING_LINK, PRODUCT_NAV, SHOP_NAV } from "@/data/navigation";

type Menu = "products" | "assembly" | "gallery";

export function MainNav() {
  const pathname = usePathname();
  const [opened, setOpened] = useState<{ menu: Menu; on: string } | null>(null);
  const menu = opened?.on === pathname ? opened.menu : null; // Navigating away closes the panel.
  const root = useRef<HTMLElement>(null);
  const triggers = { products: useRef<HTMLButtonElement>(null), assembly: useRef<HTMLButtonElement>(null), gallery: useRef<HTMLButtonElement>(null) };
  const { products, assembly, gallery } = triggers;

  useEffect(() => {
    if (!menu) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpened(null); const refs = { products, assembly, gallery }; refs[menu].current?.focus(); } };
    const outside = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpened(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); document.removeEventListener("focusin", outside); };
  }, [menu, products, assembly, gallery]);
  const toggle = (m: Menu) => setOpened(menu === m ? null : { menu: m, on: pathname });

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const item = "relative flex h-full items-center whitespace-nowrap font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-transparent hover:after:bg-mist";
  const productsActive = active("/produkty") || active("/produkt");

  const dropdown = (id: Menu, ref: RefObject<HTMLButtonElement | null>, nav: typeof ASSEMBLY_NAV, panel: string, all: string, className?: string) => (
    <li className={clsx("relative", className)}>
      <button ref={ref} type="button" aria-expanded={menu === id} aria-controls={panel} onClick={() => toggle(id)} className={clsx(item, "gap-1.5", (menu === id || active(nav.href)) && "after:!bg-zar")}>
        {nav.title} <ChevronDown size={17} aria-hidden="true" className={clsx("transition-transform", menu === id && "rotate-180")} />
      </button>
      <ul id={panel} hidden={menu !== id} className="panel-in absolute top-full left-0 -ml-4 w-72 bg-white py-3 text-grafit shadow-panel">
        {nav.links.map((l) => <li key={l.href}><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className="flex min-h-11 items-center px-4 underline-offset-4 hover:bg-tynk hover:underline">{l.label}</Link></li>)}
        <li className="mt-2 border-t border-line pt-2"><Link href={nav.href} className="flex min-h-11 items-center px-4 font-semibold underline-offset-4 hover:bg-tynk hover:underline">{all}</Link></li>
      </ul>
    </li>
  );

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
            <div className="bg-tynk"><div className="wrap flex flex-wrap items-center gap-x-6 gap-y-3 py-4"><span className="text-muted">Nie ma Twojego wymiaru? Wykonujemy elementy według rysunku lub zdjęcia.</span><Link href="/kontakt?temat=przemysl" className="btn btn-sm btn-primary !px-5">Prześlij zapytanie</Link><Link href="/produkty" className="link ml-auto">Wszystkie produkty</Link></div></div>
          </div>
        </li>
        {SHOP_NAV.map((l, i) => (
          <li key={l.href} className={clsx("hidden", i < 2 ? "min-[1440px]:block" : "min-[1600px]:block")}><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={clsx(item, active(l.href) && "after:!bg-zar")}>{l.label}</Link></li>
        ))}
        <li><Link href={MILLING_LINK.href} aria-current={active(MILLING_LINK.href) ? "page" : undefined} className={clsx(item, active(MILLING_LINK.href) && "after:!bg-zar")}>{MILLING_LINK.label}</Link></li>
        {dropdown("assembly", assembly, ASSEMBLY_NAV, "menu-montaz", "Wszystkie instrukcje")}
        {dropdown("gallery", gallery, GALLERY_NAV, "menu-galeria", "Cała galeria", "ml-auto")}
        {MAIN_NAV.map((l) => (
          <li key={l.href}><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={clsx(item, "text-[0.9375rem] !font-normal text-white/80 hover:text-white", active(l.href) && "after:!bg-zar")}>{l.label}</Link></li>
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

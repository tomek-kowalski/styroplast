"use client";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MAIN_NAV, PRODUCT_NAV, SHOP_NAV } from "@/data/navigation";

export function MainNav() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // Navigating away closes the panel.
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenOn(null); trigger.current?.focus(); } };
    const outside = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpenOn(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); document.removeEventListener("focusin", outside); };
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const item = "relative flex h-full items-center whitespace-nowrap font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-transparent hover:after:bg-mist";
  const productsActive = active("/produkty") || active("/produkt");

  return (
    <nav ref={root} aria-label="Główna nawigacja" className="hidden border-t border-white/15 lg:block">
      <ul className="wrap flex h-12 gap-6">
        <li>
          <button ref={trigger} type="button" aria-expanded={open} aria-controls="menu-produkty" onClick={() => setOpenOn(open ? null : pathname)} className={clsx(item, "gap-1.5", (open || productsActive) && "after:!bg-zar")}>
            Produkty <ChevronDown size={17} aria-hidden="true" className={clsx("transition-transform", open && "rotate-180")} />
          </button>
          <div id="menu-produkty" hidden={!open} className="panel-in absolute inset-x-0 top-full max-h-[calc(100dvh-7.5rem)] overflow-auto bg-white text-grafit shadow-panel">
            <div className="wrap grid grid-cols-[1.1fr_1.7fr_1.1fr] gap-x-12 py-10">
              <MenuGroup group={PRODUCT_NAV[0]!} />
              <MenuGroup group={PRODUCT_NAV[1]!} columns />
              <div className="space-y-8"><MenuGroup group={PRODUCT_NAV[2]!} /><MenuGroup group={PRODUCT_NAV[3]!} /></div>
            </div>
            <div className="bg-tynk"><div className="wrap flex justify-between py-4"><span className="text-muted">Nie ma Twojego wymiaru? Wykonujemy elementy według rysunku lub zdjęcia.</span><Link href="/produkty" className="link">Wszystkie produkty</Link></div></div>
          </div>
        </li>
        {SHOP_NAV.map((l) => (
          <li key={l.href} className="hidden min-[1360px]:block"><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={clsx(item, active(l.href) && "after:!bg-zar")}>{l.label}</Link></li>
        ))}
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

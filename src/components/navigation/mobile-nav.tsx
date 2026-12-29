"use client";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { COMPANY } from "@/data/company";
import { ASSEMBLY_NAV, GALLERY_NAV, MAIN_NAV, MILLING_LINK, PRODUCT_NAV } from "@/data/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="lg:hidden">
      <button type="button" aria-label="Otwórz menu" aria-haspopup="dialog" onClick={() => setOpen(true)} className="icon-btn -mr-2"><Menu size={24} aria-hidden="true" /></button>
      <Dialog open={open} onClose={close} label="Menu" className="ml-auto h-dvh w-full max-w-[28rem] overflow-y-auto bg-white text-grafit">
        <div className="on-dark sticky top-0 z-10 flex h-16 items-center justify-between bg-grafit px-5 text-white">
          <span className="t-sub">Menu</span>
          <button type="button" aria-label="Zamknij menu" onClick={close} className="icon-btn -mr-2"><X size={24} aria-hidden="true" /></button>
        </div>
        <nav aria-label="Menu mobilne" className="px-5 pt-3 pb-10">
          {[...PRODUCT_NAV, ASSEMBLY_NAV, GALLERY_NAV].map((g) => (
            <details key={g.title} name="menu-mobilne" className="group border-b border-line">
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">{g.title}<ChevronDown size={20} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" /></summary>
              <ul className="pb-4">
                {g.links.map((l) => <li key={l.href}><Link href={l.href} onClick={close} className="flex min-h-11 items-center text-muted">{l.label}</Link></li>)}
                <li><Link href={g.href} onClick={close} className="link flex min-h-11 items-center">Zobacz wszystko</Link></li>
              </ul>
            </details>
          ))}
          <ul className="mt-4">
            {[MILLING_LINK, ...MAIN_NAV, { label: "Moje konto", href: "/konto" }].map((l) => <li key={l.href}><Link href={l.href} onClick={close} className="flex min-h-12 items-center text-lg font-medium">{l.label}</Link></li>)}
          </ul>
          <div className="mt-6 grid gap-3">{COMPANY.phones.map((p) => <a key={p.href} href={p.href} className="btn btn-dark"><Phone size={18} aria-hidden="true" />{p.label}</a>)}</div>
        </nav>
      </Dialog>
    </div>
  );
}

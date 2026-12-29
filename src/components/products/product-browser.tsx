"use client";
import clsx from "clsx";
import { SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { fold, plural } from "@/lib/format";
import type { ProductSummary } from "@/types";
import { PriceFilter, type PriceRange } from "./price-filter";
import { ProductCard } from "./product-card";

const PAGE = 24;
const MATERIALS: Record<string, string> = { XPS: "Styrodur XPS", EPS: "Styropian EPS", MDF: "MDF" };
const START = { type: "", material: "", price: null as PriceRange | null, query: "", sort: "name" };

export function ProductBrowser({ products, types }: { products: ProductSummary[]; types: { slug: string; name: string }[] }) {
  const [f, setF] = useState(START);
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState(false);
  const [resets, setResets] = useState(0); // Remounts the price widget, so its handles return to the ends.
  const set = (patch: Partial<typeof START>) => { setF((v) => ({ ...v, ...patch })); setShown(PAGE); };

  const result = useMemo(() => {
    const q = fold(f.query.trim());
    const list = products.filter((p) => (!f.type || p.category === f.type) && (!f.material || p.material === f.material) && (!f.price || (p.priceMin > 0 && p.priceMin <= f.price.max * 100 && p.priceMax >= f.price.min * 100)) && (!q || fold(p.name).includes(q)));
    const priced = (p: ProductSummary) => p.priceMin || Infinity;
    if (f.sort === "asc") return list.toSorted((a, b) => priced(a) - priced(b));
    if (f.sort === "desc") return list.toSorted((a, b) => b.priceMin - a.priceMin);
    return list;
  }, [products, f]);

  const materials = [...new Set(products.map((p) => p.material).filter((m) => m !== null))];
  const limit = useMemo(() => {
    const priced = products.filter((p) => p.priceMin > 0);
    return priced.length ? { min: Math.floor(Math.min(...priced.map((p) => p.priceMin)) / 100), max: Math.ceil(Math.max(...priced.map((p) => p.priceMax)) / 100) } : null;
  }, [products]);
  const active = [f.type, f.material, f.price, f.query].filter(Boolean).length;

  return (
    <div className="wrap grid gap-x-10 gap-y-6 pb-[var(--space-section)] lg:grid-cols-[15.5rem_1fr]">
      <div>
        <button type="button" aria-expanded={open} aria-controls="filtry" onClick={() => setOpen(!open)} className="btn btn-outline w-full lg:hidden"><SlidersHorizontal size={18} aria-hidden="true" />Filtry{active > 0 && ` (${active})`}</button>
        <form id="filtry" aria-label="Filtry produktów" onSubmit={(e) => e.preventDefault()} className={clsx("space-y-7 max-lg:pt-6 lg:sticky lg:top-34 lg:block lg:max-h-[calc(100dvh-9.5rem)] lg:overflow-y-auto lg:pr-3", !open && "hidden")}>
          <div><label htmlFor="f-query" className="field-label">Symbol lub nazwa</label><input id="f-query" type="search" className="field" placeholder="np. G12" value={f.query} onChange={(e) => set({ query: e.target.value })} /></div>
          {types.length > 1 && (
            <fieldset><legend className="field-label">Rodzaj</legend>
              {[{ slug: "", name: "Wszystkie" }, ...types].map((t) => <Radio key={t.slug} name="type" checked={f.type === t.slug} onChange={() => set({ type: t.slug })} label={t.name} />)}
            </fieldset>
          )}
          {materials.length > 1 && (
            <fieldset><legend className="field-label">Materiał</legend>
              {["", ...materials].map((m) => <Radio key={m} name="material" checked={f.material === m} onChange={() => set({ material: m })} label={m ? MATERIALS[m]! : "Dowolny"} />)}
            </fieldset>
          )}
          {limit && limit.max > limit.min && <PriceFilter key={resets} limit={limit} onApply={(price) => set({ price })} />}
        </form>
      </div>
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p role="status" className="font-semibold">{plural(result.length, "produkt", "produkty", "produktów")}</p>
          {active > 0 && <button type="button" onClick={() => { setF({ ...START, sort: f.sort }); setShown(PAGE); setResets(resets + 1); }} className="mr-auto inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-4"><X size={17} aria-hidden="true" />Wyczyść filtry</button>}
          <label className="flex items-center gap-3"><span className="text-muted">Sortuj</span>
            <select className="field !w-auto" value={f.sort} onChange={(e) => set({ sort: e.target.value })}><option value="name">Według symbolu</option><option value="asc">Od najtańszych</option><option value="desc">Od najdroższych</option></select>
          </label>
        </div>
        {result.length === 0 ? (
          <div className="bg-tynk p-8 md:p-12"><p className="t-heading">Żaden produkt nie spełnia tych warunków</p><p className="mt-2 text-muted">Usuń jeden z filtrów albo zapytaj o element na wymiar.</p></div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 xl:grid-cols-4">{result.slice(0, shown).map((p) => <li key={p.slug}><ProductCard product={p} heading="h2" sizes="(min-width: 1280px) 18vw, (min-width: 640px) 30vw, 50vw" /></li>)}</ul>
        )}
        {result.length > shown && <div className="mt-12 text-center"><button type="button" onClick={() => setShown(shown + PAGE)} className="btn btn-outline">Pokaż kolejne ({Math.min(PAGE, result.length - shown)})</button><p className="t-data mt-3 text-muted">Widzisz {shown} z {result.length}</p></div>}
      </div>
    </div>
  );
}

function Radio({ label, ...props }: { label: string; name: string; checked: boolean; onChange: () => void }) {
  return <label className="flex min-h-10 items-center gap-3 lg:min-h-9"><input type="radio" className="size-[1.125rem] shrink-0 accent-grafit" {...props} /><span className={props.checked ? "font-semibold" : "text-muted"}>{label}</span></label>;
}

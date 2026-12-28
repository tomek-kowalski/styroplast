"use client";
import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { fold, formatPrice, plural } from "@/lib/format";

export interface SearchRow { h: string; n: string; c: string; p: number; m: boolean; u: string; i: string }
let index: Promise<SearchRow[]> | null = null;
const loadIndex = () => (index ??= fetch("/szukaj.json").then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<SearchRow[]>; }).catch((e) => { index = null; throw e; }));

/** Search trigger that looks like a field, so nobody has to look for the icon. */
export const SearchBar = () => <SearchButton bar />;

export function SearchButton({ bar }: { bar?: boolean }) {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<SearchRow[]>([]);
  const [failed, setFailed] = useState(false);
  const show = () => { setOpen(true); setFailed(false); loadIndex().then(setRows, () => setFailed(true)); };
  return (
    <>
      {bar ? (
        <button type="button" aria-label="Szukaj produktów" aria-haspopup="dialog" onClick={show} className="flex h-11 w-full items-center gap-3 rounded-control bg-white pl-4 text-left text-muted outline-offset-2">
          <span className="min-w-0 grow truncate">Szukaj: gzyms, listwa LED, LK7…</span><span className="grid h-full w-12 shrink-0 place-items-center rounded-r-control bg-zar text-grafit-deep"><Search size={20} aria-hidden="true" /></span>
        </button>
      ) : <button type="button" aria-label="Szukaj produktów" aria-haspopup="dialog" onClick={show} className="icon-btn"><Search size={21} aria-hidden="true" /></button>}
      <Dialog open={open} onClose={() => setOpen(false)} label="Wyszukiwarka" className="max-h-dvh w-full overflow-y-auto bg-white text-grafit">
        <SearchPanel rows={rows} failed={failed} close={() => setOpen(false)} />
      </Dialog>
    </>
  );
}

function SearchPanel({ rows, failed, close }: { rows: SearchRow[]; failed: boolean; close: () => void }) {
  const [query, setQuery] = useState("");
  const q = useDeferredValue(fold(query.trim()));
  const found = useMemo(() => {
    if (!q) return [];
    const words = q.split(/\s+/);
    const score = (r: SearchRow) => { const code = fold(r.n.split(" ").at(-1)!); return code === q ? 0 : code.startsWith(q) ? 1 : 2; };
    return rows.filter((r) => { const hay = fold(`${r.n} ${r.c}`); return words.every((w) => hay.includes(w)); }).sort((a, b) => score(a) - score(b));
  }, [q, rows]);
  return (
    <div className="wrap py-6 md:py-10">
      <div className="flex items-center gap-3 border-b-2 border-grafit focus-within:border-zar">
        <Search size={24} aria-hidden="true" className="shrink-0" />
        <input autoFocus type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Nazwa lub symbol produktu" placeholder="Nazwa lub symbol, np. gzyms albo LK7" className="t-heading min-w-0 grow bg-transparent py-3 !outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden" />
        <button type="button" aria-label="Zamknij wyszukiwarkę" onClick={close} className="icon-btn hover:!bg-tynk"><X size={24} aria-hidden="true" /></button>
      </div>
      <p role="status" className="mt-4 text-muted">
        {failed ? "Nie udało się wczytać listy produktów. Zamknij wyszukiwarkę i otwórz ją ponownie." : !q ? "Szukaj po nazwie, symbolu lub kategorii." : found.length ? `Znaleziono: ${plural(found.length, "produkt", "produkty", "produktów")}` : `Brak wyników dla „${query}”. Sprawdź symbol albo wpisz rodzaj elementu, np. „listwa”.`}
      </p>
      {found.length > 0 && (
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {found.slice(0, 12).map((r) => (
            <li key={r.h}><Link href={r.h} onClick={close} className="group flex items-center gap-4 py-2.5">
              <span className="relative h-16 w-[5.25rem] shrink-0 overflow-hidden bg-grafit"><Image src={r.i} alt="" fill sizes="84px" className="object-cover" /></span>
              <span><span className="block font-semibold underline-offset-4 group-hover:underline">{r.n}</span><span className="t-data text-muted">{r.p ? `${r.m ? "od " : ""}${formatPrice(r.p)} / ${r.u}` : "wycena indywidualna"}</span></span>
            </Link></li>
          ))}
        </ul>
      )}
    </div>
  );
}

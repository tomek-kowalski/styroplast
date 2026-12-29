"use client";
import { useId, useState } from "react";

export interface PriceRange { min: number; max: number }
const zl = new Intl.NumberFormat("pl-PL");
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Shop price widget: a slider with two handles, two fields and a button. Values are whole zloty; nothing changes until "Filtruj". */
export function PriceFilter({ limit, onApply }: { limit: PriceRange; onApply: (range: PriceRange | null) => void }) {
  const id = useId();
  const [min, setMin] = useState(String(limit.min));
  const [max, setMax] = useState(String(limit.max));
  const read = (v: string, empty: number) => (v.trim() === "" || !Number.isFinite(Number(v)) ? empty : clamp(Math.round(Number(v)), limit.min, limit.max));
  const a = read(min, limit.min), b = read(max, limit.max);
  const low = Math.min(a, b), high = Math.max(a, b);
  const at = (v: number) => ((v - limit.min) / Math.max(1, limit.max - limit.min)) * 100;
  const apply = () => { setMin(String(low)); setMax(String(high)); onApply(low <= limit.min && high >= limit.max ? null : { min: low, max: high }); };
  const enter = (e: React.KeyboardEvent) => { if (e.key === "Enter") { e.preventDefault(); apply(); } };
  return (
    <fieldset>
      <legend className="field-label uppercase">Filtruj według ceny</legend>
      <div className="price-slider mt-1">
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" />
        <span aria-hidden="true" className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-zar" style={{ left: `${at(low)}%`, right: `${100 - at(high)}%` }} />
        <input type="range" aria-label="Najniższa cena" aria-valuetext={`${low} zł`} min={limit.min} max={limit.max} value={low} onChange={(e) => setMin(String(Math.min(Number(e.target.value), high)))} style={{ zIndex: low > limit.max - (limit.max - limit.min) / 10 ? 2 : 1 }} />
        <input type="range" aria-label="Najwyższa cena" aria-valuetext={`${high} zł`} min={limit.min} max={limit.max} value={high} onChange={(e) => setMax(String(Math.max(Number(e.target.value), low)))} style={{ zIndex: 1 }} />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-3">
        <div><label htmlFor={`${id}-min`} className="text-[0.9375rem] text-muted">Cena min</label><input id={`${id}-min`} type="number" inputMode="numeric" min={limit.min} max={limit.max} value={min} onChange={(e) => setMin(e.target.value)} onKeyDown={enter} className="field t-data" /></div>
        <div><label htmlFor={`${id}-max`} className="text-[0.9375rem] text-muted">Cena max</label><input id={`${id}-max`} type="number" inputMode="numeric" min={limit.min} max={limit.max} value={max} onChange={(e) => setMax(e.target.value)} onKeyDown={enter} className="field t-data" /></div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="t-data text-[0.9375rem] text-muted">Cena: <strong className="font-semibold text-grafit">{zl.format(low)} zł – {zl.format(high)} zł</strong></p>
        <button type="button" onClick={apply} className="btn btn-sm btn-dark">Filtruj</button>
      </div>
    </fieldset>
  );
}

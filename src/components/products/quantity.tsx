"use client";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toStep } from "@/lib/cart";

export function Quantity({ value, step, label, onChange }: { value: number; step: number; label: string; onChange: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => { if (draft !== null) onChange(toStep(Number(draft.replace(",", ".")), step)); setDraft(null); };
  const btn = "grid w-11 place-items-center self-stretch hover:bg-tynk disabled:opacity-40";
  return (
    <div role="group" aria-label={label} className="flex h-[3.125rem] w-fit items-center rounded-control border-[1.5px] border-[#858d8f] bg-white">
      <button type="button" aria-label="Zmniejsz ilość" disabled={value <= step} onClick={() => onChange(toStep(value - step, step))} className={btn}><Minus size={17} aria-hidden="true" /></button>
      <input inputMode="numeric" aria-label="Ilość" value={draft ?? value} onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") commit(); }} className="t-data h-full w-12 bg-transparent text-center font-semibold" />
      <button type="button" aria-label="Zwiększ ilość" onClick={() => onChange(toStep(value + step, step))} className={btn}><Plus size={17} aria-hidden="true" /></button>
    </div>
  );
}

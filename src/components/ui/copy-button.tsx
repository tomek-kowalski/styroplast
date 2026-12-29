"use client";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

/** Copies the value without spaces, the way bank forms expect it. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(t);
  }, [state]);
  const copy = () => { (navigator.clipboard?.writeText(value.replace(/\s/g, "")) ?? Promise.reject(new Error("no clipboard"))).then(() => setState("copied"), () => setState("failed")); };
  return (
    <>
      <button type="button" aria-label={label} onClick={copy} className="btn btn-sm btn-outline">{state === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}{state === "copied" ? "Skopiowano" : "Kopiuj numer"}</button>
      <span aria-live="polite" className={state === "failed" ? "text-muted" : "sr-only"}>{state === "copied" ? "Skopiowano numer konta" : state === "failed" ? "Nie udało się skopiować. Zaznacz numer ręcznie." : ""}</span>
    </>
  );
}

"use client";
import clsx from "clsx";
import { useEffect, useRef, type ReactNode } from "react";

/** Native modal dialog: focus trap, Escape and inert background come from the browser. */
export function Dialog({ open, onClose, label, className, children }: { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) { el.showModal(); document.documentElement.style.overflow = "hidden"; }
    if (!open && el.open) el.close();
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} className={clsx("panel-in", className)}>
      {open && children}
    </dialog>
  );
}

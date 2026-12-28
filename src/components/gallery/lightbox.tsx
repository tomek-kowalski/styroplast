"use client";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { Dialog } from "@/components/ui/dialog";
import type { SiteImage } from "@/types";

export function Lightbox({ images, index, onChange, title = "Galeria zdjęć" }: { images: SiteImage[]; index: number | null; onChange: (index: number | null) => void; title?: string }) {
  const n = images.length;
  useEffect(() => {
    if (index === null || n < 2) return;
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") onChange((index + 1) % n); if (e.key === "ArrowLeft") onChange((index - 1 + n) % n); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [index, n, onChange]);
  const img = index === null ? null : images[index]!;
  const arrow = "icon-btn absolute top-1/2 -translate-y-1/2 bg-white text-grafit hover:!bg-zar";
  return (
    <Dialog open={img !== null} onClose={() => onChange(null)} label={title} className="on-dark h-dvh w-full bg-grafit-deep text-white">
      {img && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-2"><p className="t-data" aria-live="polite">{index! + 1} z {n}</p><button type="button" autoFocus aria-label="Zamknij galerię" onClick={() => onChange(null)} className="icon-btn"><X size={24} aria-hidden="true" /></button></div>
          <div className="relative min-h-0 grow">
            <div className={`absolute inset-x-0 inset-y-0 md:inset-x-20 ${img.kind === "drawing" ? "bg-white" : ""}`}><Image key={img.src} src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" /></div>
            {n > 1 && <><button type="button" aria-label="Poprzednie zdjęcie" onClick={() => onChange((index! - 1 + n) % n)} className={`${arrow} left-4`}><ChevronLeft aria-hidden="true" /></button><button type="button" aria-label="Następne zdjęcie" onClick={() => onChange((index! + 1) % n)} className={`${arrow} right-4`}><ChevronRight aria-hidden="true" /></button></>}
          </div>
          <p className="min-h-16 px-4 py-4 text-center">{img.alt}</p>
        </div>
      )}
    </Dialog>
  );
}

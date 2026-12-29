"use client";
import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import type { SiteImage } from "@/types";
import { Lightbox } from "./lightbox";

const PAGE = 30;
/** Photographs of one gallery section with a type filter. Loads 30 at a time; the lightbox moves through all of them. */
export function GalleryBrowser({ photos, groups, title }: { photos: (SiteImage & { group: string })[]; groups: { id: string; label: string; count: number }[]; title: string }) {
  const [group, setGroup] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [index, setIndex] = useState<number | null>(null);
  const list = group ? photos.filter((p) => p.group === group) : photos;
  return (
    <>
      <fieldset className="mb-6"><legend className="sr-only">Rodzaj zdjęć</legend>
        <div className="flex flex-wrap gap-2">{[{ id: "", label: "Wszystkie", count: photos.length }, ...groups].map((g) => <label key={g.id} className={clsx("flex min-h-11 items-center gap-2 rounded-control border-[1.5px] px-4 font-medium has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-zar", group === g.id ? "border-grafit bg-grafit text-white" : "border-mist hover:border-grafit")}><input type="radio" name="rodzaj" className="sr-only" checked={group === g.id} onChange={() => { setGroup(g.id); setShown(PAGE); }} />{g.label}<span className={clsx("t-data", group === g.id ? "text-white/80" : "text-muted")}>{g.count}</span></label>)}</div>
      </fieldset>
      <ul data-testid="gallery" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {list.slice(0, shown).map((p, i) => <li key={p.src}><button type="button" aria-label={`Powiększ: ${p.alt}`} onClick={() => setIndex(i)} className="relative block aspect-[4/3] w-full overflow-hidden bg-line"><Image src={p.src} alt="" fill sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw" className="object-cover" /></button></li>)}
      </ul>
      {list.length > shown && <div className="mt-10 text-center"><button type="button" onClick={() => setShown(shown + PAGE)} className="btn btn-outline">Pokaż kolejne ({Math.min(PAGE, list.length - shown)})</button><p className="t-data mt-3 text-muted">Widzisz {shown} z {list.length}</p></div>}
      <Lightbox title={title} images={list} index={index} onChange={setIndex} />
    </>
  );
}

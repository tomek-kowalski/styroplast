"use client";
import clsx from "clsx";
import { Images } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/types";
import { Lightbox } from "./lightbox";

/** `layout` holds one class string per project: column span and image ratio. */
export function ProjectGallery({ projects, layout, filter }: { projects: Project[]; layout: { cell: string; ratio: string }[]; filter?: boolean }) {
  const [open, setOpen] = useState<{ slug: string; index: number } | null>(null);
  const [scope, setScope] = useState<string>("");
  const scopes = [...new Set(projects.map((p) => p.scope))];
  const list = projects.filter((p) => !scope || p.scope === scope);
  const active = projects.find((p) => p.slug === open?.slug);
  return (
    <>
      {filter && (
        <fieldset className="mb-10"><legend className="sr-only">Zakres realizacji</legend>
          <div className="flex flex-wrap gap-2">{["", ...scopes].map((s) => <label key={s} className={clsx("grid min-h-11 place-items-center rounded-control border-[1.5px] px-4 font-medium has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-zar", scope === s ? "border-grafit bg-grafit text-white" : "border-mist hover:border-grafit")}><input type="radio" name="zakres" className="sr-only" checked={scope === s} onChange={() => setScope(s)} />{s || "Wszystkie"}</label>)}</div>
        </fieldset>
      )}
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
        {list.map((p, i) => {
          const { cell, ratio } = layout[i % layout.length]!;
          return (
            <li key={p.slug} className={cell}>
              <button type="button" onClick={() => setOpen({ slug: p.slug, index: 0 })} className="group block w-full text-left">
                <span className={clsx("relative block overflow-hidden bg-line", ratio)}>
                  <Image src={p.images[0]!.src} alt={p.images[0]!.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
                  {p.images.length > 1 && <span className="t-data absolute right-0 bottom-0 flex items-center gap-2 bg-grafit px-3 py-2 text-white"><Images size={17} aria-hidden="true" /><span className="sr-only">Liczba zdjęć: </span>{p.images.length}</span>}
                </span>
                <span className="t-sub mt-4 block decoration-zar decoration-2 underline-offset-4 group-hover:underline">{p.title}</span>
                <span className="mt-1 block max-w-[34rem] text-muted">{p.description}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <Lightbox title={active ? `Realizacja: ${active.title}` : undefined} images={active?.images ?? []} index={active ? open!.index : null} onChange={(index) => setOpen(index === null || !active ? null : { slug: active.slug, index })} />
    </>
  );
}

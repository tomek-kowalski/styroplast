"use client";
import clsx from "clsx";
import { Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/gallery/lightbox";
import type { SiteImage } from "@/types";

export function ProductGallery({ images, name }: { images: SiteImage[]; name: string }) {
  const [current, setCurrent] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const img = images[current]!;
  return (
    <div>
      <button type="button" onClick={() => setZoom(current)} aria-label={`Powiększ zdjęcie: ${img.alt}`} className={clsx("group relative block aspect-[4/3] w-full overflow-hidden", img.kind === "drawing" ? "bg-white outline outline-1 -outline-offset-1 outline-line" : "bg-grafit")}>
        <Image key={img.src} src={img.src} alt={img.alt} fill preload={current === 0} sizes="(min-width: 1024px) 55vw, 100vw" className={img.kind === "drawing" ? "object-contain p-6 md:p-12" : "object-cover"} />
        <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-control bg-white text-grafit"><Expand size={19} /></span>
      </button>
      {images.length > 1 && (
        <ul aria-label={`Zdjęcia: ${name}`} className="mt-3 grid grid-cols-5 gap-3">
          {images.map((x, i) => (
            <li key={x.src}><button type="button" aria-label={`Pokaż: ${x.alt}`} aria-current={i === current} onClick={() => setCurrent(i)} className={clsx("relative block aspect-[4/3] w-full overflow-hidden outline-offset-2", x.kind === "drawing" ? "bg-white" : "bg-grafit", i === current ? "outline outline-2 outline-grafit" : "outline outline-1 !outline-offset-0 outline-line")}>
              <Image src={x.src} alt="" fill sizes="140px" className={x.kind === "drawing" ? "object-contain p-1.5" : "object-cover"} />
            </button></li>
          ))}
        </ul>
      )}
      <Lightbox images={images} index={zoom} onChange={setZoom} />
    </div>
  );
}

"use client";
import Image from "next/image";
import { useState } from "react";
import type { SiteImage } from "@/types";
import { Lightbox } from "./lightbox";

/** Even 4:3 thumbnails that open in the lightbox. */
export function PhotoGrid({ images, title }: { images: SiteImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {images.map((x, i) => <li key={x.src}><button type="button" aria-label={`Powiększ zdjęcie: ${x.alt}`} onClick={() => setIndex(i)} className="relative block aspect-[4/3] w-full overflow-hidden bg-line"><Image src={x.src} alt="" fill sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw" className="object-cover" /></button></li>)}
      </ul>
      <Lightbox title={title} images={images} index={index} onChange={setIndex} />
    </>
  );
}

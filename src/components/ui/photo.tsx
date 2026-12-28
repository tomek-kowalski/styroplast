import clsx from "clsx";
import Image from "next/image";
import type { SiteImage } from "@/types";

/** Photograph in a fixed-ratio frame. The ratio class goes in `className`. */
export function Photo({ image, sizes, className, imgClassName, preload, alt }: { image: SiteImage; sizes: string; className?: string; imgClassName?: string; preload?: boolean; alt?: string }) {
  return (
    <div className={clsx("relative overflow-hidden bg-line", className)}>
      <Image src={image.src} alt={alt ?? image.alt} fill sizes={sizes} preload={preload} fetchPriority={preload ? "high" : undefined} className={clsx("object-cover", imgClassName)} />
    </div>
  );
}

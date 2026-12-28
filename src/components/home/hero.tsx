import Image from "next/image";
import Link from "next/link";
import { image } from "@/data";
import { G12_EDGE, G12_SIZE, G12_SOLID } from "@/data/profile-g12";

/**
 * The white block is the cross-section of cornice G12, cut out of the photograph
 * the way the hot wire cuts a block of EPS. The wire draws itself once on load.
 */
export function Hero() {
  const photo = image("hero-naroznik");
  return (
    <section data-testid="hero" className="cut relative overflow-hidden border-b border-line bg-white [--cut-base:0px] lg:h-[35rem] lg:[--cut-base:clamp(24rem,32vw,38rem)]">
      <div className="relative h-[42vw] max-h-[17rem] overflow-hidden lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
        <Image src={photo.src} alt={photo.alt} fill preload fetchPriority="high" sizes="100vw" className="object-cover object-[60%_50%] lg:object-[60%_85%]" />
        <div className="cut-body" />
        <svg viewBox={`0 0 ${G12_SIZE} ${G12_SIZE}`} className="cut-profile" aria-hidden="true"><path d={G12_SOLID} fill="#fff" /><path d={G12_EDGE} pathLength={1} className="cut-wire" /></svg>
        <Link href="/produkt/gzyms-g12" className="t-data absolute right-0 bottom-0 bg-grafit px-3 py-2 text-[0.9375rem] text-white underline-offset-4 hover:underline lg:px-4">Linia cięcia to gzyms G12</Link>
      </div>
      <div className="wrap relative flex flex-col pt-5 pb-7 lg:pointer-events-none lg:h-full lg:justify-center lg:py-8">
        <h1 className="t-display max-w-[14ch] lg:max-w-[17ch]">Sklep producenta sztukaterii</h1>
        <div className="mt-3 lg:mt-6 lg:max-w-[27rem]">
          <p className="t-lead">Wycinamy i frezujemy w Kielcach na własnych maszynach. Kup gotowy profil online albo zamów element według rysunku.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 lg:pointer-events-auto lg:mt-8">
            <Link href="/produkty" className="btn btn-primary max-sm:w-full">Przejdź do sklepu</Link>
            <Link href="/dla-przemyslu" className="link inline-flex min-h-11 items-center">Produkcja dla przemysłu</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

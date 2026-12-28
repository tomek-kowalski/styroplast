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
    <section className="cut relative overflow-hidden bg-white [--cut-base:0px] lg:h-[min(47rem,calc(100dvh-4.75rem))] lg:min-h-[38rem] lg:[--cut-base:clamp(17rem,27vw,34rem)]">
      <div className="relative h-[68vw] max-h-[26rem] overflow-hidden lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
        <Image src={photo.src} alt={photo.alt} fill preload fetchPriority="high" sizes="100vw" className="object-cover object-[60%_50%]" />
        <div className="cut-body" />
        <svg viewBox={`0 0 ${G12_SIZE} ${G12_SIZE}`} className="cut-profile" aria-hidden="true"><path d={G12_SOLID} fill="#fff" /><path d={G12_EDGE} pathLength={1} className="cut-wire" /></svg>
        <Link href="/produkt/gzyms-g12" className="t-data absolute right-0 bottom-0 bg-grafit px-4 py-2.5 text-[0.9375rem] text-white underline-offset-4 hover:underline lg:px-5 lg:py-3">Linia cięcia to gzyms G12</Link>
      </div>
      <div className="wrap relative flex flex-col pt-8 pb-14 lg:pointer-events-none lg:h-full lg:justify-between lg:pt-14 lg:pb-12">
        <h1 className="t-display">Forma.<br />Precyzja.<br />Możliwości.</h1>
        <div className="mt-6 lg:mt-0 lg:max-w-[clamp(19rem,29vw,29rem)]">
          <p className="t-lead max-w-[34rem]">Produkujemy w Kielcach sztukaterię architektoniczną, elementy izolacyjne i kształtki styropianowe na zamówienie.</p>
          <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row lg:pointer-events-auto lg:w-fit lg:flex-col">
            <Link href="/produkty" className="btn btn-primary max-sm:w-full">Poznaj naszą ofertę</Link>
            <Link href="/dla-przemyslu" className="btn btn-outline bg-white max-sm:w-full">Rozwiązania dla przemysłu</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

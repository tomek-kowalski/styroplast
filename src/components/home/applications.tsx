import clsx from "clsx";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { image } from "@/data";

const ITEMS = [
  { img: "kominek-panele", title: "Klasyczny salon", href: "/produkty/listwy-przysufitowe-lw", link: "Listwy przysufitowe", box: "aspect-[3/4]" },
  { img: "sufit-led", title: "Sufit z ukrytym światłem", href: "/produkty/listwy-led-oswietlajace-sufit-lg", link: "Listwy LED na sufit", box: "aspect-[3/2]" },
  { img: "przedpokoj-panele", title: "Płyciny na ścianie", href: "/produkty/listwy-plaskie-scienne-lm", link: "Listwy ścienne płaskie", box: "aspect-[4/5]" },
  { img: "listwa-zaslona", title: "Zasłony spod sufitu", href: "/produkty/listwy-maskujace-karnisz-lk", link: "Listwy maskujące karnisz", box: "aspect-[4/3]" },
  { img: "kamienica-gzyms", title: "Gzyms nad oknem", href: "/produkty/nadokienniki", link: "Nadokienniki", box: "aspect-[4/3]" },
  { img: "dom-bialy-okna", title: "Opaska wokół okna", href: "/produkty/listwy-wokolokienne", link: "Listwy wokółokienne", box: "aspect-[3/2]" },
];

export function HomeApplications() {
  const columns = [[4, 5], [0, 3], [1, 2]]; // The heading column comes first in reading order and sits on the right on desktop.
  return (
    <section className="section wrap" aria-labelledby="zastosowania">
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
        {columns.map((col, c) => (
          <div key={c} className={clsx("space-y-10", c === 0 && "lg:order-last max-lg:grid max-lg:gap-x-6 max-lg:space-y-0 max-lg:gap-y-10 md:max-lg:col-span-2 md:max-lg:grid-cols-2")}>
            {c === 0 && <div className="self-center md:max-lg:col-span-2 lg:pb-6"><h2 id="zastosowania" className="t-title">Zobacz profile w gotowych wnętrzach i na elewacjach</h2><p className="mt-4 text-muted">Wszystkie zdjęcia w tej części pochodzą z realizacji z naszymi elementami.</p></div>}
            {col.map((i) => { const x = ITEMS[i]!; return (
              <figure key={x.img}><Photo image={image(x.img)} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw" className={x.box} />
                <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6"><span className="font-semibold">{x.title}</span><Link href={x.href} className="underline decoration-mist underline-offset-4 hover:decoration-zar">{x.link}</Link></figcaption>
              </figure>); })}
          </div>
        ))}
      </div>
    </section>
  );
}

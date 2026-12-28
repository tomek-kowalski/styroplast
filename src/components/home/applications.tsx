import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { image } from "@/data";

const ITEMS = [
  { img: "kominek-panele", title: "Klasyczny salon", href: "/produkty/listwy-przysufitowe-lw", link: "Listwy przysufitowe" },
  { img: "sufit-led", title: "Sufit z ukrytym światłem", href: "/produkty/listwy-led-oswietlajace-sufit-lg", link: "Listwy LED na sufit" },
  { img: "przedpokoj-panele", title: "Płyciny na ścianie", href: "/produkty/listwy-plaskie-scienne-lm", link: "Listwy ścienne płaskie" },
  { img: "listwa-zaslona", title: "Zasłony spod sufitu", href: "/produkty/listwy-maskujace-karnisz-lk", link: "Listwy maskujące karnisz" },
  { img: "kamienica-gzyms", title: "Gzyms nad oknem", href: "/produkty/nadokienniki", link: "Nadokienniki" },
  { img: "dom-bialy-okna", title: "Opaska wokół okna", href: "/produkty/listwy-wokolokienne", link: "Listwy wokółokienne" },
];

export function HomeApplications() {
  return (
    <section className="section wrap" aria-labelledby="zastosowania">
      <div className="mb-6"><h2 id="zastosowania" className="t-title">Zobacz profile w gotowych wnętrzach i na elewacjach</h2><p className="mt-2 text-muted">Wszystkie zdjęcia w tej części pochodzą z realizacji z naszymi elementami.</p></div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-3">
        {ITEMS.map((x) => (
          <figure key={x.img}><Photo image={image(x.img)} sizes="(min-width: 768px) 30vw, 50vw" className="aspect-[4/3]" />
            <figcaption className="mt-2.5 flex flex-wrap justify-between gap-x-6"><span className="font-semibold">{x.title}</span><Link href={x.href} className="underline decoration-mist underline-offset-4 hover:decoration-zar">{x.link}</Link></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

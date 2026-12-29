import type { NavLink } from "@/types";

export const MAIN_NAV: NavLink[] = [
  { label: "Dla przemysłu", href: "/dla-przemyslu" },
  { label: "Inspiracje i porady", href: "/inspiracje" },
  { label: "O firmie", href: "/o-firmie" },
  { label: "Kontakt", href: "/kontakt" },
];

/** What the maker does besides selling from the shelf. Kept beside the product menu on every screen. */
export const MILLING_LINK: NavLink = { label: "Frezowanie CNC", href: "/frezowanie-cnc" };
export const ASSEMBLY_NAV: { title: string; href: string; links: NavLink[] } = {
  title: "Montaż", href: "/montaz",
  links: [
    { label: "Sztukateria wewnętrzna", href: "/montaz/sztukateria-wewnetrzna" },
    { label: "Sztukateria elewacyjna", href: "/montaz/sztukateria" },
    { label: "Deska elewacyjna", href: "/montaz/deska-elewacyjna" },
  ],
};

export const GALLERY_NAV: { title: string; href: string; links: NavLink[] } = {
  title: "Galeria", href: "/galeria",
  links: [
    { label: "Sztukateria zewnętrzna", href: "/galeria/sztukateria-zewnetrzna" },
    { label: "Sztukateria wewnętrzna", href: "/galeria/sztukateria-wewnetrzna" },
    { label: "Deska elewacyjna", href: "/galeria/deska-elewacyjna" },
    { label: "Inne", href: "/galeria/inne" },
    { label: "Wybrane realizacje", href: "/realizacje" },
  ],
};

/** Direct links beside the product menu; shown when the screen is wide enough. */
export const SHOP_NAV: NavLink[] = [
  { label: "Sztukateria wewnętrzna", href: "/produkty/sztukateria-wewnetrzna-xps" },
  { label: "Sztukateria elewacyjna", href: "/produkty/sztukateria-zewnetrzna" },
  { label: "Deska elewacyjna", href: "/produkty/deska-elewacyjna" },
];

/** Product menu, grouped the way customers buy: inside, outside, to order. */
export const PRODUCT_NAV: { title: string; href: string; links: NavLink[] }[] = [
  {
    title: "Sztukateria wewnętrzna XPS", href: "/produkty/sztukateria-wewnetrzna-xps",
    links: [
      { label: "Listwy przysufitowe", href: "/produkty/listwy-przysufitowe-lw" },
      { label: "Listwy LED na sufit", href: "/produkty/listwy-led-oswietlajace-sufit-lg" },
      { label: "Listwy LED na ścianę", href: "/produkty/listwy-led-oswietlajace-sciane-ld" },
      { label: "Listwy maskujące karnisz", href: "/produkty/listwy-maskujace-karnisz-lk" },
      { label: "Listwy ścienne płaskie", href: "/produkty/listwy-plaskie-scienne-lm" },
      { label: "Listwy przypodłogowe MDF", href: "/produkty/listwy-przypodlogowe-mdf-dd" },
      { label: "Akcesoria do montażu", href: "/produkty/akcesoria-do-montazu" },
    ],
  },
  {
    title: "Sztukateria elewacyjna", href: "/produkty/sztukateria-zewnetrzna",
    links: [
      { label: "Gzymsy", href: "/produkty/gzymsy" },
      { label: "Listwy wokółokienne", href: "/produkty/listwy-wokolokienne" },
      { label: "Podokienniki", href: "/produkty/podokienniki" },
      { label: "Nadokienniki", href: "/produkty/nadokienniki" },
      { label: "Bonie", href: "/produkty/bonie" },
      { label: "Listwy do boniowania", href: "/produkty/listwy-do-boniowania" },
      { label: "Pilastry", href: "/produkty/pilastry" },
      { label: "Kolumny", href: "/produkty/trzony-kolumn" },
      { label: "Bazy kolumn", href: "/produkty/bazy-kolumn" },
      { label: "Głowice kolumn", href: "/produkty/glowice-kolumn" },
      { label: "Wsporniki", href: "/produkty/wsporniki" },
      { label: "Zworniki", href: "/produkty/zworniki" },
    ],
  },
  {
    title: "Kształtki i izolacja", href: "/ksztaltki-styropianowe",
    links: [
      { label: "Kształtki styropianowe", href: "/produkty/ksztaltki-styropianowe" },
      { label: "Otuliny izolacyjne", href: "/produkty/otuliny-izolacyjne" },
      { label: "Ciepły parapet", href: "/dla-przemyslu#cieply-parapet" },
      { label: "Szalunek tracony", href: "/dla-przemyslu#szalunek-tracony" },
      { label: "Zabezpieczenia do opakowań", href: "/dla-przemyslu#zabezpieczenia" },
      { label: "Frezowanie CNC", href: "/frezowanie-cnc" },
    ],
  },
  {
    title: "Pozostałe", href: "/produkty",
    links: [
      { label: "Deska elewacyjna", href: "/produkty/deska-elewacyjna" },
      { label: "Postumenty", href: "/produkty/postumenty" },
      { label: "Ozdoby okolicznościowe", href: "/produkty/ozdoby-okolicznosciowe" },
    ],
  },
];

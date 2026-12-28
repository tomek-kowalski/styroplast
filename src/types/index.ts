export type ImageKind = "photo" | "render" | "drawing";

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  kind: ImageKind;
}

export type PriceUnit = "mb" | "szt." | "m²";

export interface ProductVariant {
  label: string;
  /** Gross price in grosze. */
  price: number;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  code: string | null;
  /** Product name without the code, e.g. "Gzyms". */
  type: string;
  category: string;
  /** Gross price in grosze; 0 means the shop quotes it individually. */
  priceMin: number;
  priceMax: number;
  unit: PriceUnit;
  /** Shop sells in multiples of this quantity (2 m lengths of XPS mouldings). */
  step: number;
  variantLabel: string | null;
  variants: ProductVariant[];
  specs: { label: string; value: string }[];
  material: "XPS" | "EPS" | "MDF" | null;
  summary: string | null;
  description: string[];
  features: string[];
  hit: boolean;
  images: SiteImage[];
}

export interface Category {
  slug: string;
  name: string;
  parent: string | null;
  count: number;
  intro: string[];
}

export type ArticleBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; rows: string[][] };

export interface Article {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  minutes: number;
  image: SiteImage;
  blocks: ArticleBlock[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  scope: "Wnętrza" | "Elewacje" | "Deska elewacyjna";
  description: string;
  images: SiteImage[];
}

/** A cart line keeps its own snapshot, so the cart never needs the full catalogue on the client. */
export interface CartLine {
  slug: string;
  variant: string | null;
  name: string;
  image: string;
  /** Gross unit price in grosze. */
  price: number;
  unit: PriceUnit;
  step: number;
  quantity: number;
}

/** Slim product record sent to client-side lists. */
export interface ProductSummary {
  slug: string;
  name: string;
  code: string | null;
  type: string;
  category: string;
  material: Product["material"];
  priceMin: number;
  priceMax: number;
  unit: PriceUnit;
  sizes: number;
  step: number;
  /** Label of the only variant, so a card adds the same cart line as the product page. */
  variant: string | null;
  hit: boolean;
  image: SiteImage;
  drawing: SiteImage | null;
}

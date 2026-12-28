import { MAIN_CATEGORIES } from "@/data/category-copy";
import { CategoryCard } from "./category-card";

export function CategoryGrid({ heading }: { heading?: "h2" | "h3" }) {
  return <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">{MAIN_CATEGORIES.map((c) => <li key={c.slug}><CategoryCard {...c} heading={heading} /></li>)}</ul>;
}

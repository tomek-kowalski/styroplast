import type { SearchRow } from "@/components/navigation/search";
import { getCategory, products } from "@/data";

export const dynamic = "force-static";
export function GET() {
  return Response.json(products.map((p): SearchRow => ({ h: `/produkt/${p.slug}`, n: p.name, c: getCategory(p.category)?.name ?? "", p: p.priceMin, m: p.priceMax > p.priceMin, u: p.unit, i: p.images[0]!.src })));
}

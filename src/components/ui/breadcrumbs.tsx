import Link from "next/link";
import { SITE_URL } from "@/lib/seo";
import type { NavLink } from "@/types";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({ items }: { items: NavLink[] }) {
  const all = [{ label: "Strona główna", href: "/" }, ...items];
  return (
    <nav aria-label="Ścieżka nawigacji" className="text-[0.9375rem] text-muted">
      <ol className="flex flex-wrap gap-y-1">
        {all.map((item, i) => (
          <li key={item.href} className="flex items-center">
            {i > 0 && <span aria-hidden="true" className="mx-2 text-mist">/</span>}
            {i === all.length - 1 ? <span aria-current="page" className="text-grafit">{item.label}</span> : <Link href={item.href} className="py-1 underline-offset-4 hover:underline">{item.label}</Link>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: all.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.label, item: new URL(x.href, SITE_URL).href })) }} />
    </nav>
  );
}

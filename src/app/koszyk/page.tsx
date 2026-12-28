import { CartView } from "@/components/cart/cart-view";
import { PageHeader } from "@/components/ui/page-header";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Koszyk", "Wybrane produkty Styroplast.", "/koszyk");
export default function CartPage() { return <><PageHeader title="Koszyk" crumbs={[{ label: "Koszyk", href: "/koszyk" }]} /><CartView /></>; }

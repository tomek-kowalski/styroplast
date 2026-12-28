import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Moje konto", "Konto klienta Styroplast.", "/konto");
export default function AccountPage() {
  return <><PageHeader title="Moje konto" lead="Logowanie jest wyłączone w wersji demonstracyjnej. W docelowym serwisie znajdziesz tu zamówienia, adresy i zapisane wyceny." crumbs={[{ label: "Moje konto", href: "/konto" }]} /><div className="wrap flex flex-wrap gap-3 pb-[var(--space-section)]"><Link href="/produkty" className="btn btn-primary">Przejdź do katalogu</Link><Link href="/kontakt" className="btn btn-outline">Skontaktuj się z nami</Link></div></>;
}

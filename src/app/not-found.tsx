import Link from "next/link";
export default function NotFound() {
  return <div className="wrap section"><h1 className="t-title">Nie ma takiej strony</h1><p className="t-lead mt-5 max-w-[36rem] text-muted">Adres mógł się zmienić. Poszukaj produktu po symbolu w wyszukiwarce albo zajrzyj do katalogu.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/produkty" className="btn btn-primary">Przejdź do katalogu</Link><Link href="/" className="btn btn-outline">Strona główna</Link></div></div>;
}

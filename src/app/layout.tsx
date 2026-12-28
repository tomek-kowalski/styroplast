import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/ui/json-ld";
import { COMPANY } from "@/data/company";
import { pageMeta, SITE_URL } from "@/lib/seo";
import "@/styles/globals.css";

const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta("Styroplast", "Producent sztukaterii architektonicznej, elementów izolacyjnych i kształtek styropianowych na zamówienie. Kielce.", "/"),
  title: { default: "Styroplast – sztukateria i kształtki styropianowe, producent z Kielc", template: "%s | Styroplast" },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#2f3334" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" className={archivo.variable}>
      <body className="flex flex-col">
        <a href="#tresc" className="btn btn-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">Przejdź do treści</a>
        <Header />
        <main id="tresc" tabIndex={-1} className="grow !outline-none">{children}</main>
        <Footer />
        <JsonLd data={{ "@type": "Organization", name: COMPANY.name, url: "https://styroplast.pl/", logo: `${SITE_URL}/images/original/logo.png`, email: COMPANY.email, telephone: COMPANY.phones[0].label, taxID: COMPANY.nip, address: { "@type": "PostalAddress", streetAddress: COMPANY.street, postalCode: COMPANY.postalCode, addressLocality: COMPANY.city, addressCountry: "PL" } }} />
      </body>
    </html>
  );
}

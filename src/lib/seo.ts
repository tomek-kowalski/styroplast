import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function pageMeta(title: string, description: string, path: string, image?: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Styroplast", locale: "pl_PL", type: "website", images: [image ?? "/images/original/hero-naroznik.webp"] },
  };
}

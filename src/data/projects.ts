import "server-only";
import type { Project } from "@/types";
import { image } from "./index";

const imgs = (...ids: string[]) => ids.map(image);

/** Photographs from the client's own gallery. Titles describe what is visible; no locations or dates are published, so none are given. */
export const projects: Project[] = [
  { slug: "biala-willa", title: "Willa z kolumnowym portykiem", scope: "Elewacje", description: "Gzymsy, bonie na narożnikach, opaski okienne i kolumny na jednej elewacji.", images: imgs("willa-front", "willa-ogrod", "willa-balkon", "willa-ryzalit", "willa-taras") },
  { slug: "salon-z-kominkiem", title: "Dom z wysokim salonem", scope: "Wnętrza", description: "Płyciny z listew ściennych, gzyms i obramowania drzwi.", images: imgs("salon-kominek", "hol-panele", "hol-drzwi") },
  { slug: "kamienica", title: "Odnowiona kamienica", scope: "Elewacje", description: "Boniowanie, obramowania i łukowe gzymsy nad oknami. Realizacja zagraniczna.", images: imgs("kamienica-okna", "kamienica-gzyms", "kamienica-front") },
  { slug: "listwy-przysufitowe", title: "Mieszkanie z listwą przysufitową", scope: "Wnętrza", description: "Jeden profil prowadzony przez salon i pokoje dziecięce, także przed szyną zasłon.", images: imgs("listwa-tapeta", "listwa-zaslona", "hero-naroznik", "listwa-slup", "listwa-tapeta-2") },
  { slug: "deska-pod-okapem", title: "Dom z deską elewacyjną", scope: "Deska elewacyjna", description: "Pas styropianowej deski w kolorze drewna pod okapem i przy oknach.", images: imgs("deska-okap", "deska-naroznik", "deska-dom") },
  { slug: "przedpokoj", title: "Przedpokój i salon w panelach", scope: "Wnętrza", description: "Listwy ścienne ułożone w ramy na całej wysokości ściany.", images: imgs("przedpokoj-panele", "konsola-panele", "kominek-panele") },
  { slug: "szary-dom", title: "Szary dom z białymi opaskami", scope: "Elewacje", description: "Kontrastowe obramowania okien i balustrada. Realizacja zagraniczna.", images: imgs("dom-szary-balkon", "dom-szary-ogrod") },
  { slug: "oswietlenie-led", title: "Dom z sufitami LED", scope: "Wnętrza", description: "Listwy z ukrytą taśmą LED w salonie, holu i kuchni.", images: imgs("sufit-led", "sciana-led", "sufit-kuchnia", "sufit-luk") },
  { slug: "rezydencja", title: "Rezydencja z łukowymi oknami", scope: "Elewacje", description: "Archiwolty, nisze i boniowane narożniki.", images: imgs("okno-lukowe", "portal-nisze", "rezydencja-ogrod") },
  { slug: "cardinal-palace", title: "Cardinal Palace", scope: "Elewacje", description: "Kolumny, gzyms wieńczący i łukowe obramowania w parterze.", images: imgs("palac-front") },
  { slug: "dom-parterowy", title: "Dom parterowy z opaskami", scope: "Elewacje", description: "Proste opaski okienne na jasnym tynku. Realizacja zagraniczna.", images: imgs("dom-bialy-okna", "dom-bialy-front") },
  { slug: "centrum-konferencyjne", title: "Centrum konferencyjne", scope: "Wnętrza", description: "Kolumny i wielostopniowe gzymsy w recepcji.", images: imgs("recepcja") },
];

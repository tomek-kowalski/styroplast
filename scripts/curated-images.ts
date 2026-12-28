import type { ImageKind } from "../src/types";

export type ImageCategory = "architectural-interior" | "architectural-exterior" | "product" | "industrial-component" | "manufacturing" | "completed-project" | "blog" | "technical-drawing" | "brand";
export interface Curated {
  id: string;
  source: string;
  category: ImageCategory;
  alt: string;
  /** Fractions of the source: left, top, width, height. */
  crop?: [number, number, number, number];
  /** Sharp colour correction, see optimise-images.ts. */
  tone?: "neutralise" | "lift";
  /** Largest width the layout shows: hero 1920, category banners 1440, galleries 1200, narrow portraits 1000. */
  maxWidth?: number;
  kind?: ImageKind;
  /** Why the file is or is not what it seems. Ends up in the manifest. */
  note?: string;
  /** Worth an AI pass once a tool is approved. */
  ai?: string;
}

const int = "2023/04/sztukateria_wewnetrzna_styroplast_";
const ext = "2023/04/sztukateria_zewnetrzna_styroplast_dom_no_";
const abroad = "2023/04/sztukateria_zewnetrzna_za_granica_";
const old = "2023/04/styroplast_sztukateria_zewnetrzna_";
const board = "2023/04/deska_elewacyjna_styroplast_dom_prywatny_";
const shapes = "2024/06/";

const ARCH = "Transform the supplied reference into a high-end photorealistic architectural photograph. Preserve the architectural geometry and decorative moulding profiles. Use natural daylight, physically accurate shadows, realistic wall textures, balanced exposure and professional architectural photography. Avoid artificial CGI appearance and exaggerated luxury.";
const IND = "Enhance the supplied industrial product photograph with realistic material textures, precise edges, controlled professional lighting and a clean technical composition. Preserve the exact manufactured component and its proportions.";

const project = (id: string, source: string, alt: string, extra: Partial<Curated> = {}): Curated => ({ id, source, alt, category: "completed-project", ...extra });

export const CURATED: Curated[] = [
  // Interiors
  project("hero-naroznik", `${int}4_001.webp`, "Narożnik salonu z białą listwą przysufitową o wielostopniowym profilu", { maxWidth: 1920 }),
  project("listwa-zaslona", `${int}4_003.webp`, "Listwa przysufitowa osłaniająca szynę beżowych zasłon", { tone: "neutralise", maxWidth: 1440 }),
  project("listwa-slup", `${int}4_004.webp`, "Listwa przysufitowa poprowadzona wokół słupa", { maxWidth: 1440 }),
  project("listwa-tapeta", `${int}4_006.webp`, "Biała listwa przysufitowa nad granatową tapetą w dinozaury", { maxWidth: 1200 }),
  project("listwa-tapeta-2", `${int}4_005.webp`, "Listwa przysufitowa nad jasną tapetą z motywem zwierząt", { maxWidth: 1200 }),
  project("hol-panele", `${int}3_001.webp`, "Hol ze ścianami podzielonymi listwami w prostokątne płyciny", { maxWidth: 1440 }),
  project("salon-kominek", `${int}3_002.webp`, "Wysoki salon z gzymsem, kominkiem i lustrem", { maxWidth: 1000 }),
  project("hol-drzwi", `${int}3_003.webp`, "Portal drzwiowy i gzyms w wysokim holu", { maxWidth: 1000 }),
  project("przedpokoj-panele", `${int}5_006.webp`, "Przedpokój ze sztukaterią ścienną i ciemnymi drzwiami wejściowymi", { ai: ARCH }),
  project("konsola-panele", `${int}5_002.webp`, "Konsola na tle ściany z listwowymi ramami", { crop: [0, 0, 1, 0.9], ai: ARCH, note: "Bottom 10% cropped to remove the phone maker's watermark." }),
  project("kominek-panele", `${int}5_004.webp`, "Biały kominek ze sztukaterią i żółtymi kwiatami", { ai: ARCH }),
  project("sufit-led", "2023/04/sztukateria_wewnetrzna_styroplast_010.webp", "Sufit podwieszany z listwą i ciepłym oświetleniem LED", { ai: ARCH }),
  project("sciana-led", "2023/04/sztukateria_wewnetrzna_styroplast_005.webp", "Ściana doświetlona od góry taśmą LED ukrytą za listwą", { ai: ARCH }),
  project("sufit-kuchnia", "2023/04/sztukateria_wewnetrzna_styroplast_018.webp", "Kuchnia z wielostopniowym sufitem wykończonym listwami", { ai: ARCH }),
  project("sufit-luk", "2023/04/sztukateria_wewnetrzna_styroplast_017.webp", "Sufit z łukowym uskokiem obłożonym listwą", { ai: ARCH }),
  project("recepcja", `${int}centrum_konferencyjne_001.webp`, "Recepcja centrum konferencyjnego z kolumnami i kasetonowym sufitem", { ai: ARCH }),
  // Façades
  project("willa-front", `${ext}045_01.webp`, "Biała willa z kolumnowym portykiem, gzymsami i boniami", { ai: ARCH }),
  project("willa-ogrod", `${ext}045_04.webp`, "Elewacja ogrodowa willi z balkonem wspartym na kolumnach", { ai: ARCH }),
  project("willa-balkon", `${ext}045_011.webp`, "Półokrągły balkon z profilowanym gzymsem", { ai: ARCH }),
  project("willa-ryzalit", `${ext}045_013.webp`, "Zaokrąglony ryzalit z opaskami okiennymi", { ai: ARCH }),
  project("willa-taras", `${ext}045_06.webp`, "Taras willi z obramowaniami okien i boniami na narożnikach", { ai: ARCH }),
  project("kamienica-okna", `${abroad}kamienica_no_001_3.webp`, "Boniowana elewacja kamienicy z obramowaniami i gzymsami nadokiennymi", { maxWidth: 1440 }),
  project("kamienica-gzyms", `${abroad}kamienica_no_001_4.webp`, "Łukowy gzyms nad oknem odnowionej kamienicy", { maxWidth: 1440 }),
  project("kamienica-front", `${abroad}kamienica_no_001_1.webp`, "Front odnowionej kamienicy ze sztukaterią na wszystkich kondygnacjach", { maxWidth: 1200 }),
  project("dom-szary-ogrod", `${abroad}dom_no_006_1.webp`, "Szary dom z białymi opaskami okiennymi i czerwonym dachem", { maxWidth: 1200 }),
  project("dom-szary-balkon", `${abroad}dom_no_006_3.webp`, "Balkon z białą balustradą na szarej elewacji", { maxWidth: 1200 }),
  project("dom-bialy-okna", `${abroad}dom_no_004_3.webp`, "Białe opaski wokół okien w narożniku domu", { maxWidth: 1440 }),
  project("dom-bialy-front", `${abroad}dom_no_004_4.webp`, "Jasny dom parterowy z opaskami okiennymi", { maxWidth: 1200 }),
  project("palac-front", `${ext}035_2.webp`, "Front budynku z napisem Cardinal Palace, kolumnami i gzymsem", { maxWidth: 1200 }),
  project("okno-lukowe", `${old}home2_001.webp`, "Półokrągłe okno z profilowaną archiwoltą", { ai: ARCH }),
  project("portal-nisze", `${old}home2_016.webp`, "Wejście do rezydencji z niszami i archiwoltami", { ai: ARCH }),
  project("rezydencja-ogrod", `${old}home2_019.webp`, "Rezydencja z zielonym dachem od strony ogrodu", { ai: ARCH }),
  // Façade boards
  project("deska-naroznik", `${board}2_006.webp`, "Deska elewacyjna w kolorze ciemnego drewna w narożniku budynku", { ai: ARCH }),
  project("deska-dom", `${board}2_011.webp`, "Dom jednorodzinny z pasem deski elewacyjnej pod okapem", { ai: ARCH }),
  project("deska-okap", `${board}2_001.webp`, "Pas deski elewacyjnej pod okapem dachu", { ai: ARCH }),
  // Industrial, real workshop output
  { id: "ksztaltki-wzory", source: `${shapes}ksztaltki-styropianowe-wzory.webp`, category: "industrial-component", alt: "Stos styropianowych grzebieni z regularnymi nacięciami", maxWidth: 1440 },
  { id: "ksztaltki-perforacja", source: `${shapes}grzebienie-produkcja-styropian.webp`, category: "industrial-component", alt: "Styropianowe kształtki z równymi rzędami gniazd", maxWidth: 1200 },
  { id: "ksztaltki-grzebien", source: `${shapes}grzebien-ksztaltka-styropian.webp`, category: "industrial-component", alt: "Styropianowe grzebienie ułożone warstwami", maxWidth: 1200 },
  { id: "ksztaltki-formatki", source: `${shapes}formatki-ksztaltki.webp`, category: "industrial-component", alt: "Paleta jednakowych formatek styropianowych", maxWidth: 1200 },
  { id: "ksztaltki-stos", source: `${shapes}styroplast-ksztaltki.webp`, category: "industrial-component", alt: "Podłużne kształtki styropianowe z rowkami", maxWidth: 1200 },
  { id: "ksztaltki-teownik", source: `${shapes}ksztaltka-teownik-scaled.webp`, category: "industrial-component", alt: "Styropianowy teownik na stole", maxWidth: 1000 },
  { id: "ksztaltki-kartony", source: `${shapes}przekladki-styropianowe-scaled.webp`, category: "industrial-component", alt: "Przekładki styropianowe zapakowane do kartonu", maxWidth: 1000 },
  { id: "otulina-duza", source: "2023/05/IMG_1598-1536x1152.webp", category: "industrial-component", alt: "Otulina z grafitowego styropianu o dużej średnicy", maxWidth: 1200 },
  { id: "otuliny-stos", source: "2023/05/IMG_1599-1536x1152.webp", category: "industrial-component", alt: "Połówki otulin z grafitowego styropianu ułożone jedna na drugiej", maxWidth: 1440 },
  { id: "cieply-parapet", source: "2023/04/styroplast_cieply_parapet_006.webp", category: "industrial-component", alt: "Profil ciepłego parapetu z przekrojem okna", ai: IND },
  { id: "szalunek-1", source: "2023/04/styroplast_szalunek_tracony_brzegowy_004.webp", category: "industrial-component", alt: "Szalunek tracony z niebieskich kształtek na obrysie fundamentu", ai: IND },
  { id: "szalunek-2", source: "2023/04/styroplast_szalunek_tracony_brzegowy_001.webp", category: "industrial-component", alt: "Narożniki szalunku traconego ułożone na budowie", ai: IND },
  { id: "szalunek-szkic", source: "2023/08/szkic-z-wyamiarami.webp", category: "technical-drawing", alt: "Szkic kształtki szalunku traconego z wymiarami", kind: "drawing" },
  { id: "cnc-frez", source: "2023/04/styroplast_kielce_frezowanie_cnc_010.webp", category: "industrial-component", alt: "Płyta z frezowanym wzorem płycin", note: "Published by the client on the CNC page; authorship unconfirmed." },
  { id: "cnc-akryl", source: "2023/04/styroplast_kielce_frezowanie_cnc_007-e1681809770935.webp", category: "manufacturing", alt: "Frez wycinający kształty w płycie z tworzywa", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-uszczelka", source: "2023/04/styroplast_kielce_frezowanie_cnc_004-e1681809956314.webp", category: "manufacturing", alt: "Okrągły element z otworami montażowymi wycięty z płyty", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-litery", source: "2023/04/styroplast_kielce_frezowanie_cnc_001.webp", category: "manufacturing", alt: "Litery wyfrezowane w drewnie", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-tabliczka", source: "2023/04/styroplast_kielce_frezowanie_cnc_003-e1681809905916.webp", category: "manufacturing", alt: "Płytka z opisem i otworami", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-logo", source: "2023/04/styroplast_kielce_frezowanie_cnc_005.webp", category: "manufacturing", alt: "Przestrzenna litera z czerwonym licem", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-plyta", source: "2023/04/styroplast_kielce_frezowanie_cnc_006.webp", category: "manufacturing", alt: "Głowica frezująca wzór w płycie drewnopochodnej", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-aluminium", source: "2023/04/styroplast_kielce_frezowanie_cnc_008-e1681809931773.webp", category: "manufacturing", alt: "Kształty wycięte w ciemnej płycie", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-tworzywo", source: "2023/04/styroplast_kielce_frezowanie_cnc_009.webp", category: "manufacturing", alt: "Frezowanie okrągłych detali z przezroczystego tworzywa", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-karton", source: "2023/04/styroplast_kielce_frezowanie_cnc_002-e1680681987159.webp", category: "manufacturing", alt: "Okrągłe elementy wycięte z tektury falistej", maxWidth: 1024, note: "Published by the client on the CNC page as an example of machining." },
  { id: "cnc-maszyna", source: "2023/04/maszyna_do_frezowania_cnc_styroplast.webp", category: "manufacturing", alt: "Ploter frezujący Kimla", kind: "render", maxWidth: 800, note: "Packshot of the machine model, published by the client on the CNC page. Not a photograph of the workshop." },
  { id: "targi-stoisko", source: "2023/04/targi_-mbmiww_kielce_005.webp", category: "manufacturing", alt: "Stoisko Styroplast w formie domu na targach w Kielcach", ai: ARCH },
  { id: "dyplom", source: "2023/04/dyplom_orly_budownictwa.webp", category: "brand", alt: "Dyplom: wyróżnienie w konkursie Orły Polskiego Budownictwa 2008" },
];

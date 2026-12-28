/** Installation guides, from the client's own pages under styroplast.pl/montaz/ and the PDF instructions. */
export interface GuideStep { title: string; text: string[]; images: string[]; /** Client's round cut-out photographs. */ round?: boolean }
export interface Guide {
  slug: string; title: string; menu: string; lead: string; cover: string; steps: GuideStep[];
  extra?: { title: string; steps: GuideStep[] }; note?: { title: string; text: string[]; image?: string };
  pdf?: { label: string; href: string; size: string }; shop: { label: string; href: string }; products: string[];
}

const PDF_BOARD = { label: "Instrukcja montażu deski elewacyjnej", href: "https://styroplast.pl/wp-content/uploads/2024/03/montaz_deski_elewacyjnej_styroplast_2024.pdf", size: "PDF, 12 MB" };
const PDF_PROFILES = { label: "Instrukcja montażu i wykonywania zakończeń", href: "https://styroplast.pl/wp-content/uploads/2023/04/montaz_elementow_styroplast.pdf", size: "PDF, 7,6 MB" };

export const GUIDES: Guide[] = [
  {
    slug: "sztukateria-wewnetrzna", title: "Montaż sztukaterii wewnętrznej", menu: "Sztukateria wewnętrzna", cover: "listwa-zaslona",
    lead: "Listwy z XPS docinasz, przyklejasz i malujesz. Wystarczą typowe narzędzia.",
    steps: [
      { title: "Docinanie", round: true, images: ["montaz-docinanie"], text: ["Listwy można łatwo i precyzyjnie przycinać. Użyj skrzynki uciosowej i ręcznej piły do drewna lub metalu o drobnym zębie albo elektrycznej piły kątowej."] },
      { title: "Klejenie", round: true, images: ["montaz-klejenie"], text: ["Przyklej elementy do suchego podłoża bez kurzu i tłuszczu. Użyj kleju do sztukaterii wewnętrznej, np. NMC Adefix, Creativa by Cezar, Den Braven Polymer lub Soudal.", "Przed klejeniem obetnij listwy z obu stron po około 2 cm. Dzięki temu dokładnie zgrają się na złączeniach. Po wyschnięciu wygładź połączenia papierem ściernym.", "Nie używaj silikonu, bo farba go nie pokryje."] },
      { title: "Malowanie", round: true, images: ["montaz-malowanie"], text: ["Pomaluj sztukaterię dwukrotnie wewnętrzną farbą wodną bez rozpuszczalników, które mogą uszkodzić powierzchnię. Listwy Styroplast są przygotowane bezpośrednio do malowania."] },
    ],
    note: { title: "Montujesz taśmę LED?", image: "montaz-tasma", text: ["Najpierw sprawdź, czy światło nie prześwituje przez listwę. Zdarza się to bardzo rzadko. Jeśli tak jest, przyklej od wewnętrznej strony listwy samoprzylepną taśmę aluminiową odbijającą światło, a dopiero na nią taśmę LED.", "Taśma dodatkowo równomiernie rozprasza światło."] },
    pdf: PDF_PROFILES, shop: { label: "Listwy wewnętrzne XPS", href: "/produkty/sztukateria-wewnetrzna-xps" }, products: ["klej-do-listew-adefix-new", "tasma-odbijajaca-swiatlo"],
  },
  {
    slug: "sztukateria", title: "Montaż sztukaterii elewacyjnej", menu: "Sztukateria elewacyjna", cover: "kamienica-gzyms",
    lead: "Gzymsy, bonie i obramowania kleisz do tynku albo do gotowego ocieplenia.",
    steps: [
      { title: "Docinanie", round: true, images: ["montaz-docinanie"], text: ["Profile elewacyjne można łatwo i precyzyjnie przycinać. Masa, która je pokrywa, pozwala użyć piłki do metalu albo noża do wełny mineralnej. Do cięcia pod kątem użyj koryta lub przymiaru kątowego."] },
      { title: "Przyklejanie", round: true, images: ["montaz-klej-profil"], text: ["Przyklej elementy do suchego podłoża bez kurzu i tłuszczu, klejem do styropianu. Podłożem może być otynkowana ściana bez ocieplenia albo wykonane ocieplenie.", "Nakładaj klej na całą powierzchnię pacą zębatą. Podczas montażu temperatura powinna wynosić od +5 do +30 °C."] },
      { title: "Fugowanie i połączenia", round: true, images: ["montaz-fugowanie", "montaz-szlifowanie"], text: ["Pierwsza metoda: zostaw między elementami szczelinę 4–5 mm. Po około 12 godzinach wypełnij ją zaprawą elastyczną stosowaną w systemach dociepleń.", "Druga metoda: klej złączenia razem z przyklejaniem do podłoża. Nanieś klej na całą powierzchnię łączonych krawędzi, dokładnie je dociśnij i usuń nadmiar. Po wyschnięciu wygładź nierówności papierem ściernym 40–60, aż powierzchnia będzie jednolita.", "W obu metodach do zlicowania elementów użyj zaprawy elastycznej, np. Caparol 190 lub Caparol Cap-elast Riss-Spachtel. Można też użyć akrylu z dodatkiem kwarcu do użytku zewnętrznego."] },
      { title: "Malowanie profili", round: true, images: ["montaz-malowanie"], text: ["Po montażu pomaluj elementy farbą elewacyjną odporną na warunki atmosferyczne i bardzo elastyczną. Najlepsze są farby akrylowo-silikonowe. Nie wolno stosować farb silikatowych.", "Wcześniej zagruntuj profile gruntem wymaganym przez producenta farby, chyba że farba zawiera już środek gruntujący.", "Nakładaj bardzo cienkie warstwy i zachowaj między nimi co najmniej 12 godzin przerwy."] },
    ],
    extra: { title: "Jak wykonać zakończenie profilu", steps: [
      { title: "Dotnij element", images: ["montaz-zakonczenie-1"], text: ["Dotnij element pod kątem 45 stopni wzdłuż czerwonych linii."] },
      { title: "Sklej części", images: ["montaz-zakonczenie-2"], text: ["Usuń środkową część i sklej pozostałe."] },
      { title: "Gotowe", images: ["montaz-zakonczenie-3"], text: ["Zakończenie ma ten sam profil co reszta elementu."] },
    ] },
    pdf: PDF_PROFILES, shop: { label: "Sztukateria elewacyjna", href: "/produkty/sztukateria-zewnetrzna" }, products: ["gzyms-g12", "nadokiennik-n4"],
  },
  {
    slug: "deska-elewacyjna", title: "Montaż deski elewacyjnej", menu: "Deska elewacyjna", cover: "deska-przecieranie",
    lead: "Siedem etapów, od przygotowania podłoża po efekt starego drewna. Pracuj w co najmniej dwie osoby.",
    steps: [
      { title: "Narzędzia i podłoże", images: ["deska-narzedzia"], text: ["Przygotuj klej do imitacji deski, pacę, szpachelkę, pacę zębatą 4 mm, czyste wiadro, gąbkę, pędzel, silikonową farbę podkładową i lazurę do drewna.", "Podłoże powinno być suche, równe, odtłuszczone i czyste. Zalecamy montaż na ociepleniu ze styropianu, bezpośrednio na warstwie kleju z zatopioną siatką zbrojącą."] },
      { title: "Prace wstępne", images: ["deska-poziomica"], text: ["Montuj od dołu do góry. Na przygotowanej powierzchni narysuj linię prostą przy użyciu poziomicy, wyrównaj do niej listwę startową i przymocuj ją. Może być drewniana, aluminiowa lub z PCV.", "Listwa podpiera pierwszy rząd desek. Po zakończeniu montażu ją zdemontuj."] },
      { title: "Przygotowanie i nałożenie kleju", images: ["deska-klej-wiadro", "deska-klej-paca", "deska-klej-rowki"], text: ["Wymieszaj gotowy klej mieszadłem wolnoobrotowym. Jego gęstość zależy od temperatury pracy, więc w razie potrzeby dolej wody i wymieszaj ponownie. Nałóż klej pacą, jednorazowo na około 1 m².", "Nie zaczynaj, jeśli w ciągu 7 dni od nałożenia temperatura może spaść poniżej 5 °C."] },
      { title: "Montaż deski", images: ["deska-przykladanie", "deska-dociskanie"], text: ["Zębatą stroną pacy zrób rowki w kleju. Przyłóż panel, wyrównaj go i równomiernie dociśnij. W razie potrzeby popraw położenie.", "Kolejne rzędy układaj na mijankę i kontroluj poziom. Deskowanie będzie wyglądać naturalnie."] },
      { title: "Obróbka krawędzi", images: ["deska-krawedz", "deska-szpachla", "deska-laczenie", "deska-naroznik-pedzel", "deska-gorna-krawedz"], text: ["Po przyklejeniu panelu dokładnie zabezpiecz klejem jego górną krawędź przed wodą. Tak samo wykonaj łączenia pionowe, narożniki i skrajne boczne krawędzie. Klej działa tu jak szpachla.", "Usuń nadmiar kleju i wygładź powierzchnię mokrym pędzlem lub gąbką.", "Szczególnie starannie zabezpiecz najwyższą deskę. Woda, która dostanie się za deskowanie, może wypłukać klej i odkleić panele."] },
      { title: "Nałożenie koloru", images: ["deska-lazura"], text: ["Kolor nakładaj, gdy klej wstępnie wyschnie, po około 72 godzinach. Do tego czasu chroń panele przed deszczem i wilgocią.", "Pomaluj panele farbą podkładową EBX-2FL, a po wyschnięciu lazurą akrylową UV Protect w wybranym kolorze. Użyj pędzla z twardym włosiem. Jedna warstwa wystarczy, by zabezpieczyć powierzchnię i nadać jej kolor. Deskę można też malować akrylowymi farbami elewacyjnymi."] },
      { title: "Efekt starego drewna", images: ["deska-druga-warstwa", "deska-przecieranie", "deska-efekt"], text: ["Po wyschnięciu pierwszej warstwy nałóż drugą w tym samym kolorze. Od razu, na mokro, przetrzyj powierzchnię pacą z twardą gąbką. Usuwaj lazurę z pacy i zacieraj dalej. W zagłębieniach zostanie więcej lazury, co daje efekt postarzanego drewna."] },
    ],
    pdf: PDF_BOARD, shop: { label: "Deska elewacyjna", href: "/produkty/deska-elewacyjna" }, products: ["deska-elewacyjna-18", "deska-elewacyjna-13"],
  },
];
export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

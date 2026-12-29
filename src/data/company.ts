/** Company facts published by the client on styroplast.pl (contact page, CNC page, award plaque). */
export const COMPANY = {
  name: "Styroplast",
  street: "ul. Domaszowska 169a",
  postalCode: "25-420",
  city: "Kielce",
  email: "info@styroplast.net.pl",
  nip: "657-29-09-051",
  regon: "260657968",
  phones: [
    { person: "Tomasz Bednarski", label: "+48 502 169 585", href: "tel:+48502169585" },
    { person: "Arkadiusz Bednarski", label: "+48 509 089 650", href: "tel:+48509089650" },
  ],
  /** Published on styroplast.pl/kontakt/; both numbers pass the IBAN checksum. */
  accounts: [
    { title: "Konto w PLN", use: "Polska", bank: "mBank", label: "Numer konta (IBAN)", number: "35 1140 2017 0000 4902 1298 1672", swift: null },
    { title: "Konto w EUR", use: "Przelewy zagraniczne", bank: "mBank", label: "IBAN", number: "PL 24 1140 2017 0000 4312 0133 4952", swift: "BREXPLPWMBK" },
  ],
  map: "https://www.google.com/maps/search/?api=1&query=Styroplast+Domaszowska+169a+Kielce",
  /** Pages that stay on the existing site during the demo. */
  live: {
    terms: "https://styroplast.pl/regulamin-sklepu/",
    privacy: "https://styroplast.pl/polityka-prywatnosci/",
    cookies: "https://styroplast.pl/polityka-plikow-cookies-eu/",
    downloads: "https://styroplast.pl/pliki-do-pobrania/",
  },
} as const;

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
  map: "https://www.google.com/maps/search/?api=1&query=Styroplast+Domaszowska+169a+Kielce",
  /** Pages that stay on the existing site during the demo. */
  live: {
    terms: "https://styroplast.pl/regulamin-sklepu/",
    privacy: "https://styroplast.pl/polityka-prywatnosci/",
    cookies: "https://styroplast.pl/polityka-plikow-cookies-eu/",
    downloads: "https://styroplast.pl/pliki-do-pobrania/",
    assembly: "https://styroplast.pl/montaz/",
  },
} as const;

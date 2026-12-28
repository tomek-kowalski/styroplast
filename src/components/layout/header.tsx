import { Phone } from "lucide-react";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { MainNav } from "@/components/navigation/main-nav";
import { SearchBar, SearchButton } from "@/components/navigation/search";
import { CartLink } from "@/components/cart/cart-link";
import { COMPANY } from "@/data/company";
import { AccountLink } from "./account-link";
import { Logo } from "./logo";

/** Shop tools first (search, account, cart), navigation in a second row. On phones the search field scrolls away and its icon stays. */
export function Header() {
  const phone = COMPANY.phones[0];
  return (
    <>
      <header className="on-dark sticky top-0 z-40 bg-grafit text-white">
        <div className="wrap flex h-16 items-center gap-4 lg:gap-8">
          <Logo className="w-36 shrink-0 xl:w-44" />
          <div className="hidden min-w-0 grow lg:block lg:max-w-[40rem]"><SearchBar /></div>
          <div className="ml-auto flex items-center lg:gap-2">
            <a href={phone.href} className="t-data mr-3 hidden items-center gap-2 whitespace-nowrap font-semibold underline-offset-4 hover:underline xl:flex"><Phone size={17} aria-hidden="true" />{phone.label}</a>
            <div className="lg:hidden"><SearchButton /></div>
            <AccountLink />
            <CartLink />
            <MobileNav />
          </div>
        </div>
        <MainNav />
      </header>
      <div className="on-dark bg-grafit pb-3 lg:hidden"><div className="wrap"><SearchBar /></div></div>
    </>
  );
}

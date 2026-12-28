import { Phone } from "lucide-react";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { MainNav } from "@/components/navigation/main-nav";
import { SearchButton } from "@/components/navigation/search";
import { CartLink } from "@/components/cart/cart-link";
import { COMPANY } from "@/data/company";
import { AccountLink } from "./account-link";
import { Logo } from "./logo";

export function Header() {
  const phone = COMPANY.phones[0];
  return (
    <header className="on-dark sticky top-0 z-40 bg-grafit text-white">
      <div className="wrap flex h-16 items-center gap-4 lg:h-[4.75rem] lg:gap-5 xl:gap-8">
        <Logo className="w-36 shrink-0 xl:w-44" />
        <MainNav />
        <div className="ml-auto flex items-center lg:ml-0">
          <a href={phone.href} className="t-data mr-3 hidden items-center gap-2 whitespace-nowrap font-semibold underline-offset-4 hover:underline min-[1360px]:flex"><Phone size={17} aria-hidden="true" />{phone.label}</a>
          <SearchButton />
          <AccountLink />
          <CartLink />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

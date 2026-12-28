import { UserRound } from "lucide-react";
import Link from "next/link";

export const AccountLink = () => <Link href="/konto" aria-label="Moje konto" className="icon-btn icon-btn-label hidden sm:inline-grid lg:inline-flex"><UserRound size={21} aria-hidden="true" /><span className="hidden lg:inline">Konto</span></Link>;

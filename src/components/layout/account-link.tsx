import { UserRound } from "lucide-react";
import Link from "next/link";

export const AccountLink = () => <Link href="/konto" aria-label="Moje konto" className="icon-btn hidden sm:inline-grid"><UserRound size={21} aria-hidden="true" /></Link>;

import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/images/original/logo.png";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Styroplast – strona główna" className={className}>
      <Image src={logo} alt="" className="h-auto w-full" sizes="200px" loading="eager" />
    </Link>
  );
}

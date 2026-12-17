import Image from "next/image";
import Link from "next/link";
import { CartButton } from "./cart-button";

const NAV = [
  { href: "/tienda", label: "Tienda" },
  { href: "/tienda/sonidos", label: "Sonidos" },
  { href: "/tienda/alquiler", label: "Alquiler" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Parallel Sound – inicio">
          <Image src="/img/ps-YBgjBpNxkLcB1ngO.png" alt="Parallel Sound" width={120} height={68} className="h-10 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="transition hover:text-white">
              {n.label}
            </Link>
          ))}
        </nav>
        <CartButton />
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-white/5 px-4 py-2 text-sm text-white/70 md:hidden">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="shrink-0 hover:text-white">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

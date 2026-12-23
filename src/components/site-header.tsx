import Image from "next/image";
import Link from "next/link";
import { IS_DEMO } from "@/lib/site";
import { CartButton } from "./cart-button";

const NAV = [
  { href: "/tienda/equipos", label: "Comprar" },
  { href: "/tienda/alquiler", label: "Alquilar" },
  { href: "/servicios", label: "Instalar" },
  { href: "/tienda/sonidos", label: "Sonidos" },
];

export function SiteHeader() {
  return (
    <>
      {IS_DEMO && <p className="bg-signal px-4 py-1.5 text-center text-sm font-semibold">Versión de muestra. Productos, precios y existencias son ejemplos.</p>}
      <header className="on-ink sticky top-0 z-40 bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 px-4 sm:px-6">
          <Link href="/" className="py-2" aria-label="Parallel Sound, inicio">
            <Image src="/img/logo.webp" alt="" width={259} height={240} className="h-12 w-auto" priority />
          </Link>
          <nav aria-label="Principal" className="order-last -mx-4 flex w-[calc(100%+2rem)] justify-between border-t border-ink-2 px-4 md:order-none md:mx-0 md:w-auto md:justify-start md:gap-7 md:border-0 md:px-0">
            {NAV.map((n) => <Link key={n.href} href={n.href} className="flex min-h-11 items-center font-semibold hover:underline hover:underline-offset-8">{n.label}</Link>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <CartButton />
            <Link href="/contacto" className="btn btn-main !min-h-11 !px-4">Pedir asesoría</Link>
          </div>
        </div>
      </header>
    </>
  );
}

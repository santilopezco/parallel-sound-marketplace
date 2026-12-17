import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-semibold">Parallel Sound</p>
          <p className="mt-2 max-w-md text-sm text-white/60">
            &ldquo;No vendemos equipos. Creamos experiencias sonoras memorables.&rdquo; Venta, alquiler,
            sonidos digitales y servicios profesionales de audio en Colombia.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/80">Tienda</p>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li><Link href="/tienda/equipos" className="hover:text-white">Equipos e instrumentos</Link></li>
            <li><Link href="/tienda/sonidos" className="hover:text-white">Sonidos digitales</Link></li>
            <li><Link href="/tienda/alquiler" className="hover:text-white">Alquiler</Link></li>
            <li><Link href="/servicios" className="hover:text-white">Servicios</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/80">Empresa</p>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li><Link href="/contacto" className="hover:text-white">Contacto</Link></li>
            <li><span>Términos y condiciones (pendiente)</span></li>
            <li><span>Política de datos – Ley 1581 (pendiente)</span></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/5 py-6 text-center text-xs text-white/40">
        © Parallel Sound · paralellsound.com
      </p>
    </footer>
  );
}

import Link from "next/link";

const LINKS = [
  ["/tienda/equipos", "Equipos e instrumentos"], ["/tienda/alquiler", "Alquiler"], ["/tienda/sonidos", "Sonidos digitales"],
  ["/servicios", "Servicios profesionales"], ["/contacto", "Contacto"],
];

export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="wide max-w-2xl text-3xl sm:text-4xl">No vendemos equipos. Creamos experiencias sonoras memorables.</p>
          <Link href="/contacto" className="btn btn-main mt-8">Pedir asesoría</Link>
        </div>
        <ul>{LINKS.map(([href, label]) => <li key={href}><Link href={href} className="inline-flex min-h-10 items-center text-haze hover:text-white hover:underline">{label}</Link></li>)}</ul>
      </div>
      <p className="mx-auto max-w-7xl px-4 pb-8 text-sm text-haze sm:px-6">Parallel Sound. Tienda con atención al público en Bogotá, Colombia</p>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import { BUSINESS_LINES, LINE_ORDER, getFeaturedProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

const LINE_HREF = {
  equipos: "/tienda/equipos",
  sonidos: "/tienda/sonidos",
  alquiler: "/tienda/alquiler",
  servicios: "/servicios",
} as const;

export default async function Home() {
  const featured = await getFeaturedProducts();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <Image
          src="/img/homepage_8-AVLXDq03EjcqqPKr.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-[#07070a]" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-28 sm:px-6 md:py-40">
          <p className="rounded-full border border-white/20 px-4 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
            Somos representantes de las marcas
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            No vendemos equipos. <span className="text-gradient">Creamos experiencias sonoras memorables.</span>
          </h1>
          <p className="max-w-xl text-lg text-white/70">
            Equipos, instrumentos, sonidos de nuestra productora, alquiler para eventos y servicios
            profesionales. Todo en un solo lugar.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/tienda" className="rounded-full bg-gradient-to-r from-rose-500 to-blue-600 px-8 py-3 font-semibold">
              Conoce nuestros catálogos
            </Link>
            <Link href="/servicios" className="rounded-full border border-white/30 px-8 py-3 font-semibold hover:border-white">
              Solicitar asesoría
            </Link>
          </div>
        </div>
      </section>

      {/* LÍNEAS DE NEGOCIO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold">Nuestros servicios</h2>
          <p className="mt-3 text-white/70">
            En Parallel Sound entendemos que el sonido no es solo técnica, es experiencia. Nos apasiona
            crear entornos donde la calidad sonora eleva cada mensaje, cada evento y cada momento. Por
            eso, ofrecemos soluciones integrales que combinan tecnología, diseño y acompañamiento experto.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LINE_ORDER.map((line, i) => (
            <Link
              key={line}
              href={LINE_HREF[line]}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/30"
            >
              <span className="font-mono text-sm text-white/40">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold group-hover:text-rose-300">{BUSINESS_LINES[line].label}</h3>
              <p className="mt-2 text-sm text-white/60">{BUSINESS_LINES[line].description}</p>
              <span className="mt-4 inline-block text-sm font-medium text-white/80">{BUSINESS_LINES[line].cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">Destacados</h2>
          <Link href="/tienda" className="text-sm text-white/70 hover:text-white">Ver todo →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* MARCA: SENNHEISER */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <Link href="/tienda/equipos" className="relative block aspect-[2000/700] overflow-hidden rounded-3xl border border-white/10">
          <Image src="/img/sennheiser_2048x-A85M3EMZQnsv0gng.webp" alt="Sennheiser – State of the art technology" fill sizes="(min-width: 1280px) 1280px, 100vw" className="object-cover" />
        </Link>
      </section>

      {/* ALLEN & HEATH */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-950/60 to-black p-8 md:grid-cols-2 md:p-14">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/50">Allen &amp; Heath</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Conoce nuestras nuevas consolas</h2>
            <p className="mt-4 text-white/70">
              Escríbenos para orientarte en la solución más eficiente según tus necesidades.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/producto/allen-heath-sq-5" className="rounded-full bg-white px-6 py-3 font-semibold text-black">Ver SQ-5</Link>
              <Link href="/producto/allen-heath-cq-18t" className="rounded-full border border-white/30 px-6 py-3 font-semibold">Ver CQ-18T</Link>
            </div>
          </div>
          <div className="aspect-video overflow-hidden rounded-2xl border border-white/10">
            <iframe
              className="h-full w-full"
              src="https://www.youtube-nocookie.com/embed/KZjoDcjquA0"
              title="Allen & Heath"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CTA CONTACTO */}
      <section className="mx-auto mt-24 max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold">¿Tienes un proyecto en mente?</h2>
        <p className="mt-3 text-white/70">
          Déjanos saber sobre tus proyectos y necesidades, para saber cómo poder servirte de la mejor manera.
        </p>
        <Link href="/contacto" className="mt-6 inline-block rounded-full bg-gradient-to-r from-rose-500 to-blue-600 px-8 py-3 font-semibold">
          Contáctanos
        </Link>
      </section>
    </>
  );
}

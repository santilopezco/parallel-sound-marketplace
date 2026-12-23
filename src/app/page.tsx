import Image from "next/image";
import Link from "next/link";
import { Advisor } from "@/components/advisor";
import { GearArt } from "@/components/gear-art";
import { ProductCard } from "@/components/product-card";
import { AddToCart } from "@/components/purchase-actions";
import { SoundPlayer } from "@/components/sound-player";
import { getProducts } from "@/lib/catalog";
import { formatCOP } from "@/lib/format";

const DOORS = [
  { href: "/tienda/equipos", color: "bg-equipos", title: "Comprar", text: "Consolas, micrófonos e instrumentos" },
  { href: "/tienda/alquiler", color: "bg-alquiler", title: "Alquilar", text: "Sonido por día para tu evento" },
  { href: "/servicios", color: "bg-servicios", title: "Instalar", text: "Diseño, montaje y capacitación" },
  { href: "/tienda/sonidos", color: "bg-sonidos", title: "Sonidos", text: "Pads, kits y beats para descargar" },
];

const FAQ = [
  ["No sé qué equipo necesito. ¿Por dónde empiezo?", "Por el espacio, no por la marca. Usa el asesor de esta página o cuéntanos el tamaño del lugar, cuántas personas van y qué no te gusta de cómo suena hoy."],
  ["¿Cómo funciona el alquiler?", "Eliges el equipo y las fechas, y ves el total. Antes de cobrarte confirmamos que esté libre y cotizamos el transporte a tu ciudad."],
  ["¿Puedo pedir una cotización formal?", "Sí. Es lo usual en iglesias, colegios y empresas que deben aprobar la compra en comité. Pídela desde cualquier producto o desde la página de contacto."],
  ["¿Cómo recibo los sonidos digitales?", "Los escuchas antes de comprar y los descargas después del pago. Cada ficha indica el formato y la licencia."],
];

export default async function Home() {
  const all = await getProducts();
  const gear = all.filter((p) => p.line === "equipos").slice(0, 4);
  const sounds = all.filter((p) => p.line === "sonidos");
  const packs = all.filter((p) => p.capacity).sort((a, b) => a.capacity! - b.capacity!);

  return (
    <>
      <section className="on-ink relative isolate overflow-hidden bg-ink text-white">
        <Image src="/img/consola.webp" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-right opacity-60" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#1c1633_12%,rgb(28_22_51/.55)_60%,rgb(28_22_51/.2))]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_minmax(0,33rem)] lg:items-center lg:py-14">
          <div>
            <h1 className="text-[2.6rem] sm:text-6xl">Que se escuche bien hasta la última fila.</h1>
            <p className="mt-5 max-w-lg text-lg text-haze">Vendemos, alquilamos e instalamos sonido profesional en Colombia. Dinos cómo es tu espacio y te mostramos por dónde empezar.</p>
          </div>
          <Advisor />
        </div>
      </section>

      <nav aria-label="Líneas de negocio" className="grid grid-cols-2 lg:grid-cols-4">
        {DOORS.map((d) => (
          <Link key={d.href} href={d.href} className={`group ${d.color} p-5 sm:p-7`}>
            <span className="wide block text-2xl group-hover:underline group-hover:underline-offset-4">{d.title}</span>
            <span className="mt-1 block">{d.text}</span>
          </Link>
        ))}
      </nav>

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Alquila según tu público</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">Paquetes completos, para que no tengas que armar una lista de equipos.</p>
        <div className="mt-8 divide-y divide-line overflow-hidden rounded-lg bg-white">
          {packs.map((p) => (
            <Link key={p.id} href={`/producto/${p.slug}`} className="group grid grid-cols-[5.5rem_1fr] items-center gap-x-5 gap-y-3 p-4 sm:grid-cols-[7rem_9rem_1fr_auto] sm:p-5">
              <GearArt product={p} className="row-span-2 aspect-square rounded-md sm:row-span-1" />
              <p><span className="wide block text-4xl tabular-nums">{p.capacity}</span>personas</p>
              <div className="col-start-2 sm:col-start-auto">
                <h3 className="text-lg group-hover:underline group-hover:underline-offset-4">{p.name}</h3>
                <p className="text-muted">{p.specs?.Incluye}</p>
              </div>
              <p className="col-start-2 text-lg font-bold tabular-nums sm:col-start-auto sm:text-right">{formatCOP(p.price)}<span className="font-normal text-muted"> por día</span></p>
            </Link>
          ))}
        </div>
        <p className="mt-4">¿Más de 800 personas o al aire libre? <Link href="/contacto?necesito=alquilar&espacio=evento" className="link font-semibold">Cotiza un montaje a la medida</Link></p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">Equipos para comprar</h2>
          <Link href="/tienda/equipos" className="link font-semibold">Ver todos los equipos</Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{gear.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="bg-servicios">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl sm:text-5xl">Un solo equipo responde por todo el sistema</h2>
            <p className="mt-5 max-w-lg text-lg">Cuando uno diseña, otro vende y otro instala, nadie responde si suena mal. Nosotros te acompañamos desde el diagnóstico hasta que tu gente sepa operarlo.</p>
            <Link href="/contacto?necesito=instalar" className="btn mt-7 bg-ink text-white hover:bg-ink-2">Pedir diagnóstico</Link>
          </div>
          <ol className="divide-y divide-ink/25 self-center text-lg">
            {[["Diagnóstico", "Medimos el lugar y escuchamos qué necesitas."], ["Diseño", "Elegimos equipos y acústica para tu espacio y presupuesto."], ["Instalación", "Montamos, conectamos y ajustamos el sistema."], ["Capacitación", "Enseñamos a tus técnicos o voluntarios a usarlo."]].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[2.5rem_1fr] py-4"><span className="wide text-xl">{i + 1}</span><p><strong>{t}.</strong> {d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Ven a nuestra tienda en Bogotá</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">Trae las medidas o unas fotos de tu espacio y habla con un asesor antes de decidir.</p>
          </div>
          <Link href="/contacto?necesito=visitar" className="btn btn-main">Agendar una visita</Link>
        </div>
      </section>

      <section className="on-ink bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl">Escucha antes de comprar</h2>
            <Link href="/tienda/sonidos" className="link font-semibold">Ver todos los sonidos</Link>
          </div>
          <ul className="mt-8 divide-y divide-white/20">
            {sounds.map((p) => (
              <li key={p.id} className="grid items-center gap-x-6 gap-y-3 py-5 md:grid-cols-[1.1fr_1.4fr_auto_auto]">
                <div><h3><Link href={`/producto/${p.slug}`} className="hover:underline">{p.name}</Link></h3><p className="text-[0.95rem] text-haze">{p.category}</p></div>
                {p.previewUrl && <SoundPlayer src={p.previewUrl} title={p.name} />}
                <p className="text-lg font-bold tabular-nums md:w-28 md:text-right">{formatCOP(p.price)}</p>
                <AddToCart productId={p.id} digital compact />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-3xl sm:text-4xl">Preguntas antes de decidir</h2>
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex list-none justify-between gap-4 text-lg font-semibold">{q}<span aria-hidden className="text-2xl leading-none group-open:rotate-45">+</span></summary>
              <p className="mt-2 max-w-prose text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

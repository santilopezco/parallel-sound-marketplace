import type { Metadata } from "next";
import Image from "next/image";
import { BUSINESS_LINES, getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
import { LeadForm } from "@/components/lead-form";

export const metadata: Metadata = {
  title: "Servicios profesionales",
  description: BUSINESS_LINES.servicios.description,
};

const STEPS = [
  { t: "Diagnóstico", d: "Visitamos y medimos tu espacio para entender tus necesidades reales." },
  { t: "Diseño", d: "Proponemos la solución técnica y acústica más eficiente para tu presupuesto." },
  { t: "Implementación", d: "Instalamos, integramos y calibramos cada componente del sistema." },
  { t: "Capacitación", d: "Formamos a tu equipo para que saque el máximo provecho de la tecnología." },
];

export default async function ServiciosPage() {
  const services = await getProducts("servicios");

  return (
    <>
      <section className="relative overflow-hidden">
        <Image src="/img/homepage_8-AVLXDq03EjcqqPKr.png" alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-[#07070a]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <h1 className="max-w-3xl text-4xl font-bold sm:text-5xl">Servicios profesionales</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">{BUSINESS_LINES.servicios.description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.t} className="rounded-2xl border border-white/10 p-6">
              <span className="font-mono text-sm text-rose-300">Paso {i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm text-white/60">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div id="cotizar" className="mt-20 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
          <h2 className="text-2xl font-bold">Escríbenos para orientarte</h2>
          <p className="mb-6 mt-2 text-white/60">
            Te orientamos en la solución más eficiente según tus necesidades.
          </p>
          <LeadForm type="cotizacion" />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { BriefForm } from "@/components/brief-form";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Diseño e instalación de sonido", description: "Diagnóstico, diseño acústico, instalación y capacitación para iglesias, auditorios, colegios y estudios." };

export default async function ServiciosPage() {
  const services = await getProducts("servicios");
  return (
    <>
      <section className="bg-servicios">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h1 className="max-w-4xl text-4xl sm:text-6xl">Si la gente no entiende lo que dices, el problema puede ser el salón</h1>
          <p className="mt-5 max-w-2xl text-lg">Antes de recomendar equipos miramos el espacio. Diseñamos, instalamos y dejamos a tu equipo capacitado.</p>
          <a href="#cotizar" className="btn mt-7 bg-ink text-white hover:bg-ink-2">Pedir diagnóstico</a>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl">Qué podemos hacer por ti</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
      <section id="cotizar" className="mx-auto grid max-w-7xl scroll-mt-28 gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div><h2 className="text-3xl">Pide tu diagnóstico</h2><p className="mt-3 text-lg text-muted">Si tienes las medidas del lugar, inclúyelas.</p></div>
        <div className="rounded-xl bg-white p-5 sm:p-8"><Suspense fallback={<div className="h-[34rem]" />}><BriefForm need="instalar" /></Suspense></div>
      </section>
    </>
  );
}

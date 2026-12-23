import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BriefForm } from "@/components/brief-form";
import { GearArt } from "@/components/gear-art";
import { ProductCard, priceLabel } from "@/components/product-card";
import { AddToCart, RentalBooking } from "@/components/purchase-actions";
import { SoundPlayer } from "@/components/sound-player";
import { BUSINESS_LINES, getProductBySlug, getProducts } from "@/lib/catalog";
import { formatCOP } from "@/lib/format";

export const dynamicParams = false;
export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function ProductPage({ params }: Props) {
  const p = await getProductBySlug((await params).slug);
  if (!p) notFound();

  const all = await getProducts();
  const paired = (p.complements ?? []).flatMap((s) => all.filter((x) => x.slug === s));
  const related = (paired.length ? paired : all.filter((x) => x.line === p.line && x.id !== p.id)).slice(0, 4);
  const rental = p.rentalSlug ? all.find((x) => x.slug === p.rentalSlug) : undefined;
  const need = p.slug === "produccion-musical" ? "grabar" : p.slug === "capacitacion-tecnica" ? "capacitar" : "instalar";
  const ask = `/contacto?${new URLSearchParams({ producto: p.name, necesito: p.line === "alquiler" ? "alquilar" : "comprar" })}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link href={p.line === "servicios" ? "/servicios" : `/tienda/${p.line}`} className="link font-semibold">{BUSINESS_LINES[p.line].label}</Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <GearArt product={p} className="aspect-[4/3] self-start rounded-xl lg:sticky lg:top-24 lg:aspect-square" />
        <div>
          <h1 className="text-3xl sm:text-4xl">{p.name}</h1>
          <p className="mt-3 text-lg text-muted">{p.summary}</p>

          <div className="mt-6 space-y-4 rounded-xl bg-white p-5 sm:p-6">
            {p.line !== "servicios" && <p className="wide text-3xl tabular-nums">{priceLabel(p)}</p>}
            {p.previewUrl && <SoundPlayer src={p.previewUrl} title={p.name} />}
            {p.line === "equipos" && <>
              <AddToCart productId={p.id} stock={p.stock} />
              <Link href={ask} className="btn btn-line w-full">Pedir cotización o asesoría</Link>
              {rental && <p className="border-t border-line pt-4">¿Quieres conocerlo antes de comprar? <Link href={`/producto/${rental.slug}`} className="link font-semibold">Alquílalo por {formatCOP(rental.price)} al día</Link></p>}
            </>}
            {p.line === "sonidos" && <><AddToCart productId={p.id} digital /><p className="text-sm text-muted">Lo descargas después del pago. Licencia: {p.specs?.Licencia.toLowerCase()}.</p></>}
            {p.line === "alquiler" && <><RentalBooking productId={p.id} pricePerDay={p.price} /><Link href={ask} className="link inline-block font-semibold">¿No sabes si te alcanza? Pregúntanos</Link></>}
            {p.line === "servicios" && <><h2 className="text-2xl">Pide tu cotización</h2><Suspense fallback={<div className="h-[34rem]" />}><BriefForm subject={p.name} need={need} /></Suspense></>}
          </div>

          <p className="mt-6 max-w-prose">{p.description}</p>
          {p.specs && (
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {Object.entries(p.specs).map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-3"><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
            </dl>
          )}
        </div>
      </div>

      <section className="pt-20 pb-12">
        <h2 className="text-3xl">{paired.length ? "Va bien con" : "También te puede servir"}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((x) => <ProductCard key={x.id} product={x} />)}</div>
      </section>
    </div>
  );
}

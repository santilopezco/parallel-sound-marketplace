import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BUSINESS_LINES, getProductBySlug, getProducts } from "@/lib/catalog";
import { ProductImage } from "@/components/product-image";
import { ProductCard, priceLabel } from "@/components/product-card";
import { AddToCart, RentalBooking } from "@/components/purchase-actions";
import { AudioPreview } from "@/components/audio-preview";
import { LeadForm } from "@/components/lead-form";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    openGraph: product.image ? { images: [product.image] } : undefined,
  };
}

export default function ProductPage({ params }: PageProps<"/producto/[slug]">) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Suspense fallback={<div className="h-[32rem] animate-pulse rounded-2xl bg-white/5" />}>
        <ProductDetail params={params} />
      </Suspense>
    </div>
  );
}

async function ProductDetail({ params }: Pick<PageProps<"/producto/[slug]">, "params">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const line = BUSINESS_LINES[product.line];
  const related = (await getProducts(product.line)).filter((p) => p.id !== product.id).slice(0, 4);
  const lineHref = product.line === "servicios" ? "/servicios" : `/tienda/${product.line}`;

  return (
    <>
      <nav className="mb-8 text-sm text-white/50">
        <Link href="/tienda" className="hover:text-white">Tienda</Link> /{" "}
        <Link href={lineHref} className="hover:text-white">{line.short}</Link> /{" "}
        <span className="text-white/80">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10">
          <ProductImage
            src={product.image}
            alt={product.name}
            line={product.line}
            label={product.brand ?? product.category}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm uppercase tracking-wider text-white/50">
              {product.brand ? `${product.brand} · ` : ""}{product.category}
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-3xl font-bold">{priceLabel(product)}</p>
            {product.line === "equipos" && product.stock !== undefined && (
              <p className={`mt-1 text-sm ${product.stock > 0 ? "text-emerald-400" : "text-rose-400"}`}>
                {product.stock > 0 ? `${product.stock} disponibles` : "Agotado"}
              </p>
            )}
          </div>

          <p className="text-white/70">{product.description}</p>

          {product.previewUrl && <AudioPreview src={product.previewUrl} title={product.name} />}

          {product.line === "equipos" && <AddToCart productId={product.id} stock={product.stock} />}
          {product.line === "sonidos" && <AddToCart productId={product.id} digital />}
          {product.line === "alquiler" && <RentalBooking productId={product.id} pricePerDay={product.price} />}

          {product.specs && (
            <dl className="divide-y divide-white/10 rounded-2xl border border-white/10">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-5 py-3 text-sm">
                  <dt className="text-white/50">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {product.line === "servicios" && (
        <section className="mt-16 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
          <h2 className="text-2xl font-bold">Solicita tu cotización</h2>
          <p className="mb-6 mt-2 text-white/60">Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas hábiles.</p>
          <LeadForm type="cotizacion" subject={product.name} />
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold">También te puede interesar</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

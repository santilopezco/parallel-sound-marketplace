import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CatalogBrowser } from "@/components/catalog-browser";
import { BUSINESS_LINES, getProducts } from "@/lib/catalog";
import type { BusinessLine } from "@/lib/types";

// Servicios tiene su propia página (/servicios).
const SHOP_LINES = ["equipos", "sonidos", "alquiler"] as const satisfies BusinessLine[];

function isShopLine(v: string): v is (typeof SHOP_LINES)[number] {
  return (SHOP_LINES as readonly string[]).includes(v);
}

export function generateStaticParams() {
  return SHOP_LINES.map((linea) => ({ linea }));
}

export async function generateMetadata({ params }: PageProps<"/tienda/[linea]">): Promise<Metadata> {
  const { linea } = await params;
  if (!isShopLine(linea)) return {};
  return { title: BUSINESS_LINES[linea].label, description: BUSINESS_LINES[linea].description };
}

export default function LineaPage({ params }: PageProps<"/tienda/[linea]">) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white/5" />}>
        <LineaContent params={params} />
      </Suspense>
    </div>
  );
}

async function LineaContent({ params }: Pick<PageProps<"/tienda/[linea]">, "params">) {
  const { linea } = await params;
  if (!isShopLine(linea)) notFound();
  const info = BUSINESS_LINES[linea];
  const products = await getProducts(linea);

  return (
    <>
      <h1 className="text-4xl font-bold">{info.label}</h1>
      <p className="mt-2 max-w-2xl text-white/60">{info.description}</p>
      <div className="mt-10">
        <CatalogBrowser products={products} />
      </div>
    </>
  );
}

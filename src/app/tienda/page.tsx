import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog-browser";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Todo el catálogo", description: "Equipos, alquiler, sonidos digitales y servicios de audio profesional." };

export default async function TiendaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-4xl sm:text-5xl">Todo el catálogo</h1>
      <CatalogBrowser products={await getProducts()} />
    </div>
  );
}

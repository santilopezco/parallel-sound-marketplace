import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog-browser";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Tienda",
  description: "Equipos, instrumentos, sonidos digitales, alquiler y servicios de audio profesional.",
};

export default async function TiendaPage() {
  const products = await getProducts();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold">Tienda</h1>
      <p className="mt-2 text-white/60">Todo lo que necesitas para crear experiencias sonoras memorables.</p>
      <div className="mt-10">
        <CatalogBrowser products={products} />
      </div>
    </div>
  );
}

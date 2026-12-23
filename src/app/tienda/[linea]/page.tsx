import type { Metadata } from "next";
import Link from "next/link";
import { CatalogBrowser } from "@/components/catalog-browser";
import { LINE_BG } from "@/components/gear-art";
import { BUSINESS_LINES, getProducts } from "@/lib/catalog";
import type { BusinessLine } from "@/lib/types";

// Servicios tiene su propia página (/servicios).
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ linea: "equipos" }, { linea: "sonidos" }, { linea: "alquiler" }];
}

type Props = { params: Promise<{ linea: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const info = BUSINESS_LINES[(await params).linea as BusinessLine];
  return { title: info.label, description: info.description };
}

export default async function LineaPage({ params }: Props) {
  const linea = (await params).linea as BusinessLine;
  const info = BUSINESS_LINES[linea];
  return (
    <>
      <div className={LINE_BG[linea]}>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <h1 className="text-4xl sm:text-5xl">{info.label}</h1>
          <p className="mt-3 max-w-2xl text-lg">{info.description}</p>
          {linea !== "sonidos" && <Link href={`/contacto?necesito=${linea === "alquiler" ? "alquilar" : "comprar"}`} className="link mt-3 inline-block font-semibold">No sé cuál elegir, quiero asesoría</Link>}
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><CatalogBrowser products={await getProducts(linea)} /></div>
    </>
  );
}

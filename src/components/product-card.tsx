import Link from "next/link";
import type { Product } from "@/lib/types";
import { BUSINESS_LINES } from "@/lib/catalog";
import { formatCOP } from "@/lib/format";
import { ProductImage } from "./product-image";

export function priceLabel(p: Product): string {
  if (p.line === "servicios") return p.price > 0 ? `Desde ${formatCOP(p.price)}` : "Cotizar";
  if (p.line === "alquiler") return `${formatCOP(p.price)} / día`;
  return formatCOP(p.price);
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/producto/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-0.5 hover:border-white/30"
    >
      <div className="relative aspect-square overflow-hidden">
        <ProductImage src={product.image} alt={product.name} line={product.line} label={product.brand ?? product.category} />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium backdrop-blur">
          {BUSINESS_LINES[product.line].short}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs uppercase tracking-wider text-white/50">{product.category}</p>
        <h3 className="font-semibold leading-snug group-hover:text-rose-300">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-white/60">{product.summary}</p>
        <p className="mt-auto pt-2 text-lg font-bold">{priceLabel(product)}</p>
      </div>
    </Link>
  );
}

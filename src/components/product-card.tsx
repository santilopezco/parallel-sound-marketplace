import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatCOP } from "@/lib/format";
import { GearArt } from "./gear-art";

export function priceLabel(p: Product): string {
  if (p.line === "servicios") return p.price > 0 ? `Desde ${formatCOP(p.price)}` : "Se cotiza";
  if (p.line === "alquiler") return `${formatCOP(p.price)} por día`;
  return formatCOP(p.price);
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/producto/${product.slug}`} className="group flex flex-col overflow-hidden rounded-lg bg-white">
      <GearArt product={product} className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="group-hover:underline group-hover:underline-offset-4">{product.name}</h3>
        <p className="line-clamp-2 text-[0.95rem] text-muted">{product.summary}</p>
        <p className="mt-auto pt-2 text-lg font-bold tabular-nums">{priceLabel(product)}</p>
      </div>
    </Link>
  );
}

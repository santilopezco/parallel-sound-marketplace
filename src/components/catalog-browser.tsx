"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

const plain = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Catálogo con búsqueda (sin importar tildes) y filtro por categoría. */
export function CatalogBrowser({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todo");
  const [sort, setSort] = useState("relevancia");
  const categories = useMemo(() => ["Todo", ...new Set(products.map((p) => p.category))], [products]);

  const visible = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    const list = products.filter((p) => {
      const text = plain([p.name, p.brand, p.category, p.summary, ...(p.tags ?? [])].join(" "));
      return (category === "Todo" || p.category === category) && words.every((w) => text.includes(w));
    });
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    if (sort === "desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, query, category, sort]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar en el catálogo" placeholder="Busca por equipo, marca o uso" className="field" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar" className="field">
          <option value="relevancia">Recomendados</option>
          <option value="asc">Menor precio</option>
          <option value="desc">Mayor precio</option>
        </select>
      </div>
      {categories.length > 2 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categoría">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category} className={`min-h-11 rounded-md px-4 text-[0.95rem] font-semibold ${c === category ? "bg-ink text-white" : "bg-white hover:bg-line"}`}>{c}</button>
          ))}
        </div>
      )}
      {visible.length === 0 ? (
        <div className="rounded-lg bg-white p-8">
          <p className="text-lg font-semibold">No está en el catálogo, pero podemos ayudarte a buscarlo.</p>
          <Link href="/contacto?necesito=comprar" className="btn btn-main mt-4">Pedirlo a un asesor</Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  );
}

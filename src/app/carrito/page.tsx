"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { getProductByIdSync } from "@/lib/catalog";
import { formatCOP, rentalDays } from "@/lib/format";

export default function CarritoPage() {
  const { items, ready, updateQuantity, removeItem } = useCart();
  const [email, setEmail] = useState("");
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!ready) return <div className="mx-auto h-96 max-w-5xl animate-pulse px-4 py-16" />;

  const lines = items.map((item, index) => {
    const product = getProductByIdSync(item.productId);
    const days = item.kind === "rental" ? rentalDays(item.startDate, item.endDate) : 1;
    const subtotal = product ? product.price * item.quantity * days : 0;
    return { item, index, product, days, subtotal };
  });
  const total = lines.reduce((s, l) => s + l.subtotal, 0);
  const hasRental = items.some((i) => i.kind === "rental");

  async function checkout() {
    setCheckingOut(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Error en el checkout");
      window.location.href = data.checkoutUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error en el checkout");
      setCheckingOut(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">Tu carrito está vacío</h1>
        <p className="mt-3 text-white/60">Explora equipos, sonidos y alquileres.</p>
        <Link href="/tienda" className="mt-8 inline-block rounded-full bg-gradient-to-r from-rose-500 to-blue-600 px-8 py-3 font-semibold">
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px]">
      <div>
        <h1 className="text-3xl font-bold">Carrito</h1>
        <ul className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10">
          {lines.map(({ item, index, product, days, subtotal }) => (
            <li key={index} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <div className="flex-1">
                <Link href={product ? `/producto/${product.slug}` : "#"} className="font-semibold hover:text-rose-300">
                  {product?.name ?? "Producto no disponible"}
                </Link>
                <p className="text-sm text-white/50">
                  {item.kind === "rental"
                    ? `Alquiler: ${item.startDate} → ${item.endDate} (${days} ${days === 1 ? "día" : "días"})`
                    : product?.line === "sonidos"
                      ? "Descarga digital"
                      : product?.category}
                </p>
              </div>
              {product?.line !== "sonidos" && (
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateQuantity(index, Number(e.target.value) || 1)}
                  className="w-20 rounded-lg border border-white/15 bg-black px-3 py-2"
                  aria-label="Cantidad"
                />
              )}
              <p className="w-36 text-right font-semibold">{formatCOP(subtotal)}</p>
              <button onClick={() => removeItem(index)} className="text-sm text-white/40 hover:text-rose-400" aria-label="Eliminar">
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>

      <aside className="h-fit space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:mt-16">
        <div className="flex justify-between text-lg">
          <span>Total</span>
          <strong>{formatCOP(total)}</strong>
        </div>
        <p className="text-xs text-white/40">
          IVA incluido. {hasRental ? "Los alquileres quedan sujetos a confirmación de disponibilidad. " : ""}
          El envío de equipos se calcula al confirmar el pedido.
        </p>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Tu correo (para el recibo y las descargas)"
          className="w-full rounded-lg border border-white/15 bg-black px-4 py-3"
        />
        <button
          onClick={checkout}
          disabled={checkingOut || !/^\S+@\S+\.\S+$/.test(email)}
          className="w-full rounded-full bg-gradient-to-r from-rose-500 to-blue-600 py-3 font-semibold disabled:opacity-40"
        >
          {checkingOut ? "Redirigiendo…" : "Pagar con Wompi"}
        </button>
        <p className="text-center text-xs text-white/40">PSE · Tarjetas · Nequi · Bancolombia</p>
        {error && <p className="text-sm text-rose-400">{error}</p>}
      </aside>
    </div>
  );
}

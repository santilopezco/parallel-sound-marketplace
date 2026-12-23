"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { GearArt } from "@/components/gear-art";
import { SendBrief } from "@/components/send-brief";
import { getProductByIdSync } from "@/lib/catalog";
import { formatCOP, rentalDays } from "@/lib/format";
import { PAYMENTS_ON } from "@/lib/site";

export default function CarritoPage() {
  const { items, ready, updateQuantity, removeItem } = useCart();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!ready) return <div className="h-[60vh]" />;

  const lines = items.flatMap((item, index) => {
    const product = getProductByIdSync(item.productId);
    if (!product) return [];
    const days = item.kind === "rental" ? rentalDays(item.startDate, item.endDate) : 1;
    const detail = item.kind === "rental" ? `Alquiler del ${item.startDate} al ${item.endDate} (${days} ${days === 1 ? "día" : "días"})` : product.line === "sonidos" ? "Descarga digital" : product.category;
    return [{ item, index, product, detail, subtotal: product.price * item.quantity * days }];
  });
  const total = lines.reduce((s, l) => s + l.subtotal, 0);
  const hasRental = lines.some((l) => l.item.kind === "rental");
  const hasGear = lines.some((l) => l.product.line === "equipos");

  if (!lines.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24">
        <h1 className="text-4xl">Tu carrito está vacío</h1>
        <p className="mt-3 text-lg text-muted">¿No sabes por dónde empezar? El asesor te recomienda un sistema según tu espacio.</p>
        <div className="mt-7 flex flex-wrap gap-3"><Link href="/" className="btn btn-main">Usar el asesor</Link><Link href="/tienda" className="btn btn-line">Ver el catálogo</Link></div>
      </div>
    );
  }

  const brief = ["Hola, quiero hacer este pedido:", ...lines.map((l) => `- ${l.item.quantity} x ${l.product.name}, ${l.detail}: ${formatCOP(l.subtotal)}`), `Total: ${formatCOP(total)}`].join("\n");

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, email }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "No se pudo abrir el pago. Intenta de nuevo.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_22rem]">
      <div>
        <h1 className="text-4xl">Carrito</h1>
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-xl bg-white">
          {lines.map(({ item, index, product, detail, subtotal }) => (
            <li key={index} className="grid grid-cols-[4.5rem_1fr] gap-4 p-4 sm:grid-cols-[5.5rem_1fr_auto]">
              <GearArt product={product} className="aspect-square self-start rounded-md" />
              <div>
                <Link href={`/producto/${product.slug}`} className="font-semibold hover:underline">{product.name}</Link>
                <p className="text-[0.95rem] text-muted">{detail}</p>
                <div className="mt-2 flex items-center gap-4">
                  {product.line === "equipos" && <input type="number" min={1} max={product.stock} value={item.quantity} aria-label={`Cantidad de ${product.name}`} onChange={(e) => updateQuantity(index, Math.min(product.stock ?? 99, Math.floor(Number(e.target.value)) || 1))} className="field !min-h-10 !w-20" />}
                  <button onClick={() => removeItem(index)} aria-label={`Quitar ${product.name}`} className="link min-h-10 text-[0.95rem]">Quitar</button>
                </div>
              </div>
              <p className="col-start-2 text-lg font-bold tabular-nums sm:col-start-auto">{formatCOP(subtotal)}</p>
            </li>
          ))}
        </ul>
      </div>
      <aside className="space-y-4 self-start rounded-xl bg-white p-6 lg:sticky lg:top-24 lg:mt-16">
        <p className="flex items-baseline justify-between">Total <strong className="wide text-2xl tabular-nums">{formatCOP(total)}</strong></p>
        {hasGear && <p className="text-sm text-muted">El envío se cotiza según tu ciudad.</p>}
        {hasRental && <p className="text-sm text-muted">Confirmamos las fechas del alquiler antes de cobrarte.</p>}
        {PAYMENTS_ON && !hasRental ? (
          <form onSubmit={pay} className="space-y-3">
            <label className="grid gap-1.5 font-semibold">Correo para el recibo<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field font-normal" /></label>
            <button disabled={busy} className="btn btn-main w-full">{busy ? "Abriendo el pago…" : "Pagar"}</button>
            {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
          </form>
        ) : <SendBrief text={brief} label="Enviar pedido" />}
      </aside>
    </div>
  );
}

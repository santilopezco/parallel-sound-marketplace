"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./cart-provider";
import { formatCOP, rentalDays } from "@/lib/format";

const btn =
  "inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-blue-600 px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40";

function Added() {
  return (
    <p className="text-sm text-emerald-400">
      ✓ Agregado. <Link href="/carrito" className="underline">Ver carrito</Link>
    </p>
  );
}

/** Compra de equipos o sonidos digitales. */
export function AddToCart({ productId, digital, stock }: { productId: string; digital?: boolean; stock?: number }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const soldOut = !digital && stock !== undefined && stock < 1;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {!digital && (
          <label className="flex items-center gap-2 text-sm text-white/70">
            Cantidad
            <input
              type="number"
              min={1}
              max={stock}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="w-20 rounded-lg border border-white/15 bg-black px-3 py-2 text-white"
            />
          </label>
        )}
        <button
          className={btn}
          disabled={soldOut}
          onClick={() => {
            addItem({ kind: "sale", productId, quantity: digital ? 1 : qty });
            setAdded(true);
          }}
        >
          {soldOut ? "Agotado" : digital ? "Comprar y descargar" : "Agregar al carrito"}
        </button>
      </div>
      {added && <Added />}
    </div>
  );
}

/** Reserva de alquiler por fechas. */
export function RentalBooking({ productId, pricePerDay }: { productId: string; pricePerDay: number }) {
  const { addItem } = useCart();
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const days = start && end ? rentalDays(start, end) : 0;
  const input = "rounded-lg border border-white/15 bg-black px-3 py-2 text-white [color-scheme:dark]";

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm text-white/70">
          Desde
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={input} />
        </label>
        <label className="flex flex-col gap-1 text-sm text-white/70">
          Hasta
          <input type="date" value={end} min={start} onChange={(e) => setEnd(e.target.value)} className={input} />
        </label>
        <label className="flex flex-col gap-1 text-sm text-white/70">
          Unidades
          <input type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} className={input} />
        </label>
      </div>
      {days > 0 && (
        <p className="text-sm text-white/70">
          {days} {days === 1 ? "día" : "días"} × {qty} → <strong className="text-white">{formatCOP(days * qty * pricePerDay)}</strong>
        </p>
      )}
      <button
        className={btn}
        disabled={days < 1}
        onClick={() => {
          addItem({ kind: "rental", productId, quantity: qty, startDate: start, endDate: end });
          setAdded(true);
        }}
      >
        Reservar fechas
      </button>
      <p className="text-xs text-white/40">La disponibilidad se confirma por nuestro equipo antes del evento.</p>
      {added && <Added />}
    </div>
  );
}

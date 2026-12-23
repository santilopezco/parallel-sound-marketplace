"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./cart-provider";
import { formatCOP, rentalDays } from "@/lib/format";

function Added({ show }: { show: boolean }) {
  return (
    <p role="status" className="font-semibold">
      {show && <>Agregado. <Link href="/carrito" className="link">Ver carrito</Link></>}
    </p>
  );
}

export function AddToCart({ productId, digital, stock, compact }: { productId: string; digital?: boolean; stock?: number; compact?: boolean }) {
  const { addItem, items } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const soldOut = !digital && stock !== undefined && stock < 1;
  const inCart = digital && items.some((i) => i.productId === productId);

  if (inCart) return <Link href="/carrito" className={`btn btn-line ${compact ? "" : "w-full"}`}>Ver en el carrito</Link>;

  return (
    <div className="space-y-2">
      <div className="flex gap-3">
        {!digital && (
          <input type="number" min={1} max={stock} value={qty} aria-label="Cantidad"
            onChange={(e) => setQty(Math.min(stock ?? 99, Math.max(1, Math.floor(Number(e.target.value)) || 1)))} className="field !w-20" />
        )}
        <button className="btn btn-main flex-1" disabled={soldOut} onClick={() => { addItem({ kind: "sale", productId, quantity: digital ? 1 : qty }); setAdded(true); }}>
          {soldOut ? "Agotado" : "Agregar al carrito"}
        </button>
      </div>
      {!compact && <Added show={added} />}
    </div>
  );
}

export function RentalBooking({ productId, pricePerDay }: { productId: string; pricePerDay: number }) {
  const { addItem } = useCart();
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [added, setAdded] = useState(false);
  const days = start && end ? rentalDays(start, end) : 0;
  const today = (e: React.FocusEvent<HTMLInputElement>) => { e.currentTarget.min = start && e.currentTarget.name === "end" ? start : new Date().toLocaleDateString("en-CA"); };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1.5 text-[0.95rem] font-semibold">Desde
          <input name="start" type="date" value={start} onFocus={today} onChange={(e) => { setStart(e.target.value); if (!end || end < e.target.value) setEnd(e.target.value); setAdded(false); }} className="field font-normal" />
        </label>
        <label className="grid gap-1.5 text-[0.95rem] font-semibold">Hasta
          <input name="end" type="date" value={end} min={start} onFocus={today} onChange={(e) => { setEnd(e.target.value); setAdded(false); }} className="field font-normal" />
        </label>
      </div>
      <p className="flex min-h-7 items-baseline justify-between">
        {days > 0 ? <><span>{days} {days === 1 ? "día" : "días"}</span><strong className="text-xl tabular-nums">{formatCOP(days * pricePerDay)}</strong></> : <span className="text-muted">Elige las fechas para ver el total.</span>}
      </p>
      <button className="btn btn-main w-full" disabled={days < 1 || added} onClick={() => { addItem({ kind: "rental", productId, quantity: 1, startDate: start, endDate: end }); setAdded(true); }}>
        Reservar estas fechas
      </button>
      <Added show={added} />
      <p className="text-sm text-muted">Primero confirmamos que el equipo esté libre en esas fechas. Después pagas.</p>
    </div>
  );
}

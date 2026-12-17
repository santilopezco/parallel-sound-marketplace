"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "error";

/** Formulario de contacto / cotización. Envía a /api/leads. */
export function LeadForm({ type, subject }: { type: "contacto" | "cotizacion"; subject?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type, subject }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  const input = "w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none";

  if (status === "ok") {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-emerald-200">
        ¡Gracias! Recibimos tu mensaje y te contactaremos muy pronto.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input name="name" required placeholder="Nombre" className={input} />
      <input name="lastName" placeholder="Apellido" className={input} />
      <input name="email" type="email" required placeholder="Correo electrónico*" className={input} />
      <input name="phone" placeholder="Celular / WhatsApp" className={input} />
      <textarea
        name="message"
        required
        rows={5}
        placeholder={type === "cotizacion" ? "Cuéntanos sobre tu proyecto: espacio, aforo, fechas, presupuesto…*" : "Mensaje*"}
        className={`${input} sm:col-span-2`}
      />
      <label className="flex items-start gap-2 text-xs text-white/50 sm:col-span-2">
        <input type="checkbox" required className="mt-0.5" />
        Autorizo el tratamiento de mis datos personales según la Ley 1581 de 2012.
      </label>
      <div className="flex items-center gap-4 sm:col-span-2">
        <button
          disabled={status === "sending"}
          className="rounded-full bg-gradient-to-r from-rose-500 to-blue-600 px-8 py-3 font-semibold disabled:opacity-50"
        >
          {status === "sending" ? "Enviando…" : type === "cotizacion" ? "Solicitar cotización" : "Enviar"}
        </button>
        {status === "error" && <p className="text-sm text-rose-400">No se pudo enviar. Intenta de nuevo.</p>}
      </div>
    </form>
  );
}

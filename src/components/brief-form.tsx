"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { SendBrief } from "./send-brief";

const NEEDS: Record<string, string> = {
  instalar: "Diseñar o instalar un sistema",
  comprar: "Comprar equipos",
  alquilar: "Alquilar para una fecha",
  grabar: "Grabar o producir música",
  capacitar: "Capacitar a mi equipo",
  visitar: "Visitar la tienda en Bogotá",
  otro: "Otra cosa",
};
const SPACES: Record<string, string> = {
  iglesia: "Iglesia", evento: "Evento", auditorio: "Auditorio o colegio", estudio: "Estudio", otro: "Otro",
};

export function BriefForm({ subject, need }: { subject?: string; need?: string }) {
  const q = useSearchParams();
  const about = subject ?? q.get("producto")?.slice(0, 120) ?? "";
  const pick = (map: Record<string, string>, v: string | null | undefined, fallback: string) => (v && v in map ? v : fallback);
  const initialNeed = pick(NEEDS, need ?? q.get("necesito"), about ? "comprar" : "instalar");
  const [needNow, setNeed] = useState(initialNeed);
  const [brief, setBrief] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const rows: [string, string][] = [
      ["Necesito", NEEDS[v("need")]],
      ["Producto", about],
      ["Espacio", SPACES[v("space")] ?? ""],
      ["Personas", v("people")],
      ["Fecha", v("date")],
      ["Ciudad", v("city")],
      ["Detalle", v("detail")],
    ];
    setBrief([`Hola, soy ${v("name")}.`, ...rows.filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`)].join("\n"));
  }

  if (brief) {
    return (
      <div className="space-y-5">
        <h2 className="text-2xl">Tu solicitud está lista</h2>
        <p className="whitespace-pre-line rounded-lg bg-panel p-4">{brief}</p>
        <SendBrief text={brief} label="Enviar" />
        <button type="button" className="link font-semibold" onClick={() => setBrief(null)}>Empezar de nuevo</button>
      </div>
    );
  }

  const label = "grid gap-1.5 text-[0.95rem] font-semibold";
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {about && <p className="rounded-lg bg-equipos px-4 py-3 sm:col-span-2">Consulta sobre <strong>{about}</strong></p>}
      <label className={label}>Qué necesitas
        <select name="need" value={needNow} onChange={(e) => setNeed(e.target.value)} className="field font-normal">
          {Object.entries(NEEDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <label className={label}>Tipo de espacio
        <select name="space" defaultValue={pick(SPACES, q.get("espacio"), "iglesia")} className="field font-normal">
          {Object.entries(SPACES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <label className={label}>Personas (aproximado)
        <input name="people" type="number" min={1} inputMode="numeric" defaultValue={q.get("personas") ?? ""} className="field font-normal" />
      </label>
      <label className={label}>Ciudad
        <input name="city" required autoComplete="address-level2" className="field font-normal" />
      </label>
      {(needNow === "alquilar" || needNow === "visitar") && (
        <label className={`${label} sm:col-span-2`}>{needNow === "visitar" ? "Día de la visita" : "Fecha del evento"}<input name="date" type="date" className="field font-normal" /></label>
      )}
      <label className={`${label} sm:col-span-2`}>Cuéntanos más (opcional)
        <textarea name="detail" rows={3} maxLength={1200} placeholder="Medidas del lugar, qué equipos tienes hoy, qué no te gusta de cómo suena" className="field font-normal" />
      </label>
      <label className={`${label} sm:col-span-2`}>Tu nombre
        <input name="name" required autoComplete="name" className="field font-normal" />
      </label>
      <button className="btn btn-main sm:col-span-2">Preparar solicitud</button>
    </form>
  );
}

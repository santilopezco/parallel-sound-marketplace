"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/site";

/** Envía un texto por WhatsApp o, si aún no hay número configurado, permite copiarlo. */
export function SendBrief({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const url = whatsappUrl(text);

  if (url) {
    return <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-main w-full">{label} por WhatsApp</a>;
  }
  return (
    <div className="space-y-2">
      <button
        type="button"
        className="btn btn-main w-full"
        onClick={() => navigator.clipboard.writeText(text).then(() => setState("copied"), () => setState("failed"))}
      >
        {state === "copied" ? "Resumen copiado" : "Copiar resumen"}
      </button>
      <p role="status" className="text-sm text-muted">
        {state === "failed"
          ? "El navegador no permitió copiar. Selecciona el texto y cópialo a mano."
          : "Versión de muestra: aún no se envía ni se guarda nada. Aquí irá el WhatsApp de ventas."}
      </p>
    </div>
  );
}

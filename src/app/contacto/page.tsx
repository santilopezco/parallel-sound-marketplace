import type { Metadata } from "next";
import { Suspense } from "react";
import { BriefForm } from "@/components/brief-form";

export const metadata: Metadata = { title: "Pedir asesoría", description: "Cuéntanos cómo es tu espacio y qué necesitas. Preparamos una propuesta de sonido para ti." };

export default function ContactoPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <h1 className="text-4xl sm:text-5xl">Cuéntanos qué quieres que suene mejor</h1>
        <p className="mt-5 text-lg text-muted">Con estos datos un asesor puede orientarte sin hacerte repetir todo. Lo más útil es el tipo de espacio y cuántas personas van.</p>
      </div>
      <div className="rounded-xl bg-white p-5 sm:p-8"><Suspense fallback={<div className="h-[34rem]" />}><BriefForm /></Suspense></div>
    </div>
  );
}

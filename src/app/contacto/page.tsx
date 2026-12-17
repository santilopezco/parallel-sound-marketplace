import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Déjanos saber sobre tus proyectos y necesidades.",
};

export default function ContactoPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h1 className="text-4xl font-bold">Contacto</h1>
        <p className="mt-4 text-white/70">
          Déjanos saber sobre tus proyectos y necesidades, para saber cómo poder servirte de la mejor manera.
        </p>
        <ul className="mt-8 space-y-3 text-sm text-white/60">
          {/* TODO: reemplazar con los datos reales de la empresa */}
          <li>📍 Colombia</li>
          <li>✉️ contacto@paralellsound.com</li>
          <li>💬 WhatsApp: +57 300 000 0000</li>
        </ul>
      </div>
      <LeadForm type="contacto" />
    </div>
  );
}

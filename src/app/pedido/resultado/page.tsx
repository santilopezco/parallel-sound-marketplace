import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Estado del pago" };

/** Regreso desde Wompi. Fase 3: consultar el estado real; la URL nunca confirma un pago. */
export default function ResultadoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <h1 className="text-4xl">Estamos verificando tu pago</h1>
      <p className="mt-3 text-lg text-muted">Esta página no confirma la compra. Cuando el banco apruebe el pago te avisaremos por correo.</p>
      <Link href="/tienda" className="btn btn-main mt-7">Volver al catálogo</Link>
    </div>
  );
}

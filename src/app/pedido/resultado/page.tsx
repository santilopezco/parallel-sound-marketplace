import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Resultado del pago" };

/**
 * Página a la que Wompi redirige tras el pago (?id=TRANSACCION).
 * Fase 3: consultar el estado real del pedido en Supabase / API de Wompi
 * (nunca confiar en parámetros de la URL para marcar un pedido como pagado).
 */
export default function ResultadoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">¡Gracias por tu compra!</h1>
      <p className="mt-4 text-white/70">
        Estamos confirmando tu pago con Wompi. Recibirás un correo con el resumen del pedido y, si
        compraste sonidos digitales, los enlaces de descarga.
      </p>
      <Link href="/tienda" className="mt-8 inline-block rounded-full border border-white/30 px-8 py-3 font-semibold hover:border-white">
        Seguir comprando
      </Link>
    </div>
  );
}

import { priceCart } from "@/lib/catalog";
import type { CartItem } from "@/lib/types";
import { wompiCheckoutUrl, wompiIntegritySignature } from "@/lib/wompi";

/**
 * Crea la sesión de pago.
 * El total se calcula SIEMPRE en el servidor con los precios del catálogo.
 * Fase 3: guardar el pedido en Supabase con estado "pending" antes de redirigir.
 */
export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_PAYMENTS !== "on") {
    return Response.json({ error: "El pago en línea aún no está disponible" }, { status: 503 });
  }

  let body: { items?: CartItem[]; email?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items : [];
  const { total, valid } = priceCart(items);
  if (!valid || total <= 0) {
    return Response.json({ error: "El carrito no es válido" }, { status: 400 });
  }

  const publicKey = process.env.WOMPI_PUBLIC_KEY;
  const integritySecret = process.env.WOMPI_INTEGRITY_SECRET;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;

  if (!publicKey || !integritySecret) {
    return Response.json(
      { error: "El pago en línea aún no está disponible" },
      { status: 503 },
    );
  }

  const reference = `PS-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  const amountInCents = total * 100;
  const signature = await wompiIntegritySignature(reference, amountInCents, "COP", integritySecret);

  // TODO (Fase 3): insertar pedido en Supabase { reference, items, total, email, status: 'pending' }

  return Response.json({
    reference,
    checkoutUrl: wompiCheckoutUrl({
      publicKey,
      reference,
      amountInCents,
      signature,
      redirectUrl: `${siteUrl}/pedido/resultado`,
      email: body.email,
    }),
  });
}

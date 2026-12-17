import { sha256Hex } from "@/lib/wompi";

interface WompiEvent {
  event: string;
  data: { transaction?: Record<string, unknown> } & Record<string, unknown>;
  signature: { properties: string[]; checksum: string };
  timestamp: number;
}

function getPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => (acc as Record<string, unknown> | undefined)?.[key], obj);
}

/**
 * Webhook de Wompi: ÚNICA fuente de verdad para confirmar pagos.
 * Configura la URL de eventos en el panel de Wompi: https://TU-DOMINIO/api/webhooks/wompi
 */
export async function POST(request: Request) {
  const secret = process.env.WOMPI_EVENTS_SECRET;
  if (!secret) return new Response("Webhook no configurado", { status: 503 });

  const event = (await request.json()) as WompiEvent;

  // Verificación del checksum según la documentación de Wompi:
  // SHA256(valores de signature.properties concatenados + timestamp + secreto de eventos)
  const values = event.signature.properties.map((p) => String(getPath(event.data, p) ?? "")).join("");
  const expected = await sha256Hex(`${values}${event.timestamp}${secret}`);
  if (expected.toUpperCase() !== event.signature.checksum.toUpperCase()) {
    return new Response("Firma inválida", { status: 401 });
  }

  if (event.event === "transaction.updated") {
    const tx = event.data.transaction ?? {};
    // TODO (Fase 3):
    //  - buscar pedido por tx.reference en Supabase
    //  - verificar que tx.amount_in_cents coincide con el total guardado
    //  - si tx.status === "APPROVED": marcar pagado, descontar stock,
    //    generar enlaces de descarga (sonidos) y enviar correo con Resend
    console.log("[wompi] transacción", tx.reference, tx.status);
  }

  return new Response("ok");
}

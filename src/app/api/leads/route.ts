/**
 * Recibe formularios de contacto y cotización.
 * Fase 2: guardar en la tabla `leads` de Supabase y notificar por correo (Resend).
 */
export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  const email = String(data.email ?? "");
  const message = String(data.message ?? "");
  if (!/^\S+@\S+\.\S+$/.test(email) || message.trim().length < 3 || message.length > 5000) {
    return Response.json({ error: "Datos incompletos" }, { status: 400 });
  }

  console.log("[lead]", {
    type: data.type,
    subject: data.subject,
    name: data.name,
    email,
    phone: data.phone,
    message: message.slice(0, 200),
  });

  return Response.json({ ok: true });
}

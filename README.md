# Parallel Sound – Marketplace

Marketplace de audio profesional para **paralellsound.com**: equipos e instrumentos, sonidos digitales de la productora, alquiler de equipos y servicios profesionales.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · Supabase · Wompi · Cloudflare (Workers + R2) · Resend

## Empezar

```bash
npm install
cp .env.example .env.local   # completar llaves
npm run dev                  # http://localhost:3000
```

## Estructura

```
src/
  app/
    page.tsx                  Home (textos del sitio original)
    tienda/                   Catálogo completo y por línea (/tienda/equipos|sonidos|alquiler)
    producto/[slug]/          Ficha: compra, descarga digital, reserva o cotización
    servicios/  contacto/     Servicios y contacto (arman un resumen para WhatsApp)
    carrito/                  Carrito (localStorage) → /api/checkout → Wompi
    pedido/resultado/         Retorno desde Wompi
    api/checkout/             Calcula total en servidor y firma el pago (integridad Wompi)
    api/webhooks/wompi/       Confirma pagos (verifica checksum)
  components/                 UI (carrito, tarjetas, reproductor, formularios…)
  lib/advisor.ts              Reglas del asesor de la portada (validar con el equipo técnico)
  lib/site.ts                 Modo de muestra, WhatsApp y pagos (variables NEXT_PUBLIC_*)
  lib/catalog.ts              Catálogo de PRUEBA → se reemplaza por Supabase en Fase 2
supabase/schema.sql           Tablas + RLS (listo para multi-vendedor)
scripts/generate-demo-audio.mjs  Genera previews de audio de demostración
public/img/                   Logo y foto de portada (Unsplash)
```

## Fases

1. ✅ UI + catálogo con datos de prueba
2. Supabase: DB, login, panel de administración
3. Pagos Wompi en sandbox + webhook + correos
4. Descargas protegidas (R2) + calendario de disponibilidad de alquiler
5. Deploy en Cloudflare + dominio paralellsound.com
6. Multi-vendedor

## Reglas de seguridad

- Los precios y totales se calculan **siempre en el servidor**.
- Un pedido solo se marca pagado desde el **webhook** de Wompi con firma verificada.
- `SUPABASE_SERVICE_ROLE_KEY` y los secretos de Wompi **nunca** van al navegador (sin prefijo `NEXT_PUBLIC_`).
- No activar `NEXT_PUBLIC_PAYMENTS=on` hasta que los pedidos se guarden en la base (Fase 3).

## Modo de muestra

Mientras `NEXT_PUBLIC_DEMO` no sea `off`, el sitio muestra un aviso, no se indexa en Google y los formularios no envían ni guardan datos. Las ilustraciones de equipos se reemplazan solas al agregar `image` en cada producto.

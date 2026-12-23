/** Ajustes públicos del sitio. Ver .env.example */
export const IS_DEMO = process.env.NEXT_PUBLIC_DEMO !== "off";
export const PAYMENTS_ON = process.env.NEXT_PUBLIC_PAYMENTS === "on";
export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, "");

export function whatsappUrl(text: string): string | null {
  return WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}` : null;
}

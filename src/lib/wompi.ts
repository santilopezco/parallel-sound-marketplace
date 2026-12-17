/** SHA-256 en hex usando Web Crypto (funciona en Node y en Cloudflare Workers). */
export async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Firma de integridad para el Web Checkout de Wompi.
 * SHA256(referencia + montoEnCentavos + moneda + secretoDeIntegridad)
 */
export function wompiIntegritySignature(reference: string, amountInCents: number, currency: string, secret: string) {
  return sha256Hex(`${reference}${amountInCents}${currency}${secret}`);
}

export function wompiCheckoutUrl(opts: {
  publicKey: string;
  reference: string;
  amountInCents: number;
  signature: string;
  redirectUrl: string;
  email?: string;
}) {
  const params = new URLSearchParams({
    "public-key": opts.publicKey,
    currency: "COP",
    "amount-in-cents": String(opts.amountInCents),
    reference: opts.reference,
    "signature:integrity": opts.signature,
    "redirect-url": opts.redirectUrl,
  });
  if (opts.email) params.set("customer-data:email", opts.email);
  return `https://checkout.wompi.co/p/?${params.toString()}`;
}

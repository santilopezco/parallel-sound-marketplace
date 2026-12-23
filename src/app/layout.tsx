import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { IS_DEMO } from "@/lib/site";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://paralellsound.com"),
  title: { default: "Parallel Sound: venta, alquiler e instalación de sonido profesional", template: "%s | Parallel Sound" },
  description: "Compra, alquila o instala sonido profesional en Colombia. Dinos cómo es tu espacio y te mostramos por dónde empezar.",
  openGraph: { siteName: "Parallel Sound", locale: "es_CO", type: "website", images: ["/img/consola.webp"] },
  robots: IS_DEMO ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${archivo.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}

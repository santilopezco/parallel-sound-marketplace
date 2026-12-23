/** Las 4 líneas de negocio de Parallel Sound. */
export type BusinessLine = "equipos" | "sonidos" | "alquiler" | "servicios";

export type ArtKind =
  | "console" | "compact" | "antenna" | "headphones" | "mic" | "drums" | "guitar"
  | "linearray" | "wireless" | "pa" | "acoustic" | "rack" | "training" | "studio" | "cover";

export interface Product {
  id: string;
  slug: string;
  line: BusinessLine;
  name: string;
  brand?: string;
  /** Subcategoría dentro de la línea (p. ej. "Consolas", "Drum kits"). */
  category: string;
  /**
   * Precio en COP (pesos enteros).
   * - equipos / sonidos: precio de venta
   * - alquiler: precio por día
   * - servicios: precio "desde" (0 = solo cotización)
   */
  price: number;
  summary: string;
  description: string;
  /** Foto real del producto. Mientras no exista se muestra la ilustración `art`. */
  image?: string;
  art: ArtKind;
  /** Solo paquetes de alquiler: público máximo recomendado. */
  capacity?: number;
  /** Producto de alquiler equivalente ("pruébalo antes de comprar"). */
  rentalSlug?: string;
  /** Slugs de productos que se venden junto con este. */
  complements?: string[];
  /** Solo sonidos: URL del preview de audio (en producción vendrá de R2). */
  previewUrl?: string;
  specs?: Record<string, string>;
  /** Solo equipos: unidades disponibles. */
  stock?: number;
  tags?: string[];
  featured?: boolean;
  /** Preparado para multi-vendedor. Hoy todo es de Parallel Sound. */
  vendorId: string;
}

export type CartItem =
  | { kind: "sale"; productId: string; quantity: number }
  | {
      kind: "rental";
      productId: string;
      quantity: number;
      /** Fechas ISO (YYYY-MM-DD) */
      startDate: string;
      endDate: string;
    };

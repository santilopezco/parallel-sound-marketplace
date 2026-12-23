import type { BusinessLine, CartItem, Product } from "./types";
import { rentalDays } from "./format";

/**
 * Catálogo de PRUEBA.
 * En la Fase 2 estos datos vivirán en Supabase (ver supabase/schema.sql)
 * y estas funciones pasarán a hacer consultas a la base de datos.
 * Precios de referencia: deben ser reemplazados por los reales.
 */

export const BUSINESS_LINES: Record<
  BusinessLine,
  { label: string; short: string; description: string; cta: string }
> = {
  equipos: {
    label: "Equipos e instrumentos",
    short: "Equipos",
    description:
      "Soluciones confiables con respaldo técnico, soporte de marcas reconocidas y asesoría personalizada según tus necesidades.",
    cta: "Comprar",
  },
  sonidos: {
    label: "Sonidos digitales",
    short: "Sonidos",
    description:
      "Samples, drum kits, pads y beats creados por nuestra productora. Descarga inmediata después del pago.",
    cta: "Comprar y descargar",
  },
  alquiler: {
    label: "Alquiler de equipos",
    short: "Alquiler",
    description:
      "Equipos de alta gama para eventos, conciertos, iglesias y producciones. Todo lo que necesitas, cuando lo necesitas.",
    cta: "Reservar",
  },
  servicios: {
    label: "Servicios profesionales",
    short: "Servicios",
    description:
      "Te acompañamos desde el diagnóstico hasta la implementación, integrando tecnología, diseño acústico y capacitación.",
    cta: "Cotizar",
  },
};

export const LINE_ORDER: BusinessLine[] = ["equipos", "sonidos", "alquiler", "servicios"];

const PS = "parallel-sound";

export const PRODUCTS: Product[] = [
  // ───────────── EQUIPOS E INSTRUMENTOS ─────────────
  {
    id: "eq-001",
    rentalSlug: "alquiler-consola-sq-5",
    complements: ["shure-sm58", "sennheiser-adp-uhf", "capacitacion-tecnica", "instalacion-sistemas-sonido"],
    art: "console",
    slug: "allen-heath-sq-5",
    line: "equipos",
    name: "Consola digital Allen & Heath SQ-5",
    brand: "Allen & Heath",
    category: "Consolas",
    price: 19_900_000,
    summary: "48 canales, 96 kHz y 17 faders motorizados. La nueva generación de consolas digitales.",
    description:
      "La SQ-5 combina procesamiento XCVI de 96 kHz con latencia ultrabaja, 48 canales de entrada y 36 buses configurables. Ideal para iglesias, auditorios, teatros y producciones en vivo que buscan una consola compacta sin sacrificar calidad.",
    specs: { Canales: "48", Faders: "16 + 1 master motorizados", Resolución: "96 kHz", "Buses de mezcla": "12 stereo/mono", Expansión: "SLink / tarjetas I/O" },
    stock: 2,
    tags: ["consola", "digital", "en vivo"],
    featured: true,
    vendorId: PS,
  },
  {
    id: "eq-002",
    complements: ["shure-sm58", "capacitacion-tecnica", "worship-keys-pads", "instalacion-sistemas-sonido"],
    art: "compact",
    slug: "allen-heath-cq-18t",
    line: "equipos",
    name: "Mezcladora digital Allen & Heath CQ-18T",
    brand: "Allen & Heath",
    category: "Consolas",
    price: 4_990_000,
    summary: "Mezcladora compacta con pantalla táctil de 7\", Wi-Fi integrado y 16 entradas.",
    description:
      "Diseñada para bandas, iglesias pequeñas y streaming. Incluye asistentes de configuración, Automatic Mic Mixer y control desde tablet o celular gracias a su Wi-Fi integrado.",
    specs: { Entradas: "16 mic/línea + 2 stereo", Pantalla: "Táctil 7\"", Conectividad: "Wi-Fi, USB-C, Bluetooth" },
    stock: 4,
    tags: ["consola", "compacta"],
    featured: true,
    vendorId: PS,
  },
  {
    id: "eq-003",
    rentalSlug: "alquiler-kit-microfonos-inalambricos",
    complements: ["shure-sm58", "allen-heath-sq-5", "alquiler-kit-microfonos-inalambricos", "instalacion-sistemas-sonido"],
    art: "antenna",
    slug: "sennheiser-adp-uhf",
    line: "equipos",
    name: "Antena direccional Sennheiser ADP UHF",
    brand: "Sennheiser",
    category: "Micrófonos inalámbricos",
    price: 1_450_000,
    summary: "Antena pasiva direccional 470–1075 MHz para sistemas inalámbricos.",
    description:
      "Mejora la recepción de tus sistemas inalámbricos en escenarios grandes. Rango de frecuencia de 470 a 1075 MHz, ángulo de apertura típico de 100° y ganancia típica de 5 dBi.",
    specs: { Frecuencia: "470–1075 MHz", "Ángulo de apertura": "100°", Ganancia: "5 dBi", Referencia: "508863" },
    stock: 6,
    tags: ["inalámbrico", "antena"],
    featured: true,
    vendorId: PS,
  },
  {
    id: "eq-004",
    art: "headphones",
    slug: "sennheiser-momentum-4",
    line: "equipos",
    name: "Audífonos Sennheiser Momentum 4 Wireless",
    brand: "Sennheiser",
    category: "Audífonos",
    price: 1_590_000,
    summary: "Cancelación de ruido adaptativa y hasta 60 horas de batería.",
    description:
      "Sonido característico de Sennheiser con cancelación de ruido adaptativa, 60 horas de autonomía y ajuste cómodo para largas jornadas.",
    specs: { Batería: "Hasta 60 h", Conectividad: "Bluetooth 5.2", ANC: "Adaptativa" },
    stock: 8,
    tags: ["audífonos"],
    vendorId: PS,
  },
  {
    id: "eq-005",
    art: "mic",
    slug: "shure-sm58",
    line: "equipos",
    name: "Micrófono Shure SM58",
    brand: "Shure",
    category: "Micrófonos",
    price: 520_000,
    summary: "El micrófono vocal dinámico más usado del mundo.",
    description:
      "Patrón cardioide, filtro esférico antipop y una construcción que resiste cualquier gira. Un estándar para voces en vivo.",
    specs: { Tipo: "Dinámico", Patrón: "Cardioide", Respuesta: "50 Hz – 15 kHz" },
    stock: 15,
    tags: ["micrófono", "voz"],
    vendorId: PS,
  },
  {
    id: "eq-006",
    art: "drums",
    slug: "roland-td-07kv",
    line: "equipos",
    name: "Batería electrónica Roland TD-07KV",
    brand: "Roland",
    category: "Instrumentos",
    price: 4_290_000,
    summary: "Parches de malla, módulo TD-07 y conectividad Bluetooth.",
    description:
      "Kit compacto con parches de malla de doble capa, 143 instrumentos y 50 kits. Ideal para estudio en casa, ensayos y salas de alabanza.",
    specs: { Kits: "50", Parches: "Malla doble capa", Conectividad: "Bluetooth audio/MIDI, USB" },
    stock: 3,
    tags: ["batería", "instrumento"],
    vendorId: PS,
  },
  {
    id: "eq-007",
    art: "guitar",
    slug: "yamaha-pacifica-112v",
    line: "equipos",
    name: "Guitarra eléctrica Yamaha Pacifica 112V",
    brand: "Yamaha",
    category: "Instrumentos",
    price: 1_590_000,
    summary: "Configuración HSS, cuerpo de aliso y gran versatilidad.",
    description:
      "Una de las guitarras con mejor relación calidad-precio: pastillas HSS, puente trémolo vintage y mástil de arce cómodo para todos los estilos.",
    specs: { Cuerpo: "Aliso", Pastillas: "HSS", Trastes: "22" },
    stock: 5,
    tags: ["guitarra", "instrumento"],
    vendorId: PS,
  },

  // ───────────── SONIDOS DIGITALES ─────────────
  {
    id: "sn-001",
    art: "cover",
    slug: "urbano-latino-vol-1",
    line: "sonidos",
    name: "Urbano Latino Vol. 1 – Drum Kit",
    category: "Drum kits",
    price: 89_000,
    summary: "+250 one-shots y loops de reggaetón, dembow y afrobeat.",
    description:
      "Kicks, snares, percusiones, 808s y loops listos para usar, procesados en nuestra productora. Licencia libre de regalías para tus lanzamientos.",
    previewUrl: "/audio/demo-1.wav",
    specs: { Formato: "WAV 24-bit / 48 kHz", Archivos: "250+", BPM: "90–100", Licencia: "Libre de regalías" },
    tags: ["reggaetón", "drums", "808"],
    featured: true,
    vendorId: PS,
  },
  {
    id: "sn-002",
    art: "cover",
    slug: "worship-keys-pads",
    line: "sonidos",
    name: "Worship Keys & Pads",
    category: "Pads y ambientes",
    price: 69_000,
    summary: "Pads atmosféricos en las 12 tonalidades para alabanza en vivo.",
    description:
      "Colchones de sonido para tocar en vivo o producir. Incluye versiones para Ableton Live, MainStage y archivos WAV en las 12 tonalidades.",
    previewUrl: "/audio/demo-2.wav",
    specs: { Formato: "WAV + Ableton + MainStage", Tonalidades: "12", Licencia: "Libre de regalías" },
    tags: ["pads", "iglesia", "ambient"],
    featured: true,
    vendorId: PS,
  },
  {
    id: "sn-003",
    art: "cover",
    slug: "cinematic-textures",
    line: "sonidos",
    name: "Cinematic Textures",
    category: "Sound design",
    price: 119_000,
    summary: "Impactos, risers y texturas para cine, publicidad y contenido.",
    description:
      "Una librería de diseño sonoro con más de 300 sonidos: hits, whooshes, risers, drones y texturas orgánicas grabadas en estudio.",
    previewUrl: "/audio/demo-3.wav",
    specs: { Formato: "WAV 24-bit / 96 kHz", Archivos: "300+", Licencia: "Libre de regalías" },
    tags: ["cine", "sfx"],
    vendorId: PS,
  },
  {
    id: "sn-004",
    art: "cover",
    slug: "beat-medellin-nights",
    line: "sonidos",
    name: "Beat \"Medellín Nights\" – Licencia exclusiva",
    category: "Beats",
    price: 390_000,
    summary: "Beat original con stems. Licencia exclusiva: solo un comprador.",
    description:
      "Instrumental original de nuestra productora con stems separados (WAV). Con la licencia exclusiva el beat se retira del catálogo tras la compra.",
    previewUrl: "/audio/demo-4.wav",
    specs: { BPM: "96", Tonalidad: "La menor", Entrega: "Stems WAV + MP3", Licencia: "Exclusiva" },
    tags: ["beat", "exclusivo"],
    vendorId: PS,
  },

  // ───────────── ALQUILER ─────────────
  {
    id: "al-001",
    capacity: 800,
    art: "linearray",
    slug: "alquiler-sistema-line-array",
    line: "alquiler",
    name: "Sistema line array para eventos",
    category: "Sistemas de PA",
    price: 1_800_000,
    summary: "Hasta 800 personas. Incluye 8 cajas, 4 subwoofers y procesamiento.",
    description:
      "Sistema de refuerzo sonoro para conciertos, congresos y eventos al aire libre. Incluye montaje y técnico de sistema. El transporte se cotiza según la ciudad.",
    specs: { Capacidad: "Hasta 800 personas", Incluye: "8 cajas + 4 subs + DSP", Técnico: "Incluido" },
    tags: ["evento", "concierto"],
    featured: true,
    vendorId: PS,
  },
  {
    id: "al-002",
    art: "console",
    slug: "alquiler-consola-sq-5",
    line: "alquiler",
    name: "Consola Allen & Heath SQ-5 (alquiler)",
    brand: "Allen & Heath",
    category: "Consolas",
    price: 350_000,
    summary: "Consola digital de 48 canales con stagebox opcional.",
    description: "Alquila la SQ-5 para tu evento o producción. Opcionalmente incluye stagebox DX168 y técnico operador.",
    specs: { Canales: "48", Opcional: "Stagebox DX168, operador" },
    tags: ["consola"],
    vendorId: PS,
  },
  {
    id: "al-003",
    art: "wireless",
    slug: "alquiler-kit-microfonos-inalambricos",
    line: "alquiler",
    name: "Kit 4 micrófonos inalámbricos Sennheiser",
    brand: "Sennheiser",
    category: "Micrófonos",
    price: 280_000,
    summary: "4 canales de mano o diadema con antenas direccionales.",
    description: "Ideal para conferencias, predicaciones y eventos corporativos. Incluye antenas ADP UHF y baterías recargables.",
    specs: { Canales: "4", Tipo: "Mano o diadema", Incluye: "Antenas + baterías" },
    tags: ["micrófono", "inalámbrico"],
    vendorId: PS,
  },
  {
    id: "al-004",
    capacity: 200,
    art: "pa",
    slug: "alquiler-paquete-iglesia",
    line: "alquiler",
    name: "Paquete para iglesias y eventos pequeños",
    category: "Paquetes",
    price: 450_000,
    summary: "Hasta 200 personas: 2 cabinas, 1 sub, consola y 4 micrófonos.",
    description: "Todo lo necesario para un servicio, conferencia o celebración pequeña. Montaje y desmontaje incluidos.",
    specs: { Capacidad: "Hasta 200 personas", Incluye: "2 cabinas, 1 sub, consola CQ-18T, 4 mics" },
    tags: ["iglesia", "evento"],
    vendorId: PS,
  },
  {
    id: "al-005",
    art: "pa",
    capacity: 80,
    slug: "alquiler-paquete-reunion",
    line: "alquiler",
    name: "Paquete para reuniones",
    category: "Paquetes",
    price: 220_000,
    summary: "Hasta 80 personas: 2 cabinas, mezcladora y 2 micrófonos.",
    description: "Para charlas, celebraciones y reuniones en salones pequeños. Se conecta a tu computador o celular para poner música.",
    specs: { Capacidad: "Hasta 80 personas", Incluye: "2 cabinas, mezcladora, 2 mics" },
    tags: ["reunión", "evento"],
    vendorId: PS,
  },

  // ───────────── SERVICIOS ─────────────
  {
    id: "sv-001",
    art: "acoustic",
    slug: "diseno-acustico",
    line: "servicios",
    name: "Diseño y tratamiento acústico",
    category: "Acústica",
    price: 0,
    summary: "Diagnóstico, medición y diseño acústico para templos, auditorios y estudios.",
    description:
      "Medimos tu espacio, simulamos su comportamiento y diseñamos el tratamiento acústico y el sistema de sonido ideal para que cada palabra y cada nota se escuchen con claridad.",
    tags: ["acústica"],
    featured: true,
    vendorId: PS,
  },
  {
    id: "sv-002",
    art: "rack",
    slug: "instalacion-sistemas-sonido",
    line: "servicios",
    name: "Instalación e integración de sistemas",
    category: "Instalación",
    price: 0,
    summary: "Implementación llave en mano de sistemas de audio, video e iluminación.",
    description:
      "Instalamos, configuramos y calibramos tu sistema: cableado, racks, procesamiento, redes de audio (Dante) y puesta a punto final.",
    tags: ["instalación"],
    vendorId: PS,
  },
  {
    id: "sv-003",
    art: "training",
    slug: "capacitacion-tecnica",
    line: "servicios",
    name: "Capacitación para técnicos y voluntarios",
    category: "Capacitación",
    price: 250_000,
    summary: "Formación práctica en mezcla en vivo, consolas digitales y microfonía.",
    description:
      "Talleres presenciales o virtuales para equipos de sonido de iglesias, auditorios y productoras. Aprende a sacar el máximo provecho de tus equipos.",
    tags: ["formación"],
    vendorId: PS,
  },
  {
    id: "sv-004",
    art: "studio",
    slug: "produccion-musical",
    line: "servicios",
    name: "Producción musical y grabación",
    category: "Productora",
    price: 0,
    summary: "Producción, grabación, mezcla y masterización en nuestra productora.",
    description:
      "Desde la preproducción hasta el master final. Grabamos bandas, solistas y ministerios de alabanza con equipos de alta gama.",
    tags: ["productora", "grabación"],
    featured: true,
    vendorId: PS,
  },
];

// ───────────── Consultas (se reemplazarán por Supabase) ─────────────

export async function getProducts(line?: BusinessLine): Promise<Product[]> {
  return line ? PRODUCTS.filter((p) => p.line === line) : PRODUCTS;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return PRODUCTS.filter((p) => p.featured);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return PRODUCTS.find((p) => p.slug === slug);
}

/** Versión síncrona para el carrito en el cliente (solo datos de prueba). */
export function getProductByIdSync(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

/**
 * Calcula el total de un carrito usando los precios del SERVIDOR.
 * Nunca confiar en los precios que envía el navegador.
 */
export function priceCart(items: CartItem[]): { total: number; valid: boolean } {
  let total = 0;
  for (const item of items) {
    const product = getProductByIdSync(item.productId);
    if (!product || product.line === "servicios" || !Number.isInteger(item.quantity) || item.quantity < 1) return { total: 0, valid: false };
    if (item.kind === "rental") {
      if (product.line !== "alquiler") return { total: 0, valid: false };
      const days = rentalDays(item.startDate, item.endDate);
      if (days < 1) return { total: 0, valid: false };
      total += product.price * days * item.quantity;
    } else {
      if (product.line === "alquiler") return { total: 0, valid: false };
      total += product.price * item.quantity;
    }
  }
  return { total, valid: items.length > 0 };
}

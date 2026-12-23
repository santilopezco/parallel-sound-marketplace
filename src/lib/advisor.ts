import { PRODUCTS } from "./catalog";
import { formatCOP } from "./format";

export type Space = "iglesia" | "evento" | "auditorio" | "estudio";
export type Mode = "alquilar" | "comprar";

export const SPACES: { id: Space; label: string }[] = [
  { id: "iglesia", label: "Iglesia" },
  { id: "evento", label: "Evento" },
  { id: "auditorio", label: "Auditorio" },
  { id: "estudio", label: "Estudio" },
];

/** Posiciones del fader. No son lineales: los cambios de equipo ocurren en estos tamaños. */
export const CROWD = [30, 60, 80, 120, 200, 300, 500, 800, 1200, 2000];

export interface Advice {
  title: string;
  items: string[];
  price?: string;
  priceNote: string;
  cta: { label: string; href: string };
  alt?: { label: string; href: string };
}

const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!;

function quoteHref(need: string, space: Space, people?: number) {
  const q = new URLSearchParams({ necesito: need, espacio: space });
  if (people) q.set("personas", String(people));
  return `/contacto?${q}`;
}

/** Reglas de ejemplo: el equipo técnico de Parallel Sound debe validarlas. */
export function advise(space: Space, people: number, mode: Mode): Advice {
  if (space === "estudio") {
    if (mode === "alquilar") {
      return {
        title: "Graba en nuestra productora",
        items: ["Preproducción y grabación", "Mezcla y masterización", "Para solistas, bandas y ministerios"],
        priceNote: "Se cotiza según número de canciones",
        cta: { label: "Cotizar mi producción", href: quoteHref("grabar", space) },
        alt: { label: "Ver el servicio", href: "/producto/produccion-musical" },
      };
    }
    const kit = ["allen-heath-cq-18t", "shure-sm58", "sennheiser-momentum-4"].map(bySlug);
    return {
      title: "Punto de partida para tu estudio",
      items: [...kit.map((p) => p.name), "Tratamiento acústico según tu cuarto"],
      price: formatCOP(kit.reduce((s, p) => s + p.price, 0)),
      priceNote: "Equipos. La acústica se cotiza aparte",
      cta: { label: "Pedir asesoría", href: quoteHref("comprar", space) },
      alt: { label: "Ver equipos", href: "/tienda/equipos" },
    };
  }

  if (mode === "alquilar") {
    const pack = PRODUCTS.filter((p) => p.capacity)
      .sort((a, b) => a.capacity! - b.capacity!)
      .find((p) => p.capacity! >= people);
    if (!pack) {
      return {
        title: "Montaje a la medida",
        items: ["Sistema line array dimensionado al lugar", "Consola, microfonía y técnico de sistema", "Plan de montaje según el sitio"],
        priceNote: "Para este tamaño revisamos primero el lugar",
        cta: { label: "Cotizar mi evento", href: quoteHref("alquilar", space, people) },
        alt: { label: "Ver todo el alquiler", href: "/tienda/alquiler" },
      };
    }
    return {
      title: pack.name,
      items: [pack.specs!.Incluye, `Cubre hasta ${pack.capacity} personas`],
      price: `${formatCOP(pack.price)} por día`,
      priceNote: "El transporte se cotiza según la ciudad",
      cta: { label: "Elegir fechas", href: `/producto/${pack.slug}` },
      alt: { label: "Prefiero que me asesoren", href: quoteHref("alquilar", space, people) },
    };
  }

  const big = people > 300;
  const mics = people <= 80 ? 2 : big ? 6 : 4;
  const console_ = bySlug(big ? "allen-heath-sq-5" : "allen-heath-cq-18t");
  const mic = bySlug("shure-sm58");
  return {
    title: big ? "Sistema instalado de gran formato" : "Sistema instalado para tu espacio",
    items: [console_.name, `${mics} micrófonos ${mic.brand} SM58`, "Cabinas elegidas según las medidas del lugar", "Instalación, ajuste y capacitación"],
    price: `Desde ${formatCOP(console_.price + mics * mic.price)}`,
    priceNote: "Consola y micrófonos. Cabinas e instalación se cotizan",
    cta: { label: "Pedir diagnóstico", href: quoteHref("instalar", space, people) },
    alt: { label: "Ver la consola", href: `/producto/${console_.slug}` },
  };
}

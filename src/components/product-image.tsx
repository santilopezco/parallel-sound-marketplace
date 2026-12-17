import Image from "next/image";
import type { BusinessLine } from "@/lib/types";

const GRADIENTS: Record<BusinessLine, string> = {
  equipos: "from-slate-800 via-slate-900 to-black",
  sonidos: "from-rose-700 via-fuchsia-900 to-indigo-950",
  alquiler: "from-blue-800 via-indigo-950 to-black",
  servicios: "from-emerald-800 via-teal-950 to-black",
};

/** Imagen del producto o un placeholder con la marca/categoría mientras no hay fotos reales. */
export function ProductImage({
  src,
  alt,
  line,
  label,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority,
}: {
  src?: string;
  alt: string;
  line: BusinessLine;
  label?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={line === "equipos" ? "object-contain bg-white p-4" : "object-cover"}
      />
    );
  }
  return (
    <div className={`absolute inset-0 grid place-items-center bg-gradient-to-br ${GRADIENTS[line]}`}>
      <span className="px-4 text-center text-lg font-semibold tracking-wide text-white/80">{label ?? alt}</span>
    </div>
  );
}

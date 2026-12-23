import Image from "next/image";
import type { BusinessLine, Product } from "@/lib/types";

export const LINE_BG: Record<BusinessLine, string> = {
  equipos: "bg-equipos",
  alquiler: "bg-alquiler",
  sonidos: "bg-sonidos",
  servicios: "bg-servicios",
};

const I = "#1c1633";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Console({ n }: { n: number }) {
  const w = 128 / n;
  return (
    <g>
      <path d="M24 62h152l8 86H16z" fill={I} />
      <rect x="62" y="44" width="76" height="42" rx="4" fill="#fff" stroke={I} strokeWidth="4" />
      {range(9).map((i) => <rect key={i} x={69 + i * 7} y={78 - ((i * 7) % 5) * 5 - 6} width="4" height={((i * 7) % 5) * 5 + 6} fill={I} />)}
      {range(n).map((i) => (
        <g key={i}>
          <rect x={36 + i * w + w / 2 - 1} y="98" width="2" height="40" fill="#fff" opacity=".5" />
          <rect x={36 + i * w + w / 2 - 4} y={104 + ((i * 5) % 7) * 3} width="8" height="10" rx="1.5" fill="#fff" />
        </g>
      ))}
    </g>
  );
}

function Speaker({ x, y, w = 40, h = 62 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={I} />
      <circle cx={x + w / 2} cy={y + h * 0.65} r={w * 0.33} fill="#fff" />
      <circle cx={x + w / 2} cy={y + h * 0.65} r={w * 0.13} fill={I} />
      <rect x={x + w * 0.25} y={y + h * 0.12} width={w * 0.5} height={h * 0.16} rx="2" fill="#fff" />
    </g>
  );
}

function Mic() {
  return (
    <g transform="rotate(35 100 100)">
      <path d="M88 82h24l-6 88H94z" fill={I} />
      <rect x="78" y="70" width="44" height="12" rx="3" fill={I} />
      <circle cx="100" cy="46" r="25" fill="#fff" stroke={I} strokeWidth="5" />
      <path d="M78 38h44M76 48h48M80 58h40M88 24v44M100 21v50M112 24v44" stroke={I} strokeWidth="2.5" />
    </g>
  );
}

function Drawing({ kind }: { kind: Product["art"] }) {
  switch (kind) {
    case "console": return <Console n={8} />;
    case "compact": return <g transform="translate(18 18) scale(.82)"><Console n={5} /></g>;
    case "mic": return <Mic />;
    case "antenna":
      return (
        <g>
          <path d="M44 58 156 34v112L44 118z" fill={I} />
          {range(6).map((i) => <rect key={i} x={58 + i * 15} y={64 - i * 3.2} width="7" height={48 + i * 7.6} rx="2" fill="#fff" />)}
          <path d="M94 128h16v38H94z" fill={I} />
        </g>
      );
    case "headphones":
      return (
        <g>
          <path d="M44 116V96a56 56 0 0 1 112 0v20" fill="none" stroke={I} strokeWidth="11" />
          <rect x="30" y="102" width="34" height="58" rx="15" fill={I} />
          <rect x="136" y="102" width="34" height="58" rx="15" fill={I} />
          <rect x="56" y="108" width="11" height="46" rx="5" fill="#fff" />
          <rect x="133" y="108" width="11" height="46" rx="5" fill="#fff" />
        </g>
      );
    case "drums":
      return (
        <g stroke={I} strokeWidth="5">
          <path d="M100 100v66M56 88l20 78M144 88l-20 78" />
          <circle cx="100" cy="122" r="34" fill="#fff" />
          <circle cx="100" cy="122" r="22" fill="none" strokeWidth="2.5" />
          <ellipse cx="74" cy="74" rx="24" ry="13" fill="#fff" />
          <ellipse cx="126" cy="74" rx="24" ry="13" fill="#fff" />
          <ellipse cx="42" cy="48" rx="28" ry="6" fill={I} transform="rotate(-12 42 48)" />
          <ellipse cx="158" cy="48" rx="28" ry="6" fill={I} transform="rotate(12 158 48)" />
        </g>
      );
    case "guitar":
      return (
        <g transform="rotate(42 100 100)">
          <rect x="94" y="6" width="12" height="100" fill={I} />
          <path d="M90 4h20l4 22H88z" fill={I} />
          <path d="M100 100c-14-22-36-14-32 8 3 14-10 22-10 42 0 26 22 38 42 38s42-12 42-38c0-20-13-28-10-42 4-22-18-30-32-8z" fill={I} />
          <rect x="84" y="118" width="32" height="7" fill="#fff" /><rect x="84" y="134" width="32" height="7" fill="#fff" /><rect x="82" y="156" width="36" height="9" fill="#fff" />
        </g>
      );
    case "linearray":
      return (
        <g>
          <path d="M20 22h160" stroke={I} strokeWidth="6" />
          {[0, 1].map((s) => (
            <g key={s} transform={s ? "translate(200 0) scale(-1 1)" : undefined}>
              <path d="M52 22v14" stroke={I} strokeWidth="4" />
              {range(5).map((i) => <g key={i} transform={`translate(${28 - i * i * 0.9} ${36 + i * 18}) rotate(${i * 4})`}><rect width="50" height="15" rx="2" fill={I} /><rect x="8" y="5" width="34" height="5" fill="#fff" /></g>)}
            </g>
          ))}
          <Speaker x={66} y={136} w={32} h={36} /><Speaker x={102} y={136} w={32} h={36} />
        </g>
      );
    case "pa":
      return (
        <g>
          <path d="M50 100v72M34 174l16-24 16 24M150 100v72M134 174l16-24 16 24" stroke={I} strokeWidth="5" fill="none" />
          <Speaker x={28} y={34} w={44} h={70} /><Speaker x={128} y={34} w={44} h={70} />
          <rect x="82" y="138" width="36" height="34" rx="3" fill={I} /><circle cx="100" cy="155" r="10" fill="#fff" />
        </g>
      );
    case "wireless":
      return (
        <g>
          <rect x="28" y="122" width="144" height="40" rx="4" fill={I} />
          {range(4).map((i) => <rect key={i} x={40 + i * 32} y="132" width="22" height="14" rx="2" fill="#fff" />)}
          {range(4).map((i) => <g key={i}><path d={`M${44 + i * 32} 62h14l-3 48h-8z`} fill={I} /><circle cx={51 + i * 32} cy="50" r="12" fill="#fff" stroke={I} strokeWidth="4" /></g>)}
        </g>
      );
    case "acoustic":
      return (
        <g>
          <path d="M24 170V70l76-40 76 40v100z" fill="#fff" stroke={I} strokeWidth="5" />
          {[26, 46, 66, 86].map((r) => <path key={r} d={`M${100 - r} 170a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" stroke={I} strokeWidth="4" clipPath="inset(0)" />)}
          <circle cx="100" cy="166" r="9" fill={I} />
        </g>
      );
    case "rack":
      return (
        <g>
          <rect x="50" y="24" width="100" height="152" rx="5" fill={I} />
          {range(6).map((i) => <g key={i}><rect x="60" y={36 + i * 22} width="80" height="16" rx="2" fill="#fff" />{range(3).map((j) => <circle key={j} cx={70 + j * 11} cy={44 + i * 22} r="3" fill={I} />)}<rect x="106" y={41 + i * 22} width={12 + ((i * 7) % 4) * 5} height="6" fill={I} /></g>)}
        </g>
      );
    case "training":
      return (
        <g>
          <circle cx="60" cy="58" r="18" fill={I} /><path d="M30 130c0-34 12-46 30-46s30 12 30 46z" fill={I} />
          <circle cx="142" cy="66" r="15" fill="#fff" stroke={I} strokeWidth="5" /><path d="M118 130c0-28 9-38 24-38s24 10 24 38z" fill="#fff" stroke={I} strokeWidth="5" />
          <path d="M22 130h156l6 34H16z" fill={I} />
          {range(9).map((i) => <rect key={i} x={34 + i * 16} y={138 + ((i * 5) % 4) * 3} width="7" height="9" rx="1" fill="#fff" />)}
        </g>
      );
    default:
      return (
        <g>
          <rect x="82" y="26" width="36" height="76" rx="18" fill={I} />
          <path d="M66 74v12a34 34 0 0 0 68 0V74M100 120v44M72 168h56" fill="none" stroke={I} strokeWidth="6" />
          {range(5).map((i) => <path key={i} d={`M90 ${42 + i * 9}h20`} stroke="#fff" strokeWidth="3" />)}
          <path d="M42 60c-10 16-10 34 0 50M158 60c10 16 10 34 0 50" fill="none" stroke={I} strokeWidth="5" />
        </g>
      );
  }
}

/** Portada generada para sonidos: cada pack tiene su propia onda circular. */
function Cover({ seed }: { seed: string }) {
  let h = 7;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = 2 + (h % 5), b = 5 + ((h >> 4) % 7), n = 64;
  return (
    <g>
      <rect width="200" height="200" fill={I} />
      {range(n).map((i) => {
        const t = (i / n) * Math.PI * 2;
        const len = 14 + 20 * Math.abs(Math.sin(a * t) * Math.cos(b * t * 0.5));
        const f = (r: number, fn: (x: number) => number) => (100 + r * fn(t)).toFixed(1);
        return <line key={i} x1={f(38, Math.cos)} y1={f(38, Math.sin)} x2={f(38 + len, Math.cos)} y2={f(38 + len, Math.sin)} stroke={i % 4 === h % 4 ? "#ffc931" : "#ff9cc6"} strokeWidth="4" strokeLinecap="round" />;
      })}
      <circle cx="100" cy="100" r="9" fill="#ff9cc6" />
    </g>
  );
}

/** Foto real si existe; si no, ilustración según el tipo de equipo. */
export function GearArt({ product, className = "" }: { product: Product; className?: string }) {
  if (product.image) {
    return <div className={`relative bg-white ${className}`}><Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain p-4" /></div>;
  }
  const cover = product.art === "cover";
  return (
    <div className={`grid place-items-center overflow-hidden ${cover ? "bg-ink" : LINE_BG[product.line]} ${className}`}>
      <svg viewBox="0 0 200 200" className={cover ? "h-full w-full" : "h-[78%] w-[78%]"} role="img" aria-label={`Ilustración: ${product.name}`}>
        {cover ? <Cover seed={product.slug} /> : <Drawing kind={product.art} />}
      </svg>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <h1 className="text-4xl">Esta página no existe</h1>
      <p className="mt-3 text-lg text-muted">Puede que el producto ya no esté o que el enlace tenga un error.</p>
      <Link href="/tienda" className="btn btn-main mt-7">Ver el catálogo</Link>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <p className="font-mono text-rose-300">404</p>
      <h1 className="mt-2 text-3xl font-bold">Esta página no existe</h1>
      <Link href="/tienda" className="mt-8 inline-block rounded-full border border-white/30 px-8 py-3 font-semibold hover:border-white">
        Ir a la tienda
      </Link>
    </div>
  );
}

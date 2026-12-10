import Link from "next/link";
export default function NotFound() {
  return <main id="main" className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
    <p className="text-5xl font-bold text-shop-blue">404</p><h1 className="mt-4 text-2xl font-bold">Product or page not found</h1><p className="mt-2 text-slate-600">The requested page may not exist.</p><Link href="/" className="mt-6 rounded-lg bg-shop-action px-6 py-3 font-semibold text-white">Back to products</Link>
  </main>;
}

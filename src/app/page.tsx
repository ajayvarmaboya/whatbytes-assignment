import { Suspense } from "react";
import { Catalogue } from "@/components/Catalogue";
export default function Home() {
  return <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-10">
    <Suspense fallback={<div className="min-h-[500px] text-shop-dark">Loading products…</div>}><Catalogue/></Suspense>
  </main>;
}

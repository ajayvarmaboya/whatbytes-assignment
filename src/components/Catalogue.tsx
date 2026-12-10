"use client";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { DEFAULT_FILTERS, readFilters, filterHref, filterProducts, type Filters, MAX_PRICE } from "@/lib/filters";
import { FilterSidebar } from "./FilterSidebar";
import { ProductGrid } from "./ProductGrid";
import { SearchX } from "lucide-react";

export function Catalogue() {
  const params = useSearchParams();
  const filters = readFilters(params);
  const visible = filterProducts(products, filters);
  function update(patch: Partial<Filters>, replace = false) {
    const current = readFilters(new URLSearchParams(window.location.search));
    const href = filterHref({ ...current, ...patch });
    if (href === window.location.pathname + window.location.search) return;
    if (replace) window.history.replaceState(null, "", href);
    else window.history.pushState(null, "", href);
  }
  const showcase = filters.category==="all" && filters.min===0 && filters.max===MAX_PRICE && !filters.query.trim();
  return <div className="grid gap-7 lg:grid-cols-[240px_minmax(0,1fr)]">
    <FilterSidebar filters={filters} update={update}/>
    <section aria-labelledby="listing-title">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h1 id="listing-title" className="text-3xl font-bold tracking-tight text-shop-dark">Product Listing</h1>
        <p className="text-sm text-slate-500" aria-live="polite">{visible.length} {visible.length===1?"product":"products"}</p>
      </div>
      {visible.length ? <ProductGrid products={visible} showcase={showcase}/> : <div className="flex min-h-72 flex-col items-center justify-center rounded-xl bg-white p-8 text-center">
        <SearchX className="mb-4 size-10 text-shop-blue" aria-hidden="true"/>
        <h2 className="text-xl font-semibold">No products found</h2><p className="mt-2 text-slate-600">Try a different search or adjust your filters.</p>
        <button className="mt-5 rounded-lg bg-shop-action px-5 py-3 text-white" onClick={()=>update(DEFAULT_FILTERS)}>Clear filters</button>
      </div>}
    </section>
  </div>;
}

"use client";
import { categories } from "@/data/products";
import { MAX_PRICE, DEFAULT_FILTERS, type Filters, type CategoryFilter } from "@/lib/filters";

function CategoryOptions({ value, onChange, name }: {value:CategoryFilter; onChange:(category:CategoryFilter)=>void; name:string}) {
  return <fieldset className="space-y-2">
    <legend className="mb-2 font-semibold">Category</legend>
    {categories.map(c => <label key={c.value} className="flex cursor-pointer items-center gap-3 text-sm">
      <input type="radio" className="size-4 accent-shop-action" name={name} checked={value===c.value} onChange={()=>onChange(c.value)} />{c.label}
    </label>)}
  </fieldset>;
}
export function FilterSidebar({filters, update}: {filters: Filters; update:(patch:Partial<Filters>, replace?:boolean)=>void}) {
  return <aside className="space-y-5" aria-label="Product filters">
    <section className="rounded-xl bg-shop-blue p-5 text-white shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-2"><h2 className="text-xl font-bold">Filters</h2><button type="button" onClick={()=>update(DEFAULT_FILTERS)} className="text-xs underline underline-offset-4">Reset</button></div>
      <CategoryOptions value={filters.category} onChange={category=>update({category})} name="category" />
      <fieldset className="mt-6">
        <legend className="mb-3 font-semibold">Price</legend>
        <div className="relative h-5">
          <div className="absolute inset-x-0 top-2 h-1.5 rounded-full bg-blue-300/60"/>
          <div className="absolute top-2 h-1.5 rounded-full bg-white" style={{left:`${filters.min/MAX_PRICE*100}%`,right:`${100-filters.max/MAX_PRICE*100}%`}}/>
          <input aria-label="Minimum price" type="range" min={0} max={MAX_PRICE} step={1} value={filters.min} onChange={e=>update({min:Math.min(Number(e.target.value),filters.max)},true)} className="dual-range absolute inset-x-0 top-0 w-full" />
          <input aria-label="Maximum price" type="range" min={0} max={MAX_PRICE} step={1} value={filters.max} onChange={e=>update({max:Math.max(Number(e.target.value),filters.min)},true)} className="dual-range absolute inset-x-0 top-0 w-full" />
        </div>
        <div className="flex justify-between text-sm tabular-nums"><span>${filters.min}</span><span>${filters.max}</span></div>
      </fieldset>
    </section>
    <section className="hidden rounded-lg bg-white p-5 shadow-sm lg:block">
      <CategoryOptions value={filters.category} onChange={category=>update({category})} name="quick-category"/>
      <label className="mt-6 block font-semibold" htmlFor="max-price">Maximum price</label>
      <input id="max-price" className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-2" type="number" min={filters.min} max={MAX_PRICE} value={filters.max} onChange={e=>update({max:Math.min(MAX_PRICE,Math.max(filters.min,Number(e.target.value)))},true)} />
    </section>
  </aside>;
}

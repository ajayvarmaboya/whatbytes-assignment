import { categories, type Product } from "../data/products";

export const MAX_PRICE = 1000;
export type CategoryFilter = (typeof categories)[number]["value"];
export type Filters = { category: CategoryFilter; min: number; max: number; query: string };
export const DEFAULT_FILTERS: Filters = { category:"all", min:0, max:MAX_PRICE, query:"" };
const clamp = (n: number) => Math.min(MAX_PRICE, Math.max(0, n));

export function readFilters(params: Pick<URLSearchParams,"get">): Filters {
  const rawCategory = params.get("category");
  const category = categories.find(item => item.value === rawCategory)?.value ?? "all";
  const range = /^(\d+)-(\d+)$/.exec(params.get("price") ?? "");
  const a = range ? clamp(Number(range[1])) : 0;
  const b = range ? clamp(Number(range[2])) : MAX_PRICE;
  return { category, min: Math.min(a,b), max: Math.max(a,b), query: params.get("q") ?? "" };
}

export function filterProducts(products: Product[], filters: Filters) {
  const query = filters.query.trim().toLowerCase();
  return products.filter(product =>
    (filters.category === "all" || product.category === filters.category) &&
    product.price >= filters.min && product.price <= filters.max &&
    (!query || `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(query))
  );
}

export function filterHref(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.min !== 0 || filters.max !== MAX_PRICE) params.set("price", `${filters.min}-${filters.max}`);
  if (filters.query) params.set("q", filters.query);
  const qs = params.toString();
  return qs ? `/?${qs}` : "/";
}

import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, showcase = false }: { products: Product[]; showcase?: boolean }) {
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {products.map(product => <ProductCard key={product.id} product={product} featured={showcase && product.id === "smartphone"} />)}
  </div>;
}

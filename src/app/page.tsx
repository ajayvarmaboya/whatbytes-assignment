import { products } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
export default function Home() {
  return <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-10"><h1 className="mb-5 text-3xl font-bold text-shop-dark">Product Listing</h1><ProductGrid products={products} showcase /></main>;
}

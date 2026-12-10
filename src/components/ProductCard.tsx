import Image from "next/image";
import Link from "next/link";
import { money, type Product } from "@/data/products";

export function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return (
    <article className={`group min-w-0 rounded-lg bg-white p-3 shadow-sm ${featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1fr_1fr] lg:gap-4" : "flex flex-col"}`}>
      <Link href={`/product/${product.id}`} className={`relative block overflow-hidden rounded-md bg-white ${featured ? "aspect-square lg:aspect-auto lg:min-h-64" : "aspect-[4/3]"}`}>
        <Image src={product.image} alt={product.title} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 40vw, 240px" className="object-contain transition-transform duration-300 group-hover:scale-105" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col pt-2">
        <Link href={`/product/${product.id}`} className={`font-semibold leading-snug hover:underline ${featured ? "text-lg lg:text-2xl" : "text-base"}`}>{product.title}</Link>
        <p className="mb-2 mt-1 text-lg font-semibold">{money(product.price)}</p>
        {featured && <div className="mb-3 hidden text-sm leading-relaxed lg:block"><p className="mb-2 text-shop-blue" aria-label={`${product.rating} out of 5 stars`}>★★★★☆</p><p>{product.description}</p><p className="mt-3 font-medium">Category</p><p className="capitalize">{product.category}</p></div>}
        <Link href={`/product/${product.id}`} className="mt-auto rounded-lg bg-shop-action px-3 py-2 text-center font-semibold text-white hover:bg-shop-dark">View product</Link>
      </div>
    </article>
  );
}

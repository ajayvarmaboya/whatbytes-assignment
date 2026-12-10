import { ProductPurchase } from "@/components/ProductPurchase";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronLeft, Star } from "lucide-react";
import { getProduct, money, products } from "@/data/products";

type Props = {params: Promise<{id:string}>};
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(product => ({id:product.id}));
}
export async function generateMetadata({params}:Props): Promise<Metadata> {
  const product = getProduct((await params).id);
  return product ? {title:product.title,description:product.description} : {title:"Product not found"};
}
export default async function ProductPage({params}:Props) {
  const product = getProduct((await params).id);
  if(!product) notFound();
  return <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-10">
    <Link href="/" className="mb-6 inline-flex items-center gap-1 font-medium text-shop-blue hover:underline"><ChevronLeft size={18}/>Back to products</Link>
    <article className="grid gap-8 rounded-xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-10">
      <div className="relative aspect-square min-w-0 rounded-lg bg-white">
        <Image src={product.image} alt={product.title} fill sizes="(max-width: 768px) 90vw, 45vw" className="object-contain" priority/>
      </div>
      <div className="flex flex-col justify-center">
        <h1 className="text-3xl font-bold tracking-tight text-shop-dark md:text-4xl">{product.title}</h1>
        <p className="mt-4 text-3xl font-semibold">{money(product.price)}</p>
        <div className="my-4 flex items-center gap-1 text-shop-blue" aria-label={`${product.rating} out of 5 stars`}>
          {Array.from({length:5},(_,i)=><Star key={i} size={18} fill={i<Math.round(product.rating)?"currentColor":"none"} aria-hidden="true"/>)}<span className="ml-2 text-sm text-slate-600">{product.rating}/5</span>
        </div>
        <p className="mb-6 text-base leading-relaxed text-slate-700">{product.description}</p>
        <p className="font-semibold">Category</p><p className="mb-6 mt-1 capitalize text-slate-700">{product.category}</p>
        <ProductPurchase productId={product.id}/>
      </div>
    </article>
  </main>;
}

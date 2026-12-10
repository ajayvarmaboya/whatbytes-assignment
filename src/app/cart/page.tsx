"use client";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ShoppingBag, Trash2 } from "lucide-react";
import { getProduct,money } from "@/data/products";
import { cartCount,cartTotal,useCartStore } from "@/store/cartStore";
import { QuantitySelector } from "@/components/QuantitySelector";
export default function CartPage(){
  const {lines,ready,update,remove}=useCartStore();
  return <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-10">
    <Link href="/" className="mb-6 inline-flex items-center gap-1 font-medium text-shop-blue hover:underline"><ChevronLeft size={18}/>Continue shopping</Link>
    <h1 className="mb-6 text-3xl font-bold text-shop-dark">Shopping Cart</h1>
    {!ready?<p role="status" className="rounded-lg bg-white p-8">Loading cart…</p>:lines.length===0?<div className="flex flex-col items-center justify-center rounded-xl bg-white p-12 text-center">
      <ShoppingBag className="mb-5 size-12 text-shop-blue" aria-hidden="true"/><h2 className="text-xl font-semibold">Your cart is empty</h2><p className="mt-2 text-slate-600">Add your favorite products to get started.</p><Link href="/" className="mt-5 rounded-lg bg-shop-action px-5 py-3 font-semibold text-white">Browse products</Link>
    </div>:<div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section aria-label="Cart items" className="divide-y divide-slate-200 rounded-xl bg-white p-4 shadow-sm sm:p-6">
        {lines.map(line=>{
          const product=getProduct(line.productId);
          if(!product)return null;
          return <article key={line.productId} className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0 sm:flex-nowrap">
            <Link href={`/product/${product.id}`} className="relative size-24 shrink-0"><Image src={product.image} alt={product.title} fill sizes="96px" className="object-contain"/></Link>
            <div className="min-w-0 flex-1"><Link href={`/product/${product.id}`} className="font-semibold hover:underline">{product.title}</Link><p className="mt-1 text-sm text-slate-600">{money(product.price)} each</p><div className="mt-3"><QuantitySelector label={`Quantity for ${product.title}`} value={line.quantity} onChange={quantity=>update(line.productId,quantity)}/></div></div>
            <div className="ml-auto flex shrink-0 flex-col items-end gap-4"><p className="font-bold">{money(product.price*line.quantity)}</p><button type="button" onClick={()=>remove(line.productId)} aria-label={`Remove ${product.title}`} className="flex items-center gap-1 text-sm text-red-700 hover:underline"><Trash2 size={16}/>Remove</button></div>
          </article>;
        })}
      </section>
      <aside className="rounded-xl bg-white p-6 shadow-sm"><h2 className="mb-5 text-xl font-bold">Price Summary</h2><div className="space-y-3"><div className="flex justify-between"><span>Items</span><span>{cartCount(lines)}</span></div><div className="flex justify-between"><span>Subtotal</span><span>{money(cartTotal(lines))}</span></div><div className="flex justify-between"><span>Shipping</span><span>Free</span></div></div><div className="mt-5 flex justify-between border-t border-slate-200 pt-4 text-xl font-bold"><span>Total</span><span aria-live="polite">{money(cartTotal(lines))}</span></div><p className="mt-4 text-sm text-slate-500">Demo cart — no payment is collected.</p></aside>
    </div>}
  </main>;
}

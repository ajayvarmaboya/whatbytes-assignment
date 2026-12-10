"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { cartCount,useCartStore } from "@/store/cartStore";
export function CartLink(){
  const count=useCartStore(state=>cartCount(state.lines));
  return <Link href="/cart" className="inline-flex items-center justify-center gap-2 rounded-lg bg-shop-dark px-4 py-3 text-sm font-semibold hover:bg-blue-950" aria-label={`Cart, ${count} items`}>
    <ShoppingCart size={18} aria-hidden="true"/><span>Cart</span><span className="flex min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-shop-dark">{count}</span>
  </Link>;
}

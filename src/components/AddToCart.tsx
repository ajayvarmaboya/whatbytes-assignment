"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export function AddToCart({productId,quantity=1}: {productId:string;quantity?:number}) {
  const add=useCartStore(state=>state.add);
  const ready=useCartStore(state=>state.ready);
  const [added,setAdded]=useState(false);
  return <div className="mt-auto">
    <button type="button" disabled={!ready} onClick={()=>{add(productId,quantity);setAdded(true);}} className="flex w-full items-center justify-center gap-2 rounded-lg bg-shop-action px-3 py-2.5 text-center font-semibold text-white hover:bg-shop-dark disabled:opacity-60">
      {added && <Check size={17} aria-hidden="true"/>}Add to Cart
    </button>
    <span role="status" className="sr-only">{added?"Added to cart":""}</span>
  </div>;
}

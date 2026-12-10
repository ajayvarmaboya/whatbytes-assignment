"use client";
import { useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
export function CartHydration() {
  useEffect(()=>{
    try { Promise.resolve(useCartStore.persist.rehydrate()).finally(()=>useCartStore.getState().setReady()); }
    catch { useCartStore.getState().setReady(); }
  },[]);
  return null;
}

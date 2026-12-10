"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct } from "@/data/products";

export type CartLine = {productId:string;quantity:number};
export const MAX_QUANTITY = 99;
type CartStore = {
  lines:CartLine[];
  ready:boolean;
  setReady:()=>void;
  add:(productId:string,quantity?:number)=>void;
  update:(productId:string,quantity:number)=>void;
  remove:(productId:string)=>void;
};
const validQuantity = (q:number) => Number.isFinite(q) ? Math.max(1,Math.min(MAX_QUANTITY,Math.trunc(q))) : 1;

export const useCartStore = create<CartStore>()(persist(
  set=>({
    lines:[],ready:false,setReady:()=>set({ready:true}),
    add:(productId,quantity=1)=>set(state=>{
      if(!getProduct(productId))return state;
      const line=state.lines.find(item=>item.productId===productId);
      return {lines:line ? state.lines.map(item=>item.productId===productId?{...item,quantity:validQuantity(item.quantity+validQuantity(quantity))}:item) : [...state.lines,{productId,quantity:validQuantity(quantity)}]};
    }),
    update:(productId,quantity)=>set(state=>({lines:state.lines.map(item=>item.productId===productId?{...item,quantity:validQuantity(quantity)}:item)})),
    remove:productId=>set(state=>({lines:state.lines.filter(item=>item.productId!==productId)})),
  }),
  {name:"whatbytes-cart-v1",skipHydration:true,partialize:state=>({lines:state.lines}),
    merge:(persisted,current)=>{
      const raw=(persisted as {lines?:unknown})?.lines;
      const lines:CartLine[]=[];
      if(Array.isArray(raw)) for(const line of raw) {
        if(typeof line?.productId==="string" && getProduct(line.productId) && typeof line.quantity==="number" && !lines.some(item=>item.productId===line.productId)) lines.push({productId:line.productId,quantity:validQuantity(line.quantity)});
      }
      return {...current,lines};
    }
  }
));
export const cartCount=(lines:CartLine[])=>lines.reduce((sum,line)=>sum+line.quantity,0);
export const cartTotal=(lines:CartLine[])=>lines.reduce((sum,line)=>sum+(getProduct(line.productId)?.price??0)*line.quantity,0);

"use client";
import { Minus,Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/store/cartStore";
export function QuantitySelector({value,onChange,label="Quantity"}:{value:number;onChange:(value:number)=>void;label?:string}) {
  return <div className="inline-flex w-fit items-center rounded-md border border-slate-300" role="group" aria-label={label}>
    <button type="button" aria-label={`Decrease ${label.toLowerCase()}`} disabled={value<=1} onClick={()=>onChange(value-1)} className="p-3 text-shop-dark hover:bg-slate-100 disabled:opacity-30"><Minus size={16}/></button>
    <span className="min-w-10 text-center font-medium tabular-nums">{value}</span>
    <button type="button" aria-label={`Increase ${label.toLowerCase()}`} disabled={value>=MAX_QUANTITY} onClick={()=>onChange(value+1)} className="p-3 text-shop-dark hover:bg-slate-100 disabled:opacity-30"><Plus size={16}/></button>
  </div>;
}

"use client";
import { useState } from "react";
import { QuantitySelector } from "./QuantitySelector";
import { AddToCart } from "./AddToCart";
export function ProductPurchase({productId}:{productId:string}){
  const [quantity,setQuantity]=useState(1);
  return <div className="space-y-4"><p className="font-semibold">Quantity</p><QuantitySelector value={quantity} onChange={setQuantity}/><AddToCart productId={productId} quantity={quantity}/></div>;
}

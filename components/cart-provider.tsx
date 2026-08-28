"use client";
import { Product } from "@/lib/types";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
type CartContext = { items: Product[]; add: (p: Product) => void; remove: (id: string) => void; clear: () => void; total: number; };
const Cart = createContext<CartContext | undefined>(undefined);
export function CartProvider({ children }: { children: React.ReactNode }) { const [items,setItems]=useState<Product[]>([]); const [ready,setReady]=useState(false); useEffect(()=>{ try { setItems(JSON.parse(localStorage.getItem("faltu-cart")||"[]")); } catch {} setReady(true); },[]); useEffect(()=>{if(ready)localStorage.setItem("faltu-cart",JSON.stringify(items));},[items,ready]); const value=useMemo(()=>({items,add:(p:Product)=>setItems(x=>x.some(i=>i.id===p.id)?x:[...x,p]),remove:(id:string)=>setItems(x=>x.filter(i=>i.id!==id)),clear:()=>setItems([]),total:items.reduce((s,p)=>s+p.price,0)}),[items]); return <Cart.Provider value={value}>{children}</Cart.Provider>; }
export const useCart=()=>{const c=useContext(Cart);if(!c)throw new Error("useCart must be used inside CartProvider");return c};

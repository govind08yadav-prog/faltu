"use client";
import { useEffect, useState } from "react";
import { items as fallbackItems } from "@/data/products";
import { FaltuItem } from "@/lib/types";

export function useCatalogItems() { const [items,setItems]=useState<FaltuItem[]>(fallbackItems); useEffect(()=>{let active=true; fetch("/api/products").then(r=>r.ok?r.json():Promise.reject()).then((data:FaltuItem[])=>{if(active&&data.length)setItems(data)}).catch(()=>{}); return()=>{active=false};},[]); return items; }

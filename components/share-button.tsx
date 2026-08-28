"use client";
import { trackEvent } from "@/lib/analytics";
export function ShareButton({text}:{text:string}){return <button className="button" onClick={async()=>{trackEvent("share_faltu_score");try{if(navigator.share) await navigator.share({title:"My Faltu Score",text});else {await navigator.clipboard.writeText(text);alert("Faltu result copied to clipboard!")}}catch{}}}>Share my Faltu ✦</button>}

'use client';
import {createContext,useContext,useEffect,useState, type ReactNode} from 'react';
import {artworks} from '@/lib/site';
const valid = new Set(artworks.filter(a=>typeof a.priceUsd==='number').map(a=>a.id));
const storageKey='bhl-artwork-cart-v1';
type Cart={ids:string[];ready:boolean;add:(id:string)=>void;remove:(id:string)=>void;clear:()=>void};
const Context=createContext<Cart|null>(null);
export function CartProvider({children}:{children:ReactNode}){
 const [ids,setIds]=useState<string[]>([]);
 const [ready,setReady]=useState(false);
 useEffect(()=>{try{const stored:unknown=JSON.parse(localStorage.getItem(storageKey)??'[]');if(Array.isArray(stored))setIds([...new Set(stored.filter((id):id is string=>typeof id==='string'&&valid.has(id)))]);}catch{}setReady(true);},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(storageKey,JSON.stringify(ids));}catch{}},[ids,ready]);
 return <Context.Provider value={{ids,ready,add:(id)=>{if(valid.has(id))setIds(old=>old.includes(id)?old:[...old,id]);},remove:(id)=>setIds(old=>old.filter(x=>x!==id)),clear:()=>setIds([])}}>{children}</Context.Provider>;
}
export function useCart(){const cart=useContext(Context);if(!cart)throw new Error('CartProvider is required');return cart;}
export function CartLink(){const {ids,ready}=useCart();return <a className="header-cta cart-header-link" href="/cart">Cart{ready?' ('+ids.length+')':''}</a>;}

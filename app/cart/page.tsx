'use client';
import {useEffect,useState,useRef} from 'react';
import Link from 'next/link';
import {useCart} from '@/components/CartProvider';
import {artworks} from '@/lib/site';
import {shippingStates} from '@/lib/checkoutCatalog';
const fmt=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
export default function CartPage(){
 const {ids,ready,remove}=useCart();
 const cart=ids.flatMap(id=>{const a=artworks.find(x=>x.id===id);return a&&a.priceUsd!==undefined?[a]:[];});
 const subtotal=cart.reduce((sum,a)=>sum+(a.priceUsd??0),0);
 const [state,setState]=useState('');
 const [enabled,setEnabled]=useState(false);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [returned,setReturned]=useState(false);
 const key=useRef<string|null>(null);
 useEffect(()=>{setReturned(new URLSearchParams(window.location.search).has('checkout'));fetch('/api/checkout',{cache:'no-store'}).then(r=>r.json()).then(x=>setEnabled(x.enabled===true)).catch(()=>{});},[]);
 useEffect(()=>{key.current=null;},[ids.join(','),state]);
 async function checkout(){
  if(!enabled||busy||!state||!cart.length)return;setBusy(true);setError('');
  try{key.current??=crypto.randomUUID();const res=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids,state,attempt:key.current})});const data=await res.json();if(!res.ok||typeof data.url!=='string')throw new Error(data.error||'Checkout is unavailable. Please try again.');const url=new URL(data.url);if(url.protocol!=='https:'||url.hostname!=='checkout.stripe.com')throw new Error('Invalid checkout response.');window.location.assign(url.href);}
  catch(e){setError(e instanceof Error?e.message:'Checkout is unavailable.');setBusy(false);}
 }
 return <><section className="page-hero cart-hero"><p className="eyebrow">ORIGINAL ARTWORK</p><h1>Your <em>cart.</em></h1><p className="page-lead">Collect the paintings that speak to you.</p></section>
 <section className="section-pad cart-page"><div className="cart-test-banner" role="status"><strong>Payment preview · Test mode only</strong><span>No real payments or orders are processed. Sales tax and bank payouts are not yet active.</span></div>
 {returned&&<p className="cart-test-banner">You have returned from Stripe. Check the Stripe sandbox for the payment status. This does not place a real order.</p>}
 {!ready?<p>Loading your cart…</p>:!cart.length?<div className="cart-empty"><h2>Your cart is empty.</h2><p>Explore the gallery to find an original painting.</p><Link className="button button-dark" href="/gallery">Explore the collection ↗</Link></div>:<div className="cart-layout"><div className="cart-items"><h2>Selected paintings ({cart.length})</h2>{cart.map(a=><article className="cart-item" key={a.id}><img src={a.image} alt={a.alt}/><div><h3>{a.title}</h3><p>{a.medium} · {a.dimensions}</p><p>Original artwork · quantity 1</p><button className="cart-remove" type="button" onClick={()=>remove(a.id)}>Remove</button></div><strong>{fmt(a.priceUsd!)}</strong></article>)}<Link className="under-link" href="/gallery">Continue exploring ↗</Link></div><aside className="cart-summary"><h2>Order summary</h2><dl><div><dt>Subtotal</dt><dd>{fmt(subtotal)}</dd></div><div><dt>Contiguous US shipping</dt><dd>Free</dd></div><div><dt>Sales tax</dt><dd>Not configured</dd></div><div className="cart-total"><dt>Subtotal before tax</dt><dd>{fmt(subtotal)}</dd></div></dl><label htmlFor="shipping-state">Delivery state</label><select id="shipping-state" value={state} onChange={e=>setState(e.target.value)}><option value="">Select a state</option>{shippingStates.map(s=><option key={s} value={s}>{s}</option>)}</select><p className="cart-note">Shipping is available in the 48 contiguous states and Washington, DC. Please contact the artist regarding other locations.</p><button type="button" disabled={!enabled||!state||busy} className="button button-dark cart-checkout" onClick={checkout}>{busy?'Opening Stripe…':'Continue to Stripe test checkout'}</button>{!enabled&&<p className="cart-note">Stripe test credentials must be connected before checkout is available.</p>}{error&&<p role="alert" className="cart-error">{error}</p>}<Link className="under-link" href="/contact#inquiry">Contact the artist about this order ↗</Link></aside></div>}</section></>;
}

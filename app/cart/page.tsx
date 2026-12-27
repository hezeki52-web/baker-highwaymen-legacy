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
 const [mode,setMode]=useState<'live'|'sandbox'|'loading'>('loading');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [notice,setNotice]=useState('');
 const [blocked,setBlocked]=useState<string[]>([]);
 const key=useRef<string|null>(null);
 const returnedHandled=useRef(false);
 const refresh=()=>fetch('/api/checkout',{cache:'no-store'}).then(r=>r.json()).then(x=>{setEnabled(x.enabled===true);setMode(x.mode==='live'?'live':'sandbox');setBlocked(Array.isArray(x.unavailable)?x.unavailable:[]);}).catch(()=>setEnabled(false));
 useEffect(()=>{refresh();},[]);
 useEffect(()=>{key.current=null;},[ids.join(','),state]);
 useEffect(()=>{
  if(!ready||returnedHandled.current)return;
  returnedHandled.current=true;
  const q=new URLSearchParams(window.location.search),order=q.get('order'),session=q.get('session_id');
  if(q.get('checkout')==='canceled'){
   setNotice('Checkout canceled. Your cart is saved.');
   if(order)fetch('/api/checkout/cancel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({order})}).finally(()=>refresh());
   window.history.replaceState(null,'','/cart');return;
  }
  if(q.get('checkout')!=='returned'||!order||!session)return;
  setNotice('Verifying your order with Stripe. Please do not submit another payment.');
  let tries=0,stopped=false,timer:ReturnType<typeof setTimeout>;
  const check=async()=>{if(stopped)return;try{
   const r=await fetch('/api/checkout?'+new URLSearchParams({order,session_id:session}),{cache:'no-store'}),data=await r.json();
   if(data.status==='paid'){
     const bought=Array.isArray(data.ids)?data.ids.filter((x:unknown)=>typeof x==='string'):[];
     for(const id of bought)remove(id);
     setNotice('Payment confirmed. Thank you for collecting original artwork!');window.history.replaceState(null,'','/cart');refresh();return;
   }
   if(data.status==='canceled'||data.status==='expired'){setNotice('This payment was not captured. Please contact the artist if you have questions.');refresh();return;}
   if(data.status==='review'){setNotice('Your order requires artist review. Please do not retry payment; contact the artist.');return;}
  }catch{}
  if(++tries<12)timer=setTimeout(check,2500);else setNotice('We are still verifying your order. Please do not retry payment. Contact the artist for assistance.');
  };
  check();return()=>{stopped=true;clearTimeout(timer);};
 },[ready]);
 async function checkout(){
  if(!enabled||busy||!state||!cart.length)return;setBusy(true);setError('');
  try{key.current??=crypto.randomUUID();const res=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids,state,attempt:key.current})});const data=await res.json();if(!res.ok||typeof data.url!=='string')throw new Error(data.error||'Checkout is unavailable. Please try again.');const url=new URL(data.url);if(url.protocol!=='https:'||url.hostname!=='checkout.stripe.com')throw new Error('Invalid checkout response.');window.location.assign(url.href);}
  catch(e){setError(e instanceof Error?e.message:'Checkout is unavailable.');setBusy(false);refresh();}
 }
 return <><section className="page-hero cart-hero"><p className="eyebrow">ORIGINAL ARTWORK</p><h1>Your <em>cart.</em></h1><p className="page-lead">Collect the paintings that speak to you.</p></section>
 <section className="section-pad cart-page">
 {mode==='sandbox'&&<div className="cart-test-banner" role="status"><strong>Payment preview · Test mode only</strong><span>No real payments or orders are processed in this preview.</span></div>}
 {mode==='live'&&!enabled&&<div className="cart-test-banner" role="status"><strong>Online purchasing coming soon</strong><span>Save your selections or contact the artist directly about available paintings.</span></div>}
 {notice&&<p className="cart-test-banner" role="status">{notice}</p>}
 {!ready?<p>Loading your cart…</p>:!cart.length?<div className="cart-empty"><h2>Your cart is empty.</h2><p>Explore the gallery to find an original painting.</p><Link className="button button-dark" href="/gallery">Explore the collection ↗</Link></div>:<div className="cart-layout"><div className="cart-items"><h2>Selected paintings ({cart.length})</h2>{cart.map(a=><article className="cart-item" key={a.id}><img src={a.image} alt={a.alt}/><div><h3>{a.title}</h3><p>{a.medium} · {a.dimensions}</p><p>Original artwork · quantity 1</p>{blocked.includes(a.id)&&<p className="cart-error">Currently reserved or sold</p>}<button className="cart-remove" type="button" onClick={()=>remove(a.id)}>Remove</button></div><strong>{fmt(a.priceUsd!)}</strong></article>)}<Link className="under-link" href="/gallery">Continue exploring ↗</Link></div><aside className="cart-summary"><h2>Order summary</h2><dl><div><dt>Subtotal</dt><dd>{fmt(subtotal)}</dd></div><div><dt>Contiguous US shipping</dt><dd>Free</dd></div><div><dt>Sales tax</dt><dd>{mode==='sandbox'?'Not charged in test mode':'Calculated at checkout'}</dd></div><div className="cart-total"><dt>Subtotal before tax</dt><dd>{fmt(subtotal)}</dd></div></dl><label htmlFor="shipping-state">Delivery state</label><select id="shipping-state" value={state} onChange={e=>setState(e.target.value)}><option value="">Select a state</option>{shippingStates.map(s=><option key={s} value={s}>{s}</option>)}</select><p className="cart-note">Free shipping is limited to the 48 contiguous states and Washington, DC. Contact the artist regarding other destinations. Stripe may place a temporary card authorization; payment is captured only after the delivery address and order are verified.</p><button type="button" disabled={!enabled||!state||busy||notice.startsWith('Verifying')||notice.includes('do not retry')} className="button button-dark cart-checkout" onClick={checkout}>{busy?'Opening Stripe…':mode==='sandbox'?'Continue to Stripe test checkout':'Continue to secure checkout'}</button>{!enabled&&<p className="cart-note">{mode==='sandbox'?'Test checkout is not connected yet.':'Online checkout is not available yet. Contact the artist to inquire.'}</p>}{error&&<p role="alert" className="cart-error">{error}</p>}<Link className="under-link" href="/contact#inquiry">Contact the artist about this order ↗</Link></aside></div>}</section></>;
}

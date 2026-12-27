import {NextRequest,NextResponse} from 'next/server';
import Stripe from 'stripe';
import {catalogItems,states,validatedArtworkIds} from '@/lib/checkoutCatalog';
import {checkoutEnabled,isLive,mode,originAllowed,stripeClient} from '@/lib/checkoutServer';
import {mutateLedger,readLedger} from '@/lib/orderLedger';
import {reserve,attach,unavailable,type Order} from '@/lib/orderState';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'no-store'};
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers});
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export async function GET(req:NextRequest){
 const enabled=checkoutEnabled(),orderId=req.nextUrl.searchParams.get('order'),sessionId=req.nextUrl.searchParams.get('session_id');
 if(orderId||sessionId){
  if(!orderId||!uuid.test(orderId)||!sessionId||!/^cs_(test|live)_[a-zA-Z0-9]+$/.test(sessionId))return reply({error:'Invalid order reference'},400);
  try{const {ledger}=await readLedger(isLive);const o=ledger.orders[orderId];if(!o||o.sessionId!==sessionId)return reply({status:'pending'});return reply({status:o.status,ids:o.status==='paid'?o.items.map(i=>i.id):[]});}catch{return reply({status:'pending'},503);}
 }
 try{
   const {ledger}=await readLedger(isLive);
   return reply({enabled,mode,unavailable:unavailable(ledger)});
 }catch{return reply({enabled:false,mode,unavailable:[]});}
}
export async function POST(req:NextRequest){
 if(!checkoutEnabled())return reply({error:'Online checkout is not yet available. Please contact the artist.'},503);
 const origin=req.nextUrl.origin;
 if(!originAllowed(origin)||req.headers.get('origin')!==origin||!req.headers.get('content-type')?.includes('application/json'))return reply({error:'Invalid request origin.'},403);
 let body:unknown;try{body=await req.json();}catch{return reply({error:'Invalid cart.'},400);}
 if(!body||typeof body!=='object')return reply({error:'Invalid cart.'},400);
 const {ids,state,attempt}=body as Record<string,unknown>;
 const validated=validatedArtworkIds(ids);
 if(!validated||typeof state!=='string'||!states.has(state)||typeof attempt!=='string'||!uuid.test(attempt))return reply({error:'Choose available artwork and a contiguous US shipping state.'},400);
 let order:Order;
 try{
  const items=catalogItems([...validated].sort(),isLive),now=Math.floor(Date.now()/1000);
  // All artwork locks are committed in one conditional write before Stripe is contacted.
  order=await mutateLedger(isLive,l=>reserve(l,{id:attempt,items,state,origin,created:now,expires:now+36*60,status:'creating'}));
 }catch(e){
  const m=e instanceof Error?e.message:'';
  if(m==='UNAVAILABLE')return reply({error:'One or more originals are reserved or sold. Refresh your cart or contact the artist.'},409);
  if(m==='ATTEMPT_CONFLICT')return reply({error:'Checkout attempt changed. Please refresh and try again.'},409);
  return reply({error:'Inventory is temporarily unavailable. Please try again.'},503);
 }
 if(order.status!=='creating'&&order.status!=='open')return reply({error:'This checkout is no longer available. Start a new checkout.'},409);
 try{
  const stripe=stripeClient();
  // Any ambiguous create failure retains the reservation. Only a verified terminal Stripe event releases it.
  let session:Stripe.Checkout.Session;
  if(order.sessionId)session=await stripe.checkout.sessions.retrieve(order.sessionId);
  else{
   session=await stripe.checkout.sessions.create({
    mode:'payment',allowed_payment_method_types:['card'],line_items:order.items.map(i=>({price:i.price,quantity:1})),
    shipping_address_collection:{allowed_countries:['US']},
    shipping_options:[{shipping_rate_data:{type:'fixed_amount',display_name:'Free contiguous US shipping',fixed_amount:{amount:0,currency:'usd'}}}],
    payment_intent_data:{capture_method:'manual',metadata:{bhl_order:order.id,bhl_mode:mode}},
    automatic_tax:{enabled:isLive},adaptive_pricing:{enabled:false},
    expires_at:order.expires,
    success_url:origin+'/cart?checkout=returned&order='+order.id+'&session_id={CHECKOUT_SESSION_ID}',
    cancel_url:origin+'/cart?checkout=canceled&order='+order.id,
    integration_identifier:'gallery_hosted_krnvqzmp',
    metadata:{bhl_order:order.id,bhl_mode:mode,artworks:order.items.map(i=>i.id).join(',')}
   },{idempotencyKey:'bhl-'+mode+'-'+order.id});
  }
  if(session.livemode!==isLive||session.metadata?.bhl_order!==order.id||!session.url||session.status!=='open')return reply({error:'This checkout is not available.'},409);
  const url=new URL(session.url);if(url.protocol!=='https:'||url.hostname!=='checkout.stripe.com')throw new Error('Invalid Stripe URL');
  await mutateLedger(isLive,l=>attach(l,order.id,session.id));
  return reply({url:session.url});
 }catch(e){console.error('BHL checkout creation failed',e instanceof Stripe.errors.StripeError?e.code??e.type:'internal');return reply({error:'Checkout could not be opened. Try again or contact the artist. Your card has not been submitted.'},502);}
}

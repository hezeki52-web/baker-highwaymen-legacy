import 'server-only';
import Stripe from 'stripe';
import {states} from './checkoutCatalog';
import {mutateLedger,readLedger} from './orderLedger';
import {attach,transition,shippingEligible,type Order} from './orderState';

const live=process.env.VERCEL_ENV==='production';
export const mode=live?'live':'sandbox';
export const isLive=live;
function candidateKey(){
 const k=live?process.env.STRIPE_SECRET_KEY:(process.env.STRIPE_SANDBOX_RESTRICTED_KEY||process.env.STRIPE_SECRET_KEY);
 return k&&new RegExp('^(sk|rk)_'+(live?'live':'test')+'_').test(k)?k:null;
}
export function stripeClient(){const k=candidateKey();if(!k)throw new Error('Stripe credentials not configured');return new Stripe(k,{apiVersion:'2026-12-16.endive',maxNetworkRetries:2});}
export function signingSecret(){const s=process.env.STRIPE_WEBHOOK_SECRET;return s?.startsWith('whsec_')?s:null;}
export function checkoutEnabled(){return Boolean(candidateKey()&&signingSecret()&&process.env.BLOB_READ_WRITE_TOKEN&&(live?process.env.BHL_CHECKOUT_ENABLED==='true'&&process.env.BHL_TAX_READY==='true':process.env.BHL_SANDBOX_CHECKOUT_ENABLED==='true'));}
export function originAllowed(origin:string){
 if(live)return origin==='https://baker-highwaymen-legacy.vercel.app'||origin==='https://www.thebakerhighwaymenlegacy.com';
 try{const url=new URL(origin);return url.protocol==='https:'&&[process.env.VERCEL_URL,process.env.VERCEL_BRANCH_URL].includes(url.hostname);}catch{return false;}
}
export async function linkSession(session:Stripe.Checkout.Session){
 const id=session.metadata?.bhl_order;
 if(!id||session.livemode!==live||session.metadata?.bhl_mode!==mode)return null;
 const {ledger}=await readLedger(live);const order=ledger.orders[id];
 if(!order)return null;
 if(order.sessionId&&session.id!==order.sessionId)throw new Error('Reservation session mismatch');
 return mutateLedger(live,l=>attach(l,id,session.id));
}
export async function settleSession(stripe:Stripe,sessionId:string){
 const session=await stripe.checkout.sessions.retrieve(sessionId);
 const order=await linkSession(session);
 if(!order)return;
 if(order.status==='paid'||order.status==='expired'||order.status==='canceled')return;
 const piId=typeof session.payment_intent==='string'?session.payment_intent:session.payment_intent?.id;
 if(session.status==='expired'){
   if(!piId){await mutateLedger(live,l=>transition(l,order.id,session.id,'expired'));return;}
   const pi=await stripe.paymentIntents.retrieve(piId);
   if(pi.status==='canceled'||pi.status==='requires_payment_method'){await mutateLedger(live,l=>transition(l,order.id,session.id,'expired'));return;}
   await mutateLedger(live,l=>transition(l,order.id,session.id,'review'));return;
 }
 if(session.status!=='complete'||!piId)return;
 const pi=await stripe.paymentIntents.retrieve(piId);
 if(pi.metadata.bhl_order!==order.id||pi.livemode!==live||pi.currency!=='usd')throw new Error('Payment identity mismatch');
 if(pi.status==='canceled'){await mutateLedger(live,l=>transition(l,order.id,session.id,'canceled'));return;}
 const items=await stripe.checkout.sessions.listLineItems(session.id,{limit:100});
 const expected=order.items.reduce((n,i)=>n+i.cents,0);
 const exact=!items.has_more&&items.data.length===order.items.length&&order.items.every(i=>items.data.filter(line=>line.price?.id===i.price&&line.quantity===1&&line.amount_subtotal===i.cents).length===1);
 const eligible=shippingEligible(session.collected_information?.shipping_details?.address,states);
 const totalValid=session.currency==='usd'&&session.amount_subtotal===expected&&session.total_details?.amount_shipping===0&&session.total_details?.amount_discount===0&&session.amount_total===pi.amount&&session.amount_total===expected+(session.total_details?.amount_tax??0);
 const taxValid=!live||(session.automatic_tax.enabled&&session.automatic_tax.status==='complete');
 if(!eligible||!exact||!totalValid||!taxValid){
   // Never capture an ineligible order. Cancel the authorization, not a captured payment.
   if(pi.status==='requires_capture'){
     const canceled=await stripe.paymentIntents.cancel(pi.id,{cancellation_reason:'requested_by_customer'},{idempotencyKey:'bhl-release-'+order.id});
     if(canceled.status==='canceled'){await mutateLedger(live,l=>transition(l,order.id,session.id,'canceled'));return;}
   }
   await mutateLedger(live,l=>transition(l,order.id,session.id,'review'));return;
 }
 if(pi.status==='requires_capture'){
   if(pi.amount_capturable!==session.amount_total)throw new Error('Authorization amount mismatch');
   const captured=await stripe.paymentIntents.capture(pi.id,{}, {idempotencyKey:'bhl-capture-'+order.id});
   if(captured.status==='succeeded'&&captured.amount_received===session.amount_total){await mutateLedger(live,l=>transition(l,order.id,session.id,'paid'));return;}
   throw new Error('Capture pending; Stripe will retry webhook');
 }
 if(pi.status==='succeeded'&&pi.amount_received===session.amount_total){await mutateLedger(live,l=>transition(l,order.id,session.id,'paid'));return;}
 throw new Error('Payment awaiting confirmation');
}
export async function settleIntent(stripe:Stripe,intent:Stripe.PaymentIntent){
 if(intent.metadata.bhl_mode!==mode||intent.livemode!==live)return;
 const id=intent.metadata.bhl_order;
 if(!id)return;
 const {ledger}=await readLedger(live);const order:Order|undefined=ledger.orders[id];
 if(!order)return;
 if(!order.sessionId)throw new Error('Checkout session not linked yet');
 await settleSession(stripe,order.sessionId);
}

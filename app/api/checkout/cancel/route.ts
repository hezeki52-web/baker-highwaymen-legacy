import {NextRequest,NextResponse} from 'next/server';
import {isLive,originAllowed,stripeClient,settleSession} from '@/lib/checkoutServer';
import {readLedger} from '@/lib/orderLedger';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(req:NextRequest){
 const origin=req.nextUrl.origin;
 if(!originAllowed(origin)||req.headers.get('origin')!==origin||!req.headers.get('content-type')?.includes('application/json'))return NextResponse.json({error:'Invalid origin'},{status:403});
 try{
  const body=await req.json(),id=body?.order;
  if(typeof id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id))return NextResponse.json({error:'Invalid order'},{status:400});
  const {ledger}=await readLedger(isLive);const o=ledger.orders[id];
  if(!o||o.origin!==origin||!o.sessionId)return NextResponse.json({status:'pending'});
  const stripe=stripeClient(),session=await stripe.checkout.sessions.retrieve(o.sessionId);
  if(session.status==='open')await stripe.checkout.sessions.expire(session.id,{}, {idempotencyKey:'bhl-expire-'+id});
  await settleSession(stripe,session.id);
  return NextResponse.json({status:'returned'});
 }catch{return NextResponse.json({status:'pending'},{status:503});}
}

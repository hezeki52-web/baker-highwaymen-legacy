import {NextRequest,NextResponse} from 'next/server';
import Stripe from 'stripe';
import {sandboxPriceIds,states,validatedArtworkIds} from '@/lib/checkoutCatalog';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const allowedKey=()=>process.env.STRIPE_SANDBOX_RESTRICTED_KEY?.startsWith('rk_test_')?process.env.STRIPE_SANDBOX_RESTRICTED_KEY:null;
const noStore={'Cache-Control':'no-store'};
export function GET(){return NextResponse.json({enabled:Boolean(allowedKey())},{headers:noStore});}
export async function POST(req:NextRequest){
 const key=allowedKey();
 if(!key)return NextResponse.json({error:'Stripe sandbox is not connected.'},{status:503,headers:noStore});
 const origin=req.nextUrl.origin;
 if(req.headers.get('origin')!==origin||!req.headers.get('content-type')?.includes('application/json'))return NextResponse.json({error:'Invalid request origin.'},{status:403,headers:noStore});
 let body:unknown;
 try {body=await req.json();}catch{return NextResponse.json({error:'Invalid cart.'},{status:400,headers:noStore});}
 if(!body||typeof body!=='object')return NextResponse.json({error:'Invalid cart.'},{status:400,headers:noStore});
 const {ids,state,attempt}=body as Record<string,unknown>;
 const validated=validatedArtworkIds(ids);
 if(!validated||typeof state!=='string'||!states.has(state)||typeof attempt!=='string'||!/^[0-9a-f-]{36}$/i.test(attempt))return NextResponse.json({error:'Choose available artwork and a contiguous US shipping state.'},{status:400,headers:noStore});
 try{
 const stripe = new Stripe(key,{apiVersion:'2026-12-16.endive',maxNetworkRetries:2});
 const session=await stripe.checkout.sessions.create({
  mode:'payment',line_items:validated.map(id=>({price:sandboxPriceIds[id],quantity:1})),
  shipping_address_collection:{allowed_countries:['US']},
  shipping_options:[{shipping_rate:'shr_1UrLDjFD9NJM5b5RLBB4n3yJ'}],
  automatic_tax:{enabled:false},adaptive_pricing:{enabled:false},
  success_url:origin+'/cart?checkout=returned',cancel_url:origin+'/cart',
  integration_identifier:'gallery_hosted_krnvqzmp',
  metadata:{artworks:validated.join(','),selected_shipping_state:state,purpose:'sandbox checkout only'}
 },{idempotencyKey:'bhl-sandbox-'+attempt});
 if(session.livemode||!session.url)return NextResponse.json({error:'Test checkout unavailable.'},{status:502,headers:noStore});
 return NextResponse.json({url:session.url},{headers:noStore});
 }catch{return NextResponse.json({error:'Stripe sandbox checkout is unavailable. Please try again or contact the artist.'},{status:502,headers:noStore});}
}

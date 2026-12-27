import {NextRequest,NextResponse} from 'next/server';
import Stripe from 'stripe';
import {stripeClient,signingSecret,isLive,settleSession,settleIntent} from '@/lib/checkoutServer';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(req:NextRequest){
 const signature=req.headers.get('stripe-signature'),secret=signingSecret();
 if(!secret||!signature)return NextResponse.json({error:'Webhook signature required'},{status:400});
 let stripe:Stripe,event:Stripe.Event;
 try{stripe=stripeClient();event=stripe.webhooks.constructEvent(await req.text(),signature,secret);}
 catch{return NextResponse.json({error:'Invalid webhook signature'},{status:400});}
 if(event.livemode!==isLive)return NextResponse.json({error:'Wrong Stripe mode'},{status:400});
 try{
   switch(event.type){
    case 'checkout.session.completed':
    case 'checkout.session.expired':
    case 'checkout.session.async_payment_succeeded':
    case 'checkout.session.async_payment_failed':
      await settleSession(stripe,(event.data.object as Stripe.Checkout.Session).id);break;
    case 'payment_intent.succeeded':
    case 'payment_intent.canceled':
      await settleIntent(stripe,event.data.object as Stripe.PaymentIntent);break;
   }
   return NextResponse.json({received:true});
 }catch(e){console.error('BHL webhook processing failed',event.type,e instanceof Stripe.errors.StripeError?e.code??e.type:'internal');return NextResponse.json({error:'Retry event'},{status:500});}
}

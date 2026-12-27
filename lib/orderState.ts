// Pure reservation logic. No customer addresses, names, or payment details are stored.
export type Status='creating'|'open'|'paid'|'expired'|'canceled'|'review';
export type Item={id:string,price:string,cents:number};
export type Order={id:string,items:Item[],state:string,origin:string,created:number,expires:number,status:Status,sessionId?:string};
export type Ledger={version:1,orders:Record<string,Order>};
export const initial=():Ledger=>({version:1,orders:{}});
const locks=(s:Status)=>s==='creating'||s==='open'||s==='paid'||s==='review';
export function reserve(ledger:Ledger,order:Order):Order {
 const old=ledger.orders[order.id];
 if(old){
  if(JSON.stringify(old.items)!==JSON.stringify(order.items)||old.state!==order.state||old.origin!==order.origin)throw new Error('ATTEMPT_CONFLICT');
  return old;
 }
 const taken=new Set(Object.values(ledger.orders).filter(o=>locks(o.status)).flatMap(o=>o.items.map(i=>i.id)));
 if(order.items.some(i=>taken.has(i.id)))throw new Error('UNAVAILABLE');
 ledger.orders[order.id]=order;return order;
}
export function attach(ledger:Ledger,id:string,sessionId:string):Order {
 const o=ledger.orders[id];if(!o)throw new Error('Unknown reservation');
 if(o.sessionId&&o.sessionId!==sessionId)throw new Error('Session mismatch');
 o.sessionId=sessionId;if(o.status==='creating')o.status='open';return o;
}
export function transition(ledger:Ledger,id:string,sessionId:string,status:Status):Order {
 const o=attach(ledger,id,sessionId);
 if(o.status==='paid'&&status!=='paid')return o;
 if(o.status==='expired'||o.status==='canceled') {
   if(status==='paid')throw new Error('Paid event conflicts with released reservation');
   return o;
 }
 o.status=status;return o;
}
export function unavailable(ledger:Ledger){return [...new Set(Object.values(ledger.orders).filter(o=>locks(o.status)).flatMap(o=>o.items.map(i=>i.id)))];}
export function shippingEligible(address:{country?:string|null,state?:string|null,postal_code?:string|null}|null|undefined,allowed:ReadonlySet<string>) {
 if(address?.country!=='US'||!address.state||!allowed.has(address.state.toUpperCase()))return false;
 const zip=address.postal_code?.trim();if(!zip||!/^\d{5}(-\d{4})?$/.test(zip))return false;
 // Reject ZIPs assigned to AK, HI, territories and US military destinations, even if state is falsified.
 const n=Number(zip.slice(0,5));return !(n>=99500&&n<=99999||n>=96700&&n<=96999||n>=600&&n<=999||n>=9000&&n<=9999||n>=34000&&n<=34099||n>=96200&&n<=96699);
}

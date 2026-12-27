import 'server-only';
import {get,put,BlobPreconditionFailedError} from '@vercel/blob';
import {initial,type Ledger} from './orderState';
const path=(live:boolean)=>'bhl-checkout/'+(live?'live':'sandbox')+'/ledger.json';
const wait=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms));
const errorKind=(e:unknown)=>e instanceof Error?e.name:'unknown';
export async function readLedger(live:boolean):Promise<{ledger:Ledger,etag:string|null}>{
 const result=await get(path(live),{access:'private',useCache:false});
 if(!result)return {ledger:initial(),etag:null};
 if(result.statusCode!==200||!result.stream)throw new Error('Inventory read unavailable');
 const ledger=await new Response(result.stream).json() as Ledger;
 if(ledger.version!==1||!ledger.orders||typeof ledger.orders!=='object')throw new Error('Invalid inventory ledger');
 const etag=result.blob.etag;
 if(typeof etag!=='string'||!etag)throw new Error('Inventory ETag unavailable');
 return {ledger,etag};
}
export async function mutateLedger<T>(live:boolean,operation:(ledger:Ledger)=>T):Promise<T>{
 // Operations are idempotent by reservation and session ID. Re-read the committed
 // ledger after an ambiguous transport error; never retry an unconditional overwrite.
 for(let i=0;i<8;i++){
  if(i)await wait(Math.min(40*2**(i-1),640)+Math.floor(Math.random()*30));
  let snapshot:Awaited<ReturnType<typeof readLedger>>;
  try{snapshot=await readLedger(live);}
  catch(e){console.warn('BHL inventory read retry',errorKind(e));continue;}
  const {ledger,etag}=snapshot;
  const before=JSON.stringify(ledger);
  const value=operation(ledger); // domain conflicts still reject immediately
  const after=JSON.stringify(ledger);
  // A replay that changes nothing is already committed; no CAS write is necessary.
  if(after===before)return value;
  try{
   await put(path(live),after,{access:'private',addRandomSuffix:false,contentType:'application/json',allowOverwrite:etag!==null,...(etag?{ifMatch:etag}:{})});
   return value;
  }catch(e){
   if(!(e instanceof BlobPreconditionFailedError))console.warn('BHL inventory conditional write retry',errorKind(e));
   // Retry only by reading a fresh snapshot and applying the same idempotent
   // transition. This also handles an initial create race and uncertain writes.
  }
 }
 throw new Error('Inventory busy; retry safely');
}

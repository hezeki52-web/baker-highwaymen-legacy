import 'server-only';
import {get,put,BlobPreconditionFailedError} from '@vercel/blob';
import {initial,type Ledger} from './orderState';
const path=(live:boolean)=>'bhl-checkout/'+(live?'live':'sandbox')+'/ledger.json';
export async function readLedger(live:boolean):Promise<{ledger:Ledger,etag:string|null}>{
 const result=await get(path(live),{access:'private',useCache:false});
 if(!result)return {ledger:initial(),etag:null};
 if(result.statusCode!==200||!result.stream)throw new Error('Inventory read unavailable');
 const ledger=await new Response(result.stream).json() as Ledger;
 if(ledger.version!==1||!ledger.orders||typeof ledger.orders!=='object')throw new Error('Invalid inventory ledger');
 return {ledger,etag:result.blob.etag};
}
export async function mutateLedger<T>(live:boolean,operation:(ledger:Ledger)=>T):Promise<T>{
 for(let i=0;i<8;i++){
  const {ledger,etag}=await readLedger(live);
  const value=operation(ledger);
  try {
   await put(path(live),JSON.stringify(ledger),{access:'private',addRandomSuffix:false,contentType:'application/json',allowOverwrite:etag!==null,...(etag?{ifMatch:etag}:{})});
   return value;
  }catch(e){
   if(e instanceof BlobPreconditionFailedError)continue;
   // In an empty ledger, another request may have atomically created it first.
   if(!etag&&(await readLedger(live)).etag)continue;
   throw e;
  }
 }
 throw new Error('Inventory busy; retry safely');
}

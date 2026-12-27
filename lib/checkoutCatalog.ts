import {artworks} from '@/lib/site';
export const sandboxPriceIds: Readonly<Record<string,string>> = {
  "img-2810": "price_1UrLDEFD9NJM5b5R0OoRdzkY",
  "img-2814": "price_1UrLDCFD9NJM5b5R2g2zchWB",
  "img-2816": "price_1UrLDBFD9NJM5b5RgaQ5B0Mg",
  "img-2806": "price_1UrLD9FD9NJM5b5RBCfqPGy8",
  "img-2812": "price_1UrLD8FD9NJM5b5ReVTReoTb",
  "img-2802": "price_1UrLD8FD9NJM5b5RmiRBSvAs",
  "img-2804": "price_1UrLD5FD9NJM5b5RcCdpOtXL",
  "img-2800": "price_1UrLD5FD9NJM5b5RRW4N8Nuz",
  "img-2796": "price_1UrLD2FD9NJM5b5RMKtWDpr9",
  "img-2798": "price_1UrLD1FD9NJM5b5RwoRQkJVS",
  "img-2787": "price_1UrLD1FD9NJM5b5RfiG1b077",
  "img-2794": "price_1UrLCzFD9NJM5b5RyN6ma49U",
  "img-2773": "price_1UrLCzFD9NJM5b5R8L2cAEmQ",
  "img-2785": "price_1UrLCyFD9NJM5b5R5pgh5un2",
  "img-2791": "price_1UrLCxFD9NJM5b5Rqk63VEYK",
  "img-2777": "price_1UrLCwFD9NJM5b5R46RXcHgr",
  "img-2783": "price_1UrLCuFD9NJM5b5Rq9Pf5jKk",
  "img-2775": "price_1UrLCsFD9NJM5b5R7cU9S6CE",
  "img-2781": "price_1UrLCqFD9NJM5b5RCNzT2iX5",
  "img-2779": "price_1UrLCqFD9NJM5b5RRAQbqcM6",
  "img-2771": "price_1UrLCnFD9NJM5b5R4CuxhebQ",
  "img-2769": "price_1UrLCHFD9NJM5b5Rtt98s2yN"
};
export const shippingStates = ['AL','AZ','AR','CA','CO','CT','DE','DC','FL','GA','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'] as const;
export const states = new Set<string>(shippingStates);
export function validatedArtworkIds(value:unknown): string[]|null {
 if(!Array.isArray(value)||value.length<1||value.length>artworks.length||value.some(id=>typeof id!=='string'||!Object.hasOwn(sandboxPriceIds,id))||new Set(value).size!==value.length)return null;
 return value as string[];
}

// Public price identifiers, not API credentials. Verified against the gallery price list.
export const liveCatalog: Readonly<Record<string,{priceId:string,cents:number}>> = {
  "img-2814": {
    "priceId": "price_1UrLdSJvoQn70XU2z7HWnJCI",
    "cents": 80000
  },
  "img-2804": {
    "priceId": "price_1UrLdSJvoQn70XU24w09DSOt",
    "cents": 60000
  },
  "img-2816": {
    "priceId": "price_1UrLdOJvoQn70XU2nzou1HW2",
    "cents": 80000
  },
  "img-2812": {
    "priceId": "price_1UrLdOJvoQn70XU2VXqSPcP7",
    "cents": 65000
  },
  "img-2802": {
    "priceId": "price_1UrLdNJvoQn70XU2dBA3kQ9e",
    "cents": 30000
  },
  "img-2810": {
    "priceId": "price_1UrLdKJvoQn70XU2WN67EmWn",
    "cents": 280000
  },
  "img-2800": {
    "priceId": "price_1UrLdKJvoQn70XU27vy9jMuJ",
    "cents": 40000
  },
  "img-2806": {
    "priceId": "price_1UrLdHJvoQn70XU2af7uJLNf",
    "cents": 350000
  },
  "img-2798": {
    "priceId": "price_1UrLdHJvoQn70XU2ykQY5cky",
    "cents": 60000
  },
  "img-2796": {
    "priceId": "price_1UrLdDJvoQn70XU2uCy9BRU4",
    "cents": 60000
  },
  "img-2791": {
    "priceId": "price_1UrLd9JvoQn70XU2jcV2UyUn",
    "cents": 80000
  },
  "img-2794": {
    "priceId": "price_1UrLd9JvoQn70XU2yJunm3Vh",
    "cents": 80000
  },
  "img-2777": {
    "priceId": "price_1UrLd9JvoQn70XU2zP86QHm2",
    "cents": 40000
  },
  "img-2787": {
    "priceId": "price_1UrLd6JvoQn70XU2r9yDmvyr",
    "cents": 60000
  },
  "img-2773": {
    "priceId": "price_1UrLd6JvoQn70XU2z6xJkloJ",
    "cents": 80000
  },
  "img-2785": {
    "priceId": "price_1UrLd5JvoQn70XU2lnlQ5Ls1",
    "cents": 40000
  },
  "img-2775": {
    "priceId": "price_1UrLd2JvoQn70XU2n9H20igF",
    "cents": 40000
  },
  "img-2783": {
    "priceId": "price_1UrLd2JvoQn70XU2jheya0XM",
    "cents": 30000
  },
  "img-2779": {
    "priceId": "price_1UrLczJvoQn70XU2xJYNutPN",
    "cents": 20000
  },
  "img-2781": {
    "priceId": "price_1UrLcyJvoQn70XU23SJIkaaS",
    "cents": 70000
  },
  "img-2771": {
    "priceId": "price_1UrLcuJvoQn70XU2xLenrgWV",
    "cents": 40000
  },
  "img-2769": {
    "priceId": "price_1UrLckJvoQn70XU2EPrD8JT1",
    "cents": 60000
  }
};
export function catalogItems(ids:string[], live:boolean) {
 return ids.map(id=>{const a=artworks.find(x=>x.id===id);const p=liveCatalog[id];if(!a||!p||a.priceUsd===undefined||Math.round(a.priceUsd*100)!==p.cents)throw new Error('Catalog price mismatch');return {id,price:live?p.priceId:sandboxPriceIds[id],cents:p.cents};});
}

import type {Rating} from "@/lib/ratings";
export function targetCards(rating:Rating,body:string) {
 return body.trim().split(/\s*\||\n/).map(s=>s.trim()).filter(Boolean).map((text,i)=>({id:`20q-${rating.toLowerCase()}-${i+1}`,text}));
}

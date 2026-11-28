import {serveDeck} from "@/server/serve-deck";
export const dynamic="force-dynamic";
export async function GET(req:Request,{params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  return serveDeck(slug,new URL(req.url).searchParams.get("rating"));
}

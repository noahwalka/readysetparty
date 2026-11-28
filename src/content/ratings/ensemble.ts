import type {Entry} from "@/lib/types";
import type {PublicRating} from "@/lib/ratings";
import {banks as acting} from "@/packs/acting/content";
import {banks as privateGames} from "@/packs/private/content";
import {ensembleGames} from "@/lib/ensemble-games";
import {g} from "./ensemble/g";
import {pg} from "./ensemble/pg";
import {teen} from "./ensemble/pg13";
import { scenes as familyScenes } from "./ensemble/family-scenes";
import { scenes as playfulScenes } from "./ensemble/playful-scenes";
import { scenes as teenScenes } from "./ensemble/teen-scenes";
const originals={...acting,...privateGames};
type Editions=Record<string,Record<PublicRating,Entry[]>>;
export const publicExtras:{acting:Editions;private:Editions}={acting:{},private:{}};
for(const slug of ensembleGames){
 const pack=slug==="odd-word-out"?"private":"acting";
 const old=originals[slug];
 publicExtras[pack][slug]={G:[...old,...g[slug],...(familyScenes[slug] ?? [])],PG:[...pg[slug],...(playfulScenes[slug] ?? [])],"PG-13":[...teen[slug],...(teenScenes[slug] ?? [])]};
}

import {getDb} from '@/db';
import {totals} from '@/db/schema';
import {gte,desc,sql} from 'drizzle-orm';
import {isAdmin,privateHeaders} from '@/lib/admin';
import {withExecutiveCors,executivePreflight} from '@/lib/executive-cors';
export const dynamic='force-dynamic';
async function read(req:Request){
 if(!await isAdmin())return Response.json({error:'Admin access required'},{status:403,headers:privateHeaders});
 const p=new URL(req.url).searchParams,range=p.get('range')??'30';
 if(p.get('aggregate')==='1'){
  const days=['7','30','90','365','all'].includes(range)?range:'30';
  const start=days==='all'?'0000-00-00':new Date(Date.now()-(Number(days)-1)*86400000).toISOString().slice(0,10);
  const rows=await getDb().select({contentId:totals.contentId,event:totals.event,count:sql<number>`SUM(${totals.count})`}).from(totals).where(gte(totals.day,start)).groupBy(totals.contentId,totals.event);
  return Response.json(rows,{headers:privateHeaders});
 }
 return Response.json(await getDb().select().from(totals).where(gte(totals.day,new Date(Date.now()-29*86400000).toISOString().slice(0,10))).orderBy(desc(totals.day)),{headers:privateHeaders});
}
export async function GET(req:Request){return withExecutiveCors(req,await read(req));}
export function OPTIONS(req:Request){return executivePreflight(req,['GET']);}

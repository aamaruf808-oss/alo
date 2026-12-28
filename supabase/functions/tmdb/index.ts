const cors={'Access-Control-Allow-Origin':'https://aamaruf808-oss.github.io','Access-Control-Allow-Headers':'authorization, apikey, content-type','Access-Control-Allow-Methods':'GET, OPTIONS'};
const allowed=/^(trending\/(movie|tv)\/week|movie\/(upcoming|popular|top_rated)|tv\/(popular|top_rated)|search\/multi|discover\/(movie|tv)|(movie|tv)\/\d+(\/watch\/providers)?|tv\/\d+\/season\/\d+)$/;
const reply=(body:string,status:number,cache='no-store')=>new Response(body,{status,headers:{...cors,'Content-Type':'application/json','Cache-Control':cache}});
// best-effort limit per visitor (each server instance counts on its own)
const hits=new Map<string,{n:number,t:number}>();
function tooMany(ip:string){const now=Date.now(),h=hits.get(ip);if(hits.size>5000)hits.clear();
  if(!h||now-h.t>60000){hits.set(ip,{n:1,t:now});return false}return ++h.n>120}
Deno.serve(async(req:Request)=>{
  if(req.method==='OPTIONS')return new Response('ok',{headers:cors});
  if(req.method!=='GET')return reply('{"error":"method"}',405);
  if(tooMany((req.headers.get('x-forwarded-for')??'').split(',')[0].trim()))return reply('{"error":"slow down"}',429);
  const key=Deno.env.get('TMDB_API_KEY');
  if(!key)return reply('{"error":"not configured"}',503);
  const q=new URL(req.url).searchParams,path=q.get('path')??'';
  if(!allowed.test(path))return reply('{"error":"bad path"}',400);
  const u=new URL('https://api.themoviedb.org/3/'+path);
  u.searchParams.set('api_key',key);
  for(const k of ['query','append_to_response','with_genres','with_original_language','sort_by','vote_count.gte']){const v=q.get(k);if(v)u.searchParams.set(k,v.slice(0,100))}
  try{const r=await fetch(u,{signal:AbortSignal.timeout(8000)});
    if(!r.ok)return reply('{"error":"upstream"}',r.status);
    return reply(await r.text(),200,'public, max-age=600');
  }catch{return reply('{"error":"upstream"}',502)}
});

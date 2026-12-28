const cors={'Access-Control-Allow-Origin':'https://aamaruf808-oss.github.io','Access-Control-Allow-Headers':'authorization, apikey, content-type','Access-Control-Allow-Methods':'GET, OPTIONS'};
const allowed=/^(trending\/movie\/week|movie\/upcoming|search\/multi|(movie|tv)\/\d+|tv\/\d+\/season\/\d+)$/;
const reply=(body:string,status:number)=>new Response(body,{status,headers:{...cors,'Content-Type':'application/json'}});
Deno.serve(async(req:Request)=>{
  if(req.method==='OPTIONS')return new Response('ok',{headers:cors});
  const key=Deno.env.get('TMDB_API_KEY');
  if(!key)return reply('{"error":"not configured"}',503);
  const q=new URL(req.url).searchParams,path=q.get('path')??'';
  if(!allowed.test(path))return reply('{"error":"bad path"}',400);
  const u=new URL('https://api.themoviedb.org/3/'+path);
  u.searchParams.set('api_key',key);
  for(const k of ['query','append_to_response']){const v=q.get(k);if(v)u.searchParams.set(k,v.slice(0,100))}
  const r=await fetch(u);
  return reply(await r.text(),r.status);
});

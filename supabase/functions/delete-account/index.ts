// Deletes the signed-in caller's own account. Their row in user_data goes with it (on delete cascade).
import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.45.4';
const cors={'Access-Control-Allow-Origin':'https://aamaruf808-oss.github.io','Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS'};
const reply=(status:number)=>new Response(JSON.stringify({ok:status===200}),{status,headers:{...cors,'Content-Type':'application/json'}});
Deno.serve(async(req:Request)=>{
  if(req.method==='OPTIONS')return new Response('ok',{headers:cors});
  if(req.method!=='POST')return reply(405);
  const admin=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const token=(req.headers.get('Authorization')??'').replace('Bearer ','');
  // the user id comes only from the verified token, never from the request body
  const {data,error}=await admin.auth.getUser(token);
  if(error||!data.user)return reply(401);
  const {error:failed}=await admin.auth.admin.deleteUser(data.user.id);
  return reply(failed?500:200);
});

// Anime page (TMDB metadata) and the Jellyfin Connect add-on (the user's own server).
Object.assign(W,{anime:['Anime','অ্যানিমে'],anpop:['Popular anime','জনপ্রিয় অ্যানিমে'],antop:['Highest rated anime','সর্বোচ্চ রেটিংয়ের অ্যানিমে'],anfilm:['Anime movies','অ্যানিমে মুভি'],anfail:['Could not load anime. Try again later.','অ্যানিমে আনা গেল না। পরে চেষ্টা করো।'],
jf:['Jellyfin Connect','Jellyfin Connect'],jfh:['Watch movies from your own Jellyfin server.','নিজের Jellyfin সার্ভারের মুভি দেখো।'],p_jf:['your Jellyfin server; the sign-in key stays on this device','তোমার Jellyfin সার্ভার; সাইন ইন key এই ডিভাইসেই থাকে'],
jfurl:['Server address (https://…)','সার্ভার ঠিকানা (https://…)'],jfuser:['User name','ইউজার নেম'],jfpass:['Password','পাসওয়ার্ড'],jfgo:['Connect','যুক্ত করো'],jfout:['Disconnect','বিচ্ছিন্ন করো'],jfhttps:['The address must start with https://','ঠিকানা https:// দিয়ে শুরু হতে হবে'],jffail:['Could not connect. Check the address, name and password.','যুক্ত হলো না। ঠিকানা, নাম আর পাসওয়ার্ড দেখো।'],jfnote:['Only videos your browser can play will work, such as MP4.','ব্রাউজার যে ভিডিও চালাতে পারে (যেমন MP4) শুধু সেগুলো চলবে।'],jfempty:['No movies found on this server.','এই সার্ভারে কোনো মুভি নেই।']});
icons.anime='<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.400 9.300l6-.7z"/>';
MANIFEST.jf={v:'1.0',perm:'p_jf'};
let anime=null,jfList=null,jfMsg='';
const jfGet=()=>{try{return JSON.parse(localStorage.getItem('alo.jf'))}catch{return null}};
async function loadAnime(){anime='busy';const q={with_genres:'16',with_original_language:'ja'};
try{const got=await Promise.all([['discover/tv','popularity.desc','v'],['discover/tv','vote_average.desc','v'],['discover/movie','popularity.desc','t']].map(async([path,sort,p])=>{
const l=await tmdb(path,{...q,sort_by:sort,...(sort.startsWith('vote')?{'vote_count.gte':'300'}:{})});l.forEach(f=>f.id=p+f.id.slice(1));return l}));
if(!got[0].length)throw 0;anime=got;(window.shelfItems||=[]).push(...got.flat())}catch{anime='fail'}if(tab==='anime')render()}
async function jfLoad(){const s=jfGet();if(!s)return;jfList='busy';
try{const r=await fetch(`${s.url}/Users/${encodeURIComponent(s.uid)}/Items?IncludeItemTypes=Movie&Recursive=true&SortBy=SortName&Limit=200&Fields=Overview`,{headers:{'X-Emby-Token':s.token}});if(!r.ok)throw 0;
jfList=(await r.json()).Items.map(m=>({id:'j'+String(m.Id).replace(/\W/g,''),title:m.Name,year:m.ProductionYear||'',en:m.Overview||'',bn:m.Overview||'',img:`${s.url}/Items/${encodeURIComponent(m.Id)}/Images/Primary?maxWidth=400`}));
(window.shelfItems||=[]).push(...jfList)}catch{jfList=null;jfMsg='jffail'}if(tab==='addons')render()}
async function jfConnect(){const url=$('#jfurl').value.trim().replace(/\/+$/,''),name=$('#jfuser').value.trim(),Pw=$('#jfpass').value;
if(!/^https:\/\//i.test(url)){$('#jfmsg').textContent=t('jfhttps');return}
try{const r=await fetch(url+'/Users/AuthenticateByName',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'MediaBrowser Client="NOCTRA", Device="Web", DeviceId="noctra-web", Version="1.0"'},body:JSON.stringify({Username:name,Pw})});if(!r.ok)throw 0;const j=await r.json();
localStorage.setItem('alo.jf',JSON.stringify({url,token:j.AccessToken,uid:j.User.Id}));jfMsg='';jfList=null;render()}catch{$('#jfmsg').textContent=t('jffail')}}
function jfHtml(){const s=jfGet();
if(!s)return `<div class="group"><h3>${t('jf')}</h3><div class="field"><input id="jfurl" type="url" placeholder="${t('jfurl')}" aria-label="${t('jfurl')}"><input id="jfuser" autocomplete="off" placeholder="${t('jfuser')}" aria-label="${t('jfuser')}"><input id="jfpass" type="password" autocomplete="off" placeholder="${t('jfpass')}" aria-label="${t('jfpass')}"><button class="btn pri" data-jf="in">${t('jfgo')}</button></div><p class="note" id="jfmsg" role="status" style="padding:10px 0">${jfMsg?t(jfMsg):''}</p></div>`;
if(jfList===null&&!jfMsg)setTimeout(()=>{if(jfList===null)jfLoad()});
return `<div class="group"><h3>${t('jf')}</h3>${opt(esc(s.url),`<button class="btn" data-jf="out">${t('jfout')}</button>`,t(jfMsg||'jfnote'))}</div>`+(Array.isArray(jfList)?(jfList.length?`<div class="grid sec">${jfList.map(card).join('')}</div>`:`<p class="empty sec">${t('jfempty')}</p>`):jfMsg?'':`<p class="note">${t('loading')}</p>`)}
const skinned=render;
render=function(){skinned();$('#nav [data-tab=series]')?.insertAdjacentHTML('afterend',`<button data-tab="anime" class="${tab==='anime'?'on':''}"><svg viewBox="0 0 24 24">${icons.anime}</svg>${t('anime')}</button>`);
if($('#q').value.trim())return;const a=$('#app');
if(tab==='anime'){if(anime===null)setTimeout(()=>{if(anime===null)loadAnime()});
a.innerHTML=`<h2>${t('anime')}</h2>`+(Array.isArray(anime)?['anpop','antop','anfilm'].map((k,i)=>grid(t(k),anime[i])).join(''):`<p class="empty sec">${t(anime==='fail'?'anfail':'loading')}</p>`);
a.querySelectorAll('.poster[style*="url("]').forEach(p=>p.classList.add('real'))}
if(tab==='addons'&&has('jf'))a.insertAdjacentHTML('beforeend',`<div class="set">${jfHtml()}</div>`)};
addEventListener('click',e=>{const b=e.target.closest('[data-jf]');if(!b)return;if(b.dataset.jf==='in')jfConnect();else{localStorage.removeItem('alo.jf');jfList=null;jfMsg='';render()}});
// the stream address carries the server key, so it is added only at play time and never saved
const played=player;
player=function(f,file){const s=f?.id?.startsWith('j')&&has('jf')&&jfGet();if(s)f={...f,src:`${s.url}/Videos/${f.id.slice(1)}/stream.mp4?static=true&api_key=${encodeURIComponent(s.token)}`};played(f,file)};
render();

// Profiles, TMDB details and episodes, cloud sync, watch party, TV remote, install.
Object.assign(W,{prof:['Profiles','প্রোফাইল'],main:['Main','প্রধান'],add:['Add profile','প্রোফাইল যোগ'],name:['Profile name','প্রোফাইলের নাম'],cast:['Cast','অভিনয়ে'],trailer:['Watch trailer','ট্রেলার দেখো'],score:['TMDB rating','TMDB রেটিং'],seasons:['Seasons','সিজন'],cloud:['Cloud sync','ক্লাউড সিঙ্ক'],off:['Not set up yet','এখনও চালু হয়নি'],email:['Email','ইমেইল'],pass:['Password (6+ characters)','পাসওয়ার্ড (৬+ অক্ষর)'],signin:['Sign in','সাইন ইন'],signup:['Create account','অ্যাকাউন্ট খোলো'],signout:['Sign out','সাইন আউট'],check:['Check your email to confirm, then sign in.','ইমেইল কনফার্ম করে সাইন ইন করো।'],party:['Watch together','একসাথে দেখো'],copied:['Invite link copied. Send it to your friend.','ইনভাইট লিংক কপি হয়েছে। বন্ধুকে পাঠাও।'],send:['Send this link to your friend:','এই লিংক বন্ধুকে পাঠাও:'],tapplay:['Press play to start','শুরু করতে প্লে চাপো'],partyh:['Friend opens your link. For your own video, both choose the same file.','বন্ধু তোমার লিংক খুলবে। নিজের ভিডিও হলে দুজনই একই ফাইল বেছে নাও।'],room:['Room code','রুম কোড'],join:['Join','যোগ দাও'],joined:['Joined','যোগ হয়েছে'],install:['Install app','অ্যাপ ইনস্টল']});
Object.assign(W,{acct:['Account','অ্যাকাউন্ট'],acch:['Optional. Sign in only to keep your list on all your devices.','ঐচ্ছিক। সব ডিভাইসে লিস্ট রাখতে চাইলে সাইন ইন করো।'],adv:['Advanced','অ্যাডভান্সড']});
Object.assign(W,{newver:['New version ready. Tap to update.','নতুন ভার্সন এসেছে। আপডেট করতে চাপো।']});
Object.assign(W,{leave:['Leave room','রুম ছাড়ো'],left:['You left the room.','তুমি রুম ছেড়েছ।'],ishost:['You are the host. Your play, pause and seek control the room.','তুমি হোস্ট। তোমার প্লে, পজ আর সিক সবার জন্য চলবে।'],isguest:['Following the host.','হোস্টের সাথে চলছে।'],lost:['Connection lost. Trying again…','সংযোগ কেটে গেছে। আবার চেষ্টা হচ্ছে…']});
Object.assign(W,{forgot:['Forgot password?','পাসওয়ার্ড ভুলে গেছ?'],needem:['Type your email first.','আগে ইমেইল লেখো।'],sent:['If that email has an account, a reset link is on its way.','এই ইমেইলে অ্যাকাউন্ট থাকলে রিসেট লিংক যাচ্ছে।'],newpw:['Set a new password','নতুন পাসওয়ার্ড দাও'],savepw:['Save password','পাসওয়ার্ড সেভ করো'],short:['Use at least 6 characters.','কমপক্ষে ৬ অক্ষর দাও।'],pwok:['Password changed','পাসওয়ার্ড বদলেছে']});
Object.assign(W,{del:['Delete account','অ্যাকাউন্ট মুছো'],delh:['Removes your account and cloud copy for good. Lists on this device stay.','অ্যাকাউন্ট আর ক্লাউডের কপি চিরতরে মুছে যাবে। এই ডিভাইসের লিস্ট থাকবে।'],delsure:['Tap again to delete forever','চিরতরে মুছতে আবার চাপো'],delfail:['Could not delete. Try again.','মোছা গেল না। আবার চেষ্টা করো।']});
Object.assign(W,{syncbad:['Sync stopped: your cloud copy looks damaged. Nothing on this device or in the cloud was changed. Export a backup from Settings to be safe.','সিঙ্ক বন্ধ: ক্লাউডের কপি নষ্ট মনে হচ্ছে। এই ডিভাইস বা ক্লাউডে কিছু বদলানো হয়নি। সাবধানে থাকতে সেটিংস থেকে ব্যাকআপ নিয়ে রাখো।']});
Object.assign(W,{syncfull:['Sync paused: this device is out of storage. Nothing on this device was removed.','সিঙ্ক থেমে আছে: এই ডিভাইসে জায়গা নেই। ডিভাইস থেকে কিছু মোছা হয়নি।'],
swt:['This device has another account\u2019s data','এই ডিভাইসে অন্য অ্যাকাউন্টের ডেটা আছে'],swh:['Signing in removes it from this device. To keep it, cancel first, then export a backup of each profile from Settings.','সাইন ইন করলে ডিভাইস থেকে সেটা মুছে যাবে। রাখতে চাইলে আগে বাতিল করো, তারপর সেটিংস থেকে প্রতিটি প্রোফাইলের ব্যাকআপ এক্সপোর্ট করো।'],
swgo:['Remove and sign in','মুছে সাইন ইন করো'],swno:['Cancel','বাতিল']});
const C=window.ALO_CONFIG||{},on=!!(C.url&&C.key);
let host=false,delArmed=0,code='',advOpen=false,sb=null,user=null,pushT,installEv=null,room=null,quiet=0;
const profiles=()=>store.get('profiles',[]),pid=()=>store.get('profile','');
function reloadData(){Object.assign(cfg,store.get('cfg',{}));lang=store.get('lang','en');saved=store.get('saved',{});prog=store.get('prog',{});rate=store.get('rate',{});render()}

const baseRender=render;
render=function(){baseRender();if(tab!=='set'||$('#q').value.trim())return;
const p=[{id:'',name:t('main')},...profiles()];
const cloud=!on?`<span class="note">${t('off')}</span>`:user?`<span>${esc(user.email)}</span><button class="btn" data-x="out">${t('signout')}</button>`:`<input id="em" type="email" aria-label="${t('email')}" placeholder="${t('email')}"><input id="pw" type="password" aria-label="${t('pass')}" placeholder="${t('pass')}"><button class="btn pri" data-x="in">${t('signin')}</button><button class="btn" data-x="up">${t('signup')}</button><button class="btn" data-x="forgot">${t('forgot')}</button>`;
const set=$('.set'),data=set.querySelector('#set-data');
set.querySelector('h2').insertAdjacentHTML('afterend',`<div class="group"><h3>${t('acct')}</h3>${opt(t('cloud'),cloud,user?(window.syncBad?t(window.syncBad):''):t('acch'))}${user?opt(t('del'),`<button class="btn" data-x="del">${t('del')}</button>`,t('delh')):''}${installEv?opt(t('install'),`<button class="btn pri" data-x="install">${t('install')}</button>`):''}</div>`);
set.insertAdjacentHTML('beforeend',`<details id="adv" ${advOpen?'open':''}><summary>${t('adv')}</summary><div class="group"><h3>${t('prof')}</h3>${opt(t('prof'),p.map(x=>`<button class="btn ${x.id===pid()?'on':''}" data-x="prof" data-v="${esc(x.id)}">${esc(x.name)}</button>`).join(''))}${opt(t('add'),`<input id="pn" maxlength="20" aria-label="${t('name')}" placeholder="${t('name')}"><button class="btn" data-x="add">${t('add')}</button>`)}</div></details>`);
if(data)$('#adv').append(data);$('#adv').ontoggle=e=>advOpen=e.target.open};

const baseDetail=detail;
detail=async function(f){baseDetail(f);const m=/^([tv])(\d+)$/.exec(f.id);if(!m)return;
const type=m[1]==='t'?'movie':'tv';
try{const r=await api(`${type}/${m[2]}`,{append_to_response:'credits,videos'});if(!r?.ok)return;const j=await r.json();
const box=dlg.querySelector(`[data-save="${f.id}"]`)?.closest('.det>div');if(!box)return;
const v=(j.videos?.results||[]).find(x=>x.site==='YouTube'&&x.type==='Trailer');
box.insertAdjacentHTML('beforeend',`<p>${t('score')}: <span style="color:var(--acc);font-size:20px">${'★'.repeat(Math.round((+j.vote_average||0)/2))}${'☆'.repeat(5-Math.round((+j.vote_average||0)/2))}</span> ${(+j.vote_average||0).toFixed(1)}/10</p><p><b>${t('cast')}:</b> ${esc((j.credits?.cast||[]).slice(0,6).map(c=>c.name).join(', '))}</p>${v?`<p><button class="btn pri" data-x="trailer" data-v="${esc(v.key)}">▶ ${t('trailer')}</button></p>`:''}${type==='tv'?`<h3>${t('seasons')}</h3><div class="filters">${(j.seasons||[]).filter(s=>s.season_number>0).map(s=>`<button class="btn" data-x="season" data-v="${s.season_number}" data-f="${f.id}">${s.season_number}</button>`).join('')}</div><div id="eps"></div>`:''}`)}catch{}};

async function season(fid,n){const f=by(fid);try{const r=await api(`tv/${fid.slice(1)}/season/${n}`);if(!r?.ok)return;const j=await r.json();
$('#eps').innerHTML=(j.episodes||[]).map(e=>{const id=`${fid}s${n}e${e.episode_number}`;const item={...f,id,title:`${f.title} S${n}E${e.episode_number}`,en:e.overview,bn:e.overview};if(!by(id))found.push(item);return `<div class="opt"><div>${e.episode_number}. ${esc(e.name)}</div><button class="btn" data-play="${id}">▶</button></div>`}).join('')}catch{}}

const basePlayer=player;
player=function(f,file){basePlayer(f,file);const v=$('#v');
if(on)v.insertAdjacentHTML('afterend',`<div class="field"><button class="btn" data-x="party">👥 ${t('party')}</button><button class="btn" data-x="leave" hidden>${t('leave')}</button></div><p class="note" id="pt">${t('partyh')}</p>`);
for(const ev of['play','pause','seeked'])v.addEventListener(ev,()=>{if(Date.now()>quiet)say()})};
function say(){const v=$('#v');if(host&&room&&v?.currentSrc)room.send({type:'broadcast',event:'s',payload:{time:v.currentTime,paused:v.paused}})}
function join(code){if(!code)return;if(!sb){setTimeout(()=>join(code),500);return}leave();room=sb.channel('party-'+code);
room.on('broadcast',{event:'s'},({payload:p})=>{const v=$('#v');if(!v||!v.currentSrc)return;quiet=Date.now()+800;if(Math.abs(v.currentTime-p.time)>1)v.currentTime=p.time;if(p.paused)v.pause();else v.play().catch(()=>{$('#msg').textContent=t('tapplay')})})
.on('broadcast',{event:'hello'},say).subscribe(s=>{if(s==='CHANNEL_ERROR'||s==='TIMED_OUT')status('lost');if(s==='SUBSCRIBED'){status(host?'ishost':'isguest');if($('[data-x=leave]'))$('[data-x=leave]').hidden=false;if($('#msg'))$('#msg').textContent=t('joined');room.send({type:'broadcast',event:'hello',payload:{}})}})}
function leave(){if(room){sb.removeChannel(room);room=null;code='';host=false}}
const status=k=>{if($('#pt'))$('#pt').textContent=t(k)};
dlg.addEventListener('close',leave);
async function invite(){const id=$('#v').dataset.id;if(!code){host=true;code=Math.random().toString(36).slice(2,8).toUpperCase();join(code)}
const link=location.origin+location.pathname+'#party-'+code+(id?'-'+id:'');
try{await navigator.clipboard.writeText(link);$('#pt').textContent=t('copied')}catch{$('#pt').textContent=t('send')+' '+link}}
// opening an invite link goes straight into the party
function fromLink(){const m=/^#party-([A-Z0-9]{6})(?:-(\w+))?$/.exec(location.hash);if(!m||!on)return;
const open=()=>{const f=m[2]?by(m[2]):null;player(f||null);code=m[1];join(code)};
if(m[2]&&!by(m[2])&&/^[tv]\d+$/.test(m[2]))setTimeout(open,2500);else open();history.replaceState(null,'',location.pathname)}
addEventListener('hashchange',fromLink);setTimeout(fromLink,0);

const dump=()=>{const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^alo\.((p\d+\.)?(saved|prog|rate)|profiles|cfg|lang)$/.test(k))o[k]=localStorage.getItem(k)}}catch{}return o};
// Sync merges item by item against the last synced copy ("base"), so changes made
// offline or on another device are kept, and deletions carry over.
const SYNC=/^alo\.((p\d+\.)?(saved|prog|rate)|profiles|cfg|lang)$/;
const items=(k,str)=>{let v;try{v=JSON.parse(str)}catch{}if(!v)return{};if(k==='alo.lang')return{v};return k==='alo.profiles'?Object.fromEntries(v.map(x=>[x.id,x])):v};
function merge(base,mine,theirs){const out={},J=JSON.stringify;
for(const k of new Set([...Object.keys(base),...Object.keys(mine),...Object.keys(theirs)])){if(!SYNC.test(k))continue;
const o=items(k,base[k]),c=items(k,theirs[k]),m={};let a=items(k,mine[k]);
// a device syncing settings for the first time takes the account's settings
if(/^alo\.(cfg|lang)$/.test(k)&&!base[k])a={...a,...c};
for(const id of new Set([...Object.keys(a),...Object.keys(c)])){const x=a[id],y=c[id];let v;
if(J(x)===J(o[id]))v=y;else if(J(y)===J(o[id]))v=x;else if(x!==undefined&&y!==undefined)v=(y.at||0)>(x.at||0)?y:x;else v=x??y;
if(v!==undefined)m[id]=v}
// an emptied list is written out as empty: a missing list never means "delete everything"
if(k!=='alo.lang')out[k]=J(k==='alo.profiles'?Object.values(m):m);else if(m.v!==undefined)out[k]=J(m.v)}
return out}
const same=(a,b)=>Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>a[k]===b[k]);
let ready=false,queue=Promise.resolve();
// one sync at a time, across all open tabs
const locked=fn=>navigator.locks?navigator.locks.request('alo-sync',fn):fn();
const enqueue=fn=>queue=queue.then(()=>locked(fn)).catch(()=>false);
const sync=()=>enqueue(()=>run());
window.syncNow=sync;
window.signedIn=()=>!!user;
// a stored value that cannot be read must never count as "everything was deleted"
const readable=(k,s)=>{try{const v=JSON.parse(s);return k==='alo.lang'?typeof v==='string':k==='alo.profiles'?Array.isArray(v):!!v&&typeof v==='object'&&!Array.isArray(v)}catch{return false}};
const isObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v),parse=s=>{try{return JSON.parse(s)}catch{}};
const ENTRY={saved:isObj,prog:v=>isObj(v)&&isObj(v.f),rate:v=>Number.isFinite(v),profiles:v=>isObj(v)&&typeof v.id==='string'};
const kind=k=>k.slice(k.lastIndexOf('.')+1);
// strict check: the list and every entry in it must be what the app itself writes
function valid(k,s){if(typeof s!=='string'||!readable(k,s))return false;const ok=ENTRY[kind(k)];return!ok||Object.values(parse(s)).every(ok)}
// local data: drop only the broken entries (using the last synced version if there is one), keep the rest
function tidy(k,s,last){if(valid(k,s))return s;const ok=ENTRY[kind(k)],v=parse(s),old=parse(last);
if(k.endsWith('profiles'))return JSON.stringify(v.filter(ok));
for(const id of Object.keys(v))if(!ok(v[id])){if(ok(old?.[id]))v[id]=old[id];else delete v[id]}return JSON.stringify(v)}
function repair(src,base){const out={};for(const[k,v]of Object.entries(src)){if(readable(k,v))out[k]=tidy(k,v,base[k]);else if(base[k])out[k]=base[k]}return out}
const damaged=d=>!isObj(d)||Object.entries(d).some(([k,v])=>SYNC.test(k)&&!valid(k,v));
// a list the cloud does not have counts as unchanged, never as emptied
function cloudCopy(d,base){const out={...d};for(const[k,v]of Object.entries(base))if(SYNC.test(k)&&!(k in out)&&valid(k,v))out[k]=v;return out}
window.syncBad=false;
function flag(bad){bad=bad||false;if(bad===window.syncBad)return;window.syncBad=bad;$('#syncbad')?.remove();
if(bad){const b=document.createElement('button');b.id='syncbad';b.className='btn';b.setAttribute('role','alert');b.textContent=t(bad);
b.style.cssText='position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);z-index:50;white-space:normal;text-align:left;background:var(--panel);border:1px solid #ff8a8a';
b.onclick=()=>b.remove();document.body.append(b)}if(tab==='set')render()}
// short fingerprint, so restore markers do not store a second copy of every item
window.sig=v=>{const s=JSON.stringify(v)??'';let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return s.length+':'+(h>>>0)};
// What a restore brought in never overrides the cloud copy. A restore made while signed out (force)
// is set aside for every item the cloud already has, unless the item was edited afterwards.
// An undo (was) gives way if the cloud value changed after the restore.
function cloudWins(mine,base,theirs,marks,dropped){
for(const{k,id,h,force,had,before,was}of marks){const c=items(k,theirs[k]),m=items(k,mine[k]);
if(c[id]===undefined||m[id]===undefined||sig(m[id])!==h)continue;
if(was){const now=sig(c[id]);if(now===was||now===h)continue}else if(!force&&items(k,base[k])[id]!==undefined)continue;
m[id]=force&&had?before:c[id];mine[k]=JSON.stringify(m);dropped.push([k,id])}
return mine}
const readMarks=()=>{try{const m=JSON.parse(localStorage.getItem('alo.imported'));return Array.isArray(m)?m.filter(isObj):[]}catch{return[]}};
// after a successful sync, forget only the marks that sync has dealt with
function settle(marks,dropped){const done=new Set(marks.map(m=>JSON.stringify(m))),rest=readMarks().filter(m=>!done.has(JSON.stringify(m)));
try{if(rest.length)localStorage.setItem('alo.imported',JSON.stringify(rest));else localStorage.removeItem('alo.imported');
const u=JSON.parse(localStorage.getItem('alo.undo'));if(u?.log&&dropped.length){u.log=u.log.filter(x=>!dropped.some(([k,id])=>x.key===k&&x.id===id));localStorage.setItem('alo.undo',JSON.stringify(u))}}catch{}}
// device copy and last-synced copy are saved together or not at all
function commit(local,base){const old=dump(),oldBase=localStorage.getItem('alo.base'),next=JSON.stringify(base);
if(same(old,local)&&oldBase===next)return true;
const put=(l,b)=>{localStorage.removeItem('alo.base');for(const k of Object.keys(dump()))localStorage.removeItem(k);for(const[k,v]of Object.entries(l))localStorage.setItem(k,v);if(b!==null)localStorage.setItem('alo.base',b)};
try{put(local,next);return true}catch{try{put(old,oldBase)}catch{}return false}}
// Upload first; the device is only changed once the cloud has accepted the result.
async function run(tries=0){if(!user||!ready)return false;const uid=user.id,current=()=>user?.id===uid&&store.get('owner','')===uid;
if(!current())return false;
const{data,error}=await sb.from('user_data').select('data,stamp').maybeSingle();if(error||!current())return false;
// damaged cloud data: change nothing on either side and say so
if(data&&damaged(data.data)){flag('syncbad');return false}
guard();
const before=dump(),base=store.get('base',{}),theirs=cloudCopy(data?.data||{},base),marks=readMarks(),mine=repair(before,base),dropped=[];
const merged=merge(base,cloudWins({...mine},base,theirs,marks,dropped),theirs);
if(!data||!same(data.data||{},merged)){const row={data:merged,stamp:Math.max(Date.now(),(data?.stamp||0)+1)};
// only overwrite the copy we just read; if another device got there first, merge again
const r=data?await sb.from('user_data').update(row).eq('user_id',uid).eq('stamp',data.stamp).select('stamp'):await sb.from('user_data').insert({user_id:uid,...row}).select('stamp');
if(r.error||!r.data?.length){if(tries<3)return run(tries+1);return false}
if(!current())return false}
// keep anything changed on this device while the upload was running
const now=dump(),final=same(now,before)?merged:merge(mine,repair(now,mine),merged);
if(!commit(final,merged)){flag('syncfull');return false}
if(!same(now,final)){if(pid()&&!profiles().some(x=>x.id===pid()))store.set('profile','');reloadData()}
settle(marks,dropped);flag(false);if(!same(final,merged))window.onUserData();return true}
window.onUserData=()=>{clearTimeout(pushT);pushT=setTimeout(sync,2000)};
const wipe=()=>{for(const k of Object.keys(dump()))localStorage.removeItem(k);try{Object.keys(localStorage).filter(k=>/^alo\.(sub|bad)\./.test(k)).forEach(k=>localStorage.removeItem(k))}catch{}store.del('base');store.del('undo');store.del('imported')};
const hasData=()=>Object.entries(dump()).some(([k,v])=>/(saved|prog|rate)$/.test(k)&&v!=='{}'||k==='alo.profiles'&&v!=='[]')||Object.keys(localStorage).some(k=>k.startsWith('alo.sub.'));
// While a password reset is in progress, the account warning waits.
let pwWait=null,pwEnd=null,pwOpen=false,swLater=false;
function pwHold(){if(!pwWait)pwWait=new Promise(done=>pwEnd=()=>{pwWait=null;pwOpen=false;done()})}
// a reset link is recognised before the login library reads it; give up if no form ever appears
if(/[#&]type=recovery(&|$)/.test(location.hash)){pwHold();setTimeout(()=>{if(!pwOpen)pwEnd?.()},15000)}
// Ask before another account's data is removed from this device. Resolves true, false, or 'later'.
function askSwitch(){return new Promise(done=>{cleanup();swLater=false;
dlg.innerHTML=`<div class="head"><h3>${t('swt')}</h3></div><p>${t('swh')}</p><div class="acts"><button class="btn" id="swgo">${t('swgo')}</button><button class="btn pri" data-close>${t('swno')}</button></div>`;
let yes=false;$('#swgo').onclick=()=>{yes=true;dlg.close()};
const closed=()=>{if(dlg.open&&$('#swgo'))return;dlg.removeEventListener('close',closed);done(swLater?'later':yes)};
dlg.addEventListener('close',closed);show()})}
// Another account's local data is never uploaded.
async function pull(){const uid=user.id,owner=store.get('owner','');
if(owner&&owner!==uid){ready=false;let ok=!hasData()||'later';
while(ok==='later'){await pwWait;if(user?.id!==uid)return;ok=await askSwitch()}
if(user?.id!==uid)return;
// another tab may have confirmed already
if(!ok&&store.get('owner','')!==uid){await sb.auth.signOut({scope:'local'});return}}
// wait for any sync in progress before touching the device copy
await enqueue(()=>{if(user?.id!==uid)return;const was=store.get('owner','');if(was&&was!==uid){wipe();store.set('profile','')}store.set('owner',uid)});
if(user?.id!==uid)return;ready=true;reloadData();await sync()}
// Other open tabs write to the same storage: reload what changed before anything is saved from this tab.
const seen={};
function fresh(){let changed=false;for(const k of['saved','prog','rate','cfg','lang']){const key=pk(k);if(localStorage.getItem(key)!==null)guardKey(key);
const raw=localStorage.getItem(key),old=seen[k];if(old&&old[0]===key&&old[1]===raw)continue;seen[k]=[key,raw];changed=true;
if(k==='saved')saved=store.get(k,{});else if(k==='prog')prog=store.get(k,{});else if(k==='rate')rate=store.get(k,{});else if(k==='lang')lang=store.get(k,'en');
else{const v=store.get(k,{});for(const gone of Object.keys(parse(old?.[1])||{}))if(!(gone in v))delete cfg[gone];Object.assign(cfg,v)}}
return changed}
// An unreadable list is copied aside and never treated as an emptied one.
function guardKey(k){const v=localStorage.getItem(k);if(v===null||readable(k,v))return;
try{localStorage.setItem('alo.bad.'+k.slice(4),v)}catch{}
const base=store.get('base',{});try{if(typeof base[k]==='string'&&readable(k,base[k]))localStorage.setItem(k,base[k]);
else{localStorage.removeItem(k);delete base[k];localStorage.setItem('alo.base',JSON.stringify(base))}}catch{}}
function guard(){for(const k of Object.keys(dump()))guardKey(k)}
function show_(){if(!fresh()||dlg.open||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))return;const typed=$('#bk')?.value;render();if(typed&&$('#bk'))$('#bk').value=typed}
addEventListener('storage',e=>{if(e.key===null||e.key.startsWith('alo.'))show_()});
addEventListener('pageshow',show_);
for(const type of['click','change'])addEventListener(type,()=>fresh(),true);
const baseRecord=record;record=function(){fresh();baseRecord()};
guard();show_();
addEventListener('online',()=>sync());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync()});
function newPassword(){pwHold();pwOpen=true;if(dlg.open&&$('#swgo')){swLater=true;dlg.close()}cleanup();dlg.innerHTML=`<div class="head"><h3>${t('newpw')}</h3><button class="btn" data-close>${t('close')}</button></div><div class="field"><input id="npw" type="password" autocomplete="new-password" aria-label="${t('newpw')}" placeholder="${t('pass')}"><button class="btn pri" data-x="savepw">${t('savepw')}</button></div><p class="note" id="msg" role="status"></p>`;show();
const closed=()=>{if(dlg.open&&$('#npw'))return;dlg.removeEventListener('close',closed);pwEnd?.()};dlg.addEventListener('close',closed)}
if(on){const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';s.onload=()=>{sb=supabase.createClient(C.url,C.key);sb.auth.onAuthStateChange((e,session)=>{if(e==='PASSWORD_RECOVERY')setTimeout(newPassword,0);const was=user?.id;user=session?.user||null;if(e==='INITIAL_SESSION'&&!session)pwEnd?.();if(!user||user.id!==was)flag(false);if(!user&&dlg.open&&$('#swgo'))dlg.close();if(user&&user.id!==was)setTimeout(pull,0);if(tab==='set')render()})};document.head.append(s)}

document.addEventListener('click',async e=>{const b=e.target.closest('[data-x]');if(!b)return;const{x,v,f}=b.dataset;
if(x==='prof'){store.set('profile',v);reloadData()}
else if(x==='add'){const name=$('#pn').value.trim();if(!name)return;const id='p'+Date.now();store.set('profiles',[...profiles(),{id,name}]);store.set('profile',id);window.onUserData();reloadData()}
else if(x==='season')season(f,+v)
else if(x==='trailer'){const k=encodeURIComponent(v);b.parentElement.innerHTML=`<iframe title="Trailer" src="https://www.youtube-nocookie.com/embed/${k}?autoplay=1&playsinline=1" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0;border-radius:14px"></iframe><a class="note" style="color:var(--acc)" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${k}">YouTube</a>`}
else if(x==='party')invite()
else if(x==='leave'){leave();b.hidden=true;status('left')}
else if(x==='install'){installEv?.prompt();installEv=null;render()}
else if((x==='in'||x==='up')&&sb){const c={email:$('#em').value.trim(),password:$('#pw').value};const r=x==='in'?await sb.auth.signInWithPassword(c):await sb.auth.signUp({...c,options:{emailRedirectTo:location.origin+location.pathname}});if(r.error){$('#toast').innerHTML=`<span class="btn pri">${esc(r.error.message)}</span>`;setTimeout(()=>$('#toast').innerHTML='',3500)}else if(x==='up'&&!r.data.session)toast('check')}
else if(x==='forgot'&&sb){const email=$('#em').value.trim();if(!email)return toast('needem');const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error){$('#toast').innerHTML=`<span class="btn pri">${esc(error.message)}</span>`;setTimeout(()=>$('#toast').innerHTML='',3500)}else toast('sent')}
else if(x==='savepw'&&sb){const password=$('#npw').value;if(password.length<6){$('#msg').textContent=t('short');return}const{error}=await sb.auth.updateUser({password});if(error)$('#msg').textContent=error.message;else{dlg.close();toast('pwok')}}
else if(x==='out'&&sb){await sb.auth.signOut();render()}
else if(x==='del'&&sb){if(Date.now()-delArmed>5000){delArmed=Date.now();b.textContent=t('delsure');return}
b.disabled=true;ready=false;clearTimeout(pushT);const{error}=await sb.functions.invoke('delete-account',{method:'POST'});
if(error){ready=true;b.disabled=false;toast('delfail');return}
// the owner marker stays: another account must confirm before this data is removed, and never receives it
await sb.auth.signOut({scope:'local'});user=null;store.del('base');render();toast('done')}});

// TV remote: arrows move focus to the nearest control
document.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d||/INPUT|SELECT|TEXTAREA|VIDEO/.test(e.target.tagName)||($('#v')&&d[0]))return;
const els=[...(dlg.open?dlg:document).querySelectorAll('button,a[href],input,select')].filter(x=>x.offsetParent||getComputedStyle(x.parentElement).position==='fixed');
const a=document.activeElement;if(!els.includes(a)){e.preventDefault();els[0]?.focus();return}
const c=x=>{const r=x.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},[ax,ay]=c(a);let best,score=1e9;
for(const x of els){if(x===a)continue;const[bx,by_]=c(x),f=(bx-ax)*d[0]+(by_-ay)*d[1],side=Math.abs((bx-ax)*d[1])+Math.abs((by_-ay)*d[0]);if(f>4&&f+side*3<score){score=f+side*3;best=x}}
if(best){e.preventDefault();best.focus();best.scrollIntoView({block:'nearest',inline:'nearest'})}});

addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEv=e;if(tab==='set')render()});
if('serviceWorker'in navigator&&location.protocol==='https:')try{const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)$('#toast').innerHTML=`<button class="btn pri" onclick="location.reload()">${t('newver')}</button>`});navigator.serviceWorker.register('sw.js').catch(()=>{})}catch{}

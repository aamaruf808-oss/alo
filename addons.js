// Built-in add-ons. They ship with NOCTRA, so no third-party code ever runs.
Object.assign(W,{addons:['Add-ons','অ্যাড-অন'],addh:['Extra features you can switch on or off.','বাড়তি ফিচার, চাইলে চালু বা বন্ধ করো।'],install_:['Add','যোগ করো'],remove:['Remove','সরাও'],
th:['Theme Pack','থিম প্যাক'],thh:['More colors, including a light theme.','আরও থিম, লাইট থিমসহ।'],cal:['Movie Calendar','মুভি ক্যালেন্ডার'],calh:['Upcoming movies and their release dates.','আসন্ন মুভি আর মুক্তির তারিখ।'],stat:['My Statistics','আমার হিসাব'],stath:['See how much you have watched.','কতটা দেখেছ তা দেখো।'],subm:['Subtitle Manager','সাবটাইটেল ম্যানেজার'],submh:['Change subtitle color and remember subtitles for each movie.','সাবটাইটেলের রং বদলাও, প্রতিটা মুভির সাবটাইটেল মনে রাখো।'],
midnight:['Midnight','মিডনাইট'],light:['Light','লাইট'],amoled:['Pure black','একদম কালো'],plum:['Plum','প্লাম'],color:['Subtitle color','সাবটাইটেলের রং'],bg:['Dark background','পেছনে কালো'],white:['White','সাদা'],yellow:['Yellow','হলুদ'],cyan:['Cyan','নীলচে'],
started:['Started','শুরু করেছ'],finished:['Finished','শেষ করেছ'],hours:['Hours watched','ঘণ্টা দেখেছ'],insaved:['In my list','লিস্টে আছে'],avg:['Average rating','গড় রেটিং'],loading:['Loading…','লোড হচ্ছে…'],nocal:['Could not load the calendar. Try again later.','ক্যালেন্ডার আনা গেল না। পরে চেষ্টা করো।'],used:['Saved subtitles loaded','সেভ করা সাবটাইটেল যোগ হয়েছে']});
icons.addons='<path d="M9 4h6v4h4v5h-3v7H5v-6h3v-5H5V8h4z"/>';
const has=id=>(cfg.addons||[]).includes(id),saveCfg=()=>store.set('cfg',cfg);
const THEMES={midnight:{},amoled:{'--bg':'#000','--panel':'#0b0b0d','--hi':'#151518','--line':'#26262b'},plum:{'--bg':'#140d1c','--panel':'#1f152b','--hi':'#2c1f3d','--line':'#443059'},light:{'--bg':'#f5f6f8','--panel':'#ffffff','--hi':'#e9edf2','--line':'#cfd6df','--ink':'#151a21','--mute':'#55616f'}};
function theme(){const r=document.documentElement,name=has('th')&&THEMES[cfg.theme]?cfg.theme:'midnight';
for(const k of['--bg','--panel','--hi','--line','--ink','--mute'])r.style.removeProperty(k);
for(const[k,v]of Object.entries(THEMES[name]))r.style.setProperty(k,v);r.style.colorScheme=name==='light'?'light':'dark';
if(name==='light'){r.style.setProperty('--acc',`color-mix(in srgb, ${cfg.accent} 55%, #000)`);r.style.setProperty('--on','#fff')}else r.style.setProperty('--on',onAcc())}
document.head.insertAdjacentHTML('beforeend','<style>:root[style*="color-scheme: light"] :is(.logo,.brand) img{background:#151525;border-radius:10px;padding:4px}.hero,.poster{color:#fff}.hero .btn:not(.pri){background:#1a2430cc;color:#fff}</style>');
let calendar=null,info='';
// each built-in add-on declares what it is and what it can touch
const MANIFEST={th:{v:'1.0',perm:'p_th'},cal:{v:'1.0',perm:'p_cal'},stat:{v:'1.0',perm:'p_stat'},subm:{v:'1.0',perm:'p_subm'},wtw:{v:'1.0',perm:'p_wtw'}};
const manifestHtml=id=>`<p class="note" style="padding-bottom:14px">${t('official')} · NOCTRA · ${t('version')} ${MANIFEST[id].v}<br>${t('perms')}: ${t(MANIFEST[id].perm)}</p>`;
async function whereToWatch(f){const m=/^([tv])(\d+)/.exec(f.id);if(!m||!has('wtw'))return;const cc=cfg.cc||'BD';
let html;try{const r=await api(`${m[1]==='t'?'movie':'tv'}/${m[2]}/watch/providers`);if(!r?.ok)throw 0;const d=(await r.json()).results?.[cc]||{};
html=[['flatrate','w_sub'],['free','w_free'],['ads','w_ads'],['rent','w_rent'],['buy','w_buy']].filter(([k])=>d[k]?.length).map(([k,l])=>`<br><b>${t(l)}:</b> ${esc(d[k].map(p=>p.provider_name).join(', '))}`).join('');
html=html?html+(/^https:\/\/www\.themoviedb\.org\//.test(d.link)?`<br><a style="color:var(--acc)" target="_blank" rel="noopener" href="${esc(d.link)}">${t('w_open')}</a>`:''):'<br>'+t('w_none')}catch{html='<br>'+t('w_fail')}
const box=dlg.querySelector(`[data-save="${f.id}"]`)?.closest('.det>div');if(!box||box.querySelector('.wtw'))return;
box.insertAdjacentHTML('beforeend',`<p class="wtw"><b>${t('wtw')} (${esc(cc)})</b>${html}<br><span class="note">${t('w_by')}</span></p>`)}
const det=detail;
detail=async function(f){await det(f);await whereToWatch(f)};
Object.assign(W,{details:['Details','বিস্তারিত'],official:['Official','অফিসিয়াল'],version:['Version','ভার্সন'],perms:['Can access','যা ব্যবহার করে'],
p_th:['your color settings','তোমার রঙের সেটিংস'],p_cal:['TMDB release dates','TMDB-র মুক্তির তারিখ'],p_stat:['your history, list and ratings, on this device','এই ডিভাইসে তোমার হিস্ট্রি, লিস্ট ও রেটিং'],p_subm:['subtitle files you choose, saved on this device','তোমার বেছে নেওয়া সাবটাইটেল, এই ডিভাইসে সেভ হয়'],p_wtw:['TMDB provider data for the title you open','যে টাইটেল খোলো তার TMDB প্রোভাইডার তথ্য'],
wtw:['Where to Watch','কোথায় দেখা যায়'],wtwh:['See which official services offer a movie or show.','কোন অফিসিয়াল সার্ভিসে মুভি বা শো আছে দেখো।'],country:['Country','দেশ'],wtwnote:['Some services need a paid subscription. Data is not available for every title or country.','কিছু সার্ভিসে টাকা লাগে। সব টাইটেল বা দেশের তথ্য থাকে না।'],
w_sub:['Subscription','সাবস্ক্রিপশন'],w_free:['Free','ফ্রি'],w_ads:['Free with ads','বিজ্ঞাপনসহ ফ্রি'],w_rent:['Rent','ভাড়া'],w_buy:['Buy','কেনা'],w_open:['Open on TMDB','TMDB-তে দেখো'],w_none:['No provider listed for this country.','এই দেশের কোনো প্রোভাইডার পাওয়া যায়নি।'],w_fail:['Could not load providers.','প্রোভাইডার আনা গেল না।'],w_by:['Availability data by JustWatch.','তথ্য সরবরাহ করেছে JustWatch।']});
function stats(){const p=Object.values(prog),r=Object.values(rate).map(Number).filter(Boolean);
return[[t('started'),p.length],[t('finished'),p.filter(x=>x.pct>=95).length],[t('hours'),(p.reduce((a,x)=>a+(Number(x.time)||0),0)/3600).toFixed(1)],[t('insaved'),Object.keys(saved).length],[t('avg'),r.length?(r.reduce((a,b)=>a+b,0)/r.length).toFixed(1)+' ★':'–']].map(([k,v])=>`<div class="tile" style="cursor:default"><b>${v}</b><small>${k}</small></div>`).join('')}
async function loadCalendar(){calendar='busy';try{const r=await api('movie/upcoming');if(!r?.ok)throw 0;const today=new Date().toLocaleDateString('en-CA');
calendar=(await r.json()).results.filter(m=>m.release_date>=today).sort((a,b)=>a.release_date.localeCompare(b.release_date)).map(m=>({id:'t'+m.id,title:m.title||'',year:m.release_date.slice(0,4),date:m.release_date,en:m.overview,bn:m.overview,img:m.poster_path?'https://image.tmdb.org/t/p/w500'+m.poster_path:''}));
for(const f of calendar)if(!by(f.id))found.push(f)}catch{calendar='fail'}if(tab==='addons')render()}
function calendarHtml(){if(calendar===null){setTimeout(()=>{if(calendar===null)loadCalendar()},0)}if(calendar==='fail')return`<p class="empty">${t('nocal')}</p>`;if(!Array.isArray(calendar))return`<p class="note">${t('loading')}</p>`;
return`<div class="grid">${calendar.map(f=>{if(!by(f.id))found.push(f);return`<button class="card" data-open="${esc(f.id)}"><div class="poster" style="${art(f)}"><span>${esc(f.title)}</span></div><small>${esc(f.date)}</small></button>`}).join('')}</div>`}
const before=render;
render=function(){before();theme();if(tab!=='addons'||$('#q').value.trim())return;
const list=Object.keys(MANIFEST);
let html=`<div class="set"><h2>${t('addons')}</h2><p class="note">${t('addh')}</p><div class="group">${list.map(id=>opt(t(id),`<button class="btn" data-info="${id}" aria-expanded="${info===id}">${t('details')}</button><button class="btn ${has(id)?'':'pri'}" data-ad="${id}">${has(id)?t('remove'):t('install_')}</button>`,t(id+'h'))+(info===id?manifestHtml(id):'')).join('')}</div>`;
if(has('th'))html+=`<div class="group"><h3>${t('th')}</h3>${opt(t('th'),Object.keys(THEMES).map(n=>chip('theme',n,cfg.theme||'midnight',t(n))).join(''))}</div>`;
if(has('subm'))html+=`<div class="group"><h3>${t('subm')}</h3>${opt(t('color'),['white','yellow','cyan'].map(c=>chip('cue',c,cfg.cue||'white',t(c))).join(''))}${opt(t('bg'),`<input type="checkbox" data-cfg="cuebg" aria-label="${t('bg')}" ${cfg.cuebg!==false?'checked':''}>`)}</div>`;
if(has('wtw'))html+=`<div class="group"><h3>${t('wtw')}</h3>${opt(t('country'),['BD','IN','US','GB'].map(c=>chip('cc',c,cfg.cc||'BD',c)).join(''),t('wtwnote'))}</div>`;
html+='</div>';
if(has('stat'))html+=`<section class="sec"><h3>${t('stat')}</h3><div class="tiles">${stats()}</div></section>`;
if(has('cal'))html+=`<section class="sec"><h3>${t('cal')}</h3>${calendarHtml()}</section>`;
$('#app').innerHTML=html};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{ad,theme:th,cue,cc,info:inf}=b.dataset;
if(inf){info=info===inf?'':inf;render();return}
if(ad){cfg.addons=has(ad)?cfg.addons.filter(x=>x!==ad):[...(cfg.addons||[]),ad];if(ad==='cal')calendar=null}
else if(th)cfg.theme=th;else if(cc)cfg.cc=cc;else if(cue)cfg.cue=cue;else return;saveCfg();render()});
// Subtitle Manager: cue style, and one remembered subtitle per movie
const inner=player;
player=function(f,file){inner(f,file);if(!has('subm'))return;
dlg.insertAdjacentHTML('beforeend',`<style>video::cue{color:${{yellow:'#ffe14d',cyan:'#6ee7ff'}[cfg.cue]||'#fff'};background:${cfg.cuebg===false?'transparent':'#000b'}}</style>`);
const sf=$('#sf'),subId=f?.id||file?.name||'';if(!subId)return;const key='alo.sub.'+subId;
sf.addEventListener('change',async()=>{const x=sf.files[0];if(!x||x.size>500000)return;const text=await x.text();try{localStorage.setItem(key,text)}catch{}});
let text=null;try{text=localStorage.getItem(key)}catch{}
if(text)Promise.resolve(sf.onchange({target:{files:[{text:async()=>text}]}})).then(()=>{if($('#msg'))$('#msg').textContent=t('used')})};
render();

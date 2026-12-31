// NOCTRA look: the layout from the owner's reference design, layered over the existing pages.
Object.assign(W,{seriest:['TV Shows','টিভি শো'],lib:['My Library','আমার লাইব্রেরি'],addons:['Add-ons','অ্যাড-অন'],profile:['Profile','প্রোফাইল'],seeall:['See all','সব দেখো'],
store_:['Add-on Store','অ্যাড-অন স্টোর'],store_h:['Extra features for NOCTRA.','NOCTRA-র বাড়তি ফিচার।'],f_all:['All','সব'],f_on:['Installed','যোগ করা'],f_find:['Search add-ons','অ্যাড-অন খোঁজো'],f_none:['No add-ons found.','কোনো অ্যাড-অন পাওয়া যায়নি।'],
cu_t:['Add by link','লিংক দিয়ে যোগ'],cu_h:['Installing add-ons from a link is not available yet.','লিংক থেকে অ্যাড-অন যোগ এখনও চালু হয়নি।'],soon:['Coming soon','শিগগিরই আসছে'],
srch_:['Search','খোঁজো'],l_cont:['Continue watching','দেখা চলছে'],l_done:['Watched','দেখা শেষ'],l_rated:['Rated','রেটিং দেওয়া'],more_:['Popular right now','এখন জনপ্রিয়']});
icons.search='<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>';
icons.profile='<circle cx="12" cy="8" r="4"/><path d="M4 21c1.500-4.500 4.500-6 8-6s6.500 1.500 8 6"/>';
let libTab='watch',storeTab='all',storeQ='';
const svg=k=>`<svg viewBox="0 0 24 24">${icons[k]||''}</svg>`;
const navBtn=(k,label,cls='')=>`<button data-tab="${k}" class="${cls} ${tab===k?'on':''}">${svg(k)}${t(label||k)}</button>`;
function nav(){$('#nav').innerHTML='<div class="logo"><img src="logo-mark.png" alt="">NOCTRA</div>'+navBtn('home')+`<button data-find class="side">${svg('search')}${t('srch_')}</button>`
+navBtn('movies')+navBtn('series','seriest')+navBtn('anime')+navBtn('addons')+navBtn('lib')+navBtn('set','set','gap')+navBtn('profile','','side')+'<p class="motto">Where Every Night<br>Is Premiere Night.</p>'}
document.querySelector('.top').insertAdjacentHTML('beforeend',`<button class="me" data-tab="profile" aria-label="Profile">${svg('profile')}</button>`);
// portrait posters with the title on them
function posters(a){a.querySelectorAll('.card.wide').forEach(c=>{const f=by(c.dataset.open);if(!f)return;const p=c.querySelector('.poster'),bar=p.querySelector('.bar');
c.classList.remove('wide');p.setAttribute('style',art(f));p.classList.toggle('named',true);if(bar)p.append(bar)});
a.querySelectorAll('.sec>.head').forEach(h=>{if(h.querySelector('.all'))return;h.insertAdjacentHTML('beforeend',`<button class="all" data-all>${t('seeall')} →</button>`)})}
const badge=f=>{const p=prog[f.id]?.pct;return p>=95?t('l_done'):p?t('l_cont'):saved[f.id]?t('watch'):''};
const tile=f=>`<div class="item">${card(f)}<em>${esc(badge(f))}</em></div>`;
function library(a){const lists={watch:Object.values(saved),l_cont:recent().filter(p=>p.pct<95).map(p=>p.f),history:recent().map(p=>p.f),l_done:recent().filter(p=>p.pct>=95).map(p=>p.f),l_rated:Object.keys(rate).filter(k=>rate[k]).map(by).filter(Boolean)};
const l=lists[libTab]||lists.watch;
a.innerHTML=`<h2>${t('lib')}</h2><div class="tabs">${Object.keys(lists).map(k=>`<button data-lib="${k}" class="${k===libTab?'on':''}">${t(k)}</button>`).join('')}</div>`+(l.length?`<div class="grid">${l.map(tile).join('')}</div>`:`<p class="empty sec">${t('empty')}</p>`)}
function profile(a){const me=store.get('profiles',[]).find(p=>p.id===store.get('profile','')),name=me?me.name:t('main'),mail=typeof user!=='undefined'&&user?.email||'';
const hours=(Object.values(prog).reduce((n,x)=>n+(Number(x.time)||0),0)/3600).toFixed(1);
a.innerHTML=`<div class="set"><div class="who"><span class="face">${esc(name.slice(0,1).toUpperCase())}</span><div><h2>${esc(name)}</h2><p class="note">${esc(mail)}</p></div></div>
<div class="tiles">${[[hours,'hours'],[Object.keys(saved).length,'insaved'],[Object.values(rate).filter(Boolean).length,'l_rated']].map(([v,k])=>`<div class="tile"><b>${v}</b><small>${t(k)}</small></div>`).join('')}</div>
<div class="group menu">${[['set','acct','profile'],['lib','lib'],['addons','addons'],['set','set']].map(([to,k,ic])=>`<button data-tab="${to}">${svg(ic||to)}<span>${t(k)}</span><i>›</i></button>`).join('')}</div></div>`}
const MARK={th:'M12 3a9 9 0 1 0 0 18c2 0 1-3 3-3h3a3 3 0 0 0 3-3c0-7-4-12-9-12zM7 11h.01M10 7h.01M15 7h.01',cal:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',stat:'M5 21V11M12 21V4M19 21v-7',subm:'M3 5h18v14H3zM7 15h4M14 15h3',wtw:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',jf:'M12 3l9 16H3z'};
function filterStore(){const q=storeQ.trim().toLowerCase();let n=0;
document.querySelectorAll('.addon').forEach(c=>{const hide=(storeTab==='on'&&!has(c.dataset.id))||!c.textContent.toLowerCase().includes(q);c.hidden=hide;if(!hide)n++});
const e=$('#nothing');if(e)e.hidden=n>0}
function addonStore(a){const set=a.querySelector('.set'),list=set?.querySelector('.group');if(!list||set.querySelector('.store'))return;
set.querySelector('h2').remove();set.querySelector('p.note')?.remove();list.remove();
set.insertAdjacentHTML('afterbegin',`<div class="store"><div class="storehead">${svg('addons')}<div><h2>${t('store_')}</h2><p class="note">${t('store_h')}</p></div></div>
<div class="storebar"><div class="tabs">${[['all','f_all'],['on','f_on']].map(([k,l])=>`<button data-store="${k}" class="${storeTab===k?'on':''}">${t(l)}</button>`).join('')}</div><input id="aq" type="search" placeholder="${t('f_find')}" aria-label="${t('f_find')}"></div>
<div class="cards">${Object.keys(MANIFEST).map(id=>`<article class="addon" data-id="${id}"><span class="mark"><svg viewBox="0 0 24 24"><path d="${MARK[id]||MARK.jf}"/></svg></span><div><h4>${t(id)}</h4><p>${t(id+'h')}</p></div>
<footer><span class="tag_">★ ${t('official')}</span><button class="link" data-info="${id}" aria-expanded="${info===id}">${t('details')}</button><button class="btn ${has(id)?'':'pri'}" data-ad="${id}">${has(id)?t('remove'):t('install_')}</button></footer>${info===id?manifestHtml(id):''}</article>`).join('')}</div>
<p class="empty" id="nothing" hidden>${t('f_none')}</p>
<div class="custom"><h4>${t('cu_t')}</h4><p class="note">${t('cu_h')}</p><input type="url" disabled placeholder="https://example.com/manifest.json" aria-label="${t('cu_t')}"><button class="btn" disabled>${t('soon')}</button></div></div>`);
$('#aq').value=storeQ;filterStore()}
const beforeLook=render;
render=function(){beforeLook();nav();document.body.dataset.page=tab;const a=$('#app');if($('#q').value.trim())return;
if(tab==='lib')library(a);else if(tab==='profile')profile(a);else if(tab==='addons')addonStore(a);else posters(a)};
const openLook=detail;
detail=function(f){const p=openLook(f);const det=dlg.querySelector('.det'),kind=/^[tv]\d/.exec(f.id)?.[0][0];
if(det&&kind){const more=(window.shelfItems||[]).filter((x,i,l)=>x.id[0]===kind&&x.id!==f.id&&l.findIndex(y=>y.id===x.id)===i).slice(0,8);
if(more.length)det.insertAdjacentHTML('afterend',`<section class="sec also"><div class="head"><h3>${t('more_')}</h3></div><div class="row">${more.map(card).join('')}</div></section>`)}return p};
addEventListener('click',e=>{const b=e.target.closest('[data-lib],[data-store],[data-all]');if(!b)return;
if(b.dataset.lib){libTab=b.dataset.lib;render()}
else if(b.dataset.store){storeTab=b.dataset.store;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));filterStore()}
else{const row=b.closest('.sec').querySelector('.row');row?.classList.toggle('open')}});
addEventListener('input',e=>{if(e.target.id==='aq'){storeQ=e.target.value;filterStore()}});
render();

// Safe restore: check the whole backup, show a preview, merge (never delete), allow undo.
Object.assign(W,{bk_title:['Check before restoring','রিস্টোরের আগে দেখে নাও'],bk_how:['Restore now adds to your data. Nothing is deleted. (Before, it replaced your lists.)','রিস্টোর এখন তোমার ডেটার সাথে যোগ করে। কিছু মোছে না। (আগে লিস্ট বদলে দিত।)'],
bk_old:['Already here','আগে থেকেই আছে'],bk_new:['New from backup','ব্যাকআপ থেকে নতুন'],bk_same:['Same in both','দুই জায়গায় একই'],bk_con:['Different (conflicts)','আলাদা (সংঘাত)'],
bk_rule:['For conflicts your current data is kept; for watch progress the newer one wins.','সংঘাতে এখনকার ডেটা থাকবে; দেখার অগ্রগতিতে নতুনটা থাকবে।'],bk_use:['Use the backup version for all conflicts','সব সংঘাতে ব্যাকআপেরটা নাও'],
bk_skip:['Skipped as invalid','ভুল বলে বাদ'],bk_fix:['Unsafe or unknown details removed','অচেনা বা অনিরাপদ তথ্য বাদ'],bk_apply:['Restore','রিস্টোর করো'],bk_cancel:['Cancel','বাতিল'],bk_undo:['Undo last restore','শেষ রিস্টোর ফেরাও'],bk_undone:['Restore undone','রিস্টোর ফেরানো হয়েছে'],
bk_big:['That backup is too large.','ব্যাকআপটা অনেক বড়।'],bk_off:['Could not check your cloud copy. Connect to the internet and try again.','ক্লাউডের কপি দেখা গেল না। ইন্টারনেট চালু করে আবার চেষ্টা করো।'],bk_nothing:['Nothing to change.','বদলানোর কিছু নেই।'],bk_space:['Not enough storage. Nothing was changed.','জায়গা নেই। কিছু বদলায়নি।'],bk_set:['Settings','সেটিংস'],bk_out:['You are signed out. If you sign in later, your cloud copy wins for items it already has.','তুমি সাইন ইন করা নেই। পরে সাইন ইন করলে ক্লাউডে যা আগে থেকে আছে সেখানে ক্লাউডেরটাই থাকবে।']});
const BK=(()=>{
const MAX_TEXT=4e6,MAX_ITEMS=5000;
const obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const goodId=s=>typeof s==='string'&&/^[\w-]{1,80}$/.test(s)&&!['__proto__','constructor','prototype'].includes(s);
const goodUrl=s=>typeof s==='string'&&s.length<=600&&/^https?:\/\/[^\s'"()\\<>@]+$/.test(s)&&!/[?&](api_?key|token|access_token)=/i.test(s);
const J=JSON.stringify;
function item(x,report){if(!obj(x)||!goodId(x.id))return null;const base=films.find(f=>f.id===x.id),out={id:x.id};
const title=typeof x.title==='string'&&x.title?x.title:base?.title;if(typeof title!=='string')return null;out.title=title.slice(0,300);
for(const[k,v]of Object.entries(x)){if(k==='id'||k==='title'||v===undefined||v===null)continue;let ok=false;
if(k==='year')ok=(typeof v==='number'&&Number.isFinite(v))||(typeof v==='string'&&v.length<=10);
else if(k==='genre')ok=['comedy','thriller','scifi','fantasy'].includes(v);
else if(k==='kind')ok=v==='classic'||v==='open';
else if(k==='en'||k==='bn'){ok=typeof v==='string';if(ok){out[k]=v.slice(0,5000);continue}}
else if(k==='img'||k==='back')ok=v===''||goodUrl(v);
else if(k==='src')ok=!!base&&v===base.src;
else if(k==='score')ok=Number.isFinite(v)&&v>=0&&v<=10;
else if(k==='date')ok=typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v);
if(ok)out[k]=v;else report.fixed++}
return out}
const COLORS=/^#[0-9a-f]{6}$/i;
const RULES={accent:v=>COLORS.test(v),calm:v=>typeof v==='boolean',auto:v=>typeof v==='boolean',resume:v=>typeof v==='boolean',cuebg:v=>typeof v==='boolean',speed:v=>[.5,.75,1,1.25,1.5,2].includes(v),size:v=>['small','medium','large'].includes(v),brand:v=>v===2,theme:v=>['midnight','amoled','plum','light'].includes(v),cue:v=>['white','yellow','cyan'].includes(v),cc:v=>['BD','IN','US','GB'].includes(v),addons:v=>Array.isArray(v)&&v.every(a=>Object.hasOwn(MANIFEST,a))};
// Returns a clean copy plus a report, or throws. Writes nothing.
function check(text){if(typeof text!=='string'||text.length>MAX_TEXT)throw'bk_big';let x;try{x=JSON.parse(text)}catch{throw'bad'}
if(!obj(x)||!obj(x.saved)||!obj(x.prog)||(x.rate!==undefined&&!obj(x.rate))||(x.cfg!==undefined&&!obj(x.cfg)))throw'bad';
for(const k of['saved','prog','rate'])if(Object.keys(x[k]||{}).length>MAX_ITEMS)throw'bk_big';
const report={skipped:0,fixed:0},out={saved:{},prog:{},rate:{},cfg:{}};
for(const v of Object.values(x.saved)){const f=item(v,report);if(!f||Object.hasOwn(out.saved,f.id)){report.skipped++;continue}out.saved[f.id]=f}
for(const v of Object.values(x.prog)){const f=obj(v)?item(v.f,report):null;
if(!f||!Number.isFinite(v.time)||v.time<0||!Number.isFinite(v.pct)){report.skipped++;continue}
const at=Number.isFinite(v.at)&&v.at>0&&v.at<Date.now()+864e5?v.at:0,e={f,time:v.time,pct:Math.min(100,Math.max(0,v.pct)),at};
if(Object.hasOwn(out.prog,f.id)){report.skipped++;if(out.prog[f.id].at>=at)continue}out.prog[f.id]=e}
for(const[k,v]of Object.entries(x.rate||{})){if(goodId(k)&&Number.isInteger(v)&&v>=1&&v<=5)out.rate[k]=v;else report.skipped++}
for(const[k,v]of Object.entries(x.cfg||{})){if(Object.hasOwn(RULES,k)&&RULES[k](v))out.cfg[k]=v;else report.fixed++}
return{data:out,report}}
const SECTIONS=['saved','prog','rate','cfg'];
const read=k=>{try{const v=JSON.parse(localStorage.getItem(pk(k)));return obj(v)?v:{}}catch{return{}}};
// Compare with what is on the device now. Only additions and chosen conflicts become changes.
function plan(data,useBackup){const p={old:0,added:[],same:0,conflicts:[],changes:[]};
for(const s of SECTIONS){const cur=s==='cfg'?{...cfg}:read(s);if(s!=='cfg')p.old+=Object.keys(cur).length;
for(const[id,v]of Object.entries(data[s])){const has=Object.hasOwn(cur,id),old=has?cur[id]:undefined;
// backup values go on top of current ones, so a detail the backup lacks is never removed
let after=v;if(has&&obj(old)&&s==='saved')after={...old,...v};else if(has&&obj(old)&&s==='prog')after={...old,...v,f:{...old.f,...v.f}};
const c={s,id,after};
if(!has){if(s!=='cfg')p.added.push(c);p.changes.push(c)}else if(J(old)===J(after))p.same++;
else{p.conflicts.push(c);if(useBackup||(s==='prog'&&(v.at||0)>(old.at||0)))p.changes.push(c)}}}
return p}
// Writes all keys or none. With spare, there must also be room left for the copy that cloud sync keeps.
function write(next,spare){const keys=Object.keys(next),prev=keys.map(k=>localStorage.getItem(k));
try{keys.forEach(k=>localStorage.setItem(k,J(next[k])));
if(spare){const need=Object.keys(localStorage).filter(k=>/^alo\.((p\d+\.)?(saved|prog|rate)|profiles|cfg|lang)$/.test(k)).reduce((n,k)=>n+localStorage.getItem(k).length+k.length,0)-(localStorage.getItem('alo.base')||'').length;
if(need>0){localStorage.setItem('alo.probe','x'.repeat(need));localStorage.removeItem('alo.probe')}}}
catch(e){keys.forEach(k=>localStorage.removeItem(k));keys.forEach((k,i)=>{try{if(prev[i]!==null)localStorage.setItem(k,prev[i])}catch{}});throw e}}
const owner=()=>store.get('owner','');
const readMarks=()=>{try{const m=JSON.parse(localStorage.getItem('alo.imported'));return Array.isArray(m)?m.filter(obj):[]}catch{return[]}};
function apply(changes){const next={},log=[],out=!user;let marks=readMarks();
for(const{s,id,after}of changes){const key=pk(s),cur=next[key]||(next[key]=s==='cfg'?{...cfg}:read(s));
const had=Object.hasOwn(cur,id),before=cur[id],h=sig(after),mine=m=>m.k===key&&m.id===id,prev=marks.find(mine);
log.push({key,s,id,had,before,h,mark:prev});marks=marks.filter(m=>!mine(m));
if(out||(!had&&s!=='cfg')){const chain=prev&&!prev.was&&had&&prev.h===sig(before),was=chain?prev.had:had;
marks.push({k:key,id,h,force:out||!!(chain&&prev.force),had:was,before:was?(chain?prev.before:before):undefined})}
cur[id]=after}
next['alo.undo']={owner:owner(),log};next['alo.imported']=marks;write(next,true);refresh()}
function undo(){let u;try{u=JSON.parse(localStorage.getItem('alo.undo'))}catch{}if(!u||u.owner!==owner())return false;const next={},gone=[];let marks=readMarks();
for(const c of u.log){const cur=next[c.key]||(next[c.key]=(()=>{try{return JSON.parse(localStorage.getItem(c.key))||{}}catch{return{}}})());
// leave anything that changed after the restore
if(!Object.hasOwn(cur,c.id)||sig(cur[c.id])!==c.h)continue;if(c.had)cur[c.id]=c.before;else{delete cur[c.id];if(c.s==='cfg')gone.push(c.id)}
marks=marks.filter(m=>m.k!==c.key||m.id!==c.id);
// if the cloud value changed after the restore, sync keeps the cloud value, not the undone one
if(c.had)marks.push({k:c.key,id:c.id,h:sig(c.before),was:c.h});else if(c.mark)marks.push(c.mark)}
next['alo.imported']=marks;write(next);localStorage.removeItem('alo.undo');
// settings that did not exist before must leave the running app too
for(const k of gone)delete cfg[k];refresh();return true}
function canUndo(){try{return JSON.parse(localStorage.getItem('alo.undo'))?.owner===owner()}catch{return false}}
function refresh(){const c=read('cfg');reloadData();for(const s of['cfg'])Object.assign(cfg,c);render();window.onUserData?.()}
return{check,plan,apply,undo,canUndo}})();
let pending=null;
function preview(){const{data,report}=pending,use=$('#bkuse')?.checked||false,p=BK.plan(data,use);
const name=c=>c.s==='cfg'?t('bk_set')+': '+c.id:(c.after.title||c.after.f?.title||by(c.id)?.title||c.id);
const list=l=>l.length?`<p class="note">${l.slice(0,8).map(c=>esc(name(c))).join(', ')}${l.length>8?' …':''}</p>`:'';
dlg.innerHTML=`<div class="head"><h3>${t('bk_title')}</h3></div><p>${t('bk_how')}</p>${user?'':`<p class="note">${t('bk_out')}</p>`}
<p><b>${t('bk_old')}:</b> ${p.old}<br><b>${t('bk_new')}:</b> ${p.added.length}</p>${list(p.added)}
<p><b>${t('bk_same')}:</b> ${p.same}<br><b>${t('bk_con')}:</b> ${p.conflicts.length}</p>${list(p.conflicts)}
${p.conflicts.length?`<p class="note">${t('bk_rule')}</p><label><input type="checkbox" id="bkuse" ${use?'checked':''}> ${t('bk_use')}</label>`:''}
<p class="note">${t('bk_skip')}: ${report.skipped} · ${t('bk_fix')}: ${report.fixed}</p>
<div class="acts"><button class="btn pri" data-bk="apply" ${p.changes.length?'':'disabled'}>${t('bk_apply')}</button><button class="btn" data-close>${t('bk_cancel')}</button></div>${p.changes.length?'':`<p class="note">${t('bk_nothing')}</p>`}`;show()}
async function startRestore(){const text=$('#bk').value;let checked;try{checked=BK.check(text)}catch(e){toast(typeof e==='string'?e:'bad');return}
// signed in: bring the newest cloud copy first, so the preview and the merge are current
if(user&&!(await window.syncNow?.())){toast(window.syncBad||'bk_off');return}
pending=checked;preview()}
addEventListener('click',async e=>{const b=e.target.closest('[data-import],[data-bk]');if(!b)return;
if(b.hasAttribute('data-import'))return startRestore();
if(b.dataset.bk==='undo'){// signed in: fetch the newest cloud copy first, so newer changes are left alone
if(user&&!(await window.syncNow?.())){toast(window.syncBad||'bk_off');return}
try{if(BK.undo()){toast('bk_undone');if(user)window.syncNow?.()}}catch{toast('bk_space')}return}
if(!pending)return;if(user&&!(await window.syncNow?.())){dlg.close();toast(window.syncBad||'bk_off');return}
try{BK.apply(BK.plan(pending.data,$('#bkuse')?.checked||false).changes);pending=null;dlg.close();toast('done')}catch{dlg.close();toast('bk_space')}});
addEventListener('change',e=>{if(e.target.id==='bkuse')preview()});
const beforeBackup=render;
render=function(){beforeBackup();if(tab==='set'&&!$('#q').value.trim()&&BK.canUndo())$('#bk')?.insertAdjacentHTML('afterend',`<p><button class="btn" data-bk="undo">${t('bk_undo')}</button></p>`)};
render();

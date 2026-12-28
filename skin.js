// Cinema home page and detail banner, layered over the core app.
Object.assign(W,{movies:['Movies','মুভি'],seriest:['Series','সিরিজ'],trendtv:['Trending series','ট্রেন্ডিং সিরিজ'],toptv:['Highest rated series','সর্বোচ্চ রেটিংয়ের সিরিজ'],top10:['Top 10 this week','এই সপ্তাহের সেরা ১০'],series:['Series people are watching','জনপ্রিয় সিরিজ'],popular:['Popular movies','জনপ্রিয় মুভি'],best:['Highest rated','সর্বোচ্চ রেটিং'],myvid:['Play my video','নিজের ভিডিও চালাও']});
let shelves={};
document.querySelector('.top').insertAdjacentHTML('afterbegin','<button class="find" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>');
addEventListener('click',e=>{if(e.target.closest('.find,[data-find]')){const open=!document.body.classList.contains('searching')||!!e.target.closest('[data-find]');document.body.classList.toggle('searching',open);const q=$('#q');if(open)setTimeout(()=>q.focus());else if(q.value){q.value='';found=[];render()}}else if(e.target.closest('[data-tab]'))document.body.classList.remove('searching')},true);
const real=h=>h.replace(/class="poster" style="(background-image:linear-gradient\(transparent 55%)/g,'class="poster real" style="$1');
// wide artwork cards with the title on the picture
const wide=f=>{const pic=f.back?f.back.replace('/w1280','/w780'):f.img;
return `<button class="card wide" data-open="${esc(f.id)}"><div class="poster" style="${pic?`background-image:linear-gradient(transparent 45%,#05030fe6),url('${esc(pic)}')`:art(f)}"><span>${esc(f.title)}</span>${prog[f.id]?`<i class="bar" style="width:${Number(prog[f.id].pct)||0}%"></i>`:''}</div></button>`};
const shelf=(k,l)=>l?.length?`<section class="sec"><div class="head"><h3>${t(k)}</h3><div class="arrows"><button class="btn" data-scroll="-1" aria-label="Previous">‹</button><button class="btn" data-scroll="1" aria-label="Next">›</button></div></div><div class="row">${l.map(wide).join('')}</div></section>`:'';
icons.movies='<path d="M4 8h16v12H4zM4 8l1-4 16 0-1 4M9 4L8 8M15 4l-1 4"/>';
icons.series='<path d="M3 5h18v12H3zM8 21h8"/>';
const hero=list=>{const i=slide%list.length,h=list[i];return `<section class="stage"><div class="art" style="${h.back?`background-image:url('${esc(h.back)}')`:art(h)}"></div><div><h2>${esc(h.title)}</h2><p class="clamp">${esc(h[lang]||h.en)}</p><div class="acts">${h.src?`<button class="btn pri" data-play="${esc(h.id)}">▶ ${t('play')}</button>`:''}<button class="btn ${h.src?'':'pri'}" data-open="${esc(h.id)}">${t('info')}</button><button class="btn" data-save="${esc(h.id)}" data-quiet>${saved[h.id]?'✓':'+'} ${t('lib')}</button></div></div><div class="pips">${list.map((_,n)=>`<button data-slide="${n}" class="${n===i?'on':''}" aria-label="${n+1}"></button>`).join('')}</div></section>`};
const inner_=render;
render=function(){inner_();const a=$('#app'),q=$('#q').value.trim();
$('#nav').innerHTML='<div class="logo"><img src="logo-mark.png" alt="">NOCTRA</div>'+['home','movies','series','browse','lib','addons','set'].map(k=>`<button data-tab="${k}" class="${tab===k?'on':''}"><svg viewBox="0 0 24 24">${icons[k]}</svg>${t(k==='series'?'seriest':k)}</button>`).join('');
const cine=!q&&['home','movies','series'].includes(tab);
if(!cine){a.querySelectorAll('.poster[style*="url("]').forEach(p=>p.classList.add('real'));return}
const movies=trend.filter(f=>f.back);
if(tab==='movies'){const l=shelves.popular||movies;a.innerHTML=(l.length?hero(l.slice(0,5)):'')+shelf('trend',trend)+shelf('popular',shelves.popular)+shelf('best',shelves.best)+shelf('free',films.filter(f=>f.src))+shelf('classic',films.filter(f=>f.kind==='classic'));return}
if(tab==='series'){const l=shelves.series||[];a.innerHTML=l.length?hero(l.slice(0,5))+shelf('trendtv',shelves.series)+shelf('series',shelves.poptv)+shelf('toptv',shelves.besttv):`<p class="empty sec">${t('loading')}</p>`;return}
a.innerHTML=hero(movies.length?movies.slice(0,5):['metro','sintel','nos','bunny'].map(by))+`<div class="quick"><label class="btn">▶ ${t('myvid')}<input class="file" id="mine" type="file" accept="video/*"></label><button class="btn" data-find>${t('tfind')}</button></div>`
+shelf('cont',recent().filter(p=>p.pct<95).map(p=>p.f))+shelf('top10',trend.slice(0,10))+shelf('popular',shelves.popular)+shelf('series',shelves.series)+shelf('best',shelves.best)+shelf('free',films.filter(f=>f.src))+shelf('classic',films.filter(f=>f.kind==='classic'))+shelf('top',Object.keys(rate).filter(n=>rate[n]>=4).map(by).filter(Boolean))};
// "+ My list" on the hero saves without opening the sheet
addEventListener('click',e=>{const b=e.target.closest('[data-quiet]');if(!b)return;e.stopPropagation();const f=by(b.dataset.save);saved[f.id]?delete saved[f.id]:saved[f.id]=f;store.set('saved',saved);render()},true);
const open_=detail;
detail=function(f){const p=open_(f);if(f.back)dlg.querySelector('.det')?.insertAdjacentHTML('beforebegin',`<div class="banner" style="background-image:url('${esc(f.back)}')"></div>`);return p};
for(const[k,path]of[['popular','movie/popular'],['best','movie/top_rated'],['series','trending/tv/week'],['poptv','tv/popular'],['besttv','tv/top_rated']])tmdb(path).then(l=>{if(!l.length)return;const p=path.includes('tv')?'v':'t';l.forEach(f=>f.id=p+f.id.slice(1));shelves[k]=l;(window.shelfItems||=[]).push(...l);if(!dlg.open&&['home','movies','series'].includes(tab))render()}).catch(()=>{});
render();

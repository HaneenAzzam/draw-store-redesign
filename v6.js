/* DRAW v6 */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const WA='https://wa.me/966539429060', MAIL='draw.k.co@gmail.com';
const P=PRODUCTS, by=id=>P.find(p=>p.id===id);
const AGES=[...new Set(P.flatMap(p=>p.sizes))].sort((a,b)=>parseInt(a)-parseInt(b));
const COLORS=[...new Set(P.map(p=>p.color))];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('draw:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('draw:'+k,JSON.stringify(v))}catch{}}};
let cart=store.get('cart',[]).filter(l=>by(l.id)), fav=store.get('fav',[]).filter(by);

const ic=(n,c='')=>`<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const img=(id,n,alt='',o={})=>{const [w,h]=by(id).imgs[n-1];return `<img src="img/${id}-${n}${o.s?'-s':''}.webp" ${o.s&&!o.only?`srcset="img/${id}-${n}-s.webp 480w, img/${id}-${n}.webp ${w}w" sizes="${o.sizes||'(min-width:1000px) 24vw, 46vw'}"`:''} width="${w}" height="${h}" alt="${alt}" ${o.eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`};
const sar=n=>`<span>${n} ريال</span>`;
const age=s=>`<span class="en">${s}</span>`;
const range=p=>`من ${p.sizes[0].split('-')[0]} إلى ${p.sizes.at(-1).split('-')[1]} سنة`;
const wa=t=>`${WA}?text=${encodeURIComponent(t)}`;
const favBtn=p=>`<button class="fav" data-fav="${p.id}" aria-pressed="${fav.includes(p.id)}" aria-label="أضيفي ${p.name} للمفضلة">${ic('heart')}</button>`;
const card=p=>`<article class="card"><div class="im">${img(p.id,1,p.name,{s:1})}${img(p.id,2,'',{s:1,only:1})}
<button class="q" data-quick="${p.id}" aria-label="إضافة سريعة: ${p.name}">${ic('plus')}<span>إضافة سريعة</span></button>${favBtn(p)}</div>
<div class="in"><h3><a href="#/p/${p.id}">${p.name}</a></h3><div class="pr">${sar(p.price)}</div><div class="ag">${kind(p)}</div></div></article>`;
const kind=p=>p.type==='set'?`طقم، ${p.pieces===2?'قطعتين':p.pieces+' قطع'}`:'فستان';

const head=(t,s,h)=>`<div class="sh"><h2>${t}</h2>${h?`<a class="lk" href="${h}">عرض الكل</a>`:''}</div>`;
const cntOf=t=>{const n=P.filter(p=>p.type===t).length;return n>10?n+' قطعة':n+' قطع'};
const NAV=[['المجموعة','#/shop'],['الإطلالات','#/looks'],['عن DRAW','#/about'],['دليل المقاس','#/ages'],['تواصل','#/contact']];
const HELP=[['دليل المقاس','#/ages'],['الشحن والتوصيل','#/shipping'],['الاستبدال والاسترجاع','#/returns'],['تواصل معنا','#/contact']];
const link=([t,h,c])=>`<a href="${h}" ${c?`class="${c}"`:''} ${h[0]!=='#'?'target="_blank" rel="noopener"':''}>${t}</a>`;

/* ---------- الصفحات ---------- */
const agesBlock=()=>`<div class="ages">${AGES.map(a=>`<a href="#/shop?age=${a}" aria-label="عمر ${a} سنوات">${age(a)}</a>`).join('')}</div>`;
const FAQ=[
 ['كيف أختار المقاس؟','كل قطعنا مرقّمة بعمر البنت بالسنوات، من 3 إلى 14 سنة. وإذا كانت بين مقاسين، أرسلي لنا العمر والطول ونقول لك الأنسب.'],
 ['كم تكلفة التوصيل؟','تختلف حسب عنوانك، وتظهر لك في صفحة الدفع قبل تأكيد الطلب. نوصّل داخل المملكة العربية السعودية.'],
 ['أقدر أستبدل أو أسترجع؟','الاستبدال خلال 14 يوم والاسترجاع خلال 7 أيام من الاستلام، والقطعة بحالتها الأصلية ومعها بطاقاتها.'],
 ['كيف أتابع طلبي؟','توصلك رسالة برقم التتبع أول ما تطلع الشحنة، وتقدرين تتابعينها من صفحة تتبع الطلب.'],
 ['وصلتني القطعة وفيها عيب، وش أسوي؟','تواصلي معنا خلال يومين من الاستلام، وشحن الاستبدال علينا.']];
const eid=()=>{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric'}),d=new Date();d.setHours(0,0,0,0);for(let i=0;i<400;i++){d.setDate(d.getDate()+1);const o={};f.formatToParts(d).forEach(x=>o[x.type]=x.value);if(o.month==='10'&&o.day==='1')return d}return null};
const DR=[['b-06','b-06-3',808,1132],['12-a','12-a-2',788,1002],['12-b','12-b-3',836,1136],['11-b','11-b-3',617,957]];
const sk=(k,c='')=>{const d=DR.find(x=>x[1]===k);return `<img ${c?`class="${c}"`:''} src="img/sk-${k}.webp" width="${d[2]}" height="${d[3]}" alt="" loading="lazy">`};
const short=p=>p.name.replace(/^(فستان|طقم) /,'');
const aboutBlock=()=>`<div class="abt"><div class="rv"><h2>التفصيلة عندنا أول</h2><p class="say">نختار تصاميمنا من تركيا قطعة قطعة، وندوّر على الأشياء الصغيرة: وردة عند الخصر، تطريز على الظهر، وحقيبة من نفس القماش.</p>PLACE</div><div class="im6 p1 rv" style="--d:.08s">${img('01',4,'بنت بفستان مورّد ومعطف ترنش بيج')}</div><div class="im6 p2 rv" style="--d:.16s">${img('09',2,'بنت بطقم كاروهات وردي وحقيبة')}</div></div>`;
const anatomy=()=>`<div class="ana rv"><h2>ريد رويال، قطعة قطعة</h2><div class="st">${sk('b-06-3','s')}<img class="c" src="img/cut-b-06-3.webp" width="808" height="1132" alt="بنت بطقم ريد رويال: جاكيت أحمر وفستان كاروهات وحقيبة" loading="lazy">
<svg class="ld" viewBox="0 0 1232 680" aria-hidden="true"><path pathLength="1" d="M940 135C880 118 780 176 690 250"/><path pathLength="1" d="M940 318C880 300 740 330 652 352"/><path pathLength="1" d="M940 522C890 512 810 545 745 588"/><path pathLength="1" d="M292 278C350 262 400 420 425 520"/><path pathLength="1" d="M292 600C370 650 480 640 540 566"/>${[[690,250],[652,352],[745,588],[425,520],[545,556]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</svg>
<div class="nt"><div><h3>الياقة</h3><p>كشكشة بيضاء وفيونكة مزخرفة</p></div><div><h3>الجاكيت</h3><p>أحمر قصير بلمسات براقة</p></div><div><h3>التنورة</h3><p>طبقات من الدانتيل الأبيض على الحواف</p></div><div><h3>الأكمام</h3><p>طويلة، وأطرافها ريش أحمر</p></div><div><h3>الحقيبة</h3><p>فصوص لامعة وسلسلة فضية</p></div></div></div>
<div class="end"><b>269 ريال</b><a class="btn dark" href="#/p/b-06">شوفي الطقم</a></div></div>`;
function home(){
  const e=eid(),n=e?Math.ceil((e-Date.now())/864e5):0, dn=n===1?'يوم واحد':n===2?'يومين':n<11?n+' أيام':n+' يوم';
  const X=['13','b-06','12-a','12-b','07','01','11-b','10','09'];
  const fx=(k,id,t,d)=>`<a href="#/p/${id}"><div class="im6"><img src="img/fx-${k}.webp" width="341" height="454" alt="" loading="lazy"></div><b>${t}</b><small>${d}</small></a>`;
  return `<div class="home"><section class="hero6"><div class="box ht"><h1>ارسمي فرحتها</h1><div><p>DRAW أزياء بناتية للأعياد والحفلات، من عمر 3 إلى 14 سنة.</p><div class="go"><a class="btn dark" href="#/shop">شوفي المجموعة</a><small>مرّري يدك على الرسمة ولوّنيها</small></div></div></div>
<div class="rsm" id="line">${DR.map(([id,k,w,h],i)=>`<a class="fig6" href="#/p/${id}" tabindex="-1" aria-hidden="true" draggable="false"><img src="img/sk-${k}.webp" width="${w}" height="${h}" alt="" ${i?'':'fetchpriority="high"'}><canvas data-k="${k}"></canvas></a>`).join('')}</div>
<div class="box names">${DR.map(([id])=>`<a href="#/p/${id}">${short(by(id))}<small>${range(by(id))}</small></a>`).join('')}</div></section>

<section class="sec box">${aboutBlock().replace('PLACE','<a class="lk" href="#/about">اعرفي أكثر عن DRAW</a>')}</section>

<section class="sec box">${anatomy()}</section>

<section class="sec"><div class="box rv"><h2>قصّة وحدة، بلونين</h2><p class="lead">نفس الكتف المفتوح ونفس ورد الخصر. أزرق سماوي لحفلة نهار، وأبيض لليلة كبيرة.</p></div><div class="duo"><a href="#/p/12-a"><div class="im6">${img('12-a',1,'بنت بفستان أزرق سماوي')}</div><span>زهرة السماء<small>229 ريال</small></span></a><a href="#/p/12-b"><div class="im6">${img('12-b',4,'بنت بفستان أبيض عاجي')}</div><span>لؤلؤة<small>229 ريال</small></span></a></div></section>

<section class="sec box"><div class="sh rv" style="margin:0"><h2>المجموعة</h2><a class="lk" href="#/shop">كل القطع، ${P.length}</a></div><div class="ix" id="ix"><div class="pv" aria-hidden="true">${X.map((i,k)=>img(i,1).replace('<img',`<img ${k?'':'class="on"'}`)).join('')}</div><ul>${X.map((i,k)=>{const p=by(i);return `<li><a href="#/p/${i}" data-ix="${k}" ${k?'':'class="on"'}>${img(i,1,'',{s:1,only:1})}<span><b>${short(p)}</b><small>${kind(p)}<em>، ${range(p)}</em></small></span><i>${p.price} ريال</i></a></li>`}).join('')}</ul></div></section>

<section class="sec box"><h2 class="rv">من قريب</h2><div class="fx">${fx('embroid','11-b','تطريز','على ظهر لافندر')}${fx('lace','13','دانتيل','فستان روز كوتور')}${fx('tweed','02','كاروهات ولؤلؤ','جيوب كاروهات أزرق')}${fx('flower','12-b','ورد بارز','خصر لؤلؤة')}${fx('tulle','10','تول','تنورة دِنيم بلوسوم')}${fx('bag','b-06','فصوص لامعة','حقيبة ريد رويال')}</div></section>

<section class="sec box fd" id="fd"><h2 class="rv">خلّينا نختار معك</h2><p class="q">أبي <select name="t" aria-label="النوع"><option value="">قطعة</option><option value="dress">فستان</option><option value="set">طقم</option></select> لبنت عمرها <select name="a" aria-label="العمر">${AGES.map(a=>`<option value="${a}" ${a==='5-6'?'selected':''}>${a.replace('-',' إلى ')}</option>`).join('')}</select> سنة، <select name="c" aria-label="اللون"><option value="">بأي لون</option>${COLORS.map(c=>`<option value="${c}">لونه ${c}</option>`).join('')}</select></p><div class="res"><span role="status"></span><a class="lk" href="#/shop">شوفيها كلها</a></div><div class="grid"></div></section>

<section class="sec box pre"><div class="rv"><h2>قبل ما تطلبين</h2><p class="lead">وإذا بقى عندك سؤال، راسلينا بالواتساب.</p><a class="btn line" href="${WA}" target="_blank" rel="noopener">راسلينا</a></div><div class="qs">${FAQ.map(([q,a],i)=>`<details name="faq" ${i?'':'open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>

<section class="cl"><div class="box"><div><h2>${n?`العيد بعد ${dn}`:'مناسبتها قريبة؟'}</h2><p>${n?'حسب تقويم أم القرى. اختاري إطلالتها من الآن، ويكون عندك وقت لو احتجتي تبدّلين المقاس.':'اختاري إطلالتها من الآن.'}</p><div class="go"><a class="btn" href="#/shop">اختاري إطلالتها</a><a class="btn o" href="#/looks">تفرّجي على الإطلالات</a></div></div><div class="w" aria-hidden="true">${sk('12-b-3')}${sk('12-a-2')}${sk('11-b-3')}</div></div></section></div>`;
}
function looks(){
  const L=[['b-06',[2,3,4],'أحمر العيد','جاكيت أحمر فوق كاروهات ودانتيل.'],['10',[1,2,4],'جينز وتول','جاكيت مورّد فوق تنورة تلمع.'],['12-a',[4,2,3],'زهرة السماء','أزرق سماوي وورد على الكتف والخصر.'],['01',[3,4,2],'يوم خريف','ترنش بيج فوق فستان مورّد.'],['13',[2,3,4],'وردي ودانتيل','جاكيت مرصّع وحقيبة بيضاء.'],['08',[1,4,3],'كاروهات بنفسجي','كشكشة بيضاء وفيونكة للشعر.'],['12-b',[4,2,3],'ليلة لؤلؤ','أبيض عاجي بلمعة ناعمة.'],['11-b',[1,3,2],'لافندر','والمفاجأة بتطريز الظهر.']];
  return `<div class="box pg"><h1>الإطلالات</h1><p class="lead">ثمان إطلالات من مجموعة DRAW، وكل وحدة تقدرين تطلبينها كاملة.</p><div class="lkb">${L.map(([id,n,t,d],k)=>`<article class="lb">${n.map((x,i)=>`<a class="im6 rv" style="--d:${i*.08}s" href="#/p/${id}" ${i?'tabindex="-1" aria-hidden="true"':`aria-label="${by(id).name}"`}>${img(id,x,'',{eager:!k&&!i})}</a>`).join('')}<div class="t rv"><h2>${t}</h2><p>${d}</p><a class="lk" href="#/p/${id}">${by(id).name}، ${by(id).price} ريال</a></div></article>`).join('')}</div></div>`;
}
const about=()=>`<div class="box pg"><h1>عن DRAW</h1><p class="lead">DRAW اسم سعودي للأزياء البناتية الراقية. صُنع في تركيا، واختير بحب في السعودية.</p><section class="sec" style="margin-top:56px">${aboutBlock().replace('PLACE','<a class="lk" href="#/looks">تفرّجي على الإطلالات</a>')}</section><section class="sec">${anatomy()}</section></div>`;
const docp=a=>`<div class="doc"><nav aria-label="صفحات المساعدة">${HELP.map(([t,h])=>`<a href="${h}" ${h==='#/'+a?'aria-current="page"':''}>${t}</a>`).join('')}</nav><div class="dc">${DOC[a]()}</div></div>`;

/* ---------- الرسمة: قناع يتلوّن مع حركة اليد ---------- */
let stopDraw=()=>{};
function sketch(){
  const box=$('#line'); if(!box)return;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let alive=true,touched=false,dirty=new Set(),raf=0;
  const F6=$$('.fig6',box).filter(a=>a.offsetWidth).map(a=>{const c=$('canvas',a),m=document.createElement('canvas'),im=new Image();return {a,c,m,im,x:c.getContext('2d'),mx:m.getContext('2d')}});
  const size=f=>{const w=f.a.offsetWidth,h=f.a.offsetHeight,d=Math.min(devicePixelRatio||1,1.75);const keep=f.m.width?Object.assign(document.createElement('canvas'),{width:f.m.width,height:f.m.height}):0;if(keep)keep.getContext('2d').drawImage(f.m,0,0);
    f.w=w;f.h=h;f.d=d;for(const k of [f.c,f.m]){k.width=w*d;k.height=h*d}f.mx.lineCap=f.mx.lineJoin='round';if(keep)f.mx.drawImage(keep,0,0,f.m.width,f.m.height);dirty.add(f)};
  const paint=()=>{raf=0;dirty.forEach(f=>{const {x,c}=f;x.globalCompositeOperation='source-over';x.clearRect(0,0,c.width,c.height);x.drawImage(f.m,0,0);x.globalCompositeOperation='source-in';x.drawImage(f.im,0,0,c.width,c.height)});dirty.clear()};
  const ask=()=>{if(!raf)raf=requestAnimationFrame(paint)};
  /* خط قلم تلوين: خط عريض وحواليه خطوط أرفع تعطي الحافة شكل يد */
  const seg=(f,x0,y0,x1,y1,w)=>{const m=f.mx,d=f.d;for(const [o,k,a] of [[0,1,1],[.42,.3,.7],[-.42,.3,.7],[.56,.12,.9],[-.56,.12,.9]]){m.globalAlpha=a;m.lineWidth=w*k*d;m.beginPath();m.moveTo((x0+o*w)*d,(y0-o*w*.5)*d);m.lineTo((x1+o*w)*d,(y1-o*w*.5)*d);m.stroke()}m.globalAlpha=1;dirty.add(f);ask()};
  const auto=(f,to,ms)=>new Promise(res=>{const N=9,pt=t=>{const r=t*N,i=Math.floor(r),u=r-i;return [(i%2?1-u:u)*f.w*1.1-f.w*.05,(i+u)*f.h/N*1.02+Math.sin(r*9)*4]};let t0=0,p=0;const st=n=>{if(!alive)return;t0||=n;const q=Math.min(1,(n-t0)/ms)*to;while(p<q){const a=pt(p);p=Math.min(q,p+.008);const b=pt(p);seg(f,...a,...b,f.h/N*1.9)}q<to?requestAnimationFrame(st):res()};requestAnimationFrame(st)});
  F6.forEach(f=>{f.im.src='img/cut-'+f.c.dataset.k+'.webp'});
  const ro=new ResizeObserver(()=>{F6.forEach(f=>{if(f.a.offsetWidth&&(f.a.offsetWidth!==f.w))size(f)});ask()});
  Promise.all([document.fonts.ready,...F6.map(f=>f.im.decode().catch(()=>{})),...$$('img',box).map(i=>i.decode().catch(()=>{}))]).then(async()=>{
    if(!alive)return;F6.forEach(size);ro.observe(box);
    if(calm){const f=F6[0];f.mx.fillRect(0,0,f.m.width,f.m.height);dirty.add(f);ask();return}
    await auto(F6[0],1,1900);if(!alive)return;F6[0].mx.fillRect(0,0,F6[0].m.width,F6[0].m.height);dirty.add(F6[0]);ask();
    if(!touched&&alive)await auto(F6[Math.min(2,F6.length-1)],.5,1300);
  });
  let last=null,moved=0;
  const at=e=>F6.map(f=>{const r=f.a.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]});
  const go=e=>{const n=at(e);if(last&&F6[0].w){touched=true;const w=Math.max(44,F6[0].h*.13);F6.forEach((f,i)=>{const [x,y]=n[i];if(x>-w&&x<f.w+w)seg(f,...last[i],x,y,w)});moved+=Math.hypot(n[0][0]-last[0][0],n[0][1]-last[0][1])}last=n};
  box.addEventListener('pointerdown',e=>{last=null;moved=0;go(e)});
  box.addEventListener('pointermove',go);
  box.addEventListener('pointerleave',()=>last=null);
  box.addEventListener('pointercancel',()=>last=null);
  box.addEventListener('dragstart',e=>e.preventDefault());
  box.addEventListener('click',e=>{if(moved>8&&e.detail){e.preventDefault()}},true);
  stopDraw=()=>{alive=false;ro.disconnect();cancelAnimationFrame(raf)};
}
function find(){
  const b=$('#fd');if(!b)return;const [t,a,c]=$$('select',b).map(s=>s.value);
  const r=P.filter(p=>(!t||p.type===t)&&p.sizes.includes(a)&&(!c||p.color===c));
  $('.grid',b).innerHTML=r.slice(0,4).map(card).join('');
  $('[role=status]',b).textContent=r.length?(r.length===1?'عندنا قطعة وحدة تناسبها':r.length===2?'عندنا قطعتين تناسبها':`عندنا ${r.length} ${r.length>10?'قطعة':'قطع'} تناسبها`):'ما عندنا قطعة بهالاختيار، جرّبي لون ثاني.';
  const q=new URLSearchParams(Object.entries({type:t,age:a,color:c}).filter(([,v])=>v));const l=$('.res a',b);l.href='#/shop?'+q;l.hidden=!r.length;
}
let io;
function start(){
  stopDraw();stopDraw=()=>{};sketch();find();
  $('#foot').classList.toggle('fl',!!$('.cl'));
  io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('.rv').forEach(e=>io.observe(e));
  const ix=$('#ix');if(ix){const f=e=>{const a=e.target.closest('[data-ix]');if(!a)return;$$('[data-ix]',ix).forEach(x=>x.classList.toggle('on',x===a));$$('.pv img',ix).forEach((x,i)=>x.classList.toggle('on',i===+a.dataset.ix))};ix.addEventListener('mouseover',f);ix.addEventListener('focusin',f)}
}

let F={};
const readF=q=>({type:q.get('type')||'',age:q.get('age')||'',color:q.get('color')||'',max:q.get('max')||'',sort:q.get('sort')||''});
const LBL={type:{dress:'فساتين',set:'أطقم'},max:{180:'أقل من 180 ريال',230:'أقل من 230 ريال'}};
const lab=(k,v)=>k==='age'?`عمر ${age(v)}`:LBL[k]?.[v]||v;
function filters(n){
  const g=(k,t,vals,open)=>`<details class="fg" ${open||F[k]?'open':''}><summary>${t}</summary><div ${k!=='color'?'class="w"':''}>${vals.map(v=>`<label><input type="radio" name="${n}-${k}" data-f="${k}" value="${v}" ${F[k]===v?'checked':''}><span>${k==='age'?age(v):lab(k,v)}</span></label>`).join('')}</div></details>`;
  return g('type','النوع',['dress','set'],1)+g('age','العمر',AGES,1)+g('color','اللون',COLORS)+g('max','السعر',['180','230']);
}
const rows=()=>[['type','النوع',['dress','set']],['age','العمر',AGES],['color','اللون',COLORS],['max','السعر',['180','230']]].map(([k,t,v])=>`<div class="fr6" role="radiogroup" aria-label="${t}"><b>${t}</b><div>${v.map(x=>`<label><input type="radio" name="a-${k}" data-f="${k}" value="${x}" ${F[k]===x?'checked':''}><span>${k==='age'?age(x):lab(k,x)}</span></label>`).join('')}</div></div>`).join('');
const goF=o=>{const q=new URLSearchParams(Object.entries({...F,...o}).filter(([,v])=>v));keepY=true;location.hash='#/shop'+(q+''?'?'+q:'')};
const list=()=>{let a=P.filter(p=>(!F.type||p.type===F.type)&&(!F.age||p.sizes.includes(F.age))&&(!F.color||p.color===F.color)&&(!F.max||p.price<+F.max));
  if(F.sort)a=[...a].sort((x,y)=>F.sort==='low'?x.price-y.price:y.price-x.price);return a};
function shop(q){
  F=readF(q);const a=list(), on=['type','age','color','max'].filter(k=>F[k]);
  const t=on.length===1&&['type','max'].includes(on[0])?lab(on[0],F[on[0]]):F.type?LBL.type[F.type]:'المجموعة';
  return `<div class="wrap box"><nav class="crumb" aria-label="المسار"><a href="#/">الرئيسية</a><span>/</span><span>${t}</span></nav><h1>${t}</h1><nav class="tabs" aria-label="النوع">${[['','الكل'],['dress','فساتين'],['set','أطقم']].map(([v,n])=>`<a href="#/shop${v?'?type='+v:''}" ${F.type===v?'aria-current="page"':''}>${n}</a>`).join('')}</nav>
<div class="shop"><aside aria-label="التصفية">${rows()}</aside><div>
<div class="tools"><button class="fb" data-open="filters">التصفية${on.length?` (${on.length})`:''}</button><output>${a.length===1?'قطعة واحدة':a.length===2?'قطعتان':a.length+(a.length>10||!a.length?' قطعة':' قطع')}</output><select id="sort" aria-label="الترتيب"><option value="">ترتيبنا</option><option value="low" ${F.sort==='low'?'selected':''}>السعر من الأقل</option><option value="high" ${F.sort==='high'?'selected':''}>السعر من الأعلى</option></select></div>
${on.length?`<div class="chips">${on.map(k=>`<button data-clear="${k}" aria-label="إزالة ${F[k]}">${lab(k,F[k])}${ic('x')}</button>`).join('')}</div>`:''}
${a.length?`<div class="grid ${on.length||F.sort?'':'all'}">${a.map(card).join('')}</div>`:`<div class="empty">${ic('dress')}<p>ما لقينا قطعة بهالاختيارات. جرّبي عمر أو لون ثاني.</p><a class="btn line" href="#/shop">شوفي المجموعة</a></div>`}</div></div></div>`;
}
const sizes=(p,sel)=>`<div class="sz" role="radiogroup" aria-label="المقاس بالعمر">${p.sizes.map((s,i)=>`<button role="radio" aria-checked="${s===sel}" tabindex="${sel?(s===sel?0:-1):(i?-1:0)}" data-size="${s}" aria-label="${s} سنوات">${age(s)}</button>`).join('')}</div><div class="err" role="alert"></div>`;
let cur=null, pick='';
function product(id){
  const p=by(id); if(!p)return miss();
  cur=p; pick=p.sizes.includes(F.age)?F.age:'';
  const rel=P.filter(x=>x.id!==id&&(x.type===p.type||x.color===p.color)).slice(0,8);
  return `<div class="wrap box pd"><div class="pdp"><div class="gal"><div class="tr" id="tr" tabindex="0" aria-label="صور ${p.name}">${p.imgs.map((_,i)=>img(id,i+1,`${p.name}، صورة ${i+1}`,{eager:!i})).join('')}</div>
<div class="dots">${p.imgs.map((_,i)=>`<button data-go="${i}" aria-current="${!i}" aria-label="صورة ${i+1}"></button>`).join('')}</div>
<div class="th">${p.imgs.map((_,i)=>`<button data-go="${i}" aria-current="${!i}" aria-label="صورة ${i+1}">${img(id,i+1,'',{s:1,only:1})}</button>`).join('')}</div></div>
<div class="info"><nav class="crumb" aria-label="المسار"><a href="#/">الرئيسية</a><span>/</span><a href="#/shop?type=${p.type}">${LBL.type[p.type]}</a></nav>
<div class="nm"><h1>${p.name}</h1>${favBtn(p)}</div><div class="cost"><b>${sar(p.price)}</b>${p.pieces?`<span>الطقم ${p.pieces===2?'قطعتين':p.pieces+' قطع'}</span>`:''}</div>
<div class="szh"><span>المقاس بالعمر</span><button data-guide>محتارة بالمقاس؟</button></div><div id="psz">${sizes(p,pick)}</div>
<div class="stack"><button class="btn dark full" data-add>أضيفي لحقيبتي</button><button class="btn line full" data-favt="${id}">${fav.includes(id)?'محفوظة بالمفضلة':'احفظيها بالمفضلة'}</button></div>
<ul class="prom"><li>${ic('truck')}توصيل داخل السعودية، والتكلفة تظهر قبل تأكيد الطلب.</li><li>${ic('swap')}استبدال خلال 14 يوم، واسترجاع خلال 7 أيام من الاستلام.</li></ul>
<div class="acc"><details open><summary>الوصف</summary><div class="bd">${p.desc}</div></details>
<details><summary>التفاصيل</summary><div class="bd"><ul>${p.details.map(d=>{const i=d.indexOf(':');return i>0?`<li><b>${d.slice(0,i)}</b><span>${d.slice(i+1)}</span></li>`:`<li><span>${d}</span></li>`}).join('')}</ul></div></details>
<details><summary>عندك سؤال عن القطعة؟</summary><div class="bd"><p>راسلينا بالواتساب ونجاوبك على المقاس أو القماش.</p><p><a class="btn line" style="margin-top:12px" target="_blank" rel="noopener" href="${wa('السلام عليكم، عندي سؤال عن '+p.name)}">اسألي عن ${p.name}</a></p></div></details></div></div></div></div>
<section class="sec box">${head('قريبة من ذوقك','','#/shop?type='+p.type)}<div class="grid four">${rel.map(card).join('')}</div></section>
<div class="buy"><b>${sar(p.price)}</b><button class="btn dark" data-add>أضيفي لحقيبتي</button></div>`;
}
const favs=()=>`<div class="wrap box"><h1 style="margin-bottom:20px">المفضلة</h1>${fav.length?`<div class="grid">${fav.map(i=>card(by(i))).join('')}</div>`:`<div class="empty">${ic('dress')}<p>ما حفظتي قطع للحين. اضغطي على القلب عند أي قطعة تعجبك.</p><a class="btn line" href="#/shop">شوفي المجموعة</a></div>`}</div>`;
const miss=()=>`<div class="empty">${ic('dress')}<p>هالصفحة ما هي موجودة.</p><a class="btn line" href="#/">الرئيسية</a></div>`;
const DOC={
 ages:()=>`<h1>المقاسات حسب العمر</h1><p>كل قطعنا مرقّمة بعمر البنت بالسنوات. اختاري العمر وشوفي القطع المتوفرة بمقاسه.</p><div style="margin:22px 0">${agesBlock()}</div><h2>محتارة بين مقاسين؟</h2><p>أرسلي لنا عمر بنتك وطولها واسم القطعة، ونقول لك المقاس الأنسب.</p><a class="btn dark" target="_blank" rel="noopener" href="${wa('السلام عليكم، أحتاج مساعدة باختيار المقاس. عمر بنتي: ، طولها: ، القطعة: ')}">اسألينا بالواتساب</a>`,
 shipping:()=>`<h1>الشحن والتوصيل</h1><ul><li>نوصّل داخل المملكة العربية السعودية.</li><li>تكلفة التوصيل لعنوانك تظهر في صفحة الدفع قبل تأكيد الطلب.</li><li>توصلك رسالة برقم التتبع أول ما تطلع الشحنة.</li><li>إذا وصل الطلب ناقص أو متضرر، تواصلي معنا خلال يومين من الاستلام.</li></ul><a class="btn line" target="_blank" rel="noopener" href="https://draw.uqail.com/track">تتبّعي طلبك</a>`,
 returns:()=>`<h1>الاستبدال والاسترجاع</h1><h2>المدة</h2><p>الاستبدال خلال 14 يوم من الاستلام حسب توفر المنتج، والاسترجاع خلال 7 أيام.</p><h2>الشروط</h2><ul><li>القطعة بحالتها الأصلية بدون استخدام أو غسل أو تعديل.</li><li>البطاقات والتغليف الأصلي موجودين.</li><li>رقم الطلب مرفق مع طلبك.</li></ul><h2>تكلفة الشحن</h2><p>على العميلة إذا كان السبب تغيير الرغبة أو المقاس، وعلينا إذا كان في القطعة عيب أو وصلت غير المطلوبة.</p><h2>رجوع المبلغ</h2><p>على نفس وسيلة الدفع خلال 7 إلى 14 يوم عمل بعد استلام القطعة وفحصها.</p><a class="btn dark" target="_blank" rel="noopener" href="${wa('السلام عليكم، أرغب باستبدال أو استرجاع طلب رقم: ')}">ابدئي الطلب بالواتساب</a>`,
 contact:()=>`<h1>تواصل معنا</h1><p>عندك سؤال عن قطعة أو مقاس أو طلب؟ راسلينا.</p><ul style="margin-top:14px"><li>واتساب: <a class="en" href="${WA}" target="_blank" rel="noopener">+966 53 942 9060</a></li><li>البريد: <a class="en" href="mailto:${MAIL}">${MAIL}</a></li></ul><a class="btn dark" href="${WA}" target="_blank" rel="noopener">افتحي الواتساب</a>`,
 };

/* ---------- التوجيه ---------- */
let keepY=false;
function route(){
  $$('dialog[open]').forEach(d=>d.close());
  const [path,qs]=location.hash.replace(/^#\/?/,'').split('?'), q=new URLSearchParams(qs||''), [a,b]=path.split('/');
  if(a==='main')return;
  if(a!=='shop'&&a!=='p')F={};
  const m=$('#main'), y=scrollY;
  document.body.classList.toggle('onp',a==='p'&&!!by(b));
  m.innerHTML=!a?home():a==='shop'?shop(q):a==='p'?product(b):a==='fav'?favs():a==='looks'?looks():a==='about'?about():DOC[a]?docp(a):miss();
  const h=$('h1',m)?.textContent; document.title=(a&&h?h+' | ':'')+(a?'DRAW':'DRAW | أزياء بناتية');
  $$('#nav a').forEach(e=>e.getAttribute('href')===(location.hash||'#/').split('?')[0]?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));
  scrollTo(0,keepY?y:0); keepY=false; gallery(); start();
}
function gallery(){
  const t=$('#tr'); if(!t)return; let k=0;
  t.addEventListener('scroll',()=>{const i=Math.round(Math.abs(t.scrollLeft)/t.clientWidth);if(i!==k){k=i;$$('[data-go]').forEach(b=>b.setAttribute('aria-current',+b.dataset.go===i))}},{passive:true});
}

/* ---------- السلة ---------- */
const open=id=>{render[id]?.();const d=$('#'+id);if(!d.open)d.showModal();if(id==='search')$('input',d).focus()};
const dh=t=>`<div class="dh"><h2>${t}</h2><button class="ib" data-close aria-label="إغلاق">${ic('x')}</button></div>`;
const render={
 menu(){$('#menu').innerHTML=dh('القائمة')+`<div class="db"><nav class="mn" aria-label="الأقسام">${NAV.map(link).join('')}</nav><nav class="mn sm" aria-label="المساعدة">${HELP.slice(1,3).map(link).join('')}${link(['المفضلة','#/fav'])}</nav></div>`},
 filters(){$('#filters').innerHTML=dh('التصفية')+`<div class="db">${filters('d')}</div><div class="cf"><button class="btn dark full" data-close>اعرضي ${list().length} من القطع</button></div>`},
 search(){$('#search').innerHTML=dh('بحث')+`<div class="db"><label class="sb">${ic('search')}<input type="search" placeholder="فستان، طقم، لون، عمر" aria-label="ابحثي عن قطعة" autocomplete="off"></label><div class="sr" id="sr"></div></div>`;results('')},
 cart(){
  const s=cart.reduce((a,l)=>a+by(l.id).price*l.n,0);
  $('#cart').innerHTML=dh('حقيبتي')+`<div class="db">${cart.length?cart.map((l,i)=>{const p=by(l.id);return `<div class="ln"><a href="#/p/${p.id}">${img(p.id,1,p.name,{s:1,only:1})}</a><div><h3>${p.name}</h3><small>مقاس ${age(l.s)}</small><span class="qt"><button data-q="${i},1" aria-label="زيادة">${ic('plus')}</button><span>${l.n}</span><button data-q="${i},-1" aria-label="تقليل">${ic('minus')}</button></span><button class="rm" data-q="${i},0">حذف</button></div><div class="pr">${sar(p.price*l.n)}</div></div>`}).join(''):`<div class="empty">${ic('dress')}<p>حقيبتك فاضية للحين.</p><a class="btn line" href="#/shop" data-close>شوفي المجموعة</a></div>`}</div>
${cart.length?`<div class="cf"><div><span>المجموع</span>${sar(s)}</div><p>التوصيل ينحسب في صفحة الدفع قبل التأكيد.</p><button class="btn dark full" data-pay>إتمام الطلب</button></div>`:''}`}
};
function count(){const n=cart.reduce((a,l)=>a+l.n,0);$$('.cnt').forEach(e=>{e.textContent=n;e.hidden=!n})}
function add(id,s){const l=cart.find(x=>x.id===id&&x.s===s);l?l.n++:cart.push({id,s,n:1});store.set('cart',cart);count();$('#sheet').open&&$('#sheet').close();open('cart')}
function quick(id){cur=by(id);pick='';$('#sheet').innerHTML=dh(cur.name)+`<div class="db"><p style="margin-bottom:12px">اختاري المقاس بعمر بنتك</p>${sizes(cur,'')}<button class="btn dark full" data-add>أضيفي لحقيبتي، ${cur.price} ريال</button></div>`;$('#sheet').showModal()}
const norm=t=>t.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'').trim().toLowerCase();
function results(v){
  const w=norm(v).split(/\s+/).filter(Boolean).map(x=>x.replace(/^ال/,''));
  const a=w.length?P.filter(p=>{const h=norm([p.name,LBL.type[p.type],p.type==='dress'?'فستان':'طقم',p.color,p.desc,p.sizes.join(' ')].join(' '));return w.every(x=>h.includes(x))}):P.slice(0,5);
  $('#sr').innerHTML=a.length?`<p role="status">${w.length?'النتائج: '+a.length:'اقتراحات'}</p><div class="grid">${a.map(card).join('')}</div>`:`<div class="empty"><p role="status">ما لقينا نتيجة. جرّبي كلمة مثل «فستان» أو «وردي».</p></div>`;
}
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)};
function toggleFav(id){fav=fav.includes(id)?fav.filter(x=>x!==id):[...fav,id];store.set('fav',fav);const on=fav.includes(id);
  $$(`[data-fav="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',on));$$(`[data-favt="${id}"]`).forEach(b=>b.textContent=on?'محفوظة بالمفضلة':'احفظيها بالمفضلة');toast(on?'انحفظت بالمفضلة':'انشالت من المفضلة');if(location.hash==='#/fav')route()}

document.addEventListener('click',e=>{
  const t=e.target, c=s=>t.closest(s); let b;
  if(t.tagName==='DIALOG'){const r=t.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)t.close();return}
  if(c('dialog a[href^="#"]'))c('dialog').close();
  if(b=c('[data-open]'))open(b.dataset.open);
  else if(c('[data-close]'))c('dialog').close();
  else if(b=c('[data-quick]')){c('dialog')?.close();quick(b.dataset.quick)}
  else if(b=c('[data-fav]'))toggleFav(b.dataset.fav);
  else if(b=c('[data-favt]'))toggleFav(b.dataset.favt);
  else if(b=c('[data-size]'))setSize(b);
  else if(b=c('[data-add]')){
    if(pick)return add(cur.id,pick);
    const box=c('dialog')||$('#psz');$('.err',box).textContent='اختاري المقاس أول.';
    if(!c('dialog'))box.scrollIntoView({block:'center',behavior:'smooth'});$('[data-size]',box).focus({preventScroll:true});
  }
  else if(b=c('[data-go]')){const r=$('#tr');r.scrollTo({left:-b.dataset.go*r.clientWidth,behavior:'smooth'})}
  else if(b=c('[data-clear]'))goF({[b.dataset.clear]:''});
  else if(b=c('[data-q]')){const [i,d]=b.dataset.q.split(',').map(Number);d?cart[i].n+=d:cart[i].n=0;cart=cart.filter(l=>l.n>0);store.set('cart',cart);count();render.cart()}
  else if(c('[data-guide]'))location.hash='#/ages';
  else if(c('[data-pay]')){$('#cart').close();toast('هذه معاينة للتصميم، الدفع يشتغل بعد الربط بالمتجر')}
});
function setSize(b){pick=b.dataset.size;const g=b.parentNode;$$('button',g).forEach(x=>{const on=x===b;x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1});g.nextElementSibling.textContent=''}
document.addEventListener('keydown',e=>{const b=e.target.closest?.('[data-size]');if(!b)return;const d={ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const a=$$('button',b.parentNode),n=a[(a.indexOf(b)+d+a.length)%a.length];n.focus();setSize(n)});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='sort')goF({sort:t.value});else if(t.closest('#fd'))find();else if(t.dataset.f){const d=t.closest('dialog');goF({[t.dataset.f]:t.value});if(d)addEventListener('hashchange',()=>open('filters'),{once:true})}});
document.addEventListener('input',e=>{if(e.target.closest('#search'))results(e.target.value)});

$('#nav').innerHTML=NAV.map(link).join('');
$('#foot').innerHTML=`<div class="box"><div class="cols"><div class="ab"><p>اسم سعودي للأزياء البناتية، بتصاميم تركية مختارة بحب في السعودية.</p></div>
<div><h3>الموقع</h3><ul>${NAV.slice(0,3).map(n=>`<li>${link(n)}</li>`).join('')}</ul></div><div><h3>المجموعة</h3><ul>${[['فساتين','#/shop?type=dress'],['أطقم','#/shop?type=set'],['أقل من 180 ريال','#/shop?max=180']].map(n=>`<li>${link(n)}</li>`).join('')}</ul></div>
<div><h3>مساعدة</h3><ul>${HELP.slice(0,3).map(n=>`<li>${link(n)}</li>`).join('')}<li>${link(['تتبّع الطلب','https://draw.uqail.com/track'])}</li></ul></div>
<div><h3>تواصل</h3><ul><li><a class="en" href="${WA}" target="_blank" rel="noopener">+966 53 942 9060</a></li><li><a class="en" href="mailto:${MAIL}">${MAIL}</a></li><li><span>رابغ، السعودية</span></li></ul></div></div><i class="mark big" aria-hidden="true"></i><div class="legal">جميع الحقوق محفوظة، <span class="en">DRAW 2026</span></div></div>`;
addEventListener('scroll',()=>$('#top').classList.toggle('st',scrollY>8),{passive:true});
addEventListener('hashchange',route);count();route();

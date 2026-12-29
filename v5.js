/* DRAW v5 */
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
<button class="q" data-quick="${p.id}" aria-label="إضافة سريعة: ${p.name}">${ic('plus')}<span>إضافة سريعة</span></button>${favBtn(p)}${p.pieces?`<span class="bd2">${p.pieces===2?'قطعتين':p.pieces+' قطع'}</span>`:''}</div>
<div class="in"><div class="ct"><span>${p.type==='set'?'طقم':'فستان'}، ${p.color}</span></div><h3><a href="#/p/${p.id}">${p.name}</a></h3><div class="pr">${sar(p.price)}</div><div class="ag">${range(p)}</div></div></article>`;

const fr=c=>`<svg class="fr ${c}" viewBox="0 0 400 400" aria-hidden="true"><use href="#i-frond"/></svg>`;
const ttl=(e,t,g='h2')=>`${e?`<div class="ey">${e}</div>`:''}<${g}>${t}</${g}>`;
const head=(e,t,h)=>`<div class="sh"><div>${ttl(e,t)}</div>${h?`<a class="btn dark" href="${h}">عرض الكل</a>`:''}</div>`;
const cut=(id,w,h,c='',a='')=>`<img class="girl ${c}" src="img/cut-${id}.webp" width="${w}" height="${h}" alt="${a}" ${c==='x'?'fetchpriority="high"':'loading="lazy"'}>`;
let sid=0;const seal=()=>{const i='sl'+(++sid);return `<div class="seal" aria-hidden="true"><svg class="ring" viewBox="0 0 120 120"><path id="${i}" d="M60 60m-41 0a41 41 0 1 1 82 0a41 41 0 1 1-82 0" fill="none"/><text direction="rtl"><textPath href="#${i}" startOffset="50%" text-anchor="middle" textLength="246">صُنع في تركيا، واختير بحب في السعودية، </textPath></text></svg>${ic('dress')}</div>`};
const mq=()=>{const u=`<ul>${['فساتين','أطقم بجاكيت','تويد','دانتيل','كاروهات','تطريز','لؤلؤ','حقائب مع الطقم'].map(x=>`<li>${x}${ic('bow')}</li>`).join('')}</ul>`;return `<div class="mq" aria-hidden="true"><div>${u}${u}${u}${u}</div></div>`};
const cntOf=t=>{const n=P.filter(p=>p.type===t).length;return n>10?n+' قطعة':n+' قطع'};
const NAV=[['كل القطع','#/shop'],['فساتين','#/shop?type=dress'],['أطقم','#/shop?type=set'],['حسب العمر','#/ages'],['أقل من 180 ريال','#/shop?max=180','sale']];
const HELP=[['دليل المقاسات','#/ages'],['الشحن والتوصيل','#/shipping'],['الاستبدال والاسترجاع','#/returns'],['تتبع الطلب','https://draw.uqail.com/track'],['تواصل معنا','#/contact']];
const link=([t,h,c])=>`<a href="${h}" ${c?`class="${c}"`:''} ${h[0]!=='#'?'target="_blank" rel="noopener"':''}>${t}</a>`;

/* ---------- الصفحات ---------- */
const agesBlock=()=>`<div class="ages">${AGES.map(a=>`<a href="#/shop?age=${a}" aria-label="عمر ${a} سنوات">${age(a)}</a>`).join('')}</div>`;
const FAQ=[
 ['كيف أختار المقاس؟','كل قطعنا مرقّمة بعمر البنت بالسنوات، من 3 إلى 14 سنة. وإذا كانت بين مقاسين، أرسلي لنا العمر والطول ونقول لك الأنسب.'],
 ['كم تكلفة التوصيل؟','تختلف حسب عنوانك، وتظهر لك في صفحة الدفع قبل تأكيد الطلب. نوصّل داخل المملكة العربية السعودية.'],
 ['أقدر أستبدل أو أسترجع؟','الاستبدال خلال 14 يوم والاسترجاع خلال 7 أيام من الاستلام، والقطعة بحالتها الأصلية ومعها بطاقاتها.'],
 ['كيف أتابع طلبي؟','توصلك رسالة برقم التتبع أول ما تطلع الشحنة، وتقدرين تتابعينها من صفحة تتبع الطلب.'],
 ['وصلتني القطعة وفيها عيب، وش أسوي؟','تواصلي معنا خلال يومين من الاستلام، وشحن الاستبدال علينا.']];
const TB=[['الكل',()=>1],['فساتين',p=>p.type==='dress'],['أطقم',p=>p.type==='set'],['وردي',p=>p.color==='وردي'],['أزرق',p=>p.color==='أزرق'],['بنفسجي',p=>p.color==='بنفسجي'],['أقل من 180 ريال',p=>p.price<180]];
const tabList=i=>P.filter(TB[i][1]).map(card).join('');
/* أول شوال القادم حسب تقويم أم القرى */
const eid=()=>{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric'}),d=new Date();d.setHours(0,0,0,0);for(let i=0;i<400;i++){d.setDate(d.getDate()+1);const o={};f.formatToParts(d).forEach(x=>o[x.type]=x.value);if(o.month==='10'&&o.day==='1')return d}return null};
let eT=0;
function tick(){clearInterval(eT);const b=$('#clk');if(!b)return;const t=eid();if(!t){b.hidden=true;return}const f=()=>{let s=Math.max(0,Math.floor((t-Date.now())/1000));const v=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];$$('b',b).forEach((e,i)=>e.textContent=String(v[i]).padStart(2,'0'))};f();eT=setInterval(f,1000)}
function home(){
  const c=(h,id,n,t,k)=>`<a href="${h}"><span>${img(id,n,'',{s:1,only:1})}</span><b>${t}</b><small>${k===1?'قطعة واحدة':k===2?'قطعتين':k+(k>10?' قطعة':' قطع')}</small></a>`;
  const cl=(x,id,n)=>c('#/shop?color='+encodeURIComponent(x),id,n,x,P.filter(p=>p.color===x).length);
  const dy=(id,n,t)=>{const p=by(id);return `<article><div class="im">${img(id,n,p.name)}</div><div><div class="ct">${p.type==='set'?'طقم':'فستان'}، ${range(p)}</div><h3>${p.name}</h3><div class="pr">${sar(p.price)}</div><p>${t}</p><a class="un" href="#/p/${id}" aria-label="شوفي ${p.name}">شوفي القطعة</a></div></article>`};
  const bl=(id,n,g,t,d,h)=>`<a href="${h}"><div class="p">${img(id,n,'')}<span>${g}</span></div><h3>${t}</h3><p>${d}</p><u>اقري أكثر</u></a>`;
  return `<section class="he"><div class="box"><div><span class="pl">${ic('dress')}تصاميم تركية، مختارة بحب في السعودية</span>${ttl('','فساتين بنتك<br><em>للأعياد والمناسبات</em>','h1')}<p>أطقم وفساتين بناتي من 3 إلى 14 سنة، بتويد ودانتيل وتطريز، والأسعار من 139 ريال.</p><div class="go2"><a class="btn dark" href="#/shop">تسوّقي الآن ${ic('go')}</a><a class="un" href="#/p/b-06">شوفي طقم الصورة</a></div></div>
<div class="fig">${fr('f1')}${fr('f2')}${cut('b-06-3',808,1132,'x','بنت بطقم ريد رويال، جاكيت أحمر وفستان كاروهات وحقيبة')}<div class="chip c1"><i>${ic('truck')}</i>توصيل داخل السعودية</div><div class="chip c2"><i>${ic('swap')}</i>استبدال 14 يوم</div>${seal()}</div></div></section>
${mq()}
<section class="sec box"><div class="mid">${ttl('أقسامنا','تسوّقي <em>حسب القسم</em>')}</div><div class="cir">${c('#/shop?type=dress','12-b',3,'فساتين',P.filter(p=>p.type==='dress').length)}${c('#/shop?type=set','b-06',4,'أطقم',P.filter(p=>p.type==='set').length)}${cl('وردي','13',4)}${cl('أزرق','12-a',2)}${cl('بنفسجي','11-b',2)}${cl('بيج','01',2)}${cl('رمادي','04',2)}</div>
<div class="pro"><article class="pr2"><div class="t"><span class="tg2">229 ريال</span>${ttl('','فستان لؤلؤة <em>للحفلات</em>')}<a class="btn dark" href="#/p/12-b">شوفي الفستان ${ic('go')}</a></div>${cut('12-b-3',836,1136,'','بنت بفستان أبيض مزين بالورود')}</article>
<article class="pr2 k"><div class="t"><span class="tg2">139 ريال</span>${ttl('','لافندر بتطريز <em>على الظهر</em>')}<a class="btn w" href="#/p/11-b">شوفي الفستان ${ic('go')}</a></div>${cut('11-b-3',617,957,'','بنت بفستان لافندر، ورد مطرّز على الظهر')}</article></div></section>

<section class="sec gr"><div class="box ab"><div class="col4"><div>${img('13',3,'بنت بجاكيت وردي وفستان دانتيل')}</div><div>${img('01',4,'')}</div><div>${img('12-a',3,'')}</div><div>${img('09',2,'')}</div>${seal()}</div>
<div>${ttl('من نحن','رحلتنا إلى <em>أناقة بنتك</em>')}<p>متجر سعودي للأزياء البناتية، يجمع بين أناقة التصاميم التركية وجودة الخامات وجمال التفاصيل.</p><div class="st3"><div><b>${P.length}</b><span>قطعة بالتشكيلة</span></div><div><b class="en">3-14</b><span>سنة، كل الأعمار</span></div><div><b>14</b><span>يوم للاستبدال</span></div></div><i class="mark" aria-hidden="true"></i></div></div></section>

<section class="sec box">${head('منتجاتنا','مختارات <em>من التشكيلة</em>','#/shop')}<div class="tb" role="group" aria-label="تصفية المختارات">${TB.map(([t],i)=>`<button data-tb="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="rail" id="rail" tabindex="0" aria-label="المختارات">${tabList(0)}</div></section>

<section class="sec box eid"><div class="s">${img('07',4,'بنت بطقم روز إليجانس')}</div><div class="m">${fr('f1')}${fr('f2')}${ttl('جهّزي فستانها بدري','باقي على <em>عيد الفطر</em>')}<div class="clk" id="clk">${['يوم','ساعة','دقيقة','ثانية'].map(x=>`<div><b>00</b><span>${x}</span></div>`).join('')}</div><a class="btn dark" href="#/shop">اختاري فستان العيد ${ic('go')}</a></div><div class="s">${img('03',2,'بنت بطقم بيرل بني')}</div></section>

<section class="sec gr"><div class="box"><div class="mid">${ttl('بسعر خفيف','قطع <em>أقل من 180 ريال</em>')}</div><div class="dy">${dy('02',2,'كاروهات زرقاء بياقة ولؤلؤ، ومعها حقيبة من نفس القماش.')}${dy('08',2,'كاروهات بنفسجي بكشكش أبيض، وحقيبة بيضاء بفيونكة.')}</div>
<div class="wide"><div class="t">${ttl('إطلالات كاملة','من الوردة <em>إلى الفستان</em>')}<p>ورد الشعر والكتف والخصر من نفس القماش، والإطلالة جاهزة للحفلة.</p><a class="btn w" href="#/shop?type=dress">تسوّقي الفساتين ${ic('go')}</a></div>${fr('f1')}${fr('f2')}${cut('12-b-3',836,1136,'g2')}${cut('12-a-2',788,1002,'g1','بنت بفستان أزرق مزين بالورد')}</div></div></section>
${mq()}
<section class="sec box">${head('تويد وكاروهات','نقشات <em>الموسم</em>','#/shop')}<div class="nw"><a class="tall" href="#/p/10">${img('10',4,'')}<div><b>دِنيم فوق تنورة تول</b><span>شوفي الطقم</span></div></a><div class="grid">${['09','08','04','03','01','13'].map(i=>card(by(i))).join('')}</div></div></section>

<section class="sec box">${head('دليل DRAW','قبل <em>ما تطلبين</em>')}<div class="bg3">${bl('13',2,'المقاسات','كيف تختارين مقاس بنتك','مقاساتنا بعمر البنت بالسنوات، وهذي طريقة الاختيار.','#/ages')}${bl('10',2,'الاستبدال','الاستبدال والاسترجاع','استبدال خلال 14 يوم، واسترجاع خلال 7 أيام.','#/returns')}${bl('01',3,'التوصيل','متى يوصل طلبك وكم يكلّف','كل شي عن التوصيل داخل السعودية وتتبع الشحنة.','#/shipping')}</div></section>
<div class="sec">${mq()}</div>
<section class="gr" style="padding-block:72px"><div class="box"><div class="mid">${ttl('اضغطي على اللي يعجبك','تسوّقي <em>من الصور</em>')}</div><div class="mz">${[['12-a',1],['07',2],['04',4],['08',4],['11-b',2],['13',1],['02',3],['09',4],['12-b',4]].map(([i,n])=>`<a href="#/p/${i}" aria-label="${by(i).name}">${img(i,n,'')}</a>`).join('')}</div></div></section>

<section class="sec box"><div class="mid">${ttl('أسئلة متكررة','عندك سؤال؟ <em>الجواب هنا</em>')}</div><div class="qa"><div class="qs">${FAQ.map(([q,a],i)=>`<details name="faq" ${i===1?'open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div><div class="hlp">${ic('talk')}<h3>ما لقيتي جوابك؟</h3><p>راسلينا ونرد عليك بخصوص المقاس أو الطلب.</p><a class="btn w" href="${WA}" target="_blank" rel="noopener">راسلينا بالواتساب</a></div></div>
<div class="ft3"><a href="#/shipping">${ic('truck')}<span><b>توصيل داخل السعودية</b><small>التكلفة تظهر قبل تأكيد الطلب</small></span></a><a href="#/returns">${ic('swap')}<span><b>استبدال خلال 14 يوم</b><small>واسترجاع خلال 7 أيام</small></span></a><a href="#/about">${ic('label')}<span><b>صناعة تركية</b><small>مختارة قطعة قطعة</small></span></a></div></section>

<section class="sec gr fit" style="margin-bottom:0"><div class="box">${ttl('مساعدة المقاس','ما عرفتي مقاسها؟ <em>نحسبه معك</em>')}<p>اكتبي العمر والطول، ويفتح لك الواتساب برسالة جاهزة.</p><form id="fit"><label>عمرها<select name="a">${AGES.map(a=>`<option value="${a}">من ${a.split('-')[0]} إلى ${a.split('-')[1]} سنوات</option>`).join('')}</select></label><label>طولها بالسنتيمتر<input name="h" type="number" inputmode="numeric" min="80" max="180" placeholder="مثال: 120"></label><button class="btn dark">أرسلي</button></form></div></section>`;
}

let F={};
const readF=q=>({type:q.get('type')||'',age:q.get('age')||'',color:q.get('color')||'',max:q.get('max')||'',sort:q.get('sort')||''});
const LBL={type:{dress:'فساتين',set:'أطقم'},max:{180:'أقل من 180 ريال',230:'أقل من 230 ريال'}};
const lab=(k,v)=>k==='age'?`عمر ${age(v)}`:LBL[k]?.[v]||v;
function filters(n){
  const g=(k,t,vals,open)=>`<details class="fg" ${open||F[k]?'open':''}><summary>${t}</summary><div ${k!=='color'?'class="w"':''}>${vals.map(v=>`<label><input type="radio" name="${n}-${k}" data-f="${k}" value="${v}" ${F[k]===v?'checked':''}><span>${k==='age'?age(v):lab(k,v)}</span></label>`).join('')}</div></details>`;
  return g('type','النوع',['dress','set'],1)+g('age','العمر',AGES,1)+g('color','اللون',COLORS)+g('max','السعر',['180','230']);
}
const goF=o=>{const q=new URLSearchParams(Object.entries({...F,...o}).filter(([,v])=>v));keepY=true;location.hash='#/shop'+(q+''?'?'+q:'')};
const list=()=>{let a=P.filter(p=>(!F.type||p.type===F.type)&&(!F.age||p.sizes.includes(F.age))&&(!F.color||p.color===F.color)&&(!F.max||p.price<+F.max));
  if(F.sort)a=[...a].sort((x,y)=>F.sort==='low'?x.price-y.price:y.price-x.price);return a};
function shop(q){
  F=readF(q);const a=list(), on=['type','age','color','max'].filter(k=>F[k]);
  const t=on.length===1&&['type','max'].includes(on[0])?lab(on[0],F[on[0]]):F.type?LBL.type[F.type]:'كل القطع';
  return `<div class="hd5">${fr('')}<div class="box"><nav class="crumb" aria-label="المسار"><a href="#/">الرئيسية</a><span>/</span><span>${t}</span></nav><h1>${t}</h1><nav class="tabs" aria-label="النوع">${[['','الكل'],['dress','فساتين'],['set','أطقم']].map(([v,n])=>`<a href="#/shop${v?'?type='+v:''}" ${F.type===v?'aria-current="page"':''}>${n}</a>`).join('')}</nav></div></div><div class="box"><div class="shop"><aside aria-label="التصفية">${filters('a')}</aside><div>
<div class="tools"><button class="fb" data-open="filters">التصفية${on.length?` (${on.length})`:''}</button><output>${a.length===1?'قطعة واحدة':a.length===2?'قطعتان':a.length+(a.length>10||!a.length?' قطعة':' قطع')}</output><select id="sort" aria-label="الترتيب"><option value="">ترتيبنا</option><option value="low" ${F.sort==='low'?'selected':''}>السعر من الأقل</option><option value="high" ${F.sort==='high'?'selected':''}>السعر من الأعلى</option></select></div>
${on.length?`<div class="chips">${on.map(k=>`<button data-clear="${k}" aria-label="إزالة ${F[k]}">${lab(k,F[k])}${ic('x')}</button>`).join('')}</div>`:''}
${a.length?`<div class="grid">${a.map(card).join('')}</div>`:`<div class="empty">${ic('dress')}<p>ما لقينا قطعة بهالاختيارات. جرّبي عمر أو لون ثاني.</p><a class="btn line" href="#/shop">شوفي كل القطع</a></div>`}</div></div></div>`;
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
<div class="stack"><button class="btn dark full" data-add>أضيفي للسلة</button><button class="btn line full" data-favt="${id}">${fav.includes(id)?'محفوظة بالمفضلة':'احفظيها بالمفضلة'}</button></div>
<ul class="prom"><li>${ic('truck')}توصيل داخل السعودية، والتكلفة تظهر قبل تأكيد الطلب.</li><li>${ic('swap')}استبدال خلال 14 يوم، واسترجاع خلال 7 أيام من الاستلام.</li></ul>
<div class="acc"><details open><summary>الوصف</summary><div class="bd">${p.desc}</div></details>
<details><summary>التفاصيل</summary><div class="bd"><ul>${p.details.map(d=>{const i=d.indexOf(':');return i>0?`<li><b>${d.slice(0,i)}</b><span>${d.slice(i+1)}</span></li>`:`<li><span>${d}</span></li>`}).join('')}</ul></div></details>
<details><summary>عندك سؤال عن القطعة؟</summary><div class="bd"><p>راسلينا بالواتساب ونجاوبك على المقاس أو القماش.</p><p><a class="btn line" style="margin-top:12px" target="_blank" rel="noopener" href="${wa('السلام عليكم، عندي سؤال عن '+p.name)}">اسألي عن ${p.name}</a></p></div></details></div></div></div></div>
<section class="sec box">${head('','قطع <em>ممكن تعجبك</em>','#/shop?type='+p.type)}<div class="grid four">${rel.map(card).join('')}</div></section>
<div class="buy"><b>${sar(p.price)}</b><button class="btn dark" data-add>أضيفي للسلة</button></div>`;
}
const favs=()=>`<div class="wrap box"><h1 style="margin-bottom:20px">المفضلة</h1>${fav.length?`<div class="grid">${fav.map(i=>card(by(i))).join('')}</div>`:`<div class="empty">${ic('dress')}<p>ما حفظتي قطع للحين. اضغطي على القلب عند أي قطعة تعجبك.</p><a class="btn line" href="#/shop">شوفي كل القطع</a></div>`}</div>`;
const miss=()=>`<div class="empty">${ic('dress')}<p>هالصفحة ما هي موجودة.</p><a class="btn line" href="#/">الرئيسية</a></div>`;
const DOC={
 ages:()=>`<h1>المقاسات حسب العمر</h1><p>كل قطعنا مرقّمة بعمر البنت بالسنوات. اختاري العمر وشوفي القطع المتوفرة بمقاسه.</p><div style="margin:22px 0">${agesBlock()}</div><h2>محتارة بين مقاسين؟</h2><p>أرسلي لنا عمر بنتك وطولها واسم القطعة، ونقول لك المقاس الأنسب.</p><a class="btn dark" target="_blank" rel="noopener" href="${wa('السلام عليكم، أحتاج مساعدة باختيار المقاس. عمر بنتي: ، طولها: ، القطعة: ')}">اسألينا بالواتساب</a>`,
 shipping:()=>`<h1>الشحن والتوصيل</h1><ul><li>نوصّل داخل المملكة العربية السعودية.</li><li>تكلفة التوصيل لعنوانك تظهر في صفحة الدفع قبل تأكيد الطلب.</li><li>توصلك رسالة برقم التتبع أول ما تطلع الشحنة.</li><li>إذا وصل الطلب ناقص أو متضرر، تواصلي معنا خلال يومين من الاستلام.</li></ul><a class="btn line" target="_blank" rel="noopener" href="https://draw.uqail.com/track">تتبّعي طلبك</a>`,
 returns:()=>`<h1>الاستبدال والاسترجاع</h1><h2>المدة</h2><p>الاستبدال خلال 14 يوم من الاستلام حسب توفر المنتج، والاسترجاع خلال 7 أيام.</p><h2>الشروط</h2><ul><li>القطعة بحالتها الأصلية بدون استخدام أو غسل أو تعديل.</li><li>البطاقات والتغليف الأصلي موجودين.</li><li>رقم الطلب مرفق مع طلبك.</li></ul><h2>تكلفة الشحن</h2><p>على العميلة إذا كان السبب تغيير الرغبة أو المقاس، وعلينا إذا كان في القطعة عيب أو وصلت غير المطلوبة.</p><h2>رجوع المبلغ</h2><p>على نفس وسيلة الدفع خلال 7 إلى 14 يوم عمل بعد استلام القطعة وفحصها.</p><a class="btn dark" target="_blank" rel="noopener" href="${wa('السلام عليكم، أرغب باستبدال أو استرجاع طلب رقم: ')}">ابدئي الطلب بالواتساب</a>`,
 contact:()=>`<h1>تواصل معنا</h1><p>عندك سؤال عن قطعة أو مقاس أو طلب؟ راسلينا.</p><ul style="margin-top:14px"><li>واتساب: <a class="en" href="${WA}" target="_blank" rel="noopener">+966 53 942 9060</a></li><li>البريد: <a class="en" href="mailto:${MAIL}">${MAIL}</a></li></ul><a class="btn dark" href="${WA}" target="_blank" rel="noopener">افتحي الواتساب</a>`,
 about:()=>`<h1>من نحن</h1><p>متجر سعودي للأزياء البناتية الراقية، يجمع بين أناقة التصاميم التركية وجودة الخامات وجمال التفاصيل.</p><p>صُنع في تركيا، واختير بحب في السعودية.</p><a class="btn line" href="#/shop">شوفي التشكيلة</a>`};

/* ---------- التوجيه ---------- */
let keepY=false;
function route(){
  $$('dialog[open]').forEach(d=>d.close());
  const [path,qs]=location.hash.replace(/^#\/?/,'').split('?'), q=new URLSearchParams(qs||''), [a,b]=path.split('/');
  if(a==='main')return;
  if(a!=='shop'&&a!=='p')F={};
  const m=$('#main'), y=scrollY;
  document.body.classList.toggle('onp',a==='p'&&!!by(b));
  m.innerHTML=!a?home():a==='shop'?shop(q):a==='p'?product(b):a==='fav'?favs():DOC[a]?`<div class="doc">${DOC[a]()}</div>`:miss();
  const h=$('h1',m)?.textContent; document.title=(a&&h?h+' | ':'')+(a?'DRAW':'DRAW | فساتين وأطقم بناتي');
  $$('#nav a,#pill a').forEach(e=>e.getAttribute('href')===(location.hash||'#/')?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));
  scrollTo(0,keepY?y:0); keepY=false; gallery(); tick();
}
function gallery(){
  const t=$('#tr'); if(!t)return; let k=0;
  t.addEventListener('scroll',()=>{const i=Math.round(Math.abs(t.scrollLeft)/t.clientWidth);if(i!==k){k=i;$$('[data-go]').forEach(b=>b.setAttribute('aria-current',+b.dataset.go===i))}},{passive:true});
}

/* ---------- السلة ---------- */
const open=id=>{render[id]?.();const d=$('#'+id);if(!d.open)d.showModal();if(id==='search')$('input',d).focus()};
const dh=t=>`<div class="dh"><h2>${t}</h2><button class="ib" data-close aria-label="إغلاق">${ic('x')}</button></div>`;
const render={
 menu(){$('#menu').innerHTML=dh('القائمة')+`<div class="db"><nav class="mn" aria-label="الأقسام">${NAV.map(link).join('')}</nav><nav class="mn sm" aria-label="المساعدة">${HELP.slice(1).map(link).join('')}${link(['من نحن','#/about'])}</nav></div>`},
 filters(){$('#filters').innerHTML=dh('التصفية')+`<div class="db">${filters('d')}</div><div class="cf"><button class="btn dark full" data-close>اعرضي ${list().length} من القطع</button></div>`},
 search(){$('#search').innerHTML=dh('بحث')+`<div class="db"><label class="sb">${ic('search')}<input type="search" placeholder="فستان، طقم، لون، عمر" aria-label="ابحثي عن قطعة" autocomplete="off"></label><div class="sr" id="sr"></div></div>`;results('')},
 cart(){
  const s=cart.reduce((a,l)=>a+by(l.id).price*l.n,0);
  $('#cart').innerHTML=dh('السلة')+`<div class="db">${cart.length?cart.map((l,i)=>{const p=by(l.id);return `<div class="ln"><a href="#/p/${p.id}">${img(p.id,1,p.name,{s:1,only:1})}</a><div><h3>${p.name}</h3><small>مقاس ${age(l.s)}</small><span class="qt"><button data-q="${i},1" aria-label="زيادة">${ic('plus')}</button><span>${l.n}</span><button data-q="${i},-1" aria-label="تقليل">${ic('minus')}</button></span><button class="rm" data-q="${i},0">حذف</button></div><div class="pr">${sar(p.price*l.n)}</div></div>`}).join(''):`<div class="empty">${ic('dress')}<p>سلتك فاضية للحين.</p><a class="btn line" href="#/shop" data-close>شوفي كل القطع</a></div>`}</div>
${cart.length?`<div class="cf"><div><span>المجموع</span>${sar(s)}</div><p>التوصيل ينحسب في صفحة الدفع قبل التأكيد.</p><button class="btn dark full" data-pay>إتمام الطلب</button></div>`:''}`}
};
function count(){const n=cart.reduce((a,l)=>a+l.n,0);$$('.cnt').forEach(e=>{e.textContent=n;e.hidden=!n})}
function add(id,s){const l=cart.find(x=>x.id===id&&x.s===s);l?l.n++:cart.push({id,s,n:1});store.set('cart',cart);count();$('#sheet').open&&$('#sheet').close();open('cart')}
function quick(id){cur=by(id);pick='';$('#sheet').innerHTML=dh(cur.name)+`<div class="db"><p style="margin-bottom:12px">اختاري المقاس بعمر بنتك</p>${sizes(cur,'')}<button class="btn dark full" data-add>أضيفي للسلة، ${cur.price} ريال</button></div>`;$('#sheet').showModal()}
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
  else if(b=c('[data-tb]')){$$('[data-tb]').forEach(x=>x.setAttribute('aria-pressed',x===b));const x=$('#rail');x.innerHTML=tabList(+b.dataset.tb);x.scrollLeft=0}
  else if(b=c('[data-go]')){const r=$('#tr');r.scrollTo({left:-b.dataset.go*r.clientWidth,behavior:'smooth'})}
  else if(b=c('[data-clear]'))goF({[b.dataset.clear]:''});
  else if(b=c('[data-q]')){const [i,d]=b.dataset.q.split(',').map(Number);d?cart[i].n+=d:cart[i].n=0;cart=cart.filter(l=>l.n>0);store.set('cart',cart);count();render.cart()}
  else if(c('[data-guide]'))location.hash='#/ages';
  else if(c('[data-pay]')){$('#cart').close();toast('هذه معاينة للتصميم، الدفع يشتغل بعد الربط بالمتجر')}
});
function setSize(b){pick=b.dataset.size;const g=b.parentNode;$$('button',g).forEach(x=>{const on=x===b;x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1});g.nextElementSibling.textContent=''}
document.addEventListener('keydown',e=>{const b=e.target.closest?.('[data-size]');if(!b)return;const d={ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const a=$$('button',b.parentNode),n=a[(a.indexOf(b)+d+a.length)%a.length];n.focus();setSize(n)});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='sort')goF({sort:t.value});else if(t.dataset.f){const d=t.closest('dialog');goF({[t.dataset.f]:t.value});if(d)addEventListener('hashchange',()=>open('filters'),{once:true})}});
document.addEventListener('submit',e=>{if(e.target.id!=='fit')return;e.preventDefault();const f=new FormData(e.target);window.open(wa(`السلام عليكم، أحتاج مساعدة باختيار المقاس. عمر بنتي ${f.get('a')} سنوات${f.get('h')?'، وطولها '+f.get('h')+' سم':''}.`),'_blank','noopener')});
document.addEventListener('input',e=>{if(e.target.closest('#search'))results(e.target.value)});

$('#nav').innerHTML=NAV.map(link).join('');
$('#foot').innerHTML=`<div class="box"><div class="cols"><div class="ab"><i class="mark"></i><p>متجر سعودي للأزياء البناتية، يجمع بين أناقة التصاميم التركية وجودة الخامات وجمال التفاصيل.</p></div>
<div><h3>تسوّقي</h3><ul>${NAV.map(n=>`<li>${link(n.slice(0,2))}</li>`).join('')}</ul></div><div><h3>مساعدة</h3><ul>${HELP.slice(1,4).map(n=>`<li>${link(n)}</li>`).join('')}<li>${link(['من نحن','#/about'])}</li></ul></div>
<div><h3>تواصل معنا</h3><ul><li><a class="en" href="${WA}" target="_blank" rel="noopener">+966 53 942 9060</a></li><li><a class="en" href="mailto:${MAIL}">${MAIL}</a></li><li><span>رابغ، السعودية</span></li></ul></div></div><div class="legal">جميع الحقوق محفوظة، <span class="en">DRAW 2026</span></div></div>`;
addEventListener('hashchange',route);count();route();

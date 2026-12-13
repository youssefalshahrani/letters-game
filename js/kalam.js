/* لعبة الحروف — العجلة: وضع «كلام من القلب» (اللي يطلع اسمه، الحاضرين يكتبون له كلمة) */
const KW_MAX=100,KW_LEN=5000,KW_SPIN=5600;
/* العدّاد قبل لفّ العجلة: المدة بالمللي ثانية + الكلمة الافتراضية اللي تظهر معه (تقدر تغيّرها من هنا أو من شاشة الإعداد) */
const KW_CD=3000,KW_CD_MSG='جهّزوا كلماتكم الطيبة.. كلام من القلب للقلب 💛';
const kwRef=c=>db.doc('kw/'+c),kwCRef=(c,rk)=>db.col('kc/'+c+'-'+rk),kwMy=(c,rk)=>db.doc('kc/'+c+'-'+rk+'/'+DEVK);
const kwLink=(c,r)=>`${location.origin}${location.pathname.replace(/[^/]*$/,'')}wheel.html#k-${c}${r?'-'+r:''}`;
const kwQR=(u,sz)=>{try{const q=qrcode(0,'M');q.addData(u);q.make();return q.createSvgTag(sz||4,0)}catch(e){return''}};
const kwShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const kwRem=S=>(S.names||[]).filter(n=>!(S.done||[]).includes(n));
const kwPhase=S=>S.ph=='spin'&&SNOW()-(S.spinAt||0)>=KW_SPIN?'write':S.ph||'idle';
const kwCount=S=>S.ph=='spin'&&!!S.cd&&SNOW()<(S.spinAt||0);
const kwCdLeft=S=>Math.max(1,Math.ceil(((S.spinAt||0)-SNOW())/1000));
const kwCdHtml=S=>`<div class=kwcd><div class=kwcdm>${esc(S.cdm||KW_CD_MSG)}</div><div class=kwcdn id=kwcdn>${kwCdLeft(S)}</div></div>`;
const kwCdTick=S=>{clearInterval(window._kwCd);let last=kwCdLeft(S);window._kwCd=setInterval(()=>{const e=document.getElementById('kwcdn');if(!e||SNOW()>=(S.spinAt||0)){clearInterval(window._kwCd);return}const n=kwCdLeft(S);if(n!==last){last=n;e.textContent=n;e.classList.remove('kwcdp');void e.offsetWidth;e.classList.add('kwcdp')}},100)};
const kwNames=t=>{const o=[];String(t||'').split(/[\n,،]+/).map(x=>x.trim()).filter(Boolean).forEach(x=>{if(!o.includes(x))o.push(x.slice(0,30))});return o.slice(0,KW_MAX)};
const KWC=['#FFFFFF','#C9BCFF','#F2C14E','#A9C8FF','#FF9DB5','#B8F0C9','#FFD6A5','#E4E4E4'];
function kalam(code,role){document.body.dataset.role=role||'';
 if(!code)return kwSetup();
 if(role=='x'||role=='v')return kwView(code);if(role=='me')return kwMinePg(code);
 let S=null,CM={},cmK=null,cmU=null,tk=null;
 const watchCM=()=>{if(role=='p')return;const rk=S&&S.rk;if(!rk||rk===cmK)return;cmK=rk;CM={};if(cmU)cmU();cmU=kwCRef(code,rk).on(o=>{CM=o||{};paint()});unsub.push(()=>cmU&&cmU())};
 const paint=()=>{if(!S){app.innerHTML='<div class=card>الجلسة '+esc(code)+' غير موجودة.</div><a href="#"><button class="b g">← القائمة</button></a>';return}
  if(role=='display')return kwDisplay(code,S,CM);if(role=='p')return kwPhone(code,S);kwHost(code,S,CM)};
 sub(kwRef(code),d=>{S=d;watchCM();paint()});
 clearInterval(window._kwT);let lastPh=null;window._kwT=setInterval(()=>{if(!location.hash.startsWith('#k-'+code)){clearInterval(window._kwT);return}if(S){const p=kwPhase(S)+(kwCount(S)?'c':'');if(p!==lastPh){lastPh=p;paint()}}},250)}
function wheelPick(){app.innerHTML=`<div class="wd hd" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div><div class="wd kwpk">
 <a href="#w" class="card kwpo"><span class=kwpi>🎡</span><span><b>السحب العادي</b><small>تكتب الأسماء والعجلة تطلعهم وتوزعهم على فرق</small></span></a>
 <a href="#k" class="card kwpo"><span class=kwpi>💬</span><span><b>كلام من القلب</b><small>اللي يطلع اسمه، الحاضرين يكتبون له كلمة من جوالاتهم وتطلع على الشاشة</small></span></a></div>`}
function kwSetup(){let last='',cm0=KW_CD_MSG;try{last=localStorage.getItem('lh_kw')||'';cm0=localStorage.getItem('lh_kwcm')||KW_CD_MSG}catch(e){}
 app.innerHTML=`<div class="wd hd" style="text-align:start;margin-top:0"><a href="#w"><button class="b g">← العجلة</button></a><h1>💬 كلام من القلب</h1></div>
 <div class="wd card kws"><p class=mut style="margin:0 0 12px;line-height:1.8">تكتب الأسماء، والعجلة تختار واحد. كل الحاضرين يمسحون الباركود ويكتبون له كلمة بدون ما يظهر اسمهم، وبعدها يطلع كلامهم على الشاشة.</p>
 <label>الأسماء (كل اسم في سطر، لين ${KW_MAX} اسم)<textarea id=kwn rows=5 placeholder="أبو فهد&#10;نورة&#10;سلمان"></textarea></label><div class=mut id=kwc>0 اسم</div>
 <label style="margin-top:10px">الكلمة اللي تظهر مع العدّاد (3 ثواني قبل ما تلف العجلة)<input id=kwcm maxlength=80 value="${esc(cm0)}"></label>
 <button class=b id=kwgo style="width:100%;margin-top:10px">ابدأ</button>${last?`<a href="#k-${esc(last)}" class="b g" style="width:100%;margin-top:8px">↩ رجوع لآخر جلسة كلام (${esc(last)})</a>`:''}</div>`;
 const t=$('#kwn'),cnt=()=>{const n=kwNames(t.value).length;$('#kwc').textContent=n+' اسم'+(n>=KW_MAX?' · وصلت الحد':'')};t.oninput=cnt;
 $('#kwgo').onclick=async()=>{const N=kwNames(t.value);if(N.length<1)return t.focus();const b=$('#kwgo');b.disabled=true;let c='';for(let i=0;i<5;i++)c+='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)];
  const cm=($('#kwcm').value||'').trim().slice(0,80)||KW_CD_MSG;try{localStorage.setItem('lh_kwcm',cm)}catch(e){}
  await kwRef(c).set({names:N,done:[],ph:'idle',arch:[],ts:SNOW(),host:DEVK,cdm:cm});try{localStorage.setItem('lh_kw',c)}catch(e){}location.hash='k-'+c}}
function kwHost(code,S,CM){gReg('kw',code,'كلام من القلب · '+(S.names||[]).length+' اسم');const ph=kwPhase(S),rem=kwRem(S),n=Object.values(CM).filter(x=>x&&x.t).length,pu=kwLink(code,'p'),du=kwLink(code,'display');
 app.innerHTML=`<div class="wd hd" style="text-align:start;margin-top:0"><a href="#w"><button class="b g">← العجلة</button></a><h1>💬 كلام من القلب</h1></div>
 <div class="wd kwh"><div class="kwm">
 <div class="card kwcur" style="text-align:center">${ph=='idle'?`<div class=mut>جاهزين؟</div><div class=kwnm>اضغط لف العجلة</div>`:ph=='spin'?(kwCount(S)?kwCdHtml(S):`<div class=mut>العجلة تلف…</div><div class="kwnm kwspin">🎡</div>`):`<div class=mut>طلعت العجلة على</div><div class=kwnm>${esc(S.cur)}</div><div class=kwct>${ph=='show'?'الكلام معروض على الشاشة':n+' كتبوا له'}</div>`}</div>
 <div class=pcol>${ph=='write'?`<button class=b id=kwdone style="font-size:20px;padding:16px">✅ انتهينا، اعرض الكلام (${n})</button>`:''}${ph=='spin'?'':`<button class="b${ph=='write'?' g':''}" id=kwspin ${rem.length?'':'disabled'} style="font-size:18px;padding:14px">${rem.length?(ph=='idle'?'🎡 لف العجلة':'▶ اللي بعده (لف العجلة)'):'خلصت الأسماء'}</button>`}</div>
 <div class="card kwstc"><b>شكل السحب على الشاشة</b><div class="seg kwsty">${KW_STY.map(([k,t])=>`<button data-ksty=${k} class="${kwSty(S)==k?'on':''}" ${ph=='spin'?'disabled':''}>${t}</button>`).join('')}</div></div>
 <div class="card kwstc"><b>شكل عرض الكلام</b><div class=mut style="font-size:13px">على الشاشة وجوالات الحاضرين بعد ما يخلصون كتابة</div><div class="seg kwsty">${[['float','⇡ طفو لفوق'],['wall','⇅ جدار يتحرك']].map(([k,t])=>`<button data-kshm=${k} class="${kwShowMode(S)==k?'on':''}">${t}</button>`).join('')}</div></div>
 <div class="card kwls"><div class=row style="justify-content:space-between"><b>الأسماء</b><span class=mut>${(S.done||[]).length} من ${(S.names||[]).length} طلعوا</span></div><div class=kwchips>${(S.names||[]).map(x=>`<span class="pill${(S.done||[]).includes(x)?' kwd':''}">${esc(x)}</span>`).join('')}</div><div style="margin-top:10px"><input id=kwadd placeholder="أضف اسم" style="margin:0;width:100%;box-sizing:border-box" maxlength=30><button class="b g" id=kwaddb style="width:100%;margin-top:8px">إضافة</button></div></div>
 </div><div class="kws2">
 <div class="card" style="text-align:center"><b>باركود الحاضرين</b><div class=kwqr>${kwQR(pu,5)}</div><div class=kwbtns><a class="b g" href="${pu}" target="_blank" rel="noopener">🔓 فتح الرابط والمشاركة كلاعب</a><button class="b g" id=kwsh data-u="${pu}">🔗 مشاركة الرابط</button><a class="b g" href="${du}" target="_blank" rel="noopener">🖥 فتح شاشة العرض</a><a class="b g" href="#k-${code}-v">📖 كل الكلام وتحميله</a></div></div><div class=mut style="text-align:center;margin-top:6px">${(S.arch||[]).length} شخص · ${(S.arch||[]).reduce((s,a)=>s+(a.cm||[]).length,0)} كلمة · الرمز ${esc(code)}</div>
 </div></div>`;
 if(kwCount(S))kwCdTick(S);
 const sh=$('#kwsh');if(sh)sh.onclick=async()=>{const u=sh.dataset.u;try{if(navigator.share){await navigator.share({title:'كلام من القلب',text:'ادخل واكتب كلامك 💬',url:u});return}}catch(e){if(e&&e.name=='AbortError')return}cp(u,sh)};
 const sp=$('#kwspin');if(sp)sp.onclick=async()=>{const r=kwRem(S);if(!r.length)return;sp.disabled=true;const nm=r[Math.floor(Math.random()*r.length)],pool=kwShuf(r).slice(0,60);if(!pool.includes(nm))pool[Math.floor(Math.random()*pool.length)]=nm;
  await kwRef(code).set(Object.assign({},S,{ph:'spin',cur:nm,pool,sty:kwSty(S),spinAt:SNOW()+KW_CD,cd:1,cdm:S.cdm||KW_CD_MSG,rk:'r'+SNOW().toString(36),done:(S.done||[]).concat([nm]),show:null}))};
 document.querySelectorAll('[data-kshm]').forEach(b=>b.onclick=async()=>{await kwRef(code).set(Object.assign({},S,{shm:b.dataset.kshm}))});
 document.querySelectorAll('[data-ksty]').forEach(b=>b.onclick=async()=>{if(kwPhase(S)=='spin')return;await kwRef(code).set(Object.assign({},S,{sty:b.dataset.ksty}))});
 const dn=$('#kwdone');if(dn)dn.onclick=async()=>{dn.disabled=true;const L=kwShuf(Object.values(CM).filter(x=>x&&x.t).map(x=>String(x.t).slice(0,KW_LEN)+(x.n?' — '+String(x.n).slice(0,30):'')));const arch=(S.arch||[]).filter(a=>a.n!==S.cur).concat([{n:S.cur,cm:L}]);await kwRef(code).set(Object.assign({},S,{ph:'show',show:L,arch}))};
 const ad=$('#kwadd'),go=async()=>{const v=(ad.value||'').trim().slice(0,30);if(!v||(S.names||[]).includes(v)||(S.names||[]).length>=KW_MAX)return;await kwRef(code).set(Object.assign({},S,{names:(S.names||[]).concat([v])}))};$('#kwaddb').onclick=go;ad.onkeydown=e=>{if(e.key=='Enter')go()}}
const KW_STY=[['classic','⚡ السريع'],['wheel','🎡 العجلة'],['reel','🎰 القرعة'],['pile','🃏 الكومة']];
const kwSty=S=>['classic','wheel','reel','pile'].includes(S&&S.sty)?S.sty:'wheel';
const KW_NEON=['#B57CFF','#4FD8FF','#3DFFB4','#FF5FD2','#7B8CFF','#2FE6E6'],KW_BRU=['#FFE58F','#C9BCFF','#A9C8FF','#FF9DB5','#B8F0C9','#FFD6A5'];
const kwHex=h=>{h=String(h||'').trim();if(/^#[0-9a-f]{3}$/i.test(h))h='#'+h.slice(1).replace(/./g,'$&$&');return /^#[0-9a-f]{6}$/i.test(h)?h:'#35A875'};
const kwMix=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const kwLum=h=>{const p=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return(p[0]*299+p[1]*587+p[2]*114)/1000};
function kwPal(){const R=document.documentElement,sk=R.dataset.sk||'brutal',t=R.dataset.theme,dk=sk=='rakaya'||(t?t=='dark':matchMedia('(prefers-color-scheme: dark)').matches),g=kwHex(getComputedStyle(R).getPropertyValue('--g1'));
 if(sk=='rakaya')return{m:'glass',f:i=>i%2?'rgba(255,255,255,.12)':'rgba(255,255,255,.04)',t:()=>'#F2F5F5',st:'rgba(255,255,255,.2)',sw:1.5,ring:g,
  note:i=>'background:rgba(255,255,255,.1);color:#F2F5F5;border:1px solid rgba(255,255,255,.18)'};
 if(sk=='aurora')return{m:'neon',f:i=>KW_NEON[i%6],t:()=>'#fff',st:'rgba(255,255,255,.12)',sw:1.5,ring:g,
  note:i=>`background:rgba(12,10,28,.85);color:#fff;border:2px solid ${KW_NEON[i%6]};box-shadow:0 0 18px ${KW_NEON[i%6]}88,inset 0 0 14px ${KW_NEON[i%6]}33`};
 if(sk=='brutal')return{m:'solid',f:i=>KW_BRU[i%6],t:()=>'#111',st:'#111',sw:4,ring:'#111',note:i=>`background:${KW_BRU[i%6]};color:#111`};
 const to=dk?'#000000':'#ffffff',sh=[0,.28,.5,.14,.4,.62],f=i=>kwMix(g,to,sh[i%6]);
 return{m:'shade',f,t:i=>kwLum(f(i))>145?'#10201a':'#fff',st:dk?'rgba(0,0,0,.25)':'rgba(255,255,255,.6)',sw:2,ring:g,note:i=>{const c=f(i);return`background:${c};color:${kwLum(c)>145?'#10201a':'#fff'}`}}}
function kwWheelSvg(L){const P=kwPal(),n=L.length,A=360/n,R0=300,pt=(r,a)=>[r*Math.sin(a*Math.PI/180),-r*Math.cos(a*Math.PI/180)],fs=n>40?10:n>24?14:n>12?20:28;
 let defs='<filter id=kwgl x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id=kwgl2 x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
 const sl=L.map((x,i)=>{const c=P.f(i),[x0,y0]=pt(R0,i*A),[x1,y1]=pt(R0,(i+1)*A),m=(i+.5)*A,big=A>180?1:0,d=`M0,0L${x0},${y0}A${R0},${R0} 0 ${big} 1 ${x1},${y1}Z`;let fill=c,edge='';
  if(P.m=='neon'){defs+=`<radialGradient id=kwg${i} cx=0 cy=0 r=${R0} gradientUnits=userSpaceOnUse><stop offset=".15" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity=".55"/></radialGradient>`;fill=`url(#kwg${i})`;edge=n>1?`<path d="M${x0*.98},${y0*.98}A${R0*.98},${R0*.98} 0 ${big} 1 ${x1*.98},${y1*.98}" fill=none stroke="${c}" stroke-width="10" stroke-linecap=round filter="url(#kwgl)"/>`:''}
  return(n==1?`<circle r="${R0}" fill="${fill}"/>`:`<path d="${d}" fill="${fill}" stroke="${P.st}" stroke-width="${P.sw}"/>`)+edge+`<text transform="rotate(${m-90}) translate(${n==1?0:R0*.6},0)${n>1&&m>180?' rotate(180)':''}" text-anchor="middle" dominant-baseline="middle" fill="${P.t(i)}" ${P.m=='neon'?'filter="url(#kwgl2)"':''} font-weight="700" font-size="${fs}" style="letter-spacing:0;direction:ltr;unicode-bidi:plaintext">${esc(x.length>12?x.slice(0,11)+'…':x)}</text>`}).join('');
 const ng=P.m=='neon',ringS=ng?'url(#kwrg)':P.ring;if(ng)defs+='<linearGradient id=kwrg x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color="#B57CFF"/><stop offset=".5" stop-color="#4FD8FF"/><stop offset=1 stop-color="#3DFFB4"/></linearGradient>';
 return`<svg viewBox="-330 -350 660 680" class=kwwsv style="overflow:visible"><defs>${defs}</defs>${ng||P.m=='glass'?'<circle r="306" fill="rgba(5,10,20,.55)"/>':''}<circle r="316" fill="none" stroke="${ringS}" stroke-width="${P.m=='solid'?12:P.m=='glass'?4:10}" ${ng||P.m=='glass'?'filter="url(#kwgl)"':''}/><g id=kwwg>${sl}</g><circle r="34" fill="${ng?'#0b0a18':P.m=='solid'?'#fff':'var(--card)'}" stroke="${ng?'url(#kwrg)':P.m=='solid'?'#111':P.ring}" stroke-width="4"/><path d="M-26,-344L26,-344L0,-292Z" fill="${ng?'#fff':P.ring}" stroke="${P.m=='solid'?'#111':'#fff'}" stroke-width="4" stroke-linejoin="round" ${ng?'filter="url(#kwgl)"':''}/></svg>`}
function kwSpinD(S){if(kwSty(S)=='classic'){const L=kwShuf(S.pool&&S.pool.length?S.pool:(S.names||[])).slice(0,30);app.innerHTML=`<div class="wd rtop" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div><div class="kwdi kwstg" data-rk="${esc(S.rk||'')}"><div class=mut style="font-size:22px">العجلة تلف…</div><div class=kwreel><div class=kwrl style="--n:${L.length}">${L.concat(L).map(x=>`<div>${esc(x)}</div>`).join('')}</div></div></div>`;return}
 const L=(S.pool&&S.pool.length?S.pool:[S.cur]).slice(),sty=kwSty(S),i=Math.max(0,L.indexOf(S.cur)),el=SNOW()-(S.spinAt||0),late=el>800;
 const st=sty=='reel'?`<div class=kwrlb><div class=kwrlc id=kwrc>${Array.from({length:12},()=>L).flat().concat(L).map(x=>`<div>${esc(x)}</div>`).join('')}</div></div>`
  :sty=='pile'?`<div class=kwpl>${L.map((x,j)=>`<span class="pill kwpc" data-j=${j} style="${kwPal().note(j)};--dx:${(j*137)%560-280}px;--dy:${(j*89)%300-150}px;--r:${(j*29)%36-18}deg">${esc(x)}</span>`).join('')}</div>`
  :`<div class=kwwb>${kwWheelSvg(L)}</div>`;
 app.innerHTML=`<div class="wd rtop" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div><div class="kwdi kwstg kws-${sty}" data-rk="${esc(S.rk||'')}"><div class=mut style="font-size:24px">${sty=='reel'?'القرعة تدور…':sty=='pile'?'نسحب من الكومة…':'العجلة تلف…'}</div>${st}</div>`;
 if(sty=='wheel'){const g=$('#kwwg'),A=360/L.length,rot=360*7+(360-(i+.5)*A);g.style.transformOrigin='0 0';if(late){g.style.transform=`rotate(${rot}deg)`;return}
  g.style.transform='rotate(0deg)';g.getBoundingClientRect();g.style.transition='transform 4.6s cubic-bezier(.12,.8,.18,1)';g.style.transform=`rotate(${rot}deg)`;return}
 if(sty=='reel'){const rc=$('#kwrc'),box=rc.parentNode,RH=rc.firstElementChild.offsetHeight||120,idx=L.length*12+i,y=k=>box.clientHeight/2-RH/2-k*RH;
  const land=()=>{const c=rc.children[idx];if(c)c.classList.add('on')};
  if(late){rc.style.transform=`translateY(${y(idx)}px)`;return land()}
  rc.style.transform=`translateY(${y(L.length)}px)`;rc.getBoundingClientRect();rc.style.transition='transform 4.4s cubic-bezier(.1,.8,.15,1)';rc.style.transform=`translateY(${y(idx)}px)`;setTimeout(land,4450);return}
 const ch=[...app.querySelectorAll('.kwpc')],up=()=>{const c=ch[i];if(c){c.classList.add('up');ch.forEach(x=>{if(x!==c)x.classList.add('dim')})}};
 if(late)return up();
 let k=0;const sh=()=>Promise.all(ch.map(c=>c.animate([{translate:'0 0',rotate:'0deg'},{translate:`${(Math.random()-.5)*160}px ${(Math.random()-.5)*110}px`,rotate:`${(Math.random()-.5)*60}deg`},{translate:'0 0',rotate:'0deg'}],{duration:900,easing:'ease-in-out'}).finished)).then(()=>{if(++k<3)return sh();up()});sh()}
const kwMine=code=>{try{return JSON.parse(localStorage.getItem('lh_kwmine_'+code)||'{}')}catch(e){return{}}};
function kwMinePg(code){const M=kwMine(code),L=Object.values(M).sort((a,b)=>(a.ts||0)-(b.ts||0));
 app.innerHTML=`<div class="wd hd" style="text-align:start;margin-top:0"><a href="#k-${esc(code)}-p"><button class="b g">← رجوع للعبة</button></a><h1>📝 كلامي</h1></div><div class=kwp style="min-height:0;padding-top:0;justify-content:flex-start"><div class=mut style="text-align:center">اللي كتبته في هذي الجلسة، محفوظ على جوالك بس</div>${L.length?L.map((x,i)=>`<div class="card kwnote" style="--i:${i};--r:0deg;${kwPal().note(i+1)}"><b style="display:block;font-size:20px;margin-bottom:4px">لـ ${esc(x.n||'')}</b>«${esc(x.t)}»</div>`).join(''):'<div class=card style="text-align:center">ما كتبت شي للحين</div>'}</div>`}
const kwShowMode=S=>(S&&S.shm=='wall'?'wall':'float');
function kwShowH(S,big){const L=(S.show||[]).filter(Boolean),m=kwShowMode(S),P=kwPal(),note=(t,i)=>`<div class="card kwsn" style="${P.note(i)}">«${esc(t)}»</div>`;
 const hd=`<div class=kwsh2><div class=kwsnm>${esc(S.cur)}</div>${L.length?'':'<div class=mut>ما أحد كتب له 😅</div>'}</div>`;
 if(!L.length)return`<div class="kwsv${big?' big':''}">${hd}</div>`;
 const run=L.length>=3,dur=Math.max(14,L.length*(big?3.2:2.6));
 if(m=='wall'){const nc=big?(L.length>=6?3:2):2,C=Array.from({length:nc},()=>[]);L.forEach((t,i)=>C[i%nc].push([t,i]));if(run)C.forEach((c,k)=>{if(!c.length)C[k]=c=L.map((t,i)=>[t,i]);const b=c.slice();while(c.length<6)c.push(...b)});
  return`<div class="kwsv kwsvw${big?' big':''}">${hd}<div class=kwwlm>${C.map((c,k)=>{const H=c.map(([t,i])=>note(t,i)).join('');return`<div class=kwwc><div class="kwwt${run?' run':''}${k%2?' dn':''}" style="animation-duration:${Math.max(dur,c.length*(big?3.2:2.6))}s">${H}${run?H:''}</div></div>`}).join('')}</div></div>`}
 const al=['flex-start','flex-end','center'],LL=run?(()=>{const a=L.map((t,i)=>[t,i]),r=a.slice();while(r.length<9)r.push(...a);return r})():L.map((t,i)=>[t,i]),H=LL.map(([t,i],j)=>`<div class=kwfi style="align-self:${al[j%3]}">${note(t,i)}</div>`).join('');
 return`<div class="kwsv kwsf${big?' big':''}">${hd}<div class=kwflm><div class="kwflt${run?' run':''}" style="animation-duration:${Math.max(dur,LL.length*(big?3.2:2.6))}s">${H}${run?H:''}</div></div></div>`}
function kwDisplay(code,S,CM){const ph=kwPhase(S),n=Object.values(CM).filter(x=>x&&x.t).length,pu=kwLink(code,'p');
 let h='';
 if(ph=='idle')h=`<div class=kwdi><div class=kwtt>كلام من القلب</div><div class=mut style="font-size:22px">امسحوا الباركود وجهّزوا كلامكم</div><div class=kwqrb>${kwQR(pu,6)}</div></div>`;
 else if(ph=='spin'){if(kwCount(S)){h=`<div class=kwdi>${kwCdHtml(S)}</div>`;setTimeout(()=>kwCdTick(S))}else{if(app.querySelector('.kwstg[data-rk="'+S.rk+'"]'))return;return kwSpinD(S)}}
 else if(ph=='write')h=`<div class=kwwa><div class="card kwwa1"><div class="kwwan kwpop">${esc(S.cur)}</div><div class=kwwas>اكتبوا له كلمة من جوالاتكم</div></div><div class=kwwa2><div class="card kwwaq"><div class=kwwqr>${kwQR(pu,6)}</div><div class=mut>امسح وابدأ اكتب</div></div><div class="card kwwac"><b>${n}</b><span>كتبوا<small>للحين</small></span></div></div></div>`;
 else{const sg='s|'+S.rk+'|'+(S.show||[]).length+'|'+kwShowMode(S)+'|'+(document.documentElement.dataset.sk||'');if(app.dataset.kwsig===sg&&app.querySelector('.kwsv'))return;app.dataset.kwsig=sg;h=kwShowH(S,1)}
 app.innerHTML=`<div class="wd rtop" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div>${h}`}
function kwSg(){let o={on:false,n:''};try{o=Object.assign(o,JSON.parse(localStorage.getItem('lh_kwsg')||'{}'))}catch(e){}if(!o.n&&typeof ME!='undefined'&&ME)o.n=ME.n||'';return o}
function kwPhone(code,S){try{localStorage.setItem('lh_kwp',code)}catch(e){}gReg('kwp',code,'كلام من القلب');const ph=kwPhase(S),nm=Object.keys(kwMine(code)).length,vw=`<div class=kwpbt>${nm?`<a href="#k-${code}-me" class="b g">📝 كلامي (${nm})</a>`:''}${(S.arch||[]).length?`<a href="#k-${code}-v" class="b g">📖 كل الكلام</a>`:''}</div>`;
 const _r=()=>{if(!app.querySelector('.kwhome'))app.insertAdjacentHTML('afterbegin','<div class="wd hd kwhome" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div>')};setTimeout(_r);
 if(ph=='show'){const sg='p|'+S.rk+'|'+(S.show||[]).length+'|'+kwShowMode(S)+'|'+(document.documentElement.dataset.sk||'');if(app.dataset.kwsig===sg&&app.querySelector('.kwsv'))return;app.dataset.kwsig=sg;app.innerHTML=kwShowH(S,0)+`<div class=kwp style="min-height:0;padding-top:0">${vw}</div>`;return}
 if(ph!='write'){app.innerHTML=`<div class="kwp kwmid"><div class="card" style="text-align:center">${ph=='spin'&&kwCount(S)?kwCdHtml(S):`<div class=big>🎡</div><div class=q>${ph=='spin'?'العجلة تلف…':'انتظر الاسم الجاي'}</div><div class=mut>أول ما يطلع اسم تكتب له على طول</div>`}</div>${vw}</div>`;if(kwCount(S))kwCdTick(S);return}
 const rk=S.rk,k='lh_kwm_'+code+'_'+rk;let mine='';try{mine=localStorage.getItem(k)||''}catch(e){}
 if(mine&&!window._kwEd){app.innerHTML=`<div class=kwp><div class="card kwpn"><div class=mut>كتبت لـ</div><div class=kwnm>${esc(S.cur)}</div></div><div class="card" style="text-align:center"><div class=big>✅</div><div class=q>انرسلت كلمتك</div><div class=mut>استنى، أول ما يطلع الاسم اللي بعده تكتب له</div><div class=kwmine>«${esc(mine)}»</div><button class="b g sm" id=kwe>✏️ تعديل كلمتي</button></div>${vw}</div>`;$('#kwe').onclick=()=>{window._kwEd=rk;kwPhone(code,S)};return}
 app.innerHTML=`<div class=kwp><div class="card kwpn"><div class=mut>اكتب كلمة لـ</div><div class=kwnm>${esc(S.cur)}</div></div>
 <textarea id=kwt rows=5 placeholder="اكتب هنا…" aria-label="كلمتك">${esc(mine)}</textarea><div class=mut id=kwl style="text-align:start">${mine.length} حرف</div>
 <div class="card kwsig"><label class=kwsgl><input type=checkbox id=kwsg ${kwSg().on?'checked':''}><span><b>أبغى اسمي يظهر مع كلامي</b><small>اختياري. لو فعّلته يطلع اسمك تحت كلامك على الشاشة وفي الملفات، ولو لا يبقى كلامك بدون اسم. تختار كل مرة ترسل.</small></span></label><input id=kwsn maxlength=30 placeholder="اسمك" value="${esc(kwSg().n)}" ${kwSg().on?'':'hidden'}></div>
 <button class=b id=kws style="width:100%;font-size:22px;padding:16px">أرسل</button></div>`;
 const t=$('#kwt');t.focus();t.oninput=()=>{$('#kwl').textContent=t.value.length+' حرف'};const sg=$('#kwsg'),sn=$('#kwsn');sg.onchange=()=>{sn.hidden=!sg.checked;if(sg.checked)sn.focus()};
 $('#kws').onclick=async()=>{const v=t.value.trim().slice(0,KW_LEN);if(!v)return t.focus();const b=$('#kws');b.disabled=true;try{localStorage.setItem(k,v);const mk='lh_kwmine_'+code,M=JSON.parse(localStorage.getItem(mk)||'{}');M[rk]={n:S.cur,t:v,ts:Date.now()};localStorage.setItem(mk,JSON.stringify(M))}catch(e){}const nm=sg.checked?(sn.value||'').trim().slice(0,30):'';try{localStorage.setItem('lh_kwsg',JSON.stringify({on:sg.checked,n:(sn.value||'').trim().slice(0,30)}))}catch(e){}window._kwEd=null;await kwMy(code,rk).set(nm?{t:v,n:nm,ts:SNOW()}:{t:v,ts:SNOW()});kwPhone(code,S)}}
const kwLoad=src=>new Promise((res,rej)=>{if(document.querySelector(`script[data-v="${src}"]`))return res();const s=document.createElement('script');s.src=src;s.dataset.v=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
const kwLibs=async()=>{await kwLoad('js/vendor/html2canvas.min.js');await kwLoad('js/vendor/jspdf.umd.min.js');await kwLoad('js/vendor/jszip.min.js');try{await document.fonts.ready}catch(e){}};
const kwDate=t=>{try{return new Date(t||Date.now()).toLocaleDateString('ar-SA',{year:'numeric',month:'long',day:'numeric'})}catch(e){return''}};
const kwSafe=s=>String(s||'').replace(/[\\/:*?"<>|]+/g,'').trim()||'كلام';
const kwPageH=(a,i,dt)=>`<div class=kwpg><div class=kwxh><div><div class=kwxt>كلام من القلب</div></div></div><div class=kwxc style="--kc:${KWC[(i+1)%8]}"><div class=kwxcn style="font-size:40px">${esc(a.n)}</div><div class=kwxls>${(a.cm||[]).length?(a.cm||[]).map(t=>`<div class=kwxl style="font-size:18px;padding:10px 0">«${esc(t)}»</div>`).join(''):'<div class=kwxl>ما أحد كتب له</div>'}</div></div></div>`;
const kwAllH=(A,dt,tot)=>`<div class=kwpg><div class=kwxh><div><div class=kwxt>كلام من القلب</div></div></div><div class=kwxg>${A.map((a,i)=>`<div class=kwxc style="--kc:${KWC[(i+1)%8]}"><div class=kwxcn>${esc(a.n)}</div>${(a.cm||[]).map(t=>`<div class=kwxl>«${esc(t)}»</div>`).join('')||'<div class=kwxl>ما أحد كتب له</div>'}</div>`).join('')}</div></div>`;
const kwThm=()=>{const R=document.documentElement,sk=R.dataset.sk||'brutal',t=R.dataset.theme,dk=t?t=='dark':matchMedia('(prefers-color-scheme: dark)').matches,g=getComputedStyle(R).getPropertyValue('--g1').trim()||'#35A875';return{c:'kx-'+sk+(dk?' kxd':''),g}};
async function kwShot(html,land){await kwLibs();const box=document.createElement('div'),th=kwThm();box.className='kwoff '+th.c+(land?' kxl':'');box.style.setProperty('--a',th.g);box.innerHTML=html;document.body.appendChild(box);try{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return await html2canvas(box.firstElementChild,{scale:2,backgroundColor:null,useCORS:true})}finally{box.remove()}}
const kwDl=(url,name)=>{const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()};
function kwPdfAdd(pdf,cv,first){const W=297,H=210,ih=cv.height*W/cv.width,img=cv.toDataURL('image/jpeg',.92);let y=0;do{if(!first||y>0)pdf.addPage();pdf.addImage(img,'JPEG',0,-y,W,ih);y+=H;first=false}while(y<ih-1)}
async function kwPdf(pages,name,btn){const t=btn&&btn.textContent;try{if(btn){btn.disabled=true}await kwLibs();const pdf=new jspdf.jsPDF({unit:'mm',format:'a4',orientation:'landscape'});for(let i=0;i<pages.length;i++){if(btn)btn.textContent=`⏳ ${i+1} من ${pages.length}`;const cv=await kwShot(pages[i],1);kwPdfAdd(pdf,cv,i==0)}pdf.save(name+'.pdf')}catch(e){alert('ما قدرت أجهز الملف، حاول مرة ثانية')}finally{if(btn){btn.disabled=false;btn.textContent=t}}}
async function kwPng(html,name,btn){const t=btn&&btn.textContent;try{if(btn){btn.disabled=true;btn.textContent='⏳ لحظة…'}const cv=await kwShot(html);kwDl(cv.toDataURL('image/png'),name+'.png')}catch(e){alert('ما قدرت أجهز الصورة، حاول مرة ثانية')}finally{if(btn){btn.disabled=false;btn.textContent=t}}}
const kwMob=()=>/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
function kwAsk(title,cb){const o=document.createElement('div');o.className='kwask';o.innerHTML=`<div class="card kwaskc"><h2 style="margin:0 0 4px;justify-content:center">⬇ ${title}</h2><div class=mut style="margin-bottom:12px">وش تبغى نوع الملف؟</div><div class=kwaskb><button class=b data-k=png>🖼 صورة</button><button class=b data-k=pdf>📄 PDF</button></div><button class="b g" data-k=x style="width:100%;margin-top:8px">إلغاء</button></div>`;document.body.appendChild(o);o.onclick=e=>{const k=e.target.closest('[data-k]');if(e.target===o||k){o.remove();if(k&&k.dataset.k!='x')cb(k.dataset.k)}}}
async function kwEach(A,dt,kind,btn){const t=btn&&btn.textContent;try{if(btn)btn.disabled=true;await kwLibs();const files=[],used={};
 for(let i=0;i<A.length;i++){if(btn)btn.textContent=`⏳ ${i+1} من ${A.length}`;const cv=await kwShot(kwPageH(A[i],i,dt),kind=='pdf');let nm=kwSafe(A[i].n);used[nm]=(used[nm]||0)+1;if(used[nm]>1)nm+=' '+used[nm];
  let blob;if(kind=='pdf'){const pdf=new jspdf.jsPDF({unit:'mm',format:'a4',orientation:'landscape'});kwPdfAdd(pdf,cv,true);blob=pdf.output('blob')}else blob=await new Promise(r=>cv.toBlob(r,'image/png'));
  files.push(new File([blob],nm+(kind=='pdf'?'.pdf':'.png'),{type:kind=='pdf'?'application/pdf':'image/png'}))}
 try{if(kwMob()&&navigator.canShare&&navigator.canShare({files})){await navigator.share({files,title:'كلام من القلب'});return}}catch(e){if(e&&e.name=='AbortError')return}
 const z=new JSZip();files.forEach(f=>z.file(f.name,f));const zb=await z.generateAsync({type:'blob'}),u=URL.createObjectURL(zb);kwDl(u,'كلام من القلب - '+(kind=='pdf'?'PDF':'صور')+'.zip');setTimeout(()=>URL.revokeObjectURL(u),60000)}
 catch(e){alert('ما قدرت أجهز الملفات، حاول مرة ثانية')}finally{if(btn){btn.disabled=false;btn.textContent=t}}}
async function kwView(code){let S=null,sel=null;
 const draw=()=>{if(!S){app.innerHTML='<div class=card>الجلسة غير موجودة</div>';return}
  const A=(S.arch||[]).filter(a=>a&&a.n),tot=A.reduce((s,a)=>s+(a.cm||[]).length,0),dt=kwDate(S.ts),host=S.host===DEVK,back=host?`#k-${code}`:`#k-${code}-p`;
  if(sel!=null&&A[sel]){const a=A[sel];app.innerHTML=`<div class="wd rtop" style="text-align:start;margin-top:0"><button class="b g" id=kvb>← كل الأسماء</button></div><div class="wd kvp"><div class=kvbar><button class=b id=kvdl>⬇ تحميل</button></div><div class="kvprev ${kwThm().c}">${kwPageH(a,sel,dt)}</div></div>`;
   $('#kvb').onclick=()=>{sel=null;draw()};$('#kvdl').onclick=e=>{const b=e.currentTarget;kwAsk('تحميل كلام '+esc(a.n),k=>k=='png'?kwPng(kwPageH(a,sel,dt),'كلام من القلب - '+kwSafe(a.n),b):kwPdf([kwPageH(a,sel,dt)],'كلام من القلب - '+kwSafe(a.n),b))};return}
  app.innerHTML=`<div class="wd rtop" style="text-align:start;margin-top:0"><a href="${back}"><button class="b g">← رجوع</button></a></div><div class=wd><div class=kvh><h1 style="margin:0">💬 كل الكلام</h1><span class=mut>${A.length} شخص · ${tot} كلمة · بدون أسماء اللي كتبوا</span></div>
  ${A.length?`<div class="card kvall"><span style="flex:1"><b>كل الكلام عن كل الناس</b><span class=mut style="display:block">كل اسم يتحفظ في ملف لحاله</span></span><button class=b id=kvall>⬇ تحميل الكل</button></div>`:''}
  ${A.length?`<div class=kvg>${A.map((a,i)=>`<button type=button class="card kvn" data-i=${i} style="--c:${KWC[(i+1)%8]}"><b>${esc(a.n)}</b><span>${(a.cm||[]).length} كلمة</span></button>`).join('')}</div>`:'<div class=card><p class=mut style="margin:0">ما فيه كلام محفوظ للحين. بعد ما يضغط الحكم «انتهينا» على أي اسم، يطلع هنا.</p></div>'}</div>`;
  document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw();scrollTo(0,0)});
  const al=$('#kvall');if(al)al.onclick=e=>{const b=e.currentTarget;kwAsk('تحميل كل الكلام',k=>kwEach(A,dt,k,b))}};
 sub(kwRef(code),d=>{S=d;draw()})}

/* لعبة الحروف — العجلة: وضع «كلام من القلب» (اللي يطلع اسمه، الحاضرين يكتبون له كلمة) */
const KW_MAX=100,KW_LEN=140,KW_SPIN=3200;
const kwRef=c=>db.doc('kw/'+c),kwCRef=(c,rk)=>db.col('kc/'+c+'-'+rk),kwMy=(c,rk)=>db.doc('kc/'+c+'-'+rk+'/'+DEVK);
const kwLink=(c,r)=>`${location.origin}${location.pathname.replace(/[^/]*$/,'')}wheel.html#k-${c}${r?'-'+r:''}`;
const kwQR=(u,sz)=>{try{const q=qrcode(0,'M');q.addData(u);q.make();return q.createSvgTag(sz||4,0)}catch(e){return''}};
const kwShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const kwRem=S=>(S.names||[]).filter(n=>!(S.done||[]).includes(n));
const kwPhase=S=>S.ph=='spin'&&SNOW()-(S.spinAt||0)>=KW_SPIN?'write':S.ph||'idle';
const kwNames=t=>{const o=[];String(t||'').split(/[\n,،]+/).map(x=>x.trim()).filter(Boolean).forEach(x=>{if(!o.includes(x))o.push(x.slice(0,30))});return o.slice(0,KW_MAX)};
const KWC=['#FFFFFF','#C9BCFF','#F2C14E','#A9C8FF','#FF9DB5','#B8F0C9','#FFD6A5','#E4E4E4'];
function kalam(code,role){document.body.dataset.role=role||'';
 if(!code)return kwSetup();
 if(role=='x')return kwExport(code);
 let S=null,CM={},cmK=null,cmU=null,tk=null;
 const watchCM=()=>{if(role=='p')return;const rk=S&&S.rk;if(!rk||rk===cmK)return;cmK=rk;CM={};if(cmU)cmU();cmU=kwCRef(code,rk).on(o=>{CM=o||{};paint()});unsub.push(()=>cmU&&cmU())};
 const paint=()=>{if(!S){app.innerHTML='<div class=card>الجلسة '+esc(code)+' غير موجودة.</div><a href="#"><button class="b g">← القائمة</button></a>';return}
  if(role=='display')return kwDisplay(code,S,CM);if(role=='p')return kwPhone(code,S);kwHost(code,S,CM)};
 sub(kwRef(code),d=>{S=d;watchCM();paint()});
 clearInterval(window._kwT);let lastPh=null;window._kwT=setInterval(()=>{if(!location.hash.startsWith('#k-'+code)){clearInterval(window._kwT);return}if(S){const p=kwPhase(S);if(p!==lastPh){lastPh=p;paint()}}},250)}
function kwSetup(){let last='';try{last=localStorage.getItem('lh_kw')||''}catch(e){}
 app.innerHTML=`<div class="wd hd" style="text-align:start;margin-top:0"><a href="#w"><button class="b g">← العجلة</button></a><h1>💬 كلام من القلب</h1></div>
 <div class="card kws"><p class=mut style="margin:0 0 12px;line-height:1.8">تكتب الأسماء، والعجلة تختار واحد. كل الحاضرين يمسحون الباركود ويكتبون له كلمة بدون ما يظهر اسمهم، وبعدها يطلع كلامهم على الشاشة.</p>
 <label>الأسماء (كل اسم في سطر، لين ${KW_MAX} اسم)<textarea id=kwn rows=8 placeholder="أبو فهد&#10;نورة&#10;سلمان"></textarea></label><div class=mut id=kwc>0 اسم</div>
 <button class=b id=kwgo style="width:100%;margin-top:10px">ابدأ</button>${last?`<a href="#k-${esc(last)}" class="b g" style="width:100%;margin-top:8px">↩ رجوع لآخر جلسة كلام (${esc(last)})</a>`:''}</div>`;
 const t=$('#kwn'),cnt=()=>{const n=kwNames(t.value).length;$('#kwc').textContent=n+' اسم'+(n>=KW_MAX?' · وصلت الحد':'')};t.oninput=cnt;
 $('#kwgo').onclick=async()=>{const N=kwNames(t.value);if(N.length<1)return t.focus();const b=$('#kwgo');b.disabled=true;let c='';for(let i=0;i<5;i++)c+='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)];
  await kwRef(c).set({names:N,done:[],ph:'idle',arch:[],ts:SNOW(),host:DEVK});try{localStorage.setItem('lh_kw',c)}catch(e){}location.hash='k-'+c}}
function kwHost(code,S,CM){const ph=kwPhase(S),rem=kwRem(S),n=Object.values(CM).filter(x=>x&&x.t).length,pu=kwLink(code,'p'),du=kwLink(code,'display');
 app.innerHTML=`<div class="wd hd" style="text-align:start;margin-top:0"><a href="#w"><button class="b g">← العجلة</button></a><h1>💬 كلام من القلب</h1></div>
 <div class="wd kwh"><div class="kwm">
 <div class="card kwcur" style="text-align:center">${ph=='idle'?`<div class=mut>جاهزين؟</div><div class=kwnm>اضغط لف العجلة</div>`:ph=='spin'?`<div class=mut>العجلة تلف…</div><div class="kwnm kwspin">🎡</div>`:`<div class=mut>طلعت العجلة على</div><div class=kwnm>${esc(S.cur)}</div><div class=kwct>${ph=='show'?'الكلام معروض على الشاشة':n+' كتبوا له'}</div>`}</div>
 <div class=pcol>${ph=='write'?`<button class=b id=kwdone style="font-size:20px;padding:16px">✅ انتهينا، اعرض الكلام (${n})</button>`:''}${ph=='spin'?'':`<button class="b${ph=='write'?' g':''}" id=kwspin ${rem.length?'':'disabled'} style="font-size:18px;padding:14px">${rem.length?(ph=='idle'?'🎡 لف العجلة':'▶ اللي بعده (لف العجلة)'):'خلصت الأسماء'}</button>`}</div>
 <div class="card kwls"><div class=row style="justify-content:space-between"><b>الأسماء</b><span class=mut>${(S.done||[]).length} من ${(S.names||[]).length} طلعوا</span></div><div class=kwchips>${(S.names||[]).map(x=>`<span class="pill${(S.done||[]).includes(x)?' kwd':''}">${esc(x)}</span>`).join('')}</div><div class=row style="flex-wrap:nowrap;margin-top:10px"><input id=kwadd placeholder="أضف اسم" style="margin:0;flex:1" maxlength=30><button class="b g" id=kwaddb>إضافة</button></div></div>
 </div><div class="kws2">
 <div class="card" style="text-align:center"><b>باركود الحاضرين</b><div class=kwqr>${kwQR(pu,5)}</div><div class=row style="justify-content:center;gap:6px"><button class="b g sm" data-u="${pu}" onclick="cp(this.dataset.u,this)">نسخ الرابط</button><a class="b g sm" href="${du}" target="_blank" rel="noopener">🖥 فتح شاشة العرض</a></div></div>
 <a class=b href="#k-${code}-x" style="width:100%">⬇ تصدير كل الأسماء والكلام</a><div class=mut style="text-align:center;margin-top:6px">${(S.arch||[]).length} شخص · ${(S.arch||[]).reduce((s,a)=>s+(a.cm||[]).length,0)} كلمة · الرمز ${esc(code)}</div>
 </div></div>`;
 const sp=$('#kwspin');if(sp)sp.onclick=async()=>{const r=kwRem(S);if(!r.length)return;sp.disabled=true;const nm=r[Math.floor(Math.random()*r.length)];
  await kwRef(code).set(Object.assign({},S,{ph:'spin',cur:nm,spinAt:SNOW(),rk:'r'+SNOW().toString(36),done:(S.done||[]).concat([nm]),show:null}))};
 const dn=$('#kwdone');if(dn)dn.onclick=async()=>{dn.disabled=true;const L=kwShuf(Object.values(CM).filter(x=>x&&x.t).map(x=>String(x.t).slice(0,KW_LEN)));const arch=(S.arch||[]).filter(a=>a.n!==S.cur).concat([{n:S.cur,cm:L}]);await kwRef(code).set(Object.assign({},S,{ph:'show',show:L,arch}))};
 const ad=$('#kwadd'),go=async()=>{const v=(ad.value||'').trim().slice(0,30);if(!v||(S.names||[]).includes(v)||(S.names||[]).length>=KW_MAX)return;await kwRef(code).set(Object.assign({},S,{names:(S.names||[]).concat([v])}))};$('#kwaddb').onclick=go;ad.onkeydown=e=>{if(e.key=='Enter')go()}}
function kwDisplay(code,S,CM){const ph=kwPhase(S),n=Object.values(CM).filter(x=>x&&x.t).length,pu=kwLink(code,'p');
 let h='';
 if(ph=='idle')h=`<div class=kwdi><div class=kwtt>💬 كلام من القلب</div><div class=mut style="font-size:22px">امسحوا الباركود وجهّزوا كلامكم</div><div class=kwqrb>${kwQR(pu,6)}</div></div>`;
 else if(ph=='spin'){const L=kwShuf(S.names||[]).slice(0,30);h=`<div class=kwdi><div class=mut style="font-size:22px">العجلة تلف…</div><div class=kwreel><div class=kwrl style="--n:${L.length}">${L.concat(L).map(x=>`<div>${esc(x)}</div>`).join('')}</div></div></div>`}
 else if(ph=='write')h=`<div class=kwdi><div class=mut style="font-size:22px">طلعت العجلة على</div><div class="kwbig kwpop">${esc(S.cur)}</div><div class=kwsub>اكتبوا له كلمة من جوالاتكم</div><div class=kwcnt><b>${n}</b> كتبوا</div><div class=kwqrs>${kwQR(pu,4)}</div></div>`;
 else{const L=S.show||[];h=`<div class=kwshow><div class=kwsh><span class=mut>طلعت العجلة على</span><div class=kwbig2>${esc(S.cur)}</div></div>${L.length?`<div class=kwwall>${L.map((t,i)=>`<div class="card kwnote" style="--i:${i};--r:${[-3,2,-1,3,-2,1,2,-2][i%8]}deg;background:${KWC[i%8]}">«${esc(t)}»</div>`).join('')}</div>`:'<div class=kwsub>ما أحد كتب له 😅</div>'}</div>`}
 app.innerHTML=`<div class="wd rtop" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div>${h}`}
function kwPhone(code,S){const ph=kwPhase(S);
 if(ph!='write'){app.innerHTML=`<div class="card kwp" style="text-align:center"><div class=big>${ph=='show'?'👀':'🎡'}</div><div class=q>${ph=='show'?'شوف الشاشة!':ph=='spin'?'العجلة تلف…':'انتظر الحكم يلف العجلة'}</div><div class=mut>${ph=='show'?'بعدها تلف العجلة على اللي بعده':'أول ما يطلع اسم تقدر تكتب له'}</div></div>`;return}
 const rk=S.rk;let mine='';const k='lh_kwm_'+code+'_'+rk;try{mine=localStorage.getItem(k)||''}catch(e){}
 app.innerHTML=`<div class=kwp><div class=mut style="font-weight:700">اكتب له كلمة حلوة</div><div class="card kwpn"><div class=mut>طلعت العجلة على</div><div class=kwnm>${esc(S.cur)}</div></div>
 <label style="font-weight:700">كلمتك <span class=mut>(ما يظهر اسمك)</span><textarea id=kwt maxlength=${KW_LEN} rows=5 placeholder="اكتب هنا…">${esc(mine)}</textarea></label><div class=mut id=kwl style="text-align:start">${mine.length} / ${KW_LEN}</div>
 <button class=b id=kws style="width:100%;font-size:22px;padding:16px">${mine?'✓ انرسلت · تعديل':'أرسل'}</button><div class=mut style="text-align:center;margin-top:6px">تقدر تعدّل كلمتك لين يضغط الحكم «انتهينا»</div></div>`;
 const t=$('#kwt');t.oninput=()=>{$('#kwl').textContent=t.value.length+' / '+KW_LEN;$('#kws').textContent='أرسل'};
 $('#kws').onclick=async()=>{const v=t.value.trim().slice(0,KW_LEN);if(!v)return t.focus();const b=$('#kws');b.disabled=true;try{localStorage.setItem(k,v)}catch(e){}await kwMy(code,rk).set({t:v,ts:SNOW()});const b2=$('#kws');if(b2){b2.disabled=false;b2.textContent='✓ انرسلت · تعديل'}}}
async function kwExport(code){const d=await kwRef(code).get();const S=d.exists?d.data():null;if(!S){app.innerHTML='<div class=card>الجلسة غير موجودة</div>';return}
 const A=(S.arch||[]).filter(a=>a&&a.n),tot=A.reduce((s,a)=>s+(a.cm||[]).length,0),dt=(()=>{try{return new Date(S.ts||Date.now()).toLocaleDateString('ar-SA',{year:'numeric',month:'long',day:'numeric'})}catch(e){return''}})();
 app.innerHTML=`<div class="wd rtop kwxbar" style="text-align:start;margin-top:0"><a href="#k-${code}"><button class="b g">← رجوع</button></a> <button class=b onclick="print()">🖨 طباعة / حفظ PDF</button></div>
 <div class=kwx><div class=kwxh><div><div class=kwxd>${esc(dt)}</div><div class=kwxt>كلام من القلب</div></div><div class=kwxn>${A.length} شخص<br>${tot} كلمة</div></div>
 ${A.length?`<div class=kwxg>${A.map((a,i)=>`<div class=kwxc style="background:${KWC[(i+1)%8]}"><div class=kwxcn>${esc(a.n)}</div>${(a.cm||[]).length?(a.cm||[]).map(t=>`<div class=kwxl>«${esc(t)}»</div>`).join(''):'<div class=kwxl>ما أحد كتب له</div>'}</div>`).join('')}</div>`:'<p style="font-size:18px">ما فيه كلام محفوظ للحين. لف العجلة واضغط «انتهينا» بعد ما يكتبون.</p>'}</div>`}

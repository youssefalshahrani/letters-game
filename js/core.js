/* لعبة الحروف — الأساس: الأدوات المشتركة، الجلسات، الحساب، الأصدقاء، التنقل بين الصفحات */

const shell=h=>{const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:#0009;z-index:'+(document.querySelector('.qo')?90:50)+';display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow:auto';o.innerHTML=h;document.body.appendChild(o);return o};
window.qrShow=u=>{const q=qrcode(0,'M');q.addData(u);q.make();const o=shell(`<style>#qrb svg{width:100%;height:auto;display:block}</style><div class=card style="text-align:center;max-width:360px;width:100%;margin:auto"><div id=qrb style="background:#fff;padding:12px;border-radius:16px">${q.createSvgTag(6,2)}</div><p class=mut id=qu style="word-break:break-all;direction:ltr"></p><button class=b id=qx>إغلاق</button></div>`);o.querySelector('#qu').textContent=u;o.querySelector('#qx').onclick=()=>o.remove();o.onclick=e=>{if(!e.target.closest('.card'))o.remove()}};
window.openAccent=()=>{
 let cur=COLORS[0];try{cur=localStorage.getItem('lh_accent')||COLORS[0]}catch(e){}
 const o=shell(`<div class=card style="max-width:420px;width:100%;margin:auto;text-align:center"><h2 style="justify-content:center">🎨 لون النظام</h2><div class=sw id=acs style="justify-content:center;margin:14px 0">${COLORS.map(c=>`<i data-c="${c}" style="width:38px;height:38px;background:${c}"></i>`).join('')}</div><div class=row style="justify-content:center;margin-bottom:14px"><span class=mut>لون مخصص:</span><input type=color id=acc style="width:64px;height:44px;padding:3px;margin:0"></div><div class=row style="justify-content:center"><button class=b id=acx>تم</button><button class="b g" id=acr>الأصلي</button></div></div>`);
 const inp=o.querySelector('#acc'),dots=[...o.querySelectorAll('#acs i')];
 const mark=c=>dots.forEach(d=>d.classList.toggle('on',!!c&&d.dataset.c.toLowerCase()==c.toLowerCase()));
 inp.value=cur;mark(cur);
 dots.forEach(d=>d.onclick=()=>{window.setAccent(d.dataset.c);inp.value=d.dataset.c;mark(d.dataset.c)});
 inp.oninput=()=>{window.setAccent(inp.value);mark(inp.value)};
 o.querySelector('#acr').onclick=()=>{window.setAccent(null);inp.value=COLORS[0];mark(COLORS[0])};
 o.querySelector('#acx').onclick=()=>o.remove();o.onclick=e=>{if(e.target==o)o.remove()};
};
const HA_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:1.1em;height:1.1em;display:block"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/></svg>';
function mountTeamsForm(box, initTeams){
 const AR_ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر'];
 let state=(initTeams&&initTeams.length>=2?initTeams:[{members:['']},{members:['']}]).map((t,i)=>({
  c:COLORS.includes(t.c)?t.c:COLORS[(i+1)%10],
  members:Array.isArray(t.members)&&t.members.length?t.members.slice():(t.n&&t.n.includes('+')?t.n.split('+').map(x=>x.trim()).filter(Boolean):t.n?[t.n]:[''])
 }));
 const ensureCount=cnt=>{
  while(state.length<cnt){
   const i=state.length;
   const used=new Set(state.map(x=>x.c));
   const freeC=COLORS.find(c=>!used.has(c))||COLORS[i%10];
   state.push({c:freeC,members:['']});
  }
  if(state.length>cnt)state.length=cnt;
 };
 const draw=()=>{
  box.innerHTML=`
  <div class=row style="margin-bottom:12px">
   <span class=mut>عدد الفرق:</span>
   <div class=cnt><button type=button class="b g" data-cs="-1" aria-label="أقل">−</button><input id=tcnt type=number inputmode=numeric min=2 max=64 value="${state.length}"><button type=button class="b g" data-cs="1" aria-label="أكثر">+</button></div>
   <div class=cq>${[2,3,4,6,8].map(k=>`<button type=button class="${state.length==k?'on':''}" data-cq="${k}">${k}</button>`).join('')}</div>
  </div>
  ${state.map((tm,ti)=>`
   <div class=card style="border:2px solid ${tm.c};padding:14px;margin-bottom:10px">
    <div class=row style="justify-content:space-between;margin-bottom:8px">
     <b>الفريق ${AR_ORD[ti]||('رقم '+(ti+1))}</b>
     <div class=sw>${COLORS.map(c=>`<i data-ti=${ti} data-c="${c}" style="width:26px;height:26px;background:${c}" class="${tm.c==c?'on':''} ${state.some((o,oi)=>oi!=ti&&o.c==c)?'x':''}"></i>`).join('')}</div>
    </div>
    <div class=mut style="margin:4px 0">أعضاء الفريق (اسم الفريق):</div>
    ${tm.members.map((m,mi)=>`
     <div class=row style="margin-bottom:6px;flex-wrap:nowrap">
      <input data-ti=${ti} data-mi=${mi} placeholder="اسم العضو ${mi+1}" value="${esc(m)}" style="margin:0;flex:1">
      ${tm.members.length>1?`<button type=button class="b r sm" data-delm="${ti},${mi}">✕</button>`:''}
     </div>`).join('')}
    ${(tm.pend||[]).map(p=>`<div class="pill pnd pfw">⏳ <span>${esc(p.n)} · بانتظار الموافقة</span><b data-pcf="${ti},${p.id}" title="إلغاء الدعوة">✕</b></div>`).join('')}
    <div class=row style="gap:6px"><button type=button class="b g sm addm" data-addm="${ti}">＋ عضو</button>${ME&&!state.some(o=>o.members.some(m=>m.trim()==ME.n))?`<button type=button class="b g sm addm" data-me="${ti}">🙋 أضفني</button>`:''}<button type=button class="b g sm addm" data-frt="${ti}">👥 من الأصدقاء</button></div>
   </div>
  `).join('')}`;

  const setN=v=>{v=Math.max(2,Math.min(64,Math.round(+v)||2));ensureCount(v);draw();box.dispatchEvent(new Event('change',{bubbles:true}))};
  const ti=box.querySelector('#tcnt');ti.onchange=e=>{e.stopPropagation();setN(ti.value)};ti.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();setN(ti.value)}};
  box.querySelectorAll('[data-cs]').forEach(b=>b.onclick=()=>setN(state.length+ +b.dataset.cs));
  box.querySelectorAll('[data-cq]').forEach(b=>b.onclick=()=>setN(+b.dataset.cq));
  box.querySelectorAll('[data-mi]').forEach(inp=>inp.oninput=()=>{state[+inp.dataset.ti].members[+inp.dataset.mi]=inp.value});
  box.querySelectorAll('[data-addm]').forEach(btn=>btn.onclick=()=>{state[+btn.dataset.addm].members.push('');draw()});
  box.querySelectorAll('[data-me]').forEach(btn=>btn.onclick=()=>{const ms=state[+btn.dataset.me].members,e=ms.findIndex(m=>!m.trim());if(e>=0)ms[e]=ME.n;else ms.push(ME.n);draw()});
  box.querySelectorAll('[data-delm]').forEach(btn=>btn.onclick=()=>{const[ti,mi]=btn.dataset.delm.split(',').map(Number);state[ti].members.splice(mi,1);draw()});
  box.querySelectorAll('[data-c]').forEach(dot=>dot.onclick=()=>{state[+dot.dataset.ti].c=dot.dataset.c;draw()});
  box.querySelectorAll('[data-frt]').forEach(b=>b.onclick=()=>{const ti=+b.dataset.frt;friendPick('ادعُ أصدقاء للفريق '+(AR_ORD[ti]||(ti+1)),async f=>{const id=await invSend(f,'cell',{title:($('#n')&&$('#n').value)||''});state[ti].pend=(state[ti].pend||[]).concat([{id,n:f.n}]);draw()},()=>state.flatMap(t=>t.members.concat((t.pend||[]).map(p=>p.n))))});
  box.querySelectorAll('[data-pcf]').forEach(b=>b.onclick=()=>{const[ti,id]=b.dataset.pcf.split(',');invCancel(id);state[+ti].pend=(state[+ti].pend||[]).filter(p=>p.id!==id);draw()});
 };
 draw();
 const onInv=e=>{if(!box.isConnected){removeEventListener('lh-inv',onInv);return}const{id,ok,n}=e.detail;let hit=false;state.forEach(t=>{const p=(t.pend||[]).find(x=>x.id===id);if(!p)return;hit=true;t.pend=t.pend.filter(x=>x.id!==id);if(ok){const ms=t.members.filter(x=>x.trim());t.members=ms.concat([n])}});if(hit)draw()};addEventListener('lh-inv',onInv);
 return ()=>state.map((tm,i)=>{
  const ms=tm.members.map(x=>x.trim()).filter(Boolean);
  const teamName=ms.length?ms.join(' + '):('الفريق '+(AR_ORD[i]||(i+1)));
  return {n:teamName,c:tm.c,members:ms};
 });
}

window.openSetup=(S,code)=>{
 const o=shell(`<div class=card style="max-width:560px;width:100%;margin:auto"><h2>قيم جديد — تعديل الفرق</h2><div id=tf_box></div><div class=row><button class=b id=ok>ابدأ القيم</button><button class="b g" id=no>إلغاء</button></div></div>`);
 const getTeams=mountTeamsForm(o.querySelector('#tf_box'),S.teams);
 o.querySelector('#no').onclick=()=>o.remove();
 o.querySelector('#ok').onclick=()=>{const teams=getTeams();const g=mk(S.name,teams,S.buzz);g.sc=(S.sc&&S.sc.length==teams.length)?S.sc:teams.map(()=>0);if(S.sid)g.sid=S.sid;save(code,g);o.remove()};
};
window.shr=async(u,n)=>{const txt='رابط '+(n||'')+' في لعبة الحروف';if(navigator.share){try{await navigator.share({title:'لعبة الحروف',text:txt,url:u});return}catch(e){if(e&&e.name=='AbortError')return}}window.open('https://wa.me/?text='+encodeURIComponent(txt+'\n'+u),'_blank','noopener')};
window.cp=async(t,b)=>{let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){try{const x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();ok=document.execCommand('copy');x.remove()}catch(e2){}}const o=b.textContent;b.textContent=ok?'تم النسخ ✓':'حدد الرابط وانسخ';setTimeout(()=>{b.textContent=o},1500)};
const COLORS=['#35A875','#3E8FD6','#D6823E','#B05FD1','#D65F7A','#C9A227','#2FB0B8','#7B8BE0','#8EB83A','#D6674A'];
const LET='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
let EXT_Q={};
async function loadExtQuestions(){
 if(db){try{const ap=await db.doc('bank/approved').get(),v=ap.exists&&ap.data();APPQ=v&&Array.isArray(v.list)?v.list.filter(x=>x&&x.q&&Array.isArray(x.a)):[]}catch(e){}}
 try{
  if(db){try{const u=await db.doc('qfile/main').get();if(u.exists&&u.data()&&typeof u.data()==='object'){EXT_Q=u.data();return}}catch(e){}}
  const res=await fetch('questions.json',{cache:'no-store'});
  if(res.ok){
   const data=await res.json();
   if(data&&typeof data==='object')EXT_Q=data;
  }
  if(db&&Array.isArray(EXT_Q)){try{const d=await db.doc('bank/edits').get(),E=(d.exists&&d.data())||{};if(Object.keys(E).length)EXT_Q=EXT_Q.filter(x=>!(x&&E[x.id]&&E[x.id].del)).map(x=>x&&E[x.id]?Object.assign({},x,E[x.id]):x)}catch(e){}}
 }catch(e){}
}
function parseQuestionsJson(data){
 const out=[];
 if(!data||typeof data!=='object')return out;
 if(Array.isArray(data)){const g={};data.forEach(it=>{if(it&&typeof it==='object'&&!Array.isArray(it)&&it.l)(g[String(it.l).trim()]=g[String(it.l).trim()]||[]).push(it)});data=g}
 Object.entries(data).forEach(([l,qs],i)=>{
  if(!Array.isArray(qs))return;
  qs.forEach((item,j)=>{
   if(!item)return;
   const qText=Array.isArray(item)?item[0]:item.q;
   const ansRaw=Array.isArray(item)?item[1]:item.a;
   const ansArr=Array.isArray(ansRaw)?ansRaw.map(x=>String(x).trim()).filter(Boolean):String(ansRaw||'').split('|').map(x=>x.trim()).filter(Boolean);
   if(qText&&ansArr.length)out.push({id:(!Array.isArray(item)&&item.id!=null)?String(item.id):'s'+i+'_'+j,l:l.trim(),q:String(qText).trim(),a:ansArr,h:(!Array.isArray(item)&&item.h)?String(item.h).trim():''});
  });
 });
 return out;
}
const norm=s=>(s||'').normalize('NFKC').replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').trim().replace(/\s+/g,' ');
const $=s=>document.querySelector(s),app=$('#app');

let db,user,unsub=[];
window.__boot=1;(function(){var b=document.getElementById('skn');if(b&&!document.querySelector('.skel'))b.remove()})();window.DBST=window.DBST||'wait';
const SKEL=(n)=>`<div class="skw skel">${'<div class="card skc"><i></i><i></i><i></i></div>'.repeat(n||3)}</div>`;
(function(){let t0=0,shown=false;setInterval(()=>{const s=document.querySelector('.skel');if(!s){t0=0;if(shown){const b=document.getElementById('skn');if(b)b.remove();shown=false}return}if(!t0)t0=Date.now();if(!shown&&Date.now()-t0>5000){shown=true;const b=document.createElement('div');b.id='skn';b.className='card skn';b.innerHTML='<span>⏳ التحميل طوّل شوي… جرّب تحدّث الصفحة</span><button class="b sm" onclick="location.reload()">🔄 حدّث الصفحة</button>';document.body.appendChild(b)}},500)})();
try{window.LH_CFG=window.LH_CFG||JSON.parse(localStorage.getItem('lh_cfg')||'{}')}catch(e){window.LH_CFG={}}
/* أوقات الإجابة: لوحة التحكم تحدد الافتراضي، والحكم يقدر يغيّرها لجولته (S.tms) */
const tmOf=(S,k,d)=>{const o=S&&S.tms;if(o&&o[k]!=null)return +o[k];const c=window.LH_CFG||{};return c[k]!=null&&!isNaN(+c[k])?+c[k]:d};
const clampN=(v,a,b)=>Math.min(b,Math.max(a,v));
const ANSV_MS=S=>Math.round(clampN(tmOf(S,'ansv',2)||2,1,30)*1000);
/* زر − / + للثواني: خطوة صغيرة في الأرقام الصغيرة وخطوة 5 بعد العشر */
const secStep=(v,d)=>d>0?(v<10?v+1:Math.floor(v/5)*5+5):(v<=10?v-1:Math.ceil(v/5)*5-5);
const stepH=(t,v,fn,dis)=>`<div class=tst><span>${t}</span><div class=tstb><button type=button onclick="${fn}(-1)" ${dis?'disabled':''} aria-label="أقل">−</button><b>${v} ث</b><button type=button onclick="${fn}(1)" ${dis?'disabled':''} aria-label="أكثر">+</button></div></div>`;
const durFor=(S,i)=>S&&S.vm&&S.vm[i]?ANSV_MS(S):ANS_MS(S);
/* تحويل الكلام لنص في جوال الفريق */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;let REC=null,recOn=false;
const vmOn=()=>{try{return !!SRC&&localStorage.getItem('lh_vm')==='1'}catch(e){return false}};
/* ===== المايك الدائم: جلسة وحدة تبقى مفتوحة وتنفتح من جديد لحالها، والكلام ينحسب بس وقت الدور (HOT.lis) ===== */
const vmAl=()=>{try{return vmOn()&&localStorage.getItem('lh_vma')!=='0'}catch(e){return false}};
const HOT={want:false,no:false,live:false,lis:null,base:0,cut:0,cutI:-1,res:null,t0:0,back:0,tm:null};
const NOMIC='⚠️ المايك مقفل، اسمح له من إعدادات المتصفح';
const words=t=>String(t||'').trim().split(/\s+/).filter(Boolean);
function hotRun(){clearTimeout(HOT.tm);if(!HOT.want||HOT.live||document.hidden)return;let r;try{r=new SRC()}catch(e){return}
 REC=r;HOT.live=true;HOT.t0=Date.now();HOT.res=null;HOT.base=0;HOT.cut=0;HOT.cutI=-1;r.lang='ar-SA';r.interimResults=true;r.maxAlternatives=1;
 /* أندرويد يكرر النتائج في الوضع المستمر، فنخليه جملة جملة ونفتحه من جديد */
 r.continuous=!/Android/.test(navigator.userAgent);
 r.onresult=e=>{if(REC!==r)return;HOT.res=e.results;HOT.back=0;const L=HOT.lis;if(!L){HOT.base=hotEnd();return}
  let t='',fin=false;for(let k=HOT.base;k<e.results.length;k++){let w=words(e.results[k][0].transcript);if(k===HOT.cutI)w=w.slice(HOT.cut);t+=' '+w.join(' ');if(e.results[k].isFinal)fin=true}t=t.trim();
  if(fin)HOT.base=hotEnd();if(!t)return;L.t&&L.t(t);if(fin&&HOT.lis===L&&L.f)L.f(t)};
 r.onerror=e=>{if(REC!==r)return;const c=e&&e.error;if(c=='not-allowed'||c=='service-not-allowed'||c=='audio-capture'){HOT.want=false;HOT.no=true;recOn=false;const sm=document.querySelector('.vmal small');if(sm)sm.textContent=NOMIC;window._recErr&&window._recErr('not-allowed')}};
 r.onend=()=>{if(REC!==r)return;HOT.live=false;if(!HOT.want){vUi();return}HOT.back=Date.now()-HOT.t0<1000?Math.min(5000,(HOT.back||250)*2):0;HOT.tm=setTimeout(hotRun,HOT.back||150)};
 try{r.start()}catch(e){HOT.live=false;HOT.back=Math.min(5000,(HOT.back||250)*2);HOT.tm=setTimeout(hotRun,HOT.back)}}
/* أول نتيجة ما خلصت */
const hotEnd=()=>{const R=HOT.res;if(!R)return 0;let k=R.length;while(k>0&&!R[k-1].isFinal)k--;return k};
function hotOn(){if(!SRC||HOT.no)return;HOT.want=true;hotRun()}
function hotOff(){if(HOT.want||HOT.lis)recOn=false;HOT.want=false;HOT.lis=null;clearTimeout(HOT.tm);if(HOT.live){HOT.live=false;const r=REC;REC=null;try{r.abort()}catch(e){}recOn=false}}
/* بداية الدور: الكلام اللي انقال قبلها ما ينحسب */
function hotArm(t,f){HOT.no=false;HOT.lis={t,f};HOT.base=hotEnd();HOT.cutI=-1;const R=HOT.res;if(HOT.live&&R&&R.length>HOT.base){HOT.cutI=HOT.base;HOT.cut=words(R[HOT.base][0].transcript).length}recOn=true;hotOn();return true}
const vmHot=()=>{if(vmAl())hotOn()};
function vmaSet(v){try{localStorage.setItem('lh_vma',v?'1':'0')}catch(e){}window._vqk=null;recStop();hotOff();if(v){HOT.no=false;hotOn()}}
document.addEventListener('visibilitychange',()=>{if(!HOT.want)return;if(document.hidden){clearTimeout(HOT.tm);if(HOT.live){HOT.live=false;const r=REC;REC=null;try{r.abort()}catch(e){}}}else hotRun()});
function recStart(onText,onFinal){if(!SRC)return false;if(vmAl())return hotArm(onText,onFinal);try{if(REC){try{REC.onend=null;REC.abort()}catch(e){}}const r=new SRC();REC=r;r.lang='ar-SA';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;r.onresult=e=>{let t='',fin=false;for(let k=0;k<e.results.length;k++){t+=e.results[k][0].transcript;if(e.results[k].isFinal)fin=true}onText&&onText(t);if(fin&&onFinal)onFinal(t)};r.onend=()=>{if(REC===r){recOn=false;window._recEnd&&window._recEnd()}};r.onerror=e=>{if(REC===r){recOn=false;window._recErr&&window._recErr(e&&e.error)}};r.start();recOn=true;return true}catch(e){recOn=false;return false}}
const vIn=()=>document.getElementById('ai')||document.getElementById('xai')||document.getElementById('sai');
function vText(t){const a=vIn();if(a){a.value=t;a.dispatchEvent(new Event('input'))}}
function vFinal(t){t=(t||'').trim();if(!t)return;const a=vIn();if(a&&a.disabled)return;if(!a&&vmAl()){window._vPend=t;setTimeout(()=>{if(window._vPend===t&&!vIn())window._vPend=null},4000);return}if(a&&window._vGo){a.value=t;a.dispatchEvent(new Event('input'));window._vGo()}else window._vPend=t}
function vUi(){const m=document.getElementById('vmic'),t=document.getElementById('vmt');if(!m||!t)return;m.classList.toggle('on',recOn);t.textContent=recOn?'🎤 تكلّم الحين…':'🎤 اضغط وتكلّم'}
window._recEnd=vUi;window._recErr=e=>{vUi();const t=document.getElementById('vmt');if(t&&(e=='not-allowed'||e=='service-not-allowed'))t.textContent='🎤 اسمح للمايك من إعدادات المتصفح'};
function vmSet(v){try{localStorage.setItem('lh_vm',v?'1':'0')}catch(e){}if(!v)hotOff();if(v&&vmAl()){HOT.no=false;window._vqk=null;hotOn()}else if(v){try{recStart(()=>{},()=>{});setTimeout(recStop,300)}catch(e){}}else recStop()}
function vmBarH(){return`<div class=vmbar>${SRC?`<span>طريقة الإجابة</span><div class=seg><button type=button data-vm=0 class="${vmOn()?'':'on'}">✍️ كتابة</button><button type=button data-vm=1 class="${vmOn()?'on':''}">🎤 صوت</button></div>${vmOn()?`<button type=button class=vmal data-vma=${vmAl()?0:1} role=switch aria-checked=${vmAl()}><span>🎙 المايك دايم شغال<small>${vmAl()?(HOT.no?NOMIC:'تكلّم على طول وقت دورك، بدون ما تضغط'):'يقفل بعد كل مرة تتكلم'}</small></span><i class="${vmAl()?'on':''}"></i></button>`:''}`:'<span class=mut>🎤 الإجابة بالصوت ما يدعمها هذا المتصفح، اكتب إجابتك</span>'}</div>`}
function vmBarPut(ap,redraw){if(!ap||ap.querySelector('.vmbar'))return;const back=[...ap.children].find(c=>c.matches('.kwhome,.rtop,.hd,a[href="#"]')||c.querySelector('a[href="#"]>button'));const bz=ap.querySelector('.buz'),sl=ap.querySelector('.vmslot');if(sl)sl.innerHTML=vmBarH();else if(bz)bz.insertAdjacentHTML('afterend',vmBarH());else if(back)back.insertAdjacentHTML('afterend',vmBarH());else ap.insertAdjacentHTML('afterbegin',vmBarH());const al=ap.querySelector('[data-vma]');if(al)al.onclick=()=>{vmaSet(al.dataset.vma=='1');redraw&&redraw()};ap.querySelectorAll('[data-vm]').forEach(x=>x.onclick=()=>{vmSet(x.dataset.vm=='1');ap.querySelectorAll('[data-vm]').forEach(y=>y.classList.toggle('on',y===x));redraw&&redraw()})}
function vmAsk(redraw){let asked=null;try{asked=localStorage.getItem('lh_vm')}catch(e){}if(asked!==null||!SRC||document.querySelector('.vmask'))return;const o=shell(`<div class="card vmask" style="max-width:420px;width:100%;margin:auto;text-align:center"><h2 style="justify-content:center">كيف تبغون تجاوبون؟</h2><p class=mut>تقدرون تغيّرونها بعدين من فوق الشاشة</p><div class=vmaskg><button type=button class="b" data-a=0><span class=big>✍️</span><b>كتابة</b><small>تكتبون الإجابة وترسلونها</small></button><button type=button class="b" data-a=1><span class=big>🎤</span><b>صوت</b><small>تقولون الإجابة والجوال يكتبها ويرسلها</small></button></div></div>`);o.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{vmSet(b.dataset.a=='1');o.remove();document.querySelectorAll('.vmbar').forEach(x=>x.remove());redraw&&redraw()})}
function recStop(){if(vmAl()){HOT.lis=null;recOn=false;return}try{REC&&REC.stop()}catch(e){}recOn=false}
const ANS_MS=S=>Math.round(clampN(tmOf(S,'ans',4)||4,1,30)*1000),BLK_MS=S=>Math.round(clampN(tmOf(S,'blk',7),0,60)*1000);
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)];
const bank=()=>({list:parseQuestionsJson(EXT_Q)});
const setBK=d=>{BK=d&&d.v==2?d:{mine:[],only:false,v:2}};
let BK={mine:[],only:false,v:2};
let GQ=null,APPQ=[];function allQ(){const s=bank().list.concat(APPQ);if(GQ&&Array.isArray(GQ.cq)&&GQ.cq.length)return GQ.qm=='only'?GQ.cq:s.concat(GQ.cq);return s}
function qFor(l,ex){let a=allQ().filter(q=>norm(q.l)==norm(l));const b=a.filter(q=>q.id!=ex);if(b.length)a=b;return a.length?pick(a):null}
const QPRE=/^\s*سؤال تبدأ إجابته بحرف الـ?\s*\(?[^)]*\)?\s*[:：]\s*/;function qStrip(t){return String(t||'').replace(QPRE,'')}const qL=q=>{if(!q)return'';if(q.l)return q.l;const a=String((Array.isArray(q.a)?q.a[0]:q.a)||'').trim();const c=a.charAt(0);return/[أإآ]/.test(c)?'ا':c};
function qWithL(t,L){const d=L=='ا'?'أ':L;return d?'سؤال تبدأ إجابته بحرف الـ('+d+'): '+qStrip(t):qStrip(t)}
function qTxt(S){if(!S||!S.q)return'';const i=S.sel!=null?S.sel:S.psel,L=(i!=null&&S.cells[i]?S.cells[i].l:S.q.l)||'';return qWithL(S.q.q,L)}
function hintOf(q){if(!q)return'';if(q.h)return q.h;const c=[...String(q.a[0]||'').replace(/\s+/g,'')];if(!c.length)return'';return 'عدد حروف الإجابة: '+c.length+(c.length>2?' · وتنتهي بحرف «'+c[c.length-1]+'»':'')}
/* iOS/Android: الكيبورد ما يفتح إلا من لمسة؛ نمسكه بحقل مخفي ثابت وننقل التركيز للحقل الجديد */
function kbHold(){let h=document.getElementById('kbh');if(!h){h=document.createElement('input');h.id='kbh';h.setAttribute('aria-hidden','true');h.tabIndex=-1;h.autocomplete='off';h.style.cssText='position:fixed;top:40%;left:0;width:1px;height:1px;opacity:0;font-size:16px;border:0;padding:0;pointer-events:none';document.body.appendChild(h)}try{h.focus({preventScroll:true})}catch(e){h.focus()}}
function kbTo(el){if(!el)return;try{el.focus({preventScroll:true})}catch(e){el.focus()}try{const n=el.value.length;el.setSelectionRange(n,n)}catch(e){}}
const isBlk=(S,i)=>!!(S&&S.blk&&S.blk.t===i&&SNOW()<S.blk.u);
const lwOn=(S,i)=>!!(S&&S.lw===i&&SNOW()<(S.lwu||0));
function hlog(S,e){if(!S||!S.q)return;S.hl=S.hl||[];let h=S.hl[S.hl.length-1];if(!h||h.k!==S.q.k){const i=S.sel!=null?S.sel:S.psel,L=(i!=null&&S.cells[i]?S.cells[i].l:S.q.l)||'';h={k:S.q.k,l:L,q:qStrip(S.q.q),a:(S.q.a||[])[0]||'',t0:S.q.k,ev:[]};S.hl.push(h);if(S.hl.length>60)S.hl.shift()}
 if(e){e.at=e.at||SNOW();if(e.e=='bz'&&h.ev.some(x=>x.e=='bz'&&x.t===e.t&&Math.abs(x.at-e.at)<50))return h;h.ev.push(e)}return h}
function hlogCard(S){const H=(S.hl||[]).slice().reverse();if(!H.length)return'';const op=window._hlo||(window._hlo={}),tn=t=>S.teams[t]?`<span class=hlt style="--c:${S.teams[t].c}">${esc(S.teams[t].n)}</span>`:'',f=(h,at)=>'<span class="mut hls">بعد '+Math.max(0,(at-h.t0)/1000).toFixed(1)+' ث</span>';
 return `<div class="card hlc"><div class=hlhd><b>📜 سجل الأسئلة</b><span class=mut>${H.length} سؤال · الوقت من لحظة ظهور السؤال</span></div>${H.map((h,ix)=>{const o=op[h.k]!=null?op[h.k]:ix==0,ev=h.ev.slice().sort((a,b)=>a.at-b.at).filter((e,j,A)=>!(e.e=='jd'&&A.slice(0,j).some(p=>p.e=='an'&&p.t===e.t&&p.ok===e.ok&&e.at-p.at<2500)));let n=0;
  const rows=ev.map(e=>e.e=='bz'?`<div class=hlr><b class=hln>${++n}</b>🔔 ${tn(e.t)} ضغط ${f(h,e.at)}</div>`:e.e=='an'?`<div class="hlr ${e.ok?'ok':'no'}">${e.ok?'✅':'❌'} ${tn(e.t)} جاوب «${esc(e.x)}» ${f(h,e.at)}</div>`:e.e=='to'?`<div class="hlr no">⏰ ${tn(e.t)} خلص وقته ${f(h,e.at)}</div>`:e.e=='jd'?`<div class="hlr ${e.ok?'ok':'no'}">⚖️ الحكم اعتبرها ${e.ok?'صح':'غلط'} لـ ${tn(e.t)} ${f(h,e.at)}</div>`:e.e=='chg'?`<div class=hlr>🔄 انغيّر السؤال ${f(h,e.at)}</div>`:e.e=='cqa'?`<div class=hlr>👁 الفرق شافوا الإجابة قبل التغيير ${f(h,e.at)}</div>`:e.e=='skip'?`<div class=hlr>⏭ تخطي ${f(h,e.at)}</div>`:'').join(''),w=ev.find(e=>(e.e=='an'||e.e=='jd')&&e.ok);
  return `<div class="hle${w?' won':''}"><div class=hlh data-hk="${h.k}"><span class="l hll">${h.l=='ا'?'أ':esc(h.l||'—')}</span><div style="flex:1;min-width:0"><div class=hlq>${esc(h.q)}</div><div class=mut>الإجابة: <b>${esc(h.a)}</b>${w?' · أخذها '+tn(w.t):''}</div></div><span class="mut hla">${o?'إخفاء':'التفاصيل'}</span></div>${o?`<div class=hlb>${rows||'<div class=mut>ما أحد ضغط</div>'}</div>`:''}</div>`}).join('')}</div>`}
document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('.hlh');if(!h)return;const o=window._hlo||(window._hlo={});o[h.dataset.hk]=!h.parentNode.querySelector('.hlb');window._hlR&&window._hlR()});
function setQ(S,i,q){S.sel=i;S.ans=null;S.rel=true;S.q={...q,k:SNOW()};S.show=false;S.vh=[];S.vc=[];S.cq=null;S.hint=false;S.tried=[];S.queue=[];S.pass=false;S.dur=ANS_MS(S);S.buzzAt=null;S.ph=null;S.psel=null;S.blkUsed=false;S.lw=null;S.lwu=0;S.fxEnd=0;S.cdEx=null;S.buzzBy=S.buzz?null:S.turn;hlog(S)}
function startCd(S,i,ex){S.ph='cd';S.psel=i;S.cdAt=SNOW();S.rk=SNOW();S.cdEx=ex||null;S.cq=null;S.q=null;S.sel=null;S.buzzBy=null;S.buzzAt=null;S.show=false;S.ans=null;S.hint=false;S.vh=[];S.vc=[];S.tried=[];S.queue=[];S.picker=null}
function toReady(S,i){S.ph='ready';S.psel=i;S.rk=SNOW();S.rdy=S.teams.map(()=>null);S.q=null;S.sel=null;S.buzzBy=null;S.buzzAt=null;S.show=false;S.ans=null;S.go=null;S.picker=null;S.pkr=null;S.hint=false;S.vh=[];S.vc=[];S.tried=[];S.queue=[]}
function boardSvg(S,fn){const H3=S.teams.length==3,H2=S.teams.length==2;
 const hs=S.cells.map((c,i)=>{const r=i/N|0,k=i%N,x=H3?400+80*(HC[i][0]+HC[i][1]/2):220+k*80+(r&1)*40,y=H3?270+69.3*HC[i][1]:130+r*69,RR=44,
  p=[0,1,2,3,4,5].map(j=>[x+RR*Math.cos(Math.PI/6+j*Math.PI/3),y+RR*Math.sin(Math.PI/6+j*Math.PI/3)].join(',')).join(' ');
  return`<g ${fn&&c.o==null?`onclick="${fn}(${i})" style="cursor:pointer"`:''}><polygon class=hx points="${p}" fill="${c.o!=null?S.teams[c.o].c:'#fff'}" stroke="${S.sel==i||(S.ph&&S.psel==i)?'#f5b301':'#161616'}" stroke-width="6" stroke-linejoin="round"/><text x=${x} y=${y+14} text-anchor=middle font-size=40 font-family="'ThmanyahLocal',sans-serif" font-weight=800 fill="${c.o!=null?'#fff':'#161616'}">${c.l}</text></g>`}).join('');
 const bars2=`<defs><clipPath id=cp><rect x=110 y=30 width=580 height=480 rx=50 /></clipPath></defs><g clip-path="url(#cp)"><polygon points="110,30 690,30 400,270" fill="${S.teams[0].c}"/><polygon points="110,510 690,510 400,270" fill="${S.teams[0].c}"/><polygon points="110,30 110,510 400,270" fill="${S.teams[1].c}"/><polygon points="690,30 690,510 400,270" fill="${S.teams[1].c}"/></g><rect x=110 y=30 width=580 height=480 rx=50 fill=none stroke="#1b1b1b" stroke-width=14 />`;
 const barsN=`<rect x=110 y=30 width=580 height=480 rx=50 fill="none" stroke="#1b1b1b" stroke-width=14 />`;
 return`<svg viewBox="100 0 600 540" width=100%>${H3?hb(S):H2?bars2:barsN}${hs}</svg>`}
const NB=(r,c)=>r&1?[[r,c-1],[r,c+1],[r-1,c],[r-1,c+1],[r+1,c],[r+1,c+1]]:[[r,c-1],[r,c+1],[r-1,c-1],[r-1,c],[r+1,c-1],[r+1,c]];
const N=5,HR=3;const HC=[];for(let q=-(HR-1);q<=HR-1;q++)for(let r=-(HR-1);r<=HR-1;r++)if(Math.abs(q+r)<=HR-1)HC.push([q,r]);
const sv=(p,c)=>p==0?c[0]:p==1?c[1]:c[0]+c[1];
function win3(cells,p){const m=HR-1,idx={};HC.forEach((c,i)=>idx[c[0]+','+c[1]]=i);const st=[],seen=new Set;HC.forEach((c,i)=>{if(cells[i].o===p&&sv(p,c)==-m)st.push(i)});
while(st.length){const i=st.pop();if(seen.has(i))continue;seen.add(i);if(sv(p,HC[i])==m)return true;const[q,r]=HC[i];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]]){const j=idx[(q+a)+','+(r+b)];if(j!=null&&cells[j].o===p)st.push(j)}}return false}
const HIX={};HC.forEach((c,i)=>HIX[c[0]+','+c[1]]=i);
function cellNb(n,i){if(n==3){const[q,r]=HC[i];return[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]].map(([a,b])=>HIX[(q+a)+','+(r+b)]).filter(j=>j!=null)}const r=i/N|0,c=i%N;return NB(r,c).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N).map(([a,b])=>a*N+b)}
function grpMax(S,p){const n=S.teams.length,seen=new Set;let best=0;S.cells.forEach((c,i)=>{if(c.o!==p||seen.has(i))return;let sz=0;const st=[i];while(st.length){const k=st.pop();if(seen.has(k))continue;seen.add(k);sz++;cellNb(n,k).forEach(j=>{if(S.cells[j]&&S.cells[j].o===p&&!seen.has(j))st.push(j)})}if(sz>best)best=sz});return best}
function stats(S){return S.teams.map((_,t)=>({t,c:S.cells.filter(x=>x.o===t).length,g:grpMax(S,t)}))}
function decide(S,t){const n=S.teams.length,full=S.cells.every(c=>c.o!=null);let w=null,ty=null;
 if(n==2&&win(S.cells,t)){w=t;ty='conn'}else if(n==3&&win3(S.cells,t)){w=t;ty='conn'}
 else if(full){const st=stats(S);if(n==3){const mg=Math.max(...st.map(x=>x.g)),tg=st.filter(x=>x.g==mg);if(tg.length==1){w=tg[0].t;ty='group'}else{const mc=Math.max(...tg.map(x=>x.c));w=tg.find(x=>x.c==mc).t;ty='tie'}}else{const mc=Math.max(...st.map(x=>x.c));w=st.find(x=>x.c==mc).t;ty='cells'}}
 if(w==null)return false;statFin();S.win=w;S.fin={ty};S.sc=S.sc||S.teams.map(()=>0);S.sc[w]++;S.fx={k:SNOW(),ok:true,t:w,text:'',win:1};return true}
window.statFin=()=>{try{db&&db.doc('stats/fin').inc().catch(()=>{})}catch(e){}};
function forceEnd(S,by){if(S.win!=null)return true;const st=stats(S),mc=Math.max(...st.map(x=>x.c));let tg=st.filter(x=>x.c==mc),tb=false;if(tg.length>1){const mg=Math.max(...tg.map(x=>x.g));tg=tg.filter(x=>x.g==mg);tb=true}if(tg.length>1||mc==0)return false;const w=tg[0].t;S.win=w;S.fin={ty:'forced',by,tb};S.sc=S.sc||S.teams.map(()=>0);S.sc[w]++;S.fx={k:SNOW(),ok:true,t:w,text:'',win:1};S.ph=null;S.q=null;S.sel=null;S.buzzBy=null;S.buzzAt=null;S.blk=null;S.ve=[];statFin();return true}
function winInfo(S){const ty=(S.fin&&S.fin.ty)||'conn',st=stats(S).sort((a,b)=>(b.t===S.win)-(a.t===S.win)||(ty=='forced'?b.c-a.c||b.g-a.g:b.g-a.g||b.c-a.c)),W0=st[0];
 const who=S.fin&&S.fin.by=='vote'?'اتفقت الفرق كلها على إنهاء القيم':'أنهى الحكم القيم',why=ty=='forced'?(S.fin.tb?`${who}، وتعادلوا في عدد الخلايا (${W0.c})، فاز لأن عنده أكبر مجموعة متصلة (${W0.g} خلايا)`:`${who}، وفاز لأن عنده أكثر خلايا (${W0.c})`):ty=='conn'?'وصّل بين ضلعينه قبل الكل':ty=='group'?`امتلت اللوحة وما أحد وصّل، وفاز لأن عنده أكبر مجموعة خلايا متصلة (${W0.g} خلايا)`:ty=='tie'?`امتلت اللوحة وما أحد وصّل، وتعادلوا في أكبر مجموعة متصلة (${W0.g} خلايا)، فاز لأن عنده خلايا أكثر (${W0.c})`:`فاز لأن عنده أكثر عدد خلايا (${W0.c})`;return{st,why}}
function hb(S){const P=[2,1,0,2,1,0],V=k=>[400+235*Math.cos(k*Math.PI/3),270+235*Math.sin(k*Math.PI/3)];let o='';for(let k=0;k<6;k++)o+=`<polygon points="400,270 ${V(k)} ${V((k+1)%6)}" fill="${S.teams[P[k]].c}"/>`;
return o+`<polygon points="${[0,1,2,3,4,5].map(V).join(' ')}" fill="none" stroke="#1b1b1b" stroke-width="14" stroke-linejoin="round"/>`}let BASE=location.origin+location.pathname;if(/^(localhost|127\.)/.test(location.hostname))fetch('/api/ip').then(r=>r.json()).then(i=>{if(/^(localhost|127\.|\[::1\])/.test(location.hostname)&&i.ip)BASE='http://'+i.ip+(location.port?':'+location.port:'')+'/'}).catch(()=>{});
function win(cells,o){const s=[],seen=new Set;for(let i=0;i<N;i++){const r=o==0?0:i,c=o==0?i:0;if(cells[r*N+c].o===o)s.push([r,c])}
while(s.length){const[r,c]=s.pop(),k=r*N+c;if(seen.has(k))continue;seen.add(k);if(o==0&&r==N-1||o==1&&c==N-1)return true;
for(const[a,b]of NB(r,c))if(a>=0&&b>=0&&a<N&&b<N&&cells[a*N+b].o===o)s.push([a,b])}return false}
function mk(name,teams,buzz){const g=mk0(name,teams,buzz);const ci=teams.length==3?HC.findIndex(c=>c[0]==0&&c[1]==0):Math.floor(g.cells.length/2),q=qFor(g.cells[ci].l);if(q){toReady(g,ci)}return g}
function mk0(name,teams,buzz){buzz=true;const ls=allQ().map(q=>q.l).filter((x,i,a)=>x&&a.indexOf(x)==i).sort(()=>R()-.5);if(!ls.length)ls.push('ا');return{ek:SNOW(),name,teams,buzz,cells:Array.from({length:teams.length==3?HC.length:N*N},(_,i)=>({l:ls[i%ls.length],o:null})),sel:null,q:null,show:false,block:{},buzzBy:null,win:null,turn:0,v:1,rel:false}}
async function save(c,s){s.v=(s.v||0)+1;await db.doc('games/'+c).set(s)}
/* حماية: الألوان تنحط داخل style، فما نقبل إلا ألوان صحيحة عشان ما ينحقن كود من بيانات معدّلة */
const safeC=c=>typeof c=='string'&&/^(#[0-9a-fA-F]{3,8}|var\(--[\w-]+\)|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\))$/.test(c.trim())?c.trim():'#888';
const safeS=d=>{try{if(d&&Array.isArray(d.teams))d.teams.forEach(T=>{if(T&&typeof T=='object'){T.c=safeC(T.c);if(typeof T.n!='string')T.n=String(T.n==null?'':T.n)}})}catch(e){}return d};
function sub(ref,fn){unsub.push(ref.onSnapshot(s=>fn(s.exists?safeS(JSON.parse(JSON.stringify(s.data()))):null)))}
function clear(){unsub.forEach(u=>u());unsub=[]}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
const nm=s=>norm(s).toLowerCase().replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N} ]/gu,'').replace(/^ال/,'').trim();
function fxSound(ok){return;try{const a=new AudioContext;a.resume&&a.resume();const n=(f,t,d,ty)=>{const o=a.createOscillator(),g=a.createGain();o.type=ty||'sine';o.frequency.value=f;g.gain.setValueAtTime(.2,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+d);o.connect(g);g.connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+d)};if(ok)[523,659,784,1047].forEach((f,i)=>n(f,i*.12,.3));else{n(220,0,.35,'sawtooth');n(150,.3,.5,'sawtooth')}}catch(e){}}
function fxBg(ok){const d=document.createElement('div');d.className='fxbg '+(ok?'ok':'no');d.setAttribute('aria-hidden','true');document.body.appendChild(d);setTimeout(()=>d.remove(),1900)}
const fxMode=()=>((window.LH_CFG||{}).fxm)||'bg';
function fxRun(fx,tn,quiet){const w=fx.win;if(!w&&fxMode()=='bg'){fxBg(fx.ok);if(!quiet)fxSound(fx.ok);return}const d=document.createElement('div');d.className='fx '+(fx.ok?'ok':'no')+(w?'':' fxt');d.innerHTML=`<div class=e>${w?'🏆':fx.ok?'🎉':fx.to?'⏰':'❌'}</div><div class=t>${w?'فاز بالقيم!':fx.ok?'إجابة صحيحة!':fx.to?'انتهى الوقت!':'إجابة خاطئة'}</div><div class=t>${esc(tn)}${fx.text&&!w&&!fx.to?' · «'+esc(fx.text)+'»':''}</div>`+(fx.ok&&w?Array.from({length:90},()=>`<span class=cf style=left:${(R()*100).toFixed(0)}%;animation-delay:${(R()*(w?2:.8)).toFixed(2)}s>${pick(['🎉','🎊','⭐','✨','🏆'])}</span>`).join(''):'');document.body.appendChild(d);if(!quiet||w)fxSound(fx.ok);setTimeout(()=>d.remove(),w?5200:2000)}
function fxWatch(gr,role){let lk,init=0;sub(gr,s=>{const k=s&&s.fx?s.fx.k:0;if(!init){init=1;lk=k;return}if(k&&k!=lk){lk=k;fxRun(s.fx,s.teams[s.fx.t].n,role=='ref'||(role=='display'&&s.fx.ok))}})}
const TK='lh_t1';let TS={names:[],rem:[],wt:[],ph:'in',teams:[],slots:[],res:{},pts:{},extra:[],buzz:true};
try{Object.assign(TS,JSON.parse(localStorage.getItem(TK)||'{}'))}catch(e){}
/* ===== الجلسات: كل جلسة محفوظة في Firebase ===== */
const blankTS=()=>({names:[],rem:[],wt:[],ph:'in',teams:[],slots:[],res:{},pts:{},extra:[],buzz:true});
let SID='';try{SID=localStorage.getItem('lh_sid')||''}catch(e){}
let _tsT=null,_tsLocal=0,_tsLast='';
const tsLocal=()=>{try{localStorage.setItem(TK,JSON.stringify(TS))}catch(e){}};
const sid8=()=>Math.random().toString(36).slice(2,10);
function sumOf(id){let champ='',fin=0;try{const C=calc(),c=C.champ;if((c??-1)>=0&&TS.teams[c])champ=TS.teams[c].n;C.rounds.forEach(ms=>ms.forEach(m=>{if(m.live&&m.w!=null&&!m.au)fin++}));(TS.extra||[]).forEach(e=>{if(e.done)fin++})}catch(e){}return{id,name:TS.name||'جلسة',created:TS.created||SNOW(),upd:SNOW(),teams:(TS.teams||[]).map(t=>({n:t.n,c:t.c})),names:(TS.names||[]).length,done:fin,champ,cur:TS.cur||''}}
async function idxEdit(fn){const r=db.doc(IDXP()),d=await r.get(),o=d.exists&&d.data()&&Array.isArray(d.data().items)?d.data():{items:[]};fn(o.items);await r.set(o)}
async function pushSess(){if(!db||!SID)return;TS.id=SID;const sm=sumOf(SID);_tsLast=JSON.stringify(TS);await db.doc('sess/'+SID).set(TS);await idxEdit(a=>{const i=a.findIndex(x=>x.id===SID);if(i>=0)a[i]=sm;else a.push(sm)})}
async function useSess(id){const d=await db.doc('sess/'+id).get();if(!d.exists||!d.data())return false;const raw=JSON.parse(JSON.stringify(d.data()));_tsLast=JSON.stringify(raw);TS=Object.assign(blankTS(),raw);SID=id;TS.id=id;try{localStorage.setItem('lh_sid',id)}catch(e){}tsLocal();return true}
async function newSess(name,base){const id=sid8();TS=Object.assign(blankTS(),base||{},{name:name||'جلسة',created:SNOW(),id,cur:'',rec:{},log:[]});SID=id;try{localStorage.setItem('lh_sid',id)}catch(e){}tsLocal();await pushSess();return id}
async function sessInit(){if(!db)return;try{if(SID&&await useSess(SID))return;if(SID)return void await newSess('جلسة جديدة',{});const has=(TS.teams||[]).length||(TS.names||[]).length;await newSess(has?'جلستي الأولى':'جلسة جديدة',has?JSON.parse(JSON.stringify(TS)):{})}catch(e){}}
const tsave=()=>{TS.id=SID||TS.id;tsLocal();_tsLocal=SNOW();if(!db)return;if(!SID){newSess('جلسة جديدة',JSON.parse(JSON.stringify(TS))).catch(()=>{});return}clearTimeout(_tsT);_tsT=setTimeout(()=>{pushSess().catch(()=>{})},500)};
window.sessName=()=>SID?(TS.name||'جلسة'):'';
const sessChip=()=>SID?`<a href="#s" class=schip>📂 ${esc(TS.name||'جلسة')}</a>`:'';
const GIDX=()=>ME?'gidx/'+ME.id:'gidx/g_'+DEVK,GT={cell:['🔠','تحدي الخلية','#g-$-ref'],quiz:['❓','تحدي الأسئلة','#x-$-ref'],bell:['🔔','الجرس','#x-$-ref'],kw:['💬','كلام من القلب','#k-$'],kwp:['✍️','كلام من القلب (كتبت فيه)','#k-$-p']};
const _gRegd={};
function gReg(t,code,name,teams){if(!db||!code)return;const k=t+':'+code,sig=name+'|'+JSON.stringify(teams||[]);if(_gRegd[k]===sig)return;_gRegd[k]=sig;
 const r=db.doc(GIDX()),f=o=>{o=(o&&Array.isArray(o.items))?o:{items:[]};const a=o.items,i=a.findIndex(x=>x.t===t&&x.code===code),it={t,code,name:name||GT[t][1],upd:SNOW(),created:i>=0?(a[i].created||SNOW()):SNOW()};if(teams&&teams.length)it.teams=teams.slice(0,8);if(i>=0)a[i]=it;else a.push(it);a.sort((x,y)=>(y.upd||0)-(x.upd||0));o.items=a.slice(0,200);return o};
 (r.tx?r.tx(f):r.get().then(d=>r.set(f(d.exists?d.data():null)))).catch(()=>{})}
async function gGet(p){try{const d=await db.doc(p).get(),o=d.exists&&d.data();return o&&Array.isArray(o.items)?o.items:[]}catch(e){return[]}}
function sessPage(){const fmt=t=>{try{return new Date(t).toLocaleDateString('ar-SA',{day:'numeric',month:'long'})}catch(e){return''}};let items=[];let GI=[],F='all';
 const draw=()=>{const L=items.slice().sort((a,b)=>(b.upd||0)-(a.upd||0));
  const sH=`<div class=row style="margin-bottom:14px"><button class=b id=snew>＋ جلسة جديدة</button></div>`+(L.length?`<div class=ssg>${L.map(x=>{const on=x.id===SID,T=x.teams||[];return`<div class="card ssc${on?' on':''}"><div class=sst><b class=ssn>${esc(x.name||'جلسة')}</b>${on?'<span class=rsn>مفتوحة</span>':''}<button class=rx data-sr="${x.id}" title="تغيير الاسم">✏</button></div><div class=mut>${fmt(x.created)} · ${T.length} فرق · ${x.done||0} مباريات منتهية${x.champ?' · البطل: '+esc(x.champ):''}</div><div class=ssp>${T.slice(0,6).map(t=>`<span class=pill style="background:${t.c}">${esc(t.n)}</span>`).join('')}${T.length>6?`<span class=pill style="background:#667">+${T.length-6}</span>`:''}${T.length?'':`<span class=mut>${x.names?x.names+' أسماء في العجلة':'ما فيه فرق للحين'}</span>`}</div><div class=ssa><button class="b g sm" data-go="${x.id}|t">🏆 المتنافسين</button><button class="b g sm" data-go="${x.id}|w">🎡 العجلة</button>${x.cur?`<button class="b g sm" data-go="${x.id}|g-${x.cur}-ref">▶ المباراة</button>`:''}<button class="b g sm sdel" data-del="${x.id}">✕ حذف</button></div></div>`}).join('')}</div>`:'<div class=card><p class=mut style="margin:0">ما فيه جلسات للحين.</p></div>');
  const GL=GI.filter(x=>GT[x.t]&&(F=='all'||F==x.t||(F=='kw'&&x.t=='kwp'))).sort((a,b)=>(b.upd||0)-(a.upd||0)),cnt=k=>k=='all'?GI.length+items.length:k=='w'?items.length:GI.filter(x=>x.t==k||(k=='kw'&&x.t=='kwp')).length;
  const gH=GL.length?`<div class=ssg>${GL.map(x=>{const g=GT[x.t],T=x.teams||[];return`<div class="card ssc"><div class=sst><span class=gti>${g[0]}</span><b class=ssn>${esc(x.name||g[1])}</b><span class=rsn>${g[1]}</span></div><div class=mut>${fmt(x.upd||x.created)} · الرمز <span dir=ltr>${esc(x.code)}</span></div>${T.length?`<div class=ssp>${T.slice(0,6).map(t=>`<span class=pill style="background:${t.c}">${esc(t.n)}</span>`).join('')}</div>`:''}<div class=ssa><a class="b sm" href="${g[2].replace('$',x.code)}">▶ فتح</a><button class="b g sm sdel" data-gdel="${x.t}|${esc(x.code)}">✕ إزالة</button></div></div>`}).join('')}</div>`:(F!='all'?'<div class=card><p class=mut style="margin:0">ما فيه شي هنا للحين. أي لعبة تفتحها كحكم تنحفظ هنا.</p></div>':'');
  app.innerHTML=`<div class=hd><a href="#"><button class="b g">← القائمة</button></a><h1>📂 جلساتي</h1></div><div class="seg gtab">${[['all','الكل'],['cell','🔠 الخلية'],['quiz','❓ الأسئلة'],['bell','🔔 الجرس'],['kw','💬 كلام من القلب'],['w','🎡 العجلة والمتنافسين']].map(([k,t])=>`<button data-gf=${k} class="${F==k?'on':''}">${t} <small>${cnt(k)}</small></button>`).join('')}</div>`+(F=='w'?'':gH)+(F=='all'||F=='w'?(F=='all'?'<h2 class=ssh>🎡 العجلة والمتنافسين</h2>':'')+sH:'');
  document.querySelectorAll('[data-gf]').forEach(b=>b.onclick=()=>{F=b.dataset.gf;draw()});
  document.querySelectorAll('[data-gdel]').forEach(b=>b.onclick=async()=>{if(!b.dataset.c){b.dataset.c=1;b.textContent='اضغط مرة ثانية';setTimeout(()=>{if(b.isConnected){b.dataset.c='';b.textContent='✕ إزالة'}},3000);return}const[t,c]=b.dataset.gdel.split('|');b.disabled=true;const r=db.doc(GIDX()),d=await r.get(),o=(d.exists&&d.data())||{items:[]};o.items=(o.items||[]).filter(x=>!(x.t===t&&x.code===c));await r.set(o)});
  const sn=$('#snew');if(sn)sn.onclick=async()=>{const n=prompt('اسم الجلسة','جلسة '+fmt(SNOW()));if(n==null)return;await newSess(n.trim()||'جلسة',{})};
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=async()=>{const[id,to]=b.dataset.go.split('|');if(id!==SID&&!(await useSess(id)))return alert('ما قدرت أفتح الجلسة');if(to.startsWith('g-'))try{localStorage.setItem('lh_last',to.split('-')[1])}catch(e){}location.hash=to});
  document.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!b.dataset.c){b.dataset.c=1;b.textContent='اضغط مرة ثانية للحذف';setTimeout(()=>{if(b.isConnected){b.dataset.c='';b.textContent='✕ حذف'}},3000);return}const id=b.dataset.del;b.disabled=true;await db.doc('sess/'+id).set(null);await idxEdit(a=>{const i=a.findIndex(x=>x.id===id);if(i>=0)a.splice(i,1)});if(id===SID){SID='';try{localStorage.removeItem('lh_sid')}catch(e){}TS=blankTS();tsLocal();draw()}});
  document.querySelectorAll('[data-sr]').forEach(b=>b.onclick=async()=>{const id=b.dataset.sr,it=items.find(x=>x.id===id),n=prompt('اسم الجلسة',it&&it.name||'');if(!n||!n.trim())return;if(id===SID){TS.name=n.trim();tsLocal();await pushSess()}else{const d=await db.doc('sess/'+id).get();if(d.exists&&d.data()){const o=d.data();o.name=n.trim();await db.doc('sess/'+id).set(o)}await idxEdit(a=>{const i=a.findIndex(x=>x.id===id);if(i>=0)a[i].name=n.trim()})}})};
 app.innerHTML=SKEL(3);sub(db.doc(GIDX()),d=>{GI=(d&&Array.isArray(d.items))?d.items:[];draw()});sub(db.doc(IDXP()),d=>{items=(d&&d.items)||[];draw();Promise.resolve().then(()=>legacy())});
 let lg=null,lgDone=false;const legacy=()=>{if(lgDone)return;lgDone=true;try{if(localStorage.getItem('lh_sidimp'))return}catch(e){}idxGet('sessidx/main').then(a=>{a=a.filter(x=>!items.some(y=>y.id===x.id));if(!a.length||document.body.dataset.pg!='s')return;lg=a;const c=document.createElement('div');c.className='card mqo';c.innerHTML=`<b>فيه ${a.length} جلسة من قبل الحسابات</b><div class=mut>كانت مشتركة لكل الأجهزة. تبغى تضيفها لجلساتك؟</div><div class=row style="margin-top:8px"><button class="b sm" id=lgi>إضافة لجلساتي</button><button class="b g sm" id=lgx>تجاهل</button></div>`;app.insertBefore(c,app.children[1]||null);
  $('#lgi').onclick=async()=>{$('#lgi').disabled=true;await idxEdit(x=>lg.forEach(it=>{if(!x.some(y=>y.id===it.id))x.push(it)}));try{localStorage.setItem('lh_sidimp','1')}catch(e){}c.remove()};$('#lgx').onclick=()=>{try{localStorage.setItem('lh_sidimp','1')}catch(e){}c.remove()}})}}
const clrC=(r,j)=>{while(r<12){delete TS.res[r+'_'+j];if(TS.pts)delete TS.pts[r+'_'+j];r++;j>>=1}};
window.setRes=(r,j,w)=>{clrC(r,j);if(w!=null)TS.res[r+'_'+j]=w;tsave()};
window.setMP=(r,j,o,wt)=>{const k=r+'_'+j;TS.pts=TS.pts||{};delete TS.res[k];TS.pts[k]=Object.assign({},o);TS.ft=TS.ft||{};TS.ft[k]=SNOW();const m=calc().rounds[r][j],v=m.ts.filter(x=>(x??-1)>=0).map(x=>TS.pts[k][x]||0),mx=Math.max(...v);if(wt!=null&&v.filter(x=>x==mx).length>1)TS.res[k]=wt;tsave()};
window.rmMP=(r,j)=>{const k=r+'_'+j;if(TS.pts)delete TS.pts[k];delete TS.res[k];if(TS.ft)delete TS.ft[k];tsave()};
window.setXP=(id,p)=>{const e=(TS.extra||[]).find(z=>z.id===id);if(e&&e.t){e.p=e.t.map((_,i)=>p[i]||0);e.done=true;e.ft=SNOW();tsave()}};
const fbErr=(e,w)=>{const c=String((e&&(e.code||e.message))||e);return /permission/i.test(c)?`❌ ما قدرت ${w}: قواعد Firebase مانعة (${c})`:`❌ ما قدرت ${w}، تأكد من النت (${c})`};
function homeLb(){if($('.hlb'))return;const w=document.createElement('div');w.className='hlb';w.innerHTML=`<div class="card hlbc"><div class=hlbh><b>🏆 ترتيب الناس</b><span class=mut>تحدي الأسئلة لوحدك</span></div><div class=hlbl id=hlbl>${'<div class="hlbr hcsk"><i></i></div>'.repeat(3)}</div><div class=hlbb><a href="#xs" class="b">🙋 العب وادخل الترتيب</a><a href="#xs" class="b g">الترتيب كامل</a></div></div>`;app.appendChild(w);
 const put=E=>{const l=$('#hlbl');if(!l)return;const L=Object.entries(E||{}).map(([id,v])=>Object.assign({id},v)).filter(v=>v&&typeof v.c=='number'&&typeof v.t=='number').sort((a,b)=>b.c-a.c||a.t-b.t).slice(0,3);l.innerHTML=L.length?L.map((v,i)=>`<div class=hlbr><b class=hlbk>${['🥇','🥈','🥉'][i]}</b><span class=hlbn>${esc(v.n||'لاعب')}</span><span class=hlbs>${v.c}/10</span></div>`).join(''):'<p class=mut style="margin:6px 0">ما أحد لعب للحين، كن الأول!</p>'};
 const go=()=>{if(!db)return;try{const u=db.col('lb/solo').on(o=>{put(o);setTimeout(()=>{try{u&&u()}catch(e){}},0)})}catch(e){}};if(db)go();else{const t=setInterval(()=>{if(db||!$('.hlb')){clearInterval(t);go()}},800)}}
function homeCm(){homeLb();const w=document.createElement('div');w.className='hcm';
 w.innerHTML=`<div class=hcmh><h2>آراء الناس</h2></div><div class=hcmm><div class=hcmt id=hcmt>${'<div class="card hcmc hcsk" aria-hidden=true><i></i><i></i><i></i></div>'.repeat(3)}</div></div>
 <div class=hcmg><div class="card hcmf"><button type=button class=hcmo aria-expanded=false><b>✍️ اكتب رأيك</b><span class=mut>يطلع هنا لكل الناس</span></button><div class=hcmb hidden><input id=hcmn maxlength=30 placeholder="اسمك (اختياري)" value="${ME?esc(ME.n):''}"><textarea id=hcmx rows=5 maxlength=300 placeholder="وش رأيك في اللعبة؟"></textarea><button class=b id=hcms>نشر</button><div class=mut id=hcmm></div></div></div>
 <div class="card hcmf"><button type=button class=hcmo aria-expanded=false><b>📮 ملاحظات واقتراحات</b><span class=mut>توصل لصاحب اللعبة بس، ما تنشر</span></button><div class=hcmb hidden><textarea id=hfbx rows=6 maxlength=1000 placeholder="فكرة، مشكلة، اقتراح…"></textarea>${ME?`<div class=mut style="font-size:13px">بيوصلك الرد في الإشعارات 🔔</div>`:`<div class=hfbo><input id=hfbn maxlength=30 placeholder="اسمك (اختياري)"><input id=hfbp maxlength=10 inputmode=numeric placeholder="جوالك 05… (اختياري)"></div><div class=mut style="font-size:13px">إذا كتبت جوالك، يوصلك الرد لما تسجّل دخول بنفس الرقم</div>`}<button class="b g" id=hfbs>إرسال</button><div class=mut id=hfbm></div></div></div></div><div class="card hshr"><div><b>🤝 شاركها مع أصدقائك</b><div class=mut>العبوها سوا في الجمعة الجاية</div></div><div class=hshb><button class=b id=hshs>🔗 مشاركة</button><a class="b g" id=hshw target=_blank rel=noopener>واتساب</a></div></div>`;
 app.appendChild(w);{const u=location.origin+location.pathname.replace(/[^/]*$/,''),tx='تعالوا نلعب لعبة الحروف 🔠 '+u;const wa=w.querySelector('#hshw');wa.href='https://wa.me/?text='+encodeURIComponent(tx);w.querySelector('#hshs').onclick=async e=>{const b=e.currentTarget;try{if(navigator.share){await navigator.share({title:'لعبة الحروف',text:'تعالوا نلعب لعبة الحروف 🔠',url:u});return}}catch(x){if(x&&x.name=='AbortError')return}try{await navigator.clipboard.writeText(u);b.textContent='✅ انتسخ الرابط';setTimeout(()=>b.textContent='🔗 مشاركة',2000)}catch(x){prompt('انسخ الرابط',u)}}}const O=w.querySelectorAll('.hcmo');O.forEach(o=>{o._b=o.nextElementSibling});
 const PA=()=>((window.LH_CFG||{}).pa)||'flip',EZ='cubic-bezier(.2,.8,.2,1)';
 const setO=(o,v)=>{const b=o._b;if(!b)return;const cd=o.closest('.hcmf');
  if(v&&PA()=='inline'||!v&&o._ov=='in'){if(v){if(o._ov)return;o._ov='in';o.setAttribute('aria-expanded','true');b.hidden=false;cd.classList.add('hcin');try{const h=b.scrollHeight;b.animate([{height:'0px',opacity:0},{height:h+'px',opacity:1}],{duration:360,easing:EZ})}catch(e){}const t=b.querySelector('textarea');setTimeout(()=>t&&t.focus(),250)}else{o._ov=null;o.setAttribute('aria-expanded','false');const fin=()=>{b.hidden=true;cd.classList.remove('hcin')};try{b.animate([{height:b.scrollHeight+'px',opacity:1},{height:'0px',opacity:0}],{duration:240,easing:'ease-in'}).onfinish=fin}catch(e){fin()}}return}
  if(v){if(o._ov)return;const M=PA();const r=o.closest('.hcmf').getBoundingClientRect(),ov=document.createElement('div');ov.className='hpop';ov.innerHTML=`<div class="card hpopc"><div class=hpoph><b>${o.querySelector('b').innerHTML}</b><button type=button class="b g sm hpopx" aria-label="إغلاق">✕</button></div></div>`;const c=ov.firstElementChild;c.appendChild(b);b.hidden=false;document.body.appendChild(ov);o._ov=ov;o.setAttribute('aria-expanded','true');
   const q=c.getBoundingClientRect(),dx=(r.left+r.width/2)-(q.left+q.width/2),dy=(r.top+r.height/2)-(q.top+q.height/2),sx=Math.max(.2,r.width/q.width),sy=Math.max(.15,r.height/q.height);
   o._m=M;try{ov.animate([{opacity:0},{opacity:1}],{duration:300});if(M=='flip'){ov.style.perspective='1100px';cd.animate([{transform:'perspective(900px) rotateY(0)'},{transform:'perspective(900px) rotateY(90deg)'}],{duration:200,easing:'ease-in',fill:'forwards'});c.animate([{transform:'rotateY(-90deg)',opacity:0},{transform:'rotateY(-90deg)',opacity:0,offset:.4},{transform:'none',opacity:1}],{duration:520,easing:EZ})}else{cd.style.visibility='hidden';c.animate([{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`,opacity:.6,borderRadius:'18px'},{transform:'none',opacity:1}],{duration:420,easing:EZ})}}catch(e){}
   ov.onclick=e=>{if(e.target===ov||e.target.closest('.hpopx'))setO(o,false)};const t=b.querySelector('textarea');setTimeout(()=>t&&t.focus(),300)}
  else{const ov=o._ov;if(!ov)return;o._ov=null;o.setAttribute('aria-expanded','false');const c=ov.firstElementChild,r=o.closest('.hcmf').getBoundingClientRect(),q=c.getBoundingClientRect(),dx=(r.left+r.width/2)-(q.left+q.width/2),dy=(r.top+r.height/2)-(q.top+q.height/2);
   const cd=o.closest('.hcmf'),done=()=>{b.hidden=true;o.after(b);ov.remove();cd.style.visibility='';cd.getAnimations().forEach(a=>a.cancel())};try{ov.animate([{opacity:1},{opacity:0}],{duration:300});if(o._m=='flip'){c.animate([{transform:'none',opacity:1},{transform:'rotateY(-90deg)',opacity:0}],{duration:200,easing:'ease-in',fill:'forwards'}).onfinish=()=>{cd.animate([{transform:'perspective(900px) rotateY(90deg)'},{transform:'perspective(900px) rotateY(0)'}],{duration:260,easing:EZ,fill:'forwards'}).onfinish=done}}else{const sx=Math.max(.2,r.width/q.width),sy=Math.max(.15,r.height/q.height);c.animate([{transform:'none',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`,opacity:.6}],{duration:300,easing:'ease-in',fill:'forwards'}).onfinish=done}}catch(e){done()}}};
 O.forEach(o=>o.onclick=()=>{O.forEach(x=>{if(x!==o)setO(x,false)});setO(o,!o._ov)});
 if(!window._hpopEsc){window._hpopEsc=1;addEventListener('keydown',e=>{if(e.key=='Escape'){const x=document.querySelector('.hpop .hpopx');x&&x.click()}})}

 const can=k=>{try{return Date.now()-(+localStorage.getItem(k)||0)>=20000}catch(e){return true}},sent=k=>{try{localStorage.setItem(k,Date.now())}catch(e){}};
 const draw=(o,er)=>{const t=$('#hcmt');if(!t)return;if(er){t.innerHTML=`<div class=mut style="padding:18px">${fbErr(er,'أقرأ التعليقات')}</div>`;return}const L=Object.values(o||{}).filter(x=>x&&x.t).sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0,30);if(!L.length){t.classList.remove('run');t.parentNode.classList.remove('run');t.innerHTML='<div class=mut style="padding:18px">كن أول واحد يكتب 👇</div>';return}
  const card=(x,i)=>`<div class="card hcmc" style="${typeof kwPal=='function'?'':''}"><div class=hcmq>«${esc(x.t)}»</div><div class=mut>— ${esc(x.n||'زائر')}</div></div>`,H=L.map(card).join('');
  t.classList.remove('run');t.parentNode.classList.remove('run');t.innerHTML=H;if(t.scrollWidth>t.parentNode.clientWidth){t.innerHTML=H+H;t.style.animationDuration=Math.max(20,L.length*6)+'s';t.classList.add('run');t.parentNode.classList.add('run')}};
 w._live=()=>{if(!db||w.dataset.live)return;w.dataset.live=1;unsub.push(db.col('cm').on(draw))};
 $('#hcms').onclick=async()=>{const x=$('#hcmx').value.trim(),n=$('#hcmn').value.trim().slice(0,30),m=$('#hcmm');if(!x)return $('#hcmx').focus();if(!can('lh_cmT')){m.textContent='استنى شوي قبل تكتب مرة ثانية';return}if(!db){m.textContent='لحظة، جاري الاتصال…';return}
  $('#hcms').disabled=true;try{await db.doc('cm/'+qid('c')).set({n,t:x.slice(0,300),ts:SNOW(),u:ME?ME.id:DEVK});sent('lh_cmT');$('#hcmx').value='';m.textContent='';setO(O[0],false);toast('✅ انتشر، شكراً لك')}catch(e){m.textContent=fbErr(e,'أنشر')}$('#hcms').disabled=false};
 $('#hfbs').onclick=async()=>{const x=$('#hfbx').value.trim(),m=$('#hfbm');if(!x)return $('#hfbx').focus();if(!can('lh_fbT')){m.textContent='استنى شوي قبل ترسل مرة ثانية';return}if(!db){m.textContent='لحظة، جاري الاتصال…';return}
  $('#hfbs').disabled=true;try{let n=ME?ME.n:(($('#hfbn')||{}).value||'').trim().slice(0,30),p4=ME&&ME.p4||'',rid=ME?ME.id:'';const pr=($('#hfbp')||{}).value||'';if(!ME&&pr.trim()){const np=normPhone(pr);if(!/^05\d{8}$/.test(pr.trim())||!np){m.textContent='اكتب الجوال بالشكل 05xxxxxxxx أو اتركه فاضي';$('#hfbs').disabled=false;return}rid=await phId(np);p4=pr.trim().slice(-4)}
  await db.doc('fb/'+qid('f')).set({n,p4,rid,t:x.slice(0,1000),ts:SNOW(),u:ME?ME.id:DEVK});sent('lh_fbT');$('#hfbx').value='';m.textContent='';setO(O[1],false);toast('✅ وصلت، شكراً على ملاحظتك');['hfbn','hfbp'].forEach(k=>{const e=$('#'+k);if(e)e.value=''})}catch(e){m.textContent=fbErr(e,'أرسل')}$('#hfbs').disabled=false}}
/* آخر لعبة مفتوحة كحكم: زر العودة في الرئيسية يعرض اسمها بدل رمزها */
function retGet(){try{const r=JSON.parse(localStorage.getItem('lh_ret')||'null');return r&&/^[gx]-[A-Za-z0-9]+-ref$/.test(r.h)?r:null}catch(e){return null}}
function retSet(h,n){const v=JSON.stringify({h,n:String(n||'').slice(0,60)});try{if(localStorage.getItem('lh_ret')!==v)localStorage.setItem('lh_ret',v)}catch(e){}}
function retDel(h){const r=retGet();if(r&&r.h===h)try{localStorage.removeItem('lh_ret')}catch(e){}}
const retBtn=()=>{const r=retGet();return r?`<a href="#${r.h}" class="b g rsm" id=hret>↩ <span class=rlb>العودة للعبة الجارية${r.n?`:</span><span class=rnm>${esc(r.n)}`:''}</span></a>`:''};
/* الأجهزة اللي فتحت لعبة قبل هذا التحديث: نجيب الاسم مرة وحدة */
async function retOld(){if(retGet())return;let x='',g='';try{if(localStorage.getItem('lh_retq'))return;localStorage.setItem('lh_retq','1');x=localStorage.getItem('lh_xlast')||'';g=localStorage.getItem('lh_last')||''}catch(e){return}
 for(const[p,h,c,d]of[['xg/','x-',x,'تحدي الأسئلة'],['games/','g-',g,'تحدي الخلية']]){if(!c)continue;try{const o=await db.doc(p+c).get(),S=o.exists&&o.data();if(!S||S.ph=='end')continue;if(!retGet())retSet(h+c+'-ref',S.name||d);break}catch(e){}}
 const w=$('.hrow');if(w&&!$('#hret'))w.insertAdjacentHTML('afterbegin',retBtn())}
let MORE=0;function menu(){let KP='';try{KP=localStorage.getItem('lh_kwp')||''}catch(e){}const T=(h,e,c,ti,d)=>`<a href="#${h}" class="card mt3" style="--c:${c}"><div class=mtile>${e}</div><h2>${ti}</h2><div class=mut>${d}</div></a>`;
app.innerHTML=`<div class=hero3><h1>لعبة الحروف</h1><div class=tlw aria-hidden=true><span><i style="--r:-3deg">ل<b>١</b></i><i style="--r:2deg">ع<b>٢</b></i><i style="--r:-1deg">ب<b>٣</b></i><i style="--r:3deg">ة<b>١</b></i></span><span><i style="--r:2deg">ا<b>١</b></i><i style="--r:-2deg">ل<b>١</b></i><i style="--r:1deg">ح<b>٤</b></i><i style="--r:-3deg">ر<b>١</b></i><i style="--r:2deg">و<b>٢</b></i><i style="--r:-1deg">ف<b>٤</b></i></span></div><div class=vstx id=vstx></div></div><div class="hg3${MORE?' mo':' c3'}" id=hg3>`+(MORE?'':T('h','🔠','var(--g1)','تحدي الخلية','لوحة الحروف والفرق')+T('x','💡','#7B5CE0','تحدي الأسئلة','أسئلة والأسرع يكسب'))+(MORE?T('wk','🎡','#E0A400','العجلة العشوائية','السحب العادي أو كلام من القلب')+T('t','🏆','#4f8cff','المتنافسين','جدول المباريات والتأهل')+T('j','🔔','#E0567A','الجرس','اضغط أول وجاوب'):`<a href="javascript:void 0" id=hmore class="card mt3" style="--c:#7d8590"><div class=mtile>⋯</div><h2>أخرى</h2><div class=mut>العجلة، المتنافسين، الجرس</div></a>`)+`</div>`+``+`<div class=hrow>${MORE?'<button class="b g rsm" id=hless>↩ رجوع للتحديات</button>':''}${retBtn()}${KP?`<a href="#k-${esc(KP)}-p" class="b g rsm">↩ رجوع لكلام من القلب</a>`:''}</div>`;
 const fitA=()=>{const g=$('#hg3');if(!g)return;const w=g.offsetWidth;if(window.ResizeObserver&&!g._ro){g._ro=new ResizeObserver(()=>{const f=window._fitAf;f&&f()});g._ro.observe(g)}if(innerWidth>700&&w>200)document.documentElement.style.setProperty('--hw',w+'px');else document.documentElement.style.removeProperty('--hw')};fitA();if(!window._fitA){window._fitA=1;addEventListener('resize',()=>{const f=window._fitAf;f&&f()})}window._fitAf=fitA;
 const hm=$('#hmore'),hl=$('#hless');if(hm)hm.onclick=e=>{e.preventDefault();moreSw(1)};if(hl)hl.onclick=()=>moreSw(0);homeCm();fitA();
 homeLive()}
/* يربط بيانات الرئيسية بدون ما يعيد رسم الصفحة */
function homeLive(){if(!db)return;if($('.hrow'))retOld();const w=$('.hcm'),e=$('#vstx');if(w&&w._live)w._live();if(!e||e.dataset.live)return;e.dataset.live=1;const V={},f=n=>(+n||0).toLocaleString('en-US'),put=()=>{if(V.v!=null||V.f!=null)e.innerHTML=`<span>👁 <b>${f(V.v)}</b> زيارة</span><span>🏁 <b>${f(V.f)}</b> مباراة انتهت</span>`};sub(db.doc('stats/visits'),d=>{V.v=d;put()});sub(db.doc('stats/fin'),d=>{V.f=d;put()})}

function autoSlots(){TS.lu={};const n=TS.teams.length;let P=2;while(P<n)P*=2;const a=TS.teams.map((_,i)=>i).sort(()=>R()-.5),s=Array(P).fill(-1);for(let k=0;k<n;k++)s[k]=a[k];TS.slots=s;TS.res={};TS.pts={};TS.x3={};TS.rv2=true}
function calc(){const rounds=[],X=TS.x3||{},R0=x=>(x??-1)>=0;TS.pts=TS.pts||{};TS.res=TS.res||{};let part=(TS.slots||[]).slice(),r=0;while(part.length>1){const ms=[],nx=[];for(let j=0;j<part.length/2;j++){const kk=r+'_'+j,a=part[2*j],b=part[2*j+1],cs=[].concat(X[kk]??[]).filter(v=>v!=null&&TS.teams[v]),c=cs.length?cs:undefined,ts=[a,b,...cs],wait=ts.some(x=>x==null),real=ts.map((x,i)=>R0(x)?i:-1).filter(i=>i>=0),live=!wait&&real.length>=2;
 if(Array.isArray(TS.pts[kk])){const o={};TS.pts[kk].forEach((v,i)=>{if(R0(ts[i]))o[ts[i]]=v||0});TS.pts[kk]=o}
 if(!TS.rv2&&TS.res[kk]!=null&&ts[TS.res[kk]]!=null)TS.res[kk]=ts[TS.res[kk]];
 const pp=TS.pts[kk],pl=!!pp&&live&&real.every(i=>pp[ts[i]]!=null);let w=null,au=false;
 if(pl){const mx=Math.max(...real.map(i=>pp[ts[i]]||0)),top=real.filter(i=>(pp[ts[i]]||0)==mx);if(top.length==1)w=top[0];else{const rw=ts.indexOf(TS.res[kk]);if(rw>=0&&top.includes(rw))w=rw}}
 if(w==null&&!wait&&real.length<2){w=real.length?real[0]:0;au=true}
 const wt=w==null?null:ts[w];ms.push({a,b,c,ts,w,wt,au,live,pl,pp});nx.push(wt)}rounds.push(ms);part=nx;r++}TS.rv2=true;return{rounds,champ:part[0]}}
async function startM(r,j){if(!db)return alert('يتطلب تسجيل الدخول');GQ=gqFrom(TS.qm,TS.ql);await loadExtQuestions();const m=calc().rounds[r][j],pos=m.ts.map((x,i)=>(x??-1)>=0?i:-1).filter(i=>i>=0),used=[],T=pos.map(i=>{const t=TS.teams[m.ts[i]],ms=luGet(r+'_'+j,m.ts[i]);return{n:ms.join(' + ')||t.n,c:t.c,members:ms.slice()}});T.forEach(x=>{if(used.includes(x.c))x.c=COLORS.find(c=>!used.includes(c))||x.c;used.push(x.c)});
 const bd=await db.doc('bank/main').get();setBK(bd.exists?JSON.parse(JSON.stringify(bd.data())):null);const c=Math.random().toString(36).slice(2,7).toUpperCase(),RN=calc().rounds.length,rn=r==RN-1?'النهائي':r==RN-2?'نصف النهائي':r==RN-3?'ربع النهائي':'الدور '+(r+1),g=mk(r==RN-1?(RN==1&&TS.name?TS.name:rn):rn+' · المباراة '+(j+1),T,TS.buzz);g.tm={r,j,pos,tid:pos.map(i=>m.ts[i])};g.sid=SID;if(TS.tms)g.tms=TS.tms;await putGQ(c,GQ);await save(c,g);invLink(c,g.teams);TS.cur=c;tsave();location.hash='g-'+c+'-ref'}
async function startX(i){if(!db)return alert('يتطلب تسجيل الدخول');const e=TS.extra[i];if(!e||e.t.some(x=>x==null)||new Set(e.t).size!=e.t.length)return alert('اختر فرقاً مختلفة');GQ=gqFrom(TS.qm,TS.ql);await loadExtQuestions();const T=e.t.map(k=>({n:TS.teams[k].n,c:TS.teams[k].c,members:TS.teams[k].members||[]})),used=[];T.forEach(x=>{if(used.includes(x.c))x.c=COLORS.find(c=>!used.includes(c))||x.c;used.push(x.c)});
 const bd=await db.doc('bank/main').get();setBK(bd.exists?JSON.parse(JSON.stringify(bd.data())):null);const c=Math.random().toString(36).slice(2,7).toUpperCase(),g=mk('مباراة إضافية '+(i+1),T,TS.buzz);g.tm={x:e.id};g.sid=SID;if(TS.tms)g.tms=TS.tms;await putGQ(c,GQ);await save(c,g);invLink(c,g.teams);TS.cur=c;tsave();location.hash='g-'+c+'-ref'}
function pickTeams(title,cb){const o=document.createElement('div');o.className='pkw';let sel=[];
 const draw=()=>{o.innerHTML=`<div class="pk card"><h2>${title}</h2><div class=mut>اختر فريق أو أكثر (لين ثلاثة)</div><div class=pkg>${TS.teams.map((t,k)=>`<button class="pkt${sel.includes(k)?' on':''}" data-k="${k}" style="--c:${t.c}">${esc(t.n)}</button>`).join('')}</div><div class=row style="justify-content:flex-end"><button class="b g" id=pc>إلغاء</button><button class=b id=po ${sel.length>=1?'':'disabled'}>إضافة المباراة (${sel.length})</button></div></div>`;
  o.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(sel.includes(k))sel=sel.filter(x=>x!=k);else if(sel.length<3)sel.push(k);draw()});
  o.querySelector('#pc').onclick=()=>o.remove();o.querySelector('#po').onclick=()=>{o.remove();cb(sel.slice())}};
 o.onclick=e=>{if(e.target===o)o.remove()};draw();document.body.appendChild(o)}
function pickOne(title,excl,cb){const o=document.createElement('div');o.className='pkw';const inB=k=>(TS.slots||[]).includes(k)||Object.values(TS.x3||{}).flat().includes(k);
 o.innerHTML=`<div class="pk card"><h2>${title}</h2><div class=mut>اضغط على الفريق · الفرق الباهتة حالياً برا الجدول، والباقي ينقل من مكانه</div><div class=pkg>${TS.teams.map((t,k)=>excl.includes(k)?'':`<button class="pkt on${inB(k)?'':' bn'}" data-k="${k}" style="--c:${t.c}">${esc(t.n)}${inB(k)?'':' · برا'}</button>`).join('')}</div><div class=row style="justify-content:flex-end"><button class="b g" id=pc>إلغاء</button></div></div>`;
 o.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{o.remove();cb(+b.dataset.k)});o.querySelector('#pc').onclick=()=>o.remove();o.onclick=e=>{if(e.target===o)o.remove()};document.body.appendChild(o)}
const tMem=t=>{if(!t)return[];if(!Array.isArray(t.members)||!t.members.length)t.members=String(t.n||'').split(/\s*\+\s*/).map(x=>x.trim()).filter(Boolean);return t.members};
const tSet=(t,a)=>{t.members=a;t.n=a.join(' + ')};
const luGet=(key,t)=>{const o=TS.lu&&TS.lu[key];return o&&Array.isArray(o[t])?o[t]:tMem(TS.teams[t])};
const chipsN=(name,cls)=>String(name||'').split(/\s*\+\s*/).filter(Boolean).map(m=>`<span class="${cls||'mnm'}">${esc(m)}</span>`).join('');

function tid(n){let h=0;for(const ch of String(n||''))h=(h*31+ch.codePointAt(0))|0;return 't'+(h>>>0).toString(36)}
function myRoom(){let r='';try{r=localStorage.getItem('lh_room')||''}catch(e){}if(!r){r=Math.random().toString(36).slice(2,7).toUpperCase();try{localStorage.setItem('lh_room',r)}catch(e){}}return r}
let FOL=null;try{FOL=JSON.parse(sessionStorage.getItem('lh_fol')||'null')}catch(e){}
const folTarget=R=>!R||!R.code?'#r-'+FOL.r+'-'+FOL.id:FOL.id=='display'?'#g-'+R.code+'-display':(R.map&&R.map[FOL.id]!=null?'#g-'+R.code+'-p-'+R.map[FOL.id]:'#r-'+FOL.r+'-'+FOL.id);
setInterval(async()=>{if(!FOL||!db)return;const h=location.hash.slice(1);if(!/^(r|g)-/.test(h)||/-ref(-\d+)?$/.test(h))return;try{const d=await db.doc('room/'+FOL.r).get(),t=folTarget(d.exists?d.data():null);if(location.hash!==t)location.replace(t)}catch(e){}},1500);
function roomPage(room,id){FOL={r:room,id};try{sessionStorage.setItem('lh_fol',JSON.stringify(FOL))}catch(e){}
 app.innerHTML='<div class=card style="text-align:center">جارٍ الاتصال…</div>';
 sub(db.doc('room/'+room),R=>{const t=folTarget(R);if(t!==location.hash){location.replace(t);return}
  const nm=R&&R.names&&R.names[id];app.innerHTML=`<div style="text-align:center">${nm?`<div class=pill style="background:${(R.colors&&R.colors[id])||'var(--g1)'};display:inline-block;margin-top:6px">${esc(nm)}</div><br><br>`:''}<div class=card><div class=big>⏳</div><div class=q>${id=='display'?'شاشة العرض بانتظار المباراة الجاية…':'ما عندكم مباراة الحين'}</div><div class=mut>${id=='display'?'':'خلّوا الصفحة مفتوحة، أول ما تبدأ مباراتكم تنفتح لكم لحالها'}</div></div></div>`})}
window._rc=0;window.goH=h=>{const c=window._rc;location.replace(h);setTimeout(()=>{if(window._rc===c&&location.hash===h)route()},400)};let _entT;function moreSw(v){const g=$('#hg3'),M=((window.LH_CFG||{}).mv)||'cascade',EZ='cubic-bezier(.2,.8,.2,1)';if(!g||!g.animate||matchMedia('(prefers-reduced-motion: reduce)').matches){MORE=v;menu();return}if(window._msw)return;window._msw=1;const old=[...g.children];
 old.forEach((c,i)=>c.animate(M=='flip'?[{transform:'perspective(900px) rotateY(0)'},{transform:'perspective(900px) rotateY(90deg)'}]:[{opacity:1},{opacity:0,transform:'translateY(12px) scale(.96)'}],{duration:M=='flip'?200:150,delay:i*45,easing:'ease-in',fill:'forwards'}));
 setTimeout(()=>{MORE=v;menu();window._msw=0;const n=$('#hg3');if(!n)return;[...n.children].forEach((c,i)=>c.animate(M=='flip'?[{transform:'perspective(900px) rotateY(-90deg)'},{transform:'none'}]:[{opacity:0,transform:'translateY(-16px) scale(.96)'},{opacity:1,transform:'none'}],{duration:M=='flip'?300:340,delay:i*60,easing:EZ,fill:'backwards'}))},(M=='flip'?200:150)+old.length*45)}
function route(){hotOff();if(location.hash&&!/^#[A-Za-z0-9_-]*$/.test(location.hash)){history.replaceState(null,'',location.pathname+location.search);}document.querySelectorAll('body>.tmrTop').forEach(x=>x.remove());window._rc++;document.body.dataset.role='';document.body.classList.add('entering');clearTimeout(_entT);_entT=setTimeout(()=>document.body.classList.remove('entering'),1000);clear();GQ=null;window._qr=null;document.body.dataset.pg=location.hash.slice(1).split('-')[0];window.qrSync&&qrSync();const h=location.hash.slice(1).split('-');
 {const PG={g:'cell.html',h:'cell.html',r:'cell.html',x:'quiz.html',j:'quiz.html',xs:'quiz.html',w:'wheel.html',k:'wheel.html',wk:'wheel.html',t:'teams.html',q:'questions.html',m:'questions.html',adm:'admin.html'};let want=PG[h[0]]||'index.html';if((h[0]=='g'||h[0]=='x'||h[0]=='j')&&h[1]&&h[2]=='display')want='display.html';const here=decodeURIComponent(location.pathname.split('/').pop())||'index.html';if(want!==here){const go=()=>location.replace(want+location.search+location.hash);if(_tsT&&db&&SID){clearTimeout(_tsT);_tsT=null;Promise.race([pushSess().catch(()=>{}),new Promise(r=>setTimeout(r,2000))]).then(go)}else go();return}}
 if(!db&&['g','h','r','s','x','xs','j','adm','login','k'].includes(h[0])&&window.DBST=='wait')return app.innerHTML=`<div class="wd hd" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div>`+SKEL(3);
 if(!db&&['g','h','r','s','x','xs','j','adm','login','k'].includes(h[0]))return app.innerHTML='<div style="min-height:72vh;display:flex;align-items:center;justify-content:center"><div class=card style="max-width:420px;width:100%;text-align:center;padding:30px 22px"><div style="font-size:56px;line-height:1">📡</div><h2 style="justify-content:center;margin:14px 0 6px">تعذّر الاتصال</h2><p class=mut style="font-size:16px;line-height:1.8;margin:0 0 20px">صار خلل في الاتصال. تأكد إن النت شغال وحدّث الصفحة.</p><div class=pcol><button class=b onclick="location.reload()">🔄 تحديث الصفحة</button><a href="#" class="b g">القائمة</a></div></div></div>';
 if(h[0]=='xs')return soloPage();if(h[0]=='x'||h[0]=='j')return h[1]?xgame(h[1],h[2]||'p'):xsetup(h[0]=='j'?'bell':'quiz');if(h[0]=='s')return sessPage();if(db&&SID&&(h[0]=='w'||h[0]=='t'))sub(db.doc('sess/'+SID),d=>{if(!d||SNOW()-_tsLocal<2500)return;const j=JSON.stringify(d);if(j===_tsLast)return;_tsLast=j;TS=Object.assign(blankTS(),d);tsLocal();route()});if(h[0]=='r')return roomPage(h[1],h.slice(2).join('-'));if(h[0]=='g')return game(h[1],h[2],h[3]);if(h[0]=='q'||h[0]=='m')return myqPage();if(h[0]=='adm')return admPage();if(h[0]=='login')return loginPage();if(h[0]=='h')return home();if(h[0]=='w')return wheel();if(h[0]=='k')return kalam(h[1],h[2]);if(h[0]=='wk')return wheelPick();if(h[0]=='t')return bracket();menu()}
addEventListener('hashchange',route);
/* ===== الحساب: رقم الجوال + الاسم (اختياري، بدون رمز) ===== */
const ADM_ID='uf2ba654b3d349c3581f9b1a9',ROOT_UID='zkryTfp4J0TyJ1FJkNI3dkx64aD3';
const admCached=()=>{try{const u=localStorage.getItem('lh_admu');return!!u&&(!window._auid||u===window._auid)}catch(e){return false}};
const isAdmin=()=>window._admOK===true||(window._admOK!==false&&admCached());
async function admHash(pw){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(String(pw)),'PBKDF2',false,['deriveBits']);const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode('lh-admin-v1'),iterations:150000,hash:'SHA-256'},k,256);return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function admLogin(pw){const u=window._auid;if(!u||!ME||!ME.g)return'google';if(u!==ROOT_UID)return'bad';const h=await admHash(pw);try{await db.doc('adm/'+u).set({k:h,n:ME.n||'',ts:SNOW()});await admCheck();return isAdmin()?'ok':'bad'}catch(e){return'bad'}}
async function admSetPw(pw){const h=await admHash(pw);await db.doc('admkey/main').set({k:h});const u=window._auid;if(u)await db.doc('adm/'+u).set({k:h,n:(ME&&ME.n)||'',ts:SNOW()}).catch(()=>{})}
async function admCheck(){const u=window._auid;if(!u||!db)return;let ok=false;if(u===ROOT_UID)try{const d=await db.doc('adm/'+u).get();ok=d.exists&&d.data()!=null}catch(e){ok=false}
 const was=isAdmin();window._admOK=ok;try{if(ok)localStorage.setItem('lh_admu',u);else localStorage.removeItem('lh_admu')}catch(e){}if(was!==ok){window.placeTB&&placeTB();route()}}
let ME=null;try{ME=JSON.parse(localStorage.getItem('lh_me')||'null')}catch(e){}
const DEVK=(()=>{let d='';try{d=localStorage.getItem('lh_devk')||''}catch(e){}if(!d){d=Math.random().toString(36).slice(2,12);try{localStorage.setItem('lh_devk',d)}catch(e){}}return d})();
const IDXP=()=>ME?'sidx/'+ME.id:'sidx/g_'+DEVK;
function normPhone(s){s=String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[^\d+]/g,'').replace(/^\+/,'').replace(/^00/,'');
 if(/^05\d{8}$/.test(s))s='966'+s.slice(1);else if(/^5\d{8}$/.test(s))s='966'+s;return /^\d{8,15}$/.test(s)?s:''}
async function phId(p){const t='lh-phone:'+p;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return 'u'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24)}catch(e){let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))|0;return 'u'+(h>>>0).toString(36)}}
const meSave=()=>{try{if(ME)localStorage.setItem('lh_me',JSON.stringify(ME));else localStorage.removeItem('lh_me')}catch(e){}};
async function idxGet(p){try{const d=await db.doc(p).get(),o=d.exists&&d.data();return o&&Array.isArray(o.items)?o.items:[]}catch(e){return[]}}

/* ===== الدخول بحساب قوقل + نقل الحسابات القديمة ===== */
const gAuth=()=>window.firebase&&firebase.auth?firebase.auth():null;
async function gSignIn(){const a=gAuth();if(!a)throw{code:'noauth'};const pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});let r;const cu=a.currentUser;if(cu&&cu.isAnonymous&&cu.linkWithPopup){try{r=await cu.linkWithPopup(pr)}catch(e){if((e.code=='auth/credential-already-in-use'||e.code=='auth/email-already-in-use'))r=e.credential?await a.signInWithCredential(e.credential):await a.signInWithPopup(pr);else throw e}}else r=await a.signInWithPopup(pr);window._auid=r.user.uid;return r.user}
const isG=()=>!!(ME&&ME.g);
async function emId(em){const t='lh-email:'+String(em).trim().toLowerCase();const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return 'e'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24)}
async function eIdxPut(){try{if(!ME||!ME.g||!ME.em||!db)return;const k=await emId(ME.em),d=await db.doc('eidx/'+k).get();if(!d.exists||!d.data()||d.data().u!==ME.id)await db.doc('eidx/'+k).set({u:ME.id})}catch(e){}}
async function enterAcct(id,n,extra){let prof=null;try{const d=await db.doc('u/'+id).get();prof=d.exists?d.data():null}catch(e){}
 const gQ=myQ(),gLs=myLists(),gP=prepAll(),gIdx=await idxGet(IDXP());n=(prof&&prof.n)||n;
 await db.doc('u/'+id).set(Object.assign({},prof||{},{n,c:(prof&&prof.c)||SNOW(),ts:SNOW()},extra?{g:extra.g?1:0,oid:extra.oid||(prof&&prof.oid)||''}:{}));
 ME=Object.assign({id,n},extra&&extra.g?{g:1,em:extra.em||'',oid:(prof&&prof.oid)||extra.oid||''}:{});if(prof&&prof.p4)ME.p4=prof.p4;meSave();
 let L=[],O={};try{const d=await db.doc('uq/'+id).get(),o=d.exists&&d.data();O=o||{};L=o&&Array.isArray(o.list)?o.list:[]}catch(e){}
 const seen=new Set(L.map(x=>nm(x.q)));let mq=0;gQ.forEach(x=>{const k=nm(x.q);if(!seen.has(k)){seen.add(k);L.push(x);mq++}});
 try{localStorage.setItem(myqKey(),JSON.stringify(L));localStorage.removeItem('lh_myq')}catch(e){}const xl=acctMerge(O,gLs,gP);if(mq||xl)await db.doc('uq/'+id).set({list:L,lists:myLists(),prep:prepAll(),ts:SNOW()});
 let ms=0;const gUse=gIdx.filter(it=>(it.teams&&it.teams.length)||it.names||it.done||it.cur);if(gIdx.length){if(gUse.length)await idxEdit(a=>gUse.forEach(it=>{if(!a.some(x=>x.id===it.id)){a.push(it);ms++}}));await db.doc('sidx/g_'+DEVK).set(null).catch(()=>{})}
 uReg(1);notifStart();eIdxPut();admCheck();return{back:!!prof,mq,ms}}
async function migrateAcct(old,uid){const cp=async p=>{try{const d=await db.doc(p+'/'+old).get();if(d.exists){const t=await db.doc(p+'/'+uid).get();if(!t.exists)await db.doc(p+'/'+uid).set(d.data())}}catch(e){}};
 const prof=(await db.doc('u/'+old).get()).data()||{};
 await Promise.all(['uq','sidx','gidx'].map(cp));
 try{const fr=await colOnce('fr/'+old);for(const[f,v]of Object.entries(fr)){await db.doc('fr/'+uid+'/'+f).set(v).catch(()=>{});await db.doc('fr/'+old+'/'+f).set(null).catch(()=>{})}}catch(e){}
 for(const c of['inv','freq']){try{const o=await colOnce(c+'/'+old);for(const[k,v]of Object.entries(o)){await db.doc(c+'/'+uid+'/'+k).set(v).catch(()=>{});await db.doc(c+'/'+old+'/'+k).set(null).catch(()=>{})}}catch(e){}}
 try{const lq=localStorage.getItem(MYQ_K+'_'+old);if(lq&&!localStorage.getItem(MYQ_K+'_'+uid))localStorage.setItem(MYQ_K+'_'+uid,lq);const ll=localStorage.getItem(MYQ_K+'_'+old+'_lists');if(ll&&!localStorage.getItem(MYQ_K+'_'+uid+'_lists'))localStorage.setItem(MYQ_K+'_'+uid+'_lists',ll)}catch(e){}
 await db.doc('u/'+old).set({n:prof.n||'',moved:uid,ts:SNOW()});
 return prof}
async function phOwner(ph){const id=await phId(ph);let d=null;try{const x=await db.doc('u/'+id).get();d=x.exists?x.data():null}catch(e){}return{id,prof:d}}
const GI='<svg viewBox="0 0 48 48" width=20 height=20 style="flex:none"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const gErr=e=>{const c=e&&e.code||'';return c=='auth/popup-closed-by-user'||c=='auth/cancelled-popup-request'?'سكّرت نافذة قوقل قبل ما تكمّل':c=='auth/popup-blocked'?'المتصفح منع نافذة قوقل. اسمح بالنوافذ المنبثقة وجرّب':c=='auth/unauthorized-domain'?'الموقع مو مضاف في إعدادات قوقل':c=='auth/network-request-failed'?'تأكد من النت وجرّب مرة ثانية':'ما قدرت أدخلك بقوقل. جرّب مرة ثانية'};
async function doLogin(ph,name){const id=await phId(ph);let prof=null;try{const d=await db.doc('u/'+id).get();prof=d.exists?d.data():null}catch(e){}
 const n=(prof&&prof.n)||name,gQ=myQ(),gLs=myLists(),gP=prepAll(),gIdx=await idxGet(IDXP());
 await db.doc('u/'+id).set({n,p4:ph.slice(-4),c:(prof&&prof.c)||SNOW(),ts:SNOW()});
 ME={id,n,p4:ph.slice(-4)};meSave();
 let L=[],O={};try{const d=await db.doc('uq/'+id).get(),o=d.exists&&d.data();O=o||{};L=o&&Array.isArray(o.list)?o.list:[]}catch(e){}
 const seen=new Set(L.map(x=>nm(x.q)));let mq=0;gQ.forEach(x=>{const k=nm(x.q);if(!seen.has(k)){seen.add(k);L.push(x);mq++}});
 try{localStorage.setItem(myqKey(),JSON.stringify(L));localStorage.removeItem('lh_myq')}catch(e){}const xl=acctMerge(O,gLs,gP);if(mq||xl)await db.doc('uq/'+id).set({list:L,lists:myLists(),prep:prepAll(),ts:SNOW()});
 let ms=0;const gUse=gIdx.filter(it=>(it.teams&&it.teams.length)||it.names||it.done||it.cur);if(gIdx.length){if(gUse.length)await idxEdit(a=>gUse.forEach(it=>{if(!a.some(x=>x.id===it.id)){a.push(it);ms++}}));await db.doc('sidx/g_'+DEVK).set(null)}
 try{const gg=await gGet('gidx/g_'+DEVK);if(gg.length){const r=db.doc('gidx/'+id),d=await r.get(),o=(d.exists&&d.data()&&Array.isArray(d.data().items))?d.data():{items:[]};gg.forEach(it=>{if(!o.items.some(x=>x.t===it.t&&x.code===it.code))o.items.push(it)});await r.set(o);await db.doc('gidx/g_'+DEVK).set(null)}}catch(e){}
 uReg(1);notifStart();return{back:!!prof,mq,ms}}
function wipeLocal(){try{Object.keys(localStorage).filter(k=>k.startsWith('lh_')).forEach(k=>localStorage.removeItem(k))}catch(e){}try{Object.keys(sessionStorage).filter(k=>k.startsWith('lh_')).forEach(k=>sessionStorage.removeItem(k))}catch(e){}}
const colOnce=p=>new Promise(res=>{let u=null,dn=0;const fin=o=>{if(dn)return;dn=1;setTimeout(()=>{try{u&&u()}catch(e){}},0);res(o||{})};try{u=db.col(p).on((o,e)=>fin(e?{}:o))}catch(e){fin({})}setTimeout(()=>fin({}),5000)});
async function delAccount(){if(!ME||!db)return;const id=ME.id,del=p=>db.doc(p).set(null).catch(()=>{});if(ME.g&&ME.em)try{await del('eidx/'+(await emId(ME.em)))}catch(e){}
 try{const fr=await colOnce('fr/'+id);await Promise.all(Object.keys(fr).map(f=>Promise.all([del('fr/'+f+'/'+id),del('fr/'+id+'/'+f)])))}catch(e){}
 for(const c of['freq','inv','rep']){try{const o=await colOnce(c+'/'+id);await Promise.all(Object.keys(o).map(k=>del(c+'/'+id+'/'+k)))}catch(e){}}
 try{const d=await db.doc('sidx/'+id).get(),it=d.exists&&d.data()&&d.data().items||[];await Promise.all(it.map(x=>x&&x.id?del('sess/'+x.id):0))}catch(e){}
 await Promise.all(['u/'+id,'uq/'+id,'sidx/'+id,'gidx/'+id].map(del))}
async function fullLogout(delAcc){if(delAcc)await delAccount();ME=null;wipeLocal();try{const a=gAuth();if(a&&a.currentUser&&!a.currentUser.isAnonymous)await a.signOut()}catch(e){}location.replace(location.pathname.replace(/[^/]*$/,'')+'index.html');setTimeout(()=>location.reload(),300)}
function doLogout(){const up=uqPath();if(ME&&uqDirty(up))uqSend(up);uqPut('d',up,'');try{localStorage.removeItem(myqKey())}catch(e){}ME=null;meSave();SID='';try{localStorage.removeItem('lh_sid')}catch(e){}TS=blankTS();tsLocal();notifStart()}
function uReg(force){if(!ME||!db)return;try{if(!force&&sessionStorage.getItem('lh_ureg')===ME.id)return}catch(e){}const d=db.doc('u/'+ME.id),me={id:ME.id,n:ME.n,p4:ME.p4||''};
 const f=o=>{const x=o||{};return{n:me.n,p4:me.p4||x.p4||'',c:x.c||SNOW(),ts:SNOW()}};
 d.tx(f).then(()=>{try{sessionStorage.setItem('lh_ureg',me.id)}catch(e){}}).catch(e=>console.warn('uReg',e))}
async function acctPull(){admCheck();if(ME&&ME.g&&window._auid&&window._auid!==ME.id){ME=null;try{localStorage.removeItem('lh_me')}catch(e){}if(typeof toast=='function')toast('سجّل دخولك بقوقل مرة ثانية');return}eIdxPut();if(ME&&!ME.g&&db){try{const u=await db.doc('u/'+ME.id).get(),o=u.exists&&u.data();if(o&&o.moved){ME=null;try{localStorage.removeItem('lh_me')}catch(e){}if(typeof toast=='function')toast('حسابك انتقل لقوقل، ادخل بحساب قوقل');return}}catch(e){}}const P=uqPath();if(!P||!db)return;try{const d=await db.doc(P).get(),o=d.exists&&d.data();if(P!==uqPath())return;if(uqDirty(P)){if(o&&Array.isArray(o.list)&&String(o.ts||0)!==uqGet('t',P)){uqMix(o);uqPut('t',P,String(o.ts||0));window._prepR&&window._prepR()}uqSend(P)}else if(o&&Array.isArray(o.list)){uqPut('d',P,'');uqPut('t',P,String(o.ts||0));localStorage.setItem(myqKey(),JSON.stringify(o.list));if(Array.isArray(o.lists))localStorage.setItem(qlKey(),JSON.stringify(o.lists));if(Array.isArray(o.prep))localStorage.setItem(prepKey(),JSON.stringify(o.prep));window._prepR&&window._prepR()}else if(myQ().length||myLists().length||prepAll().length)uqPush()}catch(e){}if(!ME)return;
 try{const p=await db.doc('u/'+ME.id).get(),o=p.exists&&p.data();window.tourAcct&&window.tourAcct(o);if(o&&o.n&&o.n!==ME.n){ME.n=o.n;meSave()}if(o&&o.p4&&!ME.p4){ME.p4=o.p4;meSave()}}catch(e){}uReg()}
function loginPage(){let msg='',ok='',F={p:'',n:''},stp='g',GU=null;
 const draw=()=>{const hd=`<div class=hd><a href="#"><button class="b g">← القائمة</button></a><h1>👤 ${ME?'حسابي':'تسجيل الدخول'}</h1></div>`;
  if(ME){app.innerHTML=hd+`<div class="card lgc"><div class=lgav>${esc([...(ME.n||'?').trim()][0]||'?')}</div><div class=lgn>${esc(ME.n)}</div><div class=mut dir=ltr>${ME.g?esc(ME.em||'حساب قوقل'):'•••• '+esc(ME.p4||'')}</div>${ok?`<div class=mqr>${ok}</div>`:''}
   <div style="text-align:start;margin-top:16px">الاسم<div class=row style="flex-wrap:nowrap"><input id=lgn value="${esc(ME.n)}" maxlength=30 style="margin:0;flex:1"><button class="b g" id=lgs style="flex:none">حفظ</button></div></div>
   <div class=lgi><a href="#m" class=lgil><b>${myQ().length}</b><span class=mut>📝 أسئلتي</span></a><a href="#s" class=lgil><b id=lgsn>…</b><span class=mut>📂 جلساتي</span></a></div>
   ${ME.g?'<p class=mut style="margin:0 0 14px">كل شي محفوظ في حسابك، وتلقاه في أي جهاز تدخل فيه بنفس حساب قوقل.</p>':`<div class=lgmv><b>🔐 انقل حسابك لقوقل</b><div class=mut>الدخول برقم الجوال بيتوقف. انقل حسابك لحساب قوقل وكل أسئلتك وجلساتك وأصدقاءك تنتقل معك.</div>${msg?`<div class=mqw>${msg}</div>`:''}<button class="b gbtn" id=lgmv>${GI}انقل حسابي لقوقل</button></div>`}
   <button class="b g" id=lgo style="width:100%">تسجيل الخروج</button><div class=mut style="font-size:12px;margin-top:6px;text-align:center">يمسح كل بيانات اللعبة من هذا الجهاز، وحسابك يبقى محفوظ</div><button class="b r" id=lgdel style="width:100%;margin-top:14px">🗑 حذف الحساب</button></div>`+friendsCard();friendsBind();
   idxGet(IDXP()).then(a=>{const e=$('#lgsn');if(e)e.textContent=a.length});
   $('#lgs').onclick=async()=>{const n=$('#lgn').value.trim();if(!n||n===ME.n)return;ME.n=n;meSave();try{const d=await db.doc('u/'+ME.id).get(),o=Object.assign({},d.exists?d.data():{},{n,ts:SNOW()});await db.doc('u/'+ME.id).set(o)}catch(e){}uReg(1);ok='✅ انحفظ الاسم';draw()};
   const mv=$('#lgmv');if(mv)mv.onclick=async()=>{mv.disabled=true;mv.textContent='لحظة…';try{const u=await gSignIn(),old=ME.id;if(u.uid!==old){const pr=await migrateAcct(old,u.uid);await enterAcct(u.uid,pr.n||ME.n,{g:1,em:u.email||'',oid:old})}msg='';ok='✅ انتقل حسابك لقوقل. من الحين ادخل بقوقل';draw()}catch(e){msg=gErr(e);draw()}};
   $('#lgo').onclick=()=>dblTap($('#lgo'),'متأكد؟ اضغط مرة ثانية',()=>{$('#lgo').disabled=true;fullLogout(0)});$('#lgdel').onclick=()=>{const o=shell(`<div class=card style="max-width:420px;width:100%;margin:auto;text-align:center"><div class=big>🗑</div><h2 style="justify-content:center">حذف الحساب</h2><p>بينحذف حسابك وأسئلتك وقوائمك وجلساتك وأصدقاءك وإشعاراتك، وتنمسح كل بيانات اللعبة من هذا الجهاز. ما تقدر ترجعها.</p><p class=mut style="font-size:13px">اكتب <b>حذف</b> عشان تأكد</p><input id=dlc autocomplete=off style="text-align:center"><div class=pcol style="margin-top:12px"><button class="b r" id=dly>حذف الحساب نهائياً</button><button class="b g" id=dlx>إلغاء</button></div><div class=mut id=dlm></div></div>`);o.querySelector('#dlx').onclick=()=>o.remove();o.querySelector('#dly').onclick=async e=>{if(o.querySelector('#dlc').value.trim()!=='حذف'){o.querySelector('#dlm').textContent='اكتب كلمة «حذف» أول';return}e.currentTarget.disabled=true;o.querySelector('#dlm').textContent='جاري الحذف…';await fullLogout(1)}};return}
  const gOk=async u=>{const ex=await db.doc('u/'+u.uid).get().then(d=>d.exists&&d.data()).catch(()=>null);
   if(ex&&ex.n&&!ex.moved){const r=await enterAcct(u.uid,ex.n,{g:1,em:u.email||''});ok='✅ أهلاً فيك من جديد يا '+esc(ME.n)+(r.mq||r.ms?`<div class=mut style="font-weight:400">نقلت لحسابك ${r.mq?r.mq+' سؤال':''}${r.mq&&r.ms?' و':''}${r.ms?r.ms+' جلسة':''} من هذا الجهاز</div>`:'');return draw()}
   GU=u;F.n=(u.displayName||'').slice(0,30);stp='mig';msg='';draw()};
  if(stp=='g'){app.innerHTML=hd+`<div class="card lgc" style="text-align:start"><p class=mut style="margin-top:0">اختياري. بدون تسجيل، أسئلتك وجلساتك تنحفظ على هذا الجهاز بس. ومع التسجيل تلقاها في أي جهاز.</p>${msg?`<div class=mqw>${msg}</div>`:''}
    <button class="b gbtn" id=lgg style="width:100%">${GI}الدخول بحساب قوقل</button>
    <p class=mut style="font-size:12px;margin:12px 0 0">كان عندك حساب برقم الجوال؟ ادخل بقوقل وبعدها نسألك عن رقمك وننقل كل بياناتك.</p></div><a href="#m" class="b g" style="width:100%;max-width:520px;margin:12px auto 0;display:flex">📝 أسئلتي (على هذا الجهاز)</a>`;
   $('#lgg').onclick=async e=>{const b=e.currentTarget;if(!db){msg='قاعدة البيانات مو مربوطة، تأكد من النت';return draw()}b.disabled=true;b.textContent='لحظة…';try{await gOk(await gSignIn())}catch(er){msg=gErr(er);draw()}};return}
  if(stp=='mig'){app.innerHTML=hd+`<div class="card lgc" style="text-align:start"><h2 style="margin-top:0">عندك حساب قديم برقم الجوال؟</h2><p class=mut>اكتب رقمك وننقل أسئلتك وجلساتك وأصدقاءك لحساب قوقل. الرقم ما ينحفظ.</p>
    رقم الجوال<input id=lgp type=tel inputmode=numeric class=phin placeholder="05xxxxxxxx" autocomplete=tel value="${esc(F.p)}"><div class="mut lgc10" id=lgpc>${F.p.length}/10</div>
    ${msg?`<div class=mqw>${msg}</div>`:''}<button class=b id=lgb style="width:100%">🔁 انقل حسابي</button>
    <hr style="margin:18px 0;opacity:.2"><b>ما عندي، حساب جديد</b><div class=row style="flex-wrap:nowrap;margin-top:6px"><input id=lgn maxlength=30 autocomplete=nickname placeholder="اسمك" value="${esc(F.n)}" style="margin:0;flex:1"><button class="b g" id=lgnw style="flex:none">إنشاء</button></div></div>`;
   const pf=$('#lgp');pf.oninput=()=>{let v=pf.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g,'');if(/^(00)?9665/.test(v))v='0'+v.replace(/^(00)?966/,'');else if(/^5/.test(v))v='0'+v;v=v.slice(0,10);if(pf.value!==v)pf.value=v;F.p=v;$('#lgpc').textContent=v.length+'/10';$('#lgpc').classList.toggle('ok',/^05\d{8}$/.test(v))};pf.oninput();
   $('#lgn').oninput=e=>F.n=e.target.value;
   $('#lgb').onclick=async e=>{const b=e.currentTarget,ph=normPhone(F.p);if(!/^05\d{8}$/.test(F.p)||!ph){msg='رقم الجوال لازم يكون 10 أرقام ويبدأ بـ 05';return draw()}
    b.disabled=true;b.textContent='جاري النقل…';try{const o=await phOwner(ph);
     if(!o.prof||!o.prof.n){msg='ما لقيت حساب بهذا الرقم. تأكد منه، أو سوّ حساب جديد تحت';return draw()}
     if(o.prof.moved){msg=o.prof.moved===GU.uid?'هذا الحساب منقول لحسابك من قبل':'هذا الرقم انتقل لحساب قوقل ثاني';if(o.prof.moved!==GU.uid)return draw()}
     else await migrateAcct(o.id,GU.uid);
     const r=await enterAcct(GU.uid,o.prof.n,{g:1,em:GU.email||'',oid:o.id});msg='';ok='✅ انتقل حسابك لقوقل يا '+esc(ME.n)+'. كل بياناتك معك';draw()}catch(er){msg='ما قدرت أنقل الحساب. تأكد من النت وجرّب مرة ثانية';draw()}};
   $('#lgnw').onclick=async e=>{const n=F.n.trim();if(!n){msg='اكتب اسمك';return draw()}e.currentTarget.disabled=true;try{await enterAcct(GU.uid,n,{g:1,em:GU.email||''});ok='✅ أهلاً '+esc(ME.n)+'، انسوى حسابك';draw()}catch(er){msg='ما قدرت أسوي الحساب. جرّب مرة ثانية';draw()}};return}
  const nm=stp=='nm';
  app.innerHTML=hd+`<div class="card lgc" style="text-align:start"><p class=mut style="margin-top:0">${nm?'ما لقينا حساب بهذا الرقم. اكتب اسمك وننشئ لك حساب جديد.':'اختياري. بدون تسجيل، أسئلتك وجلساتك تنحفظ على هذا الجهاز بس. ومع التسجيل تلقاها في أي جهاز.'}</p>
   ${nm?`<div class=lgph><span>رقم الجوال</span><b dir=ltr>${esc(F.p)}</b><button class="b g sm" id=lgch>تغيير</button></div>
   الاسم<input id=lgn maxlength=30 autocomplete=nickname placeholder="اسمك" value="${esc(F.n)}">`:`رقم الجوال<input id=lgp type=tel inputmode=numeric class=phin placeholder="05xxxxxxxx" autocomplete=tel value="${esc(F.p)}"><div class="mut lgc10" id=lgpc>${F.p.length}/10</div>`}
   ${msg?`<div class=mqw>${msg}</div>`:''}<button class=b id=lgb style="width:100%">${nm?'إنشاء الحساب':'متابعة'}</button>
   ${nm?'':'<p class=mut style="font-size:12px;margin:12px 0 0">لو عندك حساب بنفس الرقم يدخلك على طول. وأي أسئلة أو جلسات على هذا الجهاز تنتقل لحسابك.</p>'}</div><a href="#m" class="b g" style="width:100%;max-width:520px;margin:12px auto 0;display:flex">📝 أسئلتي (على هذا الجهاز)</a>`;
  const fin=async(ph,n)=>{$('#lgb').disabled=true;$('#lgb').textContent='جارٍ الدخول…';
   try{const r=await doLogin(ph,n);msg='';ok=(r.back?'✅ أهلاً فيك من جديد يا '+esc(ME.n):'✅ أهلاً '+esc(ME.n)+'، انسوى حسابك')+(r.mq||r.ms?`<div class=mut style="font-weight:400">نقلت لحسابك ${r.mq?r.mq+' سؤال':''}${r.mq&&r.ms?' و':''}${r.ms?r.ms+' جلسة':''} من هذا الجهاز</div>`:'');stp='ph';draw()}
   catch(e){msg='ما قدرت أسجّل دخولك. تأكد من النت وجرّب مرة ثانية';draw()}};
  const go=async()=>{if(!db){msg='قاعدة البيانات مو مربوطة، تأكد من النت';return draw()}
   if(nm){F.n=$('#lgn').value;const n=F.n.trim();if(!n){msg='اكتب اسمك';return draw()}return fin(normPhone(F.p),n)}
   F.p=$('#lgp').value.trim();const ph=normPhone(F.p);if(!/^05\d{8}$/.test(F.p)||!ph){msg='رقم الجوال لازم يكون 10 أرقام ويبدأ بـ 05';return draw()}
   $('#lgb').disabled=true;$('#lgb').textContent='لحظة…';let prof=null;
   try{const d=await db.doc('u/'+(await phId(ph))).get();prof=d.exists?d.data():null}catch(e){msg='ما قدرت أتأكد من الرقم. تأكد من النت وجرّب مرة ثانية';return draw()}
   if(prof&&prof.n)return fin(ph,prof.n);msg='';stp='nm';draw();const e=$('#lgn');e&&e.focus()};
  const pf=$('#lgp');if(pf){pf.oninput=()=>{let v=pf.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g,'');if(/^(00)?9665/.test(v))v='0'+v.replace(/^(00)?966/,'');else if(/^5/.test(v))v='0'+v;v=v.slice(0,10);if(pf.value!==v)pf.value=v;$('#lgpc').textContent=v.length+'/10';$('#lgpc').classList.toggle('ok',/^05\d{8}$/.test(v))};pf.oninput()}
  const ch=$('#lgch');if(ch)ch.onclick=()=>{stp='ph';msg='';draw()};
  $('#lgb').onclick=go;['#lgp','#lgn'].forEach(s=>{const e=$(s);if(e)e.onkeydown=ev=>{if(ev.key=='Enter'){ev.preventDefault();go()}}})};
 draw()}
/* ===== أسئلتي: أسئلة مخصصة (على الجهاز الحين، وبعدين بالحساب) ===== */
const MYQ_K='lh_myq';
const myqKey=()=>ME?MYQ_K+'_'+ME.id:MYQ_K;function myQ(){try{const a=JSON.parse(localStorage.getItem(myqKey())||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
const qlKey=()=>myqKey()+'_lists';function myLists(){try{const a=JSON.parse(localStorage.getItem(qlKey())||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
let _uqT=null;const uqPath=()=>ME?'uq/'+ME.id:(typeof DEVK!='undefined'&&DEVK?'uq/g_'+DEVK:'');
/* الحفظ يتأخر شوي. lh_uqd = تعديل ما وصل الحساب للحين، وlh_uqt = وقت آخر نسخة أخذناها من الحساب.
   لو تحدّثت الصفحة قبل ما يوصل، acctPull يكمل الحفظ بدل ما يكتب النسخة القديمة فوقه */
const uqK=(k,p)=>'lh_uq'+k+'_'+p.slice(3),uqGet=(k,p)=>{try{return localStorage.getItem(uqK(k,p))||''}catch(e){return''}},uqPut=(k,p,v)=>{try{if(v)localStorage.setItem(uqK(k,p),v);else localStorage.removeItem(uqK(k,p))}catch(e){}};
const uqDirty=p=>{try{return !!uqGet('d',p)&&localStorage.getItem(myqKey())!==null}catch(e){return false}};
function uqSend(p){clearTimeout(_uqT);_uqT=null;if(!db||p!==uqPath())return;const k=uqGet('d',p),ts=SNOW();return db.doc(p).set({list:myQ(),lists:myLists(),prep:prepAll(),ts}).then(()=>{uqPut('t',p,String(ts));if(uqGet('d',p)===k)uqPut('d',p,'')}).catch(()=>{})}
function uqPush(){const p=uqPath();if(!p)return;try{if(localStorage.getItem(myqKey())===null)localStorage.setItem(myqKey(),'[]')}catch(e){}uqPut('d',p,Date.now()+'_'+Math.random().toString(36).slice(2,7));if(db){clearTimeout(_uqT);_uqT=setTimeout(()=>uqSend(p),400)}}
const uqFlush=()=>{if(_uqT)uqSend(uqPath())};addEventListener('pagehide',uqFlush);document.addEventListener('visibilitychange',()=>{if(document.hidden)uqFlush()});
/* تعديل معلّق والحساب تغيّر من جهاز ثاني: نجمع الاثنين، ونسخة هذا الجهاز أولى */
function uqMix(o){const un=(a,b,q)=>{const r=a.slice();(Array.isArray(b)?b:[]).forEach(x=>{if(x&&!r.some(y=>y.id===x.id||q&&nm(y.q)===nm(x.q)))r.push(x)});return r};try{localStorage.setItem(myqKey(),JSON.stringify(un(myQ(),o.list,1)));localStorage.setItem(qlKey(),JSON.stringify(un(myLists(),o.lists)));localStorage.setItem(prepKey(),JSON.stringify(un(prepAll(),o.prep)))}catch(e){}}
function myQSave(a){try{localStorage.setItem(myqKey(),JSON.stringify(a))}catch(e){alert('ما قدرت أحفظ الأسئلة على الجهاز');return false}uqPush();return true}
function myListsSave(a){try{localStorage.setItem(qlKey(),JSON.stringify(a))}catch(e){return false}uqPush();return true}
/* ألعاب تحدي الأسئلة المحفوظة عشان تبدأ بعدين: تنحفظ مع أسئلة الحساب */
const prepKey=()=>myqKey()+'_prep';function prepAll(){try{const a=JSON.parse(localStorage.getItem(prepKey())||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function prepSave(a){try{localStorage.setItem(prepKey(),JSON.stringify(a))}catch(e){return false}uqPush();return true}
/* عند الدخول: قوائم وألعاب الحساب + اللي كانت على الجهاز قبل الدخول */
function acctMerge(O,gLs,gP){const un=(a,b)=>{const r=Array.isArray(a)?a.slice():[];b.forEach(x=>{if(!r.some(y=>y.id===x.id))r.push(x)});return r};try{localStorage.setItem(qlKey(),JSON.stringify(un(O.lists,gLs)));localStorage.setItem(prepKey(),JSON.stringify(un(O.prep,gP)));localStorage.removeItem(MYQ_K+'_lists');localStorage.removeItem(MYQ_K+'_prep')}catch(e){}return gLs.length+gP.length}
const qlName=id=>{const x=myLists().find(z=>z.id===id);return x?x.t:''};
/* سؤال بدون إجابة = سؤال تصويت، ما يطلع إلا في جولات التصويت */
/* صيغة أسئلة التصويت: البداية ثابتة والمستخدم يكتب الباقي. vqRest يرجع الباقي لو السؤال من هذا النوع */
const VQP='مين أكثر متدرب / بة',vqRest=q=>{const m=String(q||'').trim().match(/^(?:مين\s+)?[أا]ك[ثت]ر(?:\s+(?:متدرب\S*(?:\s*\/\s*ـ*ب?[ةه])?|واحد[ةه]?|وحد[ةه]|شخص)(?=\s))?\s+(.+?)[\s؟?]*$/);return m?m[1]:''},vqF=q=>{const r=vqRest(q);return r?VQP+' '+r+'؟':q},vqH=q=>esc(q).replace('متدرب / بة','<i style="font-style:normal;white-space:nowrap">متدرب / بة</i>');
const hasA=x=>Array.isArray(x.a)&&x.a.length>0;
const myQA=()=>myQ().filter(hasA),myQV=()=>myQ().filter(x=>!hasA(x));
function qlPickH(cur,cell,vote){const Ls=myLists();if(!Ls.length)return'';const Q=vote?myQV():myQA(),cnt=id=>Q.filter(x=>(!id||x.ls===id)&&(!cell||x.l)).length;
 return`<div class=wzl style="margin-top:12px">من أي قائمة؟</div><div class=qlp>${[['','كل أسئلتي']].concat(Ls.map(x=>[x.id,x.t])).map(([id,t])=>`<button type=button data-ql="${id}" class="${(cur||'')==id?'on':''}">${esc(t)} <small>${cnt(id)}</small></button>`).join('')}</div>`}
const myQL=()=>myQA().filter(x=>x.l).length;
const qid=p=>(p||'c')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function gqFrom(qm,ql){if(!qm||qm=='off')return null;const cq=myQA().filter(x=>!ql||x.ls===ql).map(x=>({id:x.id,l:x.l||'',q:x.q,a:x.a,h:x.h||''}));return cq.length?{qm,cq}:null}
async function putGQ(code,g){try{await db.doc('gq/'+code).set(g||null)}catch(e){}}
async function loadGQ(code){try{const d=await db.doc('gq/'+code).get();GQ=d.exists?d.data():null}catch(e){GQ=null}}
function qmPick(cur,cell){const n=cell?myQL():myQA().length,o=[['off','أسئلة اللعبة'],['mix','اللعبة + أسئلتي'],['only','أسئلتي بس']];
 return `<div style="margin:12px 0 6px">الأسئلة</div><div class=cq id=qmp>${o.map(([k,t])=>`<button type=button data-qm=${k} class="${cur==k?'on':''}" ${k!='off'&&!n?'disabled':''}>${t}${k!='off'&&n?' ('+n+')':''}</button>`).join('')}</div><div class="mut qmh">${n?(cell?'تحدي الخلية ياخذ من أسئلتك اللي لها حرف بس':'<a href="#m" class="b g sm qmb">📝 تعديل أسئلتي</a>'):'<span>ما عندك أسئلة مخصصة للحين</span><a href="#m" class="b g sm qmb">📝 أضف أسئلتك</a>'}</div>`}
function qmBind(set){document.querySelectorAll('#qmp [data-qm]').forEach(b=>b.onclick=()=>{set(b.dataset.qm);document.querySelectorAll('#qmp button').forEach(x=>x.classList.toggle('on',x===b))})}
const normL=l=>{l=String(l||'').trim().replace(/[أإآ]/g,'ا').replace(/^حرف\s*/,'').replace(/^ال(?=.)/,'');return l.length==1&&LET.includes(l)?l:''};
const startsL=(a,l)=>!l||a.some(x=>nm(x)[0]===nm(l));
function parseMyJson(data){const out=[];
 const push=(it,l0)=>{if(!it||typeof it!='object')return;const ar=Array.isArray(it),q=ar?it[0]:it.q,a=ar?it[1]:(it.a!=null?it.a:it.answers),l=normL((!ar&&(it.l||it.letter))||l0),h=!ar&&it.h?String(it.h).trim():'';
  const A=(Array.isArray(a)?a:String(a||'').split(/[|,،]/)).map(x=>String(x).trim()).filter(Boolean),Q=qStrip(String(q||'').trim());if(Q&&(A.length||(!ar&&typeof q=='string')))out.push({l:A.length?l:'',q:Q,a:A,h})};
 if(Array.isArray(data))data.forEach(it=>push(it,''));
 else if(data&&typeof data=='object'){if(Array.isArray(data.questions))data.questions.forEach(it=>push(it,''));else Object.entries(data).forEach(([l,qs])=>Array.isArray(qs)&&qs.forEach(it=>push(it,l)))}
 return out}
const dlJson=(name,obj)=>{const u=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)};
const MYQ_EX=[{id:'s0_1',l:'ا',q:'ما الحيوان الذي يُلقّب بملك الغابة؟',a:['أسد','اسد','الأسد','الاسد'],h:'تشبه: جسد'},{id:'s1_1',l:'ب',q:'ما الحشرة التي تمتص الدم؟',a:['بعوضة','بعوض','البعوضة'],h:'تطير بالليل'},{q:'كم عدد أيام الأسبوع؟',a:['سبعة','7']},{q:'مين أكثر واحد كسول؟'}];
function dblTap(b,label,fn){if(!b.dataset.c){b.dataset.c=1;const o=b.innerHTML;b.textContent=label;setTimeout(()=>{if(b.isConnected){b.dataset.c='';b.innerHTML=o}},3000);return}fn()}
/* ===== الأصدقاء والدعوات والإشعارات ===== */
const NT={req:{},inv:{},fr:{},rep:{},adm:{c:{},b:{},s:{}},un:[],ws:{},panel:null};
const nbBtn=(()=>{const b=document.createElement('button');b.id='nb';b.title='الإشعارات';b.style.display='none';b.innerHTML='🔔<span class=nbc></span>';document.body.appendChild(b);b.onclick=()=>notifPanel();return b})();
const sentK=()=>'lh_sent_'+(ME?ME.id:'');
const sentL=()=>{try{const a=JSON.parse(localStorage.getItem(sentK())||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const sentS=a=>{try{localStorage.setItem(sentK(),JSON.stringify(a.filter(x=>SNOW()-(x.ts||0)<864e5)))}catch(e){}};
const kindTxt=x=>(x.kind=='wheel'?'للعجلة':x.kind=='quiz'?'لتحدي الأسئلة':'لجلسة تحدي الخلية')+(x.title?` «${esc(x.title)}»`:'');
function toast(html,btn,fn){let w=document.getElementById('tstw');if(!w){w=document.createElement('div');w.id='tstw';document.body.appendChild(w)}const t=document.createElement('div');t.className='tst';t.innerHTML=`<div>${html}</div>${btn?`<button class="b sm">${btn}</button>`:''}<button class=rx>✕</button>`;w.appendChild(t);
 const kill=()=>{t.classList.add('out');setTimeout(()=>t.remove(),250)};if(btn)t.querySelector('.b').onclick=()=>{kill();fn&&fn()};t.querySelector('.rx').onclick=kill;setTimeout(kill,7000)}
/* تنبيهات المشرف: تعليق / ملاحظة / سؤال مقترح جديد (الدائرة الحمراء على أيقونة الإشعارات) */
const ADM_SEEN={c:'lh_adm_c_',b:'lh_adm_b_',s:'lh_adm_s_'},ADM_SRC={c:'t',b:'t',s:'q'};
function admSeen(t){try{return +localStorage.getItem(ADM_SEEN[t]+(ME?ME.id:''))||0}catch(e){return 0}}
function admNew(t){if(!ME||!isAdmin()||!NT.adm)return 0;const f=ADM_SRC[t],s=admSeen(t);return Object.values(NT.adm[t]||{}).filter(x=>x&&x[f]&&(x.ts||0)>s&&x.u!==ME.id).length}
function admCount(){return admNew('c')+admNew('b')+admNew('s')}
function admMark(t,O){if(!ME||!isAdmin())return;let m=admSeen(t);Object.values(O||NT.adm[t]||{}).forEach(x=>{if(x&&(x.ts||0)>m)m=x.ts});try{localStorage.setItem(ADM_SEEN[t]+ME.id,String(m))}catch(e){}nbUpd()}
function admBlock(){if(!ME||!isAdmin())return'';const T=[['c','💬','تعليق جديد','تعليقات جديدة'],['b','📮','ملاحظة جديدة','ملاحظات جديدة'],['s','📥','سؤال مقترح جديد','أسئلة مقترحة جديدة']],H=T.map(([t,e,o,m])=>{const n=admNew(t);return n?`<a href="#adm" class=nti data-adm="${t}" style="text-decoration:none;color:inherit"><div><b>${e} ${n}</b> <span class=mut>${n==1?o:m}</span></div><span class=mut>فتح ›</span></a>`:''}).join('');return H?`<div class=ntl>🛡 للمشرف</div>${H}`:''}
function nbCount(){return Object.keys(NT.req).length+Object.values(NT.inv).filter(x=>!x.st||(x.go&&!x.used)).length+admCount()+Object.values(NT.rep||{}).filter(x=>x&&!x.rd).length}
function nbUpd(){const n=nbCount(),c=nbBtn.querySelector('.nbc');c.textContent=n||'';c.style.display=n?'grid':'none';if(NT.panel&&NT.panel.isConnected)panelDraw()}
function notifStart(){NT.un.forEach(u=>{try{u()}catch(e){}});NT.un=[];NT.req={};NT.inv={};NT.fr={};NT.rep={};NT.adm={c:{},b:{},s:{}};Object.values(NT.ws).forEach(u=>{try{u()}catch(e){}});NT.ws={};
 if(!ME||!db){nbBtn.style.display='none';nbUpd();window.placeTB&&placeTB();return}nbBtn.style.display='grid';const t0=SNOW();let f1=1,f2=1;
 NT.un.push(db.col('freq/'+ME.id).on(o=>{const nw=f1?[]:Object.keys(o).filter(k=>!NT.req[k]);f1=0;NT.req=o||{};nbUpd();nw.forEach(k=>toast(`👋 <b>${esc(o[k].n)}</b> يبغى يضيفك صديق`,'افتح',notifPanel))}));
 NT.un.push(db.col('inv/'+ME.id).on(o=>{o=o||{};const old=NT.inv;NT.inv=o;nbUpd();document.querySelectorAll('.ipop').forEach(e=>{const y=o[e.dataset.k];if(!y||(e.querySelector('#ipa')&&y.st)||(e.querySelector('#ipg')&&y.used))e.remove()});if(f2){f2=0;return}Object.keys(o).forEach(k=>{const x=o[k],p=old[k];if(!p&&!x.st)invPop(k,x.go?1:0);else if(p&&!p.go&&x.go)invPop(k,1)})}));
 NT.un.push(db.col('fr/'+ME.id).on(o=>{NT.fr=o||{};frRemap(NT.fr);window._frDraw&&window._frDraw();window._fpDraw&&window._fpDraw()}));let f3=1;NT.un.push(db.col('rep/'+ME.id).on(o=>{o=o||{};const nw=f3?[]:Object.keys(o).filter(k=>!NT.rep[k]&&!o[k].rd);f3=0;NT.rep=o;nbUpd();nw.forEach(k=>toast('💬 <b>رد من صاحب اللعبة</b>','افتح',notifPanel))}));
 if(isAdmin()){[['c','cm'],['b','fb'],['s','sug']].forEach(([t,p])=>NT.un.push(db.col(p).on(o=>{NT.adm[t]=o||{};nbUpd()})))}
 sentWatch();window.placeTB&&placeTB()}
const _frChk=new Set();async function frRemap(F){for(const k of Object.keys(F)){if(k.length!=25||_frChk.has(k))continue;_frChk.add(k);try{const d=await db.doc('u/'+k).get(),o=d.exists&&d.data();if(o&&o.moved&&o.moved!==ME.id){if(!F[o.moved])await db.doc('fr/'+ME.id+'/'+o.moved).set(Object.assign({},F[k],{n:o.n||F[k].n}));await db.doc('fr/'+ME.id+'/'+k).set(null)}}catch(e){}}}
async function frSend(phRaw){if(!ME)return'login';const raw=String(phRaw||'').trim();let id;if(raw.includes('@')){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw))return'bad';if(ME.em&&raw.toLowerCase()===ME.em.toLowerCase())return'self';let o=null;try{const d=await db.doc('eidx/'+(await emId(raw))).get();o=d.exists&&d.data()}catch(e){return'err'}if(!o||!o.u)return'nouser';id=o.u}else{const p=normPhone(phRaw);if(!/^05\d{8}$/.test(String(phRaw).trim())||!p)return'bad';id=await phId(p);try{const d=await db.doc('u/'+id).get(),o=d.exists&&d.data();if(o&&o.moved)id=o.moved}catch(e){}}if(id===ME.id||id===ME.oid)return'self';if(NT.fr[id])return'already';if(NT.req[id]){await frAccept(id);return'accepted'}await db.doc('freq/'+id+'/'+ME.id).set({n:ME.n,ts:SNOW()});return'sent'}
async function frAccept(fid){const x=NT.req[fid];if(!x)return;await db.doc('fr/'+ME.id+'/'+fid).set({n:x.n,ts:SNOW()});await db.doc('fr/'+fid+'/'+ME.id).set({n:ME.n,ts:SNOW()});await db.doc('freq/'+ME.id+'/'+fid).set(null);try{await db.doc('freq/'+fid+'/'+ME.id).set(null)}catch(e){}}
async function frDecline(fid){await db.doc('freq/'+ME.id+'/'+fid).set(null)}
async function frRemove(fid){await db.doc('fr/'+ME.id+'/'+fid).set(null);try{await db.doc('fr/'+fid+'/'+ME.id).set(null)}catch(e){}}
async function invSend(f,kind,ctx){const id=qid('i');await db.doc('inv/'+f.id+'/'+id).set({from:ME.id,fn:ME.n,kind,title:ctx.title||'',ts:SNOW()});const L=sentL();L.push({id,fid:f.id,n:f.n,kind,ctx,st:'p',ts:SNOW()});sentS(L);sentWatch();return id}
async function invCancel(id){const L=sentL(),x=L.find(z=>z.id===id);if(x){try{await db.doc('inv/'+x.fid+'/'+id).set(null)}catch(e){}}sentS(L.filter(z=>z.id!==id));if(NT.ws[id]){NT.ws[id]();delete NT.ws[id]}}
function sentWatch(){if(!ME||!db)return;sentL().filter(x=>x.st=='p'&&!NT.ws[x.id]).forEach(x=>{NT.ws[x.id]=db.doc('invr/'+x.id).onSnapshot(s=>{const r=s.exists?s.data():null;if(!r)return;const L=sentL(),y=L.find(z=>z.id===x.id);if(!y||y.st!='p')return;y.st=r.ok?'ok':'no';if(r.n)y.n=r.n;sentS(L);NT.ws[x.id]&&NT.ws[x.id]();delete NT.ws[x.id];db.doc('invr/'+x.id).set(null).catch(()=>{});
  toast(r.ok?`✅ <b>${esc(y.n)}</b> قبل الدعوة وانضاف`:`<b>${esc(y.n)}</b> اعتذر عن الدعوة`);invApply(y,!!r.ok)})})}
function invApply(y,ok){if(y.kind=='wheel'&&y.ctx&&y.ctx.sid===SID){TS.pend=(TS.pend||[]).filter(p=>p.id!==y.id);if(ok&&!TS.names.includes(y.n))TS.names.push(y.n);tsave();if(document.body.dataset.pg=='w'&&window._wDraw)window._wDraw()}
 dispatchEvent(new CustomEvent('lh-inv',{detail:{id:y.id,ok,n:y.n}}))}
async function invAnswer(id,ok){const x=NT.inv[id];if(!x)return;await db.doc('invr/'+id).set({ok:ok?1:0,n:ME.n,id:ME.id,ts:SNOW()});if(ok)await db.doc('inv/'+ME.id+'/'+id).set(Object.assign({},x,{st:'ok'}));else await db.doc('inv/'+ME.id+'/'+id).set(null)}
function invPop(k,go){const x=NT.inv[k];if(!x)return;document.querySelectorAll('.ipop[data-k="'+k+'"]').forEach(e=>e.remove());if(go&&[...document.querySelectorAll('.ipop')].some(e=>e.dataset.go==x.go))return;
 const o=shell(`<div class="card ipc" style="max-width:440px;width:100%;margin:auto;text-align:center;padding:28px 22px"><div style="font-size:64px;line-height:1">${go?'🎮':'📩'}</div><h2 style="justify-content:center;font-size:26px;margin:14px 0 6px">${x.kind=='quiz'?'دعوة لتحدي الأسئلة':go?'بدأت المباراة!':'دعوة جديدة'}</h2><p style="font-size:18px;margin:0 0 22px;line-height:1.7"><b>${esc(x.fn)}</b> ${x.kind=='quiz'?'يدعوك تدخل'+(x.title?` «${esc(x.title)}»`:'')+' وينتظرك':go?'بدأ المباراة وينتظرك':'يدعوك '+kindTxt(x)}</p><div class=pcol>${go?`<button class=b id=ipg style="font-size:18px;padding:14px">📱 ${x.kind=='quiz'?'ادخل الجولة':'ادخل المباراة'}</button>`:`<button class=b id=ipa style="font-size:18px;padding:14px">قبول</button><button class="b g" id=ipr>رفض</button>`}<button class="b g" id=iph>إخفاء</button></div></div>`);
 o.classList.add('ipop');o.dataset.k=k;if(go)o.dataset.go=x.go;o.style.zIndex=70;const q=i=>o.querySelector(i),x2=()=>o.remove();
 q('#iph').onclick=x2;if(go)q('#ipg').onclick=()=>{x2();invGo(k)};else{q('#ipa').onclick=async()=>{x2();await invAnswer(k,1);toast(x.kind=='wheel'?'✅ قبلت الدعوة وانضاف اسمك':'✅ قبلت الدعوة، بيجيك تنبيه أول ما تبدأ المباراة')};q('#ipr').onclick=()=>{x2();invAnswer(k,0)}}}
function invGo(id){const x=NT.inv[id];if(!x||!x.go)return;Object.entries(NT.inv).forEach(([j,y])=>{if(y.go==x.go&&!y.used)db.doc('inv/'+ME.id+'/'+j).set(Object.assign({},y,{used:1})).catch(()=>{})});if(NT.panel)NT.panel.remove();location.hash=x.go}
async function invLink(code,teams){if(!ME||!db)return;const L=sentL().filter(x=>x.st=='ok'&&!x.go);for(const x of L){const ti=teams.findIndex(t=>(t.members||String(t.n||'').split(/\s*\+\s*/)).includes(x.n));if(ti<0)continue;try{const d=await db.doc('inv/'+x.fid+'/'+x.id).get();if(d.exists){await db.doc('inv/'+x.fid+'/'+x.id).set(Object.assign({},d.data(),{go:'#g-'+code+'-p-'+ti}));x.go=1}}catch(e){}}const A=sentL();A.forEach(a=>{const b=L.find(z=>z.id===a.id);if(b&&b.go)a.go=1});sentS(A)}
function notifPanel(){if(!ME)return location.hash='login';if(NT.panel)NT.panel.remove();NT.panel=shell('<div class="card ntp" style="max-width:480px;width:100%;margin:auto"></div>');NT.panel.onclick=e=>{if(e.target==NT.panel){NT.panel.remove();NT.panel=null}};panelDraw()}
function panelDraw(){const c=NT.panel&&NT.panel.querySelector('.ntp');if(!c)return;const R=Object.entries(NT.req),I=Object.entries(NT.inv).sort((a,b)=>(b[1].ts||0)-(a[1].ts||0));
 c.innerHTML=`<div class=row style="justify-content:space-between;margin-bottom:6px"><h2 style="margin:0">🔔 الإشعارات</h2><button class="b g sm" id=ntx style="flex:none;width:auto">✕</button></div>
 ${R.length?`<div class=ntl>طلبات الصداقة</div>`+R.map(([k,x])=>`<div class=nti><div><b>${esc(x.n)}</b><div class=mut>يبغى يضيفك صديق</div></div><div class=mqa><button class="b sm" data-fa="${k}">قبول</button><button class="b g sm" data-fd="${k}">رفض</button></div></div>`).join(''):''}
 ${I.length?`<div class=ntl>الدعوات</div>`+I.map(([k,x])=>`<div class=nti><div style="min-width:0"><b>${esc(x.fn)}</b><div class=mut>يدعوك ${kindTxt(x)}</div>${x.st&&!x.go?`<div class="mut nst">✅ قبلت · ${x.kind=='wheel'?'انضاف اسمك':'بانتظار بداية المباراة'}</div>`:''}</div><div class=mqa>${!x.st?`<button class="b sm" data-ia="${k}">قبول</button><button class="b g sm" data-id="${k}">رفض</button>`:x.go?`<button class="b sm" data-ig="${k}">📱 ادخل</button><button class="b g sm" data-ix="${k}">✕</button>`:`<button class="b g sm" data-ix="${k}">✕</button>`}</div></div>`).join(''):''}
 ${(()=>{const P=Object.entries(NT.rep||{}).filter(([k,x])=>x&&x.t).sort((a,b)=>(b[1].ts||0)-(a[1].ts||0));return P.length?`<div class=ntl>ردود صاحب اللعبة</div>`+P.map(([k,x])=>`<div class="nti nrep${x.rd?'':' nnew'}"><div style="min-width:0"><div class=mut style="font-size:13px">${x.re?'على: «'+esc(String(x.re).slice(0,80))+'»':''}</div><div style="white-space:pre-wrap">${esc(x.t)}</div></div><div class=mqa>${x.rd?'':`<button class="b sm" data-rr="${k}">تم</button>`}<button class="b g sm" data-rx="${k}">✕</button></div></div>`).join(''):''})()}
 ${admBlock()}
 ${!R.length&&!I.length&&!admCount()&&!Object.keys(NT.rep||{}).length?'<p class=mut style="text-align:center;margin:18px 0">ما فيه إشعارات للحين</p>':''}
 <a href="#login" class="b g" id=ntf style="width:100%;margin-top:10px">👥 أصدقائي وإضافة صديق</a>`;
 c.querySelector('#ntx').onclick=()=>{NT.panel.remove();NT.panel=null};c.querySelector('#ntf').onclick=()=>{NT.panel.remove();NT.panel=null};
 const on=(a,f)=>c.querySelectorAll(`[${a}]`).forEach(b=>b.onclick=async()=>{b.disabled=true;try{await f(b.getAttribute(a))}catch(e){b.disabled=false}});
 on('data-rr',k=>db.doc('rep/'+ME.id+'/'+k).set(Object.assign({},NT.rep[k],{rd:1})));on('data-rx',k=>db.doc('rep/'+ME.id+'/'+k).set(null));on('data-fa',frAccept);on('data-fd',frDecline);on('data-ia',k=>invAnswer(k,1));on('data-id',k=>invAnswer(k,0));on('data-ig',k=>invGo(k));on('data-ix',k=>db.doc('inv/'+ME.id+'/'+k).set(null));
 c.querySelectorAll('[data-adm]').forEach(a=>a.onclick=e=>{const t=a.dataset.adm;try{sessionStorage.setItem('lh_adm_tab',t)}catch(x){}NT.panel.remove();NT.panel=null;if(location.hash=='#adm'){e.preventDefault();window._admTab&&window._admTab(t)}})}
function friendPick(title,onPick,taken){if(!ME){const o=shell(`<div class=card style="max-width:420px;width:100%;margin:auto;text-align:center"><h2 style="justify-content:center">👥 الأصدقاء</h2><p class=mut>عشان تدعو أصدقائك لازم تدخل بحساب قوقل.</p><div class=pcol><a href="#login" class=b id=fpl>تسجيل الدخول</a><button class="b g" id=fpx>إلغاء</button></div></div>`);o.querySelector('#fpx').onclick=()=>o.remove();o.querySelector('#fpl').onclick=()=>o.remove();return}
 let addOn=false;const sent=new Set(),o=shell('<div class="card fpk" style="max-width:440px;width:100%;margin:auto"></div>'),c=o.querySelector('.fpk');o.onclick=e=>{if(e.target==o)o.remove()};
 const draw=()=>{const F=Object.entries(NT.fr).sort((a,b)=>String(a[1].n).localeCompare(String(b[1].n),'ar')),tk=new Set((taken||(()=>[]))());
  c.innerHTML=`<h2>👥 ${esc(title)}</h2><p class=mut style="margin-top:-6px">الصديق يجيه إشعار، وإذا قبل ينضاف اسمه لحاله.</p>${F.length?F.map(([id,f])=>{const dn=sent.has(id)||tk.has(f.n);return`<div class=nti><b>${esc(f.n)}</b><button class="b sm${dn?' g':''}" data-fp="${id}" ${dn?'disabled':''}>${sent.has(id)?'✓ انرسلت':tk.has(f.n)?'موجود':'دعوة'}</button></div>`}).join(''):`<p class=mut style="text-align:center;margin:16px 0">ما عندك أصدقاء للحين.</p>`}<div class="fpadd${addOn?' on':''}"><div><input id=fpph type=email inputmode=email autocomplete=off dir=ltr placeholder="إيميل قوقل حقه"><button class=b id=fpsd>📨 دعوة صديق</button><div id=fpm class=mqr></div></div></div><div class=pcol style="margin-top:14px"><button class=b id=fpx>تم</button>${addOn?'':'<button type=button class="b g" id=fpa>＋ إضافة صديق جديد</button>'}</div>`;
  c.querySelector('#fpx').onclick=()=>o.remove();const fa=c.querySelector('#fpa');if(fa)fa.onclick=()=>{addOn=true;draw();const fd=c.querySelector('.fpadd');fd.classList.remove('on');void fd.offsetHeight;requestAnimationFrame(()=>fd.classList.add('on'));setTimeout(()=>{const i=c.querySelector('#fpph');i&&i.focus()},260)};
  const ph=c.querySelector('#fpph'),sd=c.querySelector('#fpsd'),fm=c.querySelector('#fpm');const snd=async()=>{fm.textContent='…';sd.disabled=true;const r=await frSend(ph.value).catch(()=>'err');sd.disabled=false;fm.innerHTML={sent:'✅ انرسل طلب الصداقة. أول ما يقبل يطلع هنا وتقدر تدعوه.',bad:'❌ اكتب إيميل صحيح، أو رقم جوال يبدأ بـ 05',nouser:'ما لقيت أحد بهذا الإيميل. لازم يدخل اللعبة بحساب قوقل مرة وحدة على الأقل',self:'هذا أنت 🙂',already:'هو صديقك أصلاً، تلقاه فوق',accepted:'✅ صرتوا أصدقاء، تلقاه فوق',err:'❌ ما قدرت أرسل، تأكد من النت',login:'سجّل دخول أول'}[r]||'';if(r=='sent'||r=='accepted')ph.value=''};sd.onclick=snd;ph.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();snd()}};
  c.querySelectorAll('[data-fp]').forEach(b=>b.onclick=async()=>{b.disabled=true;const id=b.dataset.fp;sent.add(id);await onPick({id,n:NT.fr[id].n});draw()})};
 window._fpDraw=()=>{if(c.isConnected)draw()};draw()}
function friendsCard(){if(!ME)return'';return`<div class="card lgc frc" style="text-align:start"><h2>👥 الأصدقاء</h2><p class=mut style="margin-top:-6px">تضيفه بإيميل قوقل حقه. ما يشوف أي شي عنك إلا بعد ما يقبل، وبعدها تقدر تدعوه للجلسات والعجلة.</p>
 <div class=row style="flex-wrap:nowrap"><input id=frp type=email inputmode=email autocomplete=off dir=ltr placeholder="إيميل قوقل حقه" style="margin:0;flex:1"><button class=b id=frs style="flex:none">إرسال طلب</button></div><div id=frm class=mqr></div><div id=frl style="margin-top:10px"></div></div>`}
function friendsBind(){const p=$('#frp');if(!p)return;p.oninput=()=>{if(/[@a-z]/i.test(p.value))return;let v=p.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');if(/^(00)?9665/.test(v))v='0'+v.replace(/^(00)?966/,'');else if(/^5/.test(v))v='0'+v;p.value=v.slice(0,10)};
 const go=async()=>{const m=$('#frm');m.textContent='…';const r=await frSend(p.value).catch(()=>'err');m.innerHTML={sent:'✅ انرسل الطلب ويوصله إشعار.',bad:'❌ اكتب إيميل صحيح، أو رقم جوال يبدأ بـ 05',nouser:'ما لقيت أحد بهذا الإيميل. لازم يدخل اللعبة بحساب قوقل مرة وحدة على الأقل',self:'هذا أنت 🙂',already:'هو صديقك أصلاً',accepted:'✅ كان مرسل لك طلب، وصرتوا أصدقاء',err:'❌ ما قدرت أرسل، تأكد من النت',login:'سجّل دخول أول'}[r]||'';if(r=='sent'||r=='accepted')p.value=''};
 $('#frs').onclick=go;p.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();go()}};
 const L=()=>{const e=$('#frl');if(!e)return;const F=Object.entries(NT.fr);e.innerHTML=F.length?`<div class=ntl>أصدقائي (${F.length})</div>`+F.map(([id,f])=>`<div class=nti><b>${esc(f.n)}</b><button class="b g sm" data-fr="${id}">حذف</button></div>`).join(''):'<p class=mut style="margin:0">ما عندك أصدقاء للحين.</p>';e.querySelectorAll('[data-fr]').forEach(b=>b.onclick=()=>dblTap(b,'متأكد؟',()=>frRemove(b.dataset.fr)))};
 window._frDraw=L;L()}

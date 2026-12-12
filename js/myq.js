/* لعبة الحروف — أسئلتي + لوحة المراجعة */

function myqPage(){let ed=null,fd=null,warn=null,wk=null,tut=false,rep='',old=null;
 const rd=()=>({l:$('#ml').value,q:$('#mq').value,a:$('#ma').value,h:$('#mh').value});
 const draw=()=>{const L=myQ(),E=ed?L.find(x=>x.id===ed):null,F=fd||(E?{l:E.l||'',q:E.q,a:E.a.join('، '),h:E.h||''}:{l:'',q:'',a:'',h:''}),by={};L.forEach(x=>(by[x.l||'']=by[x.l||'']||[]).push(x));
  const keys=LET.filter(l=>by[l]).concat(by['']?['']:[]),adm=isAdmin();
  app.innerHTML=`<div class=hd><a href="#"><button class="b g">← القائمة</button></a><h1>📝 أسئلتي</h1></div>
  <p class=mut style="margin:0 0 14px">${ME?'أسئلتك محفوظة في حسابك.':'أسئلتك محفوظة على هذا الجهاز (<a href="#login">سجّل دخول</a> عشان تلقاها في أي جهاز).'} وقبل أي جلسة تختار: أسئلة اللعبة، أو تخلطها بأسئلتك، أو أسئلتك بس.</p>
  ${old&&old.length?`<div class="card mqo"><b>لقيت ${old.length} سؤال من صفحة «إدارة الأسئلة» القديمة</b><div class=row style="margin-top:8px"><button class="b sm" id=moi>استيرادها لأسئلتي</button><button class="b g sm" id=mon>تجاهل</button></div></div>`:''}
  <div class=mqg><div class=card id=mqf><h2>${E?'✏️ تعديل سؤال':'➕ إضافة سؤال'}</h2>
   <div class="row qadd" style="flex-wrap:nowrap;align-items:flex-start"><div style="width:104px;flex:none">الحرف<select id=ml><option value="">بدون</option>${LET.map(l=>`<option ${F.l==l?'selected':''}>${l}</option>`).join('')}</select></div><div style="flex:1;min-width:0">السؤال<input id=mq autocomplete=off placeholder="ما الحشرة التي تمتص الدم؟" value="${esc(F.q)}"></div></div>
   الإجابات المقبولة <span class=mut>(افصل بينها بفاصلة)</span><input id=ma autocomplete=off placeholder="بعوضة، بعوض" value="${esc(F.a)}">
   تلميح <span class=mut>(اختياري)</span><input id=mh autocomplete=off value="${esc(F.h)}">
   <div class=mut style="font-size:12px;margin:-4px 0 10px">بدون حرف يعني السؤال يطلع في تحدي الأسئلة بس. وما تحتاج تكتب «سؤال تبدأ إجابته بحرف…»، تنضاف لحالها.</div>
   ${warn?`<div class=mqw>${warn}</div>`:''}
   <div class=row><button class=b id=msv style="flex:1">${E?'حفظ التعديل':'إضافة'}</button>${E?'<button class="b g" id=mcx>إلغاء</button>':''}</div></div>
  <div class=card><h2>📂 رفع ملف JSON</h2><div class=mut style="margin-bottom:8px">الأسئلة اللي في الملف تنضاف على أسئلتك، والمكرر ما ينضاف.</div><input type=file id=mjf accept=".json,application/json">${rep?`<div class=mqr>${rep}</div>`:''}
   <div class=row style="margin-top:6px"><button class="b g sm" id=mtut>📖 ${tut?'إخفاء الشرح':'طريقة كتابة الملف'}</button><button class="b g sm" id=mex>⬇ نزّل مثال</button>${L.length?'<button class="b g sm" id=mexp>⬇ تصدير أسئلتي</button>':''}</div>
   ${tut?`<div class=mtut><p>الملف قائمة أسئلة، وكل سؤال فيه:</p><ul><li><code>id</code> رقم السؤال <span class=mut>(اختياري)</span></li><li><code>q</code> السؤال</li><li><code>a</code> الإجابات المقبولة، أكثر من وحدة عشان الكتابات المختلفة</li><li><code>l</code> الحرف اللي تبدأ فيه الإجابة <span class=mut>(اختياري، بدونه يطلع في تحدي الأسئلة بس)</span></li><li><code>h</code> تلميح <span class=mut>(اختياري)</span></li></ul><pre dir=ltr>${esc(JSON.stringify(MYQ_EX,null,1))}</pre><p class=mut>هذي نفس صيغة ملف <code>questions.json</code> حق اللعبة، فتقدر تنسخ منه وتعدّل. و<code>id</code> اختياري، ولو كتبت «سؤال تبدأ إجابته بحرف الـ(…):» في بداية السؤال تنشال لحالها لأن اللعبة تضيفها.</p></div>`:''}</div></div>
  <div class=card><div class="row mqh"><h2 style="margin:0;flex:1">أسئلتي (${L.length})</h2>${L.length?`<input id=mfl placeholder="بحث" autocomplete=off><button class="b g sm" id=msa>💡 اقترح الكل للعبة</button><button class="b g sm" id=mda>حذف الكل</button>`:''}</div>
   ${L.length?keys.map(l=>`<div class=mqk><span class=l>${l||'بدون حرف'}</span>${by[l].map(x=>`<div class="ql mqi" data-t="${esc(nm(x.q+' '+x.a.join(' ')))}"><div style="min-width:0"><div>${esc(x.q)}</div><div class=mut>${esc(x.a.join('، '))}${x.h?' · 💡 '+esc(x.h):''}</div></div><div class=mqa><button class="b g sm" data-me="${x.id}" title="تعديل">✏️</button><button class="b g sm" data-ms="${x.id}" ${x.sg?'disabled':''}>${x.sg?'✓ انقترح':'💡 اقترح'}</button><button class="b g sm" data-md="${x.id}" title="حذف">✕</button></div></div>`).join('')}</div>`).join(''):'<p class=mut style="margin:10px 0 0">ما أضفت أسئلة للحين. ابدأ من النموذج فوق أو ارفع ملف.</p>'}</div>
  ${adm?'<p style="text-align:center"><a href="#adm" class=mut>🛡 لوحة التحكم</a></p>':''}`;
  const keep=()=>{fd=rd();draw()};
  $('#msv').onclick=()=>{const v=rd(),l=v.l,q=qStrip(v.q.trim()),a=v.a.split(/[,،]/).map(x=>x.trim()).filter(Boolean),h=v.h.trim();
   if(!q||!a.length){warn='اكتب السؤال وإجابة وحدة على الأقل';return keep()}
   const L=myQ(),k=JSON.stringify([l,q,a,h]);
   if(L.some(x=>x.id!==ed&&nm(x.q)==nm(q))){warn='هذا السؤال موجود عندك من قبل';return keep()}
   if(!startsL(a,l)&&wk!==k){warn=`ولا إجابة تبدأ بحرف «${l}». إذا متأكد اضغط ${ed?'حفظ':'إضافة'} مرة ثانية`;wk=k;return keep()}
   if(ed){const x=L.find(x=>x.id===ed);if(x)Object.assign(x,{l,q,a,h,sg:0})}else L.unshift({id:qid(),l,q,a,h});
   if(myQSave(L)){ed=null;fd=null;warn=null;wk=null;draw();const f=$('#mq');f&&f.focus()}};
  $('#mq').onkeydown=$('#ma').onkeydown=$('#mh').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('#msv').click()}};
  const cx=$('#mcx');if(cx)cx.onclick=()=>{ed=null;fd=null;warn=null;draw()};
  $('#mtut').onclick=()=>{fd=rd();tut=!tut;draw()};$('#mex').onclick=()=>dlJson('example-questions.json',MYQ_EX);
  const ex=$('#mexp');if(ex)ex.onclick=()=>dlJson('my-questions.json',myQ().map((x,i)=>{const o={id:'m'+(i+1)};if(x.l)o.l=x.l;o.q=x.q;o.a=x.a;if(x.h)o.h=x.h;return o}));
  $('#mjf').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader;r.onload=()=>{fd=rd();let P;try{P=parseMyJson(JSON.parse(r.result))}catch(err){rep='❌ الملف مو JSON صحيح. افتح «طريقة كتابة الملف» وقارنه بالمثال';return draw()}
    if(!P.length){rep='❌ ما لقيت أسئلة صالحة في الملف. كل سؤال لازم يكون فيه q و a';return draw()}
    const L=myQ(),seen=new Set(L.map(x=>nm(x.q)));let add=0,dup=0;P.forEach(x=>{const k=nm(x.q);if(seen.has(k)){dup++;return}seen.add(k);L.push({id:qid(),...x});add++});
    if(myQSave(L))rep=`✅ انضاف ${add} سؤال${dup?` · ${dup} مكرر ما انضاف`:''}`;draw()};r.readAsText(f,'utf-8')};
  const fl=$('#mfl');if(fl)fl.oninput=()=>{const t=nm(fl.value);document.querySelectorAll('.mqi').forEach(r=>r.style.display=!t||r.dataset.t.includes(t)?'':'none');document.querySelectorAll('.mqk').forEach(g=>g.style.display=[...g.querySelectorAll('.mqi')].some(r=>r.style.display!='none')?'':'none')};
  document.querySelectorAll('[data-me]').forEach(b=>b.onclick=()=>{ed=b.dataset.me;fd=null;warn=null;wk=null;draw();$('#mqf').scrollIntoView({behavior:'smooth',block:'start'});$('#mq').focus()});
  document.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>dblTap(b,'متأكد؟',()=>{fd=rd();if(ed===b.dataset.md){ed=null;fd=null}myQSave(myQ().filter(x=>x.id!==b.dataset.md));draw()}));
  const sug=async xs=>{if(!db)return alert('الاقتراح يحتاج اتصال بقاعدة البيانات');fd=rd();const L=myQ();for(const x of xs){await db.doc('sug/'+x.id).set({l:x.l||'',q:x.q,a:x.a,h:x.h||'',ts:SNOW()});const y=L.find(z=>z.id===x.id);if(y)y.sg=1}myQSave(L);draw()};
  document.querySelectorAll('[data-ms]').forEach(b=>b.onclick=()=>{b.disabled=true;sug(myQ().filter(x=>x.id===b.dataset.ms))});
  const sa=$('#msa');if(sa)sa.onclick=()=>{const xs=myQ().filter(x=>!x.sg);if(!xs.length){sa.textContent='كلها مقترحة ✓';return}sa.disabled=true;sug(xs)};
  const da=$('#mda');if(da)da.onclick=()=>dblTap(da,'اضغط مرة ثانية لحذف الكل',()=>{myQSave([]);ed=null;fd=null;draw()});
  const oi=$('#moi');if(oi){oi.onclick=()=>{const L=myQ(),seen=new Set(L.map(x=>nm(x.q)));let n=0;old.forEach(x=>{const q=qStrip(x.q||'');if(!q||!x.a||seen.has(nm(q)))return;seen.add(nm(q));L.push({id:qid(),l:normL(x.l),q,a:x.a,h:x.h||''});n++});myQSave(L);try{localStorage.setItem('lh_bkimp','1')}catch(e){}old=null;rep=`✅ استوردت ${n} سؤال من الصفحة القديمة`;draw()};$('#mon').onclick=()=>{try{localStorage.setItem('lh_bkimp','1')}catch(e){}old=null;draw()}}};
 draw();
 if(db)(async()=>{try{if(localStorage.getItem('lh_bkimp'))return;const d=await db.doc('bank/main').get(),m=d.exists&&d.data()&&d.data().mine;if(Array.isArray(m)&&m.length&&document.body.dataset.pg=='m'){old=m;fd=$('#mq')?rd():fd;draw()}}catch(e){}})()}
/* ===== لوحة المراجعة (للمشرف): الاقتراحات + ملف أسئلة اللعبة ===== */
function admPage(){
 if(!isAdmin()){app.innerHTML=`<div class=hd><a href="#"><button class="b g">← القائمة</button></a><h1>🛡 لوحة التحكم</h1></div><div class=card style="text-align:center"><div class=big>🔒</div><div class=q>هذي الصفحة للمشرف بس</div><div class=mut style="margin:8px 0 14px">سجّل دخول بحساب المشرف عشان تفتحها</div><a href="#login" class=b>👤 تسجيل الدخول</a></div>`;return}
 let tab='q',SG={},AP=[],QF=null,US={},CF={},ED={},edI=null,msg='',L='',srch='',lim=150,BASEQ=[],ld=false,gh='';
 const SKN=[['brutal','نيو بروتال'],['hive','خلية النحل'],['aurora','الشفق'],['tiles','قطع الحروف'],['rakaya','ركايا']],CLR=['#35A875','#3E8FD6','#D6823E','#B05FD1','#D65F7A','#C9A227','#2FB0B8','#7B8BE0','#8EB83A','#D6674A'];
 const fmt=t=>{try{return new Date(t).toLocaleDateString('ar-SA',{year:'numeric',month:'short',day:'numeric'})}catch(e){return''}};
 const all=()=>BASEQ.filter(x=>!(ED[x.id]&&ED[x.id].del)).map(x=>Object.assign({src:'b'},x,ED[x.id]||{},{ed:!!ED[x.id]})).concat(AP.map((x,i)=>Object.assign({src:'a',ai:i},x)));
 const pend=()=>Object.keys(ED).length+AP.length;
 function body(){
  if(tab=='q'){const A=all(),cnt={};A.forEach(x=>{const l=normL(x.l)||'';cnt[l]=(cnt[l]||0)+1});const s=nm(srch);let F=A.filter(x=>(!L||normL(x.l)==L)&&(!s||nm(x.q).includes(s)||(x.a||[]).some(a=>nm(a).includes(s))));const n=F.length;F=F.slice(0,lim);
   return`<div class=card><h2>➕ إضافة سؤال للعبة</h2><div class="row qadd" style="flex-wrap:nowrap"><label style="width:84px">الحرف<select id=al>${LET.map(l=>`<option ${l==L?'selected':''}>${l}</option>`).join('')}</select></label><label style="flex:1">السؤال<input id=aq placeholder="لباس أبيض طويل يلبسه الرجال"></label></div><label>الإجابات المقبولة (افصل بينها بفاصلة)<input id=aa placeholder="ثوب، الثوب، ثياب"></label><label>تلميح (اختياري)<input id=ah placeholder="تشبه: …"></label><button class=b id=aadd>إضافة</button>${msg?`<div class=mqr>${msg}</div>`:''}</div>
   <div class=card><div class="row mqh" style="flex-wrap:wrap;gap:8px"><h2 style="margin:0;flex:1">📚 كل الأسئلة <span class=mut>(${A.length})</span></h2><input id=asr placeholder="ابحث في الأسئلة أو الإجابات" value="${esc(srch)}" style="max-width:280px;margin:0"></div>
   <div class=admL><button class="${L?'':'on'}" data-l="">الكل</button>${LET.map(l=>`<button class="${L==l?'on':''}" data-l="${l}">${l}<small>${cnt[l]||0}</small></button>`).join('')}</div>
   <div class=mut style="margin:6px 0">${n} سؤال${n>lim?' · يظهر أول '+lim:''}</div>
   ${F.map(x=>{const k=x.src=='a'?'a'+x.ai:'b'+x.id;if(edI===k)return`<div class="ql mqi admEd"><div style="flex:1;min-width:0"><div class=row style="flex-wrap:nowrap;gap:8px"><select id=el style="width:70px;margin:0">${LET.map(l=>`<option ${l==normL(x.l)?'selected':''}>${l}</option>`).join('')}</select><input id=eq value="${esc(qStrip(x.q))}" style="margin:0;flex:1"></div><input id=ea value="${esc((x.a||[]).join('، '))}" placeholder="الإجابات، افصل بفاصلة"><input id=eh value="${esc(x.h||'')}" placeholder="تلميح (اختياري)"><div class=row style="gap:6px"><button class="b sm" data-sv="${k}">حفظ</button><button class="b g sm" id=ecx>إلغاء</button></div></div></div>`;
   return`<div class="ql mqi"><div style="min-width:0"><div><span class="l sm">${x.l||'—'}</span> ${esc(qStrip(x.q))} ${x.src=='a'?'<span class="pill admTag">مضاف</span>':x.ed?'<span class="pill admTag">معدّل</span>':''}</div><div class=mut>${esc((x.a||[]).join('، '))}${x.h?' · 💡 '+esc(x.h):''}</div></div><div class=mqa><button class="b g sm" data-ed="${k}" title="تعديل">✏️</button><button class="b g sm" data-del="${k}">حذف</button></div></div>`}).join('')}${n>lim?'<button class="b g" id=amore style="width:100%">عرض المزيد</button>':''}${!ld?'<p class=mut>جاري تحميل الأسئلة…</p>':''}</div>`}
  if(tab=='s'){const ks=Object.keys(SG).filter(k=>SG[k]&&SG[k].q).sort((a,b)=>(SG[b].ts||0)-(SG[a].ts||0));
   return`<div class=card><h2>💡 طلبات إضافة أسئلة (${ks.length})</h2><div class=mut style="margin-bottom:8px">يوصلك هنا كل سؤال يقترحه أحد من صفحة «أسئلتي». لو قبلته ينضاف للعبة عند الكل.</div>${ks.length?ks.map(k=>{const x=SG[k];return`<div class="ql mqi"><div style="min-width:0"><div><span class="l sm">${x.l||'—'}</span> ${esc(x.q)}</div><div class=mut>${esc((x.a||[]).join('، '))}${x.h?' · 💡 '+esc(x.h):''}${x.ts?' · '+fmt(x.ts):''}</div>${x.l&&!startsL(x.a||[],x.l)?'<div class=mqw style="margin:4px 0 0">ولا إجابة تبدأ بالحرف</div>':''}</div><div class=mqa><button class="b sm" data-ok="${esc(k)}">✅ قبول</button><button class="b r sm" data-no="${esc(k)}">✕ رفض</button></div></div>`}).join(''):'<p class=mut style="margin:0">ما فيه طلبات جديدة.</p>'}</div>`}
  if(tab=='u'){const ks=Object.keys(US).filter(k=>US[k]&&US[k].n).sort((a,b)=>(US[b].ts||0)-(US[a].ts||0));
   return`<div class=card><h2>👥 المستخدمين (${ks.length})</h2><div class=mut style="margin-bottom:8px">كل اللي سجّلوا دخول برقم جوال. يظهر آخر ٤ أرقام بس.</div><div class=admU>${ks.map(k=>{const u=US[k];return`<div class="ql mqi"><div style="min-width:0"><div><b>${esc(u.n)}</b> <span class=mut dir=ltr>••••${esc(u.p4||'')}</span>${k===ADM_ID?' <span class="pill admTag">مشرف</span>':''}</div><div class=mut>سجّل ${fmt(u.c)} · آخر دخول ${fmt(u.ts)}</div></div></div>`}).join('')||'<p class=mut>ما فيه مستخدمين للحين.</p>'}</div></div>`}
  if(tab=='t'){const sk=CF.sk||'brutal',ac=(CF.acc||'').toLowerCase();
   return`<div class=card><h2>🎨 المظهر الافتراضي للعبة</h2><div class=mut style="margin-bottom:10px">هذا اللي يشوفه أي أحد يفتح اللعبة لأول مرة. اللي اختار ثيم أو لون بنفسه من الإعدادات يبقى على اختياره.</div><div class=stl>الثيم الافتراضي</div><div class="skg admSk">${SKN.map(k=>`<button type=button data-dsk=${k[0]} class="${sk==k[0]?'on':''}"><i class=k-${k[0]}></i>${k[1]}</button>`).join('')}</div><div class=stl>اللون الافتراضي</div><div class="sw admSw">${CLR.map(c=>`<i data-dc="${c}" class="${(ac||CLR[0].toLowerCase())==c.toLowerCase()?'on':''}" style="background:${c}" role=button aria-label="${c}"></i>`).join('')}</div><label class=stc style="margin-top:10px">🎨 لون مخصص <input type=color id=dcc value="${CF.acc||CLR[0]}"></label>${msg?`<div class=mqr>${msg}</div>`:''}</div>`}
  const qn=QF?parseQuestionsJson(QF).length:0;
  return`<div class=card><h2>⬆ حفظ التعديلات في questions.json</h2><div class=mut style="margin-bottom:8px">التعديلات والإضافات تشتغل في اللعبة على طول. هنا تكتبها داخل ملف <b>questions.json</b> في GitHub عشان تصير جزء من الملف نفسه. عندك الحين <b>${pend()}</b> تعديل/إضافة ما انحفظت في الملف.</div>${gh?'<div class=mut>✅ مفتاح GitHub محفوظ في هذا الجهاز</div>':`<label>مفتاح GitHub (Personal access token بصلاحية Contents)<input id=ght type=password autocomplete=off dir=ltr placeholder="github_pat_…"></label>`}<div class=row style="gap:8px;margin-top:8px"><button class=b id=ghs ${pend()?'':'disabled'}>⬆ احفظ في questions.json</button>${gh?'<button class="b g sm" id=ghx>نسيان المفتاح</button>':''}</div>${msg?`<div class=mqr>${msg}</div>`:''}</div>
  <div class=card><h2>📂 ملف أسئلة اللعبة</h2><div class=mut style="margin-bottom:8px">المصدر الحالي: <b>${QF?`ملف مرفوع من هنا (${qn} سؤال)`:'questions.json من الموقع'}</b>. لو رفعت ملف هنا يستبدل أسئلة اللعبة عند الكل.</div><input type=file id=qff accept=".json,application/json">${QF?'<button class="b g" id=qfr>↩ رجوع لـ questions.json</button>':''}${AP.length?'<button class="b g" id=apx style="margin-top:8px">⬇ تصدير الأسئلة المضافة JSON</button>':''}</div>`}
 function draw(){if(document.body.dataset.pg!='adm')return;const nS=Object.keys(SG).filter(k=>SG[k]&&SG[k].q).length,nU=Object.keys(US).filter(k=>US[k]&&US[k].n).length;
  app.innerHTML=`<div class=hd><a href="#"><button class="b g">← القائمة</button></a><h1>🛡 لوحة التحكم</h1></div><div class="seg admT">${[['q','الأسئلة'],['s','الطلبات'+(nS?' · '+nS:'')],['u','المستخدمين'+(nU?' · '+nU:'')],['t','المظهر'],['f','ملف الأسئلة']].map(([k,t])=>`<button data-t=${k} class="${tab==k?'on':''}">${t}</button>`).join('')}</div>${body()}`;bind()}
 function bind(){
  document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;msg='';draw()});
  document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{L=b.dataset.l;lim=150;draw()});
  const sr=$('#asr');if(sr){sr.oninput=()=>{srch=sr.value;lim=150;clearTimeout(sr._t);sr._t=setTimeout(()=>{const p=sr.selectionStart;draw();const n=$('#asr');n.focus();n.setSelectionRange(p,p)},250)}}
  const mo=$('#amore');if(mo)mo.onclick=()=>{lim+=300;draw()};
  const ad=$('#aadd');if(ad)ad.onclick=async()=>{const l=$('#al').value,q=qStrip(($('#aq').value||'').trim()),a=($('#aa').value||'').split(/[|,،]/).map(x=>x.trim()).filter(Boolean),h=($('#ah').value||'').trim();if(!q||!a.length){msg='❌ اكتب السؤال وإجابة وحدة على الأقل';return draw()}if(!startsL(a,l)&&ad.dataset.w!=q){ad.dataset.w=q;msg='⚠️ ولا إجابة تبدأ بحرف «'+l+'». اضغط إضافة مرة ثانية لو متأكد';return draw()}
   ad.disabled=true;AP=AP.concat([{id:qid('p'),l,q,a,h}]);await db.doc('bank/approved').set({list:AP});msg='✅ انضاف السؤال للعبة';L=l;draw()};
  document.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>{edI=b.dataset.ed;msg='';draw();const e=$('#eq');e&&e.focus()});
  const ecx=$('#ecx');if(ecx)ecx.onclick=()=>{edI=null;draw()};
  document.querySelectorAll('[data-sv]').forEach(b=>b.onclick=async()=>{const k=b.dataset.sv,l=$('#el').value,q=qStrip(($('#eq').value||'').trim()),a=($('#ea').value||'').split(/[|,،]/).map(x=>x.trim()).filter(Boolean),h=($('#eh').value||'').trim();if(!q||!a.length)return;b.disabled=true;
   if(k[0]=='a'){const i=+k.slice(1);AP=AP.map((x,j)=>j==i?Object.assign({},x,{l,q,a,h}):x);await db.doc('bank/approved').set({list:AP})}else{ED=Object.assign({},ED,{[k.slice(1)]:{l,q,a,h}});await db.doc('bank/edits').set(ED)}edI=null;msg='';draw()});
  document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>dblTap(b,'متأكد؟',async()=>{const k=b.dataset.del;if(k[0]=='a'){const i=+k.slice(1);AP=AP.filter((_,j)=>j!=i);await db.doc('bank/approved').set({list:AP})}else{ED=Object.assign({},ED,{[k.slice(1)]:{del:1}});await db.doc('bank/edits').set(ED)}draw()}));
  const ght=$('#ght');if(ght)ght.onchange=()=>{gh=ght.value.trim();try{localStorage.setItem('lh_ghtok',gh)}catch(e){}draw()};
  const ghx=$('#ghx');if(ghx)ghx.onclick=()=>{gh='';try{localStorage.removeItem('lh_ghtok')}catch(e){}draw()};
  const ghs=$('#ghs');if(ghs)ghs.onclick=async()=>{if(!gh){msg='❌ حط مفتاح GitHub أول';return draw()}ghs.disabled=true;ghs.textContent='⏳ جاري الحفظ…';try{await ghSave();msg='✅ انحفظت التعديلات في questions.json. الموقع يتحدّث خلال دقيقة أو دقيقتين';}catch(e){msg='❌ ما قدرت أحفظ: '+esc(e.message||'')}draw()};
  document.querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{b.disabled=true;const k=b.dataset.ok,x=SG[k];if(!x)return;AP=AP.concat([{id:qid('p'),l:normL(x.l),q:qStrip(x.q),a:x.a||[],h:x.h||''}]);await db.doc('bank/approved').set({list:AP});await db.doc('sug/'+k).set(null)});
  document.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>dblTap(b,'متأكد؟',async()=>{await db.doc('sug/'+b.dataset.no).set(null)}));
  const setCF=async o=>{CF=Object.assign({},CF,o);await db.doc('cfg/main').set(CF);try{if(CF.sk)localStorage.setItem('lh_skin_def',CF.sk);if(CF.acc)localStorage.setItem('lh_acc_def',CF.acc)}catch(e){}msg='✅ انحفظ المظهر الافتراضي';draw()};
  document.querySelectorAll('[data-dsk]').forEach(b=>b.onclick=()=>setCF({sk:b.dataset.dsk}));
  document.querySelectorAll('[data-dc]').forEach(b=>b.onclick=()=>setCF({acc:b.dataset.dc}));
  const dc=$('#dcc');if(dc)dc.onchange=()=>setCF({acc:dc.value});
  const apx=$('#apx');if(apx)apx.onclick=()=>dlJson('added-questions.json',AP.map(x=>{const o={q:x.q,a:x.a};if(x.l)o.l=x.l;if(x.h)o.h=x.h;return o}));
  const qff=$('#qff');if(qff)qff.onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader;r.onload=async()=>{try{const P=parseQuestionsJson(JSON.parse(r.result));if(!P.length){msg='❌ الملف ما فيه أسئلة صالحة';return draw()}const o={};P.forEach(x=>(o[x.l]=o[x.l]||[]).push(x.h?{q:qStrip(x.q),a:x.a,h:x.h}:{q:qStrip(x.q),a:x.a}));await db.doc('qfile/main').set(o);QF=o;msg='✅ تم تحديث أسئلة اللعبة: '+P.length+' سؤال';draw()}catch(err){msg='❌ تأكد إن الملف JSON صحيح وإن النت شغّال';draw()}};r.readAsText(f,'utf-8')};
  const qfr=$('#qfr');if(qfr)qfr.onclick=()=>dblTap(qfr,'متأكد؟ اضغط مرة ثانية',async()=>{await db.doc('qfile/main').set(null);QF=null;msg='✅ رجعت أسئلة اللعبة لملف questions.json';draw()})}
 const GHR='youssefalshahrani/letters-game',GHP='questions.json';
 async function ghSave(){const H={Authorization:'Bearer '+gh,Accept:'application/vnd.github+json'};
  const m=await fetch(`https://api.github.com/repos/${GHR}/contents/${GHP}?ref=main`,{headers:Object.assign({},H,{Accept:'application/vnd.github.object'})});if(!m.ok)throw new Error(m.status==401?'المفتاح غلط أو منتهي':'GitHub '+m.status);const meta=await m.json();
  const raw=await fetch(`https://raw.githubusercontent.com/${GHR}/main/${GHP}?t=${Date.now()}`,{cache:'no-store'});if(!raw.ok)throw new Error('ما قدرت أقرأ الملف');let arr=await raw.json();if(!Array.isArray(arr))throw new Error('شكل الملف مو قائمة');
  arr=arr.filter(x=>!(x&&ED[x.id]&&ED[x.id].del)).map(x=>x&&ED[x.id]?Object.assign({},x,ED[x.id]):x);
  const ids=new Set(arr.map(x=>x.id));let n=0;AP.forEach(x=>{let id=x.id||('p'+(++n));while(ids.has(id))id=id+'x';ids.add(id);const o={id,l:normL(x.l)||x.l||'',q:x.q,a:x.a};if(x.h)o.h=x.h;arr.push(o)});
  arr.forEach(o=>{Object.keys(o).forEach(k=>{if(o[k]==null||o[k]==='')delete o[k]});delete o.ed;delete o.src});
  const txt=JSON.stringify(arr,null,1),b=new TextEncoder().encode(txt);let bin='';for(let i=0;i<b.length;i+=32768)bin+=String.fromCharCode.apply(null,b.subarray(i,i+32768));
  const put=await fetch(`https://api.github.com/repos/${GHR}/contents/${GHP}`,{method:'PUT',headers:H,body:JSON.stringify({message:`Admin: update questions (${Object.keys(ED).length} edits, ${AP.length} added)`,content:btoa(bin),sha:meta.sha,branch:'main'})});
  if(!put.ok){const e=await put.json().catch(()=>({}));throw new Error(e.message||('GitHub '+put.status))}
  await db.doc('bank/edits').set(null);await db.doc('bank/approved').set({list:[]});ED={};AP=[];BASEQ=arr}
 try{gh=localStorage.getItem('lh_ghtok')||''}catch(e){}
 draw();
 loadExtQuestions().then(()=>{try{BASEQ=bank().list.slice()}catch(e){BASEQ=parseQuestionsJson(EXT_Q)}ld=true;draw()});
 unsub.push(db.col('sug').on(o=>{SG=o||{};draw()}));unsub.push(db.col('u').on(o=>{US=o||{};draw()}));
 sub(db.doc('bank/approved'),d=>{AP=(d&&Array.isArray(d.list))?d.list:[];draw()});sub(db.doc('bank/edits'),d=>{ED=d||{};draw()});
 db.doc('cfg/main').get().then(d=>{CF=(d.exists&&d.data())||{};draw()}).catch(()=>{});
 db.doc('qfile/main').get().then(d=>{QF=d.exists?d.data():null;draw()}).catch(()=>{})}

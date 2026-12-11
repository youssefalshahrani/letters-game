/* لعبة الحروف — أسئلتي + لوحة المراجعة */

function myqPage(){let ed=null,fd=null,warn=null,wk=null,tut=false,rep='',old=null;
 const rd=()=>({l:$('#ml').value,q:$('#mq').value,a:$('#ma').value,h:$('#mh').value});
 const draw=()=>{const L=myQ(),E=ed?L.find(x=>x.id===ed):null,F=fd||(E?{l:E.l||'',q:E.q,a:E.a.join('، '),h:E.h||''}:{l:'',q:'',a:'',h:''}),by={};L.forEach(x=>(by[x.l||'']=by[x.l||'']||[]).push(x));
  const keys=LET.filter(l=>by[l]).concat(by['']?['']:[]),adm=(()=>{try{return localStorage.getItem('lh_admin')=='1'}catch(e){return false}})();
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
  ${adm?'<p style="text-align:center"><a href="#adm" class=mut>🛡 لوحة المراجعة</a></p>':''}`;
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
function admPage(){try{localStorage.setItem('lh_admin','1')}catch(e){}let SG={},AP=[],QF=null,msg='';
 const draw=()=>{const ks=Object.keys(SG).filter(k=>SG[k]&&SG[k].q).sort((a,b)=>(SG[b].ts||0)-(SG[a].ts||0)),qn=QF?parseQuestionsJson(QF).length:0;
  app.innerHTML=`<div class=hd><a href="#"><button class="b g">← القائمة</button></a><h1>🛡 لوحة المراجعة</h1></div>
  <div class=card><h2>🔒 حماية اللوحة</h2><div class=mut>معرّف هذا الجهاز (تحتاجه مرة وحدة عشان قواعد الحماية):</div><div class=row style="margin-top:6px;flex-wrap:nowrap"><code class=auid dir=ltr>${esc(window._auid||'— (الدخول المجهول مو مفعّل في Firebase)')}</code>${window._auid?`<button class="b g sm" onclick="cp('${window._auid}',this)">نسخ</button>`:''}</div></div>
  <div class=card><h2>💡 اقتراحات الأسئلة (${ks.length})</h2>${ks.length?ks.map(k=>{const x=SG[k];return`<div class="ql mqi"><div style="min-width:0"><div><span class="l sm">${x.l||'—'}</span> ${esc(x.q)}</div><div class=mut>${esc((x.a||[]).join('، '))}${x.h?' · 💡 '+esc(x.h):''}</div>${x.l&&!startsL(x.a||[],x.l)?'<div class=mqw style="margin:4px 0 0">ولا إجابة تبدأ بالحرف</div>':''}</div><div class=mqa><button class="b sm" data-ok="${esc(k)}">✅ قبول</button><button class="b r sm" data-no="${esc(k)}">✕ رفض</button></div></div>`}).join(''):'<p class=mut style="margin:0">ما فيه اقتراحات جديدة.</p>'}</div>
  <div class=card><div class="row mqh"><h2 style="margin:0;flex:1">✅ المقبولة (${AP.length})</h2>${AP.length?'<button class="b g sm" id=apx>⬇ تصدير JSON</button>':''}</div><div class=mut style="margin:6px 0">تنضاف لأسئلة اللعبة عند الكل مباشرة.</div>${AP.map((x,i)=>`<div class="ql mqi"><div style="min-width:0"><div><span class="l sm">${x.l||'—'}</span> ${esc(x.q)}</div><div class=mut>${esc(x.a.join('، '))}</div></div><div class=mqa><button class="b g sm" data-rm="${i}">حذف</button></div></div>`).join('')}</div>
  <div class=card><h2>📂 ملف أسئلة اللعبة</h2><div class=mut style="margin-bottom:8px">المصدر الحالي: <b>${QF?`ملف مرفوع من هنا (${qn} سؤال)`:'questions.json من الموقع'}</b>. لو رفعت ملف هنا يستبدل أسئلة اللعبة عند الكل.</div><input type=file id=qff accept=".json,application/json">${QF?'<button class="b g" id=qfr>↩ رجوع لـ questions.json</button>':''}${msg?`<div class=mqr>${msg}</div>`:''}</div>`;
  document.querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{b.disabled=true;const k=b.dataset.ok,x=SG[k];if(!x)return;AP=AP.concat([{id:qid('p'),l:normL(x.l),q:qStrip(x.q),a:x.a||[],h:x.h||''}]);await db.doc('bank/approved').set({list:AP});await db.doc('sug/'+k).set(null)});
  document.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>dblTap(b,'متأكد؟',async()=>{await db.doc('sug/'+b.dataset.no).set(null)}));
  document.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>dblTap(b,'متأكد؟',async()=>{AP=AP.filter((_,i)=>i!=+b.dataset.rm);await db.doc('bank/approved').set({list:AP})}));
  const apx=$('#apx');if(apx)apx.onclick=()=>dlJson('approved-questions.json',AP.map(x=>{const o={q:x.q,a:x.a};if(x.l)o.l=x.l;if(x.h)o.h=x.h;return o}));
  $('#qff').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader;r.onload=async()=>{try{const P=parseQuestionsJson(JSON.parse(r.result));if(!P.length){msg='❌ الملف ما فيه أسئلة صالحة';return draw()}const o={};P.forEach(x=>(o[x.l]=o[x.l]||[]).push(x.h?{q:qStrip(x.q),a:x.a,h:x.h}:{q:qStrip(x.q),a:x.a}));await db.doc('qfile/main').set(o);QF=o;msg='✅ تم تحديث أسئلة اللعبة: '+P.length+' سؤال';draw()}catch(err){msg='❌ تأكد إن الملف JSON صحيح وإن النت شغّال';draw()}};r.readAsText(f,'utf-8')};
  const qfr=$('#qfr');if(qfr)qfr.onclick=()=>dblTap(qfr,'متأكد؟ اضغط مرة ثانية',async()=>{await db.doc('qfile/main').set(null);QF=null;msg='✅ رجعت أسئلة اللعبة لملف questions.json';draw()})};
 draw();unsub.push(db.col('sug').on(o=>{SG=o||{};if(document.body.dataset.pg=='adm')draw()}));sub(db.doc('bank/approved'),d=>{AP=(d&&Array.isArray(d.list))?d.list:[];if(document.body.dataset.pg=='adm')draw()});
 db.doc('qfile/main').get().then(d=>{QF=d.exists?d.data():null;if(document.body.dataset.pg=='adm')draw()}).catch(()=>{})}



async function qpage(){await loadExtQuestions();const d=await db.doc('bank/main').get();setBK(d.exists?JSON.parse(JSON.stringify(d.data())):null);
 const w=async()=>{await db.doc('bank/main').set(BK);qpage()};let fl='';
 const by={};allQ().forEach(q=>(by[q.l]=by[q.l]||[]).push(q));
 const sel=LET.map(l=>`<option>${l}</option>`).join('');
 app.innerHTML=`<a href="#h"><button class="b g">← رجوع</button></a><h1>📚 الأسئلة</h1>
 <div class=card><h2>رفع ملف أسئلة (JSON)</h2><div class=mut style="margin-bottom:8px">يستبدل أسئلة ملف questions.json بالكامل (ينحفظ أونلاين لكل الأجهزة) · الهيكلة: { "الحرف": [ { "q": "السؤال", "a": ["إجابة", "إجابة ثانية"] } ] } · العدد مفتوح</div><input type=file id=jf accept=".json,application/json"></div>
  <div class=card><h2>إضافة سؤال</h2><div class="row qadd"><div style=width:90px>الحرف<select id=l>${sel}</select></div><div style=flex:1>السؤال<input id=q></div></div>
 الإجابات المقبولة (افصل بينها بفاصلة)<input id=a><button class=b id=ad>إضافة</button></div>
 <div class=card><b>مصدر الأسئلة في اللعبة</b><div class=tabs style=margin-top:8px><button class="b ${BK.only?'g':''}" id=m1>ملف questions.json + أسئلتي</button><button class="b ${BK.only?'':'g'}" id=m2>أسئلتي فقط</button></div></div>
 ${LET.filter(l=>by[l]).map(l=>`<div class=card><span class=l>${l}</span>${by[l].map(q=>`<div class=ql><div>${q.q}<div class=mut>${q.a.join('، ')}</div></div>${String(q.id).startsWith('s')?'<span class=mut>questions.json</span>':`<button class="b r" data-d="${q.id}">حذف</button>`}</div>`).join('')}</div>`).join('')}`;
 $('#ad').onclick=()=>{const q=$('#q').value.trim(),a=$('#a').value.split(/[,،]/).map(x=>x.trim()).filter(Boolean);if(!q||!a.length)return alert('أكمل السؤال والإجابات');
  BK.mine=(BK.mine||[]).concat([{id:'u'+SNOW(),l:$('#l').value,q,a}]);w()};
 $('#jf').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader;rd.onload=async()=>{try{const parsed=parseQuestionsJson(JSON.parse(rd.result));if(!parsed.length)return alert('الملف لا يحتوي على أسئلة صالحة');const o={};parsed.forEach(x=>(o[x.l]=o[x.l]||[]).push(x.h?{q:x.q,a:x.a,h:x.h}:{q:x.q,a:x.a}));await db.doc('qfile/main').set(o);await loadExtQuestions();alert('تم تحديث الأسئلة: '+parsed.length+' سؤال');qpage()}catch(err){alert('تعذّر رفع الملف: تأكد أنه JSON صحيح وأن النت شغّال')}};rd.readAsText(f,'utf-8')};
  $('#m1').onclick=()=>{BK.only=false;w()};$('#m2').onclick=()=>{BK.only=true;w()};
 document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{BK.mine=BK.mine.filter(q=>q.id!=b.dataset.d);w()})}

/* لعبة الحروف — تحدي الأسئلة + الجرس + التحدي الفردي */
/* ===== تحدي الأسئلة + الجرس ===== */
const XB=[3,2,1],XPTS=i=>10+(XB[i]||0);
/* ===== تحدي الأسئلة: لعب فردي + ترتيب الموقع ===== */
const SOLO_N=10,QTL=()=>Math.round(Math.min(120,Math.max(3,+(window.LH_CFG||{}).qtl||10))),BZS=()=>Math.round(clampN(+(window.LH_CFG||{}).bzs||5,2,60));
/* أسماء التصويت: تنحفظ على الجهاز لكل قائمة أسئلة */
const VMAX=30,voKey=ql=>myqKey()+'_vo_'+(ql||'all');
const voGet=ql=>{try{const a=JSON.parse(localStorage.getItem(voKey(ql))||localStorage.getItem(voKey('last'))||'[]');return Array.isArray(a)?a.map(String).slice(0,VMAX):[]}catch(e){return[]}};
const voSave=(ql,a)=>{try{const s=JSON.stringify(a);localStorage.setItem(voKey(ql),s);localStorage.setItem(voKey('last'),s)}catch(e){}};
/* الأسئلة اللي علّم عليها الحكم بنفسه */
const idsPick=(ids,vote,cnt)=>{const s=new Set(ids);return myQ().filter(x=>s.has(x.id)&&(vote||hasA(x))).sort(()=>R()-.5).slice(0,cnt).map(x=>vote?{q:vqF(x.q),a:[],l:''}:{q:x.q,a:x.a,l:x.l||''})};
const votePick=(ql,cnt)=>myQV().filter(x=>!ql||x.ls===ql).sort(()=>R()-.5).slice(0,cnt).map(x=>({q:vqF(x.q),a:[],l:''}));
const soloPid=()=>ME?ME.id:'g_'+DEVK;
const soloBetter=(a,b)=>!b||a.c>b.c||(a.c==b.c&&a.t<b.t);
const soloSort=E=>Object.entries(E||{}).map(([id,v])=>Object.assign({id},v)).filter(v=>v&&typeof v.c=='number'&&typeof v.t=='number').sort((a,b)=>b.c-a.c||a.t-b.t);
const fmtT=ms=>(ms/1000).toFixed(1)+' ث';
function soloBoard(E,hi){const L=soloSort(E),me=soloPid(),ri=L.findIndex(v=>v.id===me);
 const row=(v,i)=>`<div class="slr${i<10?' top':''}${i<3?' m'+(i+1):''}${v.id===me?' me':''}"><b class=slk>${i<3?['🥇','🥈','🥉'][i]:i+1}</b><span class=sln>${esc(v.n||'لاعب')}${v.id===me?' <small>(أنت)</small>':''}</span><span class=slc>${v.c}/${SOLO_N}</span><span class="mut slt">${fmtT(v.t)}</span></div>`;
 return `<div class="card slb"><div class=slh><b>🏆 ترتيب الناس</b><span class=mut>${L.length} لاعب · الأكثر صح، وبعدها الأسرع</span></div>${ri>=0?`<div class=slme>ترتيبك <b>#${ri+1}</b> من ${L.length}</div>`:hi?'':'<div class=slme>العب عشان يطلع ترتيبك</div>'}${L.length?`<div class=slt10>أفضل 10</div>${L.slice(0,10).map(row).join('')}${L.length>10?`<div class=slrest>باقي اللاعبين</div>${L.slice(10).map((v,k)=>row(v,k+10)).join('')}`:''}`:'<p class=mut style="margin:6px 0">ما أحد لعب للحين، كن الأول!</p>'}</div>`}
function soloPage(){let E=null,st='home',qs=[],qi=0,res=[],t0=0,tick=null,fb=null,saved=null,nmv=ME?ME.n:(()=>{try{return localStorage.getItem('lh_solon')||''}catch(e){return''}})();
 const hd=`<div class=hd><a href="#x"><button class="b g">← تحدي الأسئلة</button></a><h1>🙋 العب لوحدك</h1></div>`;
 const stop=()=>{clearInterval(tick);tick=null};unsub.push(stop);
 function draw(){if(st=='home'){app.innerHTML=hd+`<div class="card sstart"><div class=ssh><h2>تحدي فردي</h2><p class=mut>${SOLO_N} أسئلة · ${QTL()} ثانية لكل سؤال · تنحفظ أفضل نتيجة لك</p></div>${ME?`<div class="mut ssme">تلعب باسم <b>${esc(ME.n)}</b></div>`:`<div class="ssnm${window._ssOpen?' on':''}"><div><label for=son>اسمك في الترتيب</label><input id=son maxlength=24 value="${esc(nmv)}" placeholder="اكتب اسمك" autocomplete=off></div></div>`}<button class=b id=sgo>▶ يلا ابدأ</button></div>`+(E?soloBoard(E):'<div class=card>جاري تحميل الترتيب…</div>');
   vmBarPut(app,draw);vmAsk(draw);
   const go=async()=>{$('#sgo').disabled=true;$('#sgo').textContent='جاري التجهيز…';GQ=null;qs=await xPickQs(SOLO_N);if(!qs.length){alert('ما لقيت أسئلة');return draw()}window._ssOpen=0;qi=0;res=[];next()};
   $('#sgo').onclick=()=>{if(ME)return go();const box=$('.ssnm'),inp=$('#son');if(!box.classList.contains('on')){window._ssOpen=1;box.classList.add('on');$('#sgo').textContent='▶ ابدأ';setTimeout(()=>inp.focus(),280);return}nmv=(inp.value||'').trim();if(!nmv){inp.focus();inp.classList.add('err');return}try{localStorage.setItem('lh_solon',nmv)}catch(e){}go()};
   const inp=$('#son');if(inp)inp.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('#sgo').click()}};if(window._ssOpen&&$('#sgo'))$('#sgo').textContent='▶ ابدأ';return}
  if(st=='q'){const q=qs[qi],left=Math.max(0,QTL()-(SNOW()-t0)/1000);
   app.innerHTML=hd+`<div class="card xset sq1"><div class=sqh><span class=mut>سؤال ${qi+1} من ${qs.length}</span><span class="sqt${left<=5?' lo':''}" id=sqt>${Math.ceil(left)}</span></div><div class=sqbar><i style="width:${qi/qs.length*100}%"></i></div><div class=q style="font-size:22px;line-height:1.7;margin:14px 0">${esc(qWithL(q.q,q.l))}</div>${fb?`<div class="sfb ${fb.ok?'ok':'no'}">${fb.ok?'✅ صح!':fb.to?'⏰ خلص الوقت':fb.sk?'⏭ تخطيت':'❌ غلط'}<div>الإجابة: <b>${esc(q.a.join('، '))}</b></div></div>`:`${vmOn()?'<button type=button class="vmic" id=vmic><span class=vdot></span><b id=vmt>🎤 تكلّم الحين…</b></button>':''}<input id=sai autocomplete=off placeholder="${vmOn()?'إجابتك تطلع هنا':'اكتب الإجابة'}"><div class=sqbt><button class=b id=sas>إرسال</button><button class="b g" id=ssk>تخطي</button></div>`}</div>`;
   if(!fb){const i=$('#sai');const sb=()=>{recStop();window._vPend=null;answer(i.value,0)};$('#sas').onclick=sb;i.onkeydown=e=>{if(e.key=='Enter')sb()};$('#ssk').onclick=()=>{recStop();answer('',1)};window._vGo=sb;
    if(vmOn()){const k='s'+qi+':'+t0;if(window._vqk!==k){window._vqk=k;window._vPend=null;recStart(vText,vFinal)}const mb=$('#vmic');if(mb)mb.onclick=()=>{recStart(vText,vFinal);vUi()};vUi()}else i.focus()}else recStop();vmBarPut(app,draw);return}
  if(st=='end'){hotOff();const c=res.filter(r=>r.ok).length,t=res.reduce((a,r)=>a+r.dt,0),old=saved&&saved.old;
   app.innerHTML=hd+`<div class="card xset" style="text-align:center"><div style="font-size:60px;line-height:1">${c>=8?'🏆':c>=5?'👏':'💪'}</div><h2 style="justify-content:center;margin:10px 0 4px">${c} من ${qs.length} صح</h2><div class=mut style="font-size:17px">الوقت: <b>${fmtT(t)}</b></div><div style="margin:12px 0;font-size:16px">${saved==null?'جاري الحفظ…':saved.err?'⚠️ ما قدرنا نحفظ النتيجة، تأكد من النت':saved.best?'🎉 هذي أفضل نتيجة لك وانحفظت في الترتيب':'أفضل نتيجة لك للحين: '+old.c+'/'+SOLO_N+' بـ '+fmtT(old.t)}</div><div class=pcol><button class=b id=sag>🔁 العب مرة ثانية</button><a href="#x" class="b g">رجوع</a></div></div>`+(E?soloBoard(E,1):'')+`<div class="card hlc"><div class=hlhd><b>📜 أسئلتك</b></div>${res.map((r,i)=>`<div class="hlr ${r.ok?'ok':'no'}"><b class=hln>${i+1}</b>${r.ok?'✅':'❌'} <span style="flex:1;min-width:0">${esc(qWithL(qs[i].q,qL(qs[i])))} · <b>${esc(qs[i].a[0])}</b>${r.x&&!r.ok?` <span class=mut>(كتبت «${esc(r.x)}»)</span>`:''}</span><span class="mut hls">${fmtT(r.dt)}</span></div>`).join('')}</div>`;
   $('#sag').onclick=()=>{st='home';saved=null;draw()}}}
 function next(){if(qi>=qs.length)return finish();st='q';fb=null;t0=SNOW();draw();stop();tick=setInterval(()=>{const l=QTL()-(SNOW()-t0)/1000,e=$('#sqt');if(e){e.textContent=Math.max(0,Math.ceil(l));e.classList.toggle('lo',l<=5)}if(l<=0&&!fb)answer('',0,1)},250)}
 function answer(x,sk,to){if(fb)return;stop();const q=qs[qi],tx=String(x||'').trim(),ok=!sk&&!to&&nm(tx)!==''&&q.a.some(a=>nm(a)==nm(tx)),dt=Math.min(QTL()*1000,SNOW()-t0);res.push({ok,dt,x:tx});fb={ok,sk,to};draw();setTimeout(()=>{qi++;next()},ok?900:1800)}
 async function finish(){st='end';saved=null;draw();const c=res.filter(r=>r.ok).length,t=Math.round(res.reduce((a,r)=>a+r.dt,0)),me={n:ME?ME.n:nmv,c,t,ts:SNOW()},id=soloPid();
  try{const d=await db.doc('lb/solo/'+id).get(),old=d.exists?d.data():null;if(soloBetter(me,old)){await db.doc('lb/solo/'+id).set(me);saved={best:1}}else{if(old&&old.n!==me.n)await db.doc('lb/solo/'+id).set(Object.assign({},old,{n:me.n}));saved={old}}}catch(e){saved={err:1}}if(st=='end')draw()}
 unsub.push(db.col('lb/solo').on(o=>{E=o||{};if(st!='q')draw()}));
 draw()}
function xsetup(mode){
 const bell=mode=='bell',W={step:bell?2:1,name:bell?'الجرس':'تحدي الأسئلة',cnt:10,tl:0,sec:QTL(),vote:0,opts:null,qm:'off',ql:'',pick:null,id:null,inv:{fr:0,link:1,qr:1},sel:{}};
 const steps=()=>bell?[2,5]:W.vote?[1,2,6,4,7,3,5]:[1,2,6,4,3,5],NM=['طريقة اللعب','اسم الجولة','الأسئلة والوقت','مصدر الأسئلة','دعوة اللاعبين','نوع الأسئلة','الأسماء'];
 const addO=t=>{let n=0;String(t||'').split(/[,،\n]/).map(x=>x.trim().slice(0,30)).filter(Boolean).forEach(x=>{if(W.opts.length<VMAX&&!W.opts.some(o=>nm(o)===nm(x))){W.opts.push(x);n++}});if(n)voSave(W.ql,W.opts);return n};
 /* ---- اختيار الأسئلة: القائمة ثم سؤال سؤال (W.pick فاضي = الافتراضي) ---- */
 const own=()=>W.vote||W.qm=='only',pool=()=>(W.vote?myQ():myQA()).filter(x=>!W.ql||x.ls===W.ql);
 const picked=()=>{if(W.pick){const s=new Set(W.pick);return myQ().filter(x=>s.has(x.id)&&(W.vote||hasA(x)))}const Q=pool(),v=W.vote?Q.filter(x=>!hasA(x)):[];return v.length?v:Q};
 const pickH=()=>{const Q=pool(),on=new Set(picked().map(x=>x.id)),Ls=myLists(),A=W.vote?myQ():myQA();
  return`<div class=wzl style="margin-top:12px">من وين؟</div><div class=qlp>${[['','كل أسئلتي',A.length]].concat(Ls.map(x=>[x.id,x.t,A.filter(q=>q.ls===x.id).length])).map(([id,t,c])=>`<button type=button data-ql="${id}" class="${W.ql==id?'on':''}">${esc(t)} <small>${c}</small></button>`).join('')}</div>`+(Q.length?`<div class="card pkq"><div class=pkqh><b id=pkn>${on.size} من ${Q.length} محدد</b><button type=button class="b g sm" id=pka>تحديد الكل</button><button type=button class="b g sm" id=pkz>إلغاء الكل</button></div>${Q.length>8?'<input id=pks placeholder="بحث" autocomplete=off aria-label="بحث في الأسئلة">':''}<div class=mlrs>${Q.map(q=>`<label class="xfri mlr" data-t="${esc(nm(q.q+' '+q.a.join(' ')))}"><input type=checkbox data-pk="${esc(q.id)}" ${on.has(q.id)?'checked':''}><span><b>${W.vote?vqH(vqF(q.q)):esc(q.q)}</b><small class=mut>${hasA(q)?esc(q.a.join('، ')):'🗳 سؤال تصويت'}${!W.ql&&q.ls&&qlName(q.ls)?' · 🗂 '+esc(qlName(q.ls)):''}</small></span></label>`).join('')}</div></div>`:'<div class=card style="margin-top:12px">هذي القائمة فاضية</div>')};
 /* ---- الألعاب الجاهزة ---- */
 const cN=(n,one,two,few)=>n==1?one+' واحد':n==2?two:n+' '+(n>2&&n<11?few:one),cQ=n=>cN(n,'سؤال','سؤالين','أسئلة');
 const prepN=p=>{if(p.vote||p.qm=='only'){const s=new Set(p.pick||[]),n=myQ().filter(x=>s.has(x.id)&&(p.vote||hasA(x))).length;return n?cQ(typeof p.cnt=='number'?Math.min(p.cnt,n):n):'⚠️ أسئلتها انحذفت'}return p.cnt=='inf'?'أسئلة بلا حد':cQ(p.cnt)};
 const prepH=()=>{const L=prepAll();return L.length?`<div class="wzl prpt">📦 ألعابك الجاهزة</div><div class=prps>${L.map(p=>`<div class="card prp"><div class=prpn><b>${esc(p.name)}</b><small class=mut>${p.vote?'🗳 تصويت · '+cN((p.opts||[]).length,'اسم','اسمين','أسماء'):p.qm=='only'?'📝 أسئلتي':p.qm=='mix'?'🔀 اللعبة + أسئلتي':'📚 أسئلة اللعبة'} · ${prepN(p)} · ${p.tl?p.tl+' ثانية':'بدون وقت'}</small></div><div class=prpb><button type=button class=b data-pgo="${esc(p.id)}">▶ ابدأ</button><button type=button class="b g" data-ped="${esc(p.id)}">✏️ تعديل</button><button type=button class="b g" data-pdl="${esc(p.id)}">حذف</button></div></div>`).join('')}</div>`:''};
 const prepIn=p=>{const c=JSON.parse(JSON.stringify(p));Object.assign(W,{id:c.id,name:c.name,cnt:c.cnt,tl:c.tl||0,sec:c.sec||QTL(),vote:c.vote?1:0,opts:c.opts||[],qm:c.qm||'off',ql:c.ql||'',pick:c.pick||null,inv:c.inv||{fr:0,link:1,qr:1},sel:c.sel||{}});if(W.ql&&!myLists().some(x=>x.id===W.ql))W.ql=''};
 const prepPut=()=>{fixN();const L=prepAll(),i=L.findIndex(x=>x.id===W.id);if(i<0&&L.length>=30){alert('وصلت ٣٠ لعبة محفوظة، احذف وحدة أول');return false}const p={id:i<0?qid('G'):W.id,name:(W.name||'').trim()||'تحدي الأسئلة',cnt:W.cnt,tl:W.tl,sec:W.sec,vote:W.vote,opts:W.vote?W.opts:[],qm:W.qm,ql:W.ql,pick:own()?picked().map(x=>x.id):null,inv:W.inv,sel:W.sel,ts:SNOW()};if(i<0)L.unshift(p);else L[i]=p;return prepSave(L)};
 /* اسم الجولة: لو ما كتب اسم، التصويت اسمه «مين أكثر» */
 const defN=['تحدي الأسئلة','مين أكثر'],fixN=()=>{const n=(W.name||'').trim();if(!bell&&(!n||defN.includes(n)))W.name=defN[W.vote?1:0]};
 const opt=(k,on,ic,t,d)=>`<button type=button class="card wzo${on?' on':''}" data-o="${k}"><span class=wzoi>${ic}</span><span class=wzot><b>${t}</b><small>${d}</small></span>${on?'<span class=wzok>✓</span>':''}</button>`;
 function body(){const s=W.step;
  if(s==1)return`<div class=wzh><h2>كيف تبغى تلعب؟</h2><p>لوحدك وتدخل ترتيب الموقع، أو جولة مع أصحابك</p></div><div class=xpk><button type=button class="card kwpo" id=xfr><span class=kwpi>👥</span><span><b>مع أصحابك</b><small>تسوي جولة وأصحابك يدخلون من جوالاتهم</small></span></button><a href="#xs" class="card kwpo"><span class=kwpi>🙋</span><span><b>لوحدك</b><small>${SOLO_N} أسئلة وتدخل ترتيب الموقع كله</small></span></a><a href="#xs" class="card kwpo xlbo"><span class=kwpi>🏆</span><span><b>ترتيب الناس</b><small>شوف مين الأول في الموقع</small></span></a></div>${prepH()}`;
  if(s==2)return`<div class=wzh><h2>اسم الجولة</h2><p>${bell?'الحكم يسأل بصوته، والمتسابقين يضغطون الجرس. أول واحد عنده '+BZS()+' ثواني يجاوب، وتقدر تغيّرها من لوحة الحكم.':'يطلع للاعبين في جوالاتهم'}</p></div><label class=wzl>اسم الجولة<input id=wzn value="${esc(W.name)}" maxlength=40></label>`;
  if(s==6)return`<div class=wzh><h2>وش نوع الأسئلة؟</h2><p>أسئلة لها إجابة صح، أو أسئلة يصوّتون فيها على الأسماء</p></div><div class=wzo2>`+opt('v:0',!W.vote,'💡','سؤال وجواب','اللي يجاوب صح ياخذ نقاط')+opt('v:1',W.vote,'🗳','تصويت على الأسماء','«مين أكثر متدرب / بة كسول؟» والأكثر أصوات يطلع')+'</div>';
  if(s==7)return`<div class=wzh><h2>مين الأسماء؟</h2><p>تطلع كخيارات في كل سؤال، من اسمين لين ${VMAX}</p></div><div class="card">${W.opts.length?`<div class=wzchips style="margin-bottom:12px">${W.opts.map((o,i)=>`<span class=wzchip>${esc(o)}<button type=button data-vd="${i}" aria-label="حذف ${esc(o)}">✕</button></span>`).join('')}</div>`:''}<div class=wzadd><input id=vin maxlength=600 autocomplete=off placeholder="اكتب اسم" aria-label="اسم"><button type=button class="b show" id=vadd>إضافة</button></div><div class=mut style="margin-top:8px">${W.opts.length} ${W.opts.length>2&&W.opts.length<11?'أسماء':'اسم'} · تقدر تلصق أكثر من اسم وبينهم فاصلة، وتنحفظ للمرة الجاية</div></div>`;
  if(s==4&&W.vote){const n=myQ().length;return`<div class=wzh><h2>من أي أسئلة؟</h2><p>اختر قائمة أو كل أسئلتك، وعلّم على اللي تبيه. لو السؤال له إجابة ما تطلع في التصويت.</p></div>${n?pickH():'<div class=card>ما عندك أسئلة للحين. أضف سؤال في «أسئلتي» مثل «مين أكثر متدرب / بة كسول؟»، والإجابة مو لازم.</div>'}<a href="#m" onclick="try{localStorage.setItem('lh_mqv',1)}catch(e){}" class="b g wzmq" style="margin-top:12px">📝 ${n?'تعديل أسئلتي':'أضف أسئلة'}</a>`}
  if(s==3)return`<div class=wzh><h2>الأسئلة والوقت</h2><p>كم سؤال، وكم وقت لكل سؤال</p></div><div class=wzl>عدد الأسئلة</div><div class=wzq>${[[5,'5'],[10,'10'],[15,'15'],[20,'20'],['inf','♾️ بلا حد']].concat(own()?[['all','📝 كل اللي اخترتها ('+picked().length+')']]:[]).map(([k,t])=>`<button type=button class="b${W.cnt==k?'':' g'}" data-c=${k}>${t}</button>`).join('')}</div>${W.cnt=='inf'?'<div class=mut style="margin:-4px 0 10px">الأسئلة تستمر لين تضغط «🏁 إنهاء الجولة»</div>':W.cnt=='all'?'<div class=mut style="margin:-4px 0 10px">كل الأسئلة اللي علّمت عليها، وتقدر تنهي قبل متى ما بغيت</div>':''}<div class=wzl>وقت كل سؤال</div>`+'<div class=wzo2>'+opt('t:0',W.tl==0,'♾️','بدون وقت','الحكم ينتقل متى ما بغى')+opt('t:'+W.sec,W.tl>0,'⏱️',W.sec+' ثانية','وبعدها يقفل السؤال')+'</div>'+(W.tl?`<div class=wzq style="margin-top:12px">${[5,10,15,20,30,60].map(k=>`<button type=button class="b${W.tl==k?'':' g'}" data-sec=${k}>${k}</button>`).join('')}</div><label class=wzl style="margin-top:12px">أو اكتب الثواني (من 3 لين 120)<input id=wzs type=number inputmode=numeric min=3 max=120 value="${W.sec}"></label>`:'')+(W.vote?'<div class="mut xrule">التصويت سري وبدون نقاط، والاسم اللي ياخذ أكثر أصوات يطلع للكل.</div>':`<div class="mut xrule">النقاط: الإجابة الصح 10 · وأسرع ثلاثة يجاوبون صح ياخذون +3 / +2 / +1 · الغلط صفر</div>`);
  if(s==4)return`<div class=wzh><h2>مصدر الأسئلة</h2><p>من أسئلة اللعبة أو من أسئلتك اللي أضفتها</p></div>`+'<div class=wzo3>'+opt('q:off',W.qm=='off','📚','أسئلة اللعبة','آلاف الأسئلة')+opt('q:mix',W.qm=='mix','🔀','اللعبة + أسئلتي','عندك '+myQA().length+' سؤال')+opt('q:only',W.qm=='only','📝','أسئلتي بس','عندك '+myQA().length+' سؤال')+'</div>'+(W.qm=='only'&&myQA().length?pickH():W.qm!='off'?qlPickH(W.ql):'')+`<a href="#m" class="b g wzmq">📝 تعديل أسئلتي</a>`;
  if(s==5){const F=ME?Object.entries(NT.fr).sort((a,b)=>String(a[1].n).localeCompare(String(b[1].n),'ar')):[];return`<div class=wzh><h2>كيف يدخلون اللاعبين؟</h2><p>اختر واحد أو أكثر. الرابط والباركود يطلعون لك بعد ما تنشئ الجولة</p></div>`
   +opt('i:fr',W.inv.fr,'👥','من أصدقائي','يوصلهم إشعار ويدخلون على طول')+(W.inv.fr?`<div class="card xfrl">${!ME?'<p class=mut style="margin:0">لازم تسجّل دخول عشان تدعو أصدقائك. <a href="#login">تسجيل الدخول</a></p>':F.length?F.map(([id,f])=>`<label class=xfri><input type=checkbox data-f="${id}" ${W.sel[id]?'checked':''}><b>${esc(f.n)}</b></label>`).join(''):'<p class=mut style="margin:0">ما عندك أصدقاء للحين. <a href="#login">إضافة صديق</a></p>'}</div>`:'')
   +opt('i:link',W.inv.link,'🔗','رابط','تنسخه أو ترسله في الواتساب')+opt('i:qr',W.inv.qr,'📱','باركود','يمسحونه من الشاشة')}}
 function draw(){const S=steps(),k=S.indexOf(W.step),last=k==S.length-1;
  app.innerHTML=`<div class=hd><a href="#"><button class="b g">← القائمة</button></a><h1>${bell?'🔔 الجرس':'💡 تحدي الأسئلة'}</h1></div><div class=wz>${W.step==1?'':`<div class=wzp><div class=wzpl><span>الخطوة ${k+1} من ${S.length} · ${NM[W.step-1]}</span><span>${last?'جاهزين':NM[S[k+1]-1]+' ←'}</span></div><div class=wzpb>${S.map((_,i)=>`<i class="${i<=k?'on':''}"></i>`).join('')}</div></div>`}<div class=wzb>${body()}</div>${W.step==1?'':`<div class=wzf>${k?'<button type=button class="b g" id=wzb>السابق</button>':''}<button type=button class=b id=wzx>${last?'▶ إنشاء الجولة':'التالي'}</button></div>${last&&!bell?`<button type=button class="b g" id=wzsv style="width:100%;margin-top:10px">💾 ${W.id?'حفظ التعديل':'احفظها وابدأها بعدين'}</button>`:''}`}</div>`;
  bind()}
 function bind(){const ni=$('#wzn');if(ni)ni.oninput=()=>W.name=ni.value;
  const fr=$('#xfr');if(fr)fr.onclick=()=>{if(W.id)Object.assign(W,{id:null,name:'تحدي الأسئلة',cnt:10,tl:0,sec:QTL(),vote:0,opts:null,qm:'off',ql:'',pick:null,inv:{fr:0,link:1,qr:1},sel:{}});W.step=2;draw()};
  const pf=id=>prepAll().find(x=>x.id===id);
  document.querySelectorAll('[data-pgo]').forEach(b=>b.onclick=()=>{const p=pf(b.dataset.pgo);if(!p)return;prepIn(p);create(b)});
  document.querySelectorAll('[data-ped]').forEach(b=>b.onclick=()=>{const p=pf(b.dataset.ped);if(!p)return;prepIn(p);W.step=2;draw();scrollTo(0,0)});
  document.querySelectorAll('[data-pdl]').forEach(b=>b.onclick=()=>dblTap(b,'متأكد؟',()=>{prepSave(prepAll().filter(x=>x.id!==b.dataset.pdl));draw()}));
  const sv=$('#wzsv');if(sv)sv.onclick=()=>{if(!prepPut())return;W.id=null;location.hash=='#x'?route():location.hash='x';toast('💾 انحفظت، تلقاها في «ألعابك الجاهزة»')};
  const cb=[...document.querySelectorAll('[data-pk]')];if(cb.length){const up=()=>{W.pick=cb.filter(c=>c.checked).map(c=>c.dataset.pk);$('#pkn').textContent=W.pick.length+' من '+cb.length+' محدد'},all=v=>{cb.forEach(c=>{if(c.closest('.mlr').style.display!='none')c.checked=v});up()};cb.forEach(c=>c.onchange=up);$('#pka').onclick=()=>all(true);$('#pkz').onclick=()=>all(false);
   const ps=$('#pks');if(ps)ps.oninput=()=>{const t=nm(ps.value);cb.forEach(c=>{const r=c.closest('.mlr');r.style.display=!t||r.dataset.t.includes(t)?'':'none'})}}
  document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const v=b.dataset.c;W.cnt=isNaN(+v)?v:+v;draw()});
  document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const[t,v]=b.dataset.o.split(':');if(t=='t')W.tl=+v;if(t=='v'&&W.vote!=+v){W.vote=+v;W.ql='';W.pick=null;W.opts=voGet('');fixN()}if(t=='q'&&W.qm!=v){W.qm=v;W.pick=null}if(t=='q'||t=='v')W.cnt=own()?'all':W.cnt=='all'?10:W.cnt;if(t=='i')W.inv[v]=W.inv[v]?0:1;draw()});
  document.querySelectorAll('[data-f]').forEach(b=>b.onchange=()=>{W.sel[b.dataset.f]=b.checked});document.querySelectorAll('[data-ql]').forEach(b=>b.onclick=()=>{if(W.ql===b.dataset.ql)return;W.ql=b.dataset.ql;W.pick=null;if(W.vote&&!W.id)W.opts=voGet(W.ql);draw()});
  document.querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>{W.tl=W.sec=+b.dataset.sec;draw()});
  const ws=$('#wzs');if(ws)ws.onchange=()=>{W.tl=W.sec=Math.round(clampN(+ws.value||QTL(),3,120));draw()};
  document.querySelectorAll('[data-vd]').forEach(b=>b.onclick=()=>{W.opts.splice(+b.dataset.vd,1);voSave(W.ql,W.opts);draw()});
  const vi=$('#vin');if(vi){const ad=()=>{if(addO(vi.value)||!vi.value.trim()){draw();$('#vin').focus()}else vi.select()};$('#vadd').onclick=ad;vi.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();ad()}};vi.onpaste=()=>setTimeout(()=>{if(/[,،]/.test(vi.value))ad()},0)}
  const bk=$('#wzb');if(bk)bk.onclick=()=>{const S=steps();W.step=S[S.indexOf(W.step)-1];draw()};
  const nx=$('#wzx');if(nx)nx.onclick=async()=>{const S=steps(),k=S.indexOf(W.step);if(W.step==7){if($('#vin').value.trim())addO($('#vin').value);if(W.opts.length<2){draw();return alert('أضف اسمين على الأقل')}}if(W.step==4&&own()&&!picked().length)return alert(myQ().length?'علّم على سؤال واحد على الأقل':'ما عندك أسئلة، أضفها من «أسئلتي»');if(k<S.length-1){W.step=S[k+1];draw();scrollTo(0,0);return}
   create(nx)}}
 async function create(nx){{fixN();
   nx.disabled=true;GQ=bell||own()?null:gqFrom(W.qm,W.ql);const ids=!bell&&own()?picked().map(x=>x.id):null,inf=W.cnt=='inf'||W.cnt=='all',nq=W.cnt=='inf'?300:W.cnt=='all'?5000:W.cnt,qs=bell?[]:ids?idsPick(ids,W.vote,nq):await xPickQs(nq);GQ=null;if(!bell&&!qs.length){nx.disabled=false;return alert(ids?'أسئلة هذي اللعبة انحذفت من «أسئلتي»، عدّلها واختر غيرها':'ما لقيت أسئلة')}
   const code=Math.random().toString(36).slice(2,7).toUpperCase();
   const St={mode,name:(W.name||'').trim()||(bell?'الجرس':'تحدي الأسئلة'),qs,n:bell?0:qs.length,inf:!bell&&inf,bell,tl:bell?0:W.tl,sec:W.sec,bs:BZS(),src:{qm:W.qm,ql:W.ql,ids},vote:W.vote?1:0,opts:W.vote?W.opts.slice():[],ph:'lobby',qi:-1,P:{},A:{},rdy:{},kick:{},v:1,ts:SNOW(),invm:W.inv};
   await db.doc('xg/'+code).set(St);try{localStorage.setItem('lh_xlast',code)}catch(e){}
   if(W.inv.fr&&ME){for(const id of Object.keys(W.sel).filter(x=>W.sel[x]&&NT.fr[x])){try{await db.doc('inv/'+id+'/'+qid('i')).set({from:ME.id,fn:ME.n,kind:'quiz',title:St.name,go:'#x-'+code+'-p',ts:SNOW()})}catch(e){}}}
   location.hash='x-'+code+'-ref'}}
 window._prepR=()=>{if(W.step==1&&app.querySelector('.xpk')&&!app.querySelector('[data-pgo]:disabled'))draw()};
 draw()}

async function xPickQs(cnt){await loadExtQuestions();try{const bd=await db.doc('bank/main').get();setBK(bd.exists?JSON.parse(JSON.stringify(bd.data())):null)}catch(e){}
 const all=allQ().slice().sort(()=>R()-.5),qs=[],used=new Set;
 for(const q of all){if(qs.length>=cnt)break;if(used.has(q.l))continue;used.add(q.l);qs.push({q:q.q,a:q.a,l:q.l})}
 for(const q of all){if(qs.length>=cnt)break;if(!qs.some(x=>x.q===q.q))qs.push({q:q.q,a:q.a,l:q.l})}return qs}

async function xgame(code,role){
 const gr=db.doc('xg/'+code),isRef=role=='ref',isP=role=='p';let S=null,I={},hideA=true,showLb=false,lastFx=null,ackK=null,lock=null,lastRk=null;
 document.body.dataset.role=isP?'p':'';
 const link=`${BASE}#x-${code}-p`,dlink=`${BASE}#x-${code}-display`;
 const save=()=>{S.v=(S.v||0)+1;return gr.set(S)};
 const players=()=>Object.entries(S.P||{}).filter(([p])=>!(S.kick||{})[p]).map(([p,x])=>({p,...x}));
 const rank=()=>players().sort((a,b)=>(b.sc||0)-(a.sc||0)||(a.j||0)-(b.j||0));
 const qkey=()=>S.qi+':'+(S.qAt||0),total=()=>S.mode=='quiz'?S.n:Infinity;
 const qText=()=>S.qs&&S.qs[S.qi]?(S.vote?vqF(S.qs[S.qi].q):qWithL(S.qs[S.qi].q,qL(S.qs[S.qi]))):'السؤال رقم '+(S.qi+1)+' · اسمعوا الحكم';
 const qAns=()=>S.qs&&S.qs[S.qi]&&(S.qs[S.qi].a||[]).length?S.qs[S.qi].a:null;
 const BSec=()=>S.bs||5,revMs=()=>5000,voCd=()=>3000,byRef=()=>S.hold||S.rauto===false||!!S.vote; /* التصويت ما ينتقل إلا بأمر الحكم */
 /* ---- التصويت: عدد الأصوات لكل اسم، والأكثر يطلع (ولو تعادلوا يطلعون كلهم) ---- */
 const tally=()=>{const c=S.opts.map(()=>0);Object.entries(S.A||{}).forEach(([p,a])=>{if(!(S.kick||{})[p]&&c[a.o]!=null)c[a.o]++});const mx=Math.max(0,...c);return{c,mx,win:mx?c.map((n,i)=>n==mx?i:-1).filter(i=>i>=0):[]}};
 /* اللي تحت الأول: اثنين، ومن تعادل معهم، والمنصة ما تتعدى خمسة */
 const voNext=()=>{const{c,mx,win}=tally();if(win.length>2)return[];const r=c.map((n,i)=>({n,i})).filter(x=>x.n&&x.n<mx).sort((a,b)=>b.n-a.n),k=r[1]?r[1].n:0;return r.filter((x,j)=>j<2||(x.n==k&&j<5-win.length)).map(x=>x.i)};
 const vPl=on=>ps=>`<div class=vpl>${ps.map(x=>`<span class="${on(x)?'on':''}">${esc(x.n)}</span>`).join('')}</div>`,wtNow=()=>S.vote&&S.ph=='q'&&!!S.tl&&(S.wt||SNOW()>=S.qAt+S.tl*1000),rName=()=>S.vote&&S.name=='تحدي الأسئلة'?'مين أكثر':S.name;
 /* ---- شاشات التصويت (العرض والجوال): تملأ الشاشة، والمقاسات بوحدة --u. كل حركة تبدأ من وقتها في الجولة عشان إعادة الرسم ما تعيدها ---- */
 const vWide=()=>innerWidth>innerHeight,vEl=t=>Math.max(0,(SNOW()-(t||0))/1000).toFixed(2);
 /* حجم الاسم من عرضه الحقيقي بالخط: أكبر حجم يكفيه في w بسطر أو سطرين بدون ما تنكسر كلمة */
 let vCx=null;const vEm=t=>{vCx=vCx||document.createElement('canvas').getContext('2d');vCx.font='800 100px ThmanyahLocal,sans-serif';return vCx.measureText(t).width/100},vFit=(t,base,w)=>{const W=String(t).trim().split(/\s+/);let L=vEm(W.join(' '));if(L*base<=w)return base;for(let i=1;i<W.length;i++)L=Math.min(L,Math.max(vEm(W.slice(0,i).join(' ')),vEm(W.slice(i).join(' '))));return Math.min(base,w*.95/L).toFixed(2)};
 document.fonts&&document.fonts.load('800 20px ThmanyahLocal').then(()=>S&&S.vote&&draw(),()=>{});
 const vIn=(h,cl,t)=>`<div class="vi ${cl||''}" style="--el:${vEl(t)}">${h}</div>`,vBeam='<div class=vbm></div>',vMid=h=>`<div class=vmd>${h}</div>`,vCen=h=>`<div class=vcn>${h}</div>`;
 const vTi=()=>`<div class=vti>${esc(rName())}</div>`,vQ=(cl,b)=>`<div class="vqq ${cl||''}" style="--f:${b*(qText().length>90?.68:qText().length>50?.82:1)}">${vqH(qText())}</div>`,vSq=()=>vQ('sm',vWide()?3.2:6.2);
 /* المنصة: المراكز حسب الأصوات (المتعادلين نفس المركز)، والأول بالنص */
 const vPods=()=>{const{c,win}=tally();if(!win.length||win.length>5)return[];let r=0,l=null;return[...win,...voNext()].map(i=>{if(c[i]!==l){l=c[i];r++}return{n:S.opts[i],r}})};
 const vPod=()=>{const L=vPods(),W=vWide(),N=L.length,m=N>3,w=Math.min(W?18:29,((W?84:96)-(W?1.4:2)*(N-1))/N),O=[];
  if(!N){const{win}=tally();return`<div class="vpd all"><div class=r1 style="--t:.15"><p>${win.map(i=>`<b style="--f:${vFit(S.opts[i],W?4.4:7.6,W?26:42)}">${esc(S.opts[i])}</b>`).join('')}</p><i>1</i></div></div>`}
  L.forEach((x,i)=>i%2?O.unshift(x):O.push(x));return`<div class="vpd${m?' many':''}">${O.map(x=>`<div class="r${Math.min(x.r,3)}" style="--t:${x.r==1?.15:x.r==2?.9:1.3}"><b style="--f:${vFit(x.n,W?(x.r==1?6.6:4.4):(x.r==1?11.5:7.4),w)}">${esc(x.n)}</b><i>${x.r}</i></div>`).join('')}</div>`};
 /* نجوم الجولة: صاحب أكثر ألقاب ثابت فوق، والباقين يمشون لفوق إذا ما كفّتهم الشاشة */
 const vStars=()=>{const m=new Map;(S.H||[]).filter(h=>h.vote).forEach(h=>h.w.forEach(n=>m.set(n,[...(m.get(n)||[]),String(vqF(h.q)).replace(/^\s*مين\s+/,'').replace(/[؟?]\s*$/,'')])));const L=[...m].sort((a,b)=>b[1].length-a[1].length),k=L.filter(x=>x[1].length==L[0][1].length).length;return k>3?[[],L]:[L.slice(0,k),L.slice(k)]};
 const vEnd=()=>{const[T,L]=vStars(),W=vWide(),sp=q=>q.map(x=>`<span>${vqH(x)}</span>`).join('');if(!T.length&&!L.length)return vIn(vTi()+vMid('<div class=vwq>ما فيه نتائج</div>'));
  return vIn(vTi()+(T.length?`<div class="vst${L.length?'':' solo'}">${T.map(([n,q])=>`<div><b style="--f:${vFit(n,(W?10:22)/(T.length>1?1.5:1),(W?84:88)/T.length-(T.length>1?4:0))}">${esc(n)}</b><p>${sp(q)}</p></div>`).join('')}</div>`:'')+(L.length?`<div class=vgs><div class=vgm><ul class=vgp>${L.map(([n,q])=>`<li><b style="--f:${vFit(n,W?4.6:11,W?28:86)}">${esc(n)}</b>${sp(q)}</li>`).join('')}</ul></div></div>`:'')+vBeam,'end',S.endAt)};
 const vRoll=()=>{const g=app.querySelector('.vgs'),u=g&&g.querySelector('ul');if(!u||matchMedia('(prefers-reduced-motion:reduce)').matches||u.offsetHeight<=g.clientHeight)return;const d=u.cloneNode(true);d.setAttribute('aria-hidden','true');u.after(d);g.classList.add('mv');g.style.setProperty('--gd',(u.offsetHeight/g.clientHeight*9).toFixed(1))};
 /* شاشة المرحلة الحالية: p=1 جوال اللاعب */
 const vStage=p=>{const ph=S.ph,W=vWide();
  if(ph=='lobby')return p?vIn(vTi()+vCen('<div class=vwq>شويات ونبدا</div>')+vBeam+vBeam,'sw',S.ts):vIn('<canvas class=vlb aria-hidden=true></canvas><canvas class=vlb aria-hidden=true></canvas>'+vTi()+vMid(`<div class=vjn>امسح وادخل</div><div class=vqr>${qrSvgX(link)}</div>`),'lob',S.ts);
  if(ph=='ready')return vIn(vTi()+vMid('')+'<div class="vnm vov" role=timer aria-label="يبدأ بعد ثلاث ثواني"><b>3</b><b>2</b><b>1</b></div>','',S.rk);
  if(ph=='q'){const t=S.tl?`<div class="vtm xcd" data-cd=tl>${Math.max(0,Math.ceil((S.qAt+S.tl*1000-SNOW())/1000))}</div>`:'',dv=vEl(S.qAt)<1.1?'<div class="vdv vov" aria-hidden=true onanimationend="this.remove()">1</div>':'',cd=wtNow();
   if(!p)return vIn(vCen(vQ('',W?4.8:7.4)+t)+vBeam+dv,'dive',S.qAt);
   const A=(S.A||{})[me.p],mv=inbox&&inbox.a&&inbox.a.k===qkey()?inbox.a.o:A?A.o:null;return vIn(vQ('',W?3.6:7.4)+t+`<div class="vgr${S.opts.length>9?' c4':''}">${S.opts.map((o,i)=>`<button type=button class="${mv===i?'on':''}" data-vo="${i}" ${cd?'disabled':''} style="--i:${Math.min(i,14)};--f:${vFit(o,W?2.7:6.4,W?18:40)}" aria-pressed="${mv===i}">${esc(o)}</button>`).join('')}</div><div class=vhn role=status>${cd?'انتهى وقت التصويت':mv==null?'':'وصل صوتك، وتقدر تغيّره'}</div>`+dv,'dive ask',S.qAt)}
  if(ph=='rev'){const{win}=tally();if(vMixing())return vIn(vSq()+vEnv()+vBeam,'go',S.revAt);if(!win.length)return vIn(vSq()+vCen('<div class=vwq>ما أحد صوّت</div>'));
   if(S.podAt)return vIn(vSq()+vBeam+vPod(),'pod',S.podAt);return vIn(vSq()+vEnv(win)+vBeam,'ok',S.revAt+(vStill?0:MXT))}
  return ph=='end'?vEnd():''};
 /* الظرف: يتمايل وقت الانتظار، ومع الكشف ينفتح وتطلع بطاقته، وبعد MXT ينكتب عليها الأول. الاسم ما يدخل الصفحة قبل وقته */
 const MXT=3200,vStill=matchMedia('(prefers-reduced-motion:reduce)').matches,vMixing=()=>S.vote&&S.ph=='rev'&&!S.podAt&&!vStill&&tally().win.length>0&&SNOW()<S.revAt+MXT;let mxT=0;
 const vEnv=win=>{const n=win?win.length:0,c=n>8?3:n>3?2:1,h=36/Math.ceil(n/c)/1.35;
  return`<div class=vnv style="--ef:${vEl(S.qAt)}" ${win?'':'aria-hidden=true'}><div class=vnb></div><div class=vnc style="--c:${c}">${n?win.map(i=>`<b style="--f:${vFit(S.opts[i],Math.min(vWide()?17:10,h),(56-(c-1)*3)/c)}">${esc(S.opts[i])}</b>`).join(''):''}</div><div class=vnp></div><div class=vna><span>؟</span></div></div>${win&&!vStill?'<canvas class=vcf aria-hidden=true></canvas>':''}`};
 /* قصاصات خفيفة مع الاسم، محسوبة من وقت الكشف */
 const vConf=()=>{const cv=app.querySelector('.vcf');if(!cv)return;const c=cv.getContext('2d'),C=['#f6e7c2','#fffaf0','#5fa3a4','#a9d3d2','#e0b85a'],R=i=>{const x=Math.sin(i*127.1+3.7)*43758.5;return x-Math.floor(x)},dp=Math.min(2,devicePixelRatio||1);
  const fr=()=>{if(!cv.isConnected)return;const t=(SNOW()-S.revAt-MXT)/1000,w=cv.clientWidth,h=cv.clientHeight,W=vWide(),u=W?Math.min(w/200,h/112.5):Math.min(w/100,h*.0052);if(cv.width!=Math.round(w*dp)||cv.height!=Math.round(h*dp)){cv.width=Math.round(w*dp);cv.height=Math.round(h*dp)}c.setTransform(dp,0,0,dp,0,0);c.clearRect(0,0,w,h);if(t>3.6)return cv.remove();
   for(let i=0;t>0&&i<50;i++){const o=Math.max(0,Math.min(1,(3.6-t-R(i+7))/1.2)),a=R(i)*6.283,v=(45+R(i+99)*130)*u*(1-Math.exp(-2.2*t));if(!o)continue;c.save();c.globalAlpha=o;c.translate(w/2+Math.cos(a)*v*(W?1.24:.62),h/2+Math.sin(a)*v*.8+13*u*t*t);c.rotate(a+t*(R(i+5)-.5)*5);c.scale(1,Math.cos(t*3.5*R(i+3)+i));c.fillStyle=C[i%5];c.fillRect(-1.1*u,-.8*u,2.4*u,1.5*u);c.restore()}requestAnimationFrame(fr)};fr()};
 /* شاشة الانتظار: الأسماء تطلع لفوق ورا الباركود، وأضواء تظهر وتختفي في أماكن عشوائية. كلها من الوقت المشترك */
 let lbS={},lbF=0;const vLob=()=>{const cv=app.querySelectorAll('.vlb');if(!cv.length)return;const me=++lbF,cl=x=>Math.max(0,Math.min(1,x)),sm=x=>(x=cl(x),x*x*(3-2*x)),R=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},g=cv[0].getContext('2d'),N=cv[1].getContext('2d'),L=S.opts,W=vWide();let w=0,h=0,dp=1,u=1,hl=[];
  const size=()=>{w=cv[0].clientWidth;h=cv[0].clientHeight;dp=Math.min(2,devicePixelRatio||1);u=W?Math.min(w/100,h*.017778):Math.min(w/100,h*.0052);cv.forEach(c=>{c.width=Math.round(w*dp);c.height=Math.round(h*dp)});lbS={};const o=cv[0].getBoundingClientRect();hl=[['.vti',1.5,2.4],['.vjn',1.5,2.2],['.vqr',1.45,1.45]].map(([q,a,b])=>{const r=app.querySelector(q).getBoundingClientRect();return[r.left+r.width/2-o.left,r.top+r.height/2-o.top,r.width/2*a+3*u,r.height/2*b+2*u]})};
  /* الاسم صورة جاهزة باهتة ومنورة، عشان ما تبان فواصل الحروف مع الشفافية */
  const spr=(t,s,on)=>{const z=Math.ceil(s*dp),k=t+'|'+z+'|'+on;if(lbS[k])return lbS[k];const c=document.createElement('canvas');c.width=Math.ceil(vEm(t)*z+z*.4);c.height=z*2;const x=c.getContext('2d');x.font='800 '+z+'px ThmanyahLocal,sans-serif';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.fillStyle=on?'#fff3cf':'#bed6d6';x.fillText(t,c.width/2,z);return lbS[k]={c,z}};
  const name=(t,x,y,s,a,l)=>[[0,1-l],[1,l]].forEach(([on,v])=>{if(a*v<.01)return;const p=spr(t,s,on),k=s/p.z;N.globalAlpha=cl(a*v);N.drawImage(p.c,x-p.c.width*k/2,y-p.c.height*k/2,p.c.width*k,p.c.height*k)});
  const fr=()=>{if(me!==lbF||!cv[0].isConnected)return;if(!w||cv[0].clientWidth!=w||cv[0].clientHeight!=h)size();const t=vStill?40:((SNOW()-(S.ts||0))/1e3)%1e5;[g,N].forEach(c=>{c.setTransform(dp,0,0,dp,0,0);c.clearRect(0,0,w,h)});
   const G=[];for(let i=0;i<6;i++){const P=5.5+R(i+50)*3.5,q=t/P+R(i+70),k=Math.floor(q),a=Math.sin((q-k)*Math.PI)**2,x=w*((i%3+.1+R(i*31+k*7.3)*.8)/3),y=h*(.08+R(i*17+k*5.1+3)*.84),r=(W?15+R(k*3+i)*9:28+R(k*3+i)*16)*u;if(a<.01)continue;G.push([x,y,r,a]);const c=g.createRadialGradient(x,y,0,x,y,r*1.3);c.addColorStop(0,'rgba(246,231,194,'+.46*a+')');c.addColorStop(.45,'rgba(246,231,194,'+.18*a+')');c.addColorStop(1,'rgba(246,231,194,0)');g.fillStyle=c;g.fillRect(x-r*1.3,y-r*1.3,r*2.6,r*2.6)}
   const K=Math.min(W?5:3,L.length),cw=w/K;for(let k=0;k<K;k++){const l=L.filter((_,i)=>i%K==k),gap=Math.max((W?13:22)*u,(h+12*u)/l.length),per=gap*l.length;l.forEach((n,i)=>{const d=R(k*7+i),s=Math.min(((W?3.6:6)+d*(W?2:2.4))*u,cw*.84/vEm(n)),y=h+6*u-(((t*u*(2+R(k)*1.1)*(W?1:1.7)+i*gap+R(k+3)*per)%per)+per)%per,x=cw*(k+.5)+Math.sin(t*.3+k*2+i)*u,o=Math.max(0,...G.map(e=>e[3]*sm(1.35-Math.hypot(x-e[0],y-e[1])/e[2])));name(n,x,y,s,(.18+o*.82)*sm((h+2*u-y)/(8*u))*sm((y+2*u)/(8*u)),o)})}
   hl.forEach(([x,y,a,b])=>{N.save();N.globalCompositeOperation='destination-out';N.globalAlpha=1;N.translate(x,y);N.scale(a,b);const q=N.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'#000');q.addColorStop(.62,'#000');q.addColorStop(1,'rgba(0,0,0,0)');N.fillStyle=q;N.fillRect(-1,-1,2,2);N.restore()});
   if(!vStill)requestAnimationFrame(fr)};fr()};
 const vMix=()=>{vLob();clearTimeout(mxT);if(vMixing())mxT=setTimeout(draw,S.revAt+MXT-SNOW()+20);vConf()};
 const vPaint=h=>{const o=app.querySelector('.vx'),y=o?o.scrollTop:0;app.innerHTML=`<div class="vx ${vWide()?'D':'P'}">${h}</div><a class=vbk href="#"><button class="b g">← القائمة</button></a>`;if(S&&S.ph=='end')vRoll();if(S)vMix();if(S&&S.ph=='q')app.querySelector('.vx').scrollTop=y};
 const drawV=P=>{vPaint(P||S.ph!='lobby'?vStage(1):vIn(vMid('<div class=vwq>جاري التسجيل…</div>')));hotOff();
  document.querySelectorAll('[data-vo]').forEach(b=>b.onclick=()=>{const o=+b.dataset.vo;if(S.ph!='q'||wtNow())return;put({a:{k:qkey(),o,at:SNOW()}});drawP()})};
 /* لوحة الحكم: قائمة بسيطة بدل المسرح */
 const vRef=()=>{const L=vPods(),{win}=tally(),X=L.length?L:win.map(i=>({n:S.opts[i],r:1}));return X.length?`<div class="xlb vvl">${X.map(x=>`<div class=xrow><b class=xk>${x.r}</b><span class=xn>${esc(x.n)}</span></div>`).join('')}</div>`:'<div class=vcnt>ما أحد صوّت</div>'};
 const vRefEnd=()=>{const[T,L]=vStars(),X=[...T,...L];return X.length?`<div class="xlb vvl">${X.map(([n,q])=>`<div class=xrow><span class=xn><b>${esc(n)}</b><small class=mut style="display:block">${q.map(esc).join(' · ')}</small></span></div>`).join('')}</div>`:'<p class=mut>ما فيه نتائج</p>'};
 const voters=edit=>{const r=players();return r.length?`<div class="xlb vvl">${r.map(x=>`<div class=xrow><span class=xn>${esc(x.n)}</span>${edit?`<button class=rx onclick="xF.kick('${x.p}',this)" title="حذف المتسابق">✕</button>`:''}</div>`).join('')}</div>`:'<p class=mut style="margin:0">ما فيه لاعبين للحين</p>'};
 const nmOf=p=>S.P[p]?S.P[p].n:'';
 const medal=i=>i==0?'🥇':i==1?'🥈':i==2?'🥉':(i+1);
 const qrSvgX=u=>{try{const q=qrcode(0,'M');q.addData(u);q.make();return q.createSvgTag(4,0)}catch(e){return''}};
 const qrCard=()=>`<div class="card wd"><div class=qrg>${[{n:'المتسابقين',c:'var(--g1)',u:link},{n:'شاشة العرض',c:'#555',u:dlink}].map(x=>`<div class=qri><div class=pill style="background:${x.c}">${x.n}</div><div class=qrimg>${qrSvgX(x.u)}</div><button class="b g" data-u="${x.u}" onclick="cp(this.dataset.u,this)">نسخ الرابط</button><div class=qra><button class="b g" data-u="${x.u}" data-n="${x.n}" onclick="shr(this.dataset.u,this.dataset.n)">↗ مشاركة</button><a class="b g" href="${x.u}" target=_blank rel=noopener>⧉ فتح</a></div></div>`).join('')}</div></div>`;
 /* ---- قرارات الحكم ---- */
 const toReady=qi=>{S.ph='ready';S.qi=qi;S.rk=SNOW();S.rdy={};S.A={};S.bz=null;S.hold=false;S.wt=0};
 const startQ=()=>{S.ph='q';S.wt=0;S.qAt=SNOW();S.A={};S.bz={q:[],cur:null,at:0,ack:false,judge:false,att:0,seen:{}};S.base={};players().forEach(x=>S.base[x.p]=x.sc||0)};
 const scoreTyped=()=>{const ok=Object.entries(S.A).filter(([,a])=>a.ok&&!a.sur).sort((x,y)=>x[1].at-y[1].at),qp={};ok.forEach(([p],i)=>qp[p]=XPTS(i));
  players().forEach(x=>{S.P[x.p].sc=(S.base&&S.base[x.p]!=null?S.base[x.p]:(x.sc||0))+(qp[x.p]||0)});Object.keys(S.A).forEach(p=>S.A[p].pts=qp[p]||0)};
 const hsnap=()=>{S.H=S.H||[];const e=S.vote?(({c,win})=>({qi:S.qi,q:S.qs[S.qi].q,vote:1,w:win.map(i=>S.opts[i]),A:[],vt:c.map((n,i)=>[S.opts[i],n]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])}))(tally()):{qi:S.qi,q:S.qs&&S.qs[S.qi]?qStrip(S.qs[S.qi].q):'',l:S.qs&&S.qs[S.qi]?S.qs[S.qi].l:'',a:(qAns()||[])[0]||'',bell:!!S.bell,A:Object.entries(S.A||{}).map(([p,a])=>({n:nmOf(p),t:a.t||'',ok:!!a.ok,sur:!!a.sur,pts:a.pts||0,dt:a.at&&S.qAt?Math.max(0,a.at-S.qAt):null})).sort((x,y)=>(x.dt??1e12)-(y.dt??1e12))};const i=S.H.findIndex(h=>h.qi===S.qi&&h.k===qkey());e.k=qkey();if(i>=0)S.H[i]=e;else S.H.push(e);if(S.H.length>80)S.H.shift()};
 const toRev=()=>{S.ph='rev';S.revAt=SNOW();S.podAt=0;S.hold=false;if(!S.bell&&!S.vote)scoreTyped();S.bz=S.bz&&{...S.bz,judge:false};hsnap()};
 const next=()=>{if(S.qi+1>=total()){S.ph='end';S.endAt=SNOW();statFin()}else toReady(S.qi+1)};
 const nextBz=()=>{const b=S.bz;b.judge=false;b.ack=false;b.cur=b.q.shift()||null;b.at=b.cur?SNOW():0};
 const proc=()=>{if(!S||!isRef)return;let ch=false;const now=SNOW(),presses=[];
  Object.entries(I).forEach(([p,d])=>{if(!d||(S.kick||{})[p])return;
   if(!S.P[p]&&d.n){S.P[p]={n:String(d.n).slice(0,30),sc:0,j:d.ts||now};ch=true}
   else if(S.P[p]&&d.n&&S.P[p].n!==String(d.n).slice(0,30)){S.P[p].n=String(d.n).slice(0,30);ch=true}
   if(!S.P[p])return;
   if(S.ph=='ready'&&!S.vote&&d.r===S.rk&&!S.rdy[p]){S.rdy[p]=1;ch=true}
   if(S.ph=='q'&&S.vote){const o=d.a&&d.a.k===qkey()?d.a.o:null;if(Number.isInteger(o)&&S.opts[o]!=null&&(!S.A[p]||S.A[p].o!==o)){S.A[p]={o,at:d.a.at||now};ch=true}}
   else if(S.ph=='q'&&!S.bell&&d.a&&d.a.k===qkey()&&!S.A[p]){const t=String(d.a.t||'').slice(0,80),sur=!!d.a.sur,ans=qAns()||[];S.A[p]={t,at:d.a.at||now,sur,ok:!sur&&nm(t)!==''&&ans.some(x=>nm(x)==nm(t))};ch=true}
   if(S.ph=='q'&&S.bell&&S.bz&&d.b&&d.b.k===qkey()&&S.bz.seen[p]!==d.b.n){S.bz.seen[p]=d.b.n;presses.push({p,at:d.b.at||now});ch=true}
   if(S.ph=='q'&&S.bell&&S.bz&&S.bz.cur===p&&!S.bz.ack&&d.k===S.bz.at){S.bz.ack=true;S.bz.at=now;ch=true}});
  presses.sort((a,b)=>a.at-b.at).forEach(({p})=>{const b=S.bz;if(b.cur===p||b.q.includes(p))return;if(!b.cur){b.cur=p;b.at=now;b.ack=false;b.judge=false}else b.q.push(p)});
  const ps=players();
  if(S.ph=='ready'&&!S.vote&&ps.length&&ps.every(x=>S.rdy[x.p])){startQ();ch=true}
  if(S.ph=='q'&&!S.bell&&ps.length&&ps.every(x=>S.A[x.p])){if(!S.vote){toRev();ch=true}} /* التصويت يبقى مفتوح لين الحكم يكشف أو يخلص الوقت */
  if(ch)save()};
 window.xF={
  start:()=>{if(!players().length)return alert('ما فيه متسابقين للحين');toReady(0);save()},
  go:()=>{if(S.ph=='ready'){startQ();save()}},
  endQ:()=>{if(S.ph=='q'){toRev();save()}},
  ok:v=>{const b=S.bz;if(!b||!b.cur||S.ph!='q')return;const p=b.cur;if(v){const pts=XPTS(b.att);S.A[p]={ok:true,at:b.at,pts};S.P[p].sc=(S.base[p]!=null?S.base[p]:S.P[p].sc||0)+pts;b.cur=null;b.q=[];toRev()}else{S.A[p]={ok:false,pts:0};b.att++;nextBz()}save()},
  skip:()=>{if(S.ph=='q'){toRev();save()}},
  hold:()=>{S.hold=!S.hold;if(!S.hold)S.revAt=SNOW();save()},
  rauto:()=>{S.rauto=S.rauto===false;S.hold=false;if(S.ph=='rev')S.revAt=SNOW();save()},
  pod:()=>{if(S.vote&&S.ph=='rev'&&!S.podAt){S.podAt=SNOW();save()}},
  nxt:()=>{if(S.ph=='rev'){next();save()}},
  flip:p=>{if(S.ph!='rev'||S.bell||!S.A[p])return;S.A[p].ok=!S.A[p].ok;if(S.A[p].ok)S.A[p].sur=false;scoreTyped();hsnap();S.hold=true;save()},
  adj:(p,d)=>{if(!S.P[p])return;S.P[p].sc=(S.P[p].sc||0)+d;if(S.base&&S.base[p]!=null)S.base[p]+=d;save()},
  kick:(p,b)=>{if(!b.dataset.c){b.dataset.c=1;b.textContent='تأكيد؟';setTimeout(()=>{if(b.isConnected){b.dataset.c='';b.textContent='✕'}},3000);return}S.kick=S.kick||{};S.kick[p]=1;save()},
  bell:()=>{if(S.mode!='quiz'||S.vote||S.ph=='q')return;S.bell=!S.bell;save()},
  tl:()=>{if(S.mode!='quiz'||S.ph=='q')return;S.tl=S.tl?0:(S.sec||QTL());save();draw()},
  sec:d=>{if(S.mode!='quiz'||S.ph=='q')return;S.sec=S.tl=clampN(secStep(S.tl||S.sec||QTL(),d),3,120);save();draw()},
  bsec:d=>{if(S.ph=='q')return;S.bs=clampN(secStep(BSec(),d),2,60);save();draw()},
  hideA:()=>{hideA=!hideA;draw()},
  endAll:b=>{if(!b.dataset.c){b.dataset.c=1;b.textContent='اضغط مرة ثانية لإنهاء الجولة';setTimeout(()=>{if(b.isConnected){b.dataset.c='';draw()}},3000);return}if(S.ph!='end'){statFin();S.endAt=SNOW()}S.ph='end';save()},
  again:async keep=>{if(!keep)players().forEach(x=>S.P[x.p].sc=0);if(S.mode=='quiz'){const n=S.inf?Math.max(300,S.n||0):(S.n||10),sr=S.src||{};let qs;if(sr.ids)qs=idsPick(sr.ids,S.vote,n);else if(S.vote)qs=votePick(sr.ql,n);else{GQ=gqFrom(sr.qm,sr.ql);qs=await xPickQs(n);GQ=null}if(qs.length)S.qs=qs;S.n=S.qs.length}S.hist=[];S.H=[];toReady(0);save()}};
 /* ---- الرسم ---- */
 const lb=(me,edit)=>{const r=rank();return r.length?`<div class=xlb>${r.map((x,i)=>`<div class="xrow${x.p===me?' me':''}"><b class=xk>${medal(i)}</b><span class=xn>${esc(x.n)}</span>${edit?`<span class=pts><button onclick="xF.adj('${x.p}',-1)">−</button><b>${x.sc||0}</b><button onclick="xF.adj('${x.p}',1)">+</button></span><button class=rx onclick="xF.kick('${x.p}',this)" title="حذف المتسابق">✕</button>`:`<b class=xs>${x.sc||0}</b>`}</div>`).join('')}</div>`:'<p class=mut style="margin:0">ما فيه متسابقين للحين</p>'};
 const resTable=(edit)=>{const ps=players(),A=S.A||{};const rows=ps.map(x=>({x,a:A[x.p]})).sort((u,v)=>((v.a&&v.a.ok)?1:0)-((u.a&&u.a.ok)?1:0)||((u.a&&u.a.at)||9e15)-((v.a&&v.a.at)||9e15));
  return `<div class=xlb>${rows.map(({x,a})=>`<div class="xrow ${a&&a.ok?'ok':a?'no':''}"><b class=xk>${a?(a.ok?'✅':a.sur?'🏳':'❌'):'—'}</b><span class=xn>${esc(x.n)}${a&&a.t?` <span class=mut>«${esc(a.t)}»</span>`:''}</span><b class=xs>${a&&a.pts?'+'+a.pts:''}</b>${edit&&!S.bell&&a?`<button class="b g sm" onclick="xF.flip('${x.p}')">${a.ok?'اعتبرها غلط':'اعتبرها صح'}</button>`:''}</div>`).join('')}</div>`};
 const stage=(ref)=>{const ps=players(),nT=total(),qn=`السؤال ${S.qi+1}${nT<Infinity?' من '+nT:''}`;
  if(S.vote&&S.ph=='lobby')return`<div class=q>${ps.length} متسابق</div><div class=mut>اللاعبين يدخلون بالباركود من شاشة العرض</div>`;
  if(S.ph=='lobby')return`<div class=q>انضموا من الباركود</div><div class=xqr>${qrSvgX(link)}</div><div class=mut style="direction:ltr;word-break:break-all">${esc(link)}</div><div class=q style="font-size:22px">${ps.length} متسابق</div><div class=pkg style="justify-content:center">${ps.map(x=>`<span class=pill style="background:var(--g1)">${esc(x.n)}</span>`).join('')}</div>`;
  if(S.vote&&S.ph=='ready')return`${ref?`<div class=mut>${qn}</div>`:''}<div class="big xcd vcd" data-cd=go>${Math.max(1,Math.ceil((S.rk+voCd()-SNOW())/1000))}</div>`;
  if(S.ph=='ready')return`<div class=mut>${qn}</div><div class=q>هل أنتم جاهزين؟</div><div class=pkg style="justify-content:center">${ps.map(x=>`<span class="pill" style="background:${S.rdy[x.p]?'var(--g1)':'#667'}">${S.rdy[x.p]?'✅':'⏳'} ${esc(x.n)}</span>`).join('')}</div><div class=mut>${ps.filter(x=>S.rdy[x.p]).length}/${ps.length} جاهزين</div>`;
  if(S.vote&&S.ph=='q'){const n=ps.filter(x=>S.A[x.p]).length;return`${ref?`<div class=mut>${qn}</div>`:''}<div class="q xqt vask">${esc(qText())}</div>${wtNow()?'<div class=vcnt>انتهى الوقت. اكشف الأول وقت ما تبي</div>':S.tl?`<div class="big xcd xtl" data-cd=tl>${Math.max(0,Math.ceil((S.qAt+S.tl*1000-SNOW())/1000))}</div>`:''}${ref?`<div class=vcnt>${n}/${ps.length} صوّتوا</div>${vPl(x=>S.A[x.p])(ps)}`:''}`}
  if(S.vote&&S.ph=='rev')return`${ref?`<div class=mut>${qn}</div>`:''}<div class="q xqt vrq">${esc(qText())}</div>${vRef()}`;
  if(S.vote&&S.ph=='end')return vRefEnd();
  if(S.ph=='q'){let h=`${ref?`<div class=mut>${qn}${S.bell?' · 🔔 وضع الجرس':''}</div>`:''}<div class="q xqt">${esc(qText())}</div>`;
   if(ref&&qAns())h+=`<div class=xans>${hideA?'••••':esc(qAns().join('، '))} <button class="b g sm" onclick="xF.hideA()">${hideA?'👁 إظهار':'🙈 إخفاء'}</button></div>`;
   if(!S.bell){const n=Object.keys(S.A||{}).length;if(S.tl)h+=`<div class="big xcd xtl" data-cd=tl>${S.tl}</div>`;if(ref)h+=`<div class=q style="font-size:22px">${n}/${ps.length} جاوبوا</div><div class=pkg style="justify-content:center">${ps.map(x=>`<span class=pill style="background:${S.A[x.p]?'var(--g1)':'#667'}">${S.A[x.p]?'✓':'…'} ${esc(x.n)}</span>`).join('')}</div>`;if(ref)h+=`<div class=xlb style="margin-top:10px">${ps.filter(x=>S.A[x.p]).map(x=>{const a=S.A[x.p];return`<div class="xrow ${a.ok?'ok':'no'}"><b class=xk>${a.ok?'✅':a.sur?'🏳':'❌'}</b><span class=xn>${esc(x.n)} <span class=mut>${a.sur?'استسلم':'«'+esc(a.t)+'»'}</span></span></div>`}).join('')}</div>`}
   else{const b=S.bz||{};if(b.cur){h+=`<div class="xbz"><div class=q>🔔 ${esc(nmOf(b.cur))} يجاوب</div><div class="big xcd" data-cd=bz>${BSec()}</div>${b.q.length?`<div class=mut>بالطابور: ${b.q.map(p=>esc(nmOf(p))).join('، ')}</div>`:''}</div>`;if(ref)h+=`<div class=xjg>${b.judge?'<div class=q style="font-size:20px">جاوب صح؟</div>':''}<div class=rpj><button class=b onclick="xF.ok(1)">✅ صح لـ ${esc(nmOf(b.cur))}</button><button class="b r" onclick="xF.ok(0)">❌ غلط</button></div></div>`}else h+=`<div class=q style="font-size:24px">🔔 اضغطوا الجرس!</div>`}
   return h}
  if(S.ph=='rev'){const a=qAns();return`${ref?`<div class=mut>${qn}</div>`:''}<div class="q xqt">${esc(qText())}</div>${a?`<div class=xans>الإجابة: <b>${esc(a[0])}</b></div>`:''}${ref?resTable(ref):''}<div class=mut style="margin-top:10px">${S.hold||S.rauto===false?'⏸ بانتظار الحكم':`${S.qi+1>=nT?'النتيجة النهائية':'السؤال الجاي'} بعد <b class=xcd data-cd=rev>5</b>`}</div>`}
  if(S.ph=='end')return`<div class=big>🏆</div><div class=q>النتيجة النهائية</div>${lb(null,false)}`;return''};
 const refCtl=()=>{const ps=players();let b='';
  if(S.ph=='lobby')b+=`<button class=b onclick="xF.start()" ${ps.length?'':'disabled'}>▶ ابدأ الجولة (${ps.length})</button>`;
  if(S.ph=='ready')b+=`<button class=b onclick="xF.go()">${S.vote?'▶ ابدأ بدون عد':'▶ ابدأ السؤال الآن'}</button>`;
  if(S.ph=='q'&&S.vote)b+=`<button class="b${wtNow()||ps.length&&ps.every(x=>S.A[x.p])?'':' g'}" onclick="xF.endQ()">🔦 اكشف الأول</button>`;
  else if(S.ph=='q')b+=S.bell?`<button class="b g" onclick="xF.skip()">تخطي السؤال (بدون نقاط)</button>`:`<button class="b g" onclick="xF.endQ()">⏹ إنهاء السؤال وعرض النتيجة</button>`;
  const pw=S.vote&&S.ph=='rev'&&!S.podAt&&tally().win.length;if(pw){const w=vMixing();if(w)setTimeout(draw,S.revAt+MXT-SNOW()+60);b+=`<button class=b onclick="xF.pod()" ${w?'disabled':''}>🏆 طلّع المنصة</button>`}
  if(S.ph=='rev'&&!pw)b+=`<button class=b onclick="xF.nxt()">${S.vote?(S.qi+1>=total()?'النتائج النهائية ←':'السؤال التالي ←'):'🏆 إخفاء الترتيب والتالي'}</button>${S.vote||S.rauto===false?'':`<button class="b g" onclick="xF.hold()">${S.hold?'▶ كمّل العد':'⏸ وقّف العد'}</button>`}`;
  if(S.ph!='end'&&!S.vote)b+=`<button class="b g" onclick="xF.rauto()">⏱ إخفاء الترتيب: ${S.rauto===false?'بأمر الحكم':'تلقائي بعد '+revMs()/1000+' ثواني'}</button>`;
  if(S.ph=='end'&&S.vote)b+=`<button class=b onclick="xF.again(1)">🔁 جولة تصويت جديدة</button>`;
  else if(S.ph=='end')b+=`<button class=b onclick="xF.again(1)">جولة جديدة (نكمل النقاط)</button><button class="b g" onclick="xF.again(0)">جولة جديدة (من الصفر)</button>`;
  return`<div class=card><b>لوحة الحكم</b><div class=xctl>${b}${S.mode=='quiz'?`${S.vote?'':`<button class="b g" onclick="xF.bell()" ${S.ph=='q'?'disabled':''}>🔔 وضع الجرس: ${S.bell?'مفعّل':'متوقف'}</button>`}${S.bell?'':`<button class="b g" onclick="xF.tl()" ${S.ph=='q'?'disabled':''}>⏱ وقت السؤال: ${S.tl?S.tl+' ثانية':'بدون'}</button>`}`:''}${S.ph!='end'&&S.ph!='lobby'?'<button class="b g" onclick="xF.endAll(this)">🏁 إنهاء الجولة</button>':''}</div>${S.ph!='end'&&(S.bell||S.tl)?`<div class=tsts>${S.bell?stepH('🔔 وقت الإجابة بعد الجرس',BSec(),'xF.bsec',S.ph=='q'):stepH('⏱ ثواني السؤال',S.tl,'xF.sec',S.ph=='q')}</div>`:''}<p class=mut style="margin:8px 0 0">${S.vote?'التصويت سري: يطلع عدد الأصوات بس، وكل لاعب يقدر يغيّر صوته لين يخلص الوقت أو تكشف الأول. الأول ما يطلع إلا إذا ضغطت «اكشف الأول»، وبعده «طلّع المنصة» تطلع الثاني والثالث.':S.bell?'الجرس: أول من يضغط عنده '+BSec()+' ثواني يجاوب بصوته، وبعدها تختار صح أو غلط. الغلط ينقل الدور للي بعده في الطابور.':'الإجابات تنصحح تلقائياً، وتقدر تقلب أي إجابة في شاشة النتيجة.'+(S.tl?' كل سؤال له '+S.tl+' ثانية.':'')}${S.vote?'':' النقاط: الصح 10، وأسرع ثلاثة +3 / +2 / +1.'}</p></div>`};
 const rkOv=()=>{const r=rank(),A=S.A||{},B=S.base||{},nT=total(),prev=players().sort((a,b)=>((B[b.p]!=null?B[b.p]:b.sc||0)-(B[a.p]!=null?B[a.p]:a.sc||0))||(a.j||0)-(b.j||0)),pr={};prev.forEach((x,i)=>pr[x.p]=i);
  const k=S.qi+':'+S.revAt,an=k!==lastRk;lastRk=k;const man=S.hold||S.rauto===false,el=Math.min(5,Math.max(0,(SNOW()-S.revAt)/1000)),a0=qAns();
  return`<div class="xrk${an?'':' noan'}" role=dialog aria-label="الترتيب"><div class="card xrkc"><div class=xrkh><span class=xrkt>🏆 الترتيب</span><span class=mut>بعد السؤال ${S.qi+1}${nT<Infinity?' من '+nT:''}</span></div>${a0?`<div class=xrka>الإجابة: <b>${esc(a0[0])}</b></div>`:''}<div class=xrkl>${r.map((x,i)=>{const a=A[x.p],d=(pr[x.p]!=null?pr[x.p]:i)-i;return`<div class="xrkr${i==0?' top':''}" style="--i:${i}"><b class=xrkn>${medal(i)}</b><span class=xrkp>${esc(x.n)}</span>${d>0?`<span class="xrkm up">▲ ${d}</span>`:d<0?`<span class="xrkm dn">▼ ${-d}</span>`:''}${a&&a.pts?`<span class=xrkg>+${a.pts}</span>`:''}<b class=xrks>${x.sc||0}</b></div>`}).join('')}</div><div class=xrkf>${man?'⏸ بانتظار الحكم':`يختفي بعد <b class=xcd data-cd=rev>5</b> ثواني`}</div>${man?'':`<div class=xrkbar><i style="animation-delay:-${el.toFixed(2)}s"></i></div>`}</div></div>`};
 function draw(){if(!S)return app.innerHTML=SKEL(3);
  if(isP)return drawP();
  if(!isRef&&S.vote){window._qr=null;window.qrSync&&qrSync();vPaint(vStage(0));document.body.dataset.role='vd';window._hlR=draw;return}
  if(!isRef){window._qr=null;window.qrSync&&qrSync();app.innerHTML=`<div class="wd rtop" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div><div class="wd xdsp"><div class="card xst xstD">${stage(false)}</div></div>${S.ph=='rev'?rkOv():''}`;window._hlR=draw;return}
  window._qr=isRef?qrCard:null;window.qrSync&&qrSync();
  if(isRef&&S&&S.ph=='lobby'){let k='lh_qra_x'+code,sn=0;try{sn=sessionStorage.getItem(k);sessionStorage.setItem(k,'1')}catch(e){}if(!sn)setTimeout(()=>{if(window._qr===qrCard&&!document.querySelector('.qo,.tw'))window.qrOpen&&qrOpen()},600)}
  app.innerHTML=`<div class="wd rtop" style="text-align:start;margin-top:0"><a href="#"><button class="b g">← القائمة</button></a></div><div class="wd xgrid"><div><div class="card xst"><div class=xnm>${esc(rName())}</div>${stage(isRef)}</div>${isRef?refCtl():''}</div><div class=card>${S.vote?`<h2>👥 اللاعبين</h2>${voters(isRef)}`:`<h2>🏆 الترتيب</h2>${lb(null,isRef)}`}</div></div>${isRef?xhCard():''}`;window._hlR=draw}
 function xhCard(){const H=(S.H||[]).slice().reverse();if(!H.length)return'';const op=window._hlo||(window._hlo={});
  return `<div class="card wd hlc"><div class=hlhd><b>📜 سجل الأسئلة</b><span class=mut>${H.length} سؤال · الوقت من لحظة ظهور السؤال</span></div>${H.map((h,ix)=>{const k='x'+h.k,o=op[k]!=null?op[k]:ix==0,nOk=h.A.filter(a=>a.ok).length;
   if(h.vote)return `<div class=hle><div class=hlh data-hk="${k}"><span class="l hll">${h.qi+1}</span><div style="flex:1;min-width:0"><div class=hlq>${esc(h.q)}</div><div class=mut>${h.w.length?'👑 <b>'+h.w.map(esc).join(' و ')+'</b>':'ما أحد صوّت'}</div></div><span class="mut hla">${o?'إخفاء':'التفاصيل'}</span></div>${o?`<div class=hlb>${(h.vt||[]).map(([n,c])=>`<div class=hlr><b style="flex:1;min-width:0">${esc(n)}</b><span>${c}</span></div>`).join('')||'<div class=mut>ما أحد صوّت</div>'}</div>`:''}</div>`;
   return `<div class=hle><div class=hlh data-hk="${k}"><span class="l hll">${h.qi+1}</span><div style="flex:1;min-width:0"><div class=hlq>${h.q?esc(h.q):'سؤال من الحكم بصوته'}</div><div class=mut>${h.a?'الإجابة: <b>'+esc(h.a)+'</b> · ':''}${nOk} من ${h.A.length} صح</div></div><span class="mut hla">${o?'إخفاء':'التفاصيل'}</span></div>${o?`<div class=hlb>${h.A.length?h.A.map((a,i)=>`<div class="hlr ${a.ok?'ok':'no'}"><b class=hln>${i+1}</b>${a.ok?'✅':a.sur?'🏳':'❌'} <b>${esc(a.n)}</b> ${h.bell?(a.ok?'جاوب صح':'جاوب غلط'):a.sur?'استسلم':'«'+esc(a.t)+'»'}${a.pts?` <span class=hlp>+${a.pts}</span>`:''}${a.dt!=null?` <span class="mut hls">بعد ${(a.dt/1000).toFixed(1)} ث</span>`:''}</div>`).join(''):'<div class=mut>ما أحد جاوب</div>'}</div>`:''}</div>`}).join('')}</div>`}
 /* ---- جوال المتسابق ---- */
 let me=null,inbox=null;try{me=JSON.parse(localStorage.getItem('lh_xp_'+code)||'null')}catch(e){}
 const IN=()=>db.doc('xin/'+code+'/'+me.p);
 let putN=0;const send1=(n,k)=>IN().set(inbox).catch(()=>{if(n===putN&&k<6)setTimeout(()=>n===putN&&send1(n,k+1),800*(k+1))});
 const put=o=>{inbox=Object.assign({},inbox||{n:me.n,ts:SNOW()},o);send1(++putN,0)};
 function joinForm(){if(S&&S.vote)vPaint(vIn(`<form class=vf onsubmit="return false"><h1>${esc(rName())}</h1><label for=xjn>اكتب اسمك</label><input id=xjn maxlength=30 autocomplete=off><button type=button class=b id=xjb>دخول</button></form>`));else app.innerHTML=`<a href="#"><button class="b g">← القائمة</button></a><div class="card xjf"><h1>${S?esc(S.name):'الجولة'}</h1><label for=xjn>اكتب اسمك أو اسم فريقك</label><input id=xjn maxlength=30 placeholder="الاسم" autocomplete=off><button class=b id=xjb>دخول</button></div>`;
  const go=()=>{const n=$('#xjn').value.trim();if(!n)return;me={p:Math.random().toString(36).slice(2,10),n};try{localStorage.setItem('lh_xp_'+code,JSON.stringify(me))}catch(e){}inbox=null;put({n,ts:SNOW()});draw()};$('#xjb').onclick=go;$('#xjn').onkeydown=e=>{if(e.key=='Enter')go()}}
 let draft='',surC=null;
 function fxShow(ok,t1,t2){if(typeof fxMode=='function'&&fxMode()=='bg')return fxBg(ok);const d=document.createElement('div');d.className='fx fxt '+(ok?'ok':'no');d.innerHTML=`<div class=e>${ok?'🎉':'❌'}</div><div class=t>${t1}</div>${t2?`<div class=t>${t2}</div>`:''}`;document.body.appendChild(d);setTimeout(()=>d.remove(),2000)}
 function drawP(){if(!me)return joinForm();const P=S.P[me.p];window._qr=null;window.qrSync&&qrSync();
  if((S.kick||{})[me.p])return app.innerHTML=`<a href="#"><button class="b g">← القائمة</button></a><div class=card style="text-align:center"><div class=q>انحذفت من الجولة</div><button class="b g" onclick="localStorage.removeItem('lh_xp_${code}');location.reload()">دخول باسم جديد</button></div>`;
  if(S.vote)return drawV(P);
  const r=rank(),ri=r.findIndex(x=>x.p===me.p),A=(S.A||{})[me.p],ps=players();let body='';
  if(S.ph=='rev'&&lastFx!==S.qi+':'+S.revAt){lastFx=S.qi+':'+S.revAt;fxShow(!!(A&&A.ok),A?(A.ok?'إجابة صحيحة!':A.sur?'استسلمت':'إجابة خاطئة'):'ما جاوبت',A&&A.ok?'+'+(A.pts||0)+' نقطة':'')}
  if(!P)body=`<div class=card><div class=big>⏳</div><div class=q>جاري التسجيل…</div></div>`;
  else if(showLb&&S.ph!='end')body=`<div class=card><h2>🏆 الترتيب</h2>${lb(me.p,false)}<button class="b g" id=xlb style="width:100%;margin-top:10px">↩ رجوع</button></div>`;
  else if(S.ph=='lobby')body=`<div class=card><div class=big>✅</div><div class=q>دخلت! انتظر الحكم يبدأ</div><div class=mut>${ps.length} متسابق</div></div>`;
  else if(S.ph=='ready'){const rd=S.rdy[me.p];body=`<div class=card><div class=mut>السؤال ${S.qi+1}${total()<Infinity?' من '+total():''}</div><div class=q>${rd?'✅ بانتظار الباقين…':'جاهز؟'}</div>${rd?`<div class=mut>${ps.filter(x=>S.rdy[x.p]).length}/${ps.length} جاهزين</div>`:`<button class=b id=xry style="width:100%;background:#35A875;color:#fff;font-size:30px;padding:20px">✅ موافق</button>`}</div><button class="b g" id=xlb style="width:100%;margin-top:12px">📋 عرض الترتيب</button>`}
  else if(S.ph=='q'){body=`<div class="card pq"><div class=q>${esc(qText())}</div></div>`;
   if(!S.bell){const sent=A||(inbox&&inbox.a&&inbox.a.k===qkey());const tlx=S.tl?`<div class="big xcd xtl" data-cd=tl>${Math.max(0,Math.ceil((S.qAt+S.tl*1000-SNOW())/1000))}</div>`:'';body+=tlx+(sent?`<div class=card><div class=q>📨 تم الإرسال</div><div class=mut>بانتظار الباقين · ${Object.keys(S.A||{}).length}/${ps.length}</div></div>`:`<div class=card>${vmOn()?'<button type=button class="vmic" id=vmic><span class=vdot></span><b id=vmt>🎤 تكلّم الحين…</b></button>':''}<input id=xai autocomplete=off placeholder="${vmOn()?'إجابتك تطلع هنا':'اكتب الإجابة'}"><button class=b id=xas style="width:100%;font-size:26px;padding:20px">إرسال ✅</button><button class="b ${surC===qkey()?'r':'g'}" id=xsu style="width:100%;margin-top:10px">${surC===qkey()?'متأكد؟ اضغط مرة ثانية':'🏳 نستسلم'}</button></div>`)}
   else{const b=S.bz||{},qi=(b.q||[]).indexOf(me.p);
    if(b.cur===me.p){if(!b.ack&&ackK!==b.at){ackK=b.at;put({k:b.at})}body+=`<div class=card><div class=q>🎤 دورك! جاوب بصوتك</div><div class="big xcd" data-cd=bz style="color:var(--g1)">${BSec()}</div>${b.judge?'<div class=mut>الحكم يقرر…</div>':''}</div>`}
    else if(qi>=0)body+=`<div class=card><div class=q>⏳ أنت في الطابور</div><div class=mut>ترتيبك: ${qi+1}${b.cur?' · '+esc(nmOf(b.cur))+' يجاوب الحين':''}</div></div>`;
    else{const lk=lock===qkey()+':'+S.v;body+=`${b.cur?`<div class=mut style="margin-bottom:6px">${esc(nmOf(b.cur))} يجاوب الحين · اضغط تدخل الطابور</div>`:''}<button class=buz id=xbz style="background:var(--g1);height:${b.cur?'26vh':'40vh'};opacity:${lk?.5:1}" ${lk?'disabled':''}>${lk?'⏳':'🔔 اضغط!'}</button>`}}}
  else if(S.ph=='rev')body=`<div class="card ${A&&A.ok?'xok':'xno'}"><div class=q>${A?(A.ok?'✅ صح · +'+(A.pts||0):A.sur?'🏳 استسلمت':'❌ غلط'):'— ما جاوبت'}</div>${qAns()?`<div class=mut>الإجابة: ${esc(qAns()[0])}</div>`:''}</div><div class=card><h2>🏆 الترتيب</h2>${lb(me.p,false)}<div class=mut style="margin-top:8px">${S.hold||S.rauto===false?'⏸ بانتظار الحكم':'التالي بعد <b class=xcd data-cd=rev>5</b>'}</div></div>`;
  else if(S.ph=='end')body=`<div class=card><div class=big>🏆</div><div class=q>انتهت الجولة · ترتيبك ${ri+1} من ${r.length}</div>${lb(me.p,false)}</div>`;
  if(document.activeElement&&document.activeElement.id=='xai')kbHold();
  app.innerHTML=`<a href="#"><button class="b g">← القائمة</button></a><div style="text-align:center"><div class=pill style="background:var(--g1);display:inline-block;margin-top:6px">${esc(me.n)} · ${P?P.sc||0:0} نقطة${ri>=0?' · #'+(ri+1):''}</div><br><br>${body}<div class=mut style="margin-top:18px;font-size:13px">${esc(rName())}</div></div>`;
  const ai=$('#xai');if(ai){ai.value=draft;ai.oninput=()=>{draft=ai.value};const send=()=>{const t=ai.value.trim();if(!t)return;recStop();window._vPend=null;draft='';put({a:{k:qkey(),t,at:SNOW()}});drawP()};ai.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();send()}};$('#xas').onclick=send;window._vGo=send;if(vmOn()){if(window._vqk!==qkey()){window._vqk=qkey();window._vPend=null;recStart(vText,vFinal)}else if(window._vPend){ai.value=draft=window._vPend;window._vPend=null;setTimeout(send,150)}const mb=$('#vmic');if(mb)mb.onclick=()=>{recStart(vText,vFinal);vUi()};vUi()}else kbTo(ai)}
  if(S.bell||S.ph=='end')hotOff();else vmHot();
  if(!S.bell){vmBarPut(app,drawP);vmAsk(drawP)}
  const su=$('#xsu');if(su)su.onclick=()=>{if(surC!==qkey()){surC=qkey();drawP();return}surC=null;draft='';put({a:{k:qkey(),sur:1,at:SNOW()}});drawP()};
  const ry=$('#xry');if(ry)ry.onclick=()=>{ry.disabled=true;put({r:S.rk})};
  const bz=$('#xbz');if(bz)bz.onclick=()=>{lock=qkey()+':'+S.v;put({b:{k:qkey(),at:SNOW(),n:((inbox&&inbox.b&&inbox.b.n)||0)+1}});drawP()};
  const xl=$('#xlb');if(xl)xl.onclick=()=>{showLb=!showLb;drawP()}}
 if(isP&&me){try{const x=await IN().get();inbox=x.exists?x.data():null}catch(e){}if(!inbox||inbox.n!==me.n)put({n:me.n,ts:SNOW()})}
 /* لو ما وصلت الجولة، نقول له بدل ما تبقى الصفحة فاضية */
 setTimeout(()=>{if(S||!location.hash.startsWith('#x-'+code)||!app.querySelector('.skel'))return;app.innerHTML=`<div class=card style="text-align:center;margin-top:90px"><div class=q>الاتصال بطيء</div><p class=mut>نحاول ندخلك، خل الصفحة مفتوحة.</p><button class=b onclick="location.reload()">حدّث الصفحة</button><p class=mut style="font-size:12px;direction:ltr">${esc(window._autherr||window._subErr||'waiting')}</p></div>`},9000);
 sub(gr,s=>{if(s&&isRef)gReg(s.bell?'bell':'quiz',code,s.name||(s.bell?'الجرس':'تحدي الأسئلة'));if(!s){app.innerHTML=`<a href="#"><button class="b g">← القائمة</button></a><div class=card>الجولة ${esc(code)} غير موجودة.</div>`;return}const ph0=S&&S.ph;S=s;if(S.ph!=ph0&&S.ph!='ready')showLb=false;if(document.activeElement&&document.activeElement.id=='xai'&&S.ph=='q'&&ph0=='q'&&isP)return;draw();proc()});
 if(isRef){try{localStorage.setItem('lh_xlast',code)}catch(e){}unsub.push(db.col('xin/'+code).on(o=>{I=o||{};proc()}))}
 let wtL=false;const tk=setInterval(()=>{if(!location.hash.startsWith('#x-'+code+'-'+role)){clearInterval(tk);return}if(!S)return;const now=SNOW();
  {const w=!!wtNow();if(w!==wtL){wtL=w;if(w&&!S.wt)draw()}}
  document.querySelectorAll('.xcd').forEach(e=>{const k=e.dataset.cd;if(k=='go')e.textContent=Math.max(1,Math.ceil((S.rk+voCd()-now)/1000));if(k=='rev')e.textContent=Math.max(0,Math.ceil((S.revAt+revMs()-now)/1000));if(k=='tl'&&S.tl){const l=Math.max(0,Math.ceil((S.qAt+S.tl*1000-now)/1000));e.textContent=l;e.classList.toggle('lo',l<=3);if(!l&&isP){const b=$('#xas'),i=$('#xai'),u=$('#xsu');if(b){b.disabled=true;b.textContent='⏱ انتهى الوقت'}if(i)i.disabled=true;if(u)u.disabled=true;document.querySelectorAll('[data-vo]').forEach(x=>x.disabled=true)}}if(k=='bz'&&S.bz)e.textContent=S.bz.ack?Math.max(0,Math.ceil((S.bz.at+BSec()*1000-now)/1000)):BSec()});
  if(!isRef)return;
  if(S.ph=='rev'&&!byRef()&&now>=S.revAt+revMs()){next();save()}
  else if(S.vote&&S.ph=='ready'&&now>=S.rk+voCd()){startQ();save()}
  else if(S.ph=='q'&&!S.bell&&S.tl&&now>=S.qAt+S.tl*1000+600){if(!S.vote){toRev();save()}else if(!S.wt){S.wt=1;save()}}
  else if(S.ph=='q'&&S.bell&&S.bz&&S.bz.cur&&!S.bz.judge&&now-S.bz.at>=(BSec()*1000+(S.bz.ack?0:2500))){S.bz.judge=true;save()}},250);
}



/* أزرار شاشة العرض تظهر ثلاث ثواني مع أي حركة */
{let t=0;const show=()=>{if(document.body.dataset.role!='vd')return;document.body.classList.add('vsh');clearTimeout(t);t=setTimeout(()=>document.body.classList.remove('vsh'),3000)};['pointermove','pointerdown','keydown'].forEach(e=>addEventListener(e,show,{passive:true}))}

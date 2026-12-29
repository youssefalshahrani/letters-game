/* لعبة الحروف — شرح أول مرة: بطاقات الترحيب + تلميحات كل صفحة */
(function(){
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},r:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const THEME_KEYS=['lh_skin','lh_theme','lh_accent','lh_skin_def','lh_acc_def','lh_cfg','lh_skin_ts','lh_accent_ts','lh_tour','lh_tips'];
const USE_KEYS=['lh_me','lh_last','lh_myq','lh_room','lh_sid','lh_xlast','lh_kwp','lh_fol','lh_solon','lh_ureg','lh_hide','lh_wsty','lh_cm','lh_fb'];
const oldUser=()=>{try{return Object.keys(localStorage).some(k=>USE_KEYS.includes(k)||/^lh_(xp_|kwmine_|kwm_|sent_)/.test(k))}catch(e){return false}};
const tipsDone=()=>{const v=LS.g('lh_tips')||'';return v=='all'?'all':v.split(',').filter(Boolean)};
const tipSeen=k=>{const d=tipsDone();return d=='all'||d.includes(k)};
const markTip=k=>{const d=tipsDone();if(d=='all')return;d.push(k);LS.s('lh_tips',d.join(','))};
const saveRemote=v=>{try{if(typeof ME!='undefined'&&ME&&typeof db!='undefined'&&db){const r=db.doc('u/'+ME.id);r.get().then(d=>{const o=Object.assign({},d.exists?d.data():{},{tour:v});return r.set(o)}).catch(()=>{})}}catch(e){}};
function finishTour(skipAll){LS.s('lh_tour','1');if(skipAll)LS.s('lh_tips','all');saveRemote(skipAll?2:1)}

/* ===== بطاقات الترحيب ===== */
const SKN=[['brutal','نيو بروتال'],['hive','خلية النحل'],['aurora','الشفق'],['tiles','قطع الحروف']];
const CARDS=[
 {i:'👋',t:'هلا فيك في لعبة الحروف',d:'ألعاب جماعية للجمعات والاستراحات والدوام. شاشة وحدة يشوفها الكل، وكل واحد يلعب من جواله بدون تطبيق.',l:[['🔠','تحدي الخلية','لوحة الحروف: كل إجابة صح تاخذ خلية، وأول فريق يوصل بين طرفيه يفوز'],['💡','تحدي الأسئلة','أسئلة سريعة بوقت، والأسرع والأصح ياخذ نقاط أكثر']],f:'وباقي الأشياء أدوات تلقاها في «⋯ أخرى».'},
 {i:'🖥',t:'ثلاث شاشات',l:[['🖥','شاشة العرض','تلفزيون أو بروجكتر يشوفه الكل'],['📱','جوالات اللاعبين','يدخلون بالباركود أو الرابط'],['⚖️','الحكم','لو فيه حكم، يدير من جواله أو لابتوبه']]},
 {i:'🔠',t:'تحدي الخلية',l:[['👥','فريقين أو ثلاثة','على نفس اللوحة، وكل فريق له لون'],['🤝','بدون حكم','كل فريق يكتب إجابته من جواله واللعبة تصححها'],['⚖️','بحكم','واحد يقرأ السؤال ويحكم صح أو غلط'],['🏆','بطولة','كل شخص أو فريق في جدول المتنافسين، والفائز يتأهل']]},
 {i:'⚖️',t:'بحكم أو بدون، وكيف يدخلون',l:[['🤝','بدون حكم','افتح شاشة العرض، وكل فريق يضغط الجرس ويكتب إجابته في جواله واللعبة تصححها'],['⚖️','بحكم','الحكم يشوف السؤال والإجابة ويحكم صح أو غلط، ويقدر يخفي الإجابات أو اللوحة ويغيّر السؤال أو يتخطاه'],['📱','الروابط','أول ما تفتح الخلية تطلع نافذة فيها باركود ورابط لكل فريق ولشاشة العرض، وترجع لها من زر 📱'],['🔔','الدعوات','ادعُ أصدقاءك المسجلين لفريق بإشعار، وتقدر تعيد إرسال التنبيه']]},
 {i:'🔔',t:'الجرس والطابور والبلوك',l:[['🔔','الجرس','أول فريق يضغط ياخذ الدور'],['✅','«إرسال»','اكتب الإجابة واضغط إرسال قبل ما يخلص الوقت'],['🧍','الطابور','وغيرك يجاوب اضغط «للطابور»، ولو غلط ينتقل الدور لك'],['⛔','البلوك','أول فريق يغلط بس ينقفل عليه الجرس كم ثانية، وبعدها الإجابة مفتوحة للكل بدون بلوك']]},
 {i:'🎤',t:'تجاوب كتابة أو صوت',l:[['✍️','كتابة','تكتب الإجابة وتضغط إرسال'],['🎤','صوت','تقول الإجابة، والجوال يحوّلها لنص ويرسلها لحاله'],['⏱','الوقت','لكل طريقة وقتها، والصوت عادة أقصر'],['🔁','تغيّرها','أول ما تدخل يسألك، وتقدر تغيّرها من فوق شاشة الفريق في أي وقت']],f:'تشتغل في تحدي الخلية وتحدي الأسئلة.'},
 {i:'💡',t:'تحدي الأسئلة',l:[['🙋','لوحدك','١٠ أسئلة وتدخل ترتيب الموقع'],['👥','مع أصحابك','تدعوهم بإشعار أو رابط أو باركود، ويلعبون من جوالاتهم'],['⚙️','على كيفك','عدد الأسئلة ووقتها، ومن أسئلة اللعبة أو قوائمك']]},
 {i:'🎨',t:'خلّها على ذوقك',d:'جرّب الثيمات الحين، وتقدر تغيّرها بعدين من ⚙️.',theme:1,off:!!window.LH_SK},
 {i:'📝',t:'أسئلتك وحسابك',l:[['📝','أسئلتك','أضفها أو ارفعها من ملف، وتقدر تقترحها تنضاف للعبة'],['🗂','قوائمك','رتّبها (رياضة، عائلة، دوام…) واختر القائمة قبل الجولة'],['👤','حسابك','ادخل بحساب قوقل تحفظ أسئلتك وتضيف أصدقاءك'],['📂','جلساتي والإشعارات','كل ألعابك في «جلساتي»، والدعوات والردود في 🔔']],lg:1},
 {i:'🧰',t:'الأدوات',l:[['🎡','العجلة','سحب أسماء عشوائي وتوزيع فرق'],['💬','كلام من القلب','يطلع اسم، والحاضرين يكتبون له كلام حلو بدون أسماء'],['🔔','الجرس','الحكم يسأل بصوته، وأول واحد يضغط يجاوب'],['🏆','المتنافسين','جدول مباريات وتأهل للبطولات']],f:'كلها في «⋯ أخرى» بالرئيسية.'},
 {i:'🎡',t:'العجلة العشوائية',l:[['✍️','الأسماء','تكتب أسماء الحاضرين أو تدعو أصدقاءك'],['👥','التقسيم','تختار كم شخص في كل فريق، أو سحب واحد واحد'],['🎡','اللف','كل لفة تطلع اسم وتحطه في فريق، وآخر اثنين يصيرون فريق لحالهم'],['▶','بعدها','تبدأ فيهم تحدي الخلية، أو تحطهم في جدول المتنافسين']]},
 {i:'🏆',t:'قائمة المتنافسين',l:[['📋','الفرق','تكتب الفرق أو تجيبها من العجلة'],['🗓','الجدول','تطلع المباريات مرتبة، مين ضد مين'],['🔠','المباراة','كل مباراة تفتح تحدي خلية بين الفريقين'],['🥇','التأهل','الفائز يتسجل لحاله ويتأهل للي بعدها لين يطلع البطل']]}].filter(c=>!c.off);
function cardH(c,i){const lg=c.lg?`<button type=button class="b g twlg" data-twgo="#login">👤 سجّل دخول</button>`:'';
 const body=(c.l&&c.d?`<p>${c.d}</p>`:'')+(c.l?`<div class=twl>${c.l.map(([e,t,d])=>`<div class=twli><span>${e}</span><div><b>${t}</b><small>${d}</small></div></div>`).join('')}</div>${c.f?`<p class=twft>${c.f}</p>`:''}`:`<p>${c.d}</p>`);
 const th=c.theme?`<div class=twth>${SKN.map(([k,t])=>`<button type=button data-twsk=${k} class="${(document.documentElement.dataset.sk||'brutal')==k?'on':''}"><i class=k-${k}></i>${t}</button>`).join('')}</div><div class="seg twtm"><button type=button data-twtm=light>☀️ فاتح</button><button type=button data-twtm=dark>🌙 داكن</button></div>`:'';
 return`<section class=twc data-i=${i}${i?' hidden':''}><div class=twhd><span class=twi>${c.i}</span><div><small class=twk>${i+1} من ${CARDS.length}</small><h2>${c.t}</h2></div></div>${body}${th}${lg}</section>`}
function tourStart(){if(document.querySelector('.tw'))return;const n=CARDS.length,o=document.createElement('div');o.className='tw';o.setAttribute('role','dialog');o.setAttribute('aria-label','شرح اللعبة');
 o.innerHTML=`<div class="card twb"><div class=twh><div class=twbar><i></i></div></div><div class=tws>${CARDS.map(cardH).join('')}</div><div class=twf><button type=button class="b twnx">التالي</button><div class=twrow><button type=button class="b g twp">→ السابق</button><button type=button class="b g twx">تخطي</button></div></div></div>`;
 document.body.appendChild(o);let cur=0;const secs=[...o.querySelectorAll('.twc')];
 const upd=()=>{o.querySelector('.twbar i').style.width=((cur+1)/n*100)+'%';const P=o.querySelector('.twp');P.disabled=!cur;const L=cur==n-1;o.querySelector('.twnx').textContent=L?'🎮 ابدأ أول لعبة':'التالي';o.querySelector('.twx').textContent=L?'تم 👍':'تخطي'};
 const go=i=>{i=Math.max(0,Math.min(n-1,i));if(i==cur)return;const dir=i>cur?1:-1;secs[cur].hidden=true;cur=i;secs[cur].hidden=false;try{secs[cur].animate([{opacity:0,transform:`translateX(${-dir*28}px)`},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})}catch(e){}upd()};upd();
 try{o.querySelector('.twb').animate([{transform:'scale(.94) translateY(12px)',opacity:0},{transform:'none',opacity:1}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'})}catch(e){}
 let sx=null;const tw=o.querySelector('.tws');tw.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});tw.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)go(cur+(dx>0?1:-1))});
 const close=(skipAll,to)=>{finishTour(skipAll);document.removeEventListener('keydown',kd);o.remove();if(to!=null){if(location.hash==to||(to=='#'&&!location.hash))route();else location.hash=to}else setTimeout(tipsRun,400)};
 const kd=e=>{if(e.key=='ArrowLeft')go(cur+1);else if(e.key=='ArrowRight')go(cur-1);else if(e.key=='Escape')close(1)};document.addEventListener('keydown',kd);
 o.querySelector('.twx').onclick=()=>close(cur<n-1);o.querySelector('.twp').onclick=()=>go(cur-1);o.querySelector('.twnx').onclick=()=>{if(cur==n-1)close(0,'#');else go(cur+1)};
  o.querySelectorAll('[data-twgo]').forEach(b=>b.onclick=()=>close(0,b.dataset.twgo));
 o.querySelectorAll('[data-twsk]').forEach(b=>b.onclick=()=>{const v=b.dataset.twsk;document.documentElement.dataset.sk=v;LS.s('lh_skin',v);LS.s('lh_skin_ts',String(Date.now()));o.querySelectorAll('[data-twsk]').forEach(x=>x.classList.toggle('on',x===b))});
 o.querySelectorAll('[data-twtm]').forEach(b=>b.onclick=()=>{const v=b.dataset.twtm;document.documentElement.dataset.theme=v;LS.s('lh_theme',v);LS.s('lh_theme_ts',String(Date.now()+(window._sto||0)))})}

/* ===== تلميحات الصفحات ===== */
const TIPS={
 home2:[['#hg3 .mt3:nth-child(1)','🔠 تحدي الخلية: لوحة الحروف، فرق ضد فرق'],['#hg3 .mt3:nth-child(2)','💡 تحدي الأسئلة: لوحدك وتدخل ترتيب الموقع، أو جولة مع أصحابك'],['#hmore','⋯ هنا العجلة العشوائية وكلام من القلب والمتنافسين والجرس'],['#pf','👤 حسابك وجلساتك وأسئلتك وترتيب الناس، كلها في هذا الزر'],['#th','⚙️ الثيم والألوان، وزر «شرح اللعبة» لو تبغى تعيده'],['#nb','🔔 الإشعارات: الدعوات وطلبات الصداقة والردود'],['.hcmg','💬 اكتب رأيك يطلع لكل الناس، أو أرسل ملاحظة لصاحب اللعبة']],
 more:[['#hg3 .mt3:nth-child(1)','🎡 العجلة: سحب عادي وتوزيع فرق، أو «كلام من القلب»'],['#hg3 .mt3:nth-child(2)','🏆 المتنافسين: جدول مباريات وتأهل'],['#hg3 .mt3:nth-child(3)','🔔 الجرس: الحكم يسأل وأول واحد يضغط يجاوب'],['#hless','↩ ترجع لتحدي الخلية والأسئلة']],
 cellw2:[[null,'🔠 تحدي الخلية بالخطوات: اسم الجلسة، الفرق، الأعضاء والألوان، ومصدر الأسئلة'],['[data-o="m:man"]','✍️ أكتبها بنفسي: تحدد عدد الفرق وتكتب أعضاء كل فريق. اضغطها وتنتقل للخطوة الجاية'],['[data-o="m:wh"]','🎡 بالعجلة: تكتب أسماء الحاضرين، والعجلة تقسمهم فرق عشوائي وترجع لك جاهزة'],[null,'👥 فريقين أو أكثر، ولو ٣ فرق تختار: بطولة (اثنين يلعبون والفائز ضد الثالث) أو الثلاثة سوا على لوحة سداسية'],[null,'📝 آخر خطوة تختار الأسئلة: من اللعبة، أو من قوائمك في «أسئلتي»، أو الاثنين'],[null,'🏆 تبغى بطولة أكبر؟ من «⋯ أخرى ← المتنافسين» تسوي جدول، وكل مباراة تفتح تحدي خلية والفائز يتأهل']],
 cellref2:[[null,'⚖️ هذي صفحة صاحب الجلسة. لو فيه حكم يحكم من هنا. ولو تلعبون بدون حكم، الفرق تجاوب من جوالاتها واللعبة تصحح، وأنت تتدخل بس وقت الحاجة'],[null,'🤝 أغلب القرارات (التلميح، تغيير السؤال، إنهاء القيم، اختيار حكم) لازم توافق عليها كل الفرق من جوالاتها، أو صاحب الجلسة يتدخل من هنا'],['#qs','📱 الروابط والباركود لكل فريق ولشاشة العرض، ودعوة أصدقائك'],['.sq','لوحة الخلايا: اللي يجاوب صح ياخذ الخلية، والهدف يوصل بين طرفيه'],['[onclick^="jud("]','✅ ❌ صح أو غلط لكل فريق، لو جاوب بصوته وأنت الحكم'],['[onclick="goNow()"]','▶ تبدأ السؤال على طول بدون ما تنتظر الفرق تجهز'],['[onclick="chg()"]','🔄 تغيّر السؤال بسؤال ثاني لنفس الحرف'],['[onclick="shw()"]','👁 تعرض الإجابة على شاشة العرض للكل'],['[onclick="hdA()"]','🙈 تخفي الإجابات عن صفحتك لو الشاشة قدام الناس'],['[onclick="skp()"]','⏭ تتخطى الحرف وترجع لاختيار خلية'],['[onclick="rfB()"]','👁 اللوحة مخفية عندك من البداية عشان الصفحة تكون مرتبة. اضغط تظهر، واضغط مرة ثانية تختفي (ولما تختار أنت الخلية تظهر لحالها)'],['[onclick="hdB()"]','🙈 تخفي اللوحة عن شاشة العرض والجوالات'],['[onclick="endG(this)"]','🏁 تنهي القيم، واللي عنده خلايا أكثر يفوز'],['[onclick="mnC()"]','🎨 التلوين اليدوي: تلوّن الخلايا بنفسك لأي فريق (لو تلعبون بالورق أو تصلّح خطأ)'],[null,'💡 التلميح: الفرق تطلبه من جوالاتها، ويظهر لما يطلبونه كلهم'],[null,'🏆 بعد القيم: تكمّل قيم ثاني بنفس الفرق، أو تروح لـ«الفرق والمتنافسين» وتسوي بطولة']],
 cellp2:[['.vmbar','✍️🎤 اختاروا تجاوبون كتابة أو صوت. بالصوت أول ما تضغطون الجرس قولوا الإجابة والجوال يرسلها'],['#bz','🔔 اضغطوا الجرس أول ما تعرفون الإجابة'],[null,'✅ إذا أخذتوا الدور يطلع حقل الإجابة: اكتبوها واضغطوا «إرسال» قبل ما يخلص الوقت'],[null,'🧍 الطابور: لو فريق ثاني يجاوب، اضغطوا «للطابور»، ولو غلط ينتقل الدور لكم على طول'],[null,'⛔ أول فريق يغلط بس ينقفل عليه الجرس كم ثانية، وبعدها الإجابة مفتوحة للكل']],
 celldsp:[[null,'🖥 هذي شاشة العرض: افتحها على التلفزيون أو البروجكتر عشان الكل يشوف اللوحة']],
 quiz:[['a[href="#xs"]','🙋 لوحدك: ١٠ أسئلة وتدخل ترتيب الموقع'],['#xfr','👥 مع أصحابك: تسوي جولة وهم يدخلون من جوالاتهم']],
 quizref:[[null,'💡 جولتك جاهزة. أصحابك يدخلون بالباركود أو الرابط، أو يوصلهم إشعار لو دعيتهم'],['#qs','📱 الباركود والرابط'],['[onclick*="endAll"]','🏁 تنهي الجولة متى ما بغيت'],[null,'📊 بعد كل سؤال يطلع الترتيب ويختفي بعد ٥ ثواني، أو تخفيه أنت']],
 quizp:[[null,'✍️ اكتب إجابتك قبل ما يخلص الوقت. الصح ١٠ نقاط، وأسرع ثلاثة ياخذون زيادة']],
 solo:[['#sgo','▶ ابدأ: ١٠ أسئلة، ١٠ ثواني لكل سؤال، وترتيبك يطلع مع الكل']],
 bell:[[null,'🔔 الجرس: الحكم يسأل بصوته، والمتسابقين يضغطون من جوالاتهم، وأول واحد عنده ٥ ثواني يجاوب'],['#wzn','اسم الجولة'],['#wzx','بعدها تطلع لك الروابط والباركود']],
 wk:[['a[href="#w"]','🎡 السحب العادي: تكتب الأسماء والعجلة تطلعهم أو توزعهم على فرق'],['a[href="#k"]','💬 كلام من القلب: اللي يطلع اسمه، الحاضرين يكتبون له كلام حلو بدون أسماء']],
 wheel:[['textarea','اكتب الأسماء، كل اسم في سطر'],['#wsp,#spin,.wspin','🎡 لف العجلة'],[null,'وتقدر توزع الأسماء على فرق وترسلهم لتحدي الخلية']],
 kset:[['#kwn','اكتب أسماء الأشخاص، كل اسم في سطر'],['.kws .b','ابدأ الجلسة']],
 khost:[['#kwsh','🔗 شارك الرابط أو خلهم يمسحون الباركود'],['#kwspin','🎡 لف العجلة: يطلع اسم، والكل يكتب له من جواله'],['[data-ksty]','شكل السحب على الشاشة (٤ أشكال)'],['[data-kshm]','شكل عرض الكلام: طفو لفوق أو جدار يتحرك'],['a[href$="-v"]','📖 كل الكلام عن كل شخص، وتحميله صور أو PDF']],
 kphone:[['#kwt','✍️ اكتب كلامك، ما يظهر اسمك'],['#kws','أرسل، وتقدر تعدّل بعدين'],['.kwhome','← ترجع للقائمة متى ما بغيت، وفي الرئيسية زر يرجعك هنا']],
 kview:[['#kvall','⬇ حمّل كل الكلام، كل شخص في ملف (صور أو PDF)']],
 teams3:[[null,'🏆 صفحة المتنافسين: هنا تدير البطولة كاملة: الفرق، أعضاء كل فريق، جدول المباريات والنتائج، لين يطلع البطل'],['#nt','✍️ اكتب اسم فريق واضغط «إضافة». تقدر تضيف أي عدد من الفرق، أو تجيبهم جاهزين من العجلة العشوائية'],['#rs','🎲 «توزيع عشوائي جديد» يخلط الفرق ويرتب الجدول من جديد'],['.tmc .gh','⋮⋮ اسحب الفريق من هنا وأفلته على فريق ثاني (هنا أو في الجدول) عشان تبدّل أماكنهم'],['.tmc [data-cc]','🎨 تغيّر لون الفريق'],['.tmc [data-d]','🗑 تحذف الفريق'],['.tmc .mai','👥 أعضاء الفريق: اكتب الاسم واضغط Enter. الأعضاء يطلعون في المباراة وفي جوال الفريق'],['.tmc .mch','↔️ اضغط اسم عضو وبعدها اضغط فريق ثاني ينتقل له، أو اضغط اسم ثاني يتبادلون. وتقدر تسحبه بالماوس، و✕ جنبه تحذفه'],['.bkm .mt','🗓 مباراة في الجدول: مكتوب الدور ورقمها وحالتها (لم تبدأ، جارية، انتهت)، و✕ تحذف المباراة'],['.bkm .tr2 .gh','⋮⋮ اسحب أي فريق من مباراة لمباراة ثانية، أو أفلته على فريق عشان يتبدلون'],['.bkm .pts','＋ − تسجّل النقاط بيدك لو لعبتوا برّا اللعبة، والأعلى يتأهل'],['.bkm .tr2 .rx','✕ تشيل الفريق من المباراة بس، ما ينحذف من البطولة'],['.bkm .addt','＋ تضيف فريق للمباراة. لو صاروا ٣ تصير المباراة على لوحة سداسية للثلاثة سوا'],['.bkf .b','▶ «ابدأ المباراة» تفتح تحدي خلية بين فرقها، وأول ما يخلص القيم ترجع النتيجة هنا والفائز يتأهل للدور اللي بعده لحاله'],['.plus','＋ تضيف مباراة إضافية بعد هذي (مثلاً تحديد المركز الثالث)، وتقدر تسحب عنوانها لمكان ثاني'],['.chp','🥇 هنا يطلع البطل أول ما تخلص آخر مباراة'],[null,'📋 تحت في «المباريات المنتهية» تلقى كل النتائج بالترتيب']],
 myq:[['#mq','✍️ اكتب سؤالك وإجاباته المقبولة'],['#mls','🗂 اختر قائمته'],['#mlnew','＋ سوّ قائمة لكل موضوع'],['#mjf','📂 أو ارفع أسئلة من ملف'],['[data-ms]','💡 اقترح السؤال للعبة، ولو انقبل ينضاف للكل']],
 login:[[null,'👤 الدخول بحساب قوقل اختياري: يحفظ أسئلتك وجلساتك في أي جهاز، وتضيف أصدقاءك وتدعوهم']],
 sessions:[['.gtab','📂 فلتر حسب اللعبة، وافتح أي جلسة ترجع لها كحكم']],
 adm:[]};
function pageKey(){const h=(location.hash||'').replace(/^#/,'').split('-');const a=h[0]||'';
 if(!a)return (typeof MORE!='undefined'&&MORE)?'more':'home2';
 if(a=='h')return'cellw2';if(a=='g')return h[2]=='ref'?'cellref2':h[2]=='display'?'celldsp':h[2]=='p'?'cellp2':'';
 if(a=='x'){if(!h[1])return'quiz';return h[2]=='ref'?'quizref':h[2]=='p'?'quizp':''}
 if(a=='xs')return'solo';if(a=='j')return h[1]?'quizref':'bell';if(a=='wk')return'wk';if(a=='w')return'wheel';
 if(a=='k'){if(!h[1])return'kset';if(h[2]=='p')return'kphone';if(h[2]=='v'||h[2]=='x')return'kview';if(!h[2])return'khost';return''}
 if(a=='t')return'teams3';if(a=='m'||a=='q')return'myq';if(a=='login')return'login';if(a=='s')return'sessions';return''}
let tipBusy=false;
function tipsRun(){if(tipBusy||document.querySelector('.tw,.ttip,.qo'))return;const k=pageKey();if(!LS.g('lh_tour')&&!['cellp','kphone','quizp'].includes(k))return;if(!k||!TIPS[k]||!TIPS[k].length||tipSeen(k))return;if(k=='quizp'){if(document.querySelector('.vx'))return;if(document.querySelector('.skel'))return setTimeout(tipsRun,900)}/* التصويت ما يحتاج شرح */
 const L=TIPS[k].map(([s,t])=>[s&&(()=>{const e=document.querySelector(s);if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0})()?s:null,t]);if(!L.length)return;
 tipBusy=true;let i=0;const o=document.createElement('div');o.className='ttip';o.innerHTML='<div class=tthole></div><div class="card ttb"><div class=ttt></div><div class=ttf><span class=ttn></span><button type=button class="b g sm ttx">تخطي الشرح</button><button type=button class="b sm ttnx">التالي</button></div></div>';document.body.appendChild(o);
 const hole=o.querySelector('.tthole'),bx=o.querySelector('.ttb');
 const end=all=>{markTip(k);if(all)LS.s('lh_tips','all');o.remove();removeEventListener('resize',place);tipBusy=false;window.tipsAbort=null};window.tipsAbort=()=>{o.remove();removeEventListener('resize',place);tipBusy=false;window.tipsAbort=null};;
 function place(){const [s,t]=L[i],e=s&&document.querySelector(s);o.querySelector('.ttt').textContent=t;o.querySelector('.ttn').textContent=(i+1)+' من '+L.length;o.querySelector('.ttnx').textContent=i==L.length-1?'تم 👍':'التالي';
  if(!e){hole.style.cssText='left:50%;top:50%;width:0;height:0';bx.style.cssText=`left:50%;top:50%;transform:translate(-50%,-50%);width:${Math.min(360,innerWidth-24)}px`;return}
  const r=e.getBoundingClientRect(),p=8;hole.style.cssText=`left:${r.left-p}px;top:${r.top-p}px;width:${r.width+p*2}px;height:${r.height+p*2}px`;
  const bw=Math.min(340,innerWidth-24),below=r.bottom+14+150<innerHeight,top=below?r.bottom+14:Math.max(12,r.top-14-150),left=Math.min(Math.max(12,r.left+r.width/2-bw/2),innerWidth-bw-12);
  bx.style.cssText=`left:${left}px;top:${top}px;width:${bw}px;transform:none`}
 function show(){const s=L[i][0],e=s&&document.querySelector(s);if(e){const r=e.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-180){e.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(place,380)}else place()}else place();try{bx.animate([{opacity:0,transform:(bx.style.transform||'')+' translateY(6px)'},{opacity:1}],{duration:220})}catch(x){}}
 addEventListener('resize',place);o.querySelector('.ttx').onclick=()=>end(1);o.querySelector('.ttnx').onclick=()=>{if(++i>=L.length)end(0);else show()};o.onclick=e=>{if(e.target===o||e.target===hole){if(++i>=L.length)end(0);else show()}};show()}
function tipsReset(){LS.r('lh_tips');LS.s('lh_tour','1')}
window.tourStart=tourStart;window.tipsReset=()=>{tipsReset();setTimeout(tipsRun,300)};window.tipsRun=tipsRun;

/* أول زيارة؟ */
function boot(){if(LS.g('lh_tour'))return;if(oldUser()||(typeof ME!='undefined'&&ME)){LS.s('lh_tour','1');LS.s('lh_tips','all');return}
 if(location.hash&&location.hash!='#')return;/* اللي دخل برابط مباشر (جوال لاعب) ما نوقفه */setTimeout(()=>{if(!LS.g('lh_tour'))tourStart()},700)}
const _route=window.route;if(typeof _route=='function'){window.route=function(){const r=_route.apply(this,arguments);setTimeout(tipsRun,800);return r}}
/* لو سجّل دخول من جهاز ثاني وسبق شاف الشرح */
window.tourAcct=o=>{if(o&&o.tour){LS.s('lh_tour','1');if(o.tour==2)LS.s('lh_tips','all')}};
if(document.readyState=='complete')boot();else addEventListener('load',boot);
})();

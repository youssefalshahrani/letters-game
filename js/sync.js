(function(){
/* ===== المزامنة بين الأجهزة عبر Firebase Realtime Database ===== */
window.SNOW=()=>Date.now()+(window._sto||0);
const C=window.FIREBASE_CONFIG,ok=window.firebase&&C&&C.databaseURL&&!/PASTE/.test(C.databaseURL+(C.apiKey||''));
if(!ok){window.claude={use:async()=>{throw new Error('firebase not configured')}};return}
firebase.initializeApp(C);
/* صفحات اللعب ما تحتاج نافذة دخول قوقل، والمكتبة على الجوال تنتظرها قبل ما تدخل اللاعب. تتحمّل بس لو انطلبت */
try{if(/^#[a-z]+-/.test(location.hash)){const pr=firebase.app()._delegate.container.getProvider('auth'),oi=pr.initialize.bind(pr);pr.initialize=o=>{const P=o&&o.options&&o.options.popupRedirectResolver;return oi(P?{...o,options:{...o.options,popupRedirectResolver:class extends P{get _shouldInitProactively(){return false}}}}:o)}}}catch(e){}
/* فحص App Check يشتغل بعد ما يتصل اللاعب عشان ما يأخر دخوله. لو تفعّل الإلزام (Enforce) من فايربيس لازم يرجع قبل الاتصال */
const appChk=()=>{try{if(firebase.appCheck&&/\.github\.io$/.test(location.hostname)){const pv=new firebase.appCheck.ReCaptchaEnterpriseProvider('6LeKk0YuAAAAAIboo4mTxNmBrUEo2aVlM1iL8ivK'),gt=pv.getToken.bind(pv);/* لو الفحص علّق على جوال بطيء ما يوقف الدخول */pv.getToken=()=>Promise.race([gt(),new Promise((_,j)=>setTimeout(()=>j(new Error('appcheck-timeout')),5000))]);firebase.appCheck().activate(pv,true)}}catch(e){}};if(!/^#[a-z]+-/.test(location.hash))appChk();const fdb=firebase.database(),R=p=>fdb.ref('lh/'+p);try{fdb.ref('.info/serverTimeOffset').on('value',x=>{window._sto=+x.val()||0})}catch(e){}
if(/^#[a-z]+-/.test(location.hash))try{let on=0;fdb.ref('.info/connected').on('value',x=>{if(x.val()&&!on){on=1;setTimeout(appChk,8000)}})}catch(e){}
const MAP={'<':'‹','>':'›','"':'″',"'":'’','`':'ʼ'},cs=t=>t.replace(/[<>"'`]/g,m=>MAP[m]),cl=x=>{if(typeof x=='string')return cs(x);if(Array.isArray(x))return x.map(cl);if(x&&typeof x=='object'){const o={};for(const k of Object.keys(x)){if(k=='__proto__'||k=='constructor'||k=='prototype')continue;o[cs(k)]=cl(x[k])}return o}return x};window.lhClean=cl;
const dec=v=>{if(v==null)return null;try{return cl(JSON.parse(v))}catch(e){return null}};
/* الاستماع يرجع لحاله لو انرفض قبل ما يكتمل الدخول (نت الجوال البطيء) */
const listen=(p,h,onErr)=>{let off=false,n=0,t=0;const go=()=>{if(!off)R(p).on('value',h,e=>{window._subErr=(e&&e.code)||String(e);onErr&&onErr(e);if(!off&&n++<(window._auid?2:8))authOK.then(()=>{if(!off)t=setTimeout(go,Math.min(8000,400*2**n))})})};go();return()=>{off=true;clearTimeout(t);R(p).off('value',h)}};
const ref=p=>({
 get:async()=>{const s=await R(p).once('value'),d=dec(s.val());return{exists:d!==null,data:()=>d}},
 set:async v=>{await (v==null?R(p).remove():R(p).set(JSON.stringify(v)))},
 inc:async(n)=>{await R(p).transaction(v=>JSON.stringify((+dec(v)||0)+(n||1)))},
 tx:async fn=>{await R(p).transaction(v=>{const r=fn(dec(v));return r==null?null:JSON.stringify(r)})},
 onSnapshot(f){let last;const h=s=>{const raw=s.val();if(raw===last)return;last=raw;const d=dec(raw);queueMicrotask(()=>f({exists:d!==null,data:()=>d}))};return listen(p,h)}});
const col=p=>({on(f){const h=s=>{const v=s.val()||{},o={};Object.keys(v).forEach(k=>{if(/[<>"'`\s]/.test(k))return;try{o[k]=cl(typeof v[k]=='string'?JSON.parse(v[k]):v[k])}catch(e){}});queueMicrotask(()=>f(o))};return listen(p,h,e=>{(window._colErr=window._colErr||{})[p]=(e&&e.code)||String(e);f({},e)})}});
let authP=Promise.resolve(),authOK=Promise.resolve();try{if(firebase.auth){const au=firebase.auth();let okr,tr=0;authOK=new Promise(r=>okr=r);authP=new Promise(res=>{const t=setTimeout(res,6000),sign=()=>au.signInAnonymously().catch(e=>{window._autherr=e&&e.code||'err';if(tr++<6)setTimeout(()=>{if(!au.currentUser)sign()},Math.min(8000,700*2**tr));else{clearTimeout(t);res()}});au.onAuthStateChanged(u=>{if(u){window._auid=u.uid;window._autherr=null;clearTimeout(t);res();okr()}else sign()})})}}catch(e){}
window.claude={use:async()=>{await authP;return{doc:ref,col}}}})();
;addEventListener('error',function(e){var a=document.getElementById('app');if(a&&a.textContent.trim()=='…')a.innerHTML='<div class=card style=direction:ltr>Error: '+e.message+' (line '+e.lineno+')</div>'});setTimeout(function(){var a=document.getElementById('app');if(a&&a.textContent.trim()=='…')a.innerHTML='<div class=card>الصفحة ما تحمّلت. حدّث الصفحة (Ctrl+Shift+R)</div>'},4000)

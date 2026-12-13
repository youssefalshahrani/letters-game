(function(){
/* ===== المزامنة بين الأجهزة عبر Firebase Realtime Database ===== */
window.SNOW=()=>Date.now()+(window._sto||0);
const C=window.FIREBASE_CONFIG,ok=window.firebase&&C&&C.databaseURL&&!/PASTE/.test(C.databaseURL+(C.apiKey||''));
if(!ok){window.claude={use:async()=>{throw new Error('firebase not configured')}};return}
firebase.initializeApp(C);try{if(firebase.appCheck&&/\.github\.io$/.test(location.hostname))firebase.appCheck().activate(new firebase.appCheck.ReCaptchaEnterpriseProvider('6LeKk0YuAAAAAIboo4mTxNmBrUEo2aVlM1iL8ivK'),true)}catch(e){}const fdb=firebase.database(),R=p=>fdb.ref('lh/'+p);try{fdb.ref('.info/serverTimeOffset').on('value',x=>{window._sto=+x.val()||0})}catch(e){}
const MAP={'<':'‹','>':'›','"':'″',"'":'’','`':'ʼ'},cs=t=>t.replace(/[<>"'`]/g,m=>MAP[m]),cl=x=>{if(typeof x=='string')return cs(x);if(Array.isArray(x))return x.map(cl);if(x&&typeof x=='object'){const o={};for(const k of Object.keys(x)){if(k=='__proto__'||k=='constructor'||k=='prototype')continue;o[cs(k)]=cl(x[k])}return o}return x};window.lhClean=cl;
const dec=v=>{if(v==null)return null;try{return cl(JSON.parse(v))}catch(e){return null}};
const ref=p=>({
 get:async()=>{const s=await R(p).once('value'),d=dec(s.val());return{exists:d!==null,data:()=>d}},
 set:async v=>{await (v==null?R(p).remove():R(p).set(JSON.stringify(v)))},
 inc:async(n)=>{await R(p).transaction(v=>JSON.stringify((+dec(v)||0)+(n||1)))},
 tx:async fn=>{await R(p).transaction(v=>{const r=fn(dec(v));return r==null?null:JSON.stringify(r)})},
 onSnapshot(f){let last;const h=s=>{const raw=s.val();if(raw===last)return;last=raw;const d=dec(raw);queueMicrotask(()=>f({exists:d!==null,data:()=>d}))};R(p).on('value',h);return()=>R(p).off('value',h)}});
const col=p=>({on(f){const h=s=>{const v=s.val()||{},o={};Object.keys(v).forEach(k=>{if(/[<>"'`\s]/.test(k))return;try{o[k]=cl(typeof v[k]=='string'?JSON.parse(v[k]):v[k])}catch(e){}});queueMicrotask(()=>f(o))};R(p).on('value',h,e=>{(window._colErr=window._colErr||{})[p]=(e&&e.code)||String(e);f({},e)});return()=>R(p).off('value',h)}});
let authP=Promise.resolve();try{if(firebase.auth){const au=firebase.auth();authP=new Promise(res=>{const t=setTimeout(res,6000);au.onAuthStateChanged(u=>{if(u){window._auid=u.uid;clearTimeout(t);res()}else au.signInAnonymously().catch(e=>{window._autherr=e&&e.code||'err';clearTimeout(t);res()})})})}}catch(e){}
window.claude={use:async()=>{await authP;return{doc:ref,col}}}})();
;addEventListener('error',function(e){var a=document.getElementById('app');if(a&&a.textContent.trim()=='…')a.innerHTML='<div class=card style=direction:ltr>Error: '+e.message+' (line '+e.lineno+')</div>'});setTimeout(function(){var a=document.getElementById('app');if(a&&a.textContent.trim()=='…')a.innerHTML='<div class=card>الصفحة ما تحمّلت. حدّث الصفحة (Ctrl+Shift+R)</div>'},4000)

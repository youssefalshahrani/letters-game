(function(){
function h2r(h){h=String(h).replace('#','');if(h.length==3)h=h.replace(/./g,'$&$&');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function hsl(r,g,b){r/=255;g/=255;b/=255;var M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,s=0,h=0,d=M-m;if(d){s=l>.5?d/(2-M-m):d/(M+m);h=M==r?(g-b)/d+(g<b?6:0):M==g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function lum(r,g,b){var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
window.setAccent=function(hex,nosave){var st=document.documentElement.style;
 if(!hex){['--g1','--g2','--glow','--bt'].forEach(function(k){st.removeProperty(k)});try{localStorage.removeItem('lh_accent')}catch(e){}return}
 var c=h2r(hex),H=hsl(c[0],c[1],c[2]);
 st.setProperty('--g1',hex);
 st.setProperty('--g2','hsl('+Math.round((H[0]+14)%360)+','+Math.round(Math.min(1,H[1]+.05)*100)+'%,'+Math.round(Math.min(.72,H[2]+.08)*100)+'%)');
 st.setProperty('--glow','rgba('+c[0]+','+c[1]+','+c[2]+',.34)');
 st.setProperty('--bt',lum(c[0],c[1],c[2])>.18?'#04140d':'#fff');
 if(!nosave)try{localStorage.setItem('lh_accent',hex);localStorage.setItem('lh_accent_ts',String(Date.now()+(window._sto||0)))}catch(e){}};
try{var t0=localStorage.getItem('lh_theme')||localStorage.getItem('lh_tm_def');if(t0)document.documentElement.dataset.theme=t0}catch(e){}
/* الثيم الموحّد: ركايا للكل مهما كان المحفوظ. خلّها '' عشان ترجع اختيارات الثيم */
window.LH_SK='rakaya';
var k0=window.LH_SK||'brutal';if(!window.LH_SK)try{k0=localStorage.getItem('lh_skin')||localStorage.getItem('lh_skin_def')||'brutal'}catch(e){}document.documentElement.dataset.sk=k0;
try{var a=localStorage.getItem('lh_accent');if(a)window.setAccent(a);else{var ad=localStorage.getItem('lh_acc_def');if(ad)window.setAccent(ad,1)}}catch(e){}
})()

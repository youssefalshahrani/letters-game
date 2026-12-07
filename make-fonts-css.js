// يسوي ملف fonts.css من الخطوط اللي في مجلد fonts (شغّله مرة وحدة قبل الرفع، وكل ما غيّرت الخطوط)
const fs=require('fs'),path=require('path');const dir=path.join(__dirname,'fonts');let css='';
const ok=['.woff2','.woff','.ttf','.otf'];
for(const f of fs.readdirSync(dir)){if(!ok.includes(path.extname(f).toLowerCase()))continue;const n=f.toLowerCase(),w=/black|heavy|extrabold/.test(n)?800:/semibold|demibold/.test(n)?600:/bold/.test(n)?700:/medium/.test(n)?500:/light|thin/.test(n)?300:400;
css+='@font-face{font-family:ThmanyahLocal;font-weight:'+w+';font-display:swap;src:url("fonts/'+encodeURIComponent(f)+'")}\n'}
fs.writeFileSync(path.join(__dirname,'fonts.css'),css);console.log('تم إنشاء fonts.css ✅');

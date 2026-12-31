// Home: living sky, five daily stations, growing garden
const HCSS=`#scene{position:relative;height:clamp(500px,66vh,660px);overflow:hidden;background:linear-gradient(var(--s1),var(--s2))}
#stars{position:absolute;width:100%;left:0}#land{position:absolute;left:50%;transform:translateX(-50%);aspect-ratio:8/3;overflow:visible}
#stars{top:0;height:60%;opacity:var(--n)}
#land{bottom:0;height:42%}
#top{position:relative;padding:16px 20px 0;display:flex;justify-content:space-between;align-items:flex-start;max-width:520px;margin:auto;text-shadow:0 1px 6px #0006}
#top h1{font-size:32px;line-height:1.2;font-weight:700}
#top p{font-size:14px}
#scene .rb{min-width:48px;min-height:48px;border-radius:50%;background:#0003;display:grid;place-items:center}
#arc{position:relative;height:150px;max-width:520px;margin:22px auto 0}
#arc svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#sun{position:absolute;width:36px;height:36px;margin:-42px -18px 0;border-radius:50%;z-index:1;pointer-events:none}
#sun.day{background:#ffe27a;box-shadow:0 0 0 6px #ffe27a40,0 0 0 13px #ffe27a20}
#sun.night{background:radial-gradient(circle at 26% 34%,transparent 13px,#fdf3cf 14px)}
.pr{position:absolute;width:60px;margin-left:-30px;text-align:center;font-size:13px;line-height:1.35;text-shadow:0 1px 5px #0009}
.pr::before{content:"";display:block;width:8px;height:8px;border-radius:50%;background:#fff6df;margin:-4px auto 6px}
.pr b{display:block;font-weight:500}
.hill1{fill:color-mix(in oklab,#7fae9a,#1b2a52 calc(var(--n)*85%))}
.hill2{fill:color-mix(in oklab,#4f8f6d,#14264a calc(var(--n)*85%))}
.town{fill:color-mix(in oklab,#f3e3bd,#28345f calc(var(--n)*88%))}
.town2{fill:color-mix(in oklab,#d9c08d,#1d2850 calc(var(--n)*88%))}
.dome{fill:color-mix(in oklab,#2f9078,#1d4a63 calc(var(--n)*80%))}
.win{fill:color-mix(in oklab,#a98c58,#ffcf5c calc(var(--n)*100%))}
.g1{fill:color-mix(in oklab,#6fae55,#1a4440 calc(var(--n)*80%))}
.g2{fill:color-mix(in oklab,#3f8447,#163c36 calc(var(--n)*80%))}
.g3{fill:#133b30}
.leaf{fill:color-mix(in oklab,#1f6e3c,#0d3830 calc(var(--n)*75%))}
.leaf2{fill:color-mix(in oklab,#57a24a,#1d5a45 calc(var(--n)*75%))}
.trunk{fill:color-mix(in oklab,#8a5a34,#33304a calc(var(--n)*75%))}
.fl{fill:color-mix(in oklab,#ff7a90,#a45a90 calc(var(--n)*70%))}
.fr{fill:#ffb347}
.new{transform-box:fill-box;transform-origin:50% 100%;animation:grow 1.1s cubic-bezier(.2,1.5,.4,1)}
@keyframes grow{from{transform:scale(0)}}
#panel{background:#133b30;color:#fff6df;padding:4px 20px 14px;width:100%;max-width:520px;margin:auto;flex:none}
#dots{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:12px}
#dots button{min-height:48px;font-size:13px;padding:0;color:#d5dfcd}
#dots i{display:grid;place-items:center;height:26px;margin-bottom:4px}
#dots i::before{content:"";width:12px;height:12px;border-radius:50%;border:2px solid #d5dfcd}
#dots .now{color:var(--gold);font-weight:700}#dots .now i::before{width:18px;height:18px;background:var(--gold);border-color:var(--gold)}
#dots .done i::before{content:"✓";width:24px;height:24px;background:#6fbf63;border:0;color:#0d2a1c;font:700 14px/24px sans-serif;text-align:center}
#dots .lock{opacity:.65}
#panel h2{font-size:22px;line-height:1.35}
#row{display:flex;gap:14px;align-items:center;justify-content:space-between}
#sub{font-size:15px;color:#dfe8d6}
#go{flex:none}
#say{min-height:22px;font-size:14px;color:#dfe8d6;margin-top:8px}
#demo{margin-top:6px;padding-top:8px;border-top:1px solid #ffffff26;display:flex;align-items:center;gap:10px;font-size:13px}
#demo input{flex:1;height:44px;accent-color:var(--gold);margin:0}
#demo button{min-height:44px;padding:0 8px;text-decoration:underline;text-underline-offset:4px}
#scene{color:#fff6df}@media(max-height:700px){#scene:not([style]){height:430px}#scene:not([style]) #land{height:34%}#panel{padding-top:0}}#top h1{font-size:34px;line-height:1.5}#top h1,#panel h2,.mid h2{font-family:Title,Amiri,serif}#panel h2{font-size:25px}.pr b{font-size:16px}#ring,.x{font-family:Alexandria,sans-serif}#scene .rb{min-width:46px;min-height:46px;border-radius:50%;background:#0003;display:grid;place-items:center}
#panel{max-width:none}#panel>*{max-width:520px;margin-inline:auto}#demo[hidden]{display:none}
.over{position:fixed;inset:0;z-index:8;overflow:auto;color:#fff6df;background:linear-gradient(var(--s1),color-mix(in oklab,var(--s2),#0c2a2a 45%))}
.box{min-height:100%;max-width:560px;margin:auto;padding:16px 24px 28px;display:flex;flex-direction:column;gap:18px}
.x{align-self:flex-start;min-width:48px;min-height:48px;margin:0 -10px}.mid{flex:1;display:flex;flex-direction:column;justify-content:center;gap:18px;text-align:center}
.mid h2{font-size:32px;line-height:1.4}.note{background:#0a231fb3;border-radius:18px;padding:16px 18px;text-align:start}.over .src{color:#e3e9d8}.acts{display:grid;gap:10px}.over .out,.over textarea{border-color:#fff6df66;background:#0003}
.dark{background:#04090c;color:#e9dfc4}#tap{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;width:100%;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;text-align:center}
#tap .dk{font:700 27px/2 Title,Amiri,serif}#ring{width:180px;height:180px;border-radius:50%;display:grid;place-items:center;font-size:50px;background:radial-gradient(closest-side,#04090c 88%,transparent 89%),conic-gradient(#ffcf5c var(--p,0%),#ffffff1f 0)}
#ring.hit{animation:hit .35s}@keyframes hit{40%{transform:scale(1.07)}}.op.ok{background:#6fbf63!important;color:#0d2a1c}.op.no{opacity:.5}
.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.tiles a{border-radius:22px;padding:16px;min-height:112px;text-decoration:none;display:flex;flex-direction:column;justify-content:flex-end;color:#fff6df;line-height:1.4}.tiles b{font-size:21px;line-height:1.6}.tiles small{font-size:13px}.tiles .big{grid-column:1/-1;min-height:140px}`;
document.head.insertAdjacentHTML('beforeend','<style>'+HCSS+'</style>');

const art={
 palm:`<path class="trunk" d="M-3 0Q0-30-2-52h5Q5-28 4 0z"/><path class="leaf" d="M0-52Q-22-66-32-44Q-16-56 0-50Q-24-46-24-28Q-14-44 1-49Q26-46 26-28Q16-44 1-50Q18-56 34-44Q24-66 0-52Q8-74 22-70Q6-74 0-54Q-6-74-20-70Q-6-72 0-52z"/><circle class="fr" cx="-4" cy="-45" r="3"/><circle class="fr" cx="5" cy="-44" r="3"/>`,
 olive:`<path class="trunk" d="M-4 0Q0-14-3-26h7Q3-14 6 0z"/><path class="leaf" d="M-24-26a14 14 0 0 1 8-22a18 18 0 0 1 32 0a14 14 0 0 1 8 22q-24 10-48 0z"/><path class="leaf2" d="M-16-38a13 13 0 0 1 22-14q-14 2-22 14z"/>`,
 flower:`<path class="leaf2" d="M-13 0q1-14-1-18h3q3 6 2 18zM-1 0q0-20 0-26h3v26zM10 0q0-12 3-17l2 1q-3 8-2 16z"/><circle class="fl" cx="-13" cy="-19" r="6"/><circle class="fl" cx="0" cy="-28" r="7"/><circle class="fl" cx="14" cy="-18" r="6"/><circle class="fr" cx="-13" cy="-19" r="2"/><circle class="fr" cx="0" cy="-28" r="2.4"/><circle class="fr" cx="14" cy="-18" r="2"/>`,
 bush:`<path class="leaf2" d="M-20 0a11 11 0 0 1 3-18a13 13 0 0 1 24-5a12 12 0 0 1 13 23z"/><path class="leaf" d="M-20 0a11 11 0 0 1 3-18q0 14 18 18z"/>`,
 orange:`<path class="trunk" d="M-3 0v-24h6v24z"/><circle class="leaf" cx="0" cy="-36" r="20"/><circle class="leaf2" cx="-6" cy="-42" r="9"/><circle class="fr" cx="8" cy="-32" r="4"/><circle class="fr" cx="-8" cy="-28" r="4"/><circle class="fr" cx="4" cy="-46" r="4"/>`};
const px=[90,75,58,41,25,10],py=x=>78-66*Math.sin(Math.PI*x/100);let sim=null;const nowT=()=>sim??real();
const SN=['الفجر','الظهر','العصر','المغرب','العشاء'],ST=[['آية ومعناها','دقيقة لبداية يومك'],['معروف صغير','عمل بسيط بين الظهر والعصر'],['ذكر المساء','لمسات بهدوء'],['سؤال اليوم','كلمة من القرآن ومعناها'],['حلقة الليلة','']];
const total=()=>Object.values(S.log).reduce((a,x)=>a+x.length,0),days=()=>Object.keys(S.log).filter(k=>S.log[k].length).length;
const dayNo=()=>Math.floor(Date.parse(day()+'T00:00:00Z')/864e5);
// garden milestones: quiet surprises, never lost
const lerp=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
function sky(t,T){const K=[[0,'#070d28','#1b2a5c',1],[T[0]-40,'#070d28','#1b2a5c',1],[T[0]+15,'#1c2a63','#8a5a8c',.8],[T[1],'#3a5f9e','#e58a5e',.3],[T[1]+60,'#1f6da6','#7fbcd0',0],[T[2],'#14639c','#5fb0d0',0],[T[3],'#21659a','#86b4b4',.05],[T[4]-45,'#3f5a94','#e79a52',.2],[T[4],'#3a3c7c','#e0694f',.45],[T[4]+35,'#1d2458','#7a4a80',.85],[T[5],'#0a1236','#26346a',1],[1440,'#070d28','#1b2a5c',1]];const r=document.documentElement.style,i=Math.max(1,K.findIndex(k=>k[0]>t)),a=K[i-1],b=K[i],k=(t-a[0])/(b[0]-a[0]||1);r.setProperty('--s1',lerp(a[1],b[1],k));r.setProperty('--s2',lerp(a[2],b[2],k));r.setProperty('--n',(a[3]*(1-k)+b[3]*k).toFixed(3))}
const stNow=(t,T)=>t<T[0]?4:t<T[2]?0:t<T[3]?1:t<T[4]?2:t<T[5]?3:4;
const eps=C=>C.story.flatMap((s,i)=>s[2].map((e,j)=>({i,j,t:s[0],s:s[1],a:e[0],b:e[1],n:e[2]})));
// the home screen itself is in front.js
// ---- one station, full screen
function overlay(html,dark){$('over')?.remove();const o=document.createElement('section');o.id='over';o.className='over'+(dark?' dark':'');o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.innerHTML=`<div class="box"><button class="x" data-x>رجوع</button>${html}</div>`;o.onclick=e=>{if(e.target.closest('[data-x]'))o.remove()};document.body.append(o);o.querySelector('button').focus();return o}
function counter(list,end){let j=0,c=0;const o=overlay(`<button id="tap"><span class="dk"></span><span id="ring"></span><span>المس أي مكان</span></button><p class="src" id="ds"></p>`,1),up=()=>{const q=list[j];o.querySelector('.dk').textContent=q[0];$('ring').textContent=q[1]-c;$('ring').style.setProperty('--p',c/q[1]*100+'%');$('ds').textContent=(list.length>1?`${j+1} من ${list.length}. `:'')+q[2]};up();
 $('tap').onclick=()=>{if(j>=list.length)return;c++;try{navigator.vibrate?.(c==list[j][1]?60:12)}catch{}const g=$('ring');g.classList.remove('hit');void g.offsetWidth;g.classList.add('hit');if(c>=list[j][1]){j++;c=0;if(j>=list.length){g.textContent='✓';g.style.setProperty('--p','100%');setTimeout(()=>{if(o.isConnected){o.remove();end()}},700);return}}up()}}
function quizBox(q,opts,right,mean,ref,end){const o=overlay(`<div class="mid"><h2 style="font-size:27px">${q}</h2><div class="acts">${opts.map(x=>`<button class="out op" data-o="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="note" id="mean" hidden></div></div><button class="main" id="a1" hidden>تم</button>`);
 o.querySelectorAll('.op').forEach(b=>b.onclick=()=>{o.querySelectorAll('.op').forEach(x=>{x.disabled=true;x.classList.add(x.dataset.o==right?'ok':'no')});$('mean').innerHTML=`<b>${b.dataset.o==right?'أحسنت':'الجواب: '+esc(right)}</b><p class="text">${esc(mean)}</p><p class="src">${esc(ref)}</p>`;$('mean').hidden=$('a1').hidden=false;$('a1').scrollIntoView({block:'nearest'})});$('a1').onclick=()=>{o.remove();end(1)}}
const shuf=(a,s)=>a.map((x,i)=>[(i*7+s*13+3)%11,x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
async function station(i,C,ep,done){const D=dayNo(),fin=()=>{$('over')?.remove();done(i)};
 if(i==0){const a=C.ayah[D%C.ayah.length];overlay(`<div class="mid"><p class="quran">${esc(a[2])}</p><p class="src">سورة ${esc(a[4])}، الآية ${a[1]}</p><div class="note" id="mean" hidden><b>المعنى</b><p class="text">${esc(a[3])}</p><p class="src">التفسير الميسر</p></div><div id="nt" hidden><label for="mynote">وش لمسك فيها؟ (لك وحدك، اختياري)</label><textarea id="mynote" rows="2"></textarea></div></div><button class="main" id="a1">وش معناها؟</button>`);
  $('a1').onclick=()=>{$('mean').hidden=$('nt').hidden=false;$('a1').textContent='أتممت المحطة';$('a1').onclick=()=>{const t=$('mynote').value.trim();if(t){S.notes.unshift({d:day(),s:a[0],a:a[1],n:a[4],t});save()}fin()}}}
 if(i==1){const a=C.deed[D%C.deed.length];overlay(`<div class="mid"><h2>${esc(a[0])}</h2><div class="note"><p class="text">«${esc(a[1])}»</p><p class="src">${esc(a[2])}</p></div></div><div class="acts"><button class="main" id="a1">فعلتها</button><button class="out" data-x>أذكرها لاحقًا</button></div>`);$('a1').onclick=fin}
 if(i==2)counter([C.adhkarEve[D%C.adhkarEve.length]],fin);
 if(i==3){const a=C.quiz[D%C.quiz.length];quizBox(`ما معنى «${esc(a[2])}»؟<span class="quran" style="display:block">${esc(a[4])}</span>`,shuf(a[3],D),a[3][0],a[5],`التفسير الميسر، سورة ${a[6]}، الآية ${a[1]}`,fin)}
 if(i==4){const o=overlay('<p class="load">جارٍ فتح الحلقة…</p>');try{o.querySelector('.box').innerHTML=`<button class="x" data-x>رجوع</button><h2>${esc(ep.t)}</h2><p>${esc(ep.n)}</p>`+await epHtml(ep)+`<p style="text-align:center">يُتبع في الليلة القادمة</p><button class="main" id="a1">أتممت الحلقة</button>`;$('a1').onclick=fin}catch{o.querySelector('.load').textContent='تعذّر التحميل. تأكد من الاتصال.'}}}
async function epHtml(e){const q=await Q(),A=q[e.s-1][2];let h='',n=e.a;while(n<=e.b){const r=await taf('muyassar',e.s,n),z=Math.min(e.b,r?r[2]:n);h+=`<p class="quran">${A.slice(n-1,z).map((x,i)=>esc(x)+' ﴿'+(n+i)+'﴾').join(' ')}</p>${r?`<div class="note"><p class="text">${esc(r[3])}</p></div>`:''}`;n=z+1}return h+`<p class="src">سورة ${esc(q[e.s-1][0])} (${e.a} إلى ${e.b})، والمعنى من التفسير الميسر</p>`}
// the garden is in garden.js

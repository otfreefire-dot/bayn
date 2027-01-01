// The Madinah mushaf, page by page, in the King Fahd Complex page fonts (QCF V2) served by Quran Foundation.
// Every glyph is one printed word; data/mushaf.json says which verse each belongs to and where the lines break.
self.MU=(()=>{
 const N=604,src=p=>self.AppMushaf?`qf/p${p}.woff2`:self.SITE?`https://verses.quran.foundation/fonts/quran/hafs/v2/woff2/p${p}.woff2`:null;
 const can=()=>!!src(1);
 document.head.insertAdjacentHTML('beforeend',`<style>
body.mus #nav{display:none}body.mus #view{overflow:hidden}
#mwr{height:100%;display:flex;flex-direction:column}#mwr #mu{flex:1;min-height:0;height:auto}#mwb{display:flex;align-items:center;gap:10px;padding:6px 12px calc(6px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--bg)}#mwb>button:first-child{flex:1;min-height:46px;display:grid;gap:5px;align-content:center;font-size:15px;line-height:1.5}#mwb i{display:block;height:5px;border-radius:3px;background:var(--line);overflow:hidden}#mwb i b{display:block;height:100%;background:var(--gold);border-radius:3px}#mwb .main{min-height:46px;padding:6px 20px}
#mu{height:100%;position:relative;overflow:hidden;background:var(--mpa);touch-action:pan-y;user-select:none;-webkit-user-select:none;--mpa:var(--bg);--mink:#15120b;--mmu:#5d6a55;--mg1:#1b5c47;--mg2:#d9ad4a;--mhl:#ffdf85;--msh:#2a1c00}
:root[data-mode=night] #mu{--mink:#f3ead2;--mmu:#a6b5a8;--mg1:#1e4a3c;--mg2:#a9853a;--mhl:#63571f;--msh:#000}
body.mus #bar{border-color:transparent}#mus2{position:absolute;inset:0;transition:transform .25s}
.mp{position:absolute;top:0;height:100%;background:var(--mpa);color:var(--mink);overflow:hidden;contain:strict}
.mp .in{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column}
.mh,.mf{display:flex;justify-content:space-between;color:var(--mmu);font:calc(var(--f)*.62)/1.5 Title,serif;padding:0 .4em;flex:none}.mf{justify-content:center;font:calc(var(--f)*.58)/1.5 Alexandria}
.mr{flex:1;min-height:0;border:calc(var(--f)*.17) solid var(--mg1);border-radius:calc(var(--f)*.2);box-shadow:inset 0 0 0 calc(var(--f)*.1) var(--mpa),inset 0 0 0 calc(var(--f)*.17) var(--mg2);display:flex;flex-direction:column;justify-content:space-around;padding:calc(var(--f)*.35) 0}
.ml{text-align:center;white-space:nowrap;font-size:var(--f);line-height:var(--lh);height:var(--lh);direction:rtl;font-variant-ligatures:none}
.ms{align-self:center;width:calc(var(--f)*15.5);height:calc(var(--lh)*.86);max-height:calc(var(--f)*1.7);background:var(--mg1);color:#fff6df;display:grid;place-items:center;font:calc(var(--f)*.9)/1 Title,serif;border-radius:calc(var(--f)*.2);box-shadow:inset 0 0 0 calc(var(--f)*.08) var(--mg1),inset 0 0 0 calc(var(--f)*.14) var(--mg2);padding-bottom:.2em}
.ma{cursor:pointer}.ma.at,.ma.now{background:var(--mhl);border-radius:.15em}
.msp{position:absolute;top:0;bottom:0;left:50%;width:84px;margin-left:-42px;background:linear-gradient(90deg,transparent,#3a2a0a0f 25%,#3a2a0a40 50%,#3a2a0a0f 75%,transparent);pointer-events:none;z-index:7}:root[data-mode=night] .msp{background:linear-gradient(90deg,transparent,#0000 15%,#000a 50%,#0000 85%,transparent)}
.mst{position:absolute;inset:0;perspective:2400px;z-index:5;pointer-events:none}.mst .s{position:absolute;top:0;height:100%;transform-origin:100% 50%;transform-style:preserve-3d}
.mst .f{position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--mpa)}.mst .b{transform:rotateY(180deg)}.mst .f>i{position:absolute;inset:0;background:var(--msh);opacity:0}
.msd{position:absolute;top:0;height:100%;z-index:3;pointer-events:none;background:linear-gradient(270deg,#2a1c0055,transparent)}
.mw{position:absolute;inset:0;display:grid;place-items:center;color:var(--mmu)}
#mz{height:100%;overflow:hidden auto;touch-action:pan-y;padding:6px 14px 40px;-webkit-overflow-scrolling:touch}#mz .in{max-width:900px;margin:auto}#mz .bx{border:4px solid var(--mg1);border-radius:5px;box-shadow:inset 0 0 0 2px var(--mpa),inset 0 0 0 3.5px var(--mg2);padding:14px 13px;color:var(--mink);font-size:var(--f);line-height:1.75;text-align:justify}#mz .mh{font-size:14px;padding:4px}#mz .ms{width:100%;height:1.9em;margin:.2em 0;font-size:calc(var(--f)*.8)}#mz .mb{text-align:center}
#sheet.mside{background:none;align-items:stretch;justify-content:flex-start}#sheet.mside>div{width:50%;max-width:none;max-height:none;border-radius:0;align-content:start;box-shadow:0 0 30px #0005}#sheet.mside.lf{justify-content:flex-end}
#sheet.mfs{background:none}#sheet.mfs>div{box-shadow:0 -8px 26px #0003}
</style>`);
 let D=null,ST=null,q=null,pg=1,root=null,hl=null,now=null,dbl=false,busy=false,ro=null,turned=0,wd=null;
 const load=async()=>{[D,ST,q]=await Promise.all([J('mushaf'),J('pages'),Q()])};
 const pageOf=(s,a)=>{let l=0,h=N-1;while(l<h){const m=(l+h+1)>>1,[x,y]=ST[m];if(x<s||x==s&&y<=a)l=m;else h=m-1}return l+1};
 const fonts=new Map();
 const font=p=>{let f=fonts.get(p);if(f)return f;f=(async()=>{const F=new FontFace('qf'+p,`url(${src(p)}) format("woff2")`,{display:'block'});await F.load();document.fonts.add(F);return F})();fonts.set(p,f);f.catch(()=>fonts.delete(p));return f};
 const needs=p=>p>=1&&p<=N?[p,...(D[p-1][0].includes('b')?[1]:[])]:[];
 const ready=ps=>Promise.all([...new Set(ps.flatMap(needs))].map(font));
 const trim=()=>{for(const[p,f]of fonts)if(p!=1&&Math.abs(p-pg)>8){fonts.delete(p);f.then(F=>document.fonts.delete(F),()=>{})}};
 const B=String.fromCharCode(0xfc41,0xfc42,0xfc43,0xfc44);
 const JZ=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
 const juz=p=>{const[s,a]=ST[p-1];return JZ.findLastIndex(([x,y])=>x<s||x==s&&y<=a)+1};
 // the heading of a page: the last surah that begins on it, or the one it continues
 const name=p=>{const L=D[p-1][0],i=L.findLastIndex(x=>x[0]=='h');if(i>=0&&i<L.length-1)return +L[i].slice(1);const f=L.find(x=>x[0]!='h'&&x[0]!='b').split(';')[1];return parseInt(f)};
 const FULL=1572;
 function page(p){if(p<1||p>N)return'';let c=0xfc41,h='';
  for(const l of D[p-1][0]){
   if(l[0]=='h'){h+=`<div class="ms">سورة ${esc(q[l.slice(1)-1][0])}</div>`;continue}
   if(l=='b'){h+=`<div class="ml" style="font-family:qf1">${B}</div>`;continue}
   const[w,...v]=l.split(';'),n=v.reduce((t,x)=>t+ +x.split(',')[1],0),g=w>1480?(FULL-w)/100/Math.max(1,n-1):0;
   h+=`<div class="ml" style="font-family:qf${p}${g?`;letter-spacing:${g.toFixed(4)}em`:''}">`;
   for(const x of v){const[k,m]=x.split(',');let t='';for(let i=0;i<m;i++)t+=String.fromCharCode(c++);h+=`<span class="ma" data-k="${k}">${t}</span>`}h+='</div>'}
  return`<div class="in"><div class="mh"><span>الجزء ${juz(p)}</span><span>سورة ${esc(q[name(p)-1][0])}</span></div><div class="mr">${h}</div><div class="mf">${p}</div></div>`}
 // large letters: the same words, flowing
 function flow(p){const[L,M]=D[p-1],mk=new Set(M);let c=0,h='',t='';const end=()=>{if(t)h+=`<div style="font-family:qf${p}">${t}</div>`;t=''};
  for(const l of L){if(l[0]=='h'){end();h+=`<div class="ms">سورة ${esc(q[l.slice(1)-1][0])}</div>`;continue}if(l=='b'){end();h+=`<div class="mb" style="font-family:qf1">${B}</div>`;continue}
   for(const x of l.split(';').slice(1)){const[k,m]=x.split(',');t+=` <span class="ma" data-k="${k}">`;for(let i=0;i<m;i++,c++)t+=(i&&!mk.has(c)?' ':'')+String.fromCharCode(0xfc41+c);t+='</span>'}}
  end();return h}
 const zoom=()=>S.set.mz>1.03?S.set.mz:1;
 let W=0,H=0,pw=0,fz=20;
 function size(){W=root.clientWidth;H=root.clientHeight;dbl=zoom()==1&&W>=640&&innerWidth>innerHeight;pw=dbl?W/2:W;
  // 15.72em is a printed line; the frame and its margins take the rest
  fz=Math.min((pw-(pw>600?40:14))/16.9,(H-6)/(15*1.42+2.9));const inn=H-6-fz*2.9,lh=Math.min(inn/15,fz*1.95);
  root.style.setProperty('--f',fz+'px');root.style.setProperty('--lh',lh+'px');root.style.setProperty('--iw',fz*16.75+'px')}
 const right=p=>p%2?p:p-1; // odd pages are on the right
 const put=(p,side)=>{const d=document.createElement('div');d.className='mp';d.dataset.p=p;d.style.width=pw+'px';d.style[side]=0;d.innerHTML=page(p);const i=d.firstChild;if(i){i.style.width=fz*16.75+'px';i.style.height=Math.min(H-6,fz*(15*1.95+2.9))+'px'}return d};
 async function draw(){const my=++turned;size();const z=zoom();
  const ps=dbl?[right(pg),right(pg)+1]:[pg];if(!root.querySelector('.mp,#mz'))root.innerHTML='<div class="mw">جارٍ فتح الصفحة…</div>';
  await ready(ps);if(my!=turned||!root?.isConnected)return;
  if(z>1){root.innerHTML=`<div id="mz"><div class="in"><div class="mh"><span>الجزء ${juz(pg)}</span><span>صفحة ${pg}</span><span>سورة ${esc(q[name(pg)-1][0])}</span></div><div class="bx" style="--f:${(Math.min(W,620)/16.9*z).toFixed(1)}px">${flow(pg)}</div></div></div>`}
  else{const m=document.createElement('div');m.id='mus2';m.append(...(dbl?[put(ps[0],'right'),put(ps[1],'left')]:[put(pg,'right')]));if(dbl)m.insertAdjacentHTML('beforeend','<div class="msp"></div>');root.replaceChildren(m)}
  paint();head();near()}
 const near=()=>{const s=dbl?2:1;ready([pg+s,pg+s+(dbl?1:0),pg-s].filter(p=>p>0&&p<=N)).catch(()=>{});trim()};
 function head(){const p=dbl?right(pg):pg;$('ttl').textContent='سورة '+q[name(pg)-1][0];const h=wd?'wird':'m-'+pg;S.mp=pg;if(wd&&pg>=wd.from&&pg<=wd.to)S.wpos=[wd.from,pg];save();band();if(location.hash.slice(1)!=h){history.replaceState(history.state,'','#'+h)}cur=h}
 function paint(){if(!root)return;root.querySelectorAll('.ma').forEach(e=>{e.classList.toggle('at',e.dataset.k==hl);e.classList.toggle('now',e.dataset.k==now)})}
 // ---- turning a leaf: it bends like paper and follows the finger
 const K=11;let lf=null;
 const can2=d=>{const s=dbl?2:1,b=dbl?right(pg):pg;return d>0?b+s<=N:b-s>=1};
 const have=new Set();
 function leaf(d){ // d 1: forward, -1: back. t runs 0 → 1 from left to right
  const b=dbl?right(pg):pg,front=dbl?(d>0?b+1:b-1):(d>0?b:b-1),back=dbl?(d>0?b+2:b):0,R=dbl?(d>0?b:b-2):0,L=dbl?(d>0?b+3:b+1):0,under=dbl?0:(d>0?b+1:b);
  const m=$('mus2');m.querySelectorAll('.mp').forEach(e=>e.remove());
  if(dbl)m.prepend(put(R,'right'),put(L,'left'));else m.prepend(put(under,'right'));
  const st=document.createElement('div'),sd=document.createElement('div');st.className='mst';sd.className='msd';const sw=pw/K,ss=[];let par=st;
  const F=put(front,'left'),Bk=back?put(back,'left'):null;
  for(let i=0;i<K;i++){const s=document.createElement('div');s.className='s';s.style.width=sw+.7+'px';s.style.right=i?sw+'px':(dbl?pw:0)+'px';
   const f=document.createElement('div'),g=document.createElement('div');f.className='f';g.className='f b';
   const a=F.cloneNode(true);a.style.left=-(pw-(i+1)*sw)+'px';f.append(a);if(Bk){const c=Bk.cloneNode(true);c.style.left=-(i*sw)+'px';g.append(c)}
   f.append(document.createElement('i'));g.append(document.createElement('i'));s.append(f,g);par.append(s);par=s;ss.push(s)}
  m.append(sd,st);lf={d,ss,sd,st,t:d>0?0:1};bend(lf.t);paint()}
 function bend(t){lf.t=t=Math.max(0,Math.min(1,t));const B=Math.sin(Math.PI*t)*75,x0=dbl?pw:pw;let a=0;
  lf.ss.forEach((s,i)=>{const d=i?B/(K-1):180*t-B/2;a+=d;s.style.transform=`rotateY(${d}deg)`;const k=Math.sin(Math.max(0,Math.min(180,a))*Math.PI/180);s.children[0].lastChild.style.opacity=k*.2;s.children[1].lastChild.style.opacity=k*.13});
  const c=Math.cos(Math.PI*t),o=Math.sin(Math.PI*t)*.8;Object.assign(lf.sd.style,c>0?{left:x0-pw*c-pw*.18*(1-c)+'px',width:pw*c+pw*.18*(1-c)+'px',transform:'',opacity:o}:{left:x0+'px',width:-pw*c+'px',transform:'scaleX(-1)',opacity:dbl?o:0})}
 const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 function settle(go,v=0){const f=lf,a=f.t,b=go==(f.d>0)?1:0,T=Math.max(140,360*Math.abs(b-a)),t0=performance.now();busy=true;
  return new Promise(ok=>{const fr=n=>{if(lf!=f)return ok();const k=Math.min(1,(n-t0)/T),e=1-(1-k)**2.2;bend(a+(b-a)*e);if(k<1)return requestAnimationFrame(fr);lf=null;if(go)pg=(dbl?right(pg):pg)+f.d*(dbl?2:1);hl=go?null:hl;busy=false;draw().then(ok)};requestAnimationFrame(fr)})}
 async function turn(d){if(busy||lf||!can2(d))return;if(zoom()>1||calm()){pg+=d*(dbl?2:1);hl=null;return show()}
  const b=dbl?right(pg):pg;try{await ready(dbl?(d>0?[b+2,b+3]:[b-1,b-2]):[b+d])}catch{return say('هذه الصفحة تحتاج إنترنت أول مرة')}
  if(busy||lf||!root)return;leaf(d);return settle(true)}
 async function show(){try{await draw();return true}catch(e){say('هذه الصفحة تحتاج إنترنت أول مرة');return false}}
 function touch(){let s=null;
  const down=e=>{if(busy||e.button>0||s)return;s={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId,e:e.target,d:0}};
  const move=e=>{if(!s||e.pointerId!=s.id)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;s.l=s.n;s.n=[e.clientX,e.timeStamp];
   if(!s.d){if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy)*1.3)return;s.d=dx>0?1:-1;s.x0=e.clientX;
    if(!can2(s.d)){s.no=1;return}if(zoom()>1||calm())return;const b=dbl?right(pg):pg,ps=dbl?(s.d>0?[b+2,b+3]:[b-1,b-2]):[b+s.d];
    if(ps.flatMap(needs).every(p=>document.fonts.check(`20px qf${p}`,'\ufc41')&&fonts.has(p))){leaf(s.d);try{root.setPointerCapture(s.id)}catch{}}}
   if(lf&&!busy)bend(s.d>0?(e.clientX-s.x0)/(pw*(dbl?1.5:.95)):1+(e.clientX-s.x0)/(pw*(dbl?1.5:.95)))};
  const up=e=>{if(!s||e.pointerId!=s.id)return;const o=s;s=null;const dx=e.clientX-o.x,v=o.l?(o.n[0]-o.l[0])/Math.max(1,o.n[1]-o.l[1]):0;
   if(!o.d){if(e.type=='pointerup'&&Math.abs(dx)<9&&Math.abs(e.clientY-o.y)<9&&e.timeStamp-o.t<700){const a=o.e.closest?.('.ma');if(a)tap(a)}return}
   if(lf){const go=e.type=='pointerup'&&(o.d>0?(lf.t>.33||v>.45)&&v>-.3:(lf.t<.67||v<-.45)&&v<.3);settle(go)}
   else if(e.type=='pointerup'&&!o.no&&Math.abs(dx)>50)turn(o.d)};
  root.addEventListener('pointerdown',down);root.addEventListener('pointermove',move);root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up)}
 async function tap(el){const k=el.dataset.k,[s,a]=k.split(':').map(Number),r=el.getBoundingClientRect(),side=dbl?(r.left+r.width/2<W/2?'l':'r'):'';hl=k;paint();
  await ayah(s,a);const sh=$('sheet');if(!sh||!root)return;
  if(side){sh.classList.add('mside');if(side=='r')sh.classList.add('lf')}
  else{sh.classList.add('mfs');const lift=()=>{const d=sh.firstChild,m=$('mus2');if(!d||!m||!sh.isConnected)return;const es=[...root.querySelectorAll('.ma.at')];if(!es.length)return;
    const o=m.getBoundingClientRect().top,R=es.map(x=>x.getBoundingClientRect()),b=Math.max(...R.map(r=>r.bottom))-o,t=Math.min(...R.map(r=>r.top))-o,tp=d.getBoundingClientRect().top-root.getBoundingClientRect().top;
    const up=Math.min(Math.max(0,b-tp+12),Math.max(0,t-6));m.style.transform=up?`translateY(${-up}px)`:''};
   lift();const o=new ResizeObserver(lift);o.observe(sh.firstChild);sh.ro=o}
  self.shut=()=>{sh.ro?.disconnect();hl=null;paint();const m=$('mus2');if(m)m.style.transform=''}}
 // ---- text size: only here the page itself shows the change
 function aa(){const z=S.set.mz||1;sheet(`<label for="mzr"><b>حجم الخط</b></label><input type="range" id="mzr" min="1" max="2" step="0.05" value="${z}" style="accent-color:var(--gold);height:44px"><div class="chips">${[['auto','يتبع الشمس'],['day','نهاري'],['night','ليلي']].map(x=>`<button data-m="${x[0]}" aria-pressed="${S.set.mode==x[0]}">${x[1]}</button>`).join('')}</div>`,d=>{$('sheet').classList.add('mfs');
  let t;$('mzr').oninput=e=>{S.set.mz=+e.target.value;clearTimeout(t);t=setTimeout(()=>{save();root.innerHTML='';show()},60)};
  d.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.set.mode=b.dataset.m;look();save();d.querySelectorAll('[data-m]').forEach(x=>x.ariaPressed=x==b)})})}
 // ---- recitation: colour the verse and turn the page when it moves on
 async function mark(s,a,run){now=s&&a?s+':'+a:null;if(!root)return;paint();if(!now||!run||busy||lf||$('sheet'))return;const p=pageOf(s,a),b=dbl?right(pg):pg;if(p==b||dbl&&p==b+1){if(zoom()>1){const e=root.querySelector('.ma.now');if(e){const r=e.getBoundingClientRect(),v=root.getBoundingClientRect();if(r.top<v.top+10||r.bottom>v.bottom-20)e.scrollIntoView({block:r.height>v.height*.7?'start':'center',behavior:'smooth'})}}return}
  if(p==b+(dbl?2:1)||dbl&&p==b+3)return turn(1);pg=p;show()}
 // ---- the whole mushaf on the phone, once
 const M={n:0,run:false};
 const count=()=>{try{return M.n=AppMushaf.count()}catch{return M.n}};
 async function all(){if(M.run||!self.AppMushaf)return;M.run=true;try{const miss=AppMushaf.missing().split(',').filter(Boolean).map(Number);let i=0,bad=0;
   const one=async()=>{while(i<miss.length&&bad<4){if(S.set.mdl!='any'&&AppMushaf.net()!=2)return;const p=miss[i++];try{const r=await fetch(src(p));if(!r.ok)throw 0;await r.arrayBuffer();bad=0}catch{bad++;await new Promise(r=>setTimeout(r,2000))}bar()}};
   await Promise.all([one(),one()]);if(miss.length&&count()==N)say('نزل المصحف كله، ويعمل الآن دون إنترنت')}finally{M.run=false;bar()}}
 const bar=()=>{const e=$('mdl');if(e)e.textContent=line()};
 const line=()=>{const n=count();return n>=N?'المصحف محفوظ في جوالك، ويعمل دون إنترنت':M.run?`ينزل المصحف إلى جوالك: ${n} من ${N} صفحة`:`نزل ${n} من ${N} صفحة من المصحف`};
 function offer(){if(!self.AppMushaf||count()>=N)return;const n=AppMushaf.net();if(n==2||S.set.mdl=='any')return all();if(n==1&&!S.set.mdl){S.set.mdl='wifi';save();
  sheet(`<h2>تنزيل المصحف</h2><p>ينزل المصحف مرة واحدة، ثم يعمل دون إنترنت. حجمه نحو 96 ميجابايت، وأنت الآن على بيانات الجوال.</p><button class="main" id="mdw" data-close>انتظر الواي فاي</button><button class="out" id="mda" data-close>نزّله الآن</button>`,()=>{$('mda').addEventListener('click',()=>{S.set.mdl='any';save();all()})})}}
 if(self.AppMushaf){setTimeout(offer0,6000);addEventListener('online',()=>setTimeout(offer0,3000))}
 function offer0(){if(S.mp&&count()<N&&(AppMushaf.net()==2||S.set.mdl=='any'))all()}
 // ---- the daily portion, read in the mushaf itself: a strip under the page follows it
 function band(){const e=$('mwb');if(!e||!wd)return;const{from,to,dn}=wd,n=to-from+1,b=dbl?right(pg):pg,e2=dbl?b+1:pg,inn=e2>=from&&b<=to,i=Math.min(e2,to)-from+1,end=e2>=to;
  const t=dn?'أتممت ورد اليوم، تقبّل الله':!inn?(e2<from?`ورد اليوم يبدأ من صفحة ${from}`:'قرأت ورد اليوم وزيادة'):n==1?'ورد اليوم: صفحة واحدة':dbl&&b>=from&&b+1<=to?`ورد اليوم: صفحة ${i-1} و${i} من ${n}`:`ورد اليوم: صفحة ${i} من ${n}`;
  e.innerHTML=`<button id="mwo" aria-haspopup="dialog"><span>${t}</span><i><b style="width:${dn?100:Math.max(0,Math.min(1,i/n))*100}%"></b></i></button>${dn?'<button class="main" id="mwg">إلى حديقتي</button>':end?'<button class="main" id="mwk">أتممت وردي</button>':''}`;
  $('mwo').onclick=()=>{if(!dn&&e2<from){pg=from;return show()}opts()};if($('mwk'))$('mwk').onclick=()=>wirdDone(wd);if($('mwg'))$('mwg').onclick=()=>go('garden')}
 function opts(){const o=wd;sheet(`<h2>وردي اليومي</h2><p>${o.dn?'وردك القادم غدًا إن شاء الله.':`${wpg(o.to-o.from+1)}، من صفحة ${o.from} إلى ${o.to}`}</p>${o.dn?'':'<button class="out" id="mwp">أتممته من مصحفي</button>'}<button class="out" id="mws">غيّر الورد</button>${hij({weekday:'long'})=='الجمعة'?'<a class="out" href="#s-18" data-close style="text-decoration:none">اليوم الجمعة: سورة الكهف</a>':''}<button class="main" data-close>متابعة القراءة</button>`,()=>{
  if($('mwp'))$('mwp').onclick=()=>{closeSheet();wirdDone(o)};$('mws').onclick=()=>wirdSet(o)})}
 const wird=o=>{const w=S.wpos;return open(w?.[0]==o.from&&w[1]>=o.from&&w[1]<=o.to&&!o.dn?w[1]:o.from,null,o)};
 // ---- the screen
 async function open(p,key,w=null){await load();pg=Math.min(N,Math.max(1,p||1));hl=key||null;
  try{await ready([pg])}catch{return null}
  return{t:'سورة '+q[name(pg)-1][0],h:w?'<div id="mwr"><div id="mu"></div><div id="mwb"></div></div>':'<div id="mu"></div>',m(){wd=w;document.body.classList.add('mus');root=$('mu');const my=root;
   const bs=$('bset'),old=bs.onclick,pb=self.AU&&document.createElement('button');bs.onclick=aa;
   if(pb){pb.id='mpl';pb.setAttribute('aria-label','استمع من أول الصفحة');pb.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/></svg>';bs.before(pb);
    pb.onclick=()=>{const L=D[(dbl?right(pg):pg)-1][0],h=L.findLastIndex(x=>x[0]=='h'),s=name(pg);if(hl){const[x,y]=hl.split(':');return AU.play(+x,+y)}if(h>=0&&h<L.length-1)return AU.play(s);const f=ST[(dbl?right(pg):pg)-1];AU.play(f[0],f[1])}}
   touch();ro=new ResizeObserver(()=>{if(root!=my)return;if(root.clientWidth!=W||root.clientHeight!=H){lf=null;busy=false;if(root.clientWidth&&root.clientHeight)show()}});
   cleanup=()=>{root=null;wd=null;lf=null;busy=false;turned++;ro.disconnect();document.body.classList.remove('mus');pb?.remove();bs.onclick=old};
   show().then(()=>{ro.observe(my);self.AU?.mark();if(key)setTimeout(()=>{if(hl==key&&!$('sheet')){hl=null;paint()}},2600)});setTimeout(offer,1500)}}}
 V.m=async p=>{const r=can()&&await open(+p);if(r)return r;await load();return V.s0(...ST[Math.min(N,Math.max(1,+p||1))-1])};
 V.s0=V.s;V.s=async(n,a)=>{if(can()){await load();const s=Math.min(114,Math.max(1,+n||1)),v=Math.min(q[s-1][2].length,Math.max(1,+a||1)),r=await open(pageOf(s,v),a?s+':'+v:null);if(r)return r}
  const r=await V.s0(n,a);if(can())r.h=r.h.replace('<div class="w">','<div class="w"><p class="card">يظهر المصحف بصفحاته عند اتصالك بالإنترنت أول مرة.</p>');return r};
 addEventListener('keydown',e=>{if(root&&!$('sheet')&&(e.key=='ArrowLeft'||e.key=='ArrowRight'))turn(e.key=='ArrowLeft'?1:-1)});
 return{wird,get on(){return!!root},mark,turn,pageOf,line,can,get st(){return{pg,dbl,fz,W,H,fonts}}}})();

// Quran audio, ayah by ayah, streamed from everyayah.com. In the Android app and on the public website; the claude.ai copy may not load outside sound.
if(self.AppBar||self.SITE)self.AU=(()=>{
 const R=[['Yasser_Ad-Dussary_128kbps','ياسر الدوسري'],['Alafasy_128kbps','مشاري العفاسي'],['MaherAlMuaiqly128kbps','ماهر المعيقلي'],['Abdurrahmaan_As-Sudais_192kbps','عبد الرحمن السديس'],['Saood_ash-Shuraym_128kbps','سعود الشريم'],['Ghamadi_40kbps','سعد الغامدي'],['Husary_128kbps','محمود خليل الحصري'],['Minshawy_Murattal_128kbps','محمد صديق المنشاوي'],['Abdul_Basit_Murattal_192kbps','عبد الباسط عبد الصمد']];
 const p3=n=>String(n).padStart(3,'0'),rec=()=>R.find(r=>r[0]==S.set.rec)||R[0],url=(s,a)=>`https://everyayah.com/data/${rec()[0]}/${p3(s)}${p3(a)}.mp3`;
 // two players take turns, so the next ayah is already loaded when this one ends
 const one=/iP(hone|ad|od)/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,P=[new Audio,new Audio];let k=0,c=null,q=null,rep=0,left=0,want=false;
 const el=document.createElement('div');el.id='au';el.hidden=true;$('nav').before(el);
 document.head.insertAdjacentHTML('beforeend',`<style>#au{border-top:1px solid var(--line);background:var(--card);padding:6px 10px;display:flex;align-items:center;gap:4px}#au[hidden]{display:none}#au button{min-width:44px;min-height:44px;border-radius:50%;display:grid;place-items:center;flex:none}#au svg{width:24px;height:24px;fill:currentColor}#au .pp{background:var(--gold);color:var(--on);width:48px;height:48px}#auw{flex:1!important;border-radius:14px!important;text-align:start;justify-items:start;line-height:1.5;padding:0 8px;overflow:hidden}#auw b{font:700 17px/1.5 Title,serif}#auw small{color:var(--mut);font-size:13px}.ay.now{background:#ffcf5c55;box-shadow:0 0 0 4px #ffcf5c55}</style>`);
 const I={play:'M8 5v14l11-7z',pause:'M7 5h4v14H7zM13 5h4v14h-4z',next:'M18 6l-8.500 6L18 18zM6 6h2.500v12H6z',prev:'M6 18l8.500-6L6 6zM15.500 6H18v12h-2.500z',x:'M6.400 5L5 6.400 10.600 12 5 17.600 6.400 19 12 13.400 17.600 19 19 17.600 13.400 12 19 6.400 17.600 5 12 10.600z'};
 const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
 // the phone's own player (notifications, lock screen, headset) shows what the bar shows; cmd() brings its buttons back here
 let told='';function tell(){const m=[c?want?2:1:0,c?'سورة '+q[c.s-1][0]+(c.a?'، الآية '+c.a:''):'',rec()[1]],t=m.join('|');if(t==told||!self.AppBar?.media)return;told=t;AppBar.media(...m)}
 function mark(){if(self.MU?.on)return MU.mark(c&&c.s,c&&c.a,want);document.querySelectorAll('.ay.now').forEach(x=>x.classList.remove('now'));if(!c||cur!='s-'+c.s&&!cur.startsWith('s-'+c.s+'-'))return;const e=$('a'+c.a);if(!e)return;e.classList.add('now');const r=e.getBoundingClientRect(),v=$('view').getBoundingClientRect();if(want&&!$('sheet')&&(r.top<v.top+20||r.bottom>v.bottom-20))e.scrollIntoView({block:r.height>v.height*.7?'start':'center',behavior:'smooth'})}
 function ui(){tell();el.hidden=!c;if(!c)return mark();el.innerHTML=`<button class="pp" data-u="pp" aria-label="${want?'إيقاف مؤقت':'تشغيل'}">${ic(want?'pause':'play')}</button><button id="auw" data-u="set" aria-label="القارئ والتكرار"><span><b>${esc(q[c.s-1][0])}${c.a?' '+c.a:''}</b><br><small>${esc(rec()[1])}${rep?'، تكرار '+rep:''}</small></span></button><button data-u="prev" aria-label="الآية السابقة">${ic('prev')}</button><button data-u="next" aria-label="الآية التالية">${ic('next')}</button><button data-u="x" aria-label="إغلاق التلاوة">${ic('x')}</button>`;mark()}
 // ayah 0 stands for the basmala before a surah; al-Fatiha counts it as ayah 1 and at-Tawba has none
 const src=o=>o.a?url(o.s,o.a):url(1,1),after=o=>o.a<q[o.s-1][2].length?{s:o.s,a:o.a+1}:null,same=(p,u)=>p.dataset.u==u&&!p.error;
 function load(p,u){if(!same(p,u)){p.dataset.u=u;p.src=u;p.preload='auto';p.load()}}
 function start(o,keep){P[k].pause();c=o;want=true;if(!keep)left=o.a?rep:0;const u=src(o);if(!one&&same(P[1-k],u))k=1-k;else load(P[k],u);const p=P[k];p.currentTime=0;p.play().catch(e=>{if(e.name!='AbortError'&&p==P[k])fail()});const n=after(o);if(n&&!one)load(P[1-k],src(n));lock();ui()}
 // lock-screen title and buttons where the browser has them
 function lock(){const m=navigator.mediaSession;if(!m||!self.MediaMetadata)return;m.metadata=new MediaMetadata({title:'سورة '+q[c.s-1][0]+(c.a?'، الآية '+c.a:''),artist:rec()[1],album:'بين الصلوات',artwork:self.SITE?[{src:'icons/512.png',sizes:'512x512',type:'image/png'}]:[]});const h=(a,f)=>{try{m.setActionHandler(a,f)}catch{}};h('play',()=>c&&!want&&resume());h('pause',()=>want&&halt());h('nexttrack',()=>{const n=c&&after(c);if(n)start(n)});h('previoustrack',()=>c&&start({s:c.s,a:Math.max(1,c.a-1)}))}
 function resume(){const p=P[k];if(same(p,src(c))&&p.currentTime>0&&!p.ended){want=true;p.play().catch(fail);ui()}else start(c)}
 function fail(){if(!want)return;want=false;ui();say('تعذّر تشغيل التلاوة. تأكد من الإنترنت')}
 function halt(){want=false;P.forEach(p=>p.pause());ui()}
 function done(){if(left>1){left--;return start(c,true)}const n=after(c);if(n)return start(n);const s=c.s;halt();c.a=s!=1&&s!=9?0:1;ui();say('انتهت السورة')}
 P.forEach(p=>{p.onended=()=>p==P[k]&&want&&done();p.onerror=()=>p==P[k]&&p.dataset.u&&fail();
  // a phone call or another player can pause us from outside
  p.onpause=()=>{if(p==P[k]&&want&&!p.ended&&p.currentTime>0)setTimeout(()=>{if(p==P[k]&&want&&p.paused&&!p.ended){want=false;ui()}},300)};
  p.onplaying=()=>{if(p==P[k]&&!want){want=true;ui()}}});
 function opts(){sheet(`<h2>التلاوة</h2><h3>القارئ</h3><div class="chips">${R.map(r=>`<button data-r="${r[0]}" aria-pressed="${r==rec()}">${r[1]}</button>`).join('')}</div><h3>تكرار كل آية للحفظ</h3><div class="chips">${[[0,'مرة'],[3,'3 مرات'],[5,'5 مرات'],[10,'10 مرات']].map(x=>`<button data-n="${x[0]}" aria-pressed="${x[0]==rep}">${x[1]}</button>`).join('')}</div><p class="src">التلاوات من موقع everyayah.com وتحتاج إنترنت</p><button class="main" data-close>تم</button>`,d=>{
  d.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{S.set.rec=b.dataset.r;save();d.querySelectorAll('[data-r]').forEach(x=>x.ariaPressed=x==b);if(c){if(want)start(c);else ui()}});
  d.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{rep=left=+b.dataset.n;d.querySelectorAll('[data-n]').forEach(x=>x.ariaPressed=x==b);if(c)ui()})})}
 const cmd=u=>{if(!c)return;if(u=='play'){if(!want)resume()}else if(u=='pause'){if(want)halt()}else if(u=='set')opts();else if(u=='x'){halt();c=null;ui()}
  else if(u=='pp'){if(want)halt();else resume()}
  else if(u=='next'){const n=after(c);n?start(n):say('هذه آخر آية')}else if(u=='prev')start({s:c.s,a:Math.max(1,c.a-1)})};
 el.onclick=e=>{const b=e.target.closest('[data-u]');if(b)cmd(b.dataset.u)};
 return{mark,cmd,async play(s,a){q=await Q();start({s,a:a??(s!=1&&s!=9?0:1)})},get st(){return{c,want,k,rep,left,P}}}})();

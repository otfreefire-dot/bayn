// Prayer alerts (Android app only): the page works out the coming times and hands them to the phone, which shows each one at its minute
const ALN=['fajr','dhuhr','asr','maghrib','isha'],ALP=[0,2,3,4,5]; // place of each prayer in times()
// a whole bell, cut cleanly by the line across it
const BOFF='<mask id="bm"><path d="M0 0h24v24H0z" fill="#fff" stroke="none"/><path d="M4.500 3.500l16 16" stroke="#000" stroke-width="5.500"/></mask><path mask="url(#bm)" d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.800h4"/><path d="M4 4l16 16"/>';
const alOf=()=>S.set.al||[2,2,2,2,2]; // on with the voice until the person changes it
function alertPlan(){if(!self.AppAlerts)return;const al=alOf(),L=[],now=Date.now(),p0=zp();
 if(al.some(Boolean)){for(let d=-1;d<75;d++){const base=Date.UTC(+p0.year,p0.month-1,+p0.day+d),at=new Date(base+432e5),p=zp(at),off=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-at,T=times(at);
   ALP.forEach((j,i)=>{const t=base+T[j]*6e4-off;if(al[i]&&t>now)L.push([t,al[i]==2?i:5,'حان الآن موعد صلاة '+PN[j],S.set.city+'، '+clk(T[j])].join('|'))})}
  if(L.length)L.push([+L.at(-1).split('|')[0]+36e5,5,'افتح «بين الصلوات»','لتستمر تنبيهات الصلاة'].join('|'))}
 AppAlerts.plan(L.join('\n'));widgetPlan()}
// the home-screen widget draws from this list: city, then a line for each of the coming thirty days
function widgetPlan(){const p0=zp(),D=[];for(let d=0;d<30;d++){const base=Date.UTC(+p0.year,p0.month-1,+p0.day+d),at=new Date(base+432e5),p=zp(at),off=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-at,T=times(at);D.push({h:hij({day:'numeric',month:'long'},at),t:ALP.map(j=>Math.round((base+T[j]*6e4-off)/1000)),c:ALP.map(j=>clk(T[j]))})}AppAlerts.widget(JSON.stringify({city:S.set.city,days:D}))}
let alA=null,alN=0;
const alStop=()=>{alN++;alA?.pause()};
async function alPlay(i){alStop();const n=alN;try{const b=await(await fetch('snd/'+ALN[i]+'.m4a')).arrayBuffer();if(n!=alN)return;alA=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/mp4'})));await alA.play()}catch(e){if(n==alN)say('تعذّر تشغيل الصوت')}}
let alDraw=null;
// the phone calls this whenever the app comes back to the front, also after a permission question
self.alertsBack=()=>{if(!self.AppAlerts)return;alertPlan();alDraw?.();alExact()};
// once, on the home page: confirm the city, then ask the phone for permission
function alHello(){if(!self.AppAlerts||S.set.alq||cur!='home'||$('sheet')||$('over')||!alOf().some(Boolean))return;
 S.set.alq=1;save();sheet(`<h2>تنبيهات الصلاة</h2><p>يذكّرك التطبيق بصوت هادئ عند دخول وقت كل صلاة.</p><button class="card" id="alct" aria-label="مدينتك ${esc(S.set.city)}، تغيير" style="display:flex;align-items:center;gap:12px;width:100%;text-align:start"><svg viewBox="0 0 24 24" aria-hidden="true" style="width:26px;height:26px;flex:none;fill:none;stroke:var(--gold);stroke-width:2;stroke-linejoin:round"><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg><span style="flex:1"><span class="src" style="display:block;margin:0">مدينتك</span><b style="font-size:20px">${esc(S.set.city)}</b></span><span style="border:1.5px solid var(--line);border-radius:12px;padding:8px 16px;font-size:16px;font-weight:700">تغيير</span></button><button class="main" id="alok">فعّل التنبيهات</button><button id="alno" style="min-height:44px;text-align:center;color:var(--mut)">لا أريد تنبيهات</button>`,()=>{
  $('alok').onclick=()=>{closeSheet();S.set.alq=2;save();if(AppAlerts.state()&1)alExact();else AppAlerts.ask(1)};
  $('alct').onclick=()=>{S.set.alq=0;save();closeSheet();go('city')};
  $('alno').onclick=()=>{S.set.al=[0,0,0,0,0];save();alertPlan();closeSheet();say('أوقفنا التنبيهات. تفعّلها متى شئت من أوقات الصلاة')}})}
// once, after notifications are allowed: newer phones keep exact times behind a second switch
function alExact(){if(S.set.alq!=2||(AppAlerts.state()&3)!=1||$('sheet'))return;S.set.alq=3;save();
 sheet(`<h2>خطوة أخيرة</h2><p>حتى يصلك التنبيه في وقت الصلاة بالضبط، اسمح لتطبيق «بين الصلوات» بضبط المنبهات. من دونها قد يتأخر التنبيه.</p><button class="main" id="alex">اسمح بالوقت الدقيق</button><button class="out" data-close>لاحقًا</button>`,()=>{$('alex').onclick=()=>{closeSheet();AppAlerts.ask(2)}})}
V.alerts=async()=>{const T=times(),I={v:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>',b:'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>',o:BOFF};
 const O=[[2,'صوت',I.v],[1,'إشعار',I.b],[0,'بدون',I.o]];
 return{t:'تنبيهات الصلاة',h:`<style>.al{gap:10px;padding:13px 16px}.al>div:first-child{display:flex;align-items:baseline}.al b{flex:1;font-size:18px}.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:var(--bg);border-radius:16px;padding:4px}.sg button{display:flex;justify-content:center;align-items:center;gap:6px;min-height:44px;border-radius:12px;font-size:15px;color:var(--mut)}.sg button[aria-pressed=true]{background:var(--gold);color:var(--on);font-weight:700}.sg svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}</style>
 <div class="w"><div id="alw" style="display:grid;gap:10px"></div>
 ${ALP.map((j,i)=>`<div class="card al"><div><b>${PN[j]}</b><span style="color:var(--mut)">${clk(T[j])}</span></div><div class="sg" role="group" aria-label="${PN[j]}">${O.map(o=>`<button data-p="${i}" data-v="${o[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${o[2]}</svg>${o[1]}</button>`).join('')}</div></div>`).join('')}
 <p class="src">المواقيت لمدينة ${esc(S.set.city)}. <a href="#city">غيّر المدينة</a></p><p class="src">إذا كان الجوال على الصامت، يصلك الإشعار بلا صوت. يجهّز الآيفون تنبيهات نحو 12 يومًا، وتتجدد كلما فتحت التطبيق.</p></div>`,
 m(el){const al=alOf;
  const draw=()=>{el.querySelectorAll('.sg button').forEach(b=>b.ariaPressed=String((al()[b.dataset.p]||0)==b.dataset.v));
   const st=self.AppAlerts?AppAlerts.state():3,on=al().some(Boolean),W=[];
   if(!self.AppAlerts)W.push(['التنبيهات تعمل في تطبيق أندرويد فقط.']);
   else if(on){if(!(st&1))W.push(['اسمح بالإشعارات حتى يصلك التنبيه.','اسمح بالإشعارات',1]);if(!(st&2))W.push(['اسمح بالتنبيهات الدقيقة حتى يصلك التنبيه في وقته، وإلا فقد يتأخر.','اسمح بالوقت الدقيق',2])}
   $('alw').innerHTML=W.map(w=>`<div class="card" role="status"><p style="margin:0">${w[0]}</p>${w[1]?`<button class="main" data-ask="${w[2]}">${w[1]}</button>`:''}</div>`).join('');$('alw').hidden=!W.length};
  alDraw=draw;
  el.querySelector(".w").onclick=e=>{const a=e.target.closest('[data-ask]');if(a)return AppAlerts.ask(+a.dataset.ask);
   const b=e.target.closest('[data-p]');if(!b)return;const n=[...al()],i=+b.dataset.p,v=+b.dataset.v,first=!n.some(Boolean);n[i]=v;S.set.al=n;save();alertPlan();draw();if(v==2)alPlay(i);else alStop();
   if(first&&v&&self.AppAlerts&&!(AppAlerts.state()&1))AppAlerts.ask(1)};
  draw();cleanup=()=>{alStop();alDraw=null}}}};

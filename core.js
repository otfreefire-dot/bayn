// Core: helpers, data loading, saved state, prayer times, router
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=t=>String(t).replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064a0-9]+/g,' ').trim();
// regex that finds a plain-typed phrase inside vowelled text
const MK='[\\u0610-\\u061a\\u064b-\\u065f\\u0670\\u06d6-\\u06ed\\u0640]*';
const rx=q=>{const e={ا:'[اأإآٱ]',ي:'[يىئ]',ه:'[هة]',و:'[وؤ]'};const w=norm(q).split(' ').filter(Boolean).map(w=>[...w].map(c=>(e[c]||c)+MK).join(''));return w.length?new RegExp(w.join('[^\\u0621-\\u064a]+'),'g'):null};
const hl=(t,q)=>{const r=q&&rx(q);if(!r)return esc(t);let o='',i=0;for(const m of t.matchAll(r)){o+=esc(t.slice(i,m.index))+'<mark>'+esc(m[0])+'</mark>';i=m.index+m[0].length}return o+esc(t.slice(i))};
const snip=(t,q,n=230)=>{const r=q&&rx(q),m=r&&r.exec(t),a=m?Math.max(0,m.index-n/3):0;return(a?'… ':'')+t.slice(a,a+n).trim()+(a+n<t.length?' …':'')};
const pl=(n,a,b,c)=>n==1?a:n==2?b:n%100>=3&&n%100<=10?n+' '+c:n+' '+(a=='يوم'?'يومًا':a); // Arabic counted noun
const say=t=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>$('toast').hidden=true,2600)};
const copy=t=>navigator.clipboard?.writeText(t).then(()=>say('تم النسخ'),()=>say('النسخ غير متاح هنا'))??say('النسخ غير متاح هنا');
const store={};let onload=null;
const J=n=>store[n]??=(async()=>{const r=await fetch('data/'+n+'.json');if(!r.ok)throw Error(n);if(!r.body)return r.json();const rd=r.body.getReader(),p=[];let z=0;for(;;){const{done,value}=await rd.read();if(done)break;p.push(value);z+=value.length;onload?.(n,z)}return JSON.parse(await new Blob(p).text())})().catch(e=>{delete store[n];throw e});
// ---- saved state: this browser first, then the viewer's private copy in the artifact database
const KEY='bayn2';let S={log:{},notes:[],marks:[],fav:[],names:[],tas:{},ep:0,read:null,set:{city:'مكة المكرمة',fs:22,mode:'auto'},at:0},ref=null,tm;
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{});const old=JSON.parse(localStorage.getItem('bayn1'));if(old?.log&&!S.at)S.log=old.log}catch{}
const plain=()=>JSON.parse(JSON.stringify(S));
const push=()=>{clearTimeout(tm);tm=setTimeout(()=>ref?.set(plain()).catch(()=>{}),900)};
const save=()=>{S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}push()};
(async()=>{try{const c=self.claude;if(!c?.use)return;const[db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 const r=db.doc('data/users/'+id+'/main'),s=await r.get();if(s.exists){const o=JSON.parse(JSON.stringify(s.data())),mine=S;const nw=(o.at||0)>(mine.at||0)?o:mine,ol=nw===o?mine:o;
  const log={...ol.log};for(const k in nw.log)log[k]=[...new Set([...(log[k]||[]),...nw.log[k]])];S={...S,...nw,log,ep:Math.max(o.ep||0,mine.ep||0)};try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}look();if(location.hash.length<2||location.hash=='#home')route()}
 else if(s.metadata?.fromCache)return;ref=r;if(S.at)push()}catch{}})();
// ---- cities and prayer times
const CT={'مكة المكرمة':[21.4225,39.8262],'المدينة المنورة':[24.4672,39.6111],'الرياض':[24.7136,46.6753],'جدة':[21.4858,39.1925],'الطائف':[21.2703,40.4158],'الدمام':[26.4207,50.0888],'أبها':[18.2164,42.5053],'تبوك':[28.3838,36.555],'بريدة':[26.326,43.975],'حائل':[27.5114,41.7208],'جازان':[16.8892,42.5511],'نجران':[17.4933,44.1277],
'ينبع':[24.0895,38.0618],'الخبر':[26.2172,50.1971],'الأحساء':[25.3833,49.5867],'الجبيل':[27.0046,49.646],'القطيف':[26.5652,49.9964],'حفر الباطن':[28.4328,45.9708],'الخفجي':[28.4391,48.4913],'خميس مشيط':[18.3,42.7333],'بيشة':[19.9913,42.6051],'محايل عسير':[18.5344,42.0456],'الباحة':[20.0129,41.4677],'القنفذة':[19.1264,41.0789],'الليث':[20.15,40.2667],'رابغ':[22.7986,39.0349],'العلا':[26.6085,37.9232],'عرعر':[30.9753,41.0381],'رفحاء':[29.6202,43.4947],'سكاكا':[29.9697,40.2064],'القريات':[31.3318,37.3428],'الخرج':[24.1554,47.3346],'المجمعة':[25.9034,45.3457],'الدوادمي':[24.5077,44.3924],'شقراء':[25.2484,45.2528],'وادي الدواسر':[20.491,44.8043],'عنيزة':[26.084,43.9937],'الرس':[25.8694,43.4973],'صبيا':[17.1495,42.6254],'شرورة':[17.485,47.1167],
'القاهرة':[30.0444,31.2357,'Africa/Cairo',19.5,17.5],'عمّان':[31.9539,35.9106,'Asia/Amman',18,18,[0,0,0,0,5,0]],'دبي':[25.2048,55.2708,'Asia/Dubai',18.2,18.2,[0,-3,1,1,4,0]],'الكويت':[29.3759,47.9774,'Asia/Kuwait',18,17.5],'الدوحة':[25.2854,51.531,'Asia/Qatar',18,0],'المنامة':[26.2285,50.586,'Asia/Bahrain',18.5,0],'مسقط':[23.588,58.3829,'Asia/Muscat',18,18,[0,0,0,0,6,0]],'بغداد':[33.3152,44.3661,'Asia/Baghdad',18,17],'دمشق':[33.5138,36.2765,'Asia/Damascus',18,17],'بيروت':[33.8938,35.5018,'Asia/Beirut',18,17],'إسطنبول':[41.0082,28.9784,'Europe/Istanbul',18,17,[0,-6,4,4,7,0]],
'القدس':[31.7683,35.2137,'Asia/Jerusalem',18,18],'أبوظبي':[24.4539,54.3773,'Asia/Dubai',18.2,18.2,[0,-3,1,1,4,0]],'صنعاء':[15.3694,44.191,'Asia/Aden',18,17],'الخرطوم':[15.5007,32.5599,'Africa/Khartoum',18,18],'طرابلس':[32.8872,13.1913,'Africa/Tripoli',18,18],'تونس':[36.8065,10.1815,'Africa/Tunis',18,18,[0,0,6,2,4,4]],'الجزائر':[36.7538,3.0588,'Africa/Algiers',18,17],'الرباط':[34.0209,-6.8416,'Africa/Casablanca',19,17],'الدار البيضاء':[33.5731,-7.5898,'Africa/Casablanca',19,17],'فاس':[34.0181,-5.0078,'Africa/Casablanca',19,17],'مراكش':[31.6295,-7.9811,'Africa/Casablanca',19,17],'نواكشوط':[18.0735,-15.9582,'Africa/Nouakchott',18,17],'مقديشو':[2.0469,45.3182,'Africa/Mogadishu',18,17],'جيبوتي':[11.5721,43.1456,'Africa/Djibouti',18,17],'موروني':[-11.7172,43.2473,'Indian/Comoro',18,17],
'غزة':[31.5017,34.4668,'Asia/Gaza',18,18],'الخليل':[31.5326,35.0998,'Asia/Hebron',18,18],'نابلس':[32.2211,35.2544,'Asia/Hebron',18,18],'الإسكندرية':[31.2001,29.9187,'Africa/Cairo',19.5,17.5],'المنصورة':[31.0409,31.3785,'Africa/Cairo',19.5,17.5],'أسيوط':[27.1809,31.1837,'Africa/Cairo',19.5,17.5],
'أسوان':[24.0889,32.8998,'Africa/Cairo',19.5,17.5],'إربد':[32.5556,35.85,'Asia/Amman',18,18,[0,0,0,0,5,0]],'العقبة':[29.5267,35.0078,'Asia/Amman',18,18,[0,0,0,0,5,0]],'حلب':[36.2021,37.1343,'Asia/Damascus',18,17],'حمص':[34.7324,36.7137,'Asia/Damascus',18,17],'اللاذقية':[35.5317,35.7901,'Asia/Damascus',18,17],
'طرابلس الشام':[34.4367,35.8497,'Asia/Beirut',18,17],'صيدا':[33.5571,35.3729,'Asia/Beirut',18,17],'البصرة':[30.5085,47.7804,'Asia/Baghdad',18,17],'الموصل':[36.3566,43.164,'Asia/Baghdad',18,17],'أربيل':[36.1911,44.0092,'Asia/Baghdad',18,17],'عدن':[12.7855,45.0187,'Asia/Aden',18,17],
'تعز':[13.5795,44.0209,'Asia/Aden',18,17],'صلالة':[17.0151,54.0924,'Asia/Muscat',18,18,[0,0,0,0,6,0]],'صحار':[24.3474,56.7094,'Asia/Muscat',18,18,[0,0,0,0,6,0]],'الشارقة':[25.3463,55.4209,'Asia/Dubai',18.2,18.2,[0,-3,1,1,4,0]],'العين':[24.1302,55.8023,'Asia/Dubai',18.2,18.2,[0,-3,1,1,4,0]],'بورتسودان':[19.6158,37.2164,'Africa/Khartoum',18,18],
'بنغازي':[32.1167,20.0667,'Africa/Tripoli',18,18],'صفاقس':[34.7406,10.7603,'Africa/Tunis',18,18,[0,0,6,2,4,4]],'وهران':[35.6971,-0.6308,'Africa/Algiers',18,17],'قسنطينة':[36.365,6.6147,'Africa/Algiers',18,17],'أنقرة':[39.9334,32.8597,'Europe/Istanbul',18,17,[0,-6,4,4,7,0]]};
// a sixth value: minutes the country's own calendar adds to each time
// the Arab cities of the picker with their countries; every city without a time zone is Saudi
const CTC=[['القدس','فلسطين'],['غزة','فلسطين'],['الخليل','فلسطين'],['نابلس','فلسطين'],['عمّان','الأردن'],['إربد','الأردن'],['العقبة','الأردن'],['بيروت','لبنان'],['طرابلس الشام','لبنان'],['صيدا','لبنان'],['دمشق','سوريا'],['حلب','سوريا'],['حمص','سوريا'],['اللاذقية','سوريا'],['بغداد','العراق'],['البصرة','العراق'],['الموصل','العراق'],['أربيل','العراق'],['الكويت','الكويت'],['المنامة','البحرين'],['الدوحة','قطر'],['أبوظبي','الإمارات'],['دبي','الإمارات'],['الشارقة','الإمارات'],['العين','الإمارات'],['مسقط','عُمان'],['صلالة','عُمان'],['صحار','عُمان'],['صنعاء','اليمن'],['عدن','اليمن'],['تعز','اليمن'],['القاهرة','مصر'],['الإسكندرية','مصر'],['المنصورة','مصر'],['أسيوط','مصر'],['أسوان','مصر'],['الخرطوم','السودان'],['بورتسودان','السودان'],['طرابلس','ليبيا'],['بنغازي','ليبيا'],['تونس','تونس'],['صفاقس','تونس'],['الجزائر','الجزائر'],['وهران','الجزائر'],['قسنطينة','الجزائر'],['الرباط','المغرب'],['الدار البيضاء','المغرب'],['فاس','المغرب'],['مراكش','المغرب'],['نواكشوط','موريتانيا'],['مقديشو','الصومال'],['جيبوتي','جيبوتي'],['موروني','جزر القمر'],['إسطنبول','تركيا'],['أنقرة','تركيا']];
const city=()=>CT[S.set.city]||CT['مكة المكرمة'],zone=()=>city()[2]||'Asia/Riyadh';
const zp=(d=new Date())=>{const p={};for(const x of new Intl.DateTimeFormat('en-CA',{timeZone:zone(),year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(d))p[x.type]=x.value;return p};
const day=()=>{const p=zp();return`${p.year}-${p.month}-${p.day}`},real=()=>{const p=zp();return+p.hour*60+ +p.minute+p.second/60};
const hij=(o,d=new Date())=>new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn',{timeZone:zone(),...o}).format(d);
const sun=D=>{const r=Math.PI/180,g=(357.529+.98560028*D)*r,q=280.459+.98564736*D,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=(23.439-.00000036*D)*r;let eq=((q/15-Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/r/15)%24+24)%24;return{dec:Math.asin(Math.sin(e)*Math.sin(L)),eq:eq>12?eq-24:eq}};
function times(at=new Date(),ram=0){const r=Math.PI/180,c=city(),la=c[0]*r,p=zp(at),utc=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second),off=Math.round((utc-at)/6e4),noonU=Date.UTC(p.year,p.month-1,p.day,12)-off*6e4;
 const{dec,eq}=sun(noonU/864e5-10957.5),noon=720+off-c[1]*4-eq*60,H=a=>Math.acos(Math.min(1,Math.max(-1,(Math.sin(a*r)-Math.sin(la)*Math.sin(dec))/(Math.cos(la)*Math.cos(dec)))))/r*4,as=Math.atan(1/(1+Math.tan(Math.abs(la-dec))))/r,mg=noon+H(-.833);
 return[noon-H(-(c[3]||18.5)),noon-H(-.833),noon+1,noon+H(as),mg,c[4]?noon+H(-c[4]):mg+((ram||hij({month:'numeric'},at).match(/\d+/)?.[0]=='9')&&!c[2]?120:90)].map((m,i)=>Math.round(m)+(c[5]?c[5][i]:0))}
const clk=m=>{m=(m+1440)%1440;const h=Math.floor(m/60);return(h%12||12)+':'+String(Math.floor(m%60)).padStart(2,'0')+(h<12?' ص':' م')};
const PN=['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'];
// ---- look: paper by day, garden night after sunset
function look(){const t=real(),T=times(),m=S.set.mode;document.documentElement.dataset.mode=m!='auto'?m:t>=T[1]&&t<T[4]?'day':'night';document.documentElement.style.setProperty('--fs',S.set.fs+'px')}
// ---- router: #view-part-part
const V={},go=h=>location.hash=h;let tick=0,cleanup=null;
const TABS=[['home','اليوم','M4 17a8 8 0 0 1 16 0M2 17h20M12 3v3M4.500 7.500l2 2M19.500 7.500l-2 2'],['quran','القرآن','M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1c3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v13'],['library','المكتبة','M4 4h4v16H4zM10 4h4v16h-4zM16.500 5l3.500-1l3 15l-3.500 1z'],['search','بحث','M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 1 0 0-13M15.500 15.500L21 21'],['garden','حديقتي','M12 21V10M12 13c-5 0-7-3-7-7c5 0 7 3 7 7zM12 10c0-4 2-6 6-6c0 4-2 6-6 6M7 21h10']];
$('nav').innerHTML=TABS.map(t=>`<a href="#${t[0]}" id="tab-${t[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${t[2]}"/></svg>${t[1]}</a>`).join('');
const pos={};let cur='';
async function route(){const h=decodeURIComponent(location.hash.slice(1))||'home',[k,...a]=h.split('-'),v=V[k]||V.home,id=++tick,el=$('view');
 if(cur)pos[cur]=el.scrollTop;cleanup?.();cleanup=null;closeSheet();
 const top=TABS.some(t=>t[0]==h);$('bar').hidden=h=='home';$('back').hidden=top;$('ttl').textContent=v.t||'';
 const tab=k=='s'||k=='m'||k=='wird'?'quran':TABS.some(t=>t[0]==k)?k:'library';for(const t of TABS)$('tab-'+t[0]).toggleAttribute('aria-current',t[0]==tab);
 el.innerHTML='<div class="load"><span id="ldt"></span></div>';const lt=setTimeout(()=>{if(id==tick&&$('ldt'))$('ldt').textContent='جارٍ التحميل…'},250);
 onload=(n,z)=>{if(id==tick&&$('ldt'))$('ldt').textContent=`جارٍ التحميل… ${(z/1e6).toFixed(1)} م.ب`};
 try{const r=await v(...a);clearTimeout(lt);if(id!=tick)return;$('ttl').textContent=r.t??v.t??'';el.innerHTML=r.h;r.m?.(el);cur=h;if(r.to){document.getElementById(r.to)?.scrollIntoView({block:'center'})}else el.scrollTop=pos[h]||0}
 catch(e){console.error(e);clearTimeout(lt);if(id==tick){el.innerHTML='<div class="w"><p>تعذّر تحميل هذه الصفحة. تأكد من الاتصال ثم أعد المحاولة.</p><button class="main" id="again">إعادة المحاولة</button></div>';$('again').onclick=route}}}
$('back').onclick=()=>history.length>1?history.back():go('library');
function sheet(h,m){closeSheet();const d=document.createElement('div');d.id='sheet';d.innerHTML=`<div role="dialog" aria-modal="true" tabindex="-1">${h}</div>`;d.onclick=e=>{if(e.target==d||e.target.closest('[data-close]'))closeSheet()};document.body.append(d);d.firstChild.focus();m?.(d.firstChild)}
function closeSheet(){$('sheet')?.remove();const f=self.shut;self.shut=null;f?.()}
addEventListener('keydown',e=>{if(e.key=='Escape')closeSheet()});
$('bset').onclick=()=>settings();
function settings(){const s=S.set;sheet(`<h2>المظهر والقراءة</h2><label for="fsz">حجم النص</label><input type="range" id="fsz" min="17" max="34" value="${s.fs}" style="accent-color:var(--gold);height:44px"><p class="quran">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
 <div class="chips">${[['auto','يتبع الشمس'],['day','نهاري'],['night','ليلي']].map(x=>`<button data-m="${x[0]}" aria-pressed="${s.mode==x[0]}">${x[1]}</button>`).join('')}</div>
 <a class="out" href="#city" data-close style="display:flex;justify-content:space-between;align-items:center;text-decoration:none"><span>المدينة</span><b>${esc(s.city)}</b></a>${self.AppAlerts?'<a class="out" href="#alerts" data-close style="text-decoration:none">تنبيهات الصلاة</a>':''}<button class="main" data-close>تم</button><a href="#privacy" data-close style="display:block;text-align:center;font-size:14px;line-height:44px;min-height:44px;opacity:.8;text-decoration:underline">سياسة الخصوصية</a>`,d=>{
 $('fsz').oninput=e=>{s.fs=+e.target.value;look();save()};
 d.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{s.mode=b.dataset.m;look();save();d.querySelectorAll('[data-m]').forEach(x=>x.ariaPressed=x==b)})})}
const refresh=()=>{const s=$('sheet');s?.remove();route()};
// ---- shared pieces
const row=(h,b,s,n)=>`<a href="#${h}">${n!=null?`<span class="num">${esc(n)}</span>`:''}<span><b>${esc(b)}</b>${s?`<small>${esc(s)}</small>`:''}</span></a>`;
const grades=g=>g?.length?`<div class="gr">${g.map(x=>`<span class="${/ضعيف|موضوع|منكر|شاذ|باطل/.test(x[1])?'bad':''}">${esc(x[1])}: ${esc(x[0])}</span>`).join('')}</div>`:'';
const hcard=(h,q)=>`<article class="card"><p class="text">${hl(h[1],q)}</p>${grades(h[2])}<p class="src">${esc(h[0])}</p><div class="act"><button data-copy>نسخ</button></div></article>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(b){const c=b.closest('.card');copy([...c.querySelectorAll('.text,.quran,.src')].map(x=>x.textContent).join('\n'))}});
async function taf(id,s,a){const m=(await J('manifest')).taf[id],k=m[1][s-1];if(k<0)return null;const r=(await J(`t-${id}-${k}`)).find(x=>x[0]==s&&x[1]<=a&&x[2]>=a);return r||null}
const Q=()=>J('quran');

// Inheritance shares (fara'id). Pure function: heirs in, exact fractions out.
const MR=(()=>{const g=(a,b)=>b?g(b,a%b):a,F=(n,d=1)=>{const k=g(Math.abs(n),d)||1;return[n/k,d/k]},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function solve(h){const v=k=>h[k]||0,male=v('son')||v('ss'),fem=v('dau')||(!v('son')&&v('sd')),ch=male||fem,notes=[],R={},why={},sib=v('fb')+v('fs')+v('pb')+v('ps')+v('ub')+v('us');
 if(v('gf')&&!v('fa')&&!male&&(v('fb')||v('fs')||v('pb')||v('ps')))return{stop:'اجتماع الجد مع الإخوة الأشقاء أو لأب مسألة اختلف فيها الصحابة والمذاهب. لا تحسبها الحاسبة، فارجع إلى المحكمة أو عالم بالفرائض.'};
 if(v('gmf')&&v('fa')&&!v('mo'))return{stop:'ميراث أم الأب مع وجود الأب مسألة خلافية بين المذاهب. لا تحسبها الحاسبة، فارجع إلى المحكمة أو عالم بالفرائض.'};
 const put=(k,f,w)=>{R[k]=F(...f);why[k]=w};
 if(v('hu'))put('hu',ch?[1,4]:[1,2],ch?'الربع لوجود فرع وارث':'النصف لعدم الفرع الوارث');
 if(v('wi'))put('wi',ch?[1,8]:[1,4],ch?'الثمن لوجود فرع وارث':'الربع لعدم الفرع الوارث');
 const up=v('fa')?'fa':v('gf')?'gf':0;if(up&&ch)put(up,[1,6],'السدس لوجود فرع وارث');
 if(v('mo')){if(ch||sib>=2)put('mo',[1,6],ch?'السدس لوجود فرع وارث':'السدس لوجود جمع من الإخوة');else if(v('fa')&&(v('hu')||v('wi')))put('mo',mul([1,3],sub([1,1],R.hu||R.wi)),'ثلث الباقي بعد نصيب الزوجية (العمرية)');else put('mo',[1,3],'الثلث لعدم الفرع الوارث والجمع من الإخوة')}
 else{const n=(v('gmm')?1:0)+(v('gmf')?1:0);if(v('gmm'))put('gmm',[1,6*n],n>1?'تشترك الجدتان في السدس':'السدس');if(v('gmf'))put('gmf',[1,6*n],n>1?'تشترك الجدتان في السدس':'السدس')}
 let res=[];// residuaries: [key, weight per head]
 if(v('son')){res=[['son',2]];if(v('dau'))res.push(['dau',1])}else{
  if(v('dau'))put('dau',v('dau')>1?[2,3]:[1,2],v('dau')>1?'الثلثان للبنتين فأكثر':'النصف للبنت الواحدة');
  if(v('ss')){res=[['ss',2]];if(v('sd'))res.push(['sd',1])}else if(v('sd')&&v('dau')<2)put('sd',v('dau')?[1,6]:v('sd')>1?[2,3]:[1,2],v('dau')?'السدس تكملة الثلثين':v('sd')>1?'الثلثان':'النصف')}
 if(!res.length&&up)res=[[up,1]];
 const ut=v('ub')+v('us');if(ut&&!ch&&!up){const t=ut>1?[1,3]:[1,6];for(const k of['ub','us'])if(v(k))put(k,mul(t,[v(k),ut]),ut>1?'يشترك الإخوة لأم في الثلث بالتساوي':'السدس للواحد من ولد الأم')}
 const open=!male&&!up;let fsA=0;
 if(open){if(v('fb')){res=[['fb',2]];if(v('fs'))res.push(['fs',1])}else if(v('fs')){if(fem){res=[['fs',1]];fsA=1}else put('fs',v('fs')>1?[2,3]:[1,2],v('fs')>1?'الثلثان للشقيقتين فأكثر':'النصف للشقيقة الواحدة')}
  if(!v('fb')&&!fsA){if(v('pb')){res=[['pb',2]];if(v('ps'))res.push(['ps',1])}else if(v('ps')){if(fem)res=[['ps',1]];else if(v('fs')<2)put('ps',v('fs')?[1,6]:v('ps')>1?[2,3]:[1,2],v('fs')?'السدس تكملة الثلثين':v('ps')>1?'الثلثان':'النصف')}}
  if(!res.length)for(const k of['nf','np','uf','upa','cf','cp'])if(v(k)){res=[[k,1]];break}}
 let sum=Object.values(R).reduce(add,[0,1]);let left=[0,1];
 if(cmp(sum,[1,1])>0){for(const k in R)R[k]=div(R[k],sum);notes.push('زادت الفروض على التركة، فنقص نصيب كل وارث بنسبة واحدة (العول).');
  }else if(cmp(sum,[1,1])<0){const rest=sub([1,1],sum);if(res.length){const W=res.reduce((a,x)=>a+x[1]*v(x[0]),0);for(const[k,w]of res){const s=mul(rest,[w*v(k),W]);R[k]=R[k]?add(R[k],s):s;why[k]=(why[k]?why[k]+'، ثم ':'')+(res.length>1?'الباقي تعصيبًا، للذكر مثل حظ الأنثيين':'الباقي تعصيبًا')}}
   else{const K=Object.keys(R).filter(k=>k!='hu'&&k!='wi');if(K.length){const b=K.map(k=>R[k]).reduce(add),t=add(b,rest);for(const k of K)R[k]=div(mul(R[k],t),b);notes.push('لا يوجد عاصب، فرُدّ الباقي على أصحاب الفروض غير الزوجين بنسبة فروضهم (الرد).')}else left=rest}}
 else if(res.length&&['fb','pb'].includes(res[0][0])){if(ut>1&&v('hu')&&v('fb'))notes.push('هذه هي المسألة المشتركة، وفيها خلاف مشهور: هل يشارك الأشقاء الإخوة لأم في الثلث؟ النتيجة هنا على قول من لا يشركهم، وهو مذهب الحنابلة.')}
 if(left[0])notes.push('بقي جزء من التركة بلا وارث في القائمة. يحدد مصرفه القضاء، وقد يكون لذوي الأرحام.');
 const blocked=Object.keys(h).filter(k=>v(k)&&(!R[k]||!R[k][0]));return{R,why,notes,left,blocked}}
return{solve,F,add,mul}})();
if(typeof module!='undefined')module.exports=MR;

// Only on the public website: works without internet after the first visit, and keeps the bar colour in step with the page
(()=>{const t=document.querySelector('meta[name=theme-color]'),f=()=>t.content=document.documentElement.dataset.mode=='night'?'#0f2b24':'#fbf4e1';f();new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:['data-mode']});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.storage?.persist?.().catch(()=>{})})();

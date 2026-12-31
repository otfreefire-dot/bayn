look();addEventListener('hashchange',route);setInterval(look,60000);route();setTimeout(()=>{alertPlan();alHello()},1500);

// Android app: the phone's back button asks here first, and the status bar follows the page colour
self.appBack=()=>{const x=$('over')||$('sheet');if(x){x.querySelector('[data-x],[data-close]')?.click();if(x.isConnected)x.remove();return'stay'}const h=location.hash.slice(1);if(!h||h=='home')return'exit';history.length>1?history.back():go('home');return'stay'};
if(self.AppBar){const f=()=>{const n=document.documentElement.dataset.mode=='night';AppBar.set(n)};f();new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:['data-mode']})}

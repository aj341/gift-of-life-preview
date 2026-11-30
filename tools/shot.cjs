const {chromium}=require('playwright');
(async()=>{const [,,url,out,w,h,full]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w||1280,height:+h||800}});await p.goto(url,{waitUntil:'networkidle'});
if(full==='1'){await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,250));}window.scrollTo(0,0);});await p.waitForLoadState('networkidle');}
await p.waitForTimeout(500);await p.screenshot({path:out,fullPage:full==='1'});await b.close();})();

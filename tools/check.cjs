const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
let p=await b.newPage({viewport:{width:390,height:844}});await p.goto(process.argv[2],{waitUntil:'networkidle'});await p.screenshot({path:'work/m-top.png'});
await p.evaluate(()=>document.querySelector('#stories').scrollIntoView());await p.waitForTimeout(800);await p.screenshot({path:'work/m-stories.png'});
const sw=await p.evaluate(()=>document.documentElement.scrollWidth);console.log('mobile scrollWidth',sw);
p=await b.newPage({viewport:{width:1280,height:900}});await p.goto(process.argv[2],{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelector('#gallery').scrollIntoView());await p.waitForTimeout(800);await p.screenshot({path:'work/d-gallery.png'});
await b.close();})();

import potrace from 'potrace';
import fs from 'fs';
const t=(f)=>new Promise((res,rej)=>potrace.trace(f,{turdSize:40,optTolerance:0.4,alphaMax:1.0,threshold:128,blackOnWhite:true},(e,svg)=>e?rej(e):res(svg)));
const out={};
for (const n of ['red','amber']){const s=await t(`work/${n}.png`); out[n]=s.match(/ d="([^"]+)"/)[1];}
fs.writeFileSync('work/paths.json',JSON.stringify(out));
console.log(Object.fromEntries(Object.entries(out).map(([k,v])=>[k,v.length])));

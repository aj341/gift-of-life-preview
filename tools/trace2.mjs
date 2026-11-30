import potrace from 'potrace';import fs from 'fs';
potrace.trace('work/mono.png',{turdSize:60,optTolerance:0.4,alphaMax:1.0,blackOnWhite:true},(e,s)=>{const p=JSON.parse(fs.readFileSync('work/paths.json'));p.mono=s.match(/ d="([^"]+)"/)[1];fs.writeFileSync('work/paths.json',JSON.stringify(p));console.log('ok')});

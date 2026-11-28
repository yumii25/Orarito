const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:860}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3300/awareness.html',{waitUntil:'load'});await p.waitForTimeout(800);
await p.screenshot({path:'qz-1.jpg',quality:55});
await p.click('[data-quiz-start]');await p.waitForTimeout(600);
const q=await p.$('[data-q="4"]'); // jump: answer q0..q3 quickly
for(let i=0;i<9;i++){const art=await p.$(`[data-q="${i}"]`);const opt=await art.$('[data-opt]');await opt.click();await p.waitForTimeout(250);
 if(i===6){await p.waitForTimeout(500);await art.screenshot({path:'qz-2.jpg',quality:55});}
 await (await art.$('[data-next]')).click();await p.waitForTimeout(400);}
await p.waitForTimeout(800);const r=await p.$('[data-quiz-result]');await r.screenshot({path:'qz-3.jpg',quality:55});
console.log('errors',errs.length,errs.slice(0,2));await b.close();})();

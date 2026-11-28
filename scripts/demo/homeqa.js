const {chromium}=require('playwright');
const ids=['jolt-h','contrast-h','protocol-h','whisper-h','boutique-h','everyage-h'];
(async()=>{const b=await chromium.launch();
for(const [w,h,tag] of [[1440,900,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h}});
 await p.goto('http://localhost:3300/index.html',{waitUntil:'load'});
 await p.evaluate(()=>{document.querySelectorAll('.fx').forEach(e=>e.classList.add('fx-in'));document.querySelectorAll('img').forEach(i=>i.loading='eager');document.querySelectorAll('video').forEach(v=>v.remove())});
 const H=await p.evaluate(()=>document.body.scrollHeight);
 for(let y=0;y<H;y+=700){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(80)}
 await p.waitForTimeout(800);
 for(const id of ids){const s=await p.$(`section[aria-labelledby="${id}"]`);if(!s)continue;await s.scrollIntoViewIfNeeded();await p.waitForTimeout(200);await s.screenshot({path:`hq-${tag}-${id}.jpg`,quality:55}).catch(()=>{});}
 await p.close();}
await b.close();})();

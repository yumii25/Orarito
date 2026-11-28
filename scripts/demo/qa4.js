const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,t] of [[1440,900,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});
for(const f of ['boutique','b-toothpaste-fluoride','b-mouthwash','rituals']){
 await p.goto('http://localhost:3300/'+f+'.html',{waitUntil:'load'});
 await p.evaluate(()=>{document.querySelectorAll('.fx').forEach(e=>e.classList.add('fx-in'));document.querySelectorAll('img').forEach(i=>i.loading='eager')});
 const H=await p.evaluate(()=>document.body.scrollHeight);for(let y=0;y<H;y+=800){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(60)}
 await p.waitForTimeout(600);await p.screenshot({path:`qa3/${t}-${f}.jpg`,fullPage:true,quality:50});}
await p.goto('http://localhost:3300/index.html',{waitUntil:'load'});await p.waitForTimeout(1500);
const c=await p.$('.sig-track');if(c){await c.scrollIntoViewIfNeeded();await p.waitForTimeout(500);await p.screenshot({path:`qa3/${t}-home-carousel.jpg`,quality:50});}
await p.close();}
await b.close();})();

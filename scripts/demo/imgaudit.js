const {chromium}=require('playwright');
const fs=require('fs');
const pages=(process.argv[3]?process.argv[3].split(','):null)||['index','oral-lab','rituals','lab-glp1','lab-sensitivity','r-toothpaste','r-toothbrush-gum-line-method','r-the-space-between','r-mouthwash-and-hyaluronic-acid','r-miswak','r-natural-oils'];
const out=process.argv[2]||'imga';
fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch();
for(const vw of [[1440,900],[390,844]]){
 const p=await b.newPage({viewport:{width:vw[0],height:vw[1]}});
 for(const f of pages){
  await p.goto('http://localhost:3300/'+f+'.html',{waitUntil:'networkidle'});
  await p.evaluate(()=>{document.querySelectorAll('.fx').forEach(e=>e.classList.add('fx-in'));document.querySelectorAll('img').forEach(i=>i.loading='eager')});
  const H=await p.evaluate(()=>document.body.scrollHeight);
  for(let y=0;y<H;y+=600){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(100)}
  await p.waitForTimeout(800);
  const els=await p.$$('img, video');let k=0;const seen=new Set();
  for(const e of els){
   let vis=false;try{vis=await e.evaluate(n=>{const r=n.getBoundingClientRect();const s=getComputedStyle(n);return r.width>=120&&r.height>=80&&s.visibility!=='hidden'&&s.display!=='none'});}catch(err){continue}
   if(!vis)continue;
   let src='';try{src=await e.evaluate(n=>(n.currentSrc||n.src||n.poster||'').split('/').pop().split('?')[0]);}catch(err){continue}
   if(seen.has(src))continue;seen.add(src);
   await e.scrollIntoViewIfNeeded().catch(()=>{});await p.waitForTimeout(150);
   await e.screenshot({path:`${out}/${vw[0]}-${f}-${String(k).padStart(2,'0')}-${src.replace(/[^a-z0-9.-]/gi,'_')}.jpg`,quality:60,timeout:5000}).catch(()=>{});k++;}
 }
 await p.close();}
await b.close();})();

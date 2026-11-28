const { chromium } = require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto(process.argv[2]||'http://localhost:3300/en/',{waitUntil:'networkidle'});
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}window.scrollTo(0,0)});
await p.waitForTimeout(2500);
const html=await p.evaluate(()=>{document.querySelectorAll('.sig-track').forEach(t=>t.scrollLeft=0);document.querySelectorAll('[data-init]').forEach(x=>x.removeAttribute('data-init'));document.querySelectorAll('[data-acc]').forEach(x=>x.setAttribute('aria-expanded','false'));document.querySelectorAll('[data-exp-track]').forEach(x=>x.style.transform='');
 document.querySelectorAll('[role=dialog],.cookie').forEach(x=>x.remove());
 return '<!DOCTYPE html>'+document.documentElement.outerHTML});
fs.writeFileSync(process.argv[3]||'snap.html',html);await b.close();})();

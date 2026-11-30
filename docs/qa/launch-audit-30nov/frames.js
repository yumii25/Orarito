const { chromium } = require("playwright");const fs=require("fs");
const [u,p]=fs.readFileSync("/tmp/claude-0/.cred","utf8").split(":");
(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});
const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,httpCredentials:{username:u,password:p}});
await c.addCookies([{name:"orarito-cookies",value:"ok",domain:"www.orarito.app",path:"/"}]);
const pg=await c.newPage();const cdp=await c.newCDPSession(pg);await cdp.send("Network.enable");
await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:150,downloadThroughput:1.6e6/8,uploadThroughput:750e3/8});await cdp.send("Emulation.setCPUThrottlingRate",{rate:4});
async function seq(path,sel,name){await pg.goto("https://www.orarito.app"+path,{waitUntil:"load"});await pg.waitForTimeout(1500);
 await pg.evaluate(s=>{const e=document.querySelectorAll(s);const t=e[Math.min(3,e.length-1)];scrollTo(0,t.getBoundingClientRect().top+scrollY-120)},sel);
 const t0=Date.now();for(const ms of [100,600,1200,2000,3000]){const w=ms-(Date.now()-t0);if(w>0)await pg.waitForTimeout(w);await pg.screenshot({path:`shots/${name}-${ms}.png`});}}
await seq("/en/guide/","main img","guide");
await seq("/en/boutique/","main li","boutique");
await seq("/en/rituals/","main li","rituals");
await b.close();})();

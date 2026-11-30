const fs=require("fs");const d="/tmp/claude-0/qa/lh/";
for(const f of fs.readdirSync(d).filter(f=>f.endsWith(".json"))){const j=JSON.parse(fs.readFileSync(d+f));const a=j.audits;
const g=k=>a[k]&&a[k].numericValue;
console.log(f.replace(".json","").padEnd(32),"score",Math.round(j.categories.performance.score*100),"| LCP",(g("largest-contentful-paint")/1000).toFixed(1)+"s","| TBT",Math.round(g("total-blocking-time"))+"ms","| CLS",g("cumulative-layout-shift").toFixed(3),"| weight",(g("total-byte-weight")/1e6).toFixed(2)+"MB","| FCP",(g("first-contentful-paint")/1000).toFixed(1)+"s", j.runtimeError?("ERR "+j.runtimeError.code):"", "| LCP el:", ((a["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet)||"").slice(0,90));}

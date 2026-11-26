async (page) => {
  const base='C:/Users/544700/Downloads/orarito website/research-2026-11-26/evidence/';
  const w=t=>page.waitForTimeout(t); const out={}; const store=[];
  await page.setViewportSize({width:390,height:844});
  const list={
   'allure-dyson-dentists':'https://www.allure.com/story/dyson-camerajet-electric-toothbrush-dentists-weigh-in',
   'allure-dyson-glitch':'https://www.allure.com/story/dyson-toothbrush-issues-glitch',
   'allure-davids-review':'https://www.allure.com/review/davids-hydroxi-whitening-enamel-health-peppermint-toothpaste-review',
   'allure-water-flossers':'https://www.allure.com/story/best-water-flossers',
   'allure-whitening-kits':'https://www.allure.com/story/best-at-home-teeth-whitening-kit',
   'vogue-tongue-30days':'https://www.vogue.com/search?q=tongue%20scraping'
  };
  for(const [n,u] of Object.entries(list)){
    try{await page.goto(u,{waitUntil:'domcontentloaded',timeout:30000}); await w(2500);
      if(n==='vogue-tongue-30days'){const h=await page.locator('a[href*="/article/"]').filter({hasText:/Tongue Scraping/i}).first().getAttribute('href'); await page.goto(new URL(h,'https://www.vogue.com').href,{waitUntil:'domcontentloaded'}); await w(2500);}
      for(let y=0;y<60;y++){await page.mouse.wheel(0,700);await w(80)} await page.evaluate(()=>scrollTo(0,0)); await w(400);
      await page.screenshot({path:base+'shots/'+n+'-390.jpg',fullPage:true,type:'jpeg',quality:40}).catch(e=>out[n+'shot']=e.message.slice(0,80));
      const d=await page.evaluate(()=>{const a=document.querySelector('article')||document.body;return {url:location.href,title:document.title,H:document.documentElement.scrollHeight,art:a.innerText,body:document.body.innerText,heads:[...document.querySelectorAll('h1,h2,h3')].map(e=>e.tagName+' '+e.innerText.trim()),links:[...a.querySelectorAll('a[href]')].map(x=>[x.innerText.trim().slice(0,60),x.href])}});
      store.push([n,d]); out[n]={url:d.url,H:d.H,len:d.art.length};
    }catch(e){out[n]=e.message.slice(0,150)}
  }
  for(const [n,d] of store){const [dl]=await Promise.all([page.waitForEvent('download'),page.evaluate(([n,t])=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=n+'.json';document.documentElement.appendChild(a);a.click();},[n,JSON.stringify(d)])]); await dl.saveAs(base+'text/'+n+'-390.json');}
  return out;
}

async (page) => {
  const base='C:/Users/544700/Downloads/orarito website/research-2026-11-26/evidence/';
  const w=t=>page.waitForTimeout(t); const out={};
  await page.setViewportSize({width:390,height:844});
  const L={
   'dyson-product':'https://www.dyson.com/oral-care/electric-toothbrush/camerajet/ceramic-pink-set',
   'dyson-news-dentistryiq':'https://www.dentistryiq.com/newsworthy/news/55409631/dyson-camerajet-update-pulled-from-shelves-after-technical-shortcomings',
   'kw-lulu-io2':'https://gcc.luluhypermarket.com/en-kw/oral-b-io2-rechargeable-electric-toothbrush-ios2-1d9-0/p/2566639/',
   'kw-taw9eel-io3':'https://www.taw9eel.com/en/oral-b-io-series-3-electric-toothbrush-1.html',
   'kw-blink-4300':'https://www.blink.com.kw/products/philips-sonicare-protectiveclean-4300-sonic-electric-toothbrush-hx6800-44',
   'kw-xcite-sonicare':'https://www.xcite.com/search?q=sonicare%20toothbrush',
   'vogue-shopping':'https://www.vogue.com/article/best-sunscreen-for-mature-skin',
   'allure-reviews-method':'https://www.allure.com/story/allure-reviews-process-and-methodology',
   'allure-electric':'https://www.allure.com/story/best-electric-toothbrush',
   'cc-hub-p2':'https://health.clevelandclinic.org/health-conditions/oral-health/2',
   'cc-dental-care':'https://my.clevelandclinic.org/health/diseases/gingivitis',
   'yes-blog-ingredient':'https://www.yesstyle.com/blog/category/beauty/trending/ingredient-focus/',
   'yes-blog-routines':'https://www.yesstyle.com/blog/category/beauty/routines/'
  };
  for(const [n,u] of Object.entries(L)){
    try{const r=await page.goto(u,{waitUntil:'domcontentloaded',timeout:30000}); await w(4500);
      if(n==='allure-reviews-method'&&r.status()===404){await page.goto('https://www.allure.com/story/best-at-home-teeth-whitening-kit',{waitUntil:'domcontentloaded'}); await w(2500); const h=await page.locator('a',{hasText:/reviews process/i}).first().getAttribute('href'); await page.goto(new URL(h,'https://www.allure.com').href,{waitUntil:'domcontentloaded'}); await w(3000);}
      for(let y=0;y<30;y++){await page.mouse.wheel(0,700);await w(60)} await page.evaluate(()=>scrollTo(0,0)); await w(500);
      await page.screenshot({path:base+'shots/'+n+'-390-top.png'});
      await page.screenshot({path:base+'shots/'+n+'-390.jpg',fullPage:true,type:'jpeg',quality:35}).catch(()=>{});
      out[n]=await page.evaluate(()=>{const t=((document.querySelector('article')||document.querySelector('main')||document.body).innerText).replace(/\n+/g,'\n');const b=document.body.innerText;
        return {url:location.href,len:t.length,t:t.slice(0,700),hits:[...b.matchAll(/[^\n]{0,60}(KWD|K\.D|\bKD\b|\.\d{3} *د\.ك|[Oo]ut of [Ss]tock|[Ss]old [Oo]ut|[Aa]dd to [Cc]art|water seepage|[Hh]ow we test|[Mm]edically [Rr]eviewed)[^\n]{0,60}/g)].map(m=>m[0]).slice(0,10)}});
      out[n].status=r&&r.status();
    }catch(e){out[n]=e.message.slice(0,150)}
  }
  return out;
}

async (page) => {
  const base='C:/Users/544700/Downloads/orarito website/research-2026-11-26/evidence/';
  await page.setViewportSize({width:390,height:844});
  const sites={
   vogue:['https://www.vogue.com/beauty',['button:has-text("Menu")','button[aria-label*="Menu" i]']],
   yesstylist:['https://www.yesstyle.com/blog/2026-10-22/how-to-build-your-korean-perfect-skin-care-routine/',['button[aria-label*="menu" i]','.wp-block-navigation__responsive-container-open','[class*="hamburger" i]']],
   allure:['https://www.allure.com/',['button:has-text("Menu")','button[aria-label*="Menu" i]']],
   paula:['https://www.paulaschoice.com/ingredient-dictionary',['button[aria-label*="menu" i]','[class*="hamburger" i]']],
   ccdiseases:['https://my.clevelandclinic.org/health/diseases/21482-gum-periodontal-disease',['button:has-text("Menu")','button[aria-label*="menu" i]']],
   cchealth:['https://health.clevelandclinic.org/health-conditions/oral-health',['button[aria-label*="menu" i]','header button']],
   sama:['https://samaoralhealth.com/',['.elementor-menu-toggle','button[aria-label*="menu" i]','[class*="menu-toggle"]']]
  };
  const out={};
  for(const [k,[u,sels]] of Object.entries(sites)){
    try{
      await page.goto(u,{waitUntil:'domcontentloaded',timeout:30000}); await page.waitForTimeout(3500);
      let used=null;
      for(const s of sels){ const l=page.locator(s).filter({visible:true}).first(); if(await l.count()){ try{await l.click({timeout:4000});used=s;break;}catch(e){out[k+'_clickerr']=e.message.slice(0,200)} } }
      await page.waitForTimeout(1200);
      await page.screenshot({path:base+'shots/'+k+'-390-menu.png'});
      const items=await page.evaluate(()=>[...document.querySelectorAll('a,button,summary')].filter(a=>{const r=a.getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r.width>0&&r.y>=0&&r.y<2000&&r.x>=0&&r.x<390&&e&&(a===e||a.contains(e))}).map(a=>a.innerText.trim().replace(/\s+/g,' ')).filter(Boolean).slice(0,45));
      out[k]={used,items:items.join(' | ')};
    }catch(e){out[k]={err:e.message.slice(0,150)}}
  }
  return out;
}

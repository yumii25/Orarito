async (page) => {
  const base='C:/Users/544700/Downloads/orarito website/research-2026-11-26/evidence/shots/';
  const D='https://www.paulaschoice.com/ingredient-dictionary'; const out={};
  const kill=async()=>{await page.addStyleTag({content:'[id*="attentive" i],iframe[title*="Sign" i],.ui-dialog,.ui-widget-overlay,[class*="modal" i][class*="open" i]{display:none!important}'}).catch(()=>{})};
  const read=async()=>page.evaluate(()=>{const b=document.body.innerText.replace(/\n+/g,'\n');const i=b.indexOf('Search Ingredients');return {url:location.href,txt:b.slice(i<0?0:i,(i<0?0:i)+1100),links:[...new Set([...document.querySelectorAll('a[href*="/ingredient-dictionary/ingredient-"]')].map(a=>a.getAttribute('href').split('/').pop().split('.html')[0]))].slice(0,14)}});
  for(const [vp,tag] of [[[390,844],'390'],[[1440,900],'1440']]){
    await page.setViewportSize({width:vp[0],height:vp[1]});
    for(const q of (tag==='390'?['fluoride','sensitive teeth','sensitive','sensitivity','potassium nitrate','hydroxyapatite','flouride','فلورايد']:['fluoride','sensitive teeth'])){
      try{
        await page.goto(D,{waitUntil:'domcontentloaded'}); await page.waitForTimeout(4000); await kill();
        const inp=page.getByPlaceholder('Search All Ingredients').filter({visible:true}).first();
        await inp.click({force:true}); await inp.pressSequentially(q,{delay:60}); await page.waitForTimeout(1500);
        const safe=tag+'-'+(q==='فلورايد'?'arabic':q.replace(/ /g,'-'));
        await page.screenshot({path:base+'paula-'+safe+'-typing.png'});
        const typing=await read();
        await inp.press('Enter'); await page.waitForTimeout(3500); await kill();
        await page.screenshot({path:base+'paula-'+safe+'-results.png'});
        out[safe]={typingUrl:typing.url,typing:typing.txt.slice(0,300),after:await read()};
      }catch(e){out[tag+q]=e.message.slice(0,200)}
    }
  }
  await page.setViewportSize({width:390,height:844});
  for(const u of ['ingredient-fluoride','ingredient-sodium-fluoride','ingredient-hyaluronic-acid','ingredient-potassium-nitrate','ingredient-xylitol']){
    const r=await page.goto(D+'/'+u+'.html',{waitUntil:'domcontentloaded'}); await page.waitForTimeout(3000); await kill();
    await page.screenshot({path:base+'paula-'+u+'-390.jpg',fullPage:true,type:'jpeg',quality:50});
    out[u]={status:r.status(),url:page.url(),text:await page.evaluate(()=>{const m=document.querySelector('main')||document.body;return m.innerText.replace(/\n+/g,'\n').slice(0,2200)})};
  }
  // filters
  await page.goto(D,{waitUntil:'domcontentloaded'}); await page.waitForTimeout(4000); await kill();
  const f=page.getByText('Filter & Sort').filter({visible:true}).first(); await f.click({force:true}); await page.waitForTimeout(1500);
  await page.screenshot({path:base+'paula-390-filters.png'});
  out.filters=await page.evaluate(()=>[...document.querySelectorAll('label,h3,h4,button,[class*=refine] span')].filter(e=>e.offsetWidth>0).map(e=>e.innerText.trim().replace(/\s+/g,' ')).filter(Boolean).join(' | ').slice(0,1800));
  await page.goto(D+'?crefn1=ingredientBenefits&crefv1=Soothing',{waitUntil:'domcontentloaded'}); await page.waitForTimeout(3500); out.soothing=await read();
  return out;
}

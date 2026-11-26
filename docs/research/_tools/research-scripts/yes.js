async (page) => {
  const base='C:/Users/544700/Downloads/orarito website/research-2026-11-26/evidence/shots/';
  const w=t=>page.waitForTimeout(t); const out={};
  await page.setViewportSize({width:390,height:844});
  await page.goto('https://www.yesstyle.com/blog/2026-10-22/how-to-build-your-korean-perfect-skin-care-routine/',{waitUntil:'domcontentloaded'}); await w(4000);
  out.car=await page.evaluate(()=>{const b=[...document.querySelectorAll('[class*="swiper-pagination" i],[class*="slick-dots" i],[class*="splide__pagination" i],[class*="carousel" i],[class*="slider" i]')];return {classes:[...new Set(b.map(e=>e.className.toString().slice(0,70)))].slice(0,12)}});
  // advance every carousel through its dots
  const cars=page.locator('.swiper, .swiper-container, [class*="carousel-container"], .splide');
  out.n=await cars.count();
  const slides=[];
  for(let i=0;i<out.n;i++){const c=cars.nth(i); await c.scrollIntoViewIfNeeded().catch(()=>{}); await w(300);
    const dots=c.locator('xpath=..').locator('[class*="pagination"] span, [class*="dot"] button, [class*="bullet"]'); const k=await dots.count(); const seen=[];
    for(let j=0;j<k;j++){await dots.nth(j).click({force:true}).catch(()=>{}); await w(600); await c.screenshot({path:base+'yes-car'+(i+1)+'-slide'+(j+1)+'.png'}).catch(()=>{});
      seen.push(await c.evaluate(e=>{const r=e.getBoundingClientRect();const a=[...e.querySelectorAll('a')].find(a=>{const q=a.getBoundingClientRect();return q.width&&q.x>=r.x-5&&q.x<r.x+r.width-20&&a.innerText.trim()});return a?a.innerText.trim():null}))}
    slides.push({i:i+1,dots:k,total:await c.locator('[class*="slide"]:not([class*="duplicate"])').count(),seen});}
  out.slides=slides;
  // product journey and return
  const link=page.locator('a:visible',{hasText:'COSRX – Low pH Good Morning Gel Cleanser'}).first();
  await link.scrollIntoViewIfNeeded(); await w(500);
  out.beforeY=await page.evaluate(()=>scrollY); out.target=await link.getAttribute('target');
  const pop=page.context().waitForEvent('page',{timeout:5000}).catch(()=>null);
  await link.click(); const np=await pop; const p=np||page; await w(7000);
  out.newTab=!!np; await p.setViewportSize({width:390,height:844}); await w(1500);
  await p.screenshot({path:base+'yes-product-390-top.png'}); await p.screenshot({path:base+'yes-product-390.jpg',fullPage:true,type:'jpeg',quality:40}).catch(()=>{});
  out.product=await p.evaluate(()=>{const t=document.body.innerText.replace(/\n+/g,'\n');return {url:location.href,H:document.documentElement.scrollHeight,t:t.slice(0,3500),back:[...document.querySelectorAll('a')].filter(a=>/blog/.test(a.href)).map(a=>a.innerText+' '+a.href).slice(0,5),has:{ingredients:/Ingredient/i.test(t),howto:/How to use|Usage/i.test(t),kwd:/KWD|KD/.test(t)}}});
  if(np){await np.close(); out.afterY=await page.evaluate(()=>scrollY)} else {await page.goBack(); await w(4000); out.afterY=await page.evaluate(()=>scrollY)}
  out.backUrl=page.url();
  return out;
}

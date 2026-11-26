async (page) => {
  const base='C:/Users/544700/Downloads/orarito website/research-2026-11-26/evidence/';
  const urls={
    'vogue-dyson':'https://www.vogue.com/article/what-dysons-first-toothbrush-says-about-oral-cares-beauty-era',
    'vogue-beauty':'https://www.vogue.com/beauty',
    'yesstyle-routine':'https://www.yesstyle.com/blog/2026-10-22/how-to-build-your-korean-perfect-skin-care-routine/',
    'allure-review':'https://www.allure.com/review/euthymol-purple-whitening-toothpaste-review-2026',
    'allure-guide':'https://www.allure.com/story/best-of-beauty-body-product-winners-2025',
    'cc-gum':'https://my.clevelandclinic.org/health/diseases/21482-gum-periodontal-disease',
    'cc-body':'https://health.clevelandclinic.org/oral-health-body-connection',
    'cc-hub':'https://health.clevelandclinic.org/health-conditions/oral-health'
  };
  const fs = [];
  const out={};
  for (const vp of [[390,844,'390'],[1440,900,'1440']]) {
    await page.setViewportSize({width:vp[0],height:vp[1]});
    for (const [k,u] of Object.entries(urls)) {
      try{
        await page.goto(u,{waitUntil:'domcontentloaded',timeout:30000});
        await page.waitForTimeout(2500);
        const H=await page.evaluate(()=>document.documentElement.scrollHeight);
        for(let y=0;y<Math.min(H,70000);y+=700){await page.mouse.wheel(0,700);await page.waitForTimeout(90);}
        await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(600);
        await page.screenshot({path:base+'shots/'+k+'-'+vp[2]+'-full.jpg',fullPage:true,type:'jpeg',quality:45});
        const d=await page.evaluate(()=>{
          const root=document.querySelector('article')||document.querySelector('main')||document.body;
          const heads=[...document.querySelectorAll('h1,h2,h3')].map(e=>{const r=e.getBoundingClientRect();return e.tagName+'@'+Math.round(r.top+scrollY)+' '+e.innerText.trim().replace(/\s+/g,' ').slice(0,90)}).filter(s=>!/@\d+ $/.test(s));
          const links=[...document.querySelectorAll('a[href]')].map(a=>[a.innerText.trim().replace(/\s+/g,' ').slice(0,70),a.href]);
          const st=s=>{const e=document.querySelector(s); if(!e) return null; const c=getComputedStyle(e); return [c.fontFamily.slice(0,60),c.fontSize,c.fontWeight,c.lineHeight,c.color]};
          const sticky=[...document.querySelectorAll('body *')].filter(e=>{const p=getComputedStyle(e).position;return (p==='fixed'||p==='sticky')&&e.offsetHeight>20&&e.offsetWidth>80}).slice(0,8).map(e=>(e.tagName+'.'+(e.className.baseVal??e.className)).slice(0,50)+' h'+e.offsetHeight+' '+(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,60));
          return {title:document.title,H:document.documentElement.scrollHeight,heads,links,body:document.body.innerText,art:root.innerText,
            type:{h1:st('h1'),h2:st('h2'),p:st('article p')||st('main p')||st('p')},sticky,
            embeds:{video:document.querySelectorAll('video').length,iframe:document.querySelectorAll('iframe').length,details:document.querySelectorAll('details,[aria-expanded]').length}};
        });
        await page.context().request; 
        fs.push([k+'-'+vp[2],d]);
        out[k+'-'+vp[2]]={H:d.H,heads:d.heads.length,links:d.links.length,type:d.type,sticky:d.sticky,embeds:d.embeds};
      }catch(e){out[k+'-'+vp[2]]={err:e.message.slice(0,150)}}
    }
  }
  // save data through downloads
  for(const [n,d] of fs){
    const [dl]=await Promise.all([page.waitForEvent('download'),page.evaluate(([n,t])=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=n+'.json';document.documentElement.appendChild(a);a.click();},[n,JSON.stringify(d,null,1)])]);
    await dl.saveAs(base+'text/'+n+'.json');
  }
  return out;
}

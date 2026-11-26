async (page) => {
  const base='C:/Users/544700/Downloads/orarito website/research-2026-11-26/evidence/';
  const w=t=>page.waitForTimeout(t); const out={}; const store=[];
  const grab=async(n,u,vp='390',scroll=30)=>{try{await page.setViewportSize(vp==='390'?{width:390,height:844}:{width:1440,height:900});
    const r=u?await page.goto(u,{waitUntil:'domcontentloaded',timeout:30000}):null; await w(3500);
    for(let y=0;y<scroll;y++){await page.mouse.wheel(0,700);await w(70)} await page.evaluate(()=>scrollTo(0,0)); await w(600);
    await page.screenshot({path:base+'shots/'+n+'-'+vp+'-top.png'}); await page.screenshot({path:base+'shots/'+n+'-'+vp+'.jpg',fullPage:true,type:'jpeg',quality:35}).catch(()=>{});
    const d=await page.evaluate(()=>({url:location.href,H:document.documentElement.scrollHeight,art:(document.querySelector('article')||document.querySelector('main')||document.body).innerText,body:document.body.innerText,links:[...document.querySelectorAll('a[href]')].map(a=>[a.innerText.trim().slice(0,60),a.href])}));
    d.status=r&&r.status(); store.push([n+'-'+vp,d]); out[n+'-'+vp]={url:d.url,s:d.status,len:d.art.length}; return d}catch(e){out[n+'-'+vp]=e.message.slice(0,150)}};
  await grab('kw-lulu-io2',"https://gcc.luluhypermarket.com/en-kw/oral-b-io2-rechargeable-electric-toothbrush-ios2-1d9-0/p/2566639/");
  const x=await grab('kw-xcite-list','https://www.xcite.com/search?q=philips%20sonicare%201100');
  const pl=x&&x.links.find(l=>/1100.*\/p$/i.test(l[1])&&!/head/i.test(l[1])); if(pl) await grab('kw-xcite-1100',pl[1]); out.xlink=pl;
  await grab('allure-method','https://www.allure.com/reviews-process');
  await grab('allure-gallery-brush','https://www.allure.com/gallery/best-electric-toothbrush','390',60);
  await grab('allure-home','https://www.allure.com/','390',40);
  await grab('yes-home','https://www.yesstyle.com/en/home.html','390',20);
  await grab('yes-product','https://www.yesstyle.com/en/cosrx-low-ph-good-morning-gel-cleanser-150ml/info.html/pid.1052684731','1440');
  await grab('allure-review-water',null,'390',0);
  await grab('cc-hub','https://health.clevelandclinic.org/health-conditions/oral-health');
  try{await page.getByText('Next',{exact:true}).filter({visible:true}).first().click({timeout:6000}); await w(3500); out.hubNext={url:page.url(),t:await page.evaluate(()=>document.body.innerText.match(/Page \d+ of \d+/)?.[0])}}catch(e){out.hubNext=e.message.slice(0,100)}
  await grab('cc-search','https://my.clevelandclinic.org/health?q=my%20gums%20bleed%20when%20I%20brush','1440',5);
  await grab('cc-bleeding','https://my.clevelandclinic.org/health/symptoms/24908-bleeding-gums','1440');
  // desktop menus
  for(const [n,u] of [['vogue','https://www.vogue.com/beauty'],['allure','https://www.allure.com/'],['yesstylist','https://www.yesstyle.com/blog/'],['sama','https://www.samaoralhealth.com/']]){
    try{await page.setViewportSize({width:1440,height:900}); await page.goto(u,{waitUntil:'domcontentloaded'}); await w(3500); await page.keyboard.press('Escape');
      await page.screenshot({path:base+'shots/'+n+'-1440-nav.png'});
      out[n+'Nav']=await page.evaluate(()=>[...document.querySelectorAll('header a,nav a')].filter(a=>a.offsetWidth&&a.getBoundingClientRect().y<260).map(a=>a.innerText.trim()).filter((v,i,s)=>v&&s.indexOf(v)===i).slice(0,30).join(' | '))}catch(e){out[n+'Nav']=e.message.slice(0,100)}
  }
  for(const [n,d] of store){const [dl]=await Promise.all([page.waitForEvent('download'),page.evaluate(([n,t])=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=n+'.json';document.documentElement.appendChild(a);a.click();},['L-'+n,JSON.stringify(d)])]); await dl.saveAs(base+'text/L-'+n+'.json');}
  return out;
}

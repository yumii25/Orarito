async (page) => {
  const base='C:/Users/544700/Downloads/orarito website/research-2026-11-26/evidence/';
  const w=t=>page.waitForTimeout(t); const out={};
  const P={home:'',about:'about-sama/',membership:'membership-plans/',invisalign:'invisalign/',veneers:'dental-veneers/',perio:'periodontal-treatments/',precision:'precision-diagnostics/',laser:'laser-dentistry/',facial:'facial-aesthetics/',insurance:'insurance-and-financing/',blog:'blog/',post:'blog/why-healthy-gums-matter/',contact:'contact-us/'};
  const store=[];
  for(const vp of [[390,844,'390'],[1440,900,'1440']]){
    await page.setViewportSize({width:vp[0],height:vp[1]});
    for(const [k,u] of Object.entries(P)){
      try{const r=await page.goto('https://www.samaoralhealth.com/'+u,{waitUntil:'domcontentloaded',timeout:30000}); await w(2500);
        for(let y=0;y<40;y++){await page.mouse.wheel(0,600);await w(130)}
        await page.keyboard.press('Escape'); await page.evaluate(()=>scrollTo(0,0)); await w(1500);
        await page.screenshot({path:base+'shots/sama-'+k+'-'+vp[2]+'-full.jpg',fullPage:true,type:'jpeg',quality:40}).catch(()=>{});
        const d=await page.evaluate(async()=>{await document.fonts.ready;
          const fam={};const col={};const bg={};
          for(const e of document.querySelectorAll('body *')){if(!e.offsetWidth)continue;const c=getComputedStyle(e);
            if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())){const k=c.fontFamily.split(',')[0].replace(/"/g,'')+' '+c.fontSize+' w'+c.fontWeight+' lh'+c.lineHeight+' '+c.textAlign;fam[k]=(fam[k]||0)+1;col[c.color]=(col[c.color]||0)+1}
            if(c.backgroundColor!=='rgba(0, 0, 0, 0)')bg[c.backgroundColor]=(bg[c.backgroundColor]||0)+1}
          const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,14);
          const q=s=>{const e=document.querySelector(s);if(!e)return null;const c=getComputedStyle(e);return [c.fontFamily.split(',')[0],c.fontSize,c.fontWeight,c.lineHeight,c.color,c.textAlign,e.innerText.slice(0,60)]};
          return {H:document.documentElement.scrollHeight,overflowX:document.documentElement.scrollWidth-innerWidth,h1:q('h1'),h2:q('h2'),p:q('.elementor-widget-text-editor p')||q('p'),fam:top(fam),col:top(col),bg:top(bg),
           loaded:[...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight))].slice(0,20),
           heads:[...document.querySelectorAll('h1,h2,h3')].map(h=>h.tagName+' '+h.innerText.trim()).filter(s=>s.length>3),
           text:(document.querySelector('main')||document.body).innerText.replace(/\n+/g,'\n')}});
        d.status=r.status(); store.push([k+'-'+vp[2],d]); out[k+'-'+vp[2]]={s:d.status,H:d.H,ox:d.overflowX,h1:d.h1&&d.h1.slice(0,4).concat(d.h1[5]),p:d.p&&d.p.slice(0,4).concat(d.p[5])};
      }catch(e){out[k+'-'+vp[2]]=e.message.slice(0,100)}
    }
  }
  // reduced motion + motion CSS at 390
  await page.setViewportSize({width:390,height:844});
  for(const m of ['no-preference','reduce']){
    await page.emulateMedia({reducedMotion:m});
    await page.goto('https://www.samaoralhealth.com/',{waitUntil:'domcontentloaded'}); await w(6000);
    await page.keyboard.press('Escape');
    const snap=()=>page.evaluate(()=>({anims:document.getAnimations().filter(a=>a.playState==='running').map(a=>{const t=a.effect.getTiming();const e=a.effect.target;return (a.animationName||a.transitionProperty||'anim')+' '+t.duration+'ms x'+t.iterations+' '+t.easing+' on '+(e?String(e.className).slice(0,40):'')}).slice(0,12),
      car:[...document.querySelectorAll('.swiper-wrapper')].slice(0,3).map(e=>getComputedStyle(e).transform),
      hidden:document.querySelectorAll('.elementor-invisible').length,
      mq:[...document.styleSheets].reduce((n,s)=>{try{return n+[...s.cssRules].filter(r=>r.media&&r.media.mediaText.includes('reduced-motion')).length}catch(e){return n}},0),
      fixedbg:[...document.querySelectorAll('body *')].filter(e=>getComputedStyle(e).backgroundAttachment==='fixed').length}));
    const a=await snap(); await w(3000); const b=await snap(); out['rm-'+m]={first:a,carAfter3s:b.car};
    await page.screenshot({path:base+'shots/sama-home-390-rm-'+m+'.png'});
  }
  await page.emulateMedia({reducedMotion:null});
  for(const [n,d] of store){const [dl]=await Promise.all([page.waitForEvent('download'),page.evaluate(([n,t])=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=n+'.json';document.documentElement.appendChild(a);a.click();},['sama-'+n,JSON.stringify(d)])]); await dl.saveAs(base+'text/sama-'+n+'.json');}
  return out;
}

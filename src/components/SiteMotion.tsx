"use client";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

/**
 * 30 Nov (her order): the SAMA motion on EVERY page, not only Home, and no slowness.
 * 1. SAMA reveal, site-wide: every text block, card, button and photo inside <main> that is not
 *    already animated by <Reveal> (.fx) rises 68 px and fades in over 1.25 s when it enters the
 *    screen, 150 ms apart (docs/research/sama/SAMA-motion-instructions.md §3). Photos only fade.
 *    Photos already on the first screen are left still, so the page appears fast.
 *    Pages built by hand with their own motion keep it untouched (Home, Daily Ritual, Oral Lab).
 * 2. Lazy photo backgrounds: an element with data-bg="url" gets its background only when it is
 *    about to come on screen (big banner photos no longer load all at once on the first screen).
 * 3. 30 Nov launch QA (her yes): photos start downloading 1,500 px before they reach the screen (banners too,
 *    was 900 px); a photo starts its fade (same 1.25 s) the moment its first pixel shows, not at 12 %; an element
 *    that holds its own Reveal (.fx) is not animated a second time (cards rose twice). Looks the same.
 * Runs once before the first paint (inline script) and again after each in-site page change.
 */
const SCRIPT = `(function(){
var SEL="h1,h2,h3,h4,p,li,figure,img,video,table,blockquote,details,dl,a[class*='btn'],button[class*='btn'],[class*='card'],.panel";
var SKIP=/^\\/(en|ar)\\/?$|^\\/(en|ar)\\/(daily-ritual|health)\\/?$/;
function bg(){var els=document.querySelectorAll("[data-bg]:not([data-bg-on])");if(!els.length)return;
 if(!("IntersectionObserver" in window)){els.forEach(function(e){e.style.backgroundImage="url("+e.getAttribute("data-bg")+")";e.setAttribute("data-bg-on","")});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var e=x.target;e.style.backgroundImage="url("+e.getAttribute("data-bg")+")";e.setAttribute("data-bg-on","");io.unobserve(e)}})},{rootMargin:"1500px 0px"});
 els.forEach(function(e){io.observe(e)})}
function pre(m){var ims=m.querySelectorAll("img[loading=lazy]:not([data-pre])");if(!ims.length||!("IntersectionObserver" in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.loading="eager";io.unobserve(x.target)}})},{rootMargin:"1500px 0px"});
 ims.forEach(function(i){i.setAttribute("data-pre","");io.observe(i)})}
function sr(){bg();
 var m=document.getElementById("main");if(!m)return;pre(m);if(SKIP.test(location.pathname))return;
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
 var all=m.querySelectorAll(SEL),list=[],pics=[],vh=window.innerHeight;
 for(var i=0;i<all.length;i++){var e=all[i];
  if(e.hasAttribute("data-sr")||e.closest(".fx,[data-no-sr],nav,form,dialog,[role=dialog]")||e.querySelector(".fx"))continue;
  var p=e.parentElement,inner=false;while(p&&p!==m){if(p.hasAttribute("data-sr")){inner=true;break}p=p.parentElement}
  if(inner)continue;
  var r=e.getBoundingClientRect();if(r.width===0&&r.height===0)continue;
  var media=/^(IMG|VIDEO|FIGURE)$/.test(e.tagName);
  if(media&&r.top<vh)continue;
  e.setAttribute("data-sr","0");if(media){e.setAttribute("data-sr-fade","");pics.push(e)}else list.push(e)}
 if(!list.length&&!pics.length)return;
 var io=new IntersectionObserver(function(es){var n=0;es.filter(function(x){return x.isIntersecting}).sort(function(a,b){return a.boundingClientRect.top-b.boundingClientRect.top}).forEach(function(x){var e=x.target;e.style.animationDelay=Math.min(n*150,600)+"ms";n++;e.setAttribute("data-sr","1");io.unobserve(e)})},{threshold:0.12});
 list.forEach(function(e){io.observe(e)});
 var pio=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.setAttribute("data-sr","1");pio.unobserve(x.target)}})},{threshold:0});
 pics.forEach(function(e){pio.observe(e)});
 setTimeout(function(){list.concat(pics).forEach(function(e){if(e.getAttribute("data-sr")==="0"&&e.getBoundingClientRect().top<window.innerHeight){e.setAttribute("data-sr","1")}})},2500)}
window.__orSR=sr;sr()})();`;

export function SiteMotionScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}

export function SiteMotionOnNavigate() {
  const path = usePathname();
  useLayoutEffect(() => {
    const w = window as unknown as { __orSR?: () => void };
    w.__orSR?.();
  }, [path]);
  return null;
}

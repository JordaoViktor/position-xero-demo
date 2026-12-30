import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';
const routes={home:'/',packages:'/packages','sign-up':'/sign-up?package=minimum&billing=monthly', 'get-started':'/get-started', work:'/work', about:'/about', contact:'/contact', faq:'/faq', blog:'/blog/', 'cost-calculator':'/website-cost-calculator-south-africa'};
const target=await getPositionXeroTarget(); if(!target) throw new Error('no reference target');
const cdp=await connectToTarget(target); await setViewport(cdp,{width:390,height:844,dpr:1,mobile:true});
const out={};
for(const [key,route] of Object.entries(routes)){
 await navigateFresh(cdp,'https://www.positionxero.com'+route); await waitFor(cdp,`document.readyState==='complete'`,45000); await sleep(550);
 out[key]=await evaluate(cdp,`(()=>{
  const norm=s=>(s||'').trim().replace(/\\s+/g,' ');
  const st=(el)=>{if(!el)return null;const cs=getComputedStyle(el),r=el.getBoundingClientRect();return{tag:el.tagName,cls:(typeof el.className==='string'?el.className:'').slice(0,80),text:norm(el.innerText).slice(0,80),rect:[Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)],font:cs.fontFamily.split(',')[0],size:cs.fontSize,line:cs.lineHeight,weight:cs.fontWeight,tracking:cs.letterSpacing,color:cs.color,bg:cs.backgroundColor,margin:cs.margin,padding:cs.padding,radius:cs.borderRadius,border:cs.borderColor,display:cs.display};
  };
  const h1=document.querySelector('h1');
  const lede=document.querySelector('.page-hero__lede, .hero__sub, .page-lede, .hero__subtitle, .hero__lede');
  const hero=document.querySelector('.page-hero, .hero, .home-hero, .hero-home, main > section');
  const header=document.querySelector('.site-header');
  const logo=document.querySelector('.site-header .logo, .site-header a[aria-label]');
  const wa=document.querySelector('.site-header .btn');
  const buttons=[...document.querySelectorAll('main a.btn, main button.btn, main a[class*="btn"], main .hero__actions a, main .page-hero__actions a')].slice(0,5).map(st);
  const sections=[...document.querySelectorAll('main > section, main > div > section')].slice(0,4).map(st);
  return {h1:st(h1), lede:st(lede), hero:st(hero), header:st(header), logo:st(logo), wa:st(wa), buttons, sections, innerWidth, scrollHeight:document.documentElement.scrollHeight};
 })()`);
 console.error('probed',key);
}
await writeJson('research/measurements/phase2-mobile-styles.json',{capturedAt:new Date().toISOString(),viewport:[390,844],routes:out});
console.log('done'); cdp.close();

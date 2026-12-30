import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson } from './cdp-lib.mjs';
const ORIGIN='https://www.positionxero.com';
const routes=['/','/packages','/sign-up?package=minimum&billing=monthly','/get-started','/website-cost-calculator-south-africa','/contact','/blog/','/work','/about','/faq','/how-we-work'];
const target=await getPositionXeroTarget(); if(!target) throw new Error('no reference target');
const cdp=await connectToTarget(target); await setViewport(cdp,{width:1440,height:900,dpr:1,mobile:false});
const out={capturedAt:new Date().toISOString(),routes:{}};
for(const route of routes){
  await navigateFresh(cdp,ORIGIN+route); await waitFor(cdp,`document.readyState==='complete'`,45000); await sleep(650);
  const data=await evaluate(cdp,`(() => {
    const norm=s=>(s||'').trim().replace(/\\s+/g,' ');
    const st=(sel)=>{const el=document.querySelector(sel);if(!el)return null;const cs=getComputedStyle(el),r=el.getBoundingClientRect();return{sel,tag:el.tagName,cls:typeof el.className==='string'?el.className.slice(0,90):'',text:norm(el.innerText).slice(0,120),rect:[Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)],font:cs.fontFamily,size:cs.fontSize,weight:cs.fontWeight,line:cs.lineHeight,tracking:cs.letterSpacing,color:cs.color,bg:cs.backgroundColor,border:cs.borderColor,radius:cs.borderRadius,padding:cs.padding,shadow:cs.boxShadow,display:cs.display,pos:cs.position,z:cs.zIndex}};
    const sels=['body','header','header a.header__logo','.site-header','.nav','h1','h2','h3','p','main','.hero','.section','.btn','button','.button','a.cta','.price','.plan','.card','form','input','select','textarea','footer'];
    const styles={}; for(const s of sels){const v=st(s); if(v) styles[s]=v;}
    const sections=[...document.querySelectorAll('main > section, main > div > section, body > section, section')].slice(0,28).map((el,i)=>{const cs=getComputedStyle(el),r=el.getBoundingClientRect();return{i,tag:el.tagName,id:el.id||null,cls:(typeof el.className==='string'?el.className:'').slice(0,100),rect:[Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)],bg:cs.backgroundColor,color:cs.color,text:norm(el.innerText).slice(0,150)}});
    const top=[...document.body.children].slice(0,20).map(el=>{const cs=getComputedStyle(el),r=el.getBoundingClientRect();return{tag:el.tagName,id:el.id||null,cls:(typeof el.className==='string'?el.className:'').slice(0,100),rect:[Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)],bg:cs.backgroundColor,pos:cs.position,z:cs.zIndex}});
    const buttons=[...document.querySelectorAll('a,button')].filter(el=>{const cs=getComputedStyle(el),r=el.getBoundingClientRect();return r.width>60&&r.height>28&&parseFloat(cs.opacity)>0.5&&cs.visibility!=='hidden'}).slice(0,25).map(el=>{const cs=getComputedStyle(el),r=el.getBoundingClientRect();return{tag:el.tagName,text:norm(el.innerText||el.getAttribute('aria-label')).slice(0,60),href:el.getAttribute('href'),rect:[Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)],bg:cs.backgroundColor,color:cs.color,radius:cs.borderRadius,font:cs.fontFamily.split(',')[0],size:cs.fontSize,weight:cs.fontWeight,padding:cs.padding,border:cs.borderColor}});
    const links=[...document.querySelectorAll('a[href]')].filter(a=>{const r=a.getBoundingClientRect();return r.width>40&&r.height>15}).slice(0,35).map(a=>({text:norm(a.innerText||a.getAttribute('aria-label')).slice(0,60),href:a.getAttribute('href'),cls:(typeof a.className==='string'?a.className:'').slice(0,60)}));
    return {title:document.title,bodyBg:getComputedStyle(document.body).backgroundColor,bodyColor:getComputedStyle(document.body).color,htmlClass:document.documentElement.className,styles,sections,top,buttons,links};
  })()`);
  out.routes[route]=data; console.error('probed',route);
  await sleep(250);
}
await writeJson('research/measurements/phase2-styles.json',out);
console.log(JSON.stringify({routes:Object.keys(out.routes)}));
cdp.close();

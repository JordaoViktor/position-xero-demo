import fs from 'node:fs/promises';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, sleep } from './cdp-lib.mjs';
const ROUTES=[['home','/'],['packages','/packages'],['sign-up','/sign-up?package=minimum&billing=monthly'],['work','/work'],['about','/about'],['contact','/contact'],['faq','/faq'],['blog','/blog/'],['cost-calculator','/website-cost-calculator-south-africa'],['get-started','/get-started']];
const VPS=[['v1280','1280x800',1280,800,false],['tablet','768x1024',768,1024,true],['mobile','390x844',390,844,true],['mobile-small','360x800',360,800,true]];
const target=await getPositionXeroTarget(); if(!target) throw new Error('no reference target');
const cdp=await connectToTarget(target);
for(const [vpId,label,w,h,mob] of VPS){
 const dir=`research/reference/phase-2/${vpId}`; await fs.mkdir(dir,{recursive:true});
 await setViewport(cdp,{width:w,height:h,dpr:1,mobile:mob});
 for(const [slug,route] of ROUTES){
  await navigateFresh(cdp,'https://www.positionxero.com'+route); await waitFor(cdp,`document.readyState==='complete'`,45000); await sleep(650);
  const shot=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:80,fromSurface:true});
  await fs.writeFile(`${dir}/${slug}.jpg`,Buffer.from(shot.data,'base64'));
  console.error(vpId,slug);
 }
}
cdp.close();

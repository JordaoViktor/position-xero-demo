import fs from 'node:fs/promises';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep } from './cdp-lib.mjs';
const VPS=[['desktop',1440,900,false],['v1280',1280,800,false],['tablet',768,1024,true],['mobile',390,844,true],['mobile-small',360,800,true]];
const target=await getPositionXeroTarget(); if(!target) throw new Error('no reference target');
const cdp=await connectToTarget(target);
for(const [vpId,w,h,mob] of VPS){
 const dir=`research/reference/phase-2/${vpId}`; await fs.mkdir(dir,{recursive:true});
 await setViewport(cdp,{width:w,height:h,dpr:1,mobile:mob});
 await navigateFresh(cdp,'https://www.positionxero.com/'); await waitFor(cdp,`document.readyState==='complete'`,45000); await sleep(350);
 await evaluate(cdp,`try{sessionStorage.setItem('px-intro-seen','1')}catch(e){}`);
 await navigateFresh(cdp,'https://www.positionxero.com/experience'); await waitFor(cdp,`document.readyState==='complete'`,60000);
 await waitFor(cdp,`document.body.getAttribute('data-gl-ready')==='true'`,30000).catch(()=>null); await sleep(4300);
 let shot=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:85,fromSurface:true}); await fs.writeFile(`${dir}/experience-top.jpg`,Buffer.from(shot.data,'base64'));
 await evaluate(cdp,`window.scrollTo(0, document.documentElement.scrollHeight - innerHeight)`); await sleep(900);
 shot=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:85,fromSurface:true}); await fs.writeFile(`${dir}/experience-bottom.jpg`,Buffer.from(shot.data,'base64'));
 console.error(vpId,'captured');
}
cdp.close();

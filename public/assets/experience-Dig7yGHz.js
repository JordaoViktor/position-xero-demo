var Vg=Object.defineProperty;var Hg=(r,e,t)=>e in r?Vg(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Ne=(r,e,t)=>Hg(r,typeof e!="symbol"?e+"":e,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{s as Gg,i as Wg,a as Xg}from"./ui-Bhzuwrbn.js";const qg="modulepreload",Yg=function(r){return"/"+r},ff={},$g=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));i=o(t.map(c=>{if(c=Yg(c),c in ff)return;ff[c]=!0;const u=c.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${f}`))return;const h=document.createElement("link");if(h.rel=u?"stylesheet":qg,u||(h.as="script"),h.crossOrigin="",h.href=c,l&&h.setAttribute("nonce",l),document.head.appendChild(h),u)return new Promise((d,p)=>{h.addEventListener("load",d),h.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return e().catch(s)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sh="177",Zg=0,df=1,Kg=2,bp=1,Jg=2,Vi=3,Ji=0,Nn=1,Ln=2,_r=0,Vs=1,pf=2,mf=3,gf=4,jg=5,Gr=100,Qg=101,e_=102,t_=103,n_=104,i_=200,r_=201,s_=202,o_=203,ru=204,su=205,a_=206,l_=207,c_=208,u_=209,h_=210,f_=211,d_=212,p_=213,m_=214,ou=0,au=1,lu=2,Qs=3,cu=4,uu=5,hu=6,fu=7,Ep=0,g_=1,__=2,vr=0,v_=1,x_=2,S_=3,y_=4,M_=5,T_=6,b_=7,wp=300,eo=301,to=302,du=303,pu=304,ql=306,Mr=1e3,Ai=1001,jo=1002,Si=1003,E_=1004,Ma=1005,In=1006,ic=1007,Xr=1008,ji=1009,Ap=1010,Cp=1011,Qo=1012,yh=1013,ns=1014,Xi=1015,Ar=1016,Mh=1017,Th=1018,ea=1020,Rp=35902,Pp=1021,Dp=1022,xi=1023,ta=1026,na=1027,Lp=1028,bh=1029,Up=1030,Eh=1031,wh=1033,hl=33776,fl=33777,dl=33778,pl=33779,mu=35840,gu=35841,_u=35842,vu=35843,xu=36196,Su=37492,yu=37496,Mu=37808,Tu=37809,bu=37810,Eu=37811,wu=37812,Au=37813,Cu=37814,Ru=37815,Pu=37816,Du=37817,Lu=37818,Uu=37819,Iu=37820,Nu=37821,ml=36492,Ou=36494,Fu=36495,Ip=36283,ku=36284,Bu=36285,zu=36286,w_=3200,A_=3201,C_=0,R_=1,hr="",on="srgb",no="srgb-linear",wl="linear",St="srgb",hs=7680,_f=519,P_=512,D_=513,L_=514,Np=515,U_=516,I_=517,N_=518,O_=519,vf=35044,xf="300 es",qi=2e3,Al=2001;class ho{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sf=1234567;const Oo=Math.PI/180,ia=180/Math.PI;function as(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ct(r,e,t){return Math.max(e,Math.min(t,r))}function Ah(r,e){return(r%e+e)%e}function F_(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function k_(r,e,t){return r!==e?(t-r)/(e-r):0}function Fo(r,e,t){return(1-t)*r+t*e}function B_(r,e,t,n){return Fo(r,e,1-Math.exp(-t*n))}function z_(r,e=1){return e-Math.abs(Ah(r,e*2)-e)}function V_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function H_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function G_(r,e){return r+Math.floor(Math.random()*(e-r+1))}function W_(r,e){return r+Math.random()*(e-r)}function X_(r){return r*(.5-Math.random())}function q_(r){r!==void 0&&(Sf=r);let e=Sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y_(r){return r*Oo}function $_(r){return r*ia}function Z_(r){return(r&r-1)===0&&r!==0}function K_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function J_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function j_(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*f,l*h,a*c);break;case"YZY":r.set(l*h,a*u,l*f,a*c);break;case"ZXZ":r.set(l*f,l*h,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ls(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function yn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const $r={DEG2RAD:Oo,RAD2DEG:ia,generateUUID:as,clamp:ct,euclideanModulo:Ah,mapLinear:F_,inverseLerp:k_,lerp:Fo,damp:B_,pingpong:z_,smoothstep:V_,smootherstep:H_,randInt:G_,randFloat:W_,randFloatSpread:X_,seededRandom:q_,degToRad:Y_,radToDeg:$_,isPowerOfTwo:Z_,ceilPowerOfTwo:K_,floorPowerOfTwo:J_,setQuaternionFromProperEuler:j_,normalize:yn,denormalize:Ls};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3];const h=s[o+0],d=s[o+1],p=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(f!==_||l!==h||c!==d||u!==p){let g=1-a;const m=l*h+c*d+u*p+f*_,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const w=Math.sqrt(S),A=Math.atan2(w,m*M);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}const v=a*M;if(l=l*g+h*v,c=c*g+d*v,u=u*g+p*v,f=f*g+_*v,g===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),h=l(n/2),d=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,n=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rc=new W,yf=new Yi;class it{constructor(e,t,n,i,s,o,a,l,c){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=i[0],g=i[3],m=i[6],M=i[1],S=i[4],v=i[7],w=i[2],A=i[5],b=i[8];return s[0]=o*_+a*M+l*w,s[3]=o*g+a*S+l*A,s[6]=o*m+a*v+l*b,s[1]=c*_+u*M+f*w,s[4]=c*g+u*S+f*A,s[7]=c*m+u*v+f*b,s[2]=h*_+d*M+p*w,s[5]=h*g+d*S+p*A,s[8]=h*m+d*v+p*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,p=t*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=f*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sc=new it;function Op(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Cl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Q_(){const r=Cl("canvas");return r.style.display="block",r}const Mf={};function Hs(r){r in Mf||(Mf[r]=!0,console.warn(r))}function e0(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function t0(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function n0(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Tf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){const r={enabled:!0,workingColorSpace:no,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hr?wl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[no]:{primaries:e,whitePoint:n,transfer:wl,toXYZ:Tf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Tf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),r}const dt=i0();function Zi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let fs;class r0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Cl("canvas")),fs.width=e.width,fs.height=e.height;const i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Zi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let s0=0;class Ch{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(oc(i[o].image)):s.push(oc(i[o]))}else s=oc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function oc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?r0.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let o0=0;const ac=new W;class gn extends ho{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,n=Ai,i=Ai,s=In,o=Xr,a=xi,l=ji,c=gn.DEFAULT_ANISOTROPY,u=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=as(),this.name="",this.source=new Ch(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=wp;gn.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,n=0,i=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(d+1)/2,w=(m+1)/2,A=(u+h)/4,b=(f+_)/4,C=(p+g)/4;return S>v&&S>w?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=A/n,s=b/n):v>w?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=A/i,s=C/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=b/s,i=C/s),this.set(n,i,s,t),this}let M=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a0 extends ho{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new gn(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ch(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends a0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Fp extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Si,this.minFilter=Si,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l0 extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Si,this.minFilter=Si,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xa{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),ba.subVectors(this.max,mo),ds.subVectors(e.a,mo),ps.subVectors(e.b,mo),ms.subVectors(e.c,mo),ir.subVectors(ps,ds),rr.subVectors(ms,ps),Pr.subVectors(ds,ms);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Pr.z,Pr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Pr.z,0,-Pr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Pr.y,Pr.x,0];return!lc(t,ds,ps,ms,ba)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,ds,ps,ms,ba))?!1:(Ea.crossVectors(ir,rr),t=[Ea.x,Ea.y,Ea.z],lc(t,ds,ps,ms,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new W,new W,new W,new W,new W,new W,new W,new W],pi=new W,Ta=new xa,ds=new W,ps=new W,ms=new W,ir=new W,rr=new W,Pr=new W,mo=new W,ba=new W,Ea=new W,Dr=new W;function lc(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Dr.fromArray(r,s);const a=i.x*Math.abs(Dr.x)+i.y*Math.abs(Dr.y)+i.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),u=n.dot(Dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const c0=new xa,go=new W,cc=new W;class Yl{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):c0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);const t=go.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(go,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(cc)),this.expandByPoint(go.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Fi=new W,uc=new W,wa=new W,sr=new W,hc=new W,Aa=new W,fc=new W;class kp{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){uc.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(uc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=sr.dot(this.direction),l=-sr.dot(wa),c=sr.lengthSq(),u=Math.abs(1-o*o);let f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=s*u,f>=0)if(h>=-p)if(h<=p){const _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(uc).addScaledVector(wa,h),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);const n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,i,s){hc.subVectors(t,e),Aa.subVectors(n,e),fc.crossVectors(hc,Aa);let o=this.direction.dot(fc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;sr.subVectors(this.origin,e);const l=a*this.direction.dot(Aa.crossVectors(sr,Aa));if(l<0)return null;const c=a*this.direction.dot(hc.cross(sr));if(c<0||l+c>o)return null;const u=-a*sr.dot(fc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,t,n,i,s,o,a,l,c,u,f,h,d,p,_,g){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,f,h,d,p,_,g)}set(e,t,n,i,s,o,a,l,c,u,f,h,d,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/gs.setFromMatrixColumn(e,0).length(),s=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u0,e,h0)}lookAt(e,t,n){const i=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),or.crossVectors(n,Wn),or.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),or.crossVectors(n,Wn)),or.normalize(),Ca.crossVectors(Wn,or),i[0]=or.x,i[4]=Ca.x,i[8]=Wn.x,i[1]=or.y,i[5]=Ca.y,i[9]=Wn.y,i[2]=or.z,i[6]=Ca.z,i[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],M=n[3],S=n[7],v=n[11],w=n[15],A=i[0],b=i[4],C=i[8],y=i[12],x=i[1],L=i[5],N=i[9],I=i[13],z=i[2],B=i[6],k=i[10],X=i[14],H=i[3],J=i[7],D=i[11],ie=i[15];return s[0]=o*A+a*x+l*z+c*H,s[4]=o*b+a*L+l*B+c*J,s[8]=o*C+a*N+l*k+c*D,s[12]=o*y+a*I+l*X+c*ie,s[1]=u*A+f*x+h*z+d*H,s[5]=u*b+f*L+h*B+d*J,s[9]=u*C+f*N+h*k+d*D,s[13]=u*y+f*I+h*X+d*ie,s[2]=p*A+_*x+g*z+m*H,s[6]=p*b+_*L+g*B+m*J,s[10]=p*C+_*N+g*k+m*D,s[14]=p*y+_*I+g*X+m*ie,s[3]=M*A+S*x+v*z+w*H,s[7]=M*b+S*L+v*B+w*J,s[11]=M*C+S*N+v*k+w*D,s[15]=M*y+S*I+v*X+w*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+s*l*f-i*c*f-s*a*h+n*c*h+i*a*d-n*l*d)+_*(+t*l*d-t*c*h+s*o*h-i*o*d+i*c*u-s*l*u)+g*(+t*c*f-t*a*d-s*o*f+n*o*d+s*a*u-n*c*u)+m*(-i*a*u-t*l*f+t*a*h+i*o*f-n*o*h+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],M=f*g*c-_*h*c+_*l*d-a*g*d-f*l*m+a*h*m,S=p*h*c-u*g*c-p*l*d+o*g*d+u*l*m-o*h*m,v=u*_*c-p*f*c+p*a*d-o*_*d-u*a*m+o*f*m,w=p*f*l-u*_*l-p*a*h+o*_*h+u*a*g-o*f*g,A=t*M+n*S+i*v+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return e[0]=M*b,e[1]=(_*h*s-f*g*s-_*i*d+n*g*d+f*i*m-n*h*m)*b,e[2]=(a*g*s-_*l*s+_*i*c-n*g*c-a*i*m+n*l*m)*b,e[3]=(f*l*s-a*h*s-f*i*c+n*h*c+a*i*d-n*l*d)*b,e[4]=S*b,e[5]=(u*g*s-p*h*s+p*i*d-t*g*d-u*i*m+t*h*m)*b,e[6]=(p*l*s-o*g*s-p*i*c+t*g*c+o*i*m-t*l*m)*b,e[7]=(o*h*s-u*l*s+u*i*c-t*h*c-o*i*d+t*l*d)*b,e[8]=v*b,e[9]=(p*f*s-u*_*s-p*n*d+t*_*d+u*n*m-t*f*m)*b,e[10]=(o*_*s-p*a*s+p*n*c-t*_*c-o*n*m+t*a*m)*b,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*d-t*a*d)*b,e[12]=w*b,e[13]=(u*_*i-p*f*i+p*n*h-t*_*h-u*n*g+t*f*g)*b,e[14]=(p*a*i-o*_*i-p*n*l+t*_*l+o*n*g-t*a*g)*b,e[15]=(o*f*i-u*a*i+u*n*l-t*f*l-o*n*h+t*a*h)*b,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,p=s*f,_=o*u,g=o*f,m=a*f,M=l*c,S=l*u,v=l*f,w=n.x,A=n.y,b=n.z;return i[0]=(1-(_+m))*w,i[1]=(d+v)*w,i[2]=(p-S)*w,i[3]=0,i[4]=(d-v)*A,i[5]=(1-(h+m))*A,i[6]=(g+M)*A,i[7]=0,i[8]=(p+S)*b,i[9]=(g-M)*b,i[10]=(1-(h+_))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=gs.set(i[0],i[1],i[2]).length();const o=gs.set(i[4],i[5],i[6]).length(),a=gs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],mi.copy(this);const c=1/s,u=1/o,f=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=qi){const l=this.elements,c=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let d,p;if(a===qi)d=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Al)d=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=qi){const l=this.elements,c=1/(t-e),u=1/(n-i),f=1/(o-s),h=(t+e)*c,d=(n+i)*u;let p,_;if(a===qi)p=(o+s)*f,_=-2*f;else if(a===Al)p=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gs=new W,mi=new Nt,u0=new W(0,0,0),h0=new W(1,1,1),or=new W,Ca=new W,Wn=new W,Ef=new Nt,wf=new Yi;class Li{constructor(e=0,t=0,n=0,i=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wf.setFromEuler(this),this.setFromQuaternion(wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Bp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let f0=0;const Af=new W,_s=new Yi,ki=new Nt,Ra=new W,_o=new W,d0=new W,p0=new Yi,Cf=new W(1,0,0),Rf=new W(0,1,0),Pf=new W(0,0,1),Df={type:"added"},m0={type:"removed"},vs={type:"childadded",child:null},dc={type:"childremoved",child:null};class Cn extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new W,t=new Li,n=new Yi,i=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new it}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Rf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return Af.copy(e).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Rf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(_o,Ra,this.up):ki.lookAt(Ra,_o,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),_s.setFromRotationMatrix(ki),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m0),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,d0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,p0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Cn.DEFAULT_UP=new W(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new W,Bi=new W,pc=new W,zi=new W,xs=new W,Ss=new W,Lf=new W,mc=new W,gc=new W,_c=new W,vc=new zt,xc=new zt,Sc=new zt;class vi{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gi.subVectors(e,t),i.cross(gi);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){gi.subVectors(i,t),Bi.subVectors(n,t),pc.subVectors(e,t);const o=gi.dot(gi),a=gi.dot(Bi),l=gi.dot(pc),c=Bi.dot(Bi),u=Bi.dot(pc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return vc.setScalar(0),xc.setScalar(0),Sc.setScalar(0),vc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(vc,s.x),o.addScaledVector(xc,s.y),o.addScaledVector(Sc,s.z),o}static isFrontFacing(e,t,n,i){return gi.subVectors(n,t),Bi.subVectors(e,t),gi.cross(Bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),gi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return vi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;xs.subVectors(i,n),Ss.subVectors(s,n),mc.subVectors(e,n);const l=xs.dot(mc),c=Ss.dot(mc);if(l<=0&&c<=0)return t.copy(n);gc.subVectors(e,i);const u=xs.dot(gc),f=Ss.dot(gc);if(u>=0&&f<=u)return t.copy(i);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(xs,o);_c.subVectors(e,s);const d=xs.dot(_c),p=Ss.dot(_c);if(p>=0&&d<=p)return t.copy(s);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ss,a);const g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Lf.subVectors(s,i),a=(f-u)/(f-u+(d-p)),t.copy(i).addScaledVector(Lf,a);const m=1/(g+_+h);return o=_*m,a=h*m,t.copy(n).addScaledVector(xs,o).addScaledVector(Ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function yc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Ah(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yc(o,s,e+1/3),this.g=yc(o,s,e),this.b=yc(o,s,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=on){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const n=zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return dt.workingToColorSpace(hn.copy(this),e),Math.round(ct(hn.r*255,0,255))*65536+Math.round(ct(hn.g*255,0,255))*256+Math.round(ct(hn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(hn.copy(this),t);const n=hn.r,i=hn.g,s=hn.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=on){dt.workingToColorSpace(hn.copy(this),e);const t=hn.r,n=hn.g,i=hn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(Pa);const n=Fo(ar.h,Pa.h,t),i=Fo(ar.s,Pa.s,t),s=Fo(ar.l,Pa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new ht;ht.NAMES=zp;let g0=0;class Sa extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Vs,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=su,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ru&&(n.blendSrc=this.blendSrc),this.blendDst!==su&&(n.blendDst=this.blendDst),this.blendEquation!==Gr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_f&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vp extends Sa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new W,Da=new me;let _0=0;class Jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),i=yn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),i=yn(i,this.array),s=yn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vf&&(e.usage=this.usage),e}}class Hp extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gp extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yi extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let v0=0;const oi=new Nt,Mc=new Cn,ys=new W,Xn=new xa,vo=new xa,en=new W;class Vn extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?Gp:Hp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new it().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yi(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Xn.min,vo.min),Xn.expandByPoint(en),en.addVectors(Xn.max,vo.max),Xn.expandByPoint(en)):(Xn.expandByPoint(vo.min),Xn.expandByPoint(vo.max))}Xn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(en));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(e,c),en.add(ys)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new W,l[C]=new W;const c=new W,u=new W,f=new W,h=new me,d=new me,p=new me,_=new W,g=new W;function m(C,y,x){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,x),h.fromBufferAttribute(s,C),d.fromBufferAttribute(s,y),p.fromBufferAttribute(s,x),u.sub(c),f.sub(c),d.sub(h),p.sub(h);const L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(_.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(L),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(L),a[C].add(_),a[y].add(_),a[x].add(_),l[C].add(g),l[y].add(g),l[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,y=M.length;C<y;++C){const x=M[C],L=x.start,N=x.count;for(let I=L,z=L+N;I<z;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new W,v=new W,w=new W,A=new W;function b(C){w.fromBufferAttribute(i,C),A.copy(w);const y=a[C];S.copy(y),S.sub(w.multiplyScalar(w.dot(y))).normalize(),v.crossVectors(A,y);const L=v.dot(l[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,y=M.length;C<y;++C){const x=M[C],L=x.start,N=x.count;for(let I=L,z=L+N;I<z;I+=3)b(e.getX(I+0)),b(e.getX(I+1)),b(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const i=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let d=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Jt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uf=new Nt,Lr=new kp,La=new Yl,If=new W,Ua=new W,Ia=new W,Na=new W,Tc=new W,Oa=new W,Nf=new W,Fa=new W;class Lt extends Cn{constructor(e=new Vn,t=new Vp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){Oa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Tc.fromBufferAttribute(f,e),o?Oa.addScaledVector(Tc,u):Oa.addScaledVector(Tc.sub(t),u))}t.add(Oa)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),Lr.copy(e.ray).recast(e.near),!(La.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(La,If)===null||Lr.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Uf.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,w=S;v<w;v+=3){const A=a.getX(v),b=a.getX(v+1),C=a.getX(v+2);i=ka(this,m,e,n,c,u,f,A,b,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const M=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);i=ka(this,o,e,n,c,u,f,M,S,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,w=S;v<w;v+=3){const A=v,b=v+1,C=v+2;i=ka(this,m,e,n,c,u,f,A,b,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const M=g,S=g+1,v=g+2;i=ka(this,o,e,n,c,u,f,M,S,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function x0(r,e,t,n,i,s,o,a){let l;if(e.side===Nn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Ji,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:r}}function ka(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ua),r.getVertexPosition(l,Ia),r.getVertexPosition(c,Na);const u=x0(r,e,t,n,Ua,Ia,Na,Nf);if(u){const f=new W;vi.getBarycoord(Nf,Ua,Ia,Na,f),i&&(u.uv=vi.getInterpolatedAttribute(i,a,l,c,f,new me)),s&&(u.uv1=vi.getInterpolatedAttribute(s,a,l,c,f,new me)),o&&(u.normal=vi.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new W,materialIndex:0};vi.getNormal(Ua,Ia,Na,h.normal),u.face=h,u.barycoord=f}return u}class ls extends Vn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new yi(c,3)),this.setAttribute("normal",new yi(u,3)),this.setAttribute("uv",new yi(f,2));function p(_,g,m,M,S,v,w,A,b,C,y){const x=v/b,L=w/C,N=v/2,I=w/2,z=A/2,B=b+1,k=C+1;let X=0,H=0;const J=new W;for(let D=0;D<k;D++){const ie=D*L-I;for(let he=0;he<B;he++){const ze=he*x-N;J[_]=ze*M,J[g]=ie*S,J[m]=z,c.push(J.x,J.y,J.z),J[_]=0,J[g]=0,J[m]=A>0?1:-1,u.push(J.x,J.y,J.z),f.push(he/b),f.push(1-D/C),X+=1}}for(let D=0;D<C;D++)for(let ie=0;ie<b;ie++){const he=h+ie+B*D,ze=h+ie+B*(D+1),Y=h+(ie+1)+B*(D+1),se=h+(ie+1)+B*D;l.push(he,ze,se),l.push(ze,Y,se),H+=6}a.addGroup(d,H,y),d+=H,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function io(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Tn(r){const e={};for(let t=0;t<r.length;t++){const n=io(r[t]);for(const i in n)e[i]=n[i]}return e}function S0(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wp(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const y0={clone:io,merge:Tn};var M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ht extends Sa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=S0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Xp extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new W,Of=new me,Ff=new me;class Dn extends Xp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,Of,Ff),t.subVectors(Ff,Of)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ms=-90,Ts=1;class b0 extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Dn(Ms,Ts,e,t);i.layers=this.layers,this.add(i);const s=new Dn(Ms,Ts,e,t);s.layers=this.layers,this.add(s);const o=new Dn(Ms,Ts,e,t);o.layers=this.layers,this.add(o);const a=new Dn(Ms,Ts,e,t);a.layers=this.layers,this.add(a);const l=new Dn(Ms,Ts,e,t);l.layers=this.layers,this.add(l);const c=new Dn(Ms,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Al)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Rh extends gn{constructor(e=[],t=eo,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class E0 extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Rh(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ls(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:_r});s.uniforms.tEquirect.value=t;const o=new Lt(i,s),a=t.minFilter;return t.minFilter===Xr&&(t.minFilter=In),new b0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class Ci extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w0={type:"move"};class bc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ws extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ba extends Jt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ec=new W,A0=new W,C0=new it;class kr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ec.subVectors(n,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ec),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||C0.getNormalMatrix(e),i=this.coplanarPoint(Ec).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ur=new Yl,za=new W;class qp{constructor(e=new kr,t=new kr,n=new kr,i=new kr,s=new kr,o=new kr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qi){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],f=i[6],h=i[7],d=i[8],p=i[9],_=i[10],g=i[11],m=i[12],M=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-s,h-c,g-d,v-m).normalize(),n[1].setComponents(l+s,h+c,g+d,v+m).normalize(),n[2].setComponents(l+o,h+u,g+p,v+M).normalize(),n[3].setComponents(l-o,h-u,g-p,v-M).normalize(),n[4].setComponents(l-a,h-f,g-_,v-S).normalize(),t===qi)n[5].setComponents(l+a,h+f,g+_,v+S).normalize();else if(t===Al)n[5].setComponents(a,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){return Ur.center.set(0,0,0),Ur.radius=.7071067811865476,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(za.x=i.normal.x>0?e.max.x:e.min.x,za.y=i.normal.y>0?e.max.y:e.min.y,za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yp extends Sa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rl=new W,Pl=new W,kf=new Nt,xo=new kp,Va=new Yl,wc=new W,Bf=new W;class R0 extends Cn{constructor(e=new Vn,t=new Yp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Rl.fromBufferAttribute(t,i-1),Pl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rl.distanceTo(Pl);e.setAttribute("lineDistance",new yi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(i),Va.radius+=s,e.ray.intersectsSphere(Va)===!1)return;kf.copy(i).invert(),xo.copy(e.ray).applyMatrix4(kf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){const m=u.getX(_),M=u.getX(_+1),S=Ha(this,e,xo,l,m,M,_);S&&t.push(S)}if(this.isLineLoop){const _=u.getX(p-1),g=u.getX(d),m=Ha(this,e,xo,l,_,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){const m=Ha(this,e,xo,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Ha(this,e,xo,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ha(r,e,t,n,i,s,o){const a=r.geometry.attributes.position;if(Rl.fromBufferAttribute(a,i),Pl.fromBufferAttribute(a,s),t.distanceSqToSegment(Rl,Pl,wc,Bf)>n)return;wc.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(wc);if(!(c<e.near||c>e.far))return{distance:c,point:Bf.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const zf=new W,Vf=new W;class Hf extends R0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)zf.fromBufferAttribute(t,i),Vf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zf.distanceTo(Vf);e.setAttribute("lineDistance",new yi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Dl extends gn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $p extends gn{constructor(e,t,n=ns,i,s,o,a=Si,l=Si,c,u=ta,f=1){if(u!==ta&&u!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ch(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],h=n[i+1]-u,d=(o-u)/h;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new me:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new W,i=[],s=[],o=[],a=new W,l=new Nt;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ct(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(ct(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ph extends Ii{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class P0 extends Ph{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Dh(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,i(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const Ga=new W,Ac=new Dh,Cc=new Dh,Rc=new Dh;class D0 extends Ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new W){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Ga.subVectors(i[0],i[1]).add(i[0]),c=Ga);const f=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Ga.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ac.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,g),Cc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,g),Rc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Cc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Rc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Ac.calc(l),Cc.calc(l),Rc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new W().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gf(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function L0(r,e){const t=1-r;return t*t*e}function U0(r,e){return 2*(1-r)*r*e}function I0(r,e){return r*r*e}function ko(r,e,t,n){return L0(r,e)+U0(r,t)+I0(r,n)}function N0(r,e){const t=1-r;return t*t*t*e}function O0(r,e){const t=1-r;return 3*t*t*r*e}function F0(r,e){return 3*(1-r)*r*r*e}function k0(r,e){return r*r*r*e}function Bo(r,e,t,n,i){return N0(r,e)+O0(r,t)+F0(r,n)+k0(r,i)}class Zp extends Ii{constructor(e=new me,t=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new me){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Bo(e,i.x,s.x,o.x,a.x),Bo(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class B0 extends Ii{constructor(e=new W,t=new W,n=new W,i=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new W){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Bo(e,i.x,s.x,o.x,a.x),Bo(e,i.y,s.y,o.y,a.y),Bo(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Kp extends Ii{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class z0 extends Ii{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jp extends Ii{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(ko(e,i.x,s.x,o.x),ko(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class V0 extends Ii{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(ko(e,i.x,s.x,o.x),ko(e,i.y,s.y,o.y),ko(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jp extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Gf(a,l.x,c.x,u.x,f.x),Gf(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new me().fromArray(i))}return this}}var Vu=Object.freeze({__proto__:null,ArcCurve:P0,CatmullRomCurve3:D0,CubicBezierCurve:Zp,CubicBezierCurve3:B0,EllipseCurve:Ph,LineCurve:Kp,LineCurve3:z0,QuadraticBezierCurve:Jp,QuadraticBezierCurve3:V0,SplineCurve:jp});class H0 extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Vu[i.type]().fromJSON(i))}return this}}class Wf extends H0{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Kp(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Jp(this.currentPoint.clone(),new me(e,t),new me(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new Zp(this.currentPoint.clone(),new me(e,t),new me(n,i),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new jp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){const c=new Ph(e,t,n,i,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qp extends Wf{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Wf().fromJSON(i))}return this}}function G0(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=em(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=$0(r,e,s,t)),r.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let h=t;h<i;h+=t){const d=r[h],p=r[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return ra(s,o,t,a,l,c,0),o}function em(r,e,t,n,i){let s;if(i===sv(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Xf(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Xf(o/n|0,r[o],r[o+1],s);return s&&ro(s,s.next)&&(oa(s),s=s.next),s}function is(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(ro(t,t.next)||Ut(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ra(r,e,t,n,i,s,o){if(!r)return;!o&&s&&Q0(r,n,i,s);let a=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?X0(r,n,i,s):W0(r)){e.push(l.i,r.i,c.i),oa(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=q0(is(r),e),ra(r,e,t,n,i,s,2)):o===2&&Y0(r,e,t,n,i,s):ra(is(r),e,t,n,i,s,1);break}}}function W0(r){const e=r.prev,t=r,n=r.next;if(Ut(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,s,o),f=Math.min(a,l,c),h=Math.max(i,s,o),d=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Ao(i,a,s,l,o,c,p.x,p.y)&&Ut(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function X0(r,e,t,n){const i=r.prev,s=r,o=r.next;if(Ut(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,u=i.y,f=s.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),_=Math.max(a,l,c),g=Math.max(u,f,h),m=Hu(d,p,e,t,n),M=Hu(_,g,e,t,n);let S=r.prevZ,v=r.nextZ;for(;S&&S.z>=m&&v&&v.z<=M;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&Ao(a,u,l,f,c,h,S.x,S.y)&&Ut(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Ao(a,u,l,f,c,h,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&Ao(a,u,l,f,c,h,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Ao(a,u,l,f,c,h,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function q0(r,e){let t=r;do{const n=t.prev,i=t.next.next;!ro(n,i)&&nm(n,t,t.next,i)&&sa(n,i)&&sa(i,n)&&(e.push(n.i,t.i,i.i),oa(t),oa(t.next),t=r=i),t=t.next}while(t!==r);return is(t)}function Y0(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nv(o,a)){let l=im(o,a);o=is(o,o.next),l=is(l,l.next),ra(o,e,t,n,i,s,0),ra(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function $0(r,e,t,n){const i=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=em(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(tv(c))}i.sort(Z0);for(let s=0;s<i.length;s++)t=K0(i[s],t);return t}function Z0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function K0(r,e){const t=J0(r,e);if(!t)return e;const n=im(t,r);return is(n,n.next),is(t,t.next)}function J0(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,o;if(ro(r,t))return t;do{if(ro(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&tm(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){const f=Math.abs(i-t.y)/(n-t.x);sa(t,r)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&j0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function j0(r,e){return Ut(r.prev,r,e.prev)<0&&Ut(e.next,r,r.next)<0}function Q0(r,e,t,n){let i=r;do i.z===0&&(i.z=Hu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,ev(i)}function ev(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function Hu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function tv(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function tm(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function Ao(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&tm(r,e,t,n,i,s,o,a)}function nv(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!iv(r,e)&&(sa(r,e)&&sa(e,r)&&rv(r,e)&&(Ut(r.prev,r,e.prev)||Ut(r,e.prev,e))||ro(r,e)&&Ut(r.prev,r,r.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ro(r,e){return r.x===e.x&&r.y===e.y}function nm(r,e,t,n){const i=Xa(Ut(r,e,t)),s=Xa(Ut(r,e,n)),o=Xa(Ut(t,n,r)),a=Xa(Ut(t,n,e));return!!(i!==s&&o!==a||i===0&&Wa(r,t,e)||s===0&&Wa(r,n,e)||o===0&&Wa(t,r,n)||a===0&&Wa(t,e,n))}function Wa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Xa(r){return r>0?1:r<0?-1:0}function iv(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&nm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function sa(r,e){return Ut(r.prev,r,r.next)<0?Ut(r,e,r.next)>=0&&Ut(r,r.prev,e)>=0:Ut(r,e,r.prev)<0||Ut(r,r.next,e)<0}function rv(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function im(r,e){const t=Gu(r.i,r.x,r.y),n=Gu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Xf(r,e,t,n){const i=Gu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function oa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Gu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sv(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class ov{static triangulate(e,t,n=2){return G0(e,t,n)}}class Ns{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Ns.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];qf(e),Yf(n,e);let o=e.length;t.forEach(qf);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Yf(n,t[l]);const a=ov.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function qf(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Yf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Lh extends Vn{constructor(e=new Qp([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new yi(i,3)),this.setAttribute("uv",new yi(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:av;let S,v=!1,w,A,b,C;m&&(S=m.getSpacedPoints(u),v=!0,h=!1,w=m.computeFrenetFrames(u,!1),A=new W,b=new W,C=new W),h||(g=0,d=0,p=0,_=0);const y=a.extractPoints(c);let x=y.shape;const L=y.holes;if(!Ns.isClockWise(x)){x=x.reverse();for(let R=0,ue=L.length;R<ue;R++){const te=L[R];Ns.isClockWise(te)&&(L[R]=te.reverse())}}function I(R){const te=10000000000000001e-36;let O=R[0];for(let j=1;j<=R.length;j++){const Te=j%R.length,le=R[Te],fe=le.x-O.x,Xe=le.y-O.y,P=fe*fe+Xe*Xe,T=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(O.x),Math.abs(O.y)),G=te*T*T;if(P<=G){R.splice(Te,1),j--;continue}O=le}}I(x),L.forEach(I);const z=L.length,B=x;for(let R=0;R<z;R++){const ue=L[R];x=x.concat(ue)}function k(R,ue,te){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(ue,te)}const X=x.length;function H(R,ue,te){let O,j,Te;const le=R.x-ue.x,fe=R.y-ue.y,Xe=te.x-R.x,P=te.y-R.y,T=le*le+fe*fe,G=le*P-fe*Xe;if(Math.abs(G)>Number.EPSILON){const Z=Math.sqrt(T),Q=Math.sqrt(Xe*Xe+P*P),K=ue.x-fe/Z,Ce=ue.y+le/Z,de=te.x-P/Q,Le=te.y+Xe/Q,ge=((de-K)*P-(Le-Ce)*Xe)/(le*P-fe*Xe);O=K+le*ge-R.x,j=Ce+fe*ge-R.y;const re=O*O+j*j;if(re<=2)return new me(O,j);Te=Math.sqrt(re/2)}else{let Z=!1;le>Number.EPSILON?Xe>Number.EPSILON&&(Z=!0):le<-Number.EPSILON?Xe<-Number.EPSILON&&(Z=!0):Math.sign(fe)===Math.sign(P)&&(Z=!0),Z?(O=-fe,j=le,Te=Math.sqrt(T)):(O=le,j=fe,Te=Math.sqrt(T/2))}return new me(O/Te,j/Te)}const J=[];for(let R=0,ue=B.length,te=ue-1,O=R+1;R<ue;R++,te++,O++)te===ue&&(te=0),O===ue&&(O=0),J[R]=H(B[R],B[te],B[O]);const D=[];let ie,he=J.concat();for(let R=0,ue=z;R<ue;R++){const te=L[R];ie=[];for(let O=0,j=te.length,Te=j-1,le=O+1;O<j;O++,Te++,le++)Te===j&&(Te=0),le===j&&(le=0),ie[O]=H(te[O],te[Te],te[le]);D.push(ie),he=he.concat(ie)}let ze;if(g===0)ze=Ns.triangulateShape(B,L);else{const R=[],ue=[];for(let te=0;te<g;te++){const O=te/g,j=d*Math.cos(O*Math.PI/2),Te=p*Math.sin(O*Math.PI/2)+_;for(let le=0,fe=B.length;le<fe;le++){const Xe=k(B[le],J[le],Te);Ve(Xe.x,Xe.y,-j),O===0&&R.push(Xe)}for(let le=0,fe=z;le<fe;le++){const Xe=L[le];ie=D[le];const P=[];for(let T=0,G=Xe.length;T<G;T++){const Z=k(Xe[T],ie[T],Te);Ve(Z.x,Z.y,-j),O===0&&P.push(Z)}O===0&&ue.push(P)}}ze=Ns.triangulateShape(R,ue)}const Y=ze.length,se=p+_;for(let R=0;R<X;R++){const ue=h?k(x[R],he[R],se):x[R];v?(b.copy(w.normals[0]).multiplyScalar(ue.x),A.copy(w.binormals[0]).multiplyScalar(ue.y),C.copy(S[0]).add(b).add(A),Ve(C.x,C.y,C.z)):Ve(ue.x,ue.y,0)}for(let R=1;R<=u;R++)for(let ue=0;ue<X;ue++){const te=h?k(x[ue],he[ue],se):x[ue];v?(b.copy(w.normals[R]).multiplyScalar(te.x),A.copy(w.binormals[R]).multiplyScalar(te.y),C.copy(S[R]).add(b).add(A),Ve(C.x,C.y,C.z)):Ve(te.x,te.y,f/u*R)}for(let R=g-1;R>=0;R--){const ue=R/g,te=d*Math.cos(ue*Math.PI/2),O=p*Math.sin(ue*Math.PI/2)+_;for(let j=0,Te=B.length;j<Te;j++){const le=k(B[j],J[j],O);Ve(le.x,le.y,f+te)}for(let j=0,Te=L.length;j<Te;j++){const le=L[j];ie=D[j];for(let fe=0,Xe=le.length;fe<Xe;fe++){const P=k(le[fe],ie[fe],O);v?Ve(P.x,P.y+S[u-1].y,S[u-1].x+te):Ve(P.x,P.y,f+te)}}}xe(),ce();function xe(){const R=i.length/3;if(h){let ue=0,te=X*ue;for(let O=0;O<Y;O++){const j=ze[O];Oe(j[2]+te,j[1]+te,j[0]+te)}ue=u+g*2,te=X*ue;for(let O=0;O<Y;O++){const j=ze[O];Oe(j[0]+te,j[1]+te,j[2]+te)}}else{for(let ue=0;ue<Y;ue++){const te=ze[ue];Oe(te[2],te[1],te[0])}for(let ue=0;ue<Y;ue++){const te=ze[ue];Oe(te[0]+X*u,te[1]+X*u,te[2]+X*u)}}n.addGroup(R,i.length/3-R,0)}function ce(){const R=i.length/3;let ue=0;Ae(B,ue),ue+=B.length;for(let te=0,O=L.length;te<O;te++){const j=L[te];Ae(j,ue),ue+=j.length}n.addGroup(R,i.length/3-R,1)}function Ae(R,ue){let te=R.length;for(;--te>=0;){const O=te;let j=te-1;j<0&&(j=R.length-1);for(let Te=0,le=u+g*2;Te<le;Te++){const fe=X*Te,Xe=X*(Te+1),P=ue+O+fe,T=ue+j+fe,G=ue+j+Xe,Z=ue+O+Xe;tt(P,T,G,Z)}}}function Ve(R,ue,te){l.push(R),l.push(ue),l.push(te)}function Oe(R,ue,te){Ke(R),Ke(ue),Ke(te);const O=i.length/3,j=M.generateTopUV(n,i,O-3,O-2,O-1);Me(j[0]),Me(j[1]),Me(j[2])}function tt(R,ue,te,O){Ke(R),Ke(ue),Ke(O),Ke(ue),Ke(te),Ke(O);const j=i.length/3,Te=M.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);Me(Te[0]),Me(Te[1]),Me(Te[3]),Me(Te[1]),Me(Te[2]),Me(Te[3])}function Ke(R){i.push(l[R*3+0]),i.push(l[R*3+1]),i.push(l[R*3+2])}function Me(R){s.push(R.x),s.push(R.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lv(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Vu[i.type]().fromJSON(i)),new Lh(n,e.options)}}const av={generateTopUV:function(r,e,t,n,i){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new me(s,o),new me(a,l),new me(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],d=e[i*3+1],p=e[i*3+2],_=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(h,1-p),new me(_,1-m)]:[new me(a,1-l),new me(u,1-f),new me(d,1-p),new me(g,1-m)]}};function lv(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class er extends Vn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){const M=m*h-o;for(let S=0;S<c;S++){const v=S*f-s;p.push(v,-M,0),_.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){const S=M+c*m,v=M+c*(m+1),w=M+1+c*(m+1),A=M+1+c*m;d.push(S,v,A),d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new yi(p,3)),this.setAttribute("normal",new yi(_,3)),this.setAttribute("uv",new yi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.widthSegments,e.heightSegments)}}class cv extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class uv extends Sa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hv extends Sa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $l extends Xp{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class fv extends Vn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class dv extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class pv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$f(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=$f();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function $f(){return performance.now()}function Zf(r,e,t,n){const i=mv(n);switch(t){case Pp:return r*e;case Lp:return r*e/i.components*i.byteLength;case bh:return r*e/i.components*i.byteLength;case Up:return r*e*2/i.components*i.byteLength;case Eh:return r*e*2/i.components*i.byteLength;case Dp:return r*e*3/i.components*i.byteLength;case xi:return r*e*4/i.components*i.byteLength;case wh:return r*e*4/i.components*i.byteLength;case hl:case fl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case dl:case pl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gu:case vu:return Math.max(r,16)*Math.max(e,8)/4;case mu:case _u:return Math.max(r,8)*Math.max(e,8)/2;case xu:case Su:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case yu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case bu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case wu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Au:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Pu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Du:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Iu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ml:case Ou:case Fu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ip:case ku:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Bu:case zu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mv(r){switch(r){case ji:case Ap:return{byteLength:1,components:1};case Qo:case Cp:case Ar:return{byteLength:2,components:1};case Mh:case Th:return{byteLength:2,components:4};case ns:case yh:case Xi:return{byteLength:4,components:1};case Rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rm(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function gv(r){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(r.bindBuffer(c,a),f.length===0)r.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){const p=f[h],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){const _=f[d];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var _v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ev=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ov=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",$v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,eS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,nS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,oS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,uS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_S=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,TS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ES=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,PS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,DS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,US=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,NS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,FS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,VS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,XS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$S=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ZS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:_v,alphahash_pars_fragment:vv,alphamap_fragment:xv,alphamap_pars_fragment:Sv,alphatest_fragment:yv,alphatest_pars_fragment:Mv,aomap_fragment:Tv,aomap_pars_fragment:bv,batching_pars_vertex:Ev,batching_vertex:wv,begin_vertex:Av,beginnormal_vertex:Cv,bsdfs:Rv,iridescence_fragment:Pv,bumpmap_pars_fragment:Dv,clipping_planes_fragment:Lv,clipping_planes_pars_fragment:Uv,clipping_planes_pars_vertex:Iv,clipping_planes_vertex:Nv,color_fragment:Ov,color_pars_fragment:Fv,color_pars_vertex:kv,color_vertex:Bv,common:zv,cube_uv_reflection_fragment:Vv,defaultnormal_vertex:Hv,displacementmap_pars_vertex:Gv,displacementmap_vertex:Wv,emissivemap_fragment:Xv,emissivemap_pars_fragment:qv,colorspace_fragment:Yv,colorspace_pars_fragment:$v,envmap_fragment:Zv,envmap_common_pars_fragment:Kv,envmap_pars_fragment:Jv,envmap_pars_vertex:jv,envmap_physical_pars_fragment:cx,envmap_vertex:Qv,fog_vertex:ex,fog_pars_vertex:tx,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:rx,lightmap_pars_fragment:sx,lights_lambert_fragment:ox,lights_lambert_pars_fragment:ax,lights_pars_begin:lx,lights_toon_fragment:ux,lights_toon_pars_fragment:hx,lights_phong_fragment:fx,lights_phong_pars_fragment:dx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:_x,lights_fragment_end:vx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:Sx,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:Mx,map_fragment:Tx,map_pars_fragment:bx,map_particle_fragment:Ex,map_particle_pars_fragment:wx,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Rx,morphcolor_vertex:Px,morphnormal_vertex:Dx,morphtarget_pars_vertex:Lx,morphtarget_vertex:Ux,normal_fragment_begin:Ix,normal_fragment_maps:Nx,normal_pars_fragment:Ox,normal_pars_vertex:Fx,normal_vertex:kx,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:Vx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Gx,opaque_fragment:Wx,packing:Xx,premultiplied_alpha_fragment:qx,project_vertex:Yx,dithering_fragment:$x,dithering_pars_fragment:Zx,roughnessmap_fragment:Kx,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:Qx,shadowmap_vertex:eS,shadowmask_pars_fragment:tS,skinbase_vertex:nS,skinning_pars_vertex:iS,skinning_vertex:rS,skinnormal_vertex:sS,specularmap_fragment:oS,specularmap_pars_fragment:aS,tonemapping_fragment:lS,tonemapping_pars_fragment:cS,transmission_fragment:uS,transmission_pars_fragment:hS,uv_pars_fragment:fS,uv_pars_vertex:dS,uv_vertex:pS,worldpos_vertex:mS,background_vert:gS,background_frag:_S,backgroundCube_vert:vS,backgroundCube_frag:xS,cube_vert:SS,cube_frag:yS,depth_vert:MS,depth_frag:TS,distanceRGBA_vert:bS,distanceRGBA_frag:ES,equirect_vert:wS,equirect_frag:AS,linedashed_vert:CS,linedashed_frag:RS,meshbasic_vert:PS,meshbasic_frag:DS,meshlambert_vert:LS,meshlambert_frag:US,meshmatcap_vert:IS,meshmatcap_frag:NS,meshnormal_vert:OS,meshnormal_frag:FS,meshphong_vert:kS,meshphong_frag:BS,meshphysical_vert:zS,meshphysical_frag:VS,meshtoon_vert:HS,meshtoon_frag:GS,points_vert:WS,points_frag:XS,shadow_vert:qS,shadow_frag:YS,sprite_vert:$S,sprite_frag:ZS},we={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ei={basic:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ht(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Tn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Tn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ht(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Tn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Tn([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Tn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Tn([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Tn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Tn([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Tn([we.common,we.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Tn([we.lights,we.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ei.physical={uniforms:Tn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const qa={r:0,b:0,g:0},Ir=new Li,KS=new Nt;function JS(r,e,t,n,i,s,o){const a=new ht(0);let l=s===!0?0:1,c,u,f=null,h=0,d=null;function p(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function _(S){let v=!1;const w=p(S);w===null?m(a,l):w&&w.isColor&&(m(w,1),v=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(S,v){const w=p(v);w&&(w.isCubeTexture||w.mapping===ql)?(u===void 0&&(u=new Lt(new ls(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:io(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ir.copy(v.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(KS.makeRotationFromEuler(Ir)),u.material.toneMapped=dt.getTransfer(w.colorSpace)!==St,(f!==w||h!==w.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,f=w,h=w.version,d=r.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Lt(new er(2,2),new Ht({name:"BackgroundMaterial",uniforms:io(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=dt.getTransfer(w.colorSpace)!==St,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||h!==w.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,f=w,h=w.version,d=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,v){S.getRGB(qa,Wp(r)),n.buffers.color.setClear(qa.r,qa.g,qa.b,v,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:_,addToRenderList:g,dispose:M}}function jS(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null);let s=i,o=!1;function a(x,L,N,I,z){let B=!1;const k=f(I,N,L);s!==k&&(s=k,c(s.object)),B=d(x,I,N,z),B&&p(x,I,N,z),z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(x,L,N,I),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return r.createVertexArray()}function c(x){return r.bindVertexArray(x)}function u(x){return r.deleteVertexArray(x)}function f(x,L,N){const I=N.wireframe===!0;let z=n[x.id];z===void 0&&(z={},n[x.id]=z);let B=z[L.id];B===void 0&&(B={},z[L.id]=B);let k=B[I];return k===void 0&&(k=h(l()),B[I]=k),k}function h(x){const L=[],N=[],I=[];for(let z=0;z<t;z++)L[z]=0,N[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:I,object:x,attributes:{},index:null}}function d(x,L,N,I){const z=s.attributes,B=L.attributes;let k=0;const X=N.getAttributes();for(const H in X)if(X[H].location>=0){const D=z[H];let ie=B[H];if(ie===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor)),D===void 0||D.attribute!==ie||ie&&D.data!==ie.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function p(x,L,N,I){const z={},B=L.attributes;let k=0;const X=N.getAttributes();for(const H in X)if(X[H].location>=0){let D=B[H];D===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(D=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(D=x.instanceColor));const ie={};ie.attribute=D,D&&D.data&&(ie.data=D.data),z[H]=ie,k++}s.attributes=z,s.attributesNum=k,s.index=I}function _(){const x=s.newAttributes;for(let L=0,N=x.length;L<N;L++)x[L]=0}function g(x){m(x,0)}function m(x,L){const N=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;N[x]=1,I[x]===0&&(r.enableVertexAttribArray(x),I[x]=1),z[x]!==L&&(r.vertexAttribDivisor(x,L),z[x]=L)}function M(){const x=s.newAttributes,L=s.enabledAttributes;for(let N=0,I=L.length;N<I;N++)L[N]!==x[N]&&(r.disableVertexAttribArray(N),L[N]=0)}function S(x,L,N,I,z,B,k){k===!0?r.vertexAttribIPointer(x,L,N,z,B):r.vertexAttribPointer(x,L,N,I,z,B)}function v(x,L,N,I){_();const z=I.attributes,B=N.getAttributes(),k=L.defaultAttributeValues;for(const X in B){const H=B[X];if(H.location>=0){let J=z[X];if(J===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(J=x.instanceColor)),J!==void 0){const D=J.normalized,ie=J.itemSize,he=e.get(J);if(he===void 0)continue;const ze=he.buffer,Y=he.type,se=he.bytesPerElement,xe=Y===r.INT||Y===r.UNSIGNED_INT||J.gpuType===yh;if(J.isInterleavedBufferAttribute){const ce=J.data,Ae=ce.stride,Ve=J.offset;if(ce.isInstancedInterleavedBuffer){for(let Oe=0;Oe<H.locationSize;Oe++)m(H.location+Oe,ce.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<H.locationSize;Oe++)g(H.location+Oe);r.bindBuffer(r.ARRAY_BUFFER,ze);for(let Oe=0;Oe<H.locationSize;Oe++)S(H.location+Oe,ie/H.locationSize,Y,D,Ae*se,(Ve+ie/H.locationSize*Oe)*se,xe)}else{if(J.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce,J.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ce=0;ce<H.locationSize;ce++)g(H.location+ce);r.bindBuffer(r.ARRAY_BUFFER,ze);for(let ce=0;ce<H.locationSize;ce++)S(H.location+ce,ie/H.locationSize,Y,D,ie*se,ie/H.locationSize*ce*se,xe)}}else if(k!==void 0){const D=k[X];if(D!==void 0)switch(D.length){case 2:r.vertexAttrib2fv(H.location,D);break;case 3:r.vertexAttrib3fv(H.location,D);break;case 4:r.vertexAttrib4fv(H.location,D);break;default:r.vertexAttrib1fv(H.location,D)}}}}M()}function w(){C();for(const x in n){const L=n[x];for(const N in L){const I=L[N];for(const z in I)u(I[z].object),delete I[z];delete L[N]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const N in L){const I=L[N];for(const z in I)u(I[z].object),delete I[z];delete L[N]}delete n[x.id]}function b(x){for(const L in n){const N=n[L];if(N[x.id]===void 0)continue;const I=N[x.id];for(const z in I)u(I[z].object),delete I[z];delete N[x.id]}}function C(){y(),o=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function QS(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(r.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let p=0;p<f;p++)d+=u[p];t.update(d,n,1)}function l(c,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=u[_]*h[_];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ey(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==xi&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const C=b===Ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ji&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Xi&&!C)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function ty(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new kr,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=r.get(f);if(!i||p===null||p.length===0||s&&!g)s?u(null):c();else{const M=s?0:n,S=M*4;let v=m.clippingState||null;l.value=v,v=u(p,h,S,d);for(let w=0;w!==S;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=d+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=d;S!==_;++S,v+=4)o.copy(f[S]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function ny(r){let e=new WeakMap;function t(o,a){return a===du?o.mapping=eo:a===pu&&(o.mapping=to),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===du||a===pu)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new E0(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Os=4,Kf=[.125,.215,.35,.446,.526,.582],Wr=20,Pc=new $l,Jf=new ht;let Dc=null,Lc=0,Uc=0,Ic=!1;const Br=(1+Math.sqrt(5))/2,bs=1/Br,jf=[new W(-Br,bs,0),new W(Br,bs,0),new W(-bs,0,Br),new W(bs,0,Br),new W(0,Br,-bs),new W(0,Br,bs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],iy=new W;class Qf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:o=256,position:a=iy}=s;Dc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Lc,Uc),this._renderer.xr.enabled=Ic,e.scissorTest=!1,Ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===eo||e.mapping===to?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Ar,format:xi,colorSpace:no,depthBuffer:!1},i=ed(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ry(s)),this._blurMaterial=sy(s,e,t)}return i}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Pc)}_sceneToCubeUV(e,t,n,i,s){const l=new Dn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Jf),f.toneMapping=vr,f.autoClear=!1;const p=new Vp({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),_=new Lt(new ls,p);let g=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(Jf),g=!0);for(let M=0;M<6;M++){const S=M%3;S===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):S===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));const v=this._cubeSize;Ya(i,S*v,M>2?v:0,v,v),f.setRenderTarget(i),g&&f.render(_,l),f.render(e,l)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===eo||e.mapping===to;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=td());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ya(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Pc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jf[(i-s-1)%jf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Lt(this._lodPlanes[i],c),h=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Wr-1),_=s/p,g=isFinite(s)?1+Math.floor(u*_):Wr;g>Wr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Wr}`);const m=[];let M=0;for(let b=0;b<Wr;++b){const C=b/_,y=Math.exp(-C*C/2);m.push(y),b===0?M+=y:b<g&&(M+=2*y)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=p,h.mipInt.value=S-n;const v=this._sizeLods[i],w=3*v*(i>S-Os?i-S+Os:0),A=4*(this._cubeSize-v);Ya(t,w,A,3*v,2*v),l.setRenderTarget(t),l.render(f,Pc)}}function ry(r){const e=[],t=[],n=[];let i=r;const s=r-Os+1+Kf.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Os?l=Kf[o-r+Os-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,p=6,_=3,g=2,m=1,M=new Float32Array(_*p*d),S=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let A=0;A<d;A++){const b=A%3*2/3-1,C=A>2?0:-1,y=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];M.set(y,_*p*A),S.set(h,g*p*A);const x=[A,A,A,A,A,A];v.set(x,m*p*A)}const w=new Vn;w.setAttribute("position",new Jt(M,_)),w.setAttribute("uv",new Jt(S,g)),w.setAttribute("faceIndex",new Jt(v,m)),e.push(w),i>Os&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ed(r,e,t){const n=new Qi(r,e,t);return n.texture.mapping=ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ya(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function sy(r,e,t){const n=new Float32Array(Wr),i=new W(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function td(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function nd(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Uh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function oy(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===du||l===pu,u=l===eo||l===to;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Qf(r)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Qf(r)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ay(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ly(r,e,t,n){const i={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete i[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const d in h)e.update(h[d],r.ARRAY_BUFFER)}function c(f){const h=[],d=f.index,p=f.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let S=0,v=M.length;S<v;S+=3){const w=M[S+0],A=M[S+1],b=M[S+2];h.push(w,A,A,b,b,w)}}else if(p!==void 0){const M=p.array;_=p.version;for(let S=0,v=M.length/3-1;S<v;S+=3){const w=S+0,A=S+1,b=S+2;h.push(w,A,A,b,b,w)}}else return;const g=new(Op(h)?Gp:Hp)(h,1);g.version=_;const m=s.get(f);m&&e.remove(m),s.set(f,g)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function cy(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){r.drawElements(n,d,s,h*o),t.update(d,n,1)}function c(h,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,h*o,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function f(h,d,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,_,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*_[M];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function uy(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hy(r,e,t){const n=new WeakMap,i=new zt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let y=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const A=new Float32Array(v*w*4*f),b=new Fp(A,v,w,f);b.type=Xi,b.needsUpdate=!0;const C=S*4;for(let x=0;x<f;x++){const L=g[x],N=m[x],I=M[x],z=v*w*4*x;for(let B=0;B<L.count;B++){const k=B*C;d===!0&&(i.fromBufferAttribute(L,B),A[z+k+0]=i.x,A[z+k+1]=i.y,A[z+k+2]=i.z,A[z+k+3]=0),p===!0&&(i.fromBufferAttribute(N,B),A[z+k+4]=i.x,A[z+k+5]=i.y,A[z+k+6]=i.z,A[z+k+7]=0),_===!0&&(i.fromBufferAttribute(I,B),A[z+k+8]=i.x,A[z+k+9]=i.y,A[z+k+10]=i.z,A[z+k+11]=I.itemSize===4?i.w:1)}}h={count:f,texture:b,size:new me(v,w)},n.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function fy(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=e.get(l,u);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return f}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const sm=new gn,id=new $p(1,1),om=new Fp,am=new l0,lm=new Rh,rd=[],sd=[],od=new Float32Array(16),ad=new Float32Array(9),ld=new Float32Array(4);function fo(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=rd[i];if(s===void 0&&(s=new Float32Array(i),rd[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function jt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Qt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Zl(r,e){let t=sd[e];t===void 0&&(t=new Int32Array(e),sd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function dy(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function py(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2fv(this.addr,e),Qt(t,e)}}function my(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;r.uniform3fv(this.addr,e),Qt(t,e)}}function gy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4fv(this.addr,e),Qt(t,e)}}function _y(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;ld.set(n),r.uniformMatrix2fv(this.addr,!1,ld),Qt(t,n)}}function vy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;ad.set(n),r.uniformMatrix3fv(this.addr,!1,ad),Qt(t,n)}}function xy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;od.set(n),r.uniformMatrix4fv(this.addr,!1,od),Qt(t,n)}}function Sy(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function yy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2iv(this.addr,e),Qt(t,e)}}function My(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3iv(this.addr,e),Qt(t,e)}}function Ty(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4iv(this.addr,e),Qt(t,e)}}function by(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ey(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2uiv(this.addr,e),Qt(t,e)}}function wy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3uiv(this.addr,e),Qt(t,e)}}function Ay(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4uiv(this.addr,e),Qt(t,e)}}function Cy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(id.compareFunction=Np,s=id):s=sm,t.setTexture2D(e||s,i)}function Ry(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||am,i)}function Py(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||lm,i)}function Dy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||om,i)}function Ly(r){switch(r){case 5126:return dy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return _y;case 35675:return vy;case 35676:return xy;case 5124:case 35670:return Sy;case 35667:case 35671:return yy;case 35668:case 35672:return My;case 35669:case 35673:return Ty;case 5125:return by;case 36294:return Ey;case 36295:return wy;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Dy}}function Uy(r,e){r.uniform1fv(this.addr,e)}function Iy(r,e){const t=fo(e,this.size,2);r.uniform2fv(this.addr,t)}function Ny(r,e){const t=fo(e,this.size,3);r.uniform3fv(this.addr,t)}function Oy(r,e){const t=fo(e,this.size,4);r.uniform4fv(this.addr,t)}function Fy(r,e){const t=fo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ky(r,e){const t=fo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function By(r,e){const t=fo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function zy(r,e){r.uniform1iv(this.addr,e)}function Vy(r,e){r.uniform2iv(this.addr,e)}function Hy(r,e){r.uniform3iv(this.addr,e)}function Gy(r,e){r.uniform4iv(this.addr,e)}function Wy(r,e){r.uniform1uiv(this.addr,e)}function Xy(r,e){r.uniform2uiv(this.addr,e)}function qy(r,e){r.uniform3uiv(this.addr,e)}function Yy(r,e){r.uniform4uiv(this.addr,e)}function $y(r,e,t){const n=this.cache,i=e.length,s=Zl(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||sm,s[o])}function Zy(r,e,t){const n=this.cache,i=e.length,s=Zl(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||am,s[o])}function Ky(r,e,t){const n=this.cache,i=e.length,s=Zl(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||lm,s[o])}function Jy(r,e,t){const n=this.cache,i=e.length,s=Zl(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||om,s[o])}function jy(r){switch(r){case 5126:return Uy;case 35664:return Iy;case 35665:return Ny;case 35666:return Oy;case 35674:return Fy;case 35675:return ky;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return Vy;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Jy}}class Qy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ly(t.type)}}class eM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}}class tM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const Nc=/(\w+)(\])?(\[|\.)?/g;function cd(r,e){r.seq.push(e),r.map[e.id]=e}function nM(r,e,t){const n=r.name,i=n.length;for(Nc.lastIndex=0;;){const s=Nc.exec(n),o=Nc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cd(t,c===void 0?new Qy(a,r,e):new eM(a,r,e));break}else{let f=t.map[a];f===void 0&&(f=new tM(a),cd(t,f)),t=f}}}class gl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);nM(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function ud(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const iM=37297;let rM=0;function sM(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const hd=new it;function oM(r){dt._getMatrix(hd,dt.workingColorSpace,r);const e=`mat3( ${hd.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(r)){case wl:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function fd(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+sM(r.getShaderSource(e),o)}else return i}function aM(r,e){const t=oM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lM(r,e){let t;switch(e){case v_:t="Linear";break;case x_:t="Reinhard";break;case S_:t="Cineon";break;case y_:t="ACESFilmic";break;case T_:t="AgX";break;case b_:t="Neutral";break;case M_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $a=new W;function cM(){dt.getLuminanceCoefficients($a);const r=$a.x.toFixed(4),e=$a.y.toFixed(4),t=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function hM(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fM(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Co(r){return r!==""}function dd(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(r){return r.replace(dM,mM)}const pM=new Map;function mM(r,e){let t=rt[e];if(t===void 0){const n=pM.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wu(t)}const gM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(r){return r.replace(gM,_M)}function _M(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function gd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Jg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function xM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case eo:case to:e="ENVMAP_TYPE_CUBE";break;case ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function SM(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case to:e="ENVMAP_MODE_REFRACTION";break}return e}function yM(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ep:e="ENVMAP_BLENDING_MULTIPLY";break;case g_:e="ENVMAP_BLENDING_MIX";break;case __:e="ENVMAP_BLENDING_ADD";break}return e}function MM(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function TM(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=vM(t),c=xM(t),u=SM(t),f=yM(t),h=MM(t),d=uM(t),p=hM(s),_=i.createProgram();let g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(g=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vr?"#define TONE_MAPPING":"",t.toneMapping!==vr?rt.tonemapping_pars_fragment:"",t.toneMapping!==vr?lM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,aM("linearToOutputTexel",t.outputColorSpace),cM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=Wu(o),o=dd(o,t),o=pd(o,t),a=Wu(a),a=dd(a,t),a=pd(a,t),o=md(o),a=md(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=M+g+o,v=M+m+a,w=ud(i,i.VERTEX_SHADER,S),A=ud(i,i.FRAGMENT_SHADER,v);i.attachShader(_,w),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function b(L){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),I=i.getShaderInfoLog(w).trim(),z=i.getShaderInfoLog(A).trim();let B=!0,k=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,w,A);else{const X=fd(i,w,"vertex"),H=fd(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+X+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||z==="")&&(k=!1);k&&(L.diagnostics={runnable:B,programLog:N,vertexShader:{log:I,prefix:g},fragmentShader:{log:z,prefix:m}})}i.deleteShader(w),i.deleteShader(A),C=new gl(i,_),y=fM(i,_)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,iM)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let bM=0;class EM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new wM(e),t.set(e,n)),n}}class wM{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}}function AM(r,e,t,n,i,s,o){const a=new Bp,l=new EM,c=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,x,L,N,I){const z=N.fog,B=I.geometry,k=y.isMeshStandardMaterial?N.environment:null,X=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),H=X&&X.mapping===ql?X.image.height:null,J=p[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const D=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=D!==void 0?D.length:0;let he=0;B.morphAttributes.position!==void 0&&(he=1),B.morphAttributes.normal!==void 0&&(he=2),B.morphAttributes.color!==void 0&&(he=3);let ze,Y,se,xe;if(J){const Re=Ei[J];ze=Re.vertexShader,Y=Re.fragmentShader}else ze=y.vertexShader,Y=y.fragmentShader,l.update(y),se=l.getVertexShaderID(y),xe=l.getFragmentShaderID(y);const ce=r.getRenderTarget(),Ae=r.state.buffers.depth.getReversed(),Ve=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,tt=!!y.map,Ke=!!y.matcap,Me=!!X,R=!!y.aoMap,ue=!!y.lightMap,te=!!y.bumpMap,O=!!y.normalMap,j=!!y.displacementMap,Te=!!y.emissiveMap,le=!!y.metalnessMap,fe=!!y.roughnessMap,Xe=y.anisotropy>0,P=y.clearcoat>0,T=y.dispersion>0,G=y.iridescence>0,Z=y.sheen>0,Q=y.transmission>0,K=Xe&&!!y.anisotropyMap,Ce=P&&!!y.clearcoatMap,de=P&&!!y.clearcoatNormalMap,Le=P&&!!y.clearcoatRoughnessMap,ge=G&&!!y.iridescenceMap,re=G&&!!y.iridescenceThicknessMap,be=Z&&!!y.sheenColorMap,We=Z&&!!y.sheenRoughnessMap,Ge=!!y.specularMap,pe=!!y.specularColorMap,Ye=!!y.specularIntensityMap,U=Q&&!!y.transmissionMap,_e=Q&&!!y.thicknessMap,ne=!!y.gradientMap,Ee=!!y.alphaMap,oe=y.alphaTest>0,ee=!!y.alphaHash,De=!!y.extensions;let qe=vr;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(qe=r.toneMapping);const pt={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:ze,fragmentShader:Y,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:xe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&I.instanceColor!==null,instancingMorph:Ve&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:no,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:Ke,envMap:Me,envMapMode:Me&&X.mapping,envMapCubeUVHeight:H,aoMap:R,lightMap:ue,bumpMap:te,normalMap:O,displacementMap:h&&j,emissiveMap:Te,normalMapObjectSpace:O&&y.normalMapType===R_,normalMapTangentSpace:O&&y.normalMapType===C_,metalnessMap:le,roughnessMap:fe,anisotropy:Xe,anisotropyMap:K,clearcoat:P,clearcoatMap:Ce,clearcoatNormalMap:de,clearcoatRoughnessMap:Le,dispersion:T,iridescence:G,iridescenceMap:ge,iridescenceThicknessMap:re,sheen:Z,sheenColorMap:be,sheenRoughnessMap:We,specularMap:Ge,specularColorMap:pe,specularIntensityMap:Ye,transmission:Q,transmissionMap:U,thicknessMap:_e,gradientMap:ne,opaque:y.transparent===!1&&y.blending===Vs&&y.alphaToCoverage===!1,alphaMap:Ee,alphaTest:oe,alphaHash:ee,combine:y.combine,mapUv:tt&&_(y.map.channel),aoMapUv:R&&_(y.aoMap.channel),lightMapUv:ue&&_(y.lightMap.channel),bumpMapUv:te&&_(y.bumpMap.channel),normalMapUv:O&&_(y.normalMap.channel),displacementMapUv:j&&_(y.displacementMap.channel),emissiveMapUv:Te&&_(y.emissiveMap.channel),metalnessMapUv:le&&_(y.metalnessMap.channel),roughnessMapUv:fe&&_(y.roughnessMap.channel),anisotropyMapUv:K&&_(y.anisotropyMap.channel),clearcoatMapUv:Ce&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(y.sheenRoughnessMap.channel),specularMapUv:Ge&&_(y.specularMap.channel),specularColorMapUv:pe&&_(y.specularColorMap.channel),specularIntensityMapUv:Ye&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:_e&&_(y.thicknessMap.channel),alphaMapUv:Ee&&_(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(O||Xe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(tt||Ee),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ae,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:he,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:qe,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ln,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:De&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&y.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function m(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)x.push(L),x.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(M(x,y),S(x,y),x.push(r.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function M(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function S(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const x=p[y.type];let L;if(x){const N=Ei[x];L=y0.clone(N.uniforms)}else L=y.uniforms;return L}function w(y,x){let L;for(let N=0,I=u.length;N<I;N++){const z=u[N];if(z.cacheKey===x){L=z,++L.usedTimes;break}}return L===void 0&&(L=new TM(r,x,y,s),u.push(L)),L}function A(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function b(y){l.remove(y)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:b,programs:u,dispose:C}}function CM(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function RM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function _d(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function vd(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,d,p,_,g){let m=r[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:p,renderOrder:f.renderOrder,z:_,group:g},r[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=_,m.group=g),e++,m}function a(f,h,d,p,_,g){const m=o(f,h,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(f,h,d,p,_,g){const m=o(f,h,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(f,h){t.length>1&&t.sort(f||RM),n.length>1&&n.sort(h||_d),i.length>1&&i.sort(h||_d)}function u(){for(let f=e,h=r.length;f<h;f++){const d=r[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function PM(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new vd,r.set(n,[o])):i>=s.length?(o=new vd,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function DM(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new ht};break;case"SpotLight":t={position:new W,direction:new W,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new W,halfWidth:new W,halfHeight:new W};break}return r[e.id]=t,t}}}function LM(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let UM=0;function IM(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function NM(r){const e=new DM,t=LM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const i=new W,s=new Nt,o=new Nt;function a(c){let u=0,f=0,h=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,M=0,S=0,v=0,w=0,A=0,b=0;c.sort(IM);for(let y=0,x=c.length;y<x;y++){const L=c[y],N=L.color,I=L.intensity,z=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*I,f+=N.g*I,h+=N.b*I;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],I);b++}else if(L.isDirectionalLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=L.shadow.matrix,M++}n.directional[d]=k,d++}else if(L.isSpotLight){const k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(N).multiplyScalar(I),k.distance=z,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[_]=k;const X=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,X.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[_]=X.matrix,L.castShadow){const H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=B,v++}_++}else if(L.isRectAreaLight){const k=e.get(L);k.color.copy(N).multiplyScalar(I),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=k,g++}else if(L.isPointLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=k,p++}else if(L.isHemisphereLight){const k=e.get(L);k.skyColor.copy(L.color).multiplyScalar(I),k.groundColor.copy(L.groundColor).multiplyScalar(I),n.hemi[m]=k,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,C.directionalLength=d,C.pointLength=p,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=b,n.version=UM++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0;const g=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const S=c[m];if(S.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(S.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function xd(r){const e=new NM(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function OM(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new xd(r),e.set(i,[a])):s>=o.length?(a=new xd(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function BM(r,e,t){let n=new qp;const i=new me,s=new me,o=new zt,a=new uv({depthPacking:A_}),l=new hv,c={},u=t.maxTextureSize,f={[Ji]:Nn,[Nn]:Ji,[Ln]:Ln},h=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:FM,fragmentShader:kM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new Vn;p.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bp;let m=this.type;this.render=function(A,b,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=r.getRenderTarget(),x=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(_r),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=m!==Vi&&this.type===Vi,z=m===Vi&&this.type!==Vi;for(let B=0,k=A.length;B<k;B++){const X=A[B],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const J=H.getFrameExtents();if(i.multiply(J),s.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/J.x),i.x=s.x*J.x,H.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/J.y),i.y=s.y*J.y,H.mapSize.y=s.y)),H.map===null||I===!0||z===!0){const ie=this.type!==Vi?{minFilter:Si,magFilter:Si}:{};H.map!==null&&H.map.dispose(),H.map=new Qi(i.x,i.y,ie),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const D=H.getViewportCount();for(let ie=0;ie<D;ie++){const he=H.getViewport(ie);o.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),N.viewport(o),H.updateMatrices(X,ie),n=H.getFrustum(),v(b,C,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===Vi&&M(H,C),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(y,x,L)};function M(A,b){const C=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qi(i.x,i.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(b,null,C,h,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(b,null,C,d,_,null)}function S(A,b,C,y){let x=null;const L=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)x=L;else if(x=C.isPointLight===!0?l:a,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const N=x.uuid,I=b.uuid;let z=c[N];z===void 0&&(z={},c[N]=z);let B=z[I];B===void 0&&(B=x.clone(),z[I]=B,b.addEventListener("dispose",w)),x=B}if(x.visible=b.visible,x.wireframe=b.wireframe,y===Vi?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:f[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=r.properties.get(x);N.light=C}return x}function v(A,b,C,y,x){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Vi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const I=e.update(A),z=A.material;if(Array.isArray(z)){const B=I.groups;for(let k=0,X=B.length;k<X;k++){const H=B[k],J=z[H.materialIndex];if(J&&J.visible){const D=S(A,J,y,x);A.onBeforeShadow(r,A,b,C,I,D,H),r.renderBufferDirect(C,null,I,D,A,H),A.onAfterShadow(r,A,b,C,I,D,H)}}}else if(z.visible){const B=S(A,z,y,x);A.onBeforeShadow(r,A,b,C,I,B,null),r.renderBufferDirect(C,null,I,B,A,null),A.onAfterShadow(r,A,b,C,I,B,null)}}const N=A.children;for(let I=0,z=N.length;I<z;I++)v(N[I],b,C,y,x)}function w(A){A.target.removeEventListener("dispose",w);for(const C in c){const y=c[C],x=A.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const zM={[ou]:au,[lu]:hu,[cu]:fu,[Qs]:uu,[au]:ou,[hu]:lu,[fu]:cu,[uu]:Qs};function VM(r,e){function t(){let U=!1;const _e=new zt;let ne=null;const Ee=new zt(0,0,0,0);return{setMask:function(oe){ne!==oe&&!U&&(r.colorMask(oe,oe,oe,oe),ne=oe)},setLocked:function(oe){U=oe},setClear:function(oe,ee,De,qe,pt){pt===!0&&(oe*=qe,ee*=qe,De*=qe),_e.set(oe,ee,De,qe),Ee.equals(_e)===!1&&(r.clearColor(oe,ee,De,qe),Ee.copy(_e))},reset:function(){U=!1,ne=null,Ee.set(-1,0,0,0)}}}function n(){let U=!1,_e=!1,ne=null,Ee=null,oe=null;return{setReversed:function(ee){if(_e!==ee){const De=e.get("EXT_clip_control");ee?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),_e=ee;const qe=oe;oe=null,this.setClear(qe)}},getReversed:function(){return _e},setTest:function(ee){ee?ce(r.DEPTH_TEST):Ae(r.DEPTH_TEST)},setMask:function(ee){ne!==ee&&!U&&(r.depthMask(ee),ne=ee)},setFunc:function(ee){if(_e&&(ee=zM[ee]),Ee!==ee){switch(ee){case ou:r.depthFunc(r.NEVER);break;case au:r.depthFunc(r.ALWAYS);break;case lu:r.depthFunc(r.LESS);break;case Qs:r.depthFunc(r.LEQUAL);break;case cu:r.depthFunc(r.EQUAL);break;case uu:r.depthFunc(r.GEQUAL);break;case hu:r.depthFunc(r.GREATER);break;case fu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ee=ee}},setLocked:function(ee){U=ee},setClear:function(ee){oe!==ee&&(_e&&(ee=1-ee),r.clearDepth(ee),oe=ee)},reset:function(){U=!1,ne=null,Ee=null,oe=null,_e=!1}}}function i(){let U=!1,_e=null,ne=null,Ee=null,oe=null,ee=null,De=null,qe=null,pt=null;return{setTest:function(Re){U||(Re?ce(r.STENCIL_TEST):Ae(r.STENCIL_TEST))},setMask:function(Re){_e!==Re&&!U&&(r.stencilMask(Re),_e=Re)},setFunc:function(Re,Fe,nt){(ne!==Re||Ee!==Fe||oe!==nt)&&(r.stencilFunc(Re,Fe,nt),ne=Re,Ee=Fe,oe=nt)},setOp:function(Re,Fe,nt){(ee!==Re||De!==Fe||qe!==nt)&&(r.stencilOp(Re,Fe,nt),ee=Re,De=Fe,qe=nt)},setLocked:function(Re){U=Re},setClear:function(Re){pt!==Re&&(r.clearStencil(Re),pt=Re)},reset:function(){U=!1,_e=null,ne=null,Ee=null,oe=null,ee=null,De=null,qe=null,pt=null}}}const s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],p=null,_=!1,g=null,m=null,M=null,S=null,v=null,w=null,A=null,b=new ht(0,0,0),C=0,y=!1,x=null,L=null,N=null,I=null,z=null;const B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,X=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=X>=2);let J=null,D={};const ie=r.getParameter(r.SCISSOR_BOX),he=r.getParameter(r.VIEWPORT),ze=new zt().fromArray(ie),Y=new zt().fromArray(he);function se(U,_e,ne,Ee){const oe=new Uint8Array(4),ee=r.createTexture();r.bindTexture(U,ee),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let De=0;De<ne;De++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(_e,0,r.RGBA,1,1,Ee,0,r.RGBA,r.UNSIGNED_BYTE,oe):r.texImage2D(_e+De,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,oe);return ee}const xe={};xe[r.TEXTURE_2D]=se(r.TEXTURE_2D,r.TEXTURE_2D,1),xe[r.TEXTURE_CUBE_MAP]=se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[r.TEXTURE_2D_ARRAY]=se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),xe[r.TEXTURE_3D]=se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(r.DEPTH_TEST),o.setFunc(Qs),te(!1),O(df),ce(r.CULL_FACE),R(_r);function ce(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function Ae(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function Ve(U,_e){return f[U]!==_e?(r.bindFramebuffer(U,_e),f[U]=_e,U===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=_e),U===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=_e),!0):!1}function Oe(U,_e){let ne=d,Ee=!1;if(U){ne=h.get(_e),ne===void 0&&(ne=[],h.set(_e,ne));const oe=U.textures;if(ne.length!==oe.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let ee=0,De=oe.length;ee<De;ee++)ne[ee]=r.COLOR_ATTACHMENT0+ee;ne.length=oe.length,Ee=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,Ee=!0);Ee&&r.drawBuffers(ne)}function tt(U){return p!==U?(r.useProgram(U),p=U,!0):!1}const Ke={[Gr]:r.FUNC_ADD,[Qg]:r.FUNC_SUBTRACT,[e_]:r.FUNC_REVERSE_SUBTRACT};Ke[t_]=r.MIN,Ke[n_]=r.MAX;const Me={[i_]:r.ZERO,[r_]:r.ONE,[s_]:r.SRC_COLOR,[ru]:r.SRC_ALPHA,[h_]:r.SRC_ALPHA_SATURATE,[c_]:r.DST_COLOR,[a_]:r.DST_ALPHA,[o_]:r.ONE_MINUS_SRC_COLOR,[su]:r.ONE_MINUS_SRC_ALPHA,[u_]:r.ONE_MINUS_DST_COLOR,[l_]:r.ONE_MINUS_DST_ALPHA,[f_]:r.CONSTANT_COLOR,[d_]:r.ONE_MINUS_CONSTANT_COLOR,[p_]:r.CONSTANT_ALPHA,[m_]:r.ONE_MINUS_CONSTANT_ALPHA};function R(U,_e,ne,Ee,oe,ee,De,qe,pt,Re){if(U===_r){_===!0&&(Ae(r.BLEND),_=!1);return}if(_===!1&&(ce(r.BLEND),_=!0),U!==jg){if(U!==g||Re!==y){if((m!==Gr||v!==Gr)&&(r.blendEquation(r.FUNC_ADD),m=Gr,v=Gr),Re)switch(U){case Vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pf:r.blendFunc(r.ONE,r.ONE);break;case mf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pf:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case mf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,S=null,w=null,A=null,b.set(0,0,0),C=0,g=U,y=Re}return}oe=oe||_e,ee=ee||ne,De=De||Ee,(_e!==m||oe!==v)&&(r.blendEquationSeparate(Ke[_e],Ke[oe]),m=_e,v=oe),(ne!==M||Ee!==S||ee!==w||De!==A)&&(r.blendFuncSeparate(Me[ne],Me[Ee],Me[ee],Me[De]),M=ne,S=Ee,w=ee,A=De),(qe.equals(b)===!1||pt!==C)&&(r.blendColor(qe.r,qe.g,qe.b,pt),b.copy(qe),C=pt),g=U,y=!1}function ue(U,_e){U.side===Ln?Ae(r.CULL_FACE):ce(r.CULL_FACE);let ne=U.side===Nn;_e&&(ne=!ne),te(ne),U.blending===Vs&&U.transparent===!1?R(_r):R(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const Ee=U.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):Ae(r.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){x!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),x=U)}function O(U){U!==Zg?(ce(r.CULL_FACE),U!==L&&(U===df?r.cullFace(r.BACK):U===Kg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ae(r.CULL_FACE),L=U}function j(U){U!==N&&(k&&r.lineWidth(U),N=U)}function Te(U,_e,ne){U?(ce(r.POLYGON_OFFSET_FILL),(I!==_e||z!==ne)&&(r.polygonOffset(_e,ne),I=_e,z=ne)):Ae(r.POLYGON_OFFSET_FILL)}function le(U){U?ce(r.SCISSOR_TEST):Ae(r.SCISSOR_TEST)}function fe(U){U===void 0&&(U=r.TEXTURE0+B-1),J!==U&&(r.activeTexture(U),J=U)}function Xe(U,_e,ne){ne===void 0&&(J===null?ne=r.TEXTURE0+B-1:ne=J);let Ee=D[ne];Ee===void 0&&(Ee={type:void 0,texture:void 0},D[ne]=Ee),(Ee.type!==U||Ee.texture!==_e)&&(J!==ne&&(r.activeTexture(ne),J=ne),r.bindTexture(U,_e||xe[U]),Ee.type=U,Ee.texture=_e)}function P(){const U=D[J];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(U){ze.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),ze.copy(U))}function We(U){Y.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function Ge(U,_e){let ne=c.get(_e);ne===void 0&&(ne=new WeakMap,c.set(_e,ne));let Ee=ne.get(U);Ee===void 0&&(Ee=r.getUniformBlockIndex(_e,U.name),ne.set(U,Ee))}function pe(U,_e){const Ee=c.get(_e).get(U);l.get(_e)!==Ee&&(r.uniformBlockBinding(_e,Ee,U.__bindingPointIndex),l.set(_e,Ee))}function Ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},J=null,D={},f={},h=new WeakMap,d=[],p=null,_=!1,g=null,m=null,M=null,S=null,v=null,w=null,A=null,b=new ht(0,0,0),C=0,y=!1,x=null,L=null,N=null,I=null,z=null,ze.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Ae,bindFramebuffer:Ve,drawBuffers:Oe,useProgram:tt,setBlending:R,setMaterial:ue,setFlipSided:te,setCullFace:O,setLineWidth:j,setPolygonOffset:Te,setScissorTest:le,activeTexture:fe,bindTexture:Xe,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:ge,texImage3D:re,updateUBOMapping:Ge,uniformBlockBinding:pe,texStorage2D:de,texStorage3D:Le,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:K,compressedTexSubImage3D:Ce,scissor:be,viewport:We,reset:Ye}}function HM(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return d?new OffscreenCanvas(P,T):Cl("canvas")}function _(P,T,G){let Z=1;const Q=Xe(P);if((Q.width>G||Q.height>G)&&(Z=G/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(Z*Q.width),Ce=Math.floor(Z*Q.height);f===void 0&&(f=p(K,Ce));const de=T?p(K,Ce):f;return de.width=K,de.height=Ce,de.getContext("2d").drawImage(P,0,0,K,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Ce+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){r.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(P,T,G,Z,Q=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=T;if(T===r.RED&&(G===r.FLOAT&&(K=r.R32F),G===r.HALF_FLOAT&&(K=r.R16F),G===r.UNSIGNED_BYTE&&(K=r.R8)),T===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.R8UI),G===r.UNSIGNED_SHORT&&(K=r.R16UI),G===r.UNSIGNED_INT&&(K=r.R32UI),G===r.BYTE&&(K=r.R8I),G===r.SHORT&&(K=r.R16I),G===r.INT&&(K=r.R32I)),T===r.RG&&(G===r.FLOAT&&(K=r.RG32F),G===r.HALF_FLOAT&&(K=r.RG16F),G===r.UNSIGNED_BYTE&&(K=r.RG8)),T===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RG8UI),G===r.UNSIGNED_SHORT&&(K=r.RG16UI),G===r.UNSIGNED_INT&&(K=r.RG32UI),G===r.BYTE&&(K=r.RG8I),G===r.SHORT&&(K=r.RG16I),G===r.INT&&(K=r.RG32I)),T===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGB8UI),G===r.UNSIGNED_SHORT&&(K=r.RGB16UI),G===r.UNSIGNED_INT&&(K=r.RGB32UI),G===r.BYTE&&(K=r.RGB8I),G===r.SHORT&&(K=r.RGB16I),G===r.INT&&(K=r.RGB32I)),T===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),G===r.UNSIGNED_INT&&(K=r.RGBA32UI),G===r.BYTE&&(K=r.RGBA8I),G===r.SHORT&&(K=r.RGBA16I),G===r.INT&&(K=r.RGBA32I)),T===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),T===r.RGBA){const Ce=Q?wl:dt.getTransfer(Z);G===r.FLOAT&&(K=r.RGBA32F),G===r.HALF_FLOAT&&(K=r.RGBA16F),G===r.UNSIGNED_BYTE&&(K=Ce===St?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(P,T){let G;return P?T===null||T===ns||T===ea?G=r.DEPTH24_STENCIL8:T===Xi?G=r.DEPTH32F_STENCIL8:T===Qo&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ns||T===ea?G=r.DEPTH_COMPONENT24:T===Xi?G=r.DEPTH_COMPONENT32F:T===Qo&&(G=r.DEPTH_COMPONENT16),G}function w(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Si&&P.minFilter!==In?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){const T=P.target;T.removeEventListener("dispose",A),C(T),T.isVideoTexture&&u.delete(T)}function b(P){const T=P.target;T.removeEventListener("dispose",b),x(T)}function C(P){const T=n.get(P);if(T.__webglInit===void 0)return;const G=P.source,Z=h.get(G);if(Z){const Q=Z[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(P),Object.keys(Z).length===0&&h.delete(G)}n.remove(P)}function y(P){const T=n.get(P);r.deleteTexture(T.__webglTexture);const G=P.source,Z=h.get(G);delete Z[T.__cacheKey],o.memory.textures--}function x(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let Q=0;Q<T.__webglFramebuffer[Z].length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[Z][Q]);else r.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)r.deleteFramebuffer(T.__webglFramebuffer[Z]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=P.textures;for(let Z=0,Q=G.length;Z<Q;Z++){const K=n.get(G[Z]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(P)}let L=0;function N(){L=0}function I(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function z(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){const G=n.get(P);if(P.isVideoTexture&&le(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(G,P,T);return}}t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+T)}function k(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){xe(G,P,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+T)}function X(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){xe(G,P,T);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+T)}function H(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){ce(G,P,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+T)}const J={[Mr]:r.REPEAT,[Ai]:r.CLAMP_TO_EDGE,[jo]:r.MIRRORED_REPEAT},D={[Si]:r.NEAREST,[E_]:r.NEAREST_MIPMAP_NEAREST,[Ma]:r.NEAREST_MIPMAP_LINEAR,[In]:r.LINEAR,[ic]:r.LINEAR_MIPMAP_NEAREST,[Xr]:r.LINEAR_MIPMAP_LINEAR},ie={[P_]:r.NEVER,[O_]:r.ALWAYS,[D_]:r.LESS,[Np]:r.LEQUAL,[L_]:r.EQUAL,[N_]:r.GEQUAL,[U_]:r.GREATER,[I_]:r.NOTEQUAL};function he(P,T){if(T.type===Xi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===In||T.magFilter===ic||T.magFilter===Ma||T.magFilter===Xr||T.minFilter===In||T.minFilter===ic||T.minFilter===Ma||T.minFilter===Xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,J[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,J[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,J[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,D[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,D[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Si||T.minFilter!==Ma&&T.minFilter!==Xr||T.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ze(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",A));const Z=T.source;let Q=h.get(Z);Q===void 0&&(Q={},h.set(Z,Q));const K=z(T);if(K!==P.__cacheKey){Q[K]===void 0&&(Q[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[K].usedTimes++;const Ce=Q[P.__cacheKey];Ce!==void 0&&(Q[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&y(T)),P.__cacheKey=K,P.__webglTexture=Q[K].texture}return G}function Y(P,T,G){return Math.floor(Math.floor(P/G)/T)}function se(P,T,G,Z){const K=P.updateRanges;if(K.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,G,Z,T.data);else{K.sort((re,be)=>re.start-be.start);let Ce=0;for(let re=1;re<K.length;re++){const be=K[Ce],We=K[re],Ge=be.start+be.count,pe=Y(We.start,T.width,4),Ye=Y(be.start,T.width,4);We.start<=Ge+1&&pe===Ye&&Y(We.start+We.count-1,T.width,4)===pe?be.count=Math.max(be.count,We.start+We.count-be.start):(++Ce,K[Ce]=We)}K.length=Ce+1;const de=r.getParameter(r.UNPACK_ROW_LENGTH),Le=r.getParameter(r.UNPACK_SKIP_PIXELS),ge=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let re=0,be=K.length;re<be;re++){const We=K[re],Ge=Math.floor(We.start/4),pe=Math.ceil(We.count/4),Ye=Ge%T.width,U=Math.floor(Ge/T.width),_e=pe,ne=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ye),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),t.texSubImage2D(r.TEXTURE_2D,0,Ye,U,_e,ne,G,Z,T.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,de),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Le),r.pixelStorei(r.UNPACK_SKIP_ROWS,ge)}}function xe(P,T,G){let Z=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=r.TEXTURE_3D);const Q=ze(P,T),K=T.source;t.bindTexture(Z,P.__webglTexture,r.TEXTURE0+G);const Ce=n.get(K);if(K.version!==Ce.__version||Q===!0){t.activeTexture(r.TEXTURE0+G);const de=dt.getPrimaries(dt.workingColorSpace),Le=T.colorSpace===hr?null:dt.getPrimaries(T.colorSpace),ge=T.colorSpace===hr||de===Le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let re=_(T.image,!1,i.maxTextureSize);re=fe(T,re);const be=s.convert(T.format,T.colorSpace),We=s.convert(T.type);let Ge=S(T.internalFormat,be,We,T.colorSpace,T.isVideoTexture);he(Z,T);let pe;const Ye=T.mipmaps,U=T.isVideoTexture!==!0,_e=Ce.__version===void 0||Q===!0,ne=K.dataReady,Ee=w(T,re);if(T.isDepthTexture)Ge=v(T.format===na,T.type),_e&&(U?t.texStorage2D(r.TEXTURE_2D,1,Ge,re.width,re.height):t.texImage2D(r.TEXTURE_2D,0,Ge,re.width,re.height,0,be,We,null));else if(T.isDataTexture)if(Ye.length>0){U&&_e&&t.texStorage2D(r.TEXTURE_2D,Ee,Ge,Ye[0].width,Ye[0].height);for(let oe=0,ee=Ye.length;oe<ee;oe++)pe=Ye[oe],U?ne&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,pe.width,pe.height,be,We,pe.data):t.texImage2D(r.TEXTURE_2D,oe,Ge,pe.width,pe.height,0,be,We,pe.data);T.generateMipmaps=!1}else U?(_e&&t.texStorage2D(r.TEXTURE_2D,Ee,Ge,re.width,re.height),ne&&se(T,re,be,We)):t.texImage2D(r.TEXTURE_2D,0,Ge,re.width,re.height,0,be,We,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){U&&_e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ee,Ge,Ye[0].width,Ye[0].height,re.depth);for(let oe=0,ee=Ye.length;oe<ee;oe++)if(pe=Ye[oe],T.format!==xi)if(be!==null)if(U){if(ne)if(T.layerUpdates.size>0){const De=Zf(pe.width,pe.height,T.format,T.type);for(const qe of T.layerUpdates){const pt=pe.data.subarray(qe*De/pe.data.BYTES_PER_ELEMENT,(qe+1)*De/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,qe,pe.width,pe.height,1,be,pt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,pe.width,pe.height,re.depth,be,pe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,oe,Ge,pe.width,pe.height,re.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ne&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,pe.width,pe.height,re.depth,be,We,pe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,oe,Ge,pe.width,pe.height,re.depth,0,be,We,pe.data)}else{U&&_e&&t.texStorage2D(r.TEXTURE_2D,Ee,Ge,Ye[0].width,Ye[0].height);for(let oe=0,ee=Ye.length;oe<ee;oe++)pe=Ye[oe],T.format!==xi?be!==null?U?ne&&t.compressedTexSubImage2D(r.TEXTURE_2D,oe,0,0,pe.width,pe.height,be,pe.data):t.compressedTexImage2D(r.TEXTURE_2D,oe,Ge,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ne&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,pe.width,pe.height,be,We,pe.data):t.texImage2D(r.TEXTURE_2D,oe,Ge,pe.width,pe.height,0,be,We,pe.data)}else if(T.isDataArrayTexture)if(U){if(_e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ee,Ge,re.width,re.height,re.depth),ne)if(T.layerUpdates.size>0){const oe=Zf(re.width,re.height,T.format,T.type);for(const ee of T.layerUpdates){const De=re.data.subarray(ee*oe/re.data.BYTES_PER_ELEMENT,(ee+1)*oe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,be,We,De)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,be,We,re.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ge,re.width,re.height,re.depth,0,be,We,re.data);else if(T.isData3DTexture)U?(_e&&t.texStorage3D(r.TEXTURE_3D,Ee,Ge,re.width,re.height,re.depth),ne&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,be,We,re.data)):t.texImage3D(r.TEXTURE_3D,0,Ge,re.width,re.height,re.depth,0,be,We,re.data);else if(T.isFramebufferTexture){if(_e)if(U)t.texStorage2D(r.TEXTURE_2D,Ee,Ge,re.width,re.height);else{let oe=re.width,ee=re.height;for(let De=0;De<Ee;De++)t.texImage2D(r.TEXTURE_2D,De,Ge,oe,ee,0,be,We,null),oe>>=1,ee>>=1}}else if(Ye.length>0){if(U&&_e){const oe=Xe(Ye[0]);t.texStorage2D(r.TEXTURE_2D,Ee,Ge,oe.width,oe.height)}for(let oe=0,ee=Ye.length;oe<ee;oe++)pe=Ye[oe],U?ne&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,be,We,pe):t.texImage2D(r.TEXTURE_2D,oe,Ge,be,We,pe);T.generateMipmaps=!1}else if(U){if(_e){const oe=Xe(re);t.texStorage2D(r.TEXTURE_2D,Ee,Ge,oe.width,oe.height)}ne&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,be,We,re)}else t.texImage2D(r.TEXTURE_2D,0,Ge,be,We,re);g(T)&&m(Z),Ce.__version=K.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ce(P,T,G){if(T.image.length!==6)return;const Z=ze(P,T),Q=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);const K=n.get(Q);if(Q.version!==K.__version||Z===!0){t.activeTexture(r.TEXTURE0+G);const Ce=dt.getPrimaries(dt.workingColorSpace),de=T.colorSpace===hr?null:dt.getPrimaries(T.colorSpace),Le=T.colorSpace===hr||Ce===de?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const ge=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,be=[];for(let ee=0;ee<6;ee++)!ge&&!re?be[ee]=_(T.image[ee],!0,i.maxCubemapSize):be[ee]=re?T.image[ee].image:T.image[ee],be[ee]=fe(T,be[ee]);const We=be[0],Ge=s.convert(T.format,T.colorSpace),pe=s.convert(T.type),Ye=S(T.internalFormat,Ge,pe,T.colorSpace),U=T.isVideoTexture!==!0,_e=K.__version===void 0||Z===!0,ne=Q.dataReady;let Ee=w(T,We);he(r.TEXTURE_CUBE_MAP,T);let oe;if(ge){U&&_e&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ee,Ye,We.width,We.height);for(let ee=0;ee<6;ee++){oe=be[ee].mipmaps;for(let De=0;De<oe.length;De++){const qe=oe[De];T.format!==xi?Ge!==null?U?ne&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De,0,0,qe.width,qe.height,Ge,qe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De,0,0,qe.width,qe.height,Ge,pe,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De,Ye,qe.width,qe.height,0,Ge,pe,qe.data)}}}else{if(oe=T.mipmaps,U&&_e){oe.length>0&&Ee++;const ee=Xe(be[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ee,Ye,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){U?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,be[ee].width,be[ee].height,Ge,pe,be[ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,be[ee].width,be[ee].height,0,Ge,pe,be[ee].data);for(let De=0;De<oe.length;De++){const pt=oe[De].image[ee].image;U?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De+1,0,0,pt.width,pt.height,Ge,pe,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De+1,Ye,pt.width,pt.height,0,Ge,pe,pt.data)}}else{U?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ge,pe,be[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,Ge,pe,be[ee]);for(let De=0;De<oe.length;De++){const qe=oe[De];U?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De+1,0,0,Ge,pe,qe.image[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De+1,Ye,Ge,pe,qe.image[ee])}}}g(T)&&m(r.TEXTURE_CUBE_MAP),K.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ae(P,T,G,Z,Q,K){const Ce=s.convert(G.format,G.colorSpace),de=s.convert(G.type),Le=S(G.internalFormat,Ce,de,G.colorSpace),ge=n.get(T),re=n.get(G);if(re.__renderTarget=T,!ge.__hasExternalTextures){const be=Math.max(1,T.width>>K),We=Math.max(1,T.height>>K);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,Le,be,We,T.depth,0,Ce,de,null):t.texImage2D(Q,K,Le,be,We,0,Ce,de,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),Te(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,Q,re.__webglTexture,0,j(T)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,Q,re.__webglTexture,K),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ve(P,T,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){const Z=T.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,K=v(T.stencilBuffer,Q),Ce=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=j(T);Te(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,de,K,T.width,T.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,de,K,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,K,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ce,r.RENDERBUFFER,P)}else{const Z=T.textures;for(let Q=0;Q<Z.length;Q++){const K=Z[Q],Ce=s.convert(K.format,K.colorSpace),de=s.convert(K.type),Le=S(K.internalFormat,Ce,de,K.colorSpace),ge=j(T);G&&Te(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,Le,T.width,T.height):Te(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,Le,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Le,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Oe(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const Q=Z.__webglTexture,K=j(T);if(T.depthTexture.format===ta)Te(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(T.depthTexture.format===na)Te(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function tt(P){const T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=Z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=P.texture.mipmaps;Z&&Z.length>0?Oe(T.__webglFramebuffer[0],P):Oe(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=r.createRenderbuffer(),Ve(T.__webglDepthbuffer[Z],P,!1);else{const Q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,K)}}else{const Z=P.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Ve(T.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,K)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ke(P,T,G){const Z=n.get(P);T!==void 0&&Ae(Z.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&tt(P)}function Me(P){const T=P.texture,G=n.get(P),Z=n.get(T);P.addEventListener("dispose",b);const Q=P.textures,K=P.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=T.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[de]=[];for(let Le=0;Le<T.mipmaps.length;Le++)G.__webglFramebuffer[de][Le]=r.createFramebuffer()}else G.__webglFramebuffer[de]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)G.__webglFramebuffer[de]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Ce)for(let de=0,Le=Q.length;de<Le;de++){const ge=n.get(Q[de]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&Te(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){const Le=Q[de];G.__webglColorRenderbuffer[de]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[de]);const ge=s.convert(Le.format,Le.colorSpace),re=s.convert(Le.type),be=S(Le.internalFormat,ge,re,Le.colorSpace,P.isXRRenderTarget===!0),We=j(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,We,be,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,G.__webglColorRenderbuffer[de])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Ve(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),he(r.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)Ae(G.__webglFramebuffer[de][Le],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le);else Ae(G.__webglFramebuffer[de],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(T)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let de=0,Le=Q.length;de<Le;de++){const ge=Q[de],re=n.get(ge);t.bindTexture(r.TEXTURE_2D,re.__webglTexture),he(r.TEXTURE_2D,ge),Ae(G.__webglFramebuffer,P,ge,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,0),g(ge)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let de=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(de,Z.__webglTexture),he(de,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)Ae(G.__webglFramebuffer[Le],P,T,r.COLOR_ATTACHMENT0,de,Le);else Ae(G.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,de,0);g(T)&&m(de),t.unbindTexture()}P.depthBuffer&&tt(P)}function R(P){const T=P.textures;for(let G=0,Z=T.length;G<Z;G++){const Q=T[G];if(g(Q)){const K=M(P),Ce=n.get(Q).__webglTexture;t.bindTexture(K,Ce),m(K),t.unbindTexture()}}}const ue=[],te=[];function O(P){if(P.samples>0){if(Te(P)===!1){const T=P.textures,G=P.width,Z=P.height;let Q=r.COLOR_BUFFER_BIT;const K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=n.get(P),de=T.length>1;if(de)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Le=P.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),de){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ce.__webglColorRenderbuffer[ge]);const re=n.get(T[ge]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,re,0)}r.blitFramebuffer(0,0,G,Z,0,0,G,Z,Q,r.NEAREST),l===!0&&(ue.length=0,te.length=0,ue.push(r.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ue.push(K),te.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,te)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),de)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,Ce.__webglColorRenderbuffer[ge]);const re=n.get(T[ge]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,re,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function j(P){return Math.min(i.maxSamples,P.samples)}function Te(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function fe(P,T){const G=P.colorSpace,Z=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==no&&G!==hr&&(dt.getTransfer(G)===St?(Z!==xi||Q!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=Ke,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Te}function GM(r,e){function t(n,i=hr){let s;const o=dt.getTransfer(i);if(n===ji)return r.UNSIGNED_BYTE;if(n===Mh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Th)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Rp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ap)return r.BYTE;if(n===Cp)return r.SHORT;if(n===Qo)return r.UNSIGNED_SHORT;if(n===yh)return r.INT;if(n===ns)return r.UNSIGNED_INT;if(n===Xi)return r.FLOAT;if(n===Ar)return r.HALF_FLOAT;if(n===Pp)return r.ALPHA;if(n===Dp)return r.RGB;if(n===xi)return r.RGBA;if(n===ta)return r.DEPTH_COMPONENT;if(n===na)return r.DEPTH_STENCIL;if(n===Lp)return r.RED;if(n===bh)return r.RED_INTEGER;if(n===Up)return r.RG;if(n===Eh)return r.RG_INTEGER;if(n===wh)return r.RGBA_INTEGER;if(n===hl||n===fl||n===dl||n===pl)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===hl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===hl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mu||n===gu||n===_u||n===vu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===mu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_u)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xu||n===Su||n===yu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xu||n===Su)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===yu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mu||n===Tu||n===bu||n===Eu||n===wu||n===Au||n===Cu||n===Ru||n===Pu||n===Du||n===Lu||n===Uu||n===Iu||n===Nu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Mu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Au)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ru)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Du)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Iu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===Ou||n===Fu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ml)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ou)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ip||n===ku||n===Bu||n===zu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ku)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ea?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const WM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class qM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new gn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ht({vertexShader:WM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YM extends ho{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null;const _=new qM,g=t.getContextAttributes();let m=null,M=null;const S=[],v=[],w=new me;let A=null;const b=new Dn;b.viewport=new zt;const C=new Dn;C.viewport=new zt;const y=[b,C],x=new dv;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=S[Y];return se===void 0&&(se=new bc,S[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=S[Y];return se===void 0&&(se=new bc,S[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=S[Y];return se===void 0&&(se=new bc,S[Y]=se),se.getHandSpace()};function I(Y){const se=v.indexOf(Y.inputSource);if(se===-1)return;const xe=S[se];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,c||o),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",B);for(let Y=0;Y<S.length;Y++){const se=v[Y];se!==null&&(v[Y]=null,S[Y].disconnect(se))}L=null,N=null,_.reset(),e.setRenderTarget(m),d=null,h=null,f=null,i=null,M=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",z),i.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ce=null,Ae=null;g.depth&&(Ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=g.stencil?na:ta,ce=g.stencil?ea:ns);const Ve={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(Ve),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Qi(h.textureWidth,h.textureHeight,{format:xi,type:ji,depthTexture:new $p(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Qi(d.framebufferWidth,d.framebufferHeight,{format:xi,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(Y){for(let se=0;se<Y.removed.length;se++){const xe=Y.removed[se],ce=v.indexOf(xe);ce>=0&&(v[ce]=null,S[ce].disconnect(xe))}for(let se=0;se<Y.added.length;se++){const xe=Y.added[se];let ce=v.indexOf(xe);if(ce===-1){for(let Ve=0;Ve<S.length;Ve++)if(Ve>=v.length){v.push(xe),ce=Ve;break}else if(v[Ve]===null){v[Ve]=xe,ce=Ve;break}if(ce===-1)break}const Ae=S[ce];Ae&&Ae.connect(xe)}}const k=new W,X=new W;function H(Y,se,xe){k.setFromMatrixPosition(se.matrixWorld),X.setFromMatrixPosition(xe.matrixWorld);const ce=k.distanceTo(X),Ae=se.projectionMatrix.elements,Ve=xe.projectionMatrix.elements,Oe=Ae[14]/(Ae[10]-1),tt=Ae[14]/(Ae[10]+1),Ke=(Ae[9]+1)/Ae[5],Me=(Ae[9]-1)/Ae[5],R=(Ae[8]-1)/Ae[0],ue=(Ve[8]+1)/Ve[0],te=Oe*R,O=Oe*ue,j=ce/(-R+ue),Te=j*-R;if(se.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Te),Y.translateZ(j),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const le=Oe+j,fe=tt+j,Xe=te-Te,P=O+(ce-Te),T=Ke*tt/fe*le,G=Me*tt/fe*le;Y.projectionMatrix.makePerspective(Xe,P,T,G,le,fe),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let se=Y.near,xe=Y.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),x.near=C.near=b.near=se,x.far=C.far=b.far=xe,(L!==x.near||N!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,N=x.far),b.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,x.layers.mask=b.layers.mask|C.layers.mask;const ce=Y.parent,Ae=x.cameras;J(x,ce);for(let Ve=0;Ve<Ae.length;Ve++)J(Ae[Ve],ce);Ae.length===2?H(x,b,C):x.projectionMatrix.copy(b.projectionMatrix),D(Y,x,ce)};function D(Y,se,xe){xe===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ia*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let ie=null;function he(Y,se){if(u=se.getViewerPose(c||o),p=se,u!==null){const xe=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ce=!1;xe.length!==x.cameras.length&&(x.cameras.length=0,ce=!0);for(let Oe=0;Oe<xe.length;Oe++){const tt=xe[Oe];let Ke=null;if(d!==null)Ke=d.getViewport(tt);else{const R=f.getViewSubImage(h,tt);Ke=R.viewport,Oe===0&&(e.setRenderTargetTextures(M,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(M))}let Me=y[Oe];Me===void 0&&(Me=new Dn,Me.layers.enable(Oe),Me.viewport=new zt,y[Oe]=Me),Me.matrix.fromArray(tt.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(tt.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Oe===0&&(x.matrix.copy(Me.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ce===!0&&x.cameras.push(Me)}const Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){const Oe=f.getDepthInformation(xe[0]);Oe&&Oe.isValid&&Oe.texture&&_.init(e,Oe,i.renderState)}}for(let xe=0;xe<S.length;xe++){const ce=v[xe],Ae=S[xe];ce!==null&&Ae!==void 0&&Ae.update(ce,se,c||o)}ie&&ie(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}const ze=new rm;ze.setAnimationLoop(he),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}}const Nr=new Li,$M=new Nt;function ZM(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Wp(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,S,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),_(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),S=M.envMap,v=M.envMapRotation;S&&(g.envMap.value=S,Nr.copy(v),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),g.envMapRotation.value.setFromMatrix4($M.makeRotationFromEuler(Nr)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function KM(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const v=S.program;n.uniformBlockBinding(M,v)}function c(M,S){let v=i[M.id];v===void 0&&(p(M),v=u(M),i[M.id]=v,M.addEventListener("dispose",g));const w=S.program;n.updateUBOMapping(M,w);const A=e.render.frame;s[M.id]!==A&&(h(M),s[M.id]=A)}function u(M){const S=f();M.__bindingPointIndex=S;const v=r.createBuffer(),w=M.__size,A=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,w,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,v),v}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const S=i[M.id],v=M.uniforms,w=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let A=0,b=v.length;A<b;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,x=C.length;y<x;y++){const L=C[y];if(d(L,A,y,w)===!0){const N=L.__offset,I=Array.isArray(L.value)?L.value:[L.value];let z=0;for(let B=0;B<I.length;B++){const k=I[B],X=_(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,N+z,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(M,S,v,w){const A=M.value,b=S+"_"+v;if(w[b]===void 0)return typeof A=="number"||typeof A=="boolean"?w[b]=A:w[b]=A.clone(),!0;{const C=w[b];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return w[b]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function p(M){const S=M.uniforms;let v=0;const w=16;for(let b=0,C=S.length;b<C;b++){const y=Array.isArray(S[b])?S[b]:[S[b]];for(let x=0,L=y.length;x<L;x++){const N=y[x],I=Array.isArray(N.value)?N.value:[N.value];for(let z=0,B=I.length;z<B;z++){const k=I[z],X=_(k),H=v%w,J=H%X.boundary,D=H+J;v+=J,D!==0&&w-D<X.storage&&(v+=w-D),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=X.storage}}}const A=v%w;return A>0&&(v+=w-A),M.__size=v,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function m(){for(const M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}class JM{constructor(e={}){const{canvas:t=Q_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=on;let A=0,b=0,C=null,y=-1,x=null;const L=new zt,N=new zt;let I=null;const z=new ht(0);let B=0,k=t.width,X=t.height,H=1,J=null,D=null;const ie=new zt(0,0,k,X),he=new zt(0,0,k,X);let ze=!1;const Y=new qp;let se=!1,xe=!1;const ce=new Nt,Ae=new Nt,Ve=new W,Oe=new zt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function Me(){return C===null?H:1}let R=n;function ue(E,V){return t.getContext(E,V)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sh}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),R===null){const V="webgl2";if(R=ue(V,E),R===null)throw ue(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let te,O,j,Te,le,fe,Xe,P,T,G,Z,Q,K,Ce,de,Le,ge,re,be,We,Ge,pe,Ye,U;function _e(){te=new ay(R),te.init(),pe=new GM(R,te),O=new ey(R,te,e,pe),j=new VM(R,te),O.reverseDepthBuffer&&h&&j.buffers.depth.setReversed(!0),Te=new uy(R),le=new CM,fe=new HM(R,te,j,le,O,pe,Te),Xe=new ny(v),P=new oy(v),T=new gv(R),Ye=new jS(R,T),G=new ly(R,T,Te,Ye),Z=new fy(R,G,T,Te),be=new hy(R,O,fe),Le=new ty(le),Q=new AM(v,Xe,P,te,O,Ye,Le),K=new ZM(v,le),Ce=new PM,de=new OM(te),re=new JS(v,Xe,P,j,Z,d,l),ge=new BM(v,Z,O),U=new KM(R,Te,O,j),We=new QS(R,te,Te),Ge=new cy(R,te,Te),Te.programs=Q.programs,v.capabilities=O,v.extensions=te,v.properties=le,v.renderLists=Ce,v.shadowMap=ge,v.state=j,v.info=Te}_e();const ne=new YM(v,R);this.xr=ne,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const E=te.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=te.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(k,X,!1))},this.getSize=function(E){return E.set(k,X)},this.setSize=function(E,V,$=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,X=V,t.width=Math.floor(E*H),t.height=Math.floor(V*H),$===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(k*H,X*H).floor()},this.setDrawingBufferSize=function(E,V,$){k=E,X=V,H=$,t.width=Math.floor(E*$),t.height=Math.floor(V*$),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,V,$,q){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,V,$,q),j.viewport(L.copy(ie).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,V,$,q){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,V,$,q),j.scissor(N.copy(he).multiplyScalar(H).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){j.setScissorTest(ze=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){D=E},this.getClearColor=function(E){return E.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,$=!0){let q=0;if(E){let F=!1;if(C!==null){const ae=C.texture.format;F=ae===wh||ae===Eh||ae===bh}if(F){const ae=C.texture.type,ye=ae===ji||ae===ns||ae===Qo||ae===ea||ae===Mh||ae===Th,Ie=re.getClearColor(),Pe=re.getClearAlpha(),He=Ie.r,$e=Ie.g,Be=Ie.b;ye?(p[0]=He,p[1]=$e,p[2]=Be,p[3]=Pe,R.clearBufferuiv(R.COLOR,0,p)):(_[0]=He,_[1]=$e,_[2]=Be,_[3]=Pe,R.clearBufferiv(R.COLOR,0,_))}else q|=R.COLOR_BUFFER_BIT}V&&(q|=R.DEPTH_BUFFER_BIT),$&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),re.dispose(),Ce.dispose(),de.dispose(),le.dispose(),Xe.dispose(),P.dispose(),Z.dispose(),Ye.dispose(),U.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Se),ne.removeEventListener("sessionend",je),ke.stop()};function Ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=Te.autoReset,V=ge.enabled,$=ge.autoUpdate,q=ge.needsUpdate,F=ge.type;_e(),Te.autoReset=E,ge.enabled=V,ge.autoUpdate=$,ge.needsUpdate=q,ge.type=F}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function De(E){const V=E.target;V.removeEventListener("dispose",De),qe(V)}function qe(E){pt(E),le.remove(E)}function pt(E){const V=le.get(E).programs;V!==void 0&&(V.forEach(function($){Q.releaseProgram($)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,$,q,F,ae){V===null&&(V=tt);const ye=F.isMesh&&F.matrixWorld.determinant()<0,Ie=Hn(E,V,$,q,F);j.setMaterial(q,ye);let Pe=$.index,He=1;if(q.wireframe===!0){if(Pe=G.getWireframeAttribute($),Pe===void 0)return;He=2}const $e=$.drawRange,Be=$.attributes.position;let Qe=$e.start*He,vt=($e.start+$e.count)*He;ae!==null&&(Qe=Math.max(Qe,ae.start*He),vt=Math.min(vt,(ae.start+ae.count)*He)),Pe!==null?(Qe=Math.max(Qe,0),vt=Math.min(vt,Pe.count)):Be!=null&&(Qe=Math.max(Qe,0),vt=Math.min(vt,Be.count));const Rt=vt-Qe;if(Rt<0||Rt===1/0)return;Ye.setup(F,q,Ie,$,Pe);let Ot,ft=We;if(Pe!==null&&(Ot=T.get(Pe),ft=Ge,ft.setIndex(Ot)),F.isMesh)q.wireframe===!0?(j.setLineWidth(q.wireframeLinewidth*Me()),ft.setMode(R.LINES)):ft.setMode(R.TRIANGLES);else if(F.isLine){let Ze=q.linewidth;Ze===void 0&&(Ze=1),j.setLineWidth(Ze*Me()),F.isLineSegments?ft.setMode(R.LINES):F.isLineLoop?ft.setMode(R.LINE_LOOP):ft.setMode(R.LINE_STRIP)}else F.isPoints?ft.setMode(R.POINTS):F.isSprite&&ft.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ft.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ze=F._multiDrawStarts,sn=F._multiDrawCounts,gt=F._multiDrawCount,di=Pe?T.get(Pe).bytesPerElement:1,us=le.get(q).currentProgram.getUniforms();for(let Gn=0;Gn<gt;Gn++)us.setValue(R,"_gl_DrawID",Gn),ft.render(Ze[Gn]/di,sn[Gn])}else if(F.isInstancedMesh)ft.renderInstances(Qe,Rt,F.count);else if($.isInstancedBufferGeometry){const Ze=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,sn=Math.min($.instanceCount,Ze);ft.renderInstances(Qe,Rt,sn)}else ft.render(Qe,Rt)};function Re(E,V,$){E.transparent===!0&&E.side===Ln&&E.forceSinglePass===!1?(E.side=Nn,E.needsUpdate=!0,yt(E,V,$),E.side=Ji,E.needsUpdate=!0,yt(E,V,$),E.side=Ln):yt(E,V,$)}this.compile=function(E,V,$=null){$===null&&($=E),m=de.get($),m.init(V),S.push(m),$.traverseVisible(function(F){F.isLight&&F.layers.test(V.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),E!==$&&E.traverseVisible(function(F){F.isLight&&F.layers.test(V.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const q=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ae=F.material;if(ae)if(Array.isArray(ae))for(let ye=0;ye<ae.length;ye++){const Ie=ae[ye];Re(Ie,$,F),q.add(Ie)}else Re(ae,$,F),q.add(ae)}),m=S.pop(),q},this.compileAsync=function(E,V,$=null){const q=this.compile(E,V,$);return new Promise(F=>{function ae(){if(q.forEach(function(ye){le.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){F(E);return}setTimeout(ae,10)}te.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Fe=null;function nt(E){Fe&&Fe(E)}function Se(){ke.stop()}function je(){ke.start()}const ke=new rm;ke.setAnimationLoop(nt),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(E){Fe=E,ne.setAnimationLoop(E),E===null?ke.stop():ke.start()},ne.addEventListener("sessionstart",Se),ne.addEventListener("sessionend",je),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(V),V=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,V,C),m=de.get(E,S.length),m.init(V),S.push(m),Ae.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y.setFromProjectionMatrix(Ae),xe=this.localClippingEnabled,se=Le.init(this.clippingPlanes,xe),g=Ce.get(E,M.length),g.init(),M.push(g),ne.enabled===!0&&ne.isPresenting===!0){const ae=v.xr.getDepthSensingMesh();ae!==null&&Je(ae,V,-1/0,v.sortObjects)}Je(E,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(J,D),Ke=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ke&&re.addToRenderList(g,E),this.info.render.frame++,se===!0&&Le.beginShadows();const $=m.state.shadowsArray;ge.render($,E,V),se===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,F=g.transmissive;if(m.setupLights(),V.isArrayCamera){const ae=V.cameras;if(F.length>0)for(let ye=0,Ie=ae.length;ye<Ie;ye++){const Pe=ae[ye];ot(q,F,E,Pe)}Ke&&re.render(E);for(let ye=0,Ie=ae.length;ye<Ie;ye++){const Pe=ae[ye];kt(g,E,Pe,Pe.viewport)}}else F.length>0&&ot(q,F,E,V),Ke&&re.render(E),kt(g,E,V);C!==null&&b===0&&(fe.updateMultisampleRenderTarget(C),fe.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,V),Ye.resetDefaultState(),y=-1,x=null,S.pop(),S.length>0?(m=S[S.length-1],se===!0&&Le.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Je(E,V,$,q){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){q&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ae);const ye=Z.update(E),Ie=E.material;Ie.visible&&g.push(E,ye,Ie,$,Oe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const ye=Z.update(E),Ie=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Oe.copy(ye.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ie)){const Pe=ye.groups;for(let He=0,$e=Pe.length;He<$e;He++){const Be=Pe[He],Qe=Ie[Be.materialIndex];Qe&&Qe.visible&&g.push(E,ye,Qe,$,Oe.z,Be)}}else Ie.visible&&g.push(E,ye,Ie,$,Oe.z,null)}}const ae=E.children;for(let ye=0,Ie=ae.length;ye<Ie;ye++)Je(ae[ye],V,$,q)}function kt(E,V,$,q){const F=E.opaque,ae=E.transmissive,ye=E.transparent;m.setupLightsView($),se===!0&&Le.setGlobalState(v.clippingPlanes,$),q&&j.viewport(L.copy(q)),F.length>0&&Et(F,V,$),ae.length>0&&Et(ae,V,$),ye.length>0&&Et(ye,V,$),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ot(E,V,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Qi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ar:ji,minFilter:Xr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ae=m.state.transmissionRenderTarget[q.id],ye=q.viewport||L;ae.setSize(ye.z*v.transmissionResolutionScale,ye.w*v.transmissionResolutionScale);const Ie=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(z),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Ke&&re.render($);const Pe=v.toneMapping;v.toneMapping=vr;const He=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),se===!0&&Le.setGlobalState(v.clippingPlanes,q),Et(E,$,q),fe.updateMultisampleRenderTarget(ae),fe.updateRenderTargetMipmap(ae),te.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Be=0,Qe=V.length;Be<Qe;Be++){const vt=V[Be],Rt=vt.object,Ot=vt.geometry,ft=vt.material,Ze=vt.group;if(ft.side===Ln&&Rt.layers.test(q.layers)){const sn=ft.side;ft.side=Nn,ft.needsUpdate=!0,qt(Rt,$,q,Ot,ft,Ze),ft.side=sn,ft.needsUpdate=!0,$e=!0}}$e===!0&&(fe.updateMultisampleRenderTarget(ae),fe.updateRenderTargetMipmap(ae))}v.setRenderTarget(Ie),v.setClearColor(z,B),He!==void 0&&(q.viewport=He),v.toneMapping=Pe}function Et(E,V,$){const q=V.isScene===!0?V.overrideMaterial:null;for(let F=0,ae=E.length;F<ae;F++){const ye=E[F],Ie=ye.object,Pe=ye.geometry,He=ye.group;let $e=ye.material;$e.allowOverride===!0&&q!==null&&($e=q),Ie.layers.test($.layers)&&qt(Ie,V,$,Pe,$e,He)}}function qt(E,V,$,q,F,ae){E.onBeforeRender(v,V,$,q,F,ae),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(v,V,$,q,E,ae),F.transparent===!0&&F.side===Ln&&F.forceSinglePass===!1?(F.side=Nn,F.needsUpdate=!0,v.renderBufferDirect($,V,q,F,E,ae),F.side=Ji,F.needsUpdate=!0,v.renderBufferDirect($,V,q,F,E,ae),F.side=Ln):v.renderBufferDirect($,V,q,F,E,ae),E.onAfterRender(v,V,$,q,F,ae)}function yt(E,V,$){V.isScene!==!0&&(V=tt);const q=le.get(E),F=m.state.lights,ae=m.state.shadowsArray,ye=F.state.version,Ie=Q.getParameters(E,F.state,ae,V,$),Pe=Q.getProgramCacheKey(Ie);let He=q.programs;q.environment=E.isMeshStandardMaterial?V.environment:null,q.fog=V.fog,q.envMap=(E.isMeshStandardMaterial?P:Xe).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",De),He=new Map,q.programs=He);let $e=He.get(Pe);if($e!==void 0){if(q.currentProgram===$e&&q.lightsStateVersion===ye)return mt(E,Ie),$e}else Ie.uniforms=Q.getUniforms(E),E.onBeforeCompile(Ie,v),$e=Q.acquireProgram(Ie,Pe),He.set(Pe,$e),q.uniforms=Ie.uniforms;const Be=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=Le.uniform),mt(E,Ie),q.needsLights=vn(E),q.lightsStateVersion=ye,q.needsLights&&(Be.ambientLightColor.value=F.state.ambient,Be.lightProbe.value=F.state.probe,Be.directionalLights.value=F.state.directional,Be.directionalLightShadows.value=F.state.directionalShadow,Be.spotLights.value=F.state.spot,Be.spotLightShadows.value=F.state.spotShadow,Be.rectAreaLights.value=F.state.rectArea,Be.ltc_1.value=F.state.rectAreaLTC1,Be.ltc_2.value=F.state.rectAreaLTC2,Be.pointLights.value=F.state.point,Be.pointLightShadows.value=F.state.pointShadow,Be.hemisphereLights.value=F.state.hemi,Be.directionalShadowMap.value=F.state.directionalShadowMap,Be.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Be.spotShadowMap.value=F.state.spotShadowMap,Be.spotLightMatrix.value=F.state.spotLightMatrix,Be.spotLightMap.value=F.state.spotLightMap,Be.pointShadowMap.value=F.state.pointShadowMap,Be.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=$e,q.uniformsList=null,$e}function Mt(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=gl.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function mt(E,V){const $=le.get(E);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Hn(E,V,$,q,F){V.isScene!==!0&&(V=tt),fe.resetTextureUnits();const ae=V.fog,ye=q.isMeshStandardMaterial?V.environment:null,Ie=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:no,Pe=(q.isMeshStandardMaterial?P:Xe).get(q.envMap||ye),He=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$e=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!$.morphAttributes.position,Qe=!!$.morphAttributes.normal,vt=!!$.morphAttributes.color;let Rt=vr;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Rt=v.toneMapping);const Ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ft=Ot!==void 0?Ot.length:0,Ze=le.get(q),sn=m.state.lights;if(se===!0&&(xe===!0||E!==x)){const xn=E===x&&q.id===y;Le.setState(q,E,xn)}let gt=!1;q.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==sn.state.version||Ze.outputColorSpace!==Ie||F.isBatchedMesh&&Ze.batching===!1||!F.isBatchedMesh&&Ze.batching===!0||F.isBatchedMesh&&Ze.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ze.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ze.instancing===!1||!F.isInstancedMesh&&Ze.instancing===!0||F.isSkinnedMesh&&Ze.skinning===!1||!F.isSkinnedMesh&&Ze.skinning===!0||F.isInstancedMesh&&Ze.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ze.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ze.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ze.instancingMorph===!1&&F.morphTexture!==null||Ze.envMap!==Pe||q.fog===!0&&Ze.fog!==ae||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Le.numPlanes||Ze.numIntersection!==Le.numIntersection)||Ze.vertexAlphas!==He||Ze.vertexTangents!==$e||Ze.morphTargets!==Be||Ze.morphNormals!==Qe||Ze.morphColors!==vt||Ze.toneMapping!==Rt||Ze.morphTargetsCount!==ft)&&(gt=!0):(gt=!0,Ze.__version=q.version);let di=Ze.currentProgram;gt===!0&&(di=yt(q,V,F));let us=!1,Gn=!1,po=!1;const At=di.getUniforms(),ri=Ze.uniforms;if(j.useProgram(di.program)&&(us=!0,Gn=!0,po=!0),q.id!==y&&(y=q.id,Gn=!0),us||x!==E){j.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),t0(ce),n0(ce),At.setValue(R,"projectionMatrix",ce)):At.setValue(R,"projectionMatrix",E.projectionMatrix),At.setValue(R,"viewMatrix",E.matrixWorldInverse);const Rn=At.map.cameraPosition;Rn!==void 0&&Rn.setValue(R,Ve.setFromMatrixPosition(E.matrixWorld)),O.logarithmicDepthBuffer&&At.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Gn=!0,po=!0)}if(F.isSkinnedMesh){At.setOptional(R,F,"bindMatrix"),At.setOptional(R,F,"bindMatrixInverse");const xn=F.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),At.setValue(R,"boneTexture",xn.boneTexture,fe))}F.isBatchedMesh&&(At.setOptional(R,F,"batchingTexture"),At.setValue(R,"batchingTexture",F._matricesTexture,fe),At.setOptional(R,F,"batchingIdTexture"),At.setValue(R,"batchingIdTexture",F._indirectTexture,fe),At.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&At.setValue(R,"batchingColorTexture",F._colorsTexture,fe));const si=$.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&be.update(F,$,di),(Gn||Ze.receiveShadow!==F.receiveShadow)&&(Ze.receiveShadow=F.receiveShadow,At.setValue(R,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ri.envMap.value=Pe,ri.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&V.environment!==null&&(ri.envMapIntensity.value=V.environmentIntensity),Gn&&(At.setValue(R,"toneMappingExposure",v.toneMappingExposure),Ze.needsLights&&wt(ri,po),ae&&q.fog===!0&&K.refreshFogUniforms(ri,ae),K.refreshMaterialUniforms(ri,q,H,X,m.state.transmissionRenderTarget[E.id]),gl.upload(R,Mt(Ze),ri,fe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(gl.upload(R,Mt(Ze),ri,fe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(R,"center",F.center),At.setValue(R,"modelViewMatrix",F.modelViewMatrix),At.setValue(R,"normalMatrix",F.normalMatrix),At.setValue(R,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const xn=q.uniformsGroups;for(let Rn=0,nc=xn.length;Rn<nc;Rn++){const Rr=xn[Rn];U.update(Rr,di),U.bind(Rr,di)}}return di}function wt(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function vn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,V,$){const q=le.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),le.get(E.texture).__webglTexture=V,le.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){const $=le.get(E);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};const ii=R.createFramebuffer();this.setRenderTarget=function(E,V=0,$=0){C=E,A=V,b=$;let q=!0,F=null,ae=!1,ye=!1;if(E){const Pe=le.get(E);if(Pe.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(R.FRAMEBUFFER,null),q=!1;else if(Pe.__webglFramebuffer===void 0)fe.setupRenderTarget(E);else if(Pe.__hasExternalTextures)fe.rebindTextures(E,le.get(E.texture).__webglTexture,le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Be=E.depthTexture;if(Pe.__boundDepthTexture!==Be){if(Be!==null&&le.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(E)}}const He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ye=!0);const $e=le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[V])?F=$e[V][$]:F=$e[V],ae=!0):E.samples>0&&fe.useMultisampledRTT(E)===!1?F=le.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?F=$e[$]:F=$e,L.copy(E.viewport),N.copy(E.scissor),I=E.scissorTest}else L.copy(ie).multiplyScalar(H).floor(),N.copy(he).multiplyScalar(H).floor(),I=ze;if($!==0&&(F=ii),j.bindFramebuffer(R.FRAMEBUFFER,F)&&q&&j.drawBuffers(E,F),j.viewport(L),j.scissor(N),j.setScissorTest(I),ae){const Pe=le.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,$)}else if(ye){const Pe=le.get(E.texture),He=V;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pe.__webglTexture,$,He)}else if(E!==null&&$!==0){const Pe=le.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pe.__webglTexture,$)}y=-1},this.readRenderTargetPixels=function(E,V,$,q,F,ae,ye,Ie=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(Pe=Pe[ye]),Pe){j.bindFramebuffer(R.FRAMEBUFFER,Pe);try{const He=E.textures[Ie],$e=He.format,Be=He.type;if(!O.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-q&&$>=0&&$<=E.height-F&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie),R.readPixels(V,$,q,F,pe.convert($e),pe.convert(Be),ae))}finally{const He=C!==null?le.get(C).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,V,$,q,F,ae,ye,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(Pe=Pe[ye]),Pe)if(V>=0&&V<=E.width-q&&$>=0&&$<=E.height-F){j.bindFramebuffer(R.FRAMEBUFFER,Pe);const He=E.textures[Ie],$e=He.format,Be=He.type;if(!O.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie),R.readPixels(V,$,q,F,pe.convert($e),pe.convert(Be),0);const vt=C!==null?le.get(C).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,vt);const Rt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await e0(R,Rt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(Qe),R.deleteSync(Rt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,$=0){const q=Math.pow(2,-$),F=Math.floor(E.image.width*q),ae=Math.floor(E.image.height*q),ye=V!==null?V.x:0,Ie=V!==null?V.y:0;fe.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,ye,Ie,F,ae),j.unbindTexture()};const Yt=R.createFramebuffer(),$t=R.createFramebuffer();this.copyTextureToTexture=function(E,V,$=null,q=null,F=0,ae=null){ae===null&&(F!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=F,F=0):ae=0);let ye,Ie,Pe,He,$e,Be,Qe,vt,Rt;const Ot=E.isCompressedTexture?E.mipmaps[ae]:E.image;if($!==null)ye=$.max.x-$.min.x,Ie=$.max.y-$.min.y,Pe=$.isBox3?$.max.z-$.min.z:1,He=$.min.x,$e=$.min.y,Be=$.isBox3?$.min.z:0;else{const si=Math.pow(2,-F);ye=Math.floor(Ot.width*si),Ie=Math.floor(Ot.height*si),E.isDataArrayTexture?Pe=Ot.depth:E.isData3DTexture?Pe=Math.floor(Ot.depth*si):Pe=1,He=0,$e=0,Be=0}q!==null?(Qe=q.x,vt=q.y,Rt=q.z):(Qe=0,vt=0,Rt=0);const ft=pe.convert(V.format),Ze=pe.convert(V.type);let sn;V.isData3DTexture?(fe.setTexture3D(V,0),sn=R.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(fe.setTexture2DArray(V,0),sn=R.TEXTURE_2D_ARRAY):(fe.setTexture2D(V,0),sn=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,V.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,V.unpackAlignment);const gt=R.getParameter(R.UNPACK_ROW_LENGTH),di=R.getParameter(R.UNPACK_IMAGE_HEIGHT),us=R.getParameter(R.UNPACK_SKIP_PIXELS),Gn=R.getParameter(R.UNPACK_SKIP_ROWS),po=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ot.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ot.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,He),R.pixelStorei(R.UNPACK_SKIP_ROWS,$e),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Be);const At=E.isDataArrayTexture||E.isData3DTexture,ri=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const si=le.get(E),xn=le.get(V),Rn=le.get(si.__renderTarget),nc=le.get(xn.__renderTarget);j.bindFramebuffer(R.READ_FRAMEBUFFER,Rn.__webglFramebuffer),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let Rr=0;Rr<Pe;Rr++)At&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,le.get(E).__webglTexture,F,Be+Rr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,le.get(V).__webglTexture,ae,Rt+Rr)),R.blitFramebuffer(He,$e,ye,Ie,Qe,vt,ye,Ie,R.DEPTH_BUFFER_BIT,R.NEAREST);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||le.has(E)){const si=le.get(E),xn=le.get(V);j.bindFramebuffer(R.READ_FRAMEBUFFER,Yt),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,$t);for(let Rn=0;Rn<Pe;Rn++)At?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,si.__webglTexture,F,Be+Rn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,si.__webglTexture,F),ri?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xn.__webglTexture,ae,Rt+Rn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,xn.__webglTexture,ae),F!==0?R.blitFramebuffer(He,$e,ye,Ie,Qe,vt,ye,Ie,R.COLOR_BUFFER_BIT,R.NEAREST):ri?R.copyTexSubImage3D(sn,ae,Qe,vt,Rt+Rn,He,$e,ye,Ie):R.copyTexSubImage2D(sn,ae,Qe,vt,He,$e,ye,Ie);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ri?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(sn,ae,Qe,vt,Rt,ye,Ie,Pe,ft,Ze,Ot.data):V.isCompressedArrayTexture?R.compressedTexSubImage3D(sn,ae,Qe,vt,Rt,ye,Ie,Pe,ft,Ot.data):R.texSubImage3D(sn,ae,Qe,vt,Rt,ye,Ie,Pe,ft,Ze,Ot):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ae,Qe,vt,ye,Ie,ft,Ze,Ot.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ae,Qe,vt,Ot.width,Ot.height,ft,Ot.data):R.texSubImage2D(R.TEXTURE_2D,ae,Qe,vt,ye,Ie,ft,Ze,Ot);R.pixelStorei(R.UNPACK_ROW_LENGTH,gt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,di),R.pixelStorei(R.UNPACK_SKIP_PIXELS,us),R.pixelStorei(R.UNPACK_SKIP_ROWS,Gn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,po),ae===0&&V.generateMipmaps&&R.generateMipmap(sn),j.unbindTexture()},this.copyTextureToTexture3D=function(E,V,$=null,q=null,F=0){return Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,$,q,F)},this.initRenderTarget=function(E){le.get(E).__webglFramebuffer===void 0&&fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?fe.setTextureCube(E,0):E.isData3DTexture?fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?fe.setTexture2DArray(E,0):fe.setTexture2D(E,0),j.unbindTexture()},this.resetState=function(){A=0,b=0,C=null,j.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}class jM{constructor(){this._map=new Map}set(e,t,n=1){let i=this._map.get(e);return i?(i.target=t,i.multiplier=n):(i={current:t,target:t,multiplier:n,velocity:0},this._map.set(e,i)),i.current}get(e){var t;return((t=this._map.get(e))==null?void 0:t.current)??0}velocity(e){var t;return((t=this._map.get(e))==null?void 0:t.velocity)??0}update(e){for(const t of this._map.values())t.velocity=t.target-t.current,t.current+=t.velocity*Math.min(1,e*10*t.multiplier)}}function Sd(r=6){const e=(1+Math.exp(-r))/(1-Math.exp(-r));return t=>{const n=2*t-1;return((1-Math.exp(-r*n))/(1+Math.exp(-r*n))*e+1)/2}}const QM=r=>1-Math.pow(1-r,3);class eT{constructor(){this._vars=new Map}register(e,t=0){this._vars.set(e,{value:t,from:t,to:t,t:1,duration:1,ease:Sd(6),done:null})}animate(e,t,n=1,i=Sd(6)){const s=this._vars.get(e);if(!s)throw new Error(`Animator: unknown var ${e}`);return s.from=s.value,s.to=t,s.duration=Math.max(n,1e-6),s.t=0,s.ease=i,new Promise(o=>{s.done=o})}setNow(e,t){const n=this._vars.get(e);n&&(n.value=n.from=n.to=t,n.t=1)}get(e){var t;return((t=this._vars.get(e))==null?void 0:t.value)??0}update(e){for(const t of this._vars.values())t.t>=1||(t.t=Math.min(1,t.t+e/t.duration),t.value=t.from+(t.to-t.from)*t.ease(t.t),t.t>=1&&t.done&&(t.done(),t.done=null))}}const tT=`
vec3 sx_mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 sx_mod289(vec4 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 sx_permute(vec4 x){ return sx_mod289(((x*34.0)+1.0)*x); }
vec4 sx_taylorInv(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float simplex3(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = sx_mod289(i);
  vec4 p = sx_permute(sx_permute(sx_permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = sx_taylorInv(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`,Kl=`
float hash21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`,Jl=`
mat2 rot2(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
`,Ni=`
#define PI  3.14159265359
#define TPI 6.28318530718
#define HPI 1.57079632679
`,nT=`
vec3 hsv2rgb(vec3 h){
  return ((clamp(abs(fract(h.x + vec3(0.0, 2.0, 1.0) / 3.0) * 6.0 - 3.0) - 1.0, 0.0, 1.0) - 1.0) * h.y + 1.0) * h.z;
}
vec3 rgb2hsv(vec3 c){
  vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}
`,cm=`
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Ih=new Vn;Ih.setAttribute("position",new Jt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));Ih.setAttribute("uv",new Jt(new Float32Array([0,0,2,0,0,2]),2));class Ll{constructor(e,{width:t=64,height:n=64,fragmentShader:i,uniforms:s={},type:o=Ar,wrap:a=Mr}){this.renderer=e,this.rt=new Qi(t,n,{type:o,wrapS:a,wrapT:a,minFilter:In,magFilter:In,depthBuffer:!1}),this.uniforms={uTime:{value:0},uScreenAspectRatio:{value:1},...s},this.scene=new Ws,this.camera=new $l(-1,1,1,-1,0,1),this.mesh=new Lt(Ih,new cv({})),this.mesh.material.dispose(),this.mesh.material=new Ht({vertexShader:cm,fragmentShader:i,uniforms:this.uniforms,depthTest:!1,depthWrite:!1}),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}get texture(){return this.rt.texture}setSize(e,t){this.rt.setSize(Math.max(1,Math.round(e)),Math.max(1,Math.round(t)))}render(e){e!==void 0&&(this.uniforms.uTime.value=e);const t=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(t)}dispose(){this.rt.dispose(),this.mesh.material.dispose()}}const iT=`
${tT}
uniform float uTime;
uniform float uScreenAspectRatio;
varying vec2 vUv;

void main() {
  float t = uTime * 0.1;

  vec2 p = vUv * vec2(uScreenAspectRatio, 1.0) - 0.5;
  vec2 q = p * 0.5;

  // low-frequency warp field
  float wx = simplex3(vec3(q + 1234.0, t));
  float wy = simplex3(vec3(q + 5678.0, t + 10.0));
  vec2 warped = p * 0.6 + vec2(wx, wy) * 0.7;

  vec4 col;
  col.r = simplex3(vec3(warped + 1.0, t));
  col.g = simplex3(vec3(warped + 2.0, t + 1.0));
  col.b = simplex3(vec3(warped + 3.0, t + 2.0));
  // slow channel with its own warp — the zebra source
  col.a = simplex3(vec3(p + wx, uTime * 0.005 + 3.0));

  gl_FragColor = col * 0.5 + 0.5;
}
`;function rT(r){return new Ll(r,{width:64,height:64,fragmentShader:iT,type:Ar,wrap:Mr})}const ve=512;function Es(r){const e=document.createElement("canvas");e.width=e.height=ve;const t=e.getContext("2d");r(t);const n=t.getImageData(0,0,ve,ve);for(let i=0;i<n.data.length;i+=4){const s=(Math.random()-.5)*8;n.data[i]+=s,n.data[i+1]+=s,n.data[i+2]+=s}return t.putImageData(n,0,0),e}function Oc(r,e){r.fillStyle=`rgb(${e},${e},${e})`,r.fillRect(0,0,ve,ve)}function Fc(r,e,t){const n=r.createLinearGradient(0,0,0,ve);n.addColorStop(0,`rgb(${e},${e},${e})`),n.addColorStop(1,`rgb(${t},${t},${t})`),r.fillStyle=n,r.fillRect(0,0,ve,ve)}function kc(r,e,t,n,i=12){r.save(),r.translate(e,t),r.beginPath();for(let a=0;a<8;a++){const l=a/8*Math.PI*2+Math.PI/8,c=Math.cos(l)*n,u=Math.sin(l)*n;a===0?r.moveTo(c,u):r.lineTo(c,u)}r.closePath(),r.clip();const s=r.createRadialGradient(0,0,0,0,0,n);s.addColorStop(0,"rgb(255,255,255)"),s.addColorStop(.85,"rgb(235,235,235)"),s.addColorStop(1,"rgb(200,200,200)"),r.fillStyle=s,r.fillRect(-n,-n,n*2,n*2),r.strokeStyle="rgba(40,40,40,0.55)",r.lineWidth=Math.max(1,n*2/i*.15);const o=n*2/i;for(let a=0;a<=i;a++){const l=-n+a*o;r.beginPath(),r.moveTo(l,-n),r.lineTo(l,n),r.stroke(),r.beginPath(),r.moveTo(-n,l),r.lineTo(n,l),r.stroke()}r.restore()}function Bc(r,e,t,n){const i=r.createRadialGradient(e,t,0,e,t,n);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.4,"rgba(240,240,240,0.9)"),i.addColorStop(1,"rgba(240,240,240,0)"),r.fillStyle=i,r.beginPath(),r.arc(e,t,n,0,Math.PI*2),r.fill()}function sT(r,e,t=30){r.save(),r.beginPath();const n=0,i=ve/2+-20;r.moveTo(n,0),r.lineTo(i+40,0),r.bezierCurveTo(i-30,ve*.35,i+20,ve*.7,i,ve),r.lineTo(n,ve),r.closePath(),r.fillStyle=`rgb(${t},${t},${t})`,r.fill(),r.restore()}function oT(){const r=Es(a=>{Fc(a,208,172),a.fillStyle="rgb(24,24,24)",a.beginPath(),a.moveTo(ve,0),a.lineTo(ve*.62,0),a.lineTo(ve,ve*.3),a.closePath(),a.fill(),Bc(a,ve*.94,ve*.48,18),a.fillStyle="rgb(150,150,150)",a.fillRect(ve*.965,0,ve*.035,ve)}),e=Es(a=>{Oc(a,26),a.fillStyle="rgb(45,45,45)",a.fillRect(ve*.1,ve*.45,ve*.1,ve*.4),a.fillStyle="rgb(60,60,60)",a.fillRect(ve*.3,ve*.55,ve*.14,ve*.3),a.fillStyle="rgb(190,190,190)",a.beginPath(),a.moveTo(ve*.35,ve),a.lineTo(ve,ve),a.lineTo(ve,ve*.86),a.closePath(),a.fill(),kc(a,ve*.76,ve*.22,ve*.19,12)}),t=Es(a=>{Oc(a,32),a.strokeStyle="rgba(20,20,20,0.6)",a.lineWidth=3;for(let l=-ve;l<ve*2;l+=42)a.beginPath(),a.moveTo(l,0),a.lineTo(l+ve*.5,ve),a.stroke(),a.beginPath(),a.moveTo(l,ve),a.lineTo(l+ve*.5,0),a.stroke();Bc(a,ve*.52,ve*.5,6)}),n=Es(a=>{Fc(a,196,176),a.fillStyle="rgb(28,28,28)",a.beginPath(),a.moveTo(0,ve),a.lineTo(0,ve*.8),a.lineTo(ve*.18,ve),a.closePath(),a.fill()}),i=Es(a=>{Fc(a,205,175),sT(a,"left",28),kc(a,ve*.07,ve*.3,ve*.13,10),a.fillStyle="rgb(205,205,205)",a.fillRect(ve*.38,ve*.3,ve*.1,ve*.42),Bc(a,ve*.27,ve*.42,12)}),s=Es(a=>{Oc(a,40);const l=a.createLinearGradient(0,0,ve*.4,0);l.addColorStop(0,"rgb(200,200,200)"),l.addColorStop(1,"rgb(160,160,160)"),a.fillStyle=l,a.fillRect(0,0,ve*.36,ve),a.fillStyle="rgb(185,185,185)",a.fillRect(0,ve*.82,ve,ve*.18),a.fillStyle="rgb(22,22,22)",a.fillRect(ve*.62,ve*.55,ve*.2,ve*.3),a.fillStyle="rgb(58,40,34)",a.fillRect(ve*.84,ve*.6,ve*.13,ve*.25),kc(a,ve*.52,ve*.16,ve*.21,12)}),o=new Rh([r,e,t,n,i,s]);return o.needsUpdate=!0,o.colorSpace=on,o}function Nh(r){const e=new Dl(r);return e.colorSpace=on,e.anisotropy=4,e.wrapS=Mr,e.wrapT=Mr,e}function aT(r,e,t,n,i,s,o){const a=o,l=(c,u,f,h)=>r.fillRect(t+c,n+u,f,h);switch(e){case"A":{r.beginPath(),r.moveTo(t+i/2,n),r.lineTo(t+i,n+s),r.lineTo(t,n+s),r.closePath();const c=i*.42,u=s*.42,f=t+i/2,h=n+s*.5;r.moveTo(f,h),r.lineTo(f-c/2,h+u),r.lineTo(f+c/2,h+u),r.closePath(),r.fill("evenodd");break}case"L":l(0,0,a,s),l(0,s-a,i,a);break;case"C":l(0,0,i,a),l(0,0,a,s),l(0,s-a,i,a);break;case"H":l(0,0,a,s),l(i-a,0,a,s),l(0,(s-a)/2,i,a);break;case"E":l(0,0,a,s),l(0,0,i,a),l(0,(s-a)/2,i*.82,a),l(0,s-a,i,a);break;case"W":{const c=a*.9;r.save(),r.beginPath(),r.moveTo(t,n),r.lineTo(t+c,n),r.lineTo(t+i*.3,n+s),r.lineTo(t+i*.3-c,n+s),r.closePath(),r.moveTo(t+i*.3-c,n+s),r.lineTo(t+i*.3,n+s),r.lineTo(t+i*.5+c/2,n+s*.25),r.lineTo(t+i*.5-c/2,n+s*.25),r.closePath(),r.fill(),r.beginPath(),r.moveTo(t+i-c,n),r.lineTo(t+i,n),r.lineTo(t+i*.7,n+s),r.lineTo(t+i*.7-c,n+s),r.closePath(),r.moveTo(t+i*.7-c,n+s),r.lineTo(t+i*.7,n+s),r.lineTo(t+i*.5+c/2,n+s*.25),r.lineTo(t+i*.5-c/2,n+s*.25),r.closePath(),r.fill(),r.restore();break}case"O":l(0,0,i,a),l(0,s-a,i,a),l(0,0,a,s),l(i-a,0,a,s);break;case"R":l(0,0,a,s),l(0,0,i,a),l(i-a,0,a,s*.5),l(0,s*.5-a/2,i,a),r.beginPath(),r.moveTo(t+i*.45,n+s*.5),r.lineTo(t+i*.45+a,n+s*.5),r.lineTo(t+i,n+s),r.lineTo(t+i-a,n+s),r.closePath(),r.fill();break;case"K":l(0,0,a,s),r.beginPath(),r.moveTo(t+a,n+s*.5),r.lineTo(t+i-a,n),r.lineTo(t+i,n),r.lineTo(t+a*1.6,n+s*.55),r.closePath(),r.fill(),r.beginPath(),r.moveTo(t+a,n+s*.5),r.lineTo(t+a*1.6,n+s*.45),r.lineTo(t+i,n+s),r.lineTo(t+i-a,n+s),r.closePath(),r.fill();break;case"S":{l(0,0,i,a),l(0,0,a,s*.5),l(0,(s-a)/2,i,a),l(i-a,s*.5,a,s*.5),l(0,s-a,i,a);break}case"V":r.beginPath(),r.moveTo(t,n),r.lineTo(t+a,n),r.lineTo(t+i/2+a/2,n+s),r.lineTo(t+i/2-a/2,n+s),r.closePath(),r.fill(),r.beginPath(),r.moveTo(t+i-a,n),r.lineTo(t+i,n),r.lineTo(t+i/2+a/2,n+s),r.lineTo(t+i/2-a/2,n+s),r.closePath(),r.fill();break;case"I":l((i-a)/2,0,a,s);break}}function lT(r,e,t,n,i){const s=.34*n,o=.34*i,a=(n/2-s)/(n-s),l=i/2-a*(i-o),c=(i/2-o)/(i-o),u=n/2-c*(n-s),f=e+n/2,h=t+i/2,d=[[-n/2,-i/2],[-n/2+s,-i/2],[0,-l],[n/2-s,-i/2],[n/2,-i/2],[n/2,-i/2+o],[u,0],[n/2,i/2-o],[n/2,i/2],[n/2-s,i/2],[0,l],[-n/2+s,i/2],[-n/2,i/2],[-n/2,i/2-o],[-u,0],[-n/2,-i/2+o]];r.beginPath(),r.moveTo(f+d[0][0],h+d[0][1]);for(let p=1;p<d.length;p++)r.lineTo(f+d[p][0],h+d[p][1]);r.closePath(),r.fill()}function Oh(r,e,t,n,i={}){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");o.fillStyle="#ffffff";const a=n*(i.stroke??.24),l=n*(i.gap??.16),c={A:1.15,W:1.35,M:1.3,I:.34,L:.82,C:.92,H:1,E:.9,O:1,R:.95,K:1,S:.92,V:1.1,X:1.1};let u=0;for(const d of r)u+=n*(c[d]??1)+l;u-=l;let f=(e-u)/2;const h=(t-n)/2;for(const d of r){const p=n*(c[d]??1);d==="X"?lT(o,f,h,p,n):aT(o,d,f,h,p,n,a),f+=p+l}return s}function cT(){return Nh(Oh("XERO",1204,250,190,{stroke:.22,gap:.2}))}function uT(){return Nh(Oh("SERVICES",1074,192,148,{stroke:.24,gap:.12}))}const yd=[{font:"700 $px Archivo, Arial, sans-serif",track:.03,alpha:1},{font:'400 $px "IBM Plex Mono", monospace',track:.26,alpha:.72},{blocky:!0,alpha:.92},{font:"200 $px Inter, Arial, sans-serif",track:.16,alpha:.58},{font:"600 $px Archivo, Arial, sans-serif",track:.02,alpha:.66,outline:!0},{font:"500 $px Inter, Arial, sans-serif",track:.34,alpha:.8},{font:'300 $px "IBM Plex Mono", monospace',track:.14,alpha:.52,outline:!0},{font:"700 $px Archivo, Arial, sans-serif",track:0,alpha:.88,scaleX:.6},{font:'400 $px "IBM Plex Mono", monospace',track:.08,alpha:.95},{blocky:!0,alpha:.6},{font:"600 $px Inter, Arial, sans-serif",track:.05,alpha:.74,outline:!0},{font:"700 $px Archivo, Arial, sans-serif",track:.18,alpha:.62,scaleX:1.25},{font:"300 $px Inter, Arial, sans-serif",track:.42,alpha:.55},{font:"700 $px Archivo, Arial, sans-serif",track:.01,alpha:.7,outline:!0},{font:'400 $px "IBM Plex Mono", monospace',track:.2,alpha:.85,scaleX:.75},{blocky:!0,alpha:.78}],Xu=4,hT=4,Ul=512,Fs=176;function fT(r,e,t,n){const i="WORKS";if(r.save(),r.translate(t,n),r.globalAlpha=e.alpha??1,e.blocky){const o=Oh(i,Ul,Fs,Fs*.52,{stroke:.2,gap:.16});r.drawImage(o,0,0),r.restore();return}const s=Fs*.54;r.font=e.font.replace("$",String(Math.round(s))),r.textAlign="center",r.textBaseline="middle",r.letterSpacing=`${(e.track??0)*s}px`,r.translate(Ul/2,Fs/2),e.scaleX&&r.scale(e.scaleX,1),e.outline?(r.strokeStyle="#ffffff",r.lineWidth=Math.max(1.5,s*.045),r.strokeText(i,0,0)):(r.fillStyle="#ffffff",r.fillText(i,0,0)),r.restore()}function Md(r){const e=r.getContext("2d");e.clearRect(0,0,r.width,r.height);for(let t=0;t<yd.length;t++){const n=t%Xu,i=Math.floor(t/Xu);fT(e,yd[t],n*Ul,i*Fs)}}function dT(){var t;const r=document.createElement("canvas");r.width=Ul*Xu,r.height=Fs*hT,Md(r);const e=Nh(r);if((t=document.fonts)!=null&&t.ready){const n=["700 100px Archivo","600 100px Archivo",'400 100px "IBM Plex Mono"','300 100px "IBM Plex Mono"',"200 100px Inter","300 100px Inter","500 100px Inter","600 100px Inter"];Promise.allSettled(n.map(i=>document.fonts.load(i,"WORKS"))).then(()=>document.fonts.ready).then(()=>{Md(r),e.needsUpdate=!0}).catch(()=>{})}return e}const Mi=r=>`/${r}`.replace(/([^:])\/{2,}/g,"$1/"),Td=[{title:"COGNEXA",sub:"AI SYSTEMS + AUTOMATION",pal:["#2EE6FF","#0E5C77","#05070A"],img:Mi("img/works/cognexa.jpg")},{title:"TINY HOMES SA",sub:"CONFIGURATOR + PAID SEARCH",pal:["#FF6A1F","#7A2E0C","#05070A"],img:Mi("img/works/kv-01.jpg?v=20261030")},{title:"OTAKU KULTURE",sub:"ANIME + CAR CULTURE MERCH",pal:["#2EE6FF","#0E5C77","#05070A"],img:Mi("img/works/otaku-kulture.jpg")},{title:"CAJEE BOTES",sub:"BOOKINGS + LOCAL SEARCH",pal:["#2EE6FF","#0E5C77","#05070A"],img:Mi("img/works/cajee-botes.jpg")},{title:"VITAL SOCKS",sub:"CUSTOM SHOPIFY + SEO",pal:["#2EE6FF","#0E5C77","#05070A"],img:Mi("img/works/vital-socks.jpg")},{title:"AUSTEK ENGINEERING",sub:"INDUSTRIAL SITE + LOCAL SEO",pal:["#FF6A1F","#7A2E0C","#05070A"],img:Mi("img/works/austek-engineering.jpg")},{title:"PEAK LEADS",sub:"3D SITE + SEO",pal:["#2EE6FF","#0E5C77","#05070A"],img:Mi("img/works/peak-leads.jpg")}],pT=[{title:"WEB",sub:"SITES + LANDING PAGES",pal:["#FF6A1F","#7A2E0C","#05070A"],img:Mi("img/works/service-web.jpg?v=20261030")},{title:"SEARCH",sub:"AI + TRADITIONAL",pal:["#2EE6FF","#0E5C77","#05070A"],img:Mi("img/works/service-search.jpg")},{title:"",sub:"",pal:["#EAF2F5","#BFE9F5","#8FD8EE"],bright:!0,img:Mi("img/works/cognexa-reel.jpg")}];function mT(r){let e=r*2654435761+1013904223>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function bd(r,e,t,n,i,s=0){const o=mT(i),[a,l,c]=n.pal,u=r.createLinearGradient(0,0,e,t);u.addColorStop(0,a),u.addColorStop(.55,l),u.addColorStop(1,c),r.fillStyle=u,r.fillRect(0,0,e,t);for(let f=0;f<8;f++){r.save(),r.translate(e*o(),t*o()),r.rotate(o()*Math.PI+s*.1*(f%2?1:-1)),r.globalAlpha=n.bright?.08+o()*.1:.1+o()*.18,r.fillStyle=n.bright||f%2?"#ffffff":"#000000";const h=e*(.04+o()*.08);r.fillRect(-e,-h/2,e*2,h),r.restore()}for(let f=0;f<12;f++){r.save();const h=e*o()+Math.sin(s*.7+f)*14,d=t*o()+Math.cos(s*.5+f*1.7)*10;r.translate(h,d),r.rotate(o()*Math.PI+s*.15),r.globalAlpha=.16+o()*.22,r.fillStyle="#ffffff";const p=22+o()*90;r.beginPath(),r.moveTo(0,-p/2),r.lineTo(p/2,p/2),r.lineTo(-p/2,p/2),r.closePath(),r.fill(),r.restore()}r.save(),r.textAlign="center",r.fillStyle="#ffffff",r.shadowColor="rgba(0,0,0,0.5)",r.shadowBlur=26,r.font=`700 ${Math.round(t*.18)}px "Archivo", "Helvetica Neue", sans-serif`,r.fillText(n.title,e/2,t*.52),r.globalAlpha=.85,r.font=`400 ${Math.round(t*.055)}px "IBM Plex Mono", monospace`,r.fillText(n.sub??"",e/2,t*.62),r.restore(),r.globalAlpha=1,r.fillStyle="rgba(0,0,0,0.06)";for(let f=0;f<t;f+=4)r.fillRect(0,f,e,1.2)}class gT{constructor(){this.count=Td.length,this._works=Td.map((e,t)=>this._make(e,t,1024,576)),this._service=pT.map((e,t)=>this._make(e,100+t,e.img?1600:1024,e.img?900:576))}_make(e,t,n,i){const s=document.createElement("canvas");s.width=n,s.height=i;const o=s.getContext("2d");bd(o,n,i,e,t);const a=new Dl(s);a.colorSpace=on,a.wrapS=a.wrapT=jo,a.anisotropy=4;const l=document.createElement("canvas");l.width=64,l.height=36,l.getContext("2d").drawImage(s,0,0,64,36);const c=new Dl(l);c.colorSpace=on,c.wrapS=c.wrapT=jo;const u={canvas:s,ctx:o,tex:a,blurTex:c,spec:e,seed:t,aspect:n/i,hasImage:!1};if(e.img){const f=new Image;f.crossOrigin="anonymous",f.onload=()=>{const h=Math.max(n/f.width,i/f.height),d=f.width*h,p=f.height*h;o.clearRect(0,0,n,i),o.drawImage(f,(n-d)/2,(i-p)/2,d,p),a.wrapS=a.wrapT=Ai,a.needsUpdate=!0,l.getContext("2d").drawImage(s,0,0,64,36),c.needsUpdate=!0,u.hasImage=!0},f.onerror=()=>{console.warn("[px] works art failed to load, keeping generated art:",e.img)},f.src=e.img}return u}workTexture(e){var t;return((t=this._works[e])==null?void 0:t.tex)??null}workBlurTexture(e){var t;return((t=this._works[e])==null?void 0:t.blurTex)??null}workAspect(e){var t;return((t=this._works[e])==null?void 0:t.aspect)??16/9}workHasImage(e){var t;return((t=this._works[e])==null?void 0:t.hasImage)===!0}serviceTexture(e){var t;return((t=this._service[e])==null?void 0:t.tex)??null}serviceBlurTexture(e){var t;return((t=this._service[e])==null?void 0:t.blurTex)??null}update(e){if(this._last||(this._last=0),!(e-this._last<.12)){this._last=e;for(const t of this._service)t.hasImage||(bd(t.ctx,t.canvas.width,t.canvas.height,t.spec,t.seed,e),t.tex.needsUpdate=!0)}}dispose(){var e;for(const t of[...this._works,...this._service])t.tex.dispose(),(e=t.blurTex)==null||e.dispose()}}const _T=4,vT=`
uniform sampler2D uNoiseTex;
varying vec2 vUv;
void main() {
  vec4 n = texture2D(uNoiseTex, vUv);
  vec3 o = vec3(
    smoothstep(0.5, 1.0, n.x),
    smoothstep(0.2, 1.0, n.y),
    smoothstep(0.0, 1.0, n.z)
  );
  o *= vec3(0.10, 0.66, 0.90);
  gl_FragColor = vec4(o, 1.0);
}
`,xT=`
uniform sampler2D uNoiseTex;
varying vec2 vUv;
void main() {
  vec4 n = texture2D(uNoiseTex, vUv);
  float bands = step(0.5, fract(n.w * 9.0));
  gl_FragColor = vec4(vec3(bands), 1.0);
}
`,ST=`
uniform sampler2D uNoiseTex;
varying vec2 vUv;
void main() {
  vec4 n = texture2D(uNoiseTex, vUv);
  vec3 c = vec3(0.020, 0.027, 0.039);                                  // ink ground (--bg)
  c = mix(c, vec3(0.180, 0.902, 1.000), smoothstep(0.42, 0.92, n.w));  // signal cyan (--signal)
  c = mix(c, vec3(1.000, 0.416, 0.122), smoothstep(0.82, 1.0, n.y));   // conversion amber (--heat), sparse
  gl_FragColor = vec4(c, 1.0);
}
`,yT=`
${Ni}
${Kl}
${Jl}
// atlas cell is 512x176. 6 cells across fills the grid without shrinking the
// word past reading size (~65 words on a 16:9 screen); at 4 it read as a few
// big fragments cropped by the frame rather than a field.
#define WORKS_CELL_ASPECT 2.909
#define WORKS_COLS_ON_SCREEN 6.0
attribute vec3 instancePosition;
attribute vec2 instanceScale;
attribute vec4 instanceID;
attribute float instanceDepth;
uniform vec3 uScale;
uniform sampler2D uPointerTex;
uniform float uUVShift;
uniform float uUVShiftPower;
uniform float uUVShiftHash;
uniform float uBlackOut;
uniform float uBlackOutHash;
uniform float uPatternSelect;
uniform float uScroll;          // raw works progress
uniform float uScrollPage;      // fract of smoothed works page
uniform float uWorks1Aspect;
uniform float uWorks2Aspect;
uniform float uScreenAspectRatio;
uniform float uWorksTitleProgress;

varying vec2 vUv;
varying vec2 vGlobalUv;
varying vec2 vScreenUv;
varying vec2 vWorksUv1;
varying vec2 vWorksUv2;
varying vec2 vWorksTitleUv;
varying float vDisplayWorks;
varying float vBlackOut;
varying float vPatternSelect;
varying float vSideFace;
varying float vEmitSide;
varying vec4 vInstanceID;

void main() {
  vec3 pos = position;

  // seams: shrink tiles by depth so black shows through between panels
  pos.xy *= 1.0 - 0.003 * pow(2.0, instanceDepth);
  pos.xy *= instanceScale;
  vec3 flat_ = pos;

  // where is this tile on screen? (used for pointer wake + works sweep)
  vec4 offMv = modelViewMatrix * vec4(instancePosition * uScale, 1.0);
  vec4 offClip = projectionMatrix * offMv;
  offClip.xyz /= offClip.w;
  vec2 tileScreenUv = offClip.xy * 0.5 + 0.5;
  vec4 pointer = texture2D(uPointerTex, tileScreenUv);

  // works art sweeps in from the left as the section scrolls
  float sweep = smoothstep(0.0, 0.3, -tileScreenUv.x + uScroll * float(${_T}) * 1.6);
  float fadeOut = smoothstep(1.0, 0.9, uScroll);
  vDisplayWorks = sweep * fadeOut;

  vPatternSelect = step(0.5, uPatternSelect);

  // bend the flat -0.5..0.5 layout onto a half cylinder
  pos += instancePosition;
  vec3 flatWorld = flat_ + instancePosition;
  flatWorld.x *= uScale.x;
  flatWorld.y *= uScale.y;

  float theta = pos.x * PI;
  vec3 bent = pos;
  bent.x = 0.0;
  bent.xz *= rot2(HPI);
  bent.z -= uScale.x / 2.0;
  bent.y *= uScale.y * 1.5;
  bent.xz *= rot2(-theta);

  vec4 mv = modelViewMatrix * vec4(bent, 1.0);
  gl_Position = projectionMatrix * mv;

  vSideFace = abs(normal.z);
  vEmitSide = length(pointer.xy);
  vUv = uv;
  vGlobalUv = instancePosition.xy + 0.5 + (uv - 0.5) * instanceScale;
  vInstanceID = instanceID;

  // screen-space uv of the *unbent* layout — patterns read as flat images
  vec4 suvMv = modelViewMatrix * vec4(flatWorld * 0.5, 1.0);
  vec4 suvClip = projectionMatrix * suvMv;
  vScreenUv = suvClip.xy / suvClip.w * 0.5 + 0.5;

  // per-tile uv-shift glitch (quantised hash states)
  float shiftHash = floor(uUVShiftHash * 5.0) / 5.0;
  vec2 us = vec2(
    hash21(instanceID.xy + shiftHash),
    hash21(instanceID.xy + shiftHash + 10.0)
  ) - 0.5;
  us *= uUVShiftPower * step(hash21(instanceID.xy + shiftHash), uUVShift);
  vScreenUv += us;

  float boHash = floor(uBlackOutHash * 5.0) / 5.0;
  vBlackOut = step(hash21(instanceID.xy + boHash), uBlackOut);

  // WORKS field: the 4x4 atlas tiled across the whole wall, so the word reads
  // everywhere in the background instead of one band sweeping past.
  //
  // Aspect has to be unwound before the rotation, or the non-uniform scale
  // after it shears the letterforms. Work in units of screen height, rotate
  // there, then divide by the on-screen size of one whole atlas.
  vec2 wt = vScreenUv - 0.5;
  wt.x *= uScreenAspectRatio;
  wt *= rot2(-0.05);
  float cellW = uScreenAspectRatio / WORKS_COLS_ON_SCREEN;
  float cellH = cellW / WORKS_CELL_ASPECT;
  wt /= vec2(cellW * 4.0, cellH * 4.0);   // 4x4 cells per atlas
  wt.x += uWorksTitleProgress * 0.12;     // gentle drift, not a spin
  vWorksTitleUv = wt + 0.5;

  // adjacent works art slide (outgoing left, incoming from the right)
  vec2 wShift = vec2(0.0, hash21(instanceID.yz) - 0.5);
  float slide = 0.5;
  vWorksUv1 = vScreenUv - us - wShift * pow(uScrollPage, 2.0);
  vWorksUv1.x -= uScrollPage * slide;
  vWorksUv2 = vScreenUv - us - wShift * pow(1.0 - uScrollPage, 2.0);
  vWorksUv2.x += (1.0 - uScrollPage) * slide;

  // cover-fit both works uvs
  if (uScreenAspectRatio < uWorks1Aspect) {
    vWorksUv1.x = (vWorksUv1.x - 0.5) * (uScreenAspectRatio / uWorks1Aspect) + 0.5;
  } else {
    vWorksUv1.y = (vWorksUv1.y - 0.5) / (uScreenAspectRatio / uWorks1Aspect) + 0.5;
  }
  if (uScreenAspectRatio < uWorks2Aspect) {
    vWorksUv2.x = (vWorksUv2.x - 0.5) * (uScreenAspectRatio / uWorks2Aspect) + 0.5;
  } else {
    vWorksUv2.y = (vWorksUv2.y - 0.5) / (uScreenAspectRatio / uWorks2Aspect) + 0.5;
  }
}
`,MT=`
${Ni}
${Kl}
${nT}
uniform float uTime;
uniform vec2 uScreenResolution;
uniform sampler2D uLogoTex;
uniform sampler2D uPatternCurrent;
uniform sampler2D uPatternNext;
uniform float uLogoDisplayType;
uniform float uScrollPage;
uniform sampler2D uWorks1Tex;
uniform float uWorks1Loaded;
uniform sampler2D uWorks2Tex;
uniform float uWorks2Loaded;
uniform sampler2D uWorksTitleTex;
uniform float uWorksTitleProgress;

varying vec2 vUv;
varying vec2 vGlobalUv;
varying vec2 vScreenUv;
varying vec2 vWorksUv1;
varying vec2 vWorksUv2;
varying vec2 vWorksTitleUv;
varying float vDisplayWorks;
varying float vBlackOut;
varying float vPatternSelect;
varying float vSideFace;
varying float vEmitSide;
varying vec4 vInstanceID;

void main() {
  vec4 o = vec4(0.0, 0.0, 0.0, 1.0);
  vec2 fragUv = gl_FragCoord.xy / uScreenResolution;

  float bandVis = smoothstep(0.1, 0.3, uWorksTitleProgress) * smoothstep(1.0, 0.9, uWorksTitleProgress);

  vec3 pat1 = texture2D(uPatternCurrent, vScreenUv).rgb;
  vec3 pat2 = texture2D(uPatternNext, vScreenUv).rgb;
  o.rgb = mix(pat1, pat2, vPatternSelect);
  o.rgb *= 1.0 - bandVis * 0.5;
  o.rgb *= 1.0 - vBlackOut;

  // XERO wordmark tiling
  vec2 logoUv = vScreenUv;
  if (uLogoDisplayType < 0.5) {
    logoUv = vGlobalUv - 0.5;
    logoUv.y *= 1204.0 / 250.0;
    logoUv += 0.5;
    vec2 tile = logoUv * 2.0;
    tile.x += sin(floor(tile.y) * 3.0 + uTime) * 0.1;
    logoUv = fract(tile) * 1.3;
  } else if (uLogoDisplayType < 1.5) {
    logoUv = vGlobalUv - 0.5;
    logoUv.y *= 1204.0 / 250.0;
    logoUv *= 1.1;
    logoUv += 0.5;
    vec2 tile = logoUv;
    tile.x += uTime * 0.05 * sign(floor(tile.y));
    logoUv = fract(tile);
    if (abs(floor(tile.y)) < 0.5) logoUv = vec2(0.0);
  } else {
    logoUv = vUv - 0.5;
    logoUv.x /= 1204.0 / 250.0;
    logoUv += 0.5;
    logoUv.y -= uTime * 0.5 * vInstanceID.x;
    logoUv.y = fract(logoUv.y);
    logoUv = (logoUv - 0.5) * (1.3 + vInstanceID.z * 5.0) + 0.5;
    logoUv.x -= 0.38;
    if (logoUv.x > 0.23 || logoUv.x < 0.0 || logoUv.y > 1.0 || logoUv.y < 0.0 || vInstanceID.y < 0.0) {
      logoUv = vec2(0.0);
    }
  }
  vec4 logo = texture2D(uLogoTex, logoUv);
  float logoMask = step(0.5, logo.a) * step(0.0, logoUv.y) * step(logoUv.y, 1.0);
  o.rgb += logoMask * 0.2 * (1.0 - bandVis);

  // WORKS band burned in
  // alpha carries the per-cell weighting painted into the atlas
  vec3 band = vec3(texture2D(uWorksTitleTex, vWorksTitleUv).a) * bandVis;

  // works art wipe between adjacent works
  vec3 t1 = texture2D(uWorks1Tex, vWorksUv1).rgb * uWorks1Loaded;
  vec3 t2 = texture2D(uWorks2Tex, vWorksUv2).rgb * uWorks2Loaded;
  float blurW = 0.03;
  vec3 workCol = mix(t1, t2, smoothstep(fragUv.x - blurW, fragUv.x + blurW, uScrollPage * (1.0 + blurW * 2.0) - blurW));
  workCol *= 0.85;  // the wall carries a glow of the art, not a flat wash
  workCol *= mix(1.0, hash21(gl_FragCoord.xy / 1000.0), 0.1);
  vec3 hsv = rgb2hsv(workCol);
  workCol = hsv2rgb(vec3(hsv.x, hsv.y * 2.0, hsv.z));
  o.rgb = mix(o.rgb, workCol, vDisplayWorks);
  o.a = min(o.a + vDisplayWorks, 1.0);

  // per-tile falloff, band overlay, dot matrix, wall vignette
  o.rgb *= smoothstep(1.9, 0.1, length(vUv - 0.5));
  // Background, not foreground: at 0.62 the field competed with the hero copy
  // and washed the refraction out of the glass mark in front of it.
  o.rgb += band * 0.45;
  float dotw = smoothstep(0.5, 0.2, length(fract(vGlobalUv * 1800.0 * 0.23) - 0.5));
  dotw = mix(dotw, 1.0, 0.6) * 0.9;
  o.rgb *= dotw;
  o.rgb *= smoothstep(0.55, 0.05, length(vGlobalUv - 0.5));

  // front faces show the pattern; box sides glow near the pointer,
  // and the whole tile patch brightens inside the cursor wake
  o.rgb *= vSideFace;
  o.rgb *= 1.0 + min(vEmitSide * 2.2, 1.4);
  o.rgb += (1.0 - vSideFace) * 0.9 * vEmitSide * (0.08 + vDisplayWorks);

  o.rgb *= 0.5;
  gl_FragColor = o;
}
`;function TT(){const r=new ls(1,1,.005,2,2,1),e=new fv;e.index=r.index,e.attributes.position=r.attributes.position,e.attributes.normal=r.attributes.normal,e.attributes.uv=r.attributes.uv;const t=[],n=[],i=[],s=[],o=(l,c,u,f)=>{t.push(l,c,0),n.push(u,u),i.push(Math.random(),Math.random(),Math.random(),Math.random()),s.push(f)},a=(l,c,u,f)=>{if(f>=4||f===3&&Math.random()<.5){o(l,c,u,f);return}const h=u/4;a(l-h,c-h,u/2,f+1),a(l+h,c-h,u/2,f+1),a(l-h,c+h,u/2,f+1),a(l+h,c+h,u/2,f+1)};return a(0,0,1,1),e.setAttribute("instancePosition",new Ba(new Float32Array(t),3)),e.setAttribute("instanceScale",new Ba(new Float32Array(n),2)),e.setAttribute("instanceID",new Ba(new Float32Array(i),4)),e.setAttribute("instanceDepth",new Ba(new Float32Array(s),1)),e.instanceCount=s.length,e}class bT{constructor(e,{noiseTexture:t,logoTexture:n,worksTitleTexture:i,pointerTexture:s,media:o}){this.renderer=e,this.media=o;const a=(l,c)=>{const u=new Ll(e,{width:256,height:256,fragmentShader:l,uniforms:{uNoiseTex:{value:t}},wrap:Mr});return u.ratio=c,u};this.patterns=[a(vT,.3),a(xT,.8),a(ST,.8)],this._patternParams=[{blackOut:0,blackOutRandom:0,uvShift:0},{blackOut:0,blackOutRandom:.5,uvShift:.5},{blackOut:0,blackOutRandom:.5,uvShift:.5}],this._current=2,this._next=1,this.uniforms={uTime:{value:0},uScale:{value:new W(14.8,14.8,1)},uScreenResolution:{value:new me(1,1)},uScreenAspectRatio:{value:16/9},uPointerTex:{value:s},uPatternCurrent:{value:this.patterns[this._current].texture},uPatternNext:{value:this.patterns[this._next].texture},uPatternSelect:{value:0},uUVShift:{value:0},uUVShiftPower:{value:0},uUVShiftHash:{value:0},uBlackOut:{value:0},uBlackOutHash:{value:0},uLogoTex:{value:n},uLogoDisplayType:{value:0},uWorksTitleTex:{value:i},uWorksTitleProgress:{value:0},uScroll:{value:0},uScrollPage:{value:0},uWorks1Tex:{value:o.workTexture(0)},uWorks2Tex:{value:o.workTexture(0)},uWorks1Loaded:{value:0},uWorks2Loaded:{value:0},uWorks1Aspect:{value:16/9},uWorks2Aspect:{value:16/9}},this.mesh=new Lt(TT(),new Ht({vertexShader:yT,fragmentShader:MT,uniforms:this.uniforms,side:Ln,transparent:!0})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this._nextPatternAt=1.5,this._nextBlackoutAt=1,this._nextUvShiftAt=.5,this._uvShiftAnim={from:0,to:0,t0:0,dur:.8},this._hashAnimBO={from:0,to:0,t0:0,dur:.3},this._hashAnimUV={from:0,to:0,t0:0,dur:.3}}resize(e,t,n){const i=2*Math.abs(n.position.z)*Math.tan($r.degToRad(n.fov)/2),s=Math.max(i,i*n.aspect);this.uniforms.uScale.value.set(s,s,1),this.uniforms.uScreenResolution.value.set(e,t),this.uniforms.uScreenAspectRatio.value=e/t;const o=.5;for(const a of this.patterns)a.setSize(e*o*a.ratio,t*o*a.ratio)}setWorksProgress(e,t){this.uniforms.uScroll.value=e;const n=Math.floor(t),i=t-n;this.uniforms.uScrollPage.value=i;const s=Math.min(this.media.count-1,Math.max(0,n-1)),o=Math.min(this.media.count-1,Math.max(0,n));this.uniforms.uWorks1Tex.value=this.media.workBlurTexture(s),this.uniforms.uWorks2Tex.value=this.media.workBlurTexture(o),this.uniforms.uWorks1Loaded.value=n>=1?1:0,this.uniforms.uWorks2Loaded.value=t>=.001?1:0,this.uniforms.uWorks1Aspect.value=this.media.workAspect(s),this.uniforms.uWorks2Aspect.value=this.media.workAspect(o)}setWorksTitleProgress(e){this.uniforms.uWorksTitleProgress.value=e}update(e){if(this.uniforms.uTime.value=e,this.patterns[this._current].render(e),this.patterns[this._next].render(e),e>=this._nextPatternAt){this._current=this._next;let i=Math.floor(Math.random()*this.patterns.length);i===this._current&&(i=(i+1)%this.patterns.length),this._next=i,this.uniforms.uPatternCurrent.value=this.patterns[this._current].texture,this.uniforms.uPatternNext.value=this.patterns[this._next].texture,this.uniforms.uPatternSelect.value=0,setTimeout(()=>{this.uniforms.uPatternSelect.value=1},16),this._nextPatternAt=e+1+Math.random()}const t=this._patternParams[this._next];e>=this._nextBlackoutAt&&(this.uniforms.uBlackOut.value=t.blackOut+Math.random()*t.blackOutRandom,this._hashAnimBO={from:this.uniforms.uBlackOutHash.value,to:Math.random(),t0:e,dur:.3},this.uniforms.uLogoDisplayType.value=Math.floor(Math.random()*3),this._nextBlackoutAt=e+1+Math.random()),e>=this._nextUvShiftAt&&(this.uniforms.uUVShift.value=t.uvShift,this._uvShiftAnim={from:this.uniforms.uUVShiftPower.value,to:Math.random(),t0:e,dur:.8},this._hashAnimUV={from:this.uniforms.uUVShiftHash.value,to:Math.random(),t0:e,dur:.3},this._nextUvShiftAt=e+.1+Math.random()*5);const n=i=>{const s=Math.min(1,(e-i.t0)/i.dur);return i.from+(i.to-i.from)*(1-Math.pow(1-s,3))};this.uniforms.uUVShiftPower.value=n(this._uvShiftAnim),this.uniforms.uUVShiftHash.value=n(this._hashAnimUV),this.uniforms.uBlackOutHash.value=n(this._hashAnimBO)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose();for(const e of this.patterns)e.dispose()}}const Ed=`
${Ni}
${Jl}
uniform vec3 uScale;
uniform float uCylinder; // 1 = bend to the wall cylinder, 0 = flat plane
varying vec2 vUv;
void main() {
  vec3 pos = position;
  vec3 out_;
  if (uCylinder > 0.5) {
    float theta = pos.x * PI;
    out_ = vec3(
      sin(theta) * 0.5 * uScale.x,
      pos.y * uScale.y * 1.5,
      -cos(theta) * uScale.x * 0.5
    );
    // pull just in front of the wall so lines are not z-fighting
    out_ *= 0.985;
  } else {
    out_ = vec3(pos.x * uScale.x, pos.y * uScale.y, 0.0);
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(out_, 1.0);
  vUv = uv;
}
`,ET=`
uniform vec2 uGrid;
uniform float uScroll;
uniform vec3 uColor;
uniform float uAlpha;
varying vec2 vUv;
void main() {
  vec2 g = vUv * uGrid;
  g.y -= uScroll * 1.5;
  vec2 cell = fract(g);
  float lineX = smoothstep(0.46, 0.5, abs(cell.x - 0.5));
  float lineY = smoothstep(0.46, 0.5, abs(cell.y - 0.5));
  float line = max(lineX, lineY);
  gl_FragColor = vec4(uColor, uAlpha * line * 0.2);
}
`,wT=`
uniform vec3 uColor;
uniform float uScroll;
varying vec2 vUv;
void main() {
  vec2 p = fract(vUv * 9.0 + vec2(0.0, uScroll * 0.1)) - 0.5;
  float armH = smoothstep(0.003, 0.0015, abs(p.y)) * step(abs(p.x), 0.028);
  float armV = smoothstep(0.003, 0.0015, abs(p.x)) * step(abs(p.y), 0.028);
  float cross_ = max(armH, armV);
  gl_FragColor = vec4(uColor, cross_ * 0.3);
}
`;class qu{constructor({dark:e=!1,cylinder:t=!0}={}){this.group=new Ci;const n=e?new ht(0,0,0):new ht(1,1,1);this.uniforms={uScale:{value:new W(14.8,14.8,1)},uCylinder:{value:t?1:0},uGrid:{value:new me(64,64)},uScroll:{value:0},uColor:{value:n},uAlpha:{value:e?.1:.5}};const i=new Lt(new er(1,1,64,64),new Ht({vertexShader:Ed,fragmentShader:ET,uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!1,side:Ln}));i.renderOrder=-999,i.frustumCulled=!1,this.group.add(i);const s=new Lt(new er(1,1,8,8),new Ht({vertexShader:Ed,fragmentShader:wT,uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!1,side:Ln}));s.renderOrder=-998,s.frustumCulled=!1,this.group.add(s)}resize(e){const t=2*Math.abs(e.position.z)*Math.tan($r.degToRad(e.fov)/2),n=Math.max(t,t*e.aspect);this.uniforms.uScale.value.set(n,n,1)}setScroll(e){this.uniforms.uScroll.value=e}dispose(){for(const e of this.group.children)e.geometry.dispose(),e.material.dispose()}}const Xs=.4333,aa=.3764,Fh=.106;function um(r=Xs,e=aa){const t=r/2,n=e/2,i=.34*r,s=.34*e,o=(t-i)/(2*t-i),a=n-o*(2*n-s),l=(n-s)/(2*n-s),c=t-l*(2*t-i);return[[-t,n],[-t+i,n],[0,a],[t-i,n],[t,n],[t,n-s],[c,0],[t,-n+s],[t,-n],[t-i,-n],[0,-a],[-t+i,-n],[-t,-n],[-t,-n+s],[-c,0],[-t,n-s]]}function wd(r){const e=new Qp;e.moveTo(r[0][0],r[0][1]);for(let c=1;c<r.length;c++)e.lineTo(r[c][0],r[c][1]);e.closePath();const t=.019*Xs,n=new Lh(e,{depth:Fh-t*2,bevelEnabled:!0,bevelThickness:t,bevelSize:t*.9,bevelSegments:3,curveSegments:8});n.computeBoundingBox();const i=n.boundingBox;n.translate(0,0,-(i.min.z+i.max.z)/2);const s=Xs/2,o=aa/2,a=n.attributes.position,l=n.attributes.uv;for(let c=0;c<a.count;c++)l.setXY(c,(a.getX(c)+s)/Xs,(a.getY(c)+o)/aa);return l.needsUpdate=!0,n}function AT(){const r=um(),e=r.slice(0,9),t=[...r.slice(8),r[0]];return{upper:wd(e),lower:wd(t)}}function hm(){const r=Xs/2,e=aa/2,t=Math.hypot(e,r);return new me(e/t,r/t)}function Ad(r){const e=Fh/2,t=[],n=s=>{for(let o=0;o<r.length;o++){const a=r[o],l=r[(o+1)%r.length];t.push(a[0],a[1],s,l[0],l[1],s)}};n(e),n(-e);for(const s of r)t.push(s[0],s[1],e,s[0],s[1],-e);const i=new Vn;return i.setAttribute("position",new Jt(new Float32Array(t),3)),i}function CT(){const r=um();return{upper:Ad(r.slice(0,9)),lower:Ad([...r.slice(8),r[0]])}}function RT(){const r=Xs/2,e=aa/2,t=Fh/2*1.35,n=1.15,i=[r*n,-e*n],s=[-r*n,e*n],o=new Vn,a=new Float32Array([i[0],i[1],-t,i[0],i[1],t,s[0],s[1],-t,s[0],s[1],t]),l=new Float32Array([0,0,1,0,0,1,1,1]);o.setAttribute("position",new Jt(a,3)),o.setAttribute("uv",new Jt(l,2)),o.setIndex([0,1,2,2,1,3]);const c=hm(),u=new Float32Array(12);for(let f=0;f<4;f++)u[f*3]=c.x,u[f*3+1]=c.y;return o.setAttribute("normal",new Jt(u,3)),o}function PT(){const n=new ls(7.9462,4.4698,.1947,56,32,1);n.computeBoundingBox();const i=n.boundingBox,s=n.attributes.position,o=n.attributes.uv;for(let a=0;a<s.count;a++)o.setXY(a,(s.getX(a)-i.min.x)/(i.max.x-i.min.x),(s.getY(a)-i.min.y)/(i.max.y-i.min.y));return o.needsUpdate=!0,n}const Za={default:{intensity:0,baseSpeed:0,returnForce:2,scrollSpin:0,hoverMult:0},kv:{intensity:0,baseSpeed:0,returnForce:2,scrollSpin:0,hoverMult:1},works_intro:{intensity:1,baseSpeed:.5,returnForce:.4,scrollSpin:.001,hoverMult:.2},works:{intensity:1,baseSpeed:.5,returnForce:.1,scrollSpin:.001,hoverMult:.2},mission:{intensity:0,baseSpeed:0,returnForce:2,scrollSpin:0,hoverMult:0},vision:{intensity:0,baseSpeed:0,returnForce:1.5,scrollSpin:0,hoverMult:0},service:{intensity:0,baseSpeed:0,returnForce:1.8,scrollSpin:0,hoverMult:1}},zc=`
${Ni}
${Jl}
uniform float uVisionRotate;   // vision: lock upright with a slight turn
uniform float uServiceRotate;  // service_in: ease a touch further
uniform float uScreenAspectRatio;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;

void main() {
  vec3 pos = position;
  vec3 nml = normal;

  // gentle presentation tilt — the cut stays facing the camera so the
  // split and the light inside it read clearly
  float tiltA = (uVisionRotate * 0.12 + uServiceRotate * 0.1) * HPI;
  pos.xz *= rot2(tiltA);
  pos.yz *= rot2(uVisionRotate * -0.08 - uServiceRotate * 0.05);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vNormal = normalMatrix * nml;
  vViewPos = -mv.xyz;
}
`,DT=`
${Ni}
${Kl}
uniform sampler2D uBackTex;     // scene rendered behind the prism
uniform vec2 uBackRes;
uniform sampler2D uNoiseTex;    // shared animated flow noise
uniform samplerCube uEnvMap;
uniform float uRoughness;
uniform float uNoiseScale;
uniform vec3 uMaterialColor;    // 0-255 per channel
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;

#define TAPS 8

float ggxSpec(float dNH, float rough) {
  float a2 = rough * rough;
  a2 *= a2;
  float d2 = dNH * dNH;
  if (d2 <= 0.0) return 0.0;
  float denom = d2 * (a2 - 1.0) + 1.0;
  return a2 / (PI * denom * denom);
}

float fresnelSchlick(float d) {
  const float f0 = 0.1;
  return f0 + (1.0 - f0) * pow(1.0 - d, 5.0);
}

void main() {
  vec2 screenUv = gl_FragCoord.xy / uBackRes;

  // patchy frost: warp the noise through itself, threshold the result
  vec4 n1 = texture2D(uNoiseTex, vUv * uNoiseScale);
  vec4 n2 = texture2D(uNoiseTex, vUv + (n1.xy - 0.5) * 2.0);
  float rough = smoothstep(0.3, 0.8, n2.y) * uRoughness;

  vec3 N = normalize(vNormal);
  vec2 bend = N.xy * (1.0 - N.z * 0.7);     // foreshorten the bend

  vec3 refracted = vec3(0.0);
  for (int i = 0; i < TAPS; i++) {
    float fi = float(i);
    float slide = 0.010 + hash21(screenUv + fi * 0.2) * 0.012;
    vec2 scatter = (vec2(
      hash21(screenUv + fi * 0.1),
      hash21(screenUv + fi * 0.2)
    ) - 0.5) * rough * 0.3;
    vec2 uvR = scatter + screenUv - bend * (0.1 + slide);
    vec2 uvG = scatter + screenUv - bend * (0.1 + slide * 2.0);
    vec2 uvB = scatter + screenUv - bend * (0.1 + slide * 4.0);
    refracted += vec3(
      texture2D(uBackTex, uvR).r,
      texture2D(uBackTex, uvG).g,
      texture2D(uBackTex, uvB).b
    ) * 0.9;
  }
  refracted /= float(TAPS);

  vec3 col = refracted;

  vec3 V = normalize(vViewPos);
  vec3 L = normalize(vec3(-1.0, 0.8, -1.0));
  vec3 H = normalize(V + L);
  col += ggxSpec(dot(N, H), 0.003 + rough * 0.4);

  float F = fresnelSchlick(dot(V, N));
  vec3 env = textureCube(uEnvMap, reflect(V, N)).rgb;
  col += mix(col, env, F * 0.9) * (1.0 - F);
  col += env * 0.06;   // faint ambient sparkle so the glass never goes dead

  col *= 1.2;
  col *= uMaterialColor / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`,LT=`
void main() {
#ifdef IS_BASE
  // depth mask in the light scene's bg colour, invisible in colour
  gl_FragColor = vec4(0.8431, 0.8588, 0.8627, 0.0);
#else
  gl_FragColor = vec4(1.0);
#endif
}
`,UT=`
${Kl}
uniform sampler2D uSceneTex;       // service scene render target
uniform sampler2D uNoiseTex;
uniform vec2 uScreenResolution;
uniform float uServiceIn;
uniform float uVisionRotate;
uniform float uSplit;              // 0 sealed … 1 fully open
uniform float uCover;              // 0 until the light owns the screen
uniform float uScreenNoiseScale;
varying vec2 vUv;

vec2 lensWarp(vec2 r, float a) { return r * (1.0 - a * dot(r, r)); }

void main() {
  // the light plane spans the whole cut — use its full uv
  vec2 geoUv = vUv;
  vec2 fullUv = gl_FragCoord.xy / uScreenResolution;
  vec2 uv = mix(geoUv, fullUv, pow(uCover, 0.2));

  // holographic shimmer: tri-channel warped noise, brightening as it opens
  vec4 h1 = texture2D(uNoiseTex, geoUv * uScreenNoiseScale);
  vec4 h2 = texture2D(uNoiseTex, geoUv * 0.3 * uScreenNoiseScale + h1.xy * (2.3 + hash21(fullUv) * 0.2));
  vec3 shimmer = pow(h2.xyz, vec3(0.8)) * (1.25 + uSplit * 1.1) + 0.08;

  // NOTHING of the next section leaks until the light covers the screen —
  // only then does the surface dissolve through to the service scene
  vec3 col = shimmer;
  if (uCover > 0.001) {
    float inv = 1.0 - uCover;
    vec3 scene = vec3(0.0);
    for (int i = 0; i < 5; i++) {
      float fi = float(i) / 5.0;
      vec2 wuv = uv + (h2.xy - 0.5) * inv;
      float power = inv * 5.0 + fi * 0.2 * inv;
      scene.r += texture2D(uSceneTex, lensWarp(wuv - 0.5, 1.00 * power) + 0.5).r;
      scene.g += texture2D(uSceneTex, lensWarp(wuv - 0.5, 1.05 * power) + 0.5).g;
      scene.b += texture2D(uSceneTex, lensWarp(wuv - 0.5, 1.10 * power) + 0.5).b;
    }
    scene /= 5.0;
    scene *= 1.0 + inv * 3.0;
    scene *= mix(0.5 + shimmer, vec3(1.0), uCover);

    float w = smoothstep(0.0, smoothstep(0.0, 1.0, h2.z), -h2.y + uCover * 2.0);
    col = mix(shimmer, scene, w);
  }

  // sealed inside the closed prism until the halves part
  float alpha = smoothstep(0.05, 0.35, uSplit);
  gl_FragColor = vec4(col, alpha);
}
`;class IT extends Cn{constructor({noiseTexture:e,envMap:t}){super(),this.params={roughness:.1,noiseScale:9,screenNoiseScale:1,color:{r:255,g:255,b:255},quat:{x:0,y:0,z:0,w:1}},this.uniforms={uBackTex:{value:null},uBackRes:{value:new me(1,1)},uNoiseTex:{value:e},uEnvMap:{value:t},uRoughness:{value:this.params.roughness},uNoiseScale:{value:this.params.noiseScale},uMaterialColor:{value:new W(255,255,255)},uVisionRotate:{value:0},uServiceRotate:{value:0},uScreenAspectRatio:{value:16/9}},this.material=new Ht({vertexShader:zc,fragmentShader:DT,uniforms:this.uniforms,transparent:!0});const n=AT();this._geoUpper=n.upper,this._geoLower=n.lower,this.mesh=new Ci,this.mesh.scale.setScalar(3),this._halfUpper=new Lt(this._geoUpper,this.material),this._halfLower=new Lt(this._geoLower,this.material),this._halfUpper.renderOrder=101,this._halfLower.renderOrder=101,this.mesh.add(this._halfUpper,this._halfLower),this.add(this.mesh),this.outlineGroup=new Ci;const i=CT(),s=new Yp({color:16777215}),o=new Ht({vertexShader:zc,fragmentShader:LT,uniforms:this.uniforms,defines:{IS_BASE:1},transparent:!0});this._outUpper=new Ci,this._outUpper.scale.setScalar(3);const a=new Lt(this._geoUpper,o);a.renderOrder=10;const l=new Hf(i.upper,s);l.renderOrder=11,this._outUpper.add(a,l),this._outLower=new Ci,this._outLower.scale.setScalar(3);const c=new Lt(this._geoLower,o);c.renderOrder=10;const u=new Hf(i.lower,s);u.renderOrder=11,this._outLower.add(c,u),this.outlineGroup.add(this._outUpper,this._outLower),this._baseMat=o,this._lineMat=s,this._outlineGeos=i,this.screenUniforms={uSceneTex:{value:null},uNoiseTex:{value:e},uScreenResolution:{value:new me(1,1)},uServiceIn:{value:0},uVisionRotate:{value:0},uSplit:{value:0},uCover:{value:0},uScreenNoiseScale:{value:1}},this.screenMesh=new Lt(RT(),new Ht({vertexShader:zc,fragmentShader:UT,uniforms:{...this.uniforms,...this.screenUniforms},transparent:!0,side:Ln,depthWrite:!1,depthTest:!1})),this.screenMesh.renderOrder=12,this.screenMesh.scale.setScalar(3),this.outlineGroup.add(this.screenMesh),this.scale.setScalar(4),this.position.set(0,-.15,0),this._euler=new Li,this._impulseQ=new Yi,this._identity=new Yi,this._spinQ=new Yi,this._yAxis=new W(0,1,0),this._section="kv",this._worksRotate=0,this._worksRotateTarget=0,this._pointer={x:0,y:0,px:0,py:0,has:!1},this._split=0,this._dive=0,this.planeHalfWidthWorld=0,this.planeUnfold=0,this._perp=hm(),this._diagAxis=new W(this._perp.y,-this._perp.x,0).normalize(),this._unfoldQ=new Yi}setSection(e){this._section=Za[e]?e:"default",this._worksRotateTarget=Za[this._section].intensity}setDive(e){this._dive=Math.max(0,Math.min(1,e))}hover(e,t){if(this._pointer.has){const n=Za[this._section],i=Math.min(1,Math.hypot(e,t)),s=.01*Math.max(0,1-i*1.5)*n.hoverMult,o=(e-this._pointer.px)*10,a=(t-this._pointer.py)*10;this._euler.x-=a*s*(1-this._worksRotate*.7),this._euler.y+=o*s}this._pointer.px=e,this._pointer.py=t,this._pointer.has=!0}resetQuaternion(){this.mesh.quaternion.identity(),this._euler.set(0,0,0)}update(e,t){const n=Za[this._section];this._worksRotate+=(this._worksRotateTarget-this._worksRotate)*Math.min(1,e*3),this._euler.x*=1-e,this._euler.y*=1-e,this._impulseQ.setFromEuler(this._euler),this.mesh.quaternion.premultiply(this._impulseQ);const i=-e*n.baseSpeed*this._worksRotate-t*n.scrollSpin;i!==0&&(this._spinQ.setFromAxisAngle(this._yAxis,i),this.mesh.quaternion.premultiply(this._spinQ)),this.mesh.quaternion.slerp(this._identity,Math.min(1,e*n.returnForce*(1-this._worksRotate*.8)));const s=this._dive,o=(d,p,_)=>{const g=Math.max(0,Math.min(1,(_-d)/(p-d)));return g*g*(3-2*g)},l=o(0,.45,s)*.085+Math.pow(o(.4,1,s),1.5)*1.15;this._split=o(0,.45,s),this._halfUpper.position.set(this._perp.x*l,this._perp.y*l,0),this._halfLower.position.set(-this._perp.x*l,-this._perp.y*l,0);const c=o(.35,1,s),u=3*(1+c*40),f=3*(1+c*1.5);this.screenMesh.scale.set(f,f,u),this.planeUnfold=o(.45,.85,s),this._unfoldQ.setFromAxisAngle(this._diagAxis,this.planeUnfold*Math.PI/2),this.planeHalfWidthWorld=.0716*u*this.scale.x,this.outlineGroup.position.copy(this.position),this.outlineGroup.scale.copy(this.scale);for(const d of[this._outUpper,this._outLower])d.quaternion.copy(this.mesh.quaternion);this.screenMesh.quaternion.copy(this.mesh.quaternion).multiply(this._unfoldQ),this._outUpper.position.set(this._perp.x*l*3,this._perp.y*l*3,0),this._outLower.position.set(-this._perp.x*l*3,-this._perp.y*l*3,0),this.uniforms.uRoughness.value=this.params.roughness,this.uniforms.uNoiseScale.value=this.params.noiseScale,this.uniforms.uMaterialColor.value.set(this.params.color.r,this.params.color.g,this.params.color.b),this.screenUniforms.uScreenNoiseScale.value=this.params.screenNoiseScale,this.screenUniforms.uSplit.value=this._split;const h=this.mesh.quaternion;h.w<0&&h.set(-h.x,-h.y,-h.z,-h.w),this.params.quat.x=h.x,this.params.quat.y=h.y,this.params.quat.z=h.z,this.params.quat.w=h.w}dispose(){this._geoUpper.dispose(),this._geoLower.dispose(),this.material.dispose(),this._baseMat.dispose(),this._lineMat.dispose(),this._outlineGeos.upper.dispose(),this._outlineGeos.lower.dispose(),this.screenMesh.geometry.dispose(),this.screenMesh.material.dispose()}}const NT=`
${Ni}
uniform float uTexAspect;
varying vec2 vUv;
varying vec2 vMeshUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vec3 pos = position;
  vec3 nrm = normal;
  // thin LED sheet, wrapped onto a vertical cylinder (arc-length preserving)
  // so the panel silhouette itself arcs — edges swing back, centre bows
  // toward the camera, and side-on panels read as curved displays
  pos.z *= 0.25;
  // R is measured, not chosen: on the live site a face-on panel's top edge bows
  // 1.14% of its own width, which is this radius at HALF_W. Arc-length
  // preserving, so the wrap costs the panel no apparent width.
  const float R = 21.1;
  const float HALF_W = 3.9731;
  float ang = pos.x / R;
  float ca = cos(ang), sa = sin(ang);
  float rr = R + pos.z;
  pos = vec3(sa * rr, pos.y, ca * rr - R);
  pos.z += R * (1.0 - cos(HALF_W / R)) * 0.55; // recentre the bow depth
  nrm = vec3(ca * nrm.x + sa * nrm.z, nrm.y, ca * nrm.z - sa * nrm.x);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  vMeshUv = uv;
  // contain-fit the artwork into the 16:9 face
  const float MESH_ASPECT = 16.0 / 9.0;
  vec2 t = uv;
  if (uTexAspect > MESH_ASPECT) {
    t.y = (t.y - 0.5) * (uTexAspect / MESH_ASPECT) + 0.5;
  } else {
    t.x = (t.x - 0.5) / (uTexAspect / MESH_ASPECT) + 0.5;
  }
  vUv = t;
  vNormal = normalize(normalMatrix * nrm);
  vViewDir = normalize(-mv.xyz);
}
`,OT=`
uniform sampler2D uTex;
uniform float uAlpha;
uniform float uLoaded;
uniform float uScrollVelocity;
uniform float uPhoto;      // 1 once a real screenshot replaced the generated art
uniform float uParallax;   // how far behind the front glass the content sits
varying vec2 vUv;
varying vec2 vMeshUv;
varying vec3 vNormal;
varying vec3 vViewDir;

vec2 lensWarp(vec2 r, float a) { return r * (1.0 - a * dot(r, r)); }

void main() {
  float facing = abs(dot(vNormal, vViewDir));
  vec2 normalOffset = -vNormal.xy * 0.5 * smoothstep(0.8, 1.0, 1.0 - facing);

  // --- depth -------------------------------------------------------------
  // Tangential view direction: which way we are looking ACROSS the panel face.
  // Zero head-on, and it grows as the carousel rotates the screen away.
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);
  vec2 across = (V - N * dot(V, N)).xy;

  vec2 cuv = (vUv - 0.5);
  // The abstract art is happy overscanned and mirrored at the seam; a
  // screenshot is not. Photo panels sample INSIDE the image (0.88) rather than
  // past its edge, which leaves real content for the parallax to slide into —
  // sampling past 1.0 would just smear the clamped edge pixels instead.
  cuv *= mix(1.3, 0.88, uPhoto);
  cuv.x *= mix(0.9, 1.0, uPhoto);
  cuv.x += uScrollVelocity * 0.15;

  // Content is behind the glass, so it slides against the view the way
  // anything seen through a window does.
  cuv -= across * uParallax * uPhoto;

  vec3 col = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    float base = 0.1 + float(i) / 4.0 * 0.03;
    col.r += texture2D(uTex, lensWarp(cuv, base + 0.10) + 0.5 + normalOffset * 1.00).r;
    col.g += texture2D(uTex, lensWarp(cuv, base + 0.12) + 0.5 + normalOffset * 1.01).g;
    col.b += texture2D(uTex, lensWarp(cuv, base + 0.14) + 0.5 + normalOffset * 1.02).b;
  }
  col /= 4.0;

  col *= smoothstep(0.9, 0.49, length(vMeshUv - 0.5));
  col = mix(col, vec3(smoothstep(0.0, 0.2, vViewDir.x)), 0.05);

  // Recess wall. Off-axis you see the near inside edge of the housing, and it
  // falls on the side you are looking in from — this reads as depth far more
  // strongly than the parallax shift on its own does.
  vec2 e = vMeshUv - 0.5;
  vec2 q = abs(e + across * 0.42);
  float inner = smoothstep(0.5, 0.28, max(q.x, q.y));
  col *= mix(1.0, 0.58 + 0.42 * inner, uPhoto);

  // Front-surface sheen: a soft highlight that sweeps across the glass as the
  // panel turns, so the surface reads as being in front of the content.
  float sweep = dot(normalize(e + 1e-5), normalize(across + 1e-5));
  col += pow(1.0 - facing, 2.5) * smoothstep(0.15, 1.0, sweep) * 0.11 * uPhoto;

  // the slab was a rounded rect before it needed segmenting for the cylinder
  // bend; the box that replaced it has square corners, so mask the radius back
  const vec2 HALF = vec2(3.9731, 2.2349);
  const float CORNER = 0.05;
  vec2 d = abs((vMeshUv - 0.5) * vec2(7.9462, 4.4698)) - (HALF - CORNER);
  float sd = length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - CORNER;

  gl_FragColor = vec4(col, uAlpha * uLoaded * smoothstep(0.012, -0.012, sd));
}
`;class FT{constructor(e,{onPick:t}={}){this.media=e,this.count=e.count,this.group=new Ci,this.group.position.set(0,.05,0),this.group.scale.setScalar(1),this.onPick=t;const n=PT();this.screens=[];for(let i=0;i<this.count;i++){const s={uTex:{value:e.workTexture(i)},uTexAspect:{value:e.workAspect(i)},uAlpha:{value:0},uLoaded:{value:1},uScrollVelocity:{value:0},uPhoto:{value:0},uParallax:{value:.055}},o=new Lt(n,new Ht({vertexShader:NT,fragmentShader:OT,uniforms:s,transparent:!0,side:Ji,depthWrite:!1}));o.userData.workIndex=i,o.visible=!1,this.group.add(o),this.screens.push(o)}}update(e,t){const n=Math.min(1,e*2),i=Math.min(1,(this.count+1-e)*2);for(let s=0;s<this.count;s++){const o=this.screens[s],a=s+1-e,l=Math.abs(a),c=(1-$r.smoothstep(l,.8,2.5))*n*i;o.visible=c>.004,o.visible&&(o.position.set(Math.sin(a)*11,-a,Math.cos(a)*5-6),o.rotation.y=a*.6,o.scale.setScalar(.9+.2*(1-Math.min(1,l))),o.material.uniforms.uAlpha.value=c,o.material.uniforms.uScrollVelocity.value=t,o.material.uniforms.uPhoto.value=this.media.workHasImage(s)?1:0)}}pickAt(e){const t=e.intersectObjects(this.screens.filter(n=>n.visible),!1);return t.length?t[0].object.userData.workIndex:-1}dispose(){var e;for(const t of this.screens)t.material.dispose();(e=this.screens[0])==null||e.geometry.dispose()}}const kT=`
${Ni}
${Jl}
uniform float uInstanceId;
uniform float uThumbnailScroll;  // 0.5..4 smoothed
uniform float uServiceIn;        // wall un-curl
uniform float uCognexaIn;        // cognexa section entering
uniform float uCognexaView;      // 0..1 peel to fullscreen
uniform vec3 uScale;             // frustum extents at z=0
uniform float uCanvasAspect;
uniform float uVideoAspect;
varying vec2 vUv;
varying vec2 vLocal;

vec2 coverUv(vec2 uv, float canvasA, float videoA) {
  vec2 t = uv - 0.5;
  if (canvasA > videoA) {
    t.y *= videoA / canvasA;
  } else {
    t.x *= canvasA / videoA;
  }
  return t + 0.5;
}

void main() {
  float x = uInstanceId - (uThumbnailScroll - 1.0);

  // Geometry is a unit quad; the reel's 16:9 is applied here, once. uScale is
  // isotropic (see resize), so x and y take the same world scale.
  vec2 local = position.xy * 0.3;
  local.x *= (16.0 / 9.0) * 0.85;
  local.x += x * 0.95;
  local.x += -0.05 * (1.0 - uCognexaIn);
#ifndef IS_COGNEXA
  local.x -= uCognexaView * 0.5;
#endif

  // one panel spans a full sine period, so neighbours sit a phase apart
  float theta = local.x * PI + (1.0 - uServiceIn) * 8.0 - uCognexaIn * 2.0;
  float wave = 4.0 * uServiceIn * (1.0 - uCognexaIn);

  vec3 pos = vec3(local.x * uScale.x, local.y * uScale.y, -sin(theta) * wave);
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);

  vUv = uv;
  vLocal = uv - 0.5;

#ifdef IS_COGNEXA
  // left-to-right per-vertex peel into a screen-covering quad
  float curve = 0.3;
  float w = smoothstep(0.0, 1.0, -uv.x * curve + uCognexaView * (1.0 + curve));
  clip = mix(clip, vec4(position.xy * 2.0, 0.0, 1.0), w);
  vUv = mix(vUv, coverUv(uv, uCanvasAspect, uVideoAspect), w);
#endif

  gl_Position = clip;
}
`,BT=`
uniform sampler2D uTex;
uniform float uServiceIn;
uniform float uCognexaFade;      // 0..1 reel to black under the Cognexa copy
varying vec2 vUv;
varying vec2 vLocal;
void main() {
  vec3 col = texture2D(uTex, vUv).rgb;
#ifndef IS_COGNEXA
  col *= smoothstep(1.0, 0.3, length(vLocal));
#else
  col *= 1.0 - uCognexaFade;
#endif
  col *= 0.7;
  gl_FragColor = vec4(col, smoothstep(0.5, 1.0, uServiceIn));
}
`,zT=`
${Ni}
uniform vec3 uScale;
uniform float uServiceIn;
uniform float uCognexaIn;
varying vec2 vUv;
void main() {
  // the ghost wall rides the same sine bend as the panels, 1.4x wider and 1.7x
  // taller than a unit quad, which is what makes it full-bleed at every phase —
  // a flat quad at a fixed z left a black frame on all four sides.
  vec2 local = vec2(position.x * 1.4, position.y);
  float theta = local.x * PI + (1.0 - uServiceIn) * 8.0 - uCognexaIn * 2.0;
  float wave = 4.0 * uServiceIn * (1.0 - uCognexaIn);
  vec3 pos = vec3(local.x * uScale.x, local.y * uScale.y * 1.7, -sin(theta) * wave);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  vUv = uv;
}
`,VT=`
uniform sampler2D uTitleTex;
uniform sampler2D uVideoTex;
uniform float uTime;
uniform float uThumbnailScroll;
uniform float uServiceIn;
uniform float uCognexaIn;
varying vec2 vUv;
void main() {
  vec2 t = vUv;
  t.y *= 4.5;   // many small letter rows, not a few huge ones
  t.x *= 1.1;
  t.x += uThumbnailScroll * 0.2 + uTime * 0.015;
  t.x = fract(t.x) * 1.1;
  t.y = fract(t.y);
  // the band is an ENTRANCE effect: it burns across the wall while the tunnel
  // un-curls and is gone by the time a card settles, which is why the live
  // service section reads as near-black behind the reel.
  float glyph = texture2D(uTitleTex, t).a * mix(0.8, 0.0, uServiceIn);

  // blurred echo of the active reel, widened 1/0.7 and ramped to black rightward.
  // It samples the reel's 64x36 copy: the full-size texture put a screenshot's
  // headline across the wall in giant, sharp type (30 Oct 2026, owner: "un neat")
  vec2 texUv = vec2((vUv.x - 0.5) * 0.7 + 0.5, vUv.y);
  vec3 col = texture2D(uVideoTex, texUv).rgb * (1.0 - vUv.x) * 0.4;
  col += glyph;
  // the ghost wall clears out as cognexa takes over
  col *= 1.0 - uCognexaIn * 0.92;
  gl_FragColor = vec4(col, 1.0);
}
`;class HT{constructor(e,{servicesTitleTexture:t}){this.media=e,this.scene=new Ws,this.scene.background=new ht("#000000"),this.camera=new Dn(50,1,.1,100),this.camera.position.set(0,0,10),this.uniformsShared={uThumbnailScroll:{value:.5},uServiceIn:{value:0},uCognexaIn:{value:0},uCognexaView:{value:0},uCognexaFade:{value:0},uScale:{value:new W(14.8,8.3,1)}},this.panels=[];for(let n=0;n<3;n++){const i=n===2,s={uInstanceId:{value:n},uTex:{value:e.serviceTexture(n)},uCanvasAspect:{value:16/9},uVideoAspect:{value:16/9},...this.uniformsShared},o=new Lt(new er(1,1,16,8),new Ht({vertexShader:kT,fragmentShader:BT,uniforms:s,transparent:!0,side:Ln,defines:i?{IS_COGNEXA:1}:{},depthWrite:!1}));o.renderOrder=i?5:2,o.frustumCulled=!1,this.scene.add(o),this.panels.push(o)}this.titleUniforms={uTitleTex:{value:t},uVideoTex:{value:e.serviceBlurTexture(0)},uTime:{value:0},uThumbnailScroll:this.uniformsShared.uThumbnailScroll,uServiceIn:this.uniformsShared.uServiceIn,uCognexaIn:this.uniformsShared.uCognexaIn,uScale:this.uniformsShared.uScale},this.titleMesh=new Lt(new er(1,1,64,1),new Ht({vertexShader:zT,fragmentShader:VT,uniforms:this.titleUniforms,depthWrite:!1})),this.titleMesh.renderOrder=0,this.titleMesh.frustumCulled=!1,this.scene.add(this.titleMesh),this.grid=new qu({dark:!1,cylinder:!0}),this.grid.uniforms.uGrid.value.set(75,50),this.scene.add(this.grid.group)}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix();const n=2*Math.abs(this.camera.position.z)*Math.tan($r.degToRad(this.camera.fov)/2),i=n*this.camera.aspect,s=Math.max(i,n);this.uniformsShared.uScale.value.set(s,s,1),this.grid.resize(this.camera);for(const o of this.panels)o.material.uniforms.uCanvasAspect.value=e/t}update(e,t,n,i,s,o=0){this.uniformsShared.uThumbnailScroll.value=Math.min(3,t),this.uniformsShared.uServiceIn.value=n,this.uniformsShared.uCognexaIn.value=i,this.uniformsShared.uCognexaView.value=s,this.uniformsShared.uCognexaFade.value=o,this.titleUniforms.uTime.value=e;const a=Math.max(0,Math.min(2,Math.round(t-1)));this.titleUniforms.uVideoTex.value=this.media.serviceBlurTexture(a),this.grid.setScroll(e*.01+t*.3)}dispose(){for(const e of this.panels)e.geometry.dispose(),e.material.dispose();this.titleMesh.geometry.dispose(),this.titleMesh.material.dispose(),this.grid.dispose()}}const Cd=`
uniform sampler2D uPrev;
uniform vec2 uPointer;      // 0..1
uniform vec2 uVelocity;     // NDC per frame
uniform float uAspect;
varying vec2 vUv;
void main() {
  vec4 prev = texture2D(uPrev, vUv) * 0.965;  // lingering dissipation
  vec2 d = vUv - uPointer;
  d.x *= uAspect;
  float splat = exp(-dot(d, d) * 70.0);       // wide wake around the cursor
  vec2 vel = prev.xy + uVelocity * splat * 6.0;
  gl_FragColor = vec4(vel, 0.0, 1.0);
}
`;class GT{constructor(e){this.renderer=e,this.a=new Ll(e,{width:128,height:128,fragmentShader:Cd,uniforms:{uPrev:{value:null},uPointer:{value:new me(.5,.5)},uVelocity:{value:new me},uAspect:{value:1}},wrap:Ai}),this.b=new Ll(e,{width:128,height:128,fragmentShader:Cd,uniforms:this.a.uniforms,wrap:Ai}),this._flip=!1,this._pointer=new me(.5,.5),this._last=new me(.5,.5)}get texture(){return(this._flip?this.a:this.b).texture}setPointer(e,t){this._pointer.set(e,t)}setAspect(e){this.a.uniforms.uAspect.value=e}update(){const e=this.a.uniforms;e.uPointer.value.copy(this._pointer),e.uVelocity.value.set(this._pointer.x-this._last.x,this._pointer.y-this._last.y),this._last.copy(this._pointer);const t=this._flip?this.a:this.b,n=this._flip?this.b:this.a;e.uPrev.value=t.texture,n.render(),this._flip=!this._flip}dispose(){this.a.dispose(),this.b.dispose()}}const WT=`
${Ni}
uniform sampler2D uMainTex;
uniform sampler2D uMissionTex;
uniform sampler2D uServiceTex;
uniform sampler2D uPointerTex;
uniform vec2 uResolution;
uniform float uVisibleMission;
uniform float uMissionBlur;
uniform float uVisibleService;
varying vec2 vUv;

void main() {
  vec2 cuv = vUv - 0.5;
  float len = length(cuv);
  vec4 pointer = texture2D(uPointerTex, vUv);
  float pl = length(pointer.xy);

  vec3 mainCol = texture2D(uMainTex, vUv + pointer.xy * 0.01).rgb;
  mainCol *= smoothstep(1.2, 0.0, len);
  mainCol *= 1.0 + pl * 0.8;
  vec3 o = mainCol;

  // diagonal sweep into the light scene, bottom-left to top-right;
  // edge softness still tracks wipe velocity through uMissionBlur
  vec3 mission = texture2D(uMissionTex, vUv - pointer.xy * 0.01).rgb;
  float range = 1.0 / uResolution.y + abs(uMissionBlur) * 0.2;
  float d = vUv.y * 0.78 + vUv.x * 0.22;
  float sel = smoothstep(0.0, range, -d + uVisibleMission * (1.0 + range));
  mission *= smoothstep(1.5, 0.3, len);
  mission *= 1.0 + pl * 0.15;   // faint cursor wake on the light scene too
  o = mix(o, mission, sel);

  vec3 service = texture2D(uServiceTex, vUv + pointer.xy * 0.01).rgb;
  service *= 1.0 + pl * 0.8;
  service *= smoothstep(1.5, 0.3, len);
  // quick crossfade — completes while the light blade dominates the frame
  o = mix(o, service, uVisibleService);

  gl_FragColor = vec4(o, 1.0);
}
`,XT=`
uniform sampler2D uTex;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(uTex, vUv).rgb;
  float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(0.95, 1.2, l), 1.0);
}
`,Rd=`
uniform sampler2D uTex;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  vec3 acc = vec3(0.0);
  float ws[5];
  ws[0] = 0.227; ws[1] = 0.194; ws[2] = 0.121; ws[3] = 0.054; ws[4] = 0.016;
  acc += texture2D(uTex, vUv).rgb * ws[0];
  for (int i = 1; i < 5; i++) {
    vec2 off = uDir * float(i);
    acc += texture2D(uTex, vUv + off).rgb * ws[i];
    acc += texture2D(uTex, vUv - off).rgb * ws[i];
  }
  gl_FragColor = vec4(acc, 1.0);
}
`,qT=`
${Ni}
uniform sampler2D uSceneTex;
uniform sampler2D uBloomTex;
uniform sampler2D uThumbsTex;
uniform sampler2D uLoaderTex;
uniform float uLoaded;
uniform float uScreenAspectRatio;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 cuv = vUv - 0.5;
  vec3 col;

  if (uLoaded < 0.999) {
    if (uScreenAspectRatio > 1.0) { cuv.y /= uScreenAspectRatio; }
    else { cuv.x *= uScreenAspectRatio; }

    float r = smoothstep(0.0, 0.2 + uLoaded * 0.7, -length(cuv) + uLoaded * 1.4);
    vec2 ripple = sin(r * PI) * normalize(cuv + 1e-6) * 0.1;

    vec2 sceneUv = (uv - 0.5) * (0.5 + uLoaded * 0.5) + 0.5 - ripple;
    vec3 scene = texture2D(uSceneTex, sceneUv).rgb
               + texture2D(uBloomTex, sceneUv).rgb * 0.25;
    vec4 thumbs = texture2D(uThumbsTex, sceneUv);
    scene = mix(scene, thumbs.rgb, thumbs.a);

    vec2 luv = uv - ripple;
    luv -= 0.5;
    float mask = 1.0;
    if (uScreenAspectRatio > 1.0) {
      luv.y /= uScreenAspectRatio;
      luv *= 1.0 / 0.8;
      mask = smoothstep(0.5, 0.4, abs(luv.x));
    } else {
      luv.x *= uScreenAspectRatio;
    }
    luv += 0.5;
    vec3 loader = texture2D(uLoaderTex, luv).rgb * mask;

    col = mix(loader, scene * 1.3, smoothstep(0.0, 0.5, r));
  } else {
    col = texture2D(uSceneTex, uv).rgb + texture2D(uBloomTex, uv).rgb * 0.25;
    vec4 thumbs = texture2D(uThumbsTex, uv);
    col = mix(col, thumbs.rgb, thumbs.a);
    col *= 1.3;
  }

  gl_FragColor = vec4(col, 1.0);
}
`,YT=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,$T=`
uniform sampler2D uTex;
uniform float uAlpha;
varying vec2 vUv;
void main() {
  vec4 t = texture2D(uTex, vUv);
  gl_FragColor = vec4(vec3(1.5), t.a * uAlpha);
}
`;function ws(r,e){const t=new Ws,n=new $l(-1,1,1,-1,0,1),i=new Vn;i.setAttribute("position",new Jt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),i.setAttribute("uv",new Jt(new Float32Array([0,0,2,0,0,2]),2));const s=new Lt(i,new Ht({vertexShader:cm,fragmentShader:r,uniforms:e,depthTest:!1,depthWrite:!1}));return s.frustumCulled=!1,t.add(s),{scene:t,cam:n,mesh:s}}class ZT{constructor(){Ne(this,"_loop",()=>{this._running&&(this._raf=requestAnimationFrame(this._loop),this._frame())})}init(e){this.container=e;try{this.renderer=new JM({antialias:!1,powerPreference:"high-performance"})}catch{return!1}const t=Math.min(window.devicePixelRatio,1.5);this.renderer.setPixelRatio(t),this.renderer.setSize(e.clientWidth,e.clientHeight),this.renderer.autoClear=!0,e.appendChild(this.renderer.domElement),this.renderer.domElement.setAttribute("aria-hidden","true"),this.lerper=new jM,this.animator=new eT,this.animator.register("loaded",0),this.animator.register("kvZoom",1),this.animator.register("wordmark2D",1),this.noise=rT(this.renderer),this.envMap=oT(),this.media=new gT,this.pointerTrail=new GT(this.renderer),this._wordmarkTex=cT(),this._worksTitleTex=dT(),this._servicesTex=uT(),this._loaderTex=null,this.scene=new Ws,this.scene.background=new ht("#000"),this.camera=new Dn(45,1,.1,1e3),this.camera.position.set(0,0,10),this.wall=new bT(this.renderer,{noiseTexture:this.noise.texture,logoTexture:this._wordmarkTex,worksTitleTexture:this._worksTitleTex,pointerTexture:this.pointerTrail.texture,media:this.media}),this.scene.add(this.wall.mesh),this.grid=new qu({dark:!1,cylinder:!0}),this.scene.add(this.grid.group),this.wordmark2D=new Lt(new er(28,28*(250/1204)),new Ht({vertexShader:YT,fragmentShader:$T,uniforms:{uTex:{value:this._wordmarkTex},uAlpha:{value:1}},transparent:!0,depthWrite:!1,depthTest:!1})),this.wordmark2D.position.set(0,1,-15),this.wordmark2D.renderOrder=-900,this.scene.add(this.wordmark2D),this.logo=new IT({noiseTexture:this.noise.texture,envMap:this.envMap}),this.scene.add(this.logo),this.missionScene=new Ws,this.missionScene.background=new ht("#EAF2F5"),this.missionCamera=new Dn(60,1,.1,100),this.missionCamera.position.set(0,0,8),this.orthoCamera=new $l(-4,4,4,-4,.1,100),this.orthoCamera.position.set(0,0,8),this.diveCamera=this.orthoCamera.clone(),this.missionGrid=new qu({dark:!0,cylinder:!1}),this.missionScene.add(this.missionGrid.group),this.missionScene.add(this.logo.outlineGroup),this.service=new HT(this.media,{servicesTitleTexture:this._servicesTex}),this.thumbsScene=new Ws,this.thumbs=new FT(this.media,{}),this.thumbsScene.add(this.thumbs.group);const n=(s={})=>new Qi(1,1,{minFilter:In,magFilter:In,type:Ar,...s});this.rtMain=n({depthBuffer:!0}),this.rtMission=n({depthBuffer:!0}),this.rtService=n({depthBuffer:!0}),this.rtThumbs=n({depthBuffer:!0}),this.rtMixed=n(),this.rtBack=n(),this.rtBloomA=n(),this.rtBloomB=n(),this.rtBack.setSize(512,512),this.logo.uniforms.uBackTex.value=this.rtBack.texture,this.logo.screenUniforms.uSceneTex.value=this.rtService.texture,this.mixPass=ws(WT,{uMainTex:{value:this.rtMain.texture},uMissionTex:{value:this.rtMission.texture},uServiceTex:{value:this.rtService.texture},uPointerTex:{value:this.pointerTrail.texture},uResolution:{value:new me(1,1)},uVisibleMission:{value:0},uMissionBlur:{value:0},uVisibleService:{value:0}}),this.thresholdPass=ws(XT,{uTex:{value:this.rtMixed.texture}}),this.blurPassH=ws(Rd,{uTex:{value:this.rtBloomA.texture},uDir:{value:new me(1/256,0)}}),this.blurPassV=ws(Rd,{uTex:{value:this.rtBloomB.texture},uDir:{value:new me(0,1/256)}}),this.finalPass=ws(qT,{uSceneTex:{value:this.rtMixed.texture},uBloomTex:{value:this.rtBloomA.texture},uThumbsTex:{value:this.rtThumbs.texture},uLoaderTex:{value:new gn},uLoaded:{value:0},uScreenAspectRatio:{value:16/9}}),this.copyPass=ws("uniform sampler2D uTex; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uTex, vUv); }",{uTex:{value:this.rtMain.texture}}),this._pointerNdc=new me,this._cameraOffset=new me,this._missionVisible=0,this._missionBlur=0,this._section="kv",this._clock=new pv,this._running=!0,this._raf=0,this._scroll={worksTitle:0,worksProgress:0,worksOutro:0,missionIn:0,vision:0,serviceIn:0,serviceProgress:0,cognexaIn:0,cognexa:0,page:0},this._projA=new Nt,this._bindEvents(),this.resize();const i=this._precompile();return this.ready=Promise.race([i,new Promise(s=>setTimeout(s,2500))]).then(()=>{this._clock.getDelta(),this._started=!0,this._loop()}).catch(s=>console.error("[px] first frame failed",s)),!0}onLoadingComplete(e=3){this.animator.animate("loaded",1,e,QM)}setLoaderTexture(e){this.finalPass.mesh.material.uniforms.uLoaderTex.value=e}changeSection(e){if(this._section===e)return;this._section=e;const t=e==="kv"?"kv":e==="works_intro"?"works_intro":e==="works"||e==="works_outro"?"works":e==="mission_in"||e==="mission"||e==="calc"?"mission":e==="vision"||e==="vision_out"||e==="service_in"?"vision":e==="service"||e==="cognexa"?"service":"default";this.logo.setSection(t),this.animator.animate("kvZoom",e==="kv"?1:0,1),this.animator.animate("wordmark2D",e==="kv"?1:0,.5)}setScrollState(e){Object.assign(this._scroll,e)}get cover(){return this._cover??0}setPointer(e,t){this._pointerNdc.set(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1),this.pointerTrail.setPointer(e/window.innerWidth,1-t/window.innerHeight)}_bindEvents(){this._onMove=e=>this.setPointer(e.clientX,e.clientY),window.addEventListener("pointermove",this._onMove,{passive:!0}),this._onVis=()=>{this._running=!document.hidden,this._running?(this._clock.getDelta(),this._started&&this._loop()):cancelAnimationFrame(this._raf)},document.addEventListener("visibilitychange",this._onVis),this._onLost=e=>e.preventDefault(),this.renderer.domElement.addEventListener("webglcontextlost",this._onLost)}resize(){const e=this.container.clientWidth,t=this.container.clientHeight,n=e/t;this.renderer.setSize(e,t),this.camera.aspect=n,this._baseFov=35+1/n*18,this.camera.fov=this._baseFov,this.camera.updateProjectionMatrix();const s=(9.5-this.wordmark2D.position.z)*Math.tan($r.degToRad(this._baseFov-4)/2)*n;this.wordmark2D.scale.setScalar(n<1?Math.min(1,s*2*.92/28):1),this.missionCamera.aspect=n,this.missionCamera.updateProjectionMatrix();const o=4;this.orthoCamera.left=-o*n,this.orthoCamera.right=o*n,this.orthoCamera.top=o,this.orthoCamera.bottom=-o,this.orthoCamera.updateProjectionMatrix();const a=Math.round(e*Math.min(window.devicePixelRatio,1.5)),l=Math.round(t*Math.min(window.devicePixelRatio,1.5));for(const c of[this.rtMain,this.rtMission,this.rtService,this.rtThumbs,this.rtMixed])c.setSize(a,l);this.rtBloomA.setSize(a/4,l/4),this.rtBloomB.setSize(a/4,l/4),this.wall.resize(a,l,this.camera),this.grid.resize(this.camera),this.service.resize(e,t),this.mixPass.mesh.material.uniforms.uResolution.value.set(a,l),this.finalPass.mesh.material.uniforms.uScreenAspectRatio.value=n,this.logo.uniforms.uBackRes.value.set(a,l),this.logo.uniforms.uScreenAspectRatio.value=n,this.logo.screenUniforms.uScreenResolution.value.set(a,l),this.pointerTrail.setAspect(n),this.noise.uniforms.uScreenAspectRatio.value=n}_renderQuad(e,t){this.renderer.setRenderTarget(t),this.renderer.render(e.scene,e.cam)}_precompile(){const e=this.renderer,t=e.render,n=[];e.render=(i,s)=>{n.push(e.compileAsync(i,s))};try{this._frame()}finally{e.render=t}return Promise.all(n)}_frame(){const e=Math.min(this._clock.getDelta(),.03333333333333333),t=this._clock.elapsedTime,n=this._scroll,i=this.lerper;this.animator.update(e),i.update(e);const s=i.set("worksTitle",n.worksTitle,.3),o=i.set("worksProgress",n.worksProgress,1),a=o*(this.media.count+1),l=Math.round(a)-(Math.round(a)-a)*.4,c=i.set("worksIndex",l,.5),u=i.velocity("worksProgress")*8,f=i.set("bgQuadProgress",n.worksProgress,.7)*(this.media.count+1),h=i.set("worksOutro",n.worksOutro,1),d=1-i.set("camWorksOutro",n.worksOutro,.5),p=i.set("missionVis",n.missionIn,1.5),_=i.set("visionRot",n.vision,.5),g=i.set("serviceRot",n.serviceIn,1),m=i.set("serviceListIn",n.serviceIn,.6),M=(i.set("thumbScroll",n.serviceProgress,1)*7+1)/2,S=Math.round(M)-(Math.round(M)-M)*.4,v=Math.min(4,i.set("thumbIndex",S,.5)),w=i.set("cognexaIn",n.cognexaIn,.7),A=i.set("cognexaView",Math.max(0,Math.min(1,Math.min(3,v)-2.5)),.7)+w*.5,b=Math.min(1,i.set("cognexaFade",n.cognexa??0,.7)/.25),C=i.set("lenisVel",Math.max(-30,Math.min(30,n.lenisVelocity??0)),.5),y=i.set("missionScroll",n.pageScroll??0,.5);this.noise.render(t),this.pointerTrail.update();const x=this.animator.get("kvZoom");if(this._cameraOffset.lerp(new me(this._pointerNdc.x*.5*d,this._pointerNdc.y*.5*d),Math.min(3*e,1)),this.camera.position.set(this._cameraOffset.x,this._cameraOffset.y,10-x*.5),this.camera.fov=this._baseFov-x*4,this.camera.updateProjectionMatrix(),this.camera.lookAt(0,0,0),h>.001){const Y=this.camera.projectionMatrix.elements,se=this.orthoCamera.projectionMatrix.elements,xe=this._projA.elements;for(let ce=0;ce<16;ce++)xe[ce]=Y[ce]+(se[ce]-Y[ce])*h;this.camera.projectionMatrix.copy(this._projA),this.camera.projectionMatrixInverse.copy(this._projA).invert()}this.logo.hover(this._pointerNdc.x,this._pointerNdc.y),this.logo.update(e,C),this.logo.uniforms.uVisionRotate.value=_,this.logo.uniforms.uServiceRotate.value=g,this.logo.screenUniforms.uServiceIn.value=m,this.logo.screenUniforms.uVisionRotate.value=_,this.logo.setDive(g);const L=1+Math.pow(g,1.2)*7,N=4*this.camera.aspect/L,I=4/L,z=this.logo._perp,B=N*Math.abs(z.x)+I*Math.abs(z.y),k=this.logo.planeHalfWidthWorld*Math.max(.2,Math.sin(this.logo.planeUnfold*Math.PI/2)),X=B>0?k/B:0,H=$r.smoothstep(X,1.05,1.35),J=Math.min(H,$r.smoothstep(g,.65,.85));this._cover=J,this.logo.screenUniforms.uCover.value=J;const D=J;this.media.update(t),this.wall.setWorksTitleProgress(s),this.wall.setWorksProgress(o,f),this.wall.update(t),this.grid.setScroll(y*.1),this.wordmark2D.material.uniforms.uAlpha.value=this.animator.get("wordmark2D"),this.missionGrid.setScroll(y),this.thumbs.update(c,u),this.service.update(t,v,m,w,A,b);const ie=p-this._missionVisible;this._missionBlur+=(ie-this._missionBlur)*.5,this._missionVisible+=ie*.5,this.mixPass.mesh.material.uniforms.uVisibleMission.value=this._missionVisible,this.mixPass.mesh.material.uniforms.uMissionBlur.value=this._missionBlur,this.mixPass.mesh.material.uniforms.uVisibleService.value=D;const he=this.renderer;this.logo.mesh.visible=!1,he.setRenderTarget(this.rtMain),he.render(this.scene,this.camera),this.copyPass.mesh.material.uniforms.uTex.value=this.rtMain.texture,this._renderQuad(this.copyPass,this.rtBack),this.logo.mesh.visible=!0,he.setRenderTarget(this.rtMain),he.autoClear=!1,he.render(this.logo,this.camera),he.autoClear=!0,(this._missionVisible>.002||_>.002)&&(this.diveCamera.copy(this.orthoCamera),this.diveCamera.zoom=1+Math.pow(g,1.2)*7,this.diveCamera.position.y=-.15*g,this.diveCamera.updateProjectionMatrix(),he.setRenderTarget(this.rtMission),he.render(this.missionScene,h>.5?this.diveCamera:this.camera)),(D>.002||g>.002||_>.3)&&(he.setRenderTarget(this.rtService),he.render(this.service.scene,this.service.camera));const ze=c>.05&&c<this.media.count+.95;(ze||!this._thumbsCleared)&&(he.setRenderTarget(this.rtThumbs),he.setClearColor(0,0),he.clear(),ze&&he.render(this.thumbsScene,this.camera),he.setClearColor(0,1),this._thumbsCleared=!ze),this._renderQuad(this.mixPass,this.rtMixed),this.thresholdPass.mesh.material.uniforms.uTex.value=this.rtMixed.texture,this._renderQuad(this.thresholdPass,this.rtBloomA),this.blurPassH.mesh.material.uniforms.uTex.value=this.rtBloomA.texture,this._renderQuad(this.blurPassH,this.rtBloomB),this.blurPassV.mesh.material.uniforms.uTex.value=this.rtBloomB.texture,this._renderQuad(this.blurPassV,this.rtBloomA),this.finalPass.mesh.material.uniforms.uLoaded.value=this.animator.get("loaded"),he.setRenderTarget(null),he.render(this.finalPass.scene,this.finalPass.cam)}destroy(){this._running=!1,cancelAnimationFrame(this._raf),window.removeEventListener("pointermove",this._onMove),document.removeEventListener("visibilitychange",this._onVis),this.renderer.domElement.removeEventListener("webglcontextlost",this._onLost),this.logo.dispose(),this.wall.dispose(),this.grid.dispose(),this.missionGrid.dispose(),this.thumbs.dispose(),this.service.dispose(),this.media.dispose(),this.noise.dispose(),this.pointerTrail.dispose();for(const e of[this.rtMain,this.rtMission,this.rtService,this.rtThumbs,this.rtMixed,this.rtBack,this.rtBloomA,this.rtBloomB])e.dispose();this.renderer.dispose(),this.renderer.domElement.remove()}}const KT=.25,JT=.3,jT=400,QT=300,e1="Web development & SEO for service businesses.",Ka=["X","E","R","O"];function t1(r,e,t,n){return i=>{let s=i;for(let o=0;o<5;o++){const a=3*s*(1-s)*(1-s)*r+3*s*s*(1-s)*t+s*s*s-i,l=3*(1-s)*(1-s)*r+6*s*(1-s)*(t-r)+3*s*s*(1-t);if(Math.abs(l)<1e-6)break;s-=a/l,s=Math.min(1,Math.max(0,s))}return 3*s*(1-s)*(1-s)*e+3*s*s*(1-s)*n+s*s*s}}const n1=t1(.53,.25,.3,.99),Ja={y:.2625},So={x:.2937,y:.6194},Vc={x:.7063,y:.6194};class i1{constructor(){this.el=document.getElementById("loading"),this.canvas=document.getElementById("loading-canvas"),this.textEl=document.getElementById("loading-text"),this.ctx=this.canvas.getContext("2d"),this._real=0,this._display=0,this._guides=0,this._logoT=-1,this._start=performance.now(),this._textStarted=!1,this._chars=[],this._done=!1,this._resolve=null,this.finished=new Promise(e=>{this._resolve=e}),this._resize(),window.addEventListener("resize",this._resizeBound=()=>this._resize()),this._tick=this._tick.bind(this),this._raf=requestAnimationFrame(this._tick),setTimeout(()=>this._startText(),80)}setProgress(e){this._real=Math.max(this._real,Math.min(1,e))}_resize(){const e=Math.min(window.devicePixelRatio,2);this.canvas.width=this.canvas.clientWidth*e,this.canvas.height=this.canvas.clientHeight*e}_startText(){this._textStarted=!0,this.textEl.textContent="",this._chars=[...e1].map((e,t)=>{const n=document.createElement("span");return n.className="loading__char",e===" "?(n.innerHTML="&nbsp;",n.style.opacity="0"):(n.textContent=Ka[Math.random()*Ka.length|0],n.style.opacity="0.3"),this.textEl.appendChild(n),{ch:e,span:n,revealAt:120+t*14,revealed:e===" "}}),this._textStart=performance.now(),this._scrambleTimer=setInterval(()=>{let e=!0;const t=performance.now()-this._textStart;for(const n of this._chars)n.revealed||(t>=n.revealAt?(n.span.textContent=n.ch,n.span.style.opacity="1",n.revealed=!0):(n.span.textContent=Ka[Math.random()*Ka.length|0],e=!1));e&&clearInterval(this._scrambleTimer)},32)}_draw(){const e=this.ctx,t=this.canvas.width,n=this.canvas.height;e.clearRect(0,0,t,n),e.fillStyle="#000",e.fillRect(0,0,t,n);const i=Math.min(t,n)*1.25,s=(t-i)/2,o=(n-i)/2,a=B=>({x:s+B.x*i,y:o+B.y*i}),l=this._guides,c=(B,k)=>Math.max(0,Math.min(1,(l-B)/(k-B))),u=a({x:So.x,y:Ja.y}),f=a({x:Vc.x,y:Ja.y}),h=a(So),d=a(Vc),p=s+.5*i,_=o+(Ja.y+So.y)/2*i+i*.02;e.lineWidth=Math.max(1,i/2304);const g="rgba(84,84,84,0.9)",m="rgba(145,145,145,0.9)",M=(B,k,X,H,J,D=m,ie=null)=>{J<=0||(e.save(),ie&&e.setLineDash(ie),e.strokeStyle=D,e.beginPath(),e.moveTo(B,k),e.lineTo(B+(X-B)*J,k+(H-k)*J),e.stroke(),e.restore())},S=c(0,.11);M(p,o+i*.26,p,o+i*.74,S,g,[4,4]);for(const B of[So.x,Vc.x])M(s+B*i,o+i*.2,s+B*i,o+i*.78,S,g,[4,4]);const v=c(.045,.33);[Ja.y,.3837,.441,.4983,So.y,.629].forEach((B,k)=>{const X=o+B*i,H=k%2?1:-1,J=H>0?s-i*.1:s+i*1.1,D=H>0?s+i*1.1:s-i*.1;M(J,X,D,X,v,k===0?m:g)});const A=c(.045,.44);A>0&&(e.save(),e.strokeStyle=g,e.setLineDash([4,4]),e.beginPath(),e.arc(p,_,i*.2386,-Math.PI/2,-Math.PI/2+A*Math.PI*2),e.stroke(),e.restore());const b=c(.1,.27),C=c(.24,.44),y=1.9,x=[{a:u,b:d,t:C},{a:f,b:h,t:b}];for(const B of x){const k=B.b.x-B.a.x,X=B.b.y-B.a.y,H=Math.hypot(k,X)||1,J=-X/H,D=k/H;for(let ie=-1;ie<=1;ie++){const he=ie*i*.008;M(B.a.x-k*y+J*he,B.a.y-X*y+D*he,B.b.x+k*y+J*he,B.b.y+X*y+D*he,B.t,m)}}const L=c(.17,.44);L>0&&(e.save(),e.strokeStyle=g,e.setLineDash([4,4]),e.lineWidth=Math.max(1,i/1600),e.beginPath(),e.arc(p,_,i*.1186,-Math.PI/2,-Math.PI/2+L*Math.PI*2),e.stroke(),e.restore());const N=c(.19,.41);if(M(p-i*.24,_-i*.24,p+i*.24,_+i*.24,N,g,[4,4]),M(p+i*.24,_-i*.24,p-i*.24,_+i*.24,N,g,[4,4]),this._logoT>=0){const B=n1(Math.min(1,this._logoT));this._drawLogoOutline(e,i,s,o,B)}const I=t*.1;let z=e.createLinearGradient(0,0,I,0);z.addColorStop(0,"rgba(0,0,0,1)"),z.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=z,e.fillRect(0,0,I,n),z=e.createLinearGradient(t,0,t-I,0),z.addColorStop(0,"rgba(0,0,0,1)"),z.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=z,e.fillRect(t-I,0,I,n)}_drawLogoOutline(e,t,n,i,s){if(s<=0)return;const l=.7063-.2937,c=l*.8687,u=.5,f=.441,h=.34*l,d=.34*c,p=l/2,_=c/2,g=(p-h)/(2*p-h),m=_-g*(2*_-d),M=(_-d)/(2*_-d),S=p-M*(2*p-h),v=(C,y)=>[u+C,f-y],w=[v(-p,_),v(-p+h,_),v(0,m),v(p-h,_),v(p,_),v(p,_-d),v(S,0),v(p,-_+d),v(p,-_),v(p-h,-_),v(0,-m),v(-p+h,-_),v(-p,-_),v(-p,-_+d),v(-S,0),v(-p,_-d),v(-p,_)],A=[v(-S*.55,0),v(S*.55,0)],b=(C,y)=>{let x=0;const L=[];for(let I=1;I<C.length;I++){const z=(C[I][0]-C[I-1][0])*t,B=(C[I][1]-C[I-1][1])*t,k=Math.hypot(z,B);L.push(k),x+=k}let N=x*y;e.beginPath(),e.moveTo(n+C[0][0]*t,i+C[0][1]*t);for(let I=1;I<C.length&&N>0;I++){const z=L[I-1],B=Math.min(1,N/z);e.lineTo(n+(C[I-1][0]+(C[I][0]-C[I-1][0])*B)*t,i+(C[I-1][1]+(C[I][1]-C[I-1][1])*B)*t),N-=z}e.stroke()};e.save(),e.strokeStyle="#bbb",e.lineWidth=Math.max(1.4,t/1150),b(w,s),b(A,Math.max(0,(s-.25)/.75)),e.restore()}_tick(e){if(this._done)return;this._raf=requestAnimationFrame(this._tick);const t=(e-this._start)/1e3,n=Math.min(1,t/KT);this._display=Math.min(this._real,n),this._guides+=(this._display*1-this._guides)*JT,this._logoT<0&&this._real>=.999&&n>=.999&&Math.abs(this._display-this._guides)<.01&&(this._logoStart=e,this._logoT=0),this._logoT>=0&&this._logoT<1&&(this._logoT=(e-this._logoStart)/jT,this._logoT>=1&&(this._logoT=1,this._finish())),this._draw()}async _finish(){this._draw();const e=document.createElement("canvas"),t=2048;e.width=e.height=t;const n=e.getContext("2d"),i=Math.min(this.canvas.width,this.canvas.height);n.drawImage(this.canvas,(this.canvas.width-i)/2,(this.canvas.height-i)/2,i,i,0,0,t,t),this.texture=new Dl(e),this.texture.colorSpace=on,this.texture.flipY=!0,this._resolve()}hide(){return new Promise(e=>{this.el.setAttribute("data-done","true"),setTimeout(()=>{this._done=!0,cancelAnimationFrame(this._raf),clearInterval(this._scrambleTimer),window.removeEventListener("resize",this._resizeBound),e()},QT)})}}function Hi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function fm(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ei={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},la={duration:.5,overwrite:!1,delay:0},kh,cn,Ct,ui=1e8,bt=1/ui,Yu=Math.PI*2,r1=Yu/4,s1=0,dm=Math.sqrt,o1=Math.cos,a1=Math.sin,rn=function(e){return typeof e=="string"},Ft=function(e){return typeof e=="function"},tr=function(e){return typeof e=="number"},Bh=function(e){return typeof e>"u"},Ui=function(e){return typeof e=="object"},On=function(e){return e!==!1},zh=function(){return typeof window<"u"},ja=function(e){return Ft(e)||rn(e)},pm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},_n=Array.isArray,l1=/random\([^)]+\)/g,c1=/,\s*/g,Pd=/(?:-?\.?\d|\.)+/gi,mm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ks=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Hc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,gm=/[+-]=-?[.\d]+/,u1=/[^,'"\[\]\s]+/gi,h1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Dt,Ti,$u,Vh,ti={},Il={},_m,vm=function(e){return(Il=so(e,ti))&&zn},Hh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ca=function(e,t){return!t&&console.warn(e)},xm=function(e,t){return e&&(ti[e]=t)&&Il&&(Il[e]=t)||ti},ua=function(){return 0},f1={suppressEvents:!0,isStart:!0,kill:!1},_l={suppressEvents:!0,kill:!1},d1={suppressEvents:!0},Gh={},xr=[],Zu={},Sm,$n={},Gc={},Dd=30,vl=[],Wh="",Xh=function(e){var t=e[0],n,i;if(Ui(t)||Ft(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=vl.length;i--&&!vl[i].targetTest(t););n=vl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Hm(e[i],n)))||e.splice(i,1);return e},Zr=function(e){return e._gsap||Xh(hi(e))[0]._gsap},ym=function(e,t,n){return(n=e[t])&&Ft(n)?e[t]():Bh(n)&&e.getAttribute&&e.getAttribute(t)||n},Fn=function(e,t){return(e=e.split(",")).forEach(t)||e},Bt=function(e){return Math.round(e*1e5)/1e5||0},Pt=function(e){return Math.round(e*1e7)/1e7||0},qs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},p1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Nl=function(){var e=xr.length,t=xr.slice(0),n,i;for(Zu={},xr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},qh=function(e){return!!(e._initted||e._startAt||e.add)},Mm=function(e,t,n,i){xr.length&&!cn&&Nl(),e.render(t,n,!!(cn&&t<0&&qh(e))),xr.length&&!cn&&Nl()},Tm=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(u1).length<2?t:rn(e)?e.trim():e},bm=function(e){return e},ni=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},m1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},so=function(e,t){for(var n in t)e[n]=t[n];return e},Ld=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Ui(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Ol=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},zo=function(e){var t=e.parent||Dt,n=e.keyframes?m1(_n(e.keyframes)):ni;if(On(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},g1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Em=function(e,t,n,i,s){var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},jl=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Tr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Kr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},_1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Ku=function(e,t,n,i){return e._startAt&&(cn?e._startAt.revert(_l):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},v1=function r(e){return!e||e._ts&&r(e.parent)},Ud=function(e){return e._repeat?oo(e._tTime,e=e.duration()+e._rDelay)*e:0},oo=function(e,t){var n=Math.floor(e=Pt(e/t));return e&&n===e?n-1:n},Fl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ql=function(e){return e._end=Pt(e._start+(e._tDur/Math.abs(e._ts||e._rts||bt)||0))},ec=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Pt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ql(e),n._dirty||Kr(n,e)),e},wm=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Fl(e.rawTime(),t),(!t._dur||ya(0,t.totalDuration(),n)-t._tTime>bt)&&t.render(n,!0)),Kr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-bt}},wi=function(e,t,n,i){return t.parent&&Tr(t),t._start=Pt((tr(n)?n:n||e!==Dt?ai(e,n,t):e._time)+t._delay),t._end=Pt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Em(e,t,"_first","_last",e._sort?"_start":0),Ju(t)||(e._recent=t),i||wm(e,t),e._ts<0&&ec(e,e._tTime),e},Am=function(e,t){return(ti.ScrollTrigger||Hh("scrollTrigger",t))&&ti.ScrollTrigger.create(t,e)},Cm=function(e,t,n,i,s){if($h(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!cn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Sm!==Kn.frame)return xr.push(e),e._lazy=[s,i],1},x1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Ju=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},S1=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&x1(e)&&!(!e._initted&&Ju(e))||(e._ts<0||e._dp._ts<0)&&!Ju(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=ya(0,e._tDur,t),u=oo(l,a),e._yoyo&&u&1&&(o=1-o),u!==oo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||cn||i||e._zTime===bt||!t&&e._zTime){if(!e._initted&&Cm(e,t,i,n,l))return;for(f=e._zTime,e._zTime=t||(n?bt:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Ku(e,t,n,!0),e._onUpdate&&!n&&jn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&jn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Tr(e,1),!n&&!cn&&(jn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},y1=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ao=function(e,t,n,i){var s=e._repeat,o=Pt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Pt(o*(s+1)+e._rDelay*s):o,a>0&&!i&&ec(e,e._tTime=e._tDur*a),e.parent&&Ql(e),n||Kr(e.parent,e),e},Id=function(e){return e instanceof Un?Kr(e):ao(e,e._dur)},M1={_start:0,endTime:ua,totalDuration:ua},ai=function r(e,t,n){var i=e.labels,s=e._recent||M1,o=e.duration()>=ui?s.endTime(!1):e._dur,a,l,c;return rn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(_n(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Vo=function(e,t,n){var i=tr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=On(l.vars.inherit)&&l.parent;o.immediateRender=On(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Xt(t[0],o,t[s+1])},Cr=function(e,t){return e||e===0?t(e):t},ya=function(e,t,n){return n<e?e:n>t?t:n},pn=function(e,t){return!rn(e)||!(t=h1.exec(e))?"":t[1]},T1=function(e,t,n){return Cr(n,function(i){return ya(e,t,i)})},ju=[].slice,Rm=function(e,t){return e&&Ui(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ui(e[0]))&&!e.nodeType&&e!==Ti},b1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return rn(i)&&!t||Rm(i,1)?(s=n).push.apply(s,hi(i)):n.push(i)})||n},hi=function(e,t,n){return Ct&&!t&&Ct.selector?Ct.selector(e):rn(e)&&!n&&($u||!lo())?ju.call((t||Vh).querySelectorAll(e),0):_n(e)?b1(e,n):Rm(e)?ju.call(e,0):e?[e]:[]},Qu=function(e){return e=hi(e)[0]||ca("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return hi(t,n.querySelectorAll?n:n===e?ca("Invalid scope")||Vh.createElement("div"):e)}},Pm=function(e){return e.sort(function(){return .5-Math.random()})},Dm=function(e){if(Ft(e))return e;var t=Ui(e)?e:{each:e},n=Jr(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,f=i;return rn(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],f=i[1]),function(h,d,p){var _=(p||t).length,g=o[_],m,M,S,v,w,A,b,C,y;if(!g){if(y=t.grid==="auto"?0:(t.grid||[1,ui])[1],!y){for(b=-ui;b<(b=p[y++].getBoundingClientRect().left)&&y<_;);y<_&&y--}for(g=o[_]=[],m=l?Math.min(y,_)*u-.5:i%y,M=y===ui?0:l?_*f/y-.5:i/y|0,b=0,C=ui,A=0;A<_;A++)S=A%y-m,v=M-(A/y|0),g[A]=w=c?Math.abs(c==="y"?v:S):dm(S*S+v*v),w>b&&(b=w),w<C&&(C=w);i==="random"&&Pm(g),g.max=b-C,g.min=C,g.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(y>_?_-1:c?c==="y"?_/y:y:Math.max(y,_/y))||0)*(i==="edges"?-1:1),g.b=_<0?s-_:s,g.u=pn(t.amount||t.each)||0,n=n&&_<0?F1(n):n}return _=(g[h]-g.min)/g.max||0,Pt(g.b+(n?n(_):_)*g.v)+g.u}},eh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Pt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(tr(n)?0:pn(n))}},Lm=function(e,t){var n=_n(e),i,s;return!n&&Ui(e)&&(i=n=e.radius||ui,e.values?(e=hi(e.values),(s=!tr(e[0]))&&(i*=i)):e=eh(e.increment)),Cr(t,n?Ft(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=ui,u=0,f=e.length,h,d;f--;)s?(h=e[f].x-a,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!i||c<=i?e[u]:o,s||u===o||tr(o)?u:u+pn(o)}:eh(e))},Um=function(e,t,n,i){return Cr(_n(e)?!t:n===!0?!!(n=0):!i,function(){return _n(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},E1=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},w1=function(e,t){return function(n){return e(parseFloat(n))+(t||pn(n))}},A1=function(e,t,n){return Nm(e,t,0,1,n)},Im=function(e,t,n){return Cr(n,function(i){return e[~~t(i)]})},C1=function r(e,t,n){var i=t-e;return _n(e)?Im(e,r(0,e.length),t):Cr(n,function(s){return(i+(s-e)%i)%i+e})},R1=function r(e,t,n){var i=t-e,s=i*2;return _n(e)?Im(e,r(0,e.length-1),t):Cr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},ha=function(e){return e.replace(l1,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(c1);return Um(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Nm=function(e,t,n,i,s){var o=t-e,a=i-n;return Cr(s,function(l){return n+((l-e)/o*a||0)})},P1=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=rn(e),a={},l,c,u,f,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(_n(e)&&!_n(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(r(e[c-1],e[c]));f--,s=function(p){p*=f;var _=Math.min(h,~~p);return u[_](p-_)},n=t}else i||(e=so(_n(e)?[]:{},e));if(!u){for(l in t)Yh.call(a,e,l,"get",t[l]);s=function(p){return Jh(p,a)||(o?e.p:e)}}}return Cr(n,s)},Nd=function(e,t,n){var i=e.labels,s=ui,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},jn=function(e,t,n){var i=e.vars,s=i[t],o=Ct,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&xr.length&&Nl(),a&&(Ct=a),u=l?s.apply(c,l):s.call(c),Ct=o,u},Ro=function(e){return Tr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!cn),e.progress()<1&&jn(e,"onInterrupt"),e},Bs,Om=[],Fm=function(e){if(e)if(e=!e.name&&e.default||e,zh()||e.headless){var t=e.name,n=Ft(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:ua,render:Jh,add:Yh,kill:Y1,modifier:q1,rawVars:0},o={targetTest:0,get:0,getSetter:Kh,aliases:{},register:0};if(lo(),e!==i){if($n[t])return;ni(i,ni(Ol(e,s),o)),so(i.prototype,so(s,Ol(e,o))),$n[i.prop=t]=i,e.targetTest&&(vl.push(i),Gh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}xm(t,i),e.register&&e.register(zn,i,kn)}else Om.push(e)},Tt=255,Po={aqua:[0,Tt,Tt],lime:[0,Tt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Tt],navy:[0,0,128],white:[Tt,Tt,Tt],olive:[128,128,0],yellow:[Tt,Tt,0],orange:[Tt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Tt,0,0],pink:[Tt,192,203],cyan:[0,Tt,Tt],transparent:[Tt,Tt,Tt,0]},Wc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Tt+.5|0},km=function(e,t,n){var i=e?tr(e)?[e>>16,e>>8&Tt,e&Tt]:0:Po.black,s,o,a,l,c,u,f,h,d,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Po[e])i=Po[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Tt,i&Tt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Tt,e&Tt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(Pd),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Wc(l+1/3,s,o),i[1]=Wc(l,s,o),i[2]=Wc(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(mm),n&&i.length<4&&(i[3]=1),i}else i=e.match(Pd)||Po.transparent;i=i.map(Number)}return t&&!p&&(s=i[0]/Tt,o=i[1]/Tt,a=i[2]/Tt,f=Math.max(s,o,a),h=Math.min(s,o,a),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===s?(o-a)/d+(o<a?6:0):f===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Bm=function(e){var t=[],n=[],i=-1;return e.split(Sr).forEach(function(s){var o=s.match(ks)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Od=function(e,t,n){var i="",s=(e+i).match(Sr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(h){return(h=km(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Bm(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Sr,"1").split(ks),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Sr),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},Sr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Po)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),D1=/hsl[a]?\(/,zm=function(e){var t=e.join(" "),n;if(Sr.lastIndex=0,Sr.test(t))return n=D1.test(t),e[1]=Od(e[1],n),e[0]=Od(e[0],n,Bm(e[1])),!0},fa,Kn=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,f,h,d,p=function _(g){var m=r()-i,M=g===!0,S,v,w,A;if((m>e||m<0)&&(n+=m-t),i+=m,w=i-n,S=w-o,(S>0||M)&&(A=++f.frame,h=w-f.time*1e3,f.time=w=w/1e3,o+=S+(S>=s?4:s-S),v=1),M||(l=c(_)),v)for(d=0;d<a.length;d++)a[d](w,h,A,g)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(g){return h/(1e3/(g||60))},wake:function(){_m&&(!$u&&zh()&&(Ti=$u=window,Vh=Ti.document||{},ti.gsap=zn,(Ti.gsapVersions||(Ti.gsapVersions=[])).push(zn.version),vm(Il||Ti.GreenSockGlobals||!Ti.gsap&&Ti||{}),Om.forEach(Fm)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(g){return setTimeout(g,o-f.time*1e3+1|0)},fa=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),fa=0,c=ua},lagSmoothing:function(g,m){e=g||1/0,t=Math.min(m||33,e)},fps:function(g){s=1e3/(g||240),o=f.time*1e3+s},add:function(g,m,M){var S=m?function(v,w,A,b){g(v,w,A,b),f.remove(S)}:g;return f.remove(g),a[M?"unshift":"push"](S),lo(),S},remove:function(g,m){~(m=a.indexOf(g))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},f})(),lo=function(){return!fa&&Kn.wake()},ut={},L1=/^[\d.\-M][\d.\-,\s]/,U1=/["']/g,I1=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(U1,"").trim():+c,i=l.substr(a+1).trim();return t},N1=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},O1=function(e){var t=(e+"").split("("),n=ut[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[I1(t[1])]:N1(e).split(",").map(Tm)):ut._CE&&L1.test(e)?ut._CE("",e):n},F1=function(e){return function(t){return 1-e(1-t)}},Jr=function(e,t){return e&&(Ft(e)?e:ut[e]||O1(e))||t},cs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Fn(e,function(a){ut[a]=ti[a]=s,ut[o=a.toLowerCase()]=n;for(var l in s)ut[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ut[a+"."+l]=s[l]}),s},Vm=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Xc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Yu*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*a1((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Vm(a);return s=Yu/s,l.config=function(c,u){return r(e,c,u)},l},qc=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Vm(n);return i.config=function(s){return r(e,s)},i};Fn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;cs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ut.Linear.easeNone=ut.none=ut.Linear.easeIn;cs("Elastic",Xc("in"),Xc("out"),Xc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};cs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);cs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});cs("Circ",function(r){return-(dm(1-r*r)-1)});cs("Sine",function(r){return r===1?1:-o1(r*r1)+1});cs("Back",qc("in"),qc("out"),qc());ut.SteppedEase=ut.steps=ti.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-bt;return function(a){return((i*ya(0,o,a)|0)+s)*n}}};la.ease=ut["quad.out"];Fn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Wh+=r+","+r+"Params,"});var Hm=function(e,t){this.id=s1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ym,this.set=t?t.getSetter:Kh},da=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ao(this,+t.duration,1,1),this.data=t.data,Ct&&(this._ctx=Ct,Ct.data.push(this)),fa||Kn.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ao(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(lo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ec(this,n),!s._dp||s.parent||wm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&wi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Mm(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ud(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ud(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?oo(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-bt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Fl(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-bt?0:this._rts,this.totalTime(ya(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),Ql(this),_1(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(lo(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==bt&&(this._tTime-=bt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=Pt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&wi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(On(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Fl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=d1);var i=cn;return cn=n,qh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),cn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Id(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Id(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(ai(this,n),On(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,On(i)),this._dur||(this._zTime=-bt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-bt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-bt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-bt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Ft(n)?n:bm,l=function(){var u=i.then;i.then=null,s&&s(),Ft(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Ro(this)},r})();ni(da.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-bt,_prom:0,_ps:!1,_rts:1});var Un=(function(r){fm(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=On(n.sortChildren),Dt&&wi(n.parent||Dt,Hi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Am(Hi(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return Vo(0,arguments,this),this},t.from=function(i,s,o){return Vo(1,arguments,this),this},t.fromTo=function(i,s,o,a){return Vo(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,zo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Xt(i,s,ai(this,o),1),this},t.call=function(i,s,o){return wi(this,Xt.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Xt(i,o,ai(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,zo(o).immediateRender=On(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,f){return a.startAt=o,zo(a).immediateRender=On(a.immediateRender),this.staggerTo(i,s,a,l,c,u,f)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Pt(i),f=this._zTime<0!=i<0&&(this._initted||!c),h,d,p,_,g,m,M,S,v,w,A,b;if(this!==Dt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,v=this._start,S=this._ts,m=!S,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,o);if(h=Pt(u%g),u===l?(_=this._repeat,h=c):(w=Pt(u/g),_=~~w,_&&_===w&&(h=c,_--),h>c&&(h=c)),w=oo(this._tTime,g),!a&&this._tTime&&w!==_&&this._tTime-w*g-this._dur<=0&&(w=_),A&&_&1&&(h=c-h,b=1),_!==w&&!this._lock){var C=A&&w&1,y=C===(A&&_&1);if(_<w&&(C=!C),a=C?0:u%c?c:u,this._lock=1,this.render(a||(b?0:Pt(_*g)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&jn(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,w=_),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=y1(this,Pt(a),Pt(h)),M&&(u-=h-(h=M._start))),this._tTime=u,this._time=h,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!w&&(jn(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(d=this._first;d;){if(p=d._next,(d._act||h>=d._start)&&d._ts&&M!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,s,o),h!==this._time||!this._ts&&!m){M=0,p&&(u+=this._zTime=-bt);break}}d=p}else{d=this._last;for(var x=i<0?i:h;d;){if(p=d._prev,(d._act||x<=d._end)&&d._ts&&M!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(x-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(x-d._start)*d._ts,s,o||cn&&qh(d)),h!==this._time||!this._ts&&!m){M=0,p&&(u+=this._zTime=x?-bt:bt);break}}d=p}}if(M&&!s&&(this.pause(),M.render(h>=a?0:-bt)._zTime=h>=a?1:-1,this._ts))return this._start=v,Ql(this),this.render(i,s,o);this._onUpdate&&!s&&jn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Tr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(jn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(tr(s)||(s=ai(this,s,i)),!(i instanceof da)){if(_n(i))return i.forEach(function(a){return o.add(a,s)}),this;if(rn(i))return this.addLabel(i,s);if(Ft(i))i=Xt.delayedCall(0,i);else return this}return this!==i?wi(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-ui);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Xt?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return rn(i)?this.removeLabel(i):Ft(i)?this.killTweensOf(i):(i.parent===this&&jl(this,i),i===this._recent&&(this._recent=this._last),Kr(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Pt(Kn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=ai(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=Xt.delayedCall(0,s||ua,o);return a.data="isPause",this._hasPause=1,wi(this,a,ai(this,i))},t.removePause=function(i){var s=this._first;for(i=ai(this,i);s;)s._start===i&&s.data==="isPause"&&Tr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)fr!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=hi(i),l=this._first,c=tr(s),u;l;)l instanceof Xt?p1(l._targets,a)&&(c?(!fr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=ai(o,i),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,p=Xt.to(o,ni({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||bt,onStart:function(){if(o.pause(),!d){var g=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==g&&ao(p,g,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,f||[])}},s));return h?p.render(0):p},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,ni({startAt:{time:ai(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Nd(this,ai(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Nd(this,ai(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+bt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Pt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Kr(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Kr(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=ui,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,wi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Pt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ao(o,o===Dt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Dt._ts&&(Mm(Dt,Fl(i,Dt)),Sm=Kn.frame),Kn.frame>=Dd){Dd+=ei.autoSleep||120;var s=Dt._first;if((!s||!s._ts)&&ei.autoSleep&&Kn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Kn.sleep()}}},e})(da);ni(Un.prototype,{_lock:0,_hasPause:0,_forcing:0});var k1=function(e,t,n,i,s,o,a){var l=new kn(this._pt,e,t,0,1,$m,null,s),c=0,u=0,f,h,d,p,_,g,m,M;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ha(i)),o&&(M=[n,i],o(M,e,t),n=M[0],i=M[1]),h=n.match(Hc)||[];f=Hc.exec(i);)p=f[0],_=i.substring(c,f.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),p!==h[u++]&&(g=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:g,c:p.charAt(1)==="="?qs(g,p)-g:parseFloat(p)-g,m:d&&d<4?Math.round:0},c=Hc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(gm.test(i)||m)&&(l.e=0),this._pt=l,l},Yh=function(e,t,n,i,s,o,a,l,c,u){Ft(i)&&(i=i(s||0,e,o));var f=e[t],h=n!=="get"?n:Ft(f)?c?e[t.indexOf("set")||!Ft(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=Ft(f)?c?G1:qm:Zh,p;if(rn(i)&&(~i.indexOf("random(")&&(i=ha(i)),i.charAt(1)==="="&&(p=qs(h,i)+(pn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||th)return!isNaN(h*i)&&i!==""?(p=new kn(this._pt,e,t,+h||0,i-(h||0),typeof f=="boolean"?X1:Ym,0,d),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!f&&!(t in e)&&Hh(t,i),k1.call(this,e,t,h,i,d,l||ei.stringFilter,c))},B1=function(e,t,n,i,s){if(Ft(e)&&(e=Ho(e,s,t,n,i)),!Ui(e)||e.style&&e.nodeType||_n(e)||pm(e))return rn(e)?Ho(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=Ho(e[a],s,t,n,i);return o},Gm=function(e,t,n,i,s,o){var a,l,c,u;if($n[e]&&(a=new $n[e]).init(s,a.rawVars?t[e]:B1(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new kn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Bs))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},fr,th,$h=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,h=i.keyframes,d=i.autoRevert,p=e._dur,_=e._startAt,g=e._targets,m=e.parent,M=m&&m.data==="nested"?m.vars.targets:g,S=e._overwrite==="auto"&&!kh,v=e.timeline,w=i.easeReverse||f,A,b,C,y,x,L,N,I,z,B,k,X,H;if(v&&(!h||!s)&&(s="none"),e._ease=Jr(s,la.ease),e._rEase=w&&(Jr(w)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||h&&!i.stagger){if(I=g[0]?Zr(g[0]).harness:0,X=I&&i[I.prop],A=Ol(i,Gh),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&p?_l:f1),_._lazy=0),o){if(Tr(e._startAt=Xt.set(g,ni({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&On(l),startAt:null,delay:0,onUpdate:c&&function(){return jn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(cn||!a&&!d)&&e._startAt.revert(_l),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!_){if(t&&(a=!1),C=ni({overwrite:!1,data:"isFromStart",lazy:a&&!_&&On(l),immediateRender:a,stagger:0,parent:m},A),X&&(C[I.prop]=X),Tr(e._startAt=Xt.set(g,C)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(cn?e._startAt.revert(_l):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,bt,bt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&On(l)||l&&!p,b=0;b<g.length;b++){if(x=g[b],N=x._gsap||Xh(g)[b]._gsap,e._ptLookup[b]=B={},Zu[N.id]&&xr.length&&Nl(),k=M===g?b:M.indexOf(x),I&&(z=new I).init(x,X||A,e,k,M)!==!1&&(e._pt=y=new kn(e._pt,x,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(J){B[J]=y}),z.priority&&(L=1)),!I||X)for(C in A)$n[C]&&(z=Gm(C,A,e,k,x,M))?z.priority&&(L=1):B[C]=y=Yh.call(e,x,C,"get",A[C],k,M,0,i.stringFilter);e._op&&e._op[b]&&e.kill(x,e._op[b]),S&&e._pt&&(fr=e,Dt.killTweensOf(x,B,e.globalTime(t)),H=!e.parent,fr=0),e._pt&&l&&(Zu[N.id]=1)}L&&Zm(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!H,h&&t<=0&&v.render(ui,!0,!0)},z1=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,d;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return th=1,e.vars[t]="+=0",$h(e,a),th=0,l?ca(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Bt(n)+pn(f.e)),f.b&&(f.b=u.s+pn(f.b))},V1=function(e,t){var n=e[0]?Zr(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=so({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},H1=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(_n(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ho=function(e,t,n,i,s){return Ft(e)?e.call(t,n,i,s):rn(e)&&~e.indexOf("random(")?ha(e):e},Wm=Wh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Xm={};Fn(Wm+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Xm[r]=1});var Xt=(function(r){fm(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:zo(i))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,p=l.keyframes,_=l.defaults,g=l.scrollTrigger,m=i.parent||Dt,M=(_n(n)||pm(n)?tr(n[0]):"length"in i)?[n]:hi(n),S,v,w,A,b,C,y,x;if(a._targets=M.length?Xh(M):ca("GSAP target "+n+" not found. https://gsap.com",!ei.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||h||ja(c)||ja(u)){i=a.vars;var L=i.easeReverse||i.yoyoEase;if(S=a.timeline=new Un({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:M}),S.kill(),S.parent=S._dp=Hi(a),S._start=0,h||ja(c)||ja(u)){if(A=M.length,y=h&&Dm(h),Ui(h))for(b in h)~Wm.indexOf(b)&&(x||(x={}),x[b]=h[b]);for(v=0;v<A;v++)w=Ol(i,Xm),w.stagger=0,L&&(w.easeReverse=L),x&&so(w,x),C=M[v],w.duration=+Ho(c,Hi(a),v,C,M),w.delay=(+Ho(u,Hi(a),v,C,M)||0)-a._delay,!h&&A===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),S.to(C,w,y?y(v,C,M):0),S._ease=ut.none;S.duration()?c=u=0:a.timeline=0}else if(p){zo(ni(S.vars.defaults,{ease:"none"})),S._ease=Jr(p.ease||i.ease||"none");var N=0,I,z,B;if(_n(p))p.forEach(function(k){return S.to(M,k,">")}),S.duration();else{w={};for(b in p)b==="ease"||b==="easeEach"||H1(b,p[b],w,p.easeEach);for(b in w)for(I=w[b].sort(function(k,X){return k.t-X.t}),N=0,v=0;v<I.length;v++)z=I[v],B={ease:z.e,duration:(z.t-(v?I[v-1].t:0))/100*c},B[b]=z.v,S.to(M,B,N),N+=B.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return d===!0&&!kh&&(fr=Hi(a),Dt.killTweensOf(M),fr=0),wi(m,Hi(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!p&&a._start===Pt(m._time)&&On(f)&&v1(Hi(a))&&m.data!=="nested")&&(a._tTime=-bt,a.render(Math.max(0,-u)||0)),g&&Am(Hi(a),g),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-bt&&!u?l:i<bt?0:i,h,d,p,_,g,m,M,S;if(!c)S1(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(h=Pt(f%_),f===l?(p=this._repeat,h=c):(g=Pt(f/_),p=~~g,p&&p===g?(h=c,p--):h>c&&(h=c)),m=this._yoyo&&p&1,m&&(h=c-h),g=oo(this._tTime,_),h===a&&!o&&this._initted&&p===g)return this._tTime=f,this;p!==g&&this.vars.repeatRefresh&&!m&&!this._lock&&h!==_&&this._initted&&(this._lock=o=1,this.render(Pt(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(Cm(this,u?i:h,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==g))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=h<a;if(v!==this._inv){var w=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(v?-1:1)/w:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(h/c);if(this._from&&(this.ratio=M=1-M),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!g&&(jn(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(M,d.d),d=d._next;S&&S.render(i<0?i:S._dur*S._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Ku(this,i,s,o),jn(this,"onUpdate")),this._repeat&&p!==g&&this.vars.onRepeat&&!s&&this.parent&&jn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Ku(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Tr(this,1),!s&&!(u&&!a)&&(f||a||m)&&(jn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){fa||Kn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||$h(this,c),u=this._ease(c/this._dur),z1(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(ec(this,0),this.parent||Em(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ro(this):this.scrollTrigger&&this.scrollTrigger.kill(!!cn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,fr&&fr.vars.overwrite!==!0)._first||Ro(this),this.parent&&o!==this.timeline.totalDuration()&&ao(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?hi(i):a,c=this._ptLookup,u=this._pt,f,h,d,p,_,g,m;if((!s||s==="all")&&g1(a,l))return s==="all"&&(this._pt=0),Ro(this);for(f=this._op=this._op||[],s!=="all"&&(rn(s)&&(_={},Fn(s,function(M){return _[M]=1}),s=_),s=V1(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){h=c[m],s==="all"?(f[m]=s,p=h,d={}):(d=f[m]=f[m]||{},p=s);for(_ in p)g=h&&h[_],g&&((!("kill"in g.d)||g.d.kill(_)===!0)&&jl(this,g,"_pt"),delete h[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&Ro(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Vo(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return Vo(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Dt.killTweensOf(i,s,o)},e})(da);ni(Xt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Fn("staggerTo,staggerFrom,staggerFromTo",function(r){Xt[r]=function(){var e=new Un,t=ju.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Zh=function(e,t,n){return e[t]=n},qm=function(e,t,n){return e[t](n)},G1=function(e,t,n,i){return e[t](i.fp,n)},W1=function(e,t,n){return e.setAttribute(t,n)},Kh=function(e,t){return Ft(e[t])?qm:Bh(e[t])&&e.setAttribute?W1:Zh},Ym=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},X1=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},$m=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Jh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},q1=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},Y1=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?jl(this,t,"_pt"):t.dep||(n=1),t=i;return!n},$1=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Zm=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},kn=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Ym,this.d=l||this,this.set=c||Zh,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=$1,this.m=n,this.mt=s,this.tween=i},r})();Fn(Wh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Gh[r]=1});ti.TweenMax=ti.TweenLite=Xt;ti.TimelineLite=ti.TimelineMax=Un;Dt=new Un({sortChildren:!1,defaults:la,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ei.stringFilter=zm;var jr=[],xl={},Z1=[],Fd=0,K1=0,Yc=function(e){return(xl[e]||Z1).map(function(t){return t()})},nh=function(){var e=Date.now(),t=[];e-Fd>2&&(Yc("matchMediaInit"),jr.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Ti.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Yc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Fd=e,Yc("matchMedia"))},Km=(function(){function r(t,n){this.selector=n&&Qu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=K1++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Ft(n)&&(s=i,i=n,n=Ft);var o=this,a=function(){var c=Ct,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Qu(s)),Ct=o,f=i.apply(o,arguments),Ft(f)&&o._r.push(f),Ct=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===Ft?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ct;Ct=null,n(this),Ct=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Xt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Xt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=jr.length;o--;)jr[o].id===this.id&&jr.splice(o,1)},e.revert=function(n){this.kill(n||{})},r})(),J1=(function(){function r(t){this.contexts=[],this.scope=t,Ct&&Ct.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Ui(n)||(n={matches:n});var o=new Km(0,s||this.scope),a=o.conditions={},l,c,u;Ct&&!o.selector&&(o.selector=Ct.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Ti.matchMedia(n[c]),l&&(jr.indexOf(o)<0&&jr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(nh):l.addEventListener("change",nh)));return u&&i(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),kl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Fm(i)})},timeline:function(e){return new Un(e)},getTweensOf:function(e,t){return Dt.getTweensOf(e,t)},getProperty:function(e,t,n,i){rn(e)&&(e=hi(e)[0]);var s=Zr(e||{}).get,o=n?bm:Tm;return n==="native"&&(n=""),e&&(t?o(($n[t]&&$n[t].get||s)(e,t,n,i)):function(a,l,c){return o(($n[a]&&$n[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=hi(e),e.length>1){var i=e.map(function(u){return zn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var f=s;f--;)i[f](u)}}e=e[0]||{};var o=$n[t],a=Zr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;Bs._pt=0,f.init(e,n?u+n:u,Bs,0,[e]),f.render(1,f),Bs._pt&&Jh(1,Bs)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=zn.to(e,ni((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Dt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Jr(e.ease,la.ease)),Ld(la,e||{})},config:function(e){return Ld(ei,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!$n[a]&&!ti[a]&&ca(t+" effect requires "+a+" plugin.")}),Gc[t]=function(a,l,c){return n(hi(a),ni(l||{},s),c)},o&&(Un.prototype[t]=function(a,l,c){return this.add(Gc[t](a,Ui(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ut[e]=Jr(t)},parseEase:function(e,t){return arguments.length?Jr(e,t):ut},getById:function(e){return Dt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Un(e),i,s;for(n.smoothChildTiming=On(e.smoothChildTiming),Dt.remove(n),n._dp=0,n._time=n._tTime=Dt._time,i=Dt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Xt&&i.vars.onComplete===i._targets[0]))&&wi(n,i,i._start-i._delay),i=s;return wi(Dt,n,0),n},context:function(e,t){return e?new Km(e,t):Ct},matchMedia:function(e){return new J1(e)},matchMediaRefresh:function(){return jr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||nh()},addEventListener:function(e,t){var n=xl[e]||(xl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=xl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:C1,wrapYoyo:R1,distribute:Dm,random:Um,snap:Lm,normalize:A1,getUnit:pn,clamp:T1,splitColor:km,toArray:hi,selector:Qu,mapRange:Nm,pipe:E1,unitize:w1,interpolate:P1,shuffle:Pm},install:vm,effects:Gc,ticker:Kn,updateRoot:Un.updateRoot,plugins:$n,globalTimeline:Dt,core:{PropTween:kn,globals:xm,Tween:Xt,Timeline:Un,Animation:da,getCache:Zr,_removeLinkedListItem:jl,reverting:function(){return cn},context:function(e){return e&&Ct&&(Ct.data.push(e),e._ctx=Ct),Ct},suppressOverwrites:function(e){return kh=e}}};Fn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return kl[r]=Xt[r]});Kn.add(Un.updateRoot);Bs=kl.to({},{duration:0});var j1=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Q1=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=j1(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},$c=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(rn(s)&&(l={},Fn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Q1(a,s)}}}},zn=kl.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)cn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},$c("roundProps",eh),$c("modifiers"),$c("snap",Lm))||kl;Xt.version=Un.version=zn.version="3.15.0";_m=1;zh()&&lo();ut.Power0;ut.Power1;ut.Power2;ut.Power3;ut.Power4;ut.Linear;ut.Quad;ut.Cubic;ut.Quart;ut.Quint;ut.Strong;ut.Elastic;ut.Back;ut.SteppedEase;ut.Bounce;ut.Sine;ut.Expo;ut.Circ;/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var kd,dr,Ys,jh,qr,Bd,Qh,eb=function(){return typeof window<"u"},nr={},zr=180/Math.PI,$s=Math.PI/180,As=Math.atan2,zd=1e8,ef=/([A-Z])/g,tb=/(left|right|width|margin|padding|x)/i,nb=/[\s,\(]\S/,Ri={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ih=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ib=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},rb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},sb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ob=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Jm=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},jm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},ab=function(e,t,n){return e.style[t]=n},lb=function(e,t,n){return e.style.setProperty(t,n)},cb=function(e,t,n){return e._gsap[t]=n},ub=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},hb=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},fb=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},It="transform",Bn=It+"Origin",db=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in nr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Ri[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Gi(i,a)}):this.tfm[e]=o.x?o[e]:Gi(i,e),e===Bn&&(this.tfm.zOrigin=o.zOrigin);else return Ri.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(It)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Bn,t,"")),e=It}(s||t)&&this.props.push(e,t,s[e])},Qm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},pb=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(ef,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Qh(),(!s||!s.isStart)&&!n[It]&&(Qm(n),i.zOrigin&&n[Bn]&&(n[Bn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},eg=function(e,t){var n={target:e,props:[],revert:pb,save:db};return e._gsap||zn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},tg,rh=function(e,t){var n=dr.createElementNS?dr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):dr.createElement(e);return n&&n.style?n:dr.createElement(e)},Qn=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(ef,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,co(t)||t,1)||""},Vd="O,Moz,ms,Ms,Webkit".split(","),co=function(e,t,n){var i=t||qr,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Vd[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Vd[o]:"")+e},sh=function(){eb()&&window.document&&(kd=window,dr=kd.document,Ys=dr.documentElement,qr=rh("div")||{style:{}},rh("div"),It=co(It),Bn=It+"Origin",qr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",tg=!!co("perspective"),Qh=zn.core.reverting,jh=1)},Hd=function(e){var t=e.ownerSVGElement,n=rh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ys.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ys.removeChild(n),s},Gd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ng=function(e){var t,n;try{t=e.getBBox()}catch{t=Hd(e),n=1}return t&&(t.width||t.height)||n||(t=Hd(e)),t&&!t.width&&!t.x&&!t.y?{x:+Gd(e,["x","cx","x1"])||0,y:+Gd(e,["y","cy","y1"])||0,width:0,height:0}:t},ig=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&ng(e))},br=function(e,t){if(t){var n=e.style,i;t in nr&&t!==Bn&&(t=It),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(ef,"-$1").toLowerCase())):n.removeAttribute(t)}},pr=function(e,t,n,i,s,o){var a=new kn(e._pt,t,n,0,1,o?jm:Jm);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},Wd={deg:1,rad:1,turn:1},mb={grid:1,flex:1},Er=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=qr.style,l=tb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=i==="px",d=i==="%",p,_,g,m;if(i===o||!s||Wd[i]||Wd[o])return s;if(o!=="px"&&!h&&(s=r(e,t,n,"px")),m=e.getCTM&&ig(e),(d||o==="%")&&(nr[t]||~t.indexOf("adius")))return p=m?e.getBBox()[l?"width":"height"]:e[u],Bt(d?s/p*f:s/100*p);if(a[l?"width":"height"]=f+(h?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===dr||!_.appendChild)&&(_=dr.body),g=_._gsap,g&&d&&g.width&&l&&g.time===Kn.time&&!g.uncache)return Bt(s/g.width*f);if(d&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=f+i,p=e[u],M?e.style[t]=M:br(e,t)}else(d||o==="%")&&!mb[Qn(_,"display")]&&(a.position=Qn(e,"position")),_===e&&(a.position="static"),_.appendChild(qr),p=qr[u],_.removeChild(qr),a.position="absolute";return l&&d&&(g=Zr(_),g.time=Kn.time,g.width=_[u]),Bt(h?p*s/f:p&&s?f/p*s:0)},Gi=function(e,t,n,i){var s;return jh||sh(),t in Ri&&t!=="transform"&&(t=Ri[t],~t.indexOf(",")&&(t=t.split(",")[0])),nr[t]&&t!=="transform"?(s=ma(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:zl(Qn(e,Bn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Bl[t]&&Bl[t](e,t,n)||Qn(e,t)||ym(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Er(e,t,s,n)+n:s},gb=function(e,t,n,i){if(!n||n==="none"){var s=co(t,e,1),o=s&&Qn(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Qn(e,"borderTopColor"))}var a=new kn(this._pt,e.style,t,0,1,$m),l=0,c=0,u,f,h,d,p,_,g,m,M,S,v,w;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Qn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Qn(e,t)||i,_?e.style[t]=_:br(e,t)),u=[n,i],zm(u),n=u[0],i=u[1],h=n.match(ks)||[],w=i.match(ks)||[],w.length){for(;f=ks.exec(i);)g=f[0],M=i.substring(l,f.index),p?p=(p+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(p=1),g!==(_=h[c++]||"")&&(d=parseFloat(_)||0,v=_.substr((d+"").length),g.charAt(1)==="="&&(g=qs(d,g)+v),m=parseFloat(g),S=g.substr((m+"").length),l=ks.lastIndex-S.length,S||(S=S||ei.units[t]||v,l===i.length&&(i+=S,a.e+=S)),v!==S&&(d=Er(e,t,_,S)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:d,c:m-d,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?jm:Jm;return gm.test(i)&&(a.e=0),this._pt=a,a},Xd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},_b=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Xd[n]||n,t[1]=Xd[i]||i,t.join(" ")},vb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],nr[a]&&(l=1,a=a==="transformOrigin"?Bn:It),br(n,a);l&&(br(n,It),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",ma(n,1),o.uncache=1,Qm(i)))}},Bl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new kn(e._pt,t,n,0,0,vb);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},pa=[1,0,0,1,0,0],rg={},sg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},qd=function(e){var t=Qn(e,It);return sg(t)?pa:t.substr(7).match(mm).map(Bt)},tf=function(e,t){var n=e._gsap||Zr(e),i=e.style,s=qd(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?pa:s):(s===pa&&!e.offsetParent&&e!==Ys&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Ys.appendChild(e)),s=qd(e),l?i.display=l:br(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ys.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},oh=function(e,t,n,i,s,o){var a=e._gsap,l=s||tf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,d=l[0],p=l[1],_=l[2],g=l[3],m=l[4],M=l[5],S=t.split(" "),v=parseFloat(S[0])||0,w=parseFloat(S[1])||0,A,b,C,y;n?l!==pa&&(b=d*g-p*_)&&(C=v*(g/b)+w*(-_/b)+(_*M-g*m)/b,y=v*(-p/b)+w*(d/b)-(d*M-p*m)/b,v=C,w=y):(A=ng(e),v=A.x+(~S[0].indexOf("%")?v/100*A.width:v),w=A.y+(~(S[1]||S[0]).indexOf("%")?w/100*A.height:w)),i||i!==!1&&a.smooth?(m=v-c,M=w-u,a.xOffset=f+(m*d+M*_)-m,a.yOffset=h+(m*p+M*g)-M):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=w,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Bn]="0px 0px",o&&(pr(o,a,"xOrigin",c,v),pr(o,a,"yOrigin",u,w),pr(o,a,"xOffset",f,a.xOffset),pr(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",v+" "+w)},ma=function(e,t){var n=e._gsap||new Hm(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Qn(e,Bn)||"0",u,f,h,d,p,_,g,m,M,S,v,w,A,b,C,y,x,L,N,I,z,B,k,X,H,J,D,ie,he,ze,Y,se;return u=f=h=_=g=m=M=S=v=0,d=p=1,n.svg=!!(e.getCTM&&ig(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[It]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[It]!=="none"?l[It]:"")),i.scale=i.rotate=i.translate="none"),b=tf(e,n.svg),n.svg&&(n.uncache?(H=e.getBBox(),c=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",X=""):X=!t&&e.getAttribute("data-svg-origin"),oh(e,X||c,!!X||n.originIsAbsolute,n.smooth!==!1,b)),w=n.xOrigin||0,A=n.yOrigin||0,b!==pa&&(L=b[0],N=b[1],I=b[2],z=b[3],u=B=b[4],f=k=b[5],b.length===6?(d=Math.sqrt(L*L+N*N),p=Math.sqrt(z*z+I*I),_=L||N?As(N,L)*zr:0,M=I||z?As(I,z)*zr+_:0,M&&(p*=Math.abs(Math.cos(M*$s))),n.svg&&(u-=w-(w*L+A*I),f-=A-(w*N+A*z))):(se=b[6],ze=b[7],D=b[8],ie=b[9],he=b[10],Y=b[11],u=b[12],f=b[13],h=b[14],C=As(se,he),g=C*zr,C&&(y=Math.cos(-C),x=Math.sin(-C),X=B*y+D*x,H=k*y+ie*x,J=se*y+he*x,D=B*-x+D*y,ie=k*-x+ie*y,he=se*-x+he*y,Y=ze*-x+Y*y,B=X,k=H,se=J),C=As(-I,he),m=C*zr,C&&(y=Math.cos(-C),x=Math.sin(-C),X=L*y-D*x,H=N*y-ie*x,J=I*y-he*x,Y=z*x+Y*y,L=X,N=H,I=J),C=As(N,L),_=C*zr,C&&(y=Math.cos(C),x=Math.sin(C),X=L*y+N*x,H=B*y+k*x,N=N*y-L*x,k=k*y-B*x,L=X,B=H),g&&Math.abs(g)+Math.abs(_)>359.9&&(g=_=0,m=180-m),d=Bt(Math.sqrt(L*L+N*N+I*I)),p=Bt(Math.sqrt(k*k+se*se)),C=As(B,k),M=Math.abs(C)>2e-4?C*zr:0,v=Y?1/(Y<0?-Y:Y):0),n.svg&&(X=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!sg(Qn(e,It)),X&&e.setAttribute("transform",X))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(d*=-1,M+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Bt(d),n.scaleY=Bt(p),n.rotation=Bt(_)+a,n.rotationX=Bt(g)+a,n.rotationY=Bt(m)+a,n.skewX=M+a,n.skewY=S+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Bn]=zl(c)),n.xOffset=n.yOffset=0,n.force3D=ei.force3D,n.renderTransform=n.svg?Sb:tg?og:xb,n.uncache=0,n},zl=function(e){return(e=e.split(" "))[0]+" "+e[1]},Zc=function(e,t,n){var i=pn(t);return Bt(parseFloat(t)+parseFloat(Er(e,"x",n+"px",i)))+i},xb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,og(e,t)},Or="0deg",yo="0px",Fr=") ",og=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,d=n.skewY,p=n.scaleX,_=n.scaleY,g=n.transformPerspective,m=n.force3D,M=n.target,S=n.zOrigin,v="",w=m==="auto"&&e&&e!==1||m===!0;if(S&&(f!==Or||u!==Or)){var A=parseFloat(u)*$s,b=Math.sin(A),C=Math.cos(A),y;A=parseFloat(f)*$s,y=Math.cos(A),o=Zc(M,o,b*y*-S),a=Zc(M,a,-Math.sin(A)*-S),l=Zc(M,l,C*y*-S+S)}g!==yo&&(v+="perspective("+g+Fr),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(w||o!==yo||a!==yo||l!==yo)&&(v+=l!==yo||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Fr),c!==Or&&(v+="rotate("+c+Fr),u!==Or&&(v+="rotateY("+u+Fr),f!==Or&&(v+="rotateX("+f+Fr),(h!==Or||d!==Or)&&(v+="skew("+h+", "+d+Fr),(p!==1||_!==1)&&(v+="scale("+p+", "+_+Fr),M.style[It]=v||"translate(0, 0)"},Sb=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,d=n.target,p=n.xOrigin,_=n.yOrigin,g=n.xOffset,m=n.yOffset,M=n.forceCSS,S=parseFloat(o),v=parseFloat(a),w,A,b,C,y;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=$s,c*=$s,w=Math.cos(l)*f,A=Math.sin(l)*f,b=Math.sin(l-c)*-h,C=Math.cos(l-c)*h,c&&(u*=$s,y=Math.tan(c-u),y=Math.sqrt(1+y*y),b*=y,C*=y,u&&(y=Math.tan(u),y=Math.sqrt(1+y*y),w*=y,A*=y)),w=Bt(w),A=Bt(A),b=Bt(b),C=Bt(C)):(w=f,C=h,A=b=0),(S&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(S=Er(d,"x",o,"px"),v=Er(d,"y",a,"px")),(p||_||g||m)&&(S=Bt(S+p-(p*w+_*b)+g),v=Bt(v+_-(p*A+_*C)+m)),(i||s)&&(y=d.getBBox(),S=Bt(S+i/100*y.width),v=Bt(v+s/100*y.height)),y="matrix("+w+","+A+","+b+","+C+","+S+","+v+")",d.setAttribute("transform",y),M&&(d.style[It]=y)},yb=function(e,t,n,i,s){var o=360,a=rn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?zr:1),c=l-i,u=i+c+"deg",f,h;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*zd)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*zd)%o-~~(c/o)*o)),e._pt=h=new kn(e._pt,t,n,i,c,ib),h.e=u,h.u="deg",e._props.push(n),h},Yd=function(e,t){for(var n in t)e[n]=t[n];return e},Mb=function(e,t,n){var i=Yd({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,h,d,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[It]=t,a=ma(n,1),br(n,It),n.setAttribute("transform",c)):(c=getComputedStyle(n)[It],o[It]=t,a=ma(n,1),o[It]=c);for(l in nr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=pn(c),p=pn(u),f=d!==p?Er(n,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new kn(e._pt,a,l,f,h-f,ih),e._pt.u=p||0,e._props.push(l));Yd(a,i)};Fn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});Bl[e>1?"border"+r:r]=function(a,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(p){return Gi(a,p,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(p,_){return d[p]=h[_]=h[_]||h[(_-1)/2|0]}),a.init(l,d,f)}});var ag={name:"css",register:sh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,h,d,p,_,g,m,M,S,v,w,A,b,C,y;jh||sh(),this.styles=this.styles||eg(e),C=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!($n[_]&&Gm(_,t,n,i,e,s)))){if(d=typeof u,p=Bl[_],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=ha(u)),p)p(this,e,_,u,n)&&(b=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Sr.lastIndex=0,Sr.test(c)||(g=pn(c),m=pn(u),m?g!==m&&(c=Er(e,_,c,m)+m):g&&(u+=g)),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),C.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],rn(c)&&~c.indexOf("random(")&&(c=ha(c)),pn(c+"")||c==="auto"||(c+=ei.units[_]||pn(Gi(e,_))||""),(c+"").charAt(1)==="="&&(c=Gi(e,_))):c=Gi(e,_),h=parseFloat(c),M=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),f=parseFloat(u),_ in Ri&&(_==="autoAlpha"&&(h===1&&Gi(e,"visibility")==="hidden"&&f&&(h=0),C.push("visibility",0,a.visibility),pr(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=Ri[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in nr,S){if(this.styles.save(_),y=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Qn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var x=e.style.perspective;e.style.perspective=u,u=Qn(e,"perspective"),x?e.style.perspective=x:br(e,"perspective")}f=parseFloat(u)}if(v||(w=e._gsap,w.renderTransform&&!t.parseTransform||ma(e,t.parseTransform),A=t.smoothOrigin!==!1&&w.smooth,v=this._pt=new kn(this._pt,a,It,0,1,w.renderTransform,w,0,-1),v.dep=1),_==="scale")this._pt=new kn(this._pt,w,"scaleY",w.scaleY,(M?qs(w.scaleY,M+f):f)-w.scaleY||0,ih),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(Bn,0,a[Bn]),u=_b(u),w.svg?oh(e,u,0,A,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==w.zOrigin&&pr(this,w,"zOrigin",w.zOrigin,m),pr(this,a,_,zl(c),zl(u)));continue}else if(_==="svgOrigin"){oh(e,u,1,A,0,this);continue}else if(_ in rg){yb(this,w,_,h,M?qs(h,M+u):u);continue}else if(_==="smoothOrigin"){pr(this,w,"smooth",w.smooth,u);continue}else if(_==="force3D"){w[_]=u;continue}else if(_==="transform"){Mb(this,u,e);continue}}else _ in a||(_=co(_)||_);if(S||(f||f===0)&&(h||h===0)&&!nb.test(u)&&_ in a)g=(c+"").substr((h+"").length),f||(f=0),m=pn(u)||(_ in ei.units?ei.units[_]:g),g!==m&&(h=Er(e,_,c,m)),this._pt=new kn(this._pt,S?w:a,_,h,(M?qs(h,M+f):f)-h,!S&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?ob:ih),this._pt.u=m||0,S&&y!==u?(this._pt.b=c,this._pt.e=y,this._pt.r=sb):g!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=rb);else if(_ in a)gb.call(this,e,_,c,M?M+u:u);else if(_ in e)this.add(e,_,c||e[_],M?M+u:u,i,s);else if(_!=="parseTransform"){Hh(_,u);continue}S||(_ in a?C.push(_,0,a[_]):typeof e[_]=="function"?C.push(_,2,e[_]()):C.push(_,1,c||e[_])),o.push(_)}}b&&Zm(this)},render:function(e,t){if(t.tween._time||!Qh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Gi,aliases:Ri,getSetter:function(e,t,n){var i=Ri[t];return i&&i.indexOf(",")<0&&(t=i),t in nr&&t!==Bn&&(e._gsap.x||Gi(e,"x"))?n&&Bd===n?t==="scale"?ub:cb:(Bd=n||{})&&(t==="scale"?hb:fb):e.style&&!Bh(e.style[t])?ab:~t.indexOf("-")?lb:Kh(e,t)},core:{_removeProperty:br,_getMatrix:tf}};zn.utils.checkPrefix=co;zn.core.getStyleSaver=eg;(function(r,e,t,n){var i=Fn(r+","+e+","+t,function(s){nr[s]=1});Fn(e,function(s){ei.units[s]="deg",rg[s]=1}),Ri[i[13]]=r+","+e,Fn(n,function(s){var o=s.split(":");Ri[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Fn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ei.units[r]="px"});zn.registerPlugin(ag);var an=zn.registerPlugin(ag)||zn;an.core.Tween;function Tb(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function bb(r,e,t){return e&&Tb(r.prototype,e),r}/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ln,Sl,Jn,mr,gr,Zs,lg,Vr,Ks,cg,$i,_i,ug,hg=function(){return ln||typeof window<"u"&&(ln=window.gsap)&&ln.registerPlugin&&ln},fg=1,zs=[],lt=[],Di=[],Go=Date.now,ah=function(e,t){return t},Eb=function(){var e=Ks.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,lt),i.push.apply(i,Di),lt=n,Di=i,ah=function(o,a){return t[o](a)}},yr=function(e,t){return~Di.indexOf(e)&&Di[Di.indexOf(e)+1][t]},Wo=function(e){return!!~cg.indexOf(e)},Mn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Sn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Qa="scrollLeft",el="scrollTop",lh=function(){return $i&&$i.isPressed||lt.cache++},Vl=function(e,t){var n=function i(s){if(s||s===0){fg&&(Jn.history.scrollRestoration="manual");var o=$i&&$i.isPressed;s=i.v=Math.round(s)||($i&&$i.iOS?1:0),e(s),i.cacheID=lt.cache,o&&ah("ss",s)}else(t||lt.cache!==i.cacheID||ah("ref"))&&(i.cacheID=lt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},An={s:Qa,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Vl(function(r){return arguments.length?Jn.scrollTo(r,Kt.sc()):Jn.pageXOffset||mr[Qa]||gr[Qa]||Zs[Qa]||0})},Kt={s:el,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:An,sc:Vl(function(r){return arguments.length?Jn.scrollTo(An.sc(),r):Jn.pageYOffset||mr[el]||gr[el]||Zs[el]||0})},Pn=function(e,t){return(t&&t._ctx&&t._ctx.selector||ln.utils.toArray)(e)[0]||(typeof e=="string"&&ln.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},wb=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},wr=function(e,t){var n=t.s,i=t.sc;Wo(e)&&(e=mr.scrollingElement||gr);var s=lt.indexOf(e),o=i===Kt.sc?1:2;!~s&&(s=lt.push(e)-1),lt[s+o]||Mn(e,"scroll",lh);var a=lt[s+o],l=a||(lt[s+o]=Vl(yr(e,n),!0)||(Wo(e)?i:Vl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=ln.getProperty(e,"scrollBehavior")==="smooth"),l},ch=function(e,t,n){var i=e,s=e,o=Go(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,_){var g=Go();_||g-o>l?(s=i,i=p,a=o,o=g):n?i+=p:i=s+(p-s)/(g-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},h=function(p){var _=a,g=s,m=Go();return(p||p===0)&&p!==i&&u(p),o===a||m-a>c?0:(i+(n?g:-g))/((n?m:o)-_)*1e3};return{update:u,reset:f,getVelocity:h}},Mo=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},$d=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},dg=function(){Ks=ln.core.globals().ScrollTrigger,Ks&&Ks.core&&Eb()},pg=function(e){return ln=e||hg(),!Sl&&ln&&typeof document<"u"&&document.body&&(Jn=window,mr=document,gr=mr.documentElement,Zs=mr.body,cg=[Jn,mr,gr,Zs],ln.utils.clamp,ug=ln.core.context||function(){},Vr="onpointerenter"in Zs?"pointer":"mouse",lg=Vt.isTouch=Jn.matchMedia&&Jn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Jn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,_i=Vt.eventTypes=("ontouchstart"in gr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in gr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return fg=0},500),Sl=1),Ks||dg(),Sl};An.op=Kt;lt.cache=0;var Vt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Sl||pg(ln)||console.warn("Please gsap.registerPlugin(Observer)"),Ks||dg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,h=n.onStopDelay,d=n.ignore,p=n.wheelSpeed,_=n.event,g=n.onDragStart,m=n.onDragEnd,M=n.onDrag,S=n.onPress,v=n.onRelease,w=n.onRight,A=n.onLeft,b=n.onUp,C=n.onDown,y=n.onChangeX,x=n.onChangeY,L=n.onChange,N=n.onToggleX,I=n.onToggleY,z=n.onHover,B=n.onHoverEnd,k=n.onMove,X=n.ignoreCheck,H=n.isNormalizer,J=n.onGestureStart,D=n.onGestureEnd,ie=n.onWheel,he=n.onEnable,ze=n.onDisable,Y=n.onClick,se=n.scrollSpeed,xe=n.capture,ce=n.allowClicks,Ae=n.lockAxis,Ve=n.onLockAxis;this.target=a=Pn(a)||gr,this.vars=n,d&&(d=ln.utils.toArray(d)),i=i||1e-9,s=s||0,p=p||1,se=se||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Jn.getComputedStyle(Zs).lineHeight)||22);var Oe,tt,Ke,Me,R,ue,te,O=this,j=0,Te=0,le=n.passive||!u&&n.passive!==!1,fe=wr(a,An),Xe=wr(a,Kt),P=fe(),T=Xe(),G=~o.indexOf("touch")&&!~o.indexOf("pointer")&&_i[0]==="pointerdown",Z=Wo(a),Q=a.ownerDocument||mr,K=[0,0,0],Ce=[0,0,0],de=0,Le=function(){return de=Go()},ge=function(Fe,nt){return(O.event=Fe)&&d&&wb(Fe.target,d)||nt&&G&&Fe.pointerType!=="touch"||X&&X(Fe,nt)},re=function(){O._vx.reset(),O._vy.reset(),tt.pause(),f&&f(O)},be=function(){var Fe=O.deltaX=$d(K),nt=O.deltaY=$d(Ce),Se=Math.abs(Fe)>=i,je=Math.abs(nt)>=i;L&&(Se||je)&&L(O,Fe,nt,K,Ce),Se&&(w&&O.deltaX>0&&w(O),A&&O.deltaX<0&&A(O),y&&y(O),N&&O.deltaX<0!=j<0&&N(O),j=O.deltaX,K[0]=K[1]=K[2]=0),je&&(C&&O.deltaY>0&&C(O),b&&O.deltaY<0&&b(O),x&&x(O),I&&O.deltaY<0!=Te<0&&I(O),Te=O.deltaY,Ce[0]=Ce[1]=Ce[2]=0),(Me||Ke)&&(k&&k(O),Ke&&(g&&Ke===1&&g(O),M&&M(O),Ke=0),Me=!1),ue&&!(ue=!1)&&Ve&&Ve(O),R&&(ie(O),R=!1),Oe=0},We=function(Fe,nt,Se){K[Se]+=Fe,Ce[Se]+=nt,O._vx.update(Fe),O._vy.update(nt),c?Oe||(Oe=requestAnimationFrame(be)):be()},Ge=function(Fe,nt){Ae&&!te&&(O.axis=te=Math.abs(Fe)>Math.abs(nt)?"x":"y",ue=!0),te!=="y"&&(K[2]+=Fe,O._vx.update(Fe,!0)),te!=="x"&&(Ce[2]+=nt,O._vy.update(nt,!0)),c?Oe||(Oe=requestAnimationFrame(be)):be()},pe=function(Fe){if(!ge(Fe,1)){Fe=Mo(Fe,u);var nt=Fe.clientX,Se=Fe.clientY,je=nt-O.x,ke=Se-O.y,Je=O.isDragging;O.x=nt,O.y=Se,(Je||(je||ke)&&(Math.abs(O.startX-nt)>=s||Math.abs(O.startY-Se)>=s))&&(Ke||(Ke=Je?2:1),Je||(O.isDragging=!0),Ge(je,ke))}},Ye=O.onPress=function(Re){ge(Re,1)||Re&&Re.button||(O.axis=te=null,tt.pause(),O.isPressed=!0,Re=Mo(Re),j=Te=0,O.startX=O.x=Re.clientX,O.startY=O.y=Re.clientY,O._vx.reset(),O._vy.reset(),Mn(H?a:Q,_i[1],pe,le,!0),O.deltaX=O.deltaY=0,S&&S(O))},U=O.onRelease=function(Re){if(!ge(Re,1)){Sn(H?a:Q,_i[1],pe,!0);var Fe=!isNaN(O.y-O.startY),nt=O.isDragging,Se=nt&&(Math.abs(O.x-O.startX)>3||Math.abs(O.y-O.startY)>3),je=Mo(Re);!Se&&Fe&&(O._vx.reset(),O._vy.reset(),u&&ce&&ln.delayedCall(.08,function(){if(Go()-de>300&&!Re.defaultPrevented){if(Re.target.click)Re.target.click();else if(Q.createEvent){var ke=Q.createEvent("MouseEvents");ke.initMouseEvent("click",!0,!0,Jn,1,je.screenX,je.screenY,je.clientX,je.clientY,!1,!1,!1,!1,0,null),Re.target.dispatchEvent(ke)}}})),O.isDragging=O.isGesturing=O.isPressed=!1,f&&nt&&!H&&tt.restart(!0),Ke&&be(),m&&nt&&m(O),v&&v(O,Se)}},_e=function(Fe){return Fe.touches&&Fe.touches.length>1&&(O.isGesturing=!0)&&J(Fe,O.isDragging)},ne=function(){return(O.isGesturing=!1)||D(O)},Ee=function(Fe){if(!ge(Fe)){var nt=fe(),Se=Xe();We((nt-P)*se,(Se-T)*se,1),P=nt,T=Se,f&&tt.restart(!0)}},oe=function(Fe){if(!ge(Fe)){Fe=Mo(Fe,u),ie&&(R=!0);var nt=(Fe.deltaMode===1?l:Fe.deltaMode===2?Jn.innerHeight:1)*p;We(Fe.deltaX*nt,Fe.deltaY*nt,0),f&&!H&&tt.restart(!0)}},ee=function(Fe){if(!ge(Fe)){var nt=Fe.clientX,Se=Fe.clientY,je=nt-O.x,ke=Se-O.y;O.x=nt,O.y=Se,Me=!0,f&&tt.restart(!0),(je||ke)&&Ge(je,ke)}},De=function(Fe){O.event=Fe,z(O)},qe=function(Fe){O.event=Fe,B(O)},pt=function(Fe){return ge(Fe)||Mo(Fe,u)&&Y(O)};tt=O._dc=ln.delayedCall(h||.25,re).pause(),O.deltaX=O.deltaY=0,O._vx=ch(0,50,!0),O._vy=ch(0,50,!0),O.scrollX=fe,O.scrollY=Xe,O.isDragging=O.isGesturing=O.isPressed=!1,ug(this),O.enable=function(Re){return O.isEnabled||(Mn(Z?Q:a,"scroll",lh),o.indexOf("scroll")>=0&&Mn(Z?Q:a,"scroll",Ee,le,xe),o.indexOf("wheel")>=0&&Mn(a,"wheel",oe,le,xe),(o.indexOf("touch")>=0&&lg||o.indexOf("pointer")>=0)&&(Mn(a,_i[0],Ye,le,xe),Mn(Q,_i[2],U),Mn(Q,_i[3],U),ce&&Mn(a,"click",Le,!0,!0),Y&&Mn(a,"click",pt),J&&Mn(Q,"gesturestart",_e),D&&Mn(Q,"gestureend",ne),z&&Mn(a,Vr+"enter",De),B&&Mn(a,Vr+"leave",qe),k&&Mn(a,Vr+"move",ee)),O.isEnabled=!0,O.isDragging=O.isGesturing=O.isPressed=Me=Ke=!1,O._vx.reset(),O._vy.reset(),P=fe(),T=Xe(),Re&&Re.type&&Ye(Re),he&&he(O)),O},O.disable=function(){O.isEnabled&&(zs.filter(function(Re){return Re!==O&&Wo(Re.target)}).length||Sn(Z?Q:a,"scroll",lh),O.isPressed&&(O._vx.reset(),O._vy.reset(),Sn(H?a:Q,_i[1],pe,!0)),Sn(Z?Q:a,"scroll",Ee,xe),Sn(a,"wheel",oe,xe),Sn(a,_i[0],Ye,xe),Sn(Q,_i[2],U),Sn(Q,_i[3],U),Sn(a,"click",Le,!0),Sn(a,"click",pt),Sn(Q,"gesturestart",_e),Sn(Q,"gestureend",ne),Sn(a,Vr+"enter",De),Sn(a,Vr+"leave",qe),Sn(a,Vr+"move",ee),O.isEnabled=O.isPressed=O.isDragging=!1,ze&&ze(O))},O.kill=O.revert=function(){O.disable();var Re=zs.indexOf(O);Re>=0&&zs.splice(Re,1),$i===O&&($i=0)},zs.push(O),H&&Wo(a)&&($i=O),O.enable(_)},bb(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Vt.version="3.15.0";Vt.create=function(r){return new Vt(r)};Vt.register=pg;Vt.getAll=function(){return zs.slice()};Vt.getById=function(r){return zs.filter(function(e){return e.vars.id===r})[0]};hg()&&ln.registerPlugin(Vt);/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ue,Us,at,xt,Zn,_t,nf,Hl,ga,Xo,Do,tl,fn,tc,uh,En,Zd,Kd,Is,mg,Kc,gg,bn,hh,_g,vg,ur,fh,rf,Js,sf,qo,dh,Jc,nl=1,dn=Date.now,jc=dn(),fi=0,Lo=0,Jd=function(e,t,n){var i=Yn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},jd=function(e,t){return t&&(!Yn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Ab=function r(){return Lo&&requestAnimationFrame(r)},Qd=function(){return tc=1},ep=function(){return tc=0},bi=function(e){return e},Uo=function(e){return Math.round(e*1e5)/1e5||0},xg=function(){return typeof window<"u"},Sg=function(){return Ue||xg()&&(Ue=window.gsap)&&Ue.registerPlugin&&Ue},rs=function(e){return!!~nf.indexOf(e)},yg=function(e){return(e==="Height"?sf:at["inner"+e])||Zn["client"+e]||_t["client"+e]},Mg=function(e){return yr(e,"getBoundingClientRect")||(rs(e)?function(){return El.width=at.innerWidth,El.height=sf,El}:function(){return Wi(e)})},Cb=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=yr(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?yg(s):e["client"+s])||0}},Rb=function(e,t){return!t||~Di.indexOf(e)?Mg(e):function(){return El}},Pi=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=yr(e,n))?o()-Mg(e)()[s]:rs(e)?(Zn[n]||_t[n])-yg(i):e[n]-e["offset"+i])},il=function(e,t){for(var n=0;n<Is.length;n+=3)(!t||~t.indexOf(Is[n+1]))&&e(Is[n],Is[n+1],Is[n+2])},Yn=function(e){return typeof e=="string"},mn=function(e){return typeof e=="function"},Io=function(e){return typeof e=="number"},Hr=function(e){return typeof e=="object"},To=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Cs=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Rs=Math.abs,Tg="left",bg="top",of="right",af="bottom",Qr="width",es="height",Yo="Right",$o="Left",Zo="Top",Ko="Bottom",Wt="padding",li="margin",uo="Width",lf="Height",Zt="px",ci=function(e){return at.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Pb=function(e){var t=ci(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},tp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Wi=function(e,t){var n=t&&ci(e)[uh]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ue.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Gl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Eg=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},Db=function(e){return function(t){return Ue.utils.snap(Eg(e),t)}},cf=function(e){var t=Ue.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},Lb=function(e){return function(t,n){return cf(Eg(e))(t,n.direction)}},rl=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},nn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},tn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},sl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},np={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ol={toggleActions:"play",anticipatePin:0},Wl={top:0,left:0,center:.5,bottom:1,right:1},yl=function(e,t){if(Yn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Wl?Wl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},al=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,h=s.indent,d=s.fontWeight,p=xt.createElement("div"),_=rs(n)||yr(n,"pinType")==="fixed",g=e.indexOf("scroller")!==-1,m=_?_t:n.tagName==="IFRAME"?n.contentDocument.body:n,M=e.indexOf("start")!==-1,S=M?c:u,v="border-color:"+S+";font-size:"+f+";color:"+S+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((g||l)&&_?"fixed;":"absolute;"),(g||l||!_)&&(v+=(i===Kt?of:af)+":"+(o+parseFloat(h))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=M,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=v,p.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(p,m.children[0]):m.appendChild(p),p._offset=p["offset"+i.op.d2],Ml(p,0,i,M),p},Ml=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+uo]=1,s["border"+a+uo]=0,s[n.p]=t+"px",Ue.set(e,s)},st=[],ph={},_a,ip=function(){return dn()-fi>34&&(_a||(_a=requestAnimationFrame(Ki)))},Ps=function(){(!bn||!bn.isPressed||bn.startX>_t.clientWidth)&&(lt.cache++,bn?_a||(_a=requestAnimationFrame(Ki)):Ki(),fi||os("scrollStart"),fi=dn())},Qc=function(){vg=at.innerWidth,_g=at.innerHeight},No=function(e){lt.cache++,(e===!0||!fn&&!gg&&!xt.fullscreenElement&&!xt.webkitFullscreenElement&&(!hh||vg!==at.innerWidth||Math.abs(at.innerHeight-_g)>at.innerHeight*.25))&&Hl.restart(!0)},ss={},Ub=[],wg=function r(){return tn(et,"scrollEnd",r)||Yr(!0)},os=function(e){return ss[e]&&ss[e].map(function(t){return t()})||Ub},qn=[],Ag=function(e){for(var t=0;t<qn.length;t+=5)(!e||qn[t+4]&&qn[t+4].query===e)&&(qn[t].style.cssText=qn[t+1],qn[t].getBBox&&qn[t].setAttribute("transform",qn[t+2]||""),qn[t+3].uncache=1)},Cg=function(){return lt.forEach(function(e){return mn(e)&&++e.cacheID&&(e.rec=e())})},uf=function(e,t){var n;for(En=0;En<st.length;En++)n=st[En],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));qo=!0,t&&Ag(t),t||os("revert")},Rg=function(e,t){lt.cache++,(t||!wn)&&lt.forEach(function(n){return mn(n)&&n.cacheID++&&(n.rec=0)}),Yn(e)&&(at.history.scrollRestoration=rf=e)},wn,ts=0,rp,Ib=function(){if(rp!==ts){var e=rp=ts;requestAnimationFrame(function(){return e===ts&&Yr(!0)})}},Pg=function(){_t.appendChild(Js),sf=!bn&&Js.offsetHeight||at.innerHeight,_t.removeChild(Js)},sp=function(e){return ga(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Yr=function(e,t){if(Zn=xt.documentElement,_t=xt.body,nf=[at,xt,Zn,_t],fi&&!e&&!qo){nn(et,"scrollEnd",wg);return}Pg(),wn=et.isRefreshing=!0,qo||Cg();var n=os("refreshInit");mg&&et.sort(),t||uf(),lt.forEach(function(i){mn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),st.slice(0).forEach(function(i){return i.refresh()}),qo=!1,st.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),dh=1,sp(!0),st.forEach(function(i){var s=Pi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),sp(!1),dh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),lt.forEach(function(i){mn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Rg(rf,1),Hl.pause(),ts++,wn=2,Ki(2),st.forEach(function(i){return mn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),wn=et.isRefreshing=!1,os("refresh")},mh=0,Tl=1,Jo,Ki=function(e){if(e===2||!wn&&!qo){et.isUpdating=!0,Jo&&Jo.update(0);var t=st.length,n=dn(),i=n-jc>=50,s=t&&st[0].scroll();if(Tl=mh>s?-1:1,wn||(mh=s),i&&(fi&&!tc&&n-fi>200&&(fi=0,os("scrollEnd")),Do=jc,jc=n),Tl<0){for(En=t;En-- >0;)st[En]&&st[En].update(0,i);Tl=1}else for(En=0;En<t;En++)st[En]&&st[En].update(0,i);et.isUpdating=!1}_a=0},gh=[Tg,bg,af,of,li+Ko,li+Yo,li+Zo,li+$o,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],bl=gh.concat([Qr,es,"boxSizing","max"+uo,"max"+lf,"position",li,Wt,Wt+Zo,Wt+Yo,Wt+Ko,Wt+$o]),Nb=function(e,t,n){js(n);var i=e._gsap;if(i.spacerIsNative)js(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},eu=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=gh.length,o=t.style,a=e.style,l;s--;)l=gh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[af]=a[of]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Qr]=Gl(e,An)+Zt,o[es]=Gl(e,Kt)+Zt,o[Wt]=a[li]=a[bg]=a[Tg]="0",js(i),a[Qr]=a["max"+uo]=n[Qr],a[es]=a["max"+lf]=n[es],a[Wt]=n[Wt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Ob=/([A-Z])/g,js=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Ue.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Ob,"-$1").toLowerCase())}},ll=function(e){for(var t=bl.length,n=e.style,i=[],s=0;s<t;s++)i.push(bl[s],n[bl[s]]);return i.t=e,i},Fb=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},El={left:0,top:0},op=function(e,t,n,i,s,o,a,l,c,u,f,h,d,p){mn(e)&&(e=e(l)),Yn(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?yl("0"+e.substr(3),n):0));var _=d?d.time():0,g,m,M;if(d&&d.seek(0),isNaN(e)||(e=+e),Io(e))d&&(e=Ue.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,e)),a&&Ml(a,n,i,!0);else{mn(t)&&(t=t(l));var S=(e||"0").split(" "),v,w,A,b;M=Pn(t,l)||_t,v=Wi(M)||{},(!v||!v.left&&!v.top)&&ci(M).display==="none"&&(b=M.style.display,M.style.display="block",v=Wi(M),b?M.style.display=b:M.style.removeProperty("display")),w=yl(S[0],v[i.d]),A=yl(S[1]||"0",n),e=v[i.p]-c[i.p]-u+w+s-A,a&&Ml(a,A,i,n-A<20||a._isStart&&A>20),n-=n-A}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var C=e+n,y=o._isStart;g="scroll"+i.d2,Ml(o,C,i,y&&C>20||!y&&(f?Math.max(_t[g],Zn[g]):o.parentNode[g])<=C+1),f&&(c=Wi(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Zt))}return d&&M&&(g=Wi(M),d.seek(h),m=Wi(M),d._caScrollDist=g[i.p]-m[i.p],e=e/d._caScrollDist*h),d&&d.seek(_),d?e:Math.round(e)},kb=/(webkit|moz|length|cssText|inset)/i,ap=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===_t){e._stOrig=s.cssText,a=ci(e);for(o in a)!+o&&!kb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Ue.core.getCache(e).uncache=1,t.appendChild(e)}},Dg=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},cl=function(e,t,n){var i={};i[t.p]="+="+n,Ue.set(e,i)},lp=function(e,t){var n=wr(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,f){var h=o.tween,d=l.onComplete,p={};c=c||n();var _=Dg(n,c,function(){h.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){lt.cache++,o.tween&&Ki()},l.onComplete=function(){o.tween=0,d&&d.call(h)},h=o.tween=Ue.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},nn(e,"wheel",n.wheelHandler),et.isTouch&&nn(e,"touchmove",n.wheelHandler),s},et=(function(){function r(t,n){Us||r.register(Ue)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),fh(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Lo){this.update=this.refresh=this.kill=bi;return}n=tp(Yn(n)||Io(n)||n.nodeType?{trigger:n}:n,ol);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,h=s.trigger,d=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,g=s.anticipatePin,m=s.onScrubComplete,M=s.onSnapComplete,S=s.once,v=s.snap,w=s.pinReparent,A=s.pinSpacer,b=s.containerAnimation,C=s.fastScrollEnd,y=s.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?An:Kt,L=!f&&f!==0,N=Pn(n.scroller||at),I=Ue.core.getCache(N),z=rs(N),B=("pinType"in n?n.pinType:yr(N,"pinType")||z&&"fixed")==="fixed",k=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],X=L&&n.toggleActions.split(" "),H="markers"in n?n.markers:ol.markers,J=z?0:parseFloat(ci(N)["border"+x.p2+uo])||0,D=this,ie=n.onRefreshInit&&function(){return n.onRefreshInit(D)},he=Cb(N,z,x),ze=Rb(N,z),Y=0,se=0,xe=0,ce=wr(N,x),Ae,Ve,Oe,tt,Ke,Me,R,ue,te,O,j,Te,le,fe,Xe,P,T,G,Z,Q,K,Ce,de,Le,ge,re,be,We,Ge,pe,Ye,U,_e,ne,Ee,oe,ee,De,qe;if(D._startClamp=D._endClamp=!1,D._dir=x,g*=45,D.scroller=N,D.scroll=b?b.time.bind(b):ce,tt=ce(),D.vars=n,i=i||n.animation,"refreshPriority"in n&&(mg=1,n.refreshPriority===-9999&&(Jo=D)),I.tweenScroll=I.tweenScroll||{top:lp(N,Kt),left:lp(N,An)},D.tweenTo=Ae=I.tweenScroll[x.p],D.scrubDuration=function(Se){_e=Io(Se)&&Se,_e?U?U.duration(Se):U=Ue.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:_e,paused:!0,onComplete:function(){return m&&m(D)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(f),pe=0,l||(l=i.vars.id)),v&&((!Hr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in _t.style&&Ue.set(z?[_t,Zn]:N,{scrollBehavior:"auto"}),lt.forEach(function(Se){return mn(Se)&&Se.target===(z?xt.scrollingElement||Zn:N)&&(Se.smooth=!1)}),Oe=mn(v.snapTo)?v.snapTo:v.snapTo==="labels"?Db(i):v.snapTo==="labelsDirectional"?Lb(i):v.directional!==!1?function(Se,je){return cf(v.snapTo)(Se,dn()-se<500?0:je.direction)}:Ue.utils.snap(v.snapTo),ne=v.duration||{min:.1,max:2},ne=Hr(ne)?Xo(ne.min,ne.max):Xo(ne,ne),Ee=Ue.delayedCall(v.delay||_e/2||.1,function(){var Se=ce(),je=dn()-se<500,ke=Ae.tween;if((je||Math.abs(D.getVelocity())<10)&&!ke&&!tc&&Y!==Se){var Je=(Se-Me)/fe,kt=i&&!L?i.totalProgress():Je,ot=je?0:(kt-Ye)/(dn()-Do)*1e3||0,Et=Ue.utils.clamp(-Je,1-Je,Rs(ot/2)*ot/.185),qt=Je+(v.inertia===!1?0:Et),yt,Mt,mt=v,Hn=mt.onStart,wt=mt.onInterrupt,vn=mt.onComplete;if(yt=Oe(qt,D),Io(yt)||(yt=qt),Mt=Math.max(0,Math.round(Me+yt*fe)),Se<=R&&Se>=Me&&Mt!==Se){if(ke&&!ke._initted&&ke.data<=Rs(Mt-Se))return;v.inertia===!1&&(Et=yt-Je),Ae(Mt,{duration:ne(Rs(Math.max(Rs(qt-kt),Rs(yt-kt))*.185/ot/.05||0)),ease:v.ease||"power3",data:Rs(Mt-Se),onInterrupt:function(){return Ee.restart(!0)&&wt&&Cs(D,wt)},onComplete:function(){D.update(),Y=ce(),i&&!L&&(U?U.resetTo("totalProgress",yt,i._tTime/i._tDur):i.progress(yt)),pe=Ye=i&&!L?i.totalProgress():D.progress,M&&M(D),vn&&Cs(D,vn)}},Se,Et*fe,Mt-Se-Et*fe),Hn&&Cs(D,Hn,Ae.tween)}}else D.isActive&&Y!==Se&&Ee.restart(!0)}).pause()),l&&(ph[l]=D),h=D.trigger=Pn(h||d!==!0&&d),qe=h&&h._gsap&&h._gsap.stRevert,qe&&(qe=qe(D)),d=d===!0?h:Pn(d),Yn(a)&&(a={targets:h,className:a}),d&&(p===!1||p===li||(p=!p&&d.parentNode&&d.parentNode.style&&ci(d.parentNode).display==="flex"?!1:Wt),D.pin=d,Ve=Ue.core.getCache(d),Ve.spacer?Xe=Ve.pinState:(A&&(A=Pn(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),Ve.spacerIsNative=!!A,A&&(Ve.spacerState=ll(A))),Ve.spacer=G=A||xt.createElement("div"),G.classList.add("pin-spacer"),l&&G.classList.add("pin-spacer-"+l),Ve.pinState=Xe=ll(d)),n.force3D!==!1&&Ue.set(d,{force3D:!0}),D.spacer=G=Ve.spacer,Ge=ci(d),Le=Ge[p+x.os2],Q=Ue.getProperty(d),K=Ue.quickSetter(d,x.a,Zt),eu(d,G,Ge),T=ll(d)),H){Te=Hr(H)?tp(H,np):np,O=al("scroller-start",l,N,x,Te,0),j=al("scroller-end",l,N,x,Te,0,O),Z=O["offset"+x.op.d2];var pt=Pn(yr(N,"content")||N);ue=this.markerStart=al("start",l,pt,x,Te,Z,0,b),te=this.markerEnd=al("end",l,pt,x,Te,Z,0,b),b&&(De=Ue.quickSetter([ue,te],x.a,Zt)),!B&&!(Di.length&&yr(N,"fixedMarkers")===!0)&&(Pb(z?_t:N),Ue.set([O,j],{force3D:!0}),re=Ue.quickSetter(O,x.a,Zt),We=Ue.quickSetter(j,x.a,Zt))}if(b){var Re=b.vars.onUpdate,Fe=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){D.update(0,0,1),Re&&Re.apply(b,Fe||[])})}if(D.previous=function(){return st[st.indexOf(D)-1]},D.next=function(){return st[st.indexOf(D)+1]},D.revert=function(Se,je){if(!je)return D.kill(!0);var ke=Se!==!1||!D.enabled,Je=fn;ke!==D.isReverted&&(ke&&(oe=Math.max(ce(),D.scroll.rec||0),xe=D.progress,ee=i&&i.progress()),ue&&[ue,te,O,j].forEach(function(kt){return kt.style.display=ke?"none":"block"}),ke&&(fn=D,D.update(ke)),d&&(!w||!D.isActive)&&(ke?Nb(d,G,Xe):eu(d,G,ci(d),ge)),ke||D.update(ke),fn=Je,D.isReverted=ke)},D.refresh=function(Se,je,ke,Je){if(!((fn||!D.enabled)&&!je)){if(d&&Se&&fi){nn(r,"scrollEnd",wg);return}!wn&&ie&&ie(D),fn=D,Ae.tween&&!ke&&(Ae.tween.kill(),Ae.tween=0),U&&U.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(Qe){return Qe.vars.immediateRender&&Qe.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var kt=he(),ot=ze(),Et=b?b.duration():Pi(N,x),qt=fe<=.01||!fe,yt=0,Mt=Je||0,mt=Hr(ke)?ke.end:n.end,Hn=n.endTrigger||h,wt=Hr(ke)?ke.start:n.start||(n.start===0||!h?0:d?"0 0":"0 100%"),vn=D.pinnedContainer=n.pinnedContainer&&Pn(n.pinnedContainer,D),ii=h&&Math.max(0,st.indexOf(D))||0,Yt=ii,$t,E,V,$,q,F,ae,ye,Ie,Pe,He,$e,Be;for(H&&Hr(ke)&&($e=Ue.getProperty(O,x.p),Be=Ue.getProperty(j,x.p));Yt-- >0;)F=st[Yt],F.end||F.refresh(0,1)||(fn=D),ae=F.pin,ae&&(ae===h||ae===d||ae===vn)&&!F.isReverted&&(Pe||(Pe=[]),Pe.unshift(F),F.revert(!0,!0)),F!==st[Yt]&&(ii--,Yt--);for(mn(wt)&&(wt=wt(D)),wt=Jd(wt,"start",D),Me=op(wt,h,kt,x,ce(),ue,O,D,ot,J,B,Et,b,D._startClamp&&"_startClamp")||(d?-.001:0),mn(mt)&&(mt=mt(D)),Yn(mt)&&!mt.indexOf("+=")&&(~mt.indexOf(" ")?mt=(Yn(wt)?wt.split(" ")[0]:"")+mt:(yt=yl(mt.substr(2),kt),mt=Yn(wt)?wt:(b?Ue.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,Me):Me)+yt,Hn=h)),mt=Jd(mt,"end",D),R=Math.max(Me,op(mt||(Hn?"100% 0":Et),Hn,kt,x,ce()+yt,te,j,D,ot,J,B,Et,b,D._endClamp&&"_endClamp"))||-.001,yt=0,Yt=ii;Yt--;)F=st[Yt]||{},ae=F.pin,ae&&F.start-F._pinPush<=Me&&!b&&F.end>0&&($t=F.end-(D._startClamp?Math.max(0,F.start):F.start),(ae===h&&F.start-F._pinPush<Me||ae===vn)&&isNaN(wt)&&(yt+=$t*(1-F.progress)),ae===d&&(Mt+=$t));if(Me+=yt,R+=yt,D._startClamp&&(D._startClamp+=yt),D._endClamp&&!wn&&(D._endClamp=R||-.001,R=Math.min(R,Pi(N,x))),fe=R-Me||(Me-=.01)&&.001,qt&&(xe=Ue.utils.clamp(0,1,Ue.utils.normalize(Me,R,oe))),D._pinPush=Mt,ue&&yt&&($t={},$t[x.a]="+="+yt,vn&&($t[x.p]="-="+ce()),Ue.set([ue,te],$t)),d&&!(dh&&D.end>=Pi(N,x)))$t=ci(d),$=x===Kt,V=ce(),Ce=parseFloat(Q(x.a))+Mt,!Et&&R>1&&(He=(z?xt.scrollingElement||Zn:N).style,He={style:He,value:He["overflow"+x.a.toUpperCase()]},z&&ci(_t)["overflow"+x.a.toUpperCase()]!=="scroll"&&(He.style["overflow"+x.a.toUpperCase()]="scroll")),eu(d,G,$t),T=ll(d),E=Wi(d,!0),ye=B&&wr(N,$?An:Kt)(),p?(ge=[p+x.os2,fe+Mt+Zt],ge.t=G,Yt=p===Wt?Gl(d,x)+fe+Mt:0,Yt&&(ge.push(x.d,Yt+Zt),G.style.flexBasis!=="auto"&&(G.style.flexBasis=Yt+Zt)),js(ge),vn&&st.forEach(function(Qe){Qe.pin===vn&&Qe.vars.pinSpacing!==!1&&(Qe._subPinOffset=!0)}),B&&ce(oe)):(Yt=Gl(d,x),Yt&&G.style.flexBasis!=="auto"&&(G.style.flexBasis=Yt+Zt)),B&&(q={top:E.top+($?V-Me:ye)+Zt,left:E.left+($?ye:V-Me)+Zt,boxSizing:"border-box",position:"fixed"},q[Qr]=q["max"+uo]=Math.ceil(E.width)+Zt,q[es]=q["max"+lf]=Math.ceil(E.height)+Zt,q[li]=q[li+Zo]=q[li+Yo]=q[li+Ko]=q[li+$o]="0",q[Wt]=$t[Wt],q[Wt+Zo]=$t[Wt+Zo],q[Wt+Yo]=$t[Wt+Yo],q[Wt+Ko]=$t[Wt+Ko],q[Wt+$o]=$t[Wt+$o],P=Fb(Xe,q,w),wn&&ce(0)),i?(Ie=i._initted,Kc(1),i.render(i.duration(),!0,!0),de=Q(x.a)-Ce+fe+Mt,be=Math.abs(fe-de)>1,B&&be&&P.splice(P.length-2,2),i.render(0,!0,!0),Ie||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Kc(0)):de=fe,He&&(He.value?He.style["overflow"+x.a.toUpperCase()]=He.value:He.style.removeProperty("overflow-"+x.a));else if(h&&ce()&&!b)for(E=h.parentNode;E&&E!==_t;)E._pinOffset&&(Me-=E._pinOffset,R-=E._pinOffset),E=E.parentNode;Pe&&Pe.forEach(function(Qe){return Qe.revert(!1,!0)}),D.start=Me,D.end=R,tt=Ke=wn?oe:ce(),!b&&!wn&&(tt<oe&&ce(oe),D.scroll.rec=0),D.revert(!1,!0),se=dn(),Ee&&(Y=-1,Ee.restart(!0)),fn=0,i&&L&&(i._initted||ee)&&i.progress()!==ee&&i.progress(ee||0,!0).render(i.time(),!0,!0),(qt||xe!==D.progress||b||_||i&&!i._initted)&&(i&&!L&&(i._initted||xe||i.vars.immediateRender!==!1)&&i.totalProgress(b&&Me<-.001&&!xe?Ue.utils.normalize(Me,R,0):xe,!0),D.progress=qt||(tt-Me)/fe===xe?0:xe),d&&p&&(G._pinOffset=Math.round(D.progress*de)),U&&U.invalidate(),isNaN($e)||($e-=Ue.getProperty(O,x.p),Be-=Ue.getProperty(j,x.p),cl(O,x,$e),cl(ue,x,$e-(Je||0)),cl(j,x,Be),cl(te,x,Be-(Je||0))),qt&&!wn&&D.update(),u&&!wn&&!le&&(le=!0,u(D),le=!1)}},D.getVelocity=function(){return(ce()-Ke)/(dn()-Do)*1e3||0},D.endAnimation=function(){To(D.callbackAnimation),i&&(U?U.progress(1):i.paused()?L||To(i,D.direction<0,1):To(i,i.reversed()))},D.labelToScroll=function(Se){return i&&i.labels&&(Me||D.refresh()||Me)+i.labels[Se]/i.duration()*fe||0},D.getTrailing=function(Se){var je=st.indexOf(D),ke=D.direction>0?st.slice(0,je).reverse():st.slice(je+1);return(Yn(Se)?ke.filter(function(Je){return Je.vars.preventOverlaps===Se}):ke).filter(function(Je){return D.direction>0?Je.end<=Me:Je.start>=R})},D.update=function(Se,je,ke){if(!(b&&!ke&&!Se)){var Je=wn===!0?oe:D.scroll(),kt=Se?0:(Je-Me)/fe,ot=kt<0?0:kt>1?1:kt||0,Et=D.progress,qt,yt,Mt,mt,Hn,wt,vn,ii;if(je&&(Ke=tt,tt=b?ce():Je,v&&(Ye=pe,pe=i&&!L?i.totalProgress():ot)),g&&d&&!fn&&!nl&&fi&&(!ot&&Me<Je+(Je-Ke)/(dn()-Do)*g?ot=1e-4:ot===1&&R>Je+(Je-Ke)/(dn()-Do)*g&&(ot=.9999)),ot!==Et&&D.enabled){if(qt=D.isActive=!!ot&&ot<1,yt=!!Et&&Et<1,wt=qt!==yt,Hn=wt||!!ot!=!!Et,D.direction=ot>Et?1:-1,D.progress=ot,Hn&&!fn&&(Mt=ot&&!Et?0:ot===1?1:Et===1?2:3,L&&(mt=!wt&&X[Mt+1]!=="none"&&X[Mt+1]||X[Mt],ii=i&&(mt==="complete"||mt==="reset"||mt in i))),y&&(wt||ii)&&(ii||f||!i)&&(mn(y)?y(D):D.getTrailing(y).forEach(function(V){return V.endAnimation()})),L||(U&&!fn&&!nl?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",ot,i._tTime/i._tDur):(U.vars.totalProgress=ot,U.invalidate().restart())):i&&i.totalProgress(ot,!!(fn&&(se||Se)))),d){if(Se&&p&&(G.style[p+x.os2]=Le),!B)K(Uo(Ce+de*ot));else if(Hn){if(vn=!Se&&ot>Et&&R+1>Je&&Je+1>=Pi(N,x),w)if(!Se&&(qt||vn)){var Yt=Wi(d,!0),$t=Je-Me;ap(d,_t,Yt.top+(x===Kt?$t:0)+Zt,Yt.left+(x===Kt?0:$t)+Zt)}else ap(d,G);js(qt||vn?P:T),be&&ot<1&&qt||K(Ce+(ot===1&&!vn?de:0))}}v&&!Ae.tween&&!fn&&!nl&&Ee.restart(!0),a&&(wt||S&&ot&&(ot<1||!Jc))&&ga(a.targets).forEach(function(V){return V.classList[qt||S?"add":"remove"](a.className)}),o&&!L&&!Se&&o(D),Hn&&!fn?(L&&(ii&&(mt==="complete"?i.pause().totalProgress(1):mt==="reset"?i.restart(!0).pause():mt==="restart"?i.restart(!0):i[mt]()),o&&o(D)),(wt||!Jc)&&(c&&wt&&Cs(D,c),k[Mt]&&Cs(D,k[Mt]),S&&(ot===1?D.kill(!1,1):k[Mt]=0),wt||(Mt=ot===1?1:3,k[Mt]&&Cs(D,k[Mt]))),C&&!qt&&Math.abs(D.getVelocity())>(Io(C)?C:2500)&&(To(D.callbackAnimation),U?U.progress(1):To(i,mt==="reverse"?1:!ot,1))):L&&o&&!fn&&o(D)}if(We){var E=b?Je/b.duration()*(b._caScrollDist||0):Je;re(E+(O._isFlipped?1:0)),We(E)}De&&De(-Je/b.duration()*(b._caScrollDist||0))}},D.enable=function(Se,je){D.enabled||(D.enabled=!0,nn(N,"resize",No),z||nn(N,"scroll",Ps),ie&&nn(r,"refreshInit",ie),Se!==!1&&(D.progress=xe=0,tt=Ke=Y=ce()),je!==!1&&D.refresh())},D.getTween=function(Se){return Se&&Ae?Ae.tween:U},D.setPositions=function(Se,je,ke,Je){if(b){var kt=b.scrollTrigger,ot=b.duration(),Et=kt.end-kt.start;Se=kt.start+Et*Se/ot,je=kt.start+Et*je/ot}D.refresh(!1,!1,{start:jd(Se,ke&&!!D._startClamp),end:jd(je,ke&&!!D._endClamp)},Je),D.update()},D.adjustPinSpacing=function(Se){if(ge&&Se){var je=ge.indexOf(x.d)+1;ge[je]=parseFloat(ge[je])+Se+Zt,ge[1]=parseFloat(ge[1])+Se+Zt,js(ge)}},D.disable=function(Se,je){if(Se!==!1&&D.revert(!0,!0),D.enabled&&(D.enabled=D.isActive=!1,je||U&&U.pause(),oe=0,Ve&&(Ve.uncache=1),ie&&tn(r,"refreshInit",ie),Ee&&(Ee.pause(),Ae.tween&&Ae.tween.kill()&&(Ae.tween=0)),!z)){for(var ke=st.length;ke--;)if(st[ke].scroller===N&&st[ke]!==D)return;tn(N,"resize",No),z||tn(N,"scroll",Ps)}},D.kill=function(Se,je){D.disable(Se,je),U&&!je&&U.kill(),l&&delete ph[l];var ke=st.indexOf(D);ke>=0&&st.splice(ke,1),ke===En&&Tl>0&&En--,ke=0,st.forEach(function(Je){return Je.scroller===D.scroller&&(ke=1)}),ke||wn||(D.scroll.rec=0),i&&(i.scrollTrigger=null,Se&&i.revert({kill:!1}),je||i.kill()),ue&&[ue,te,O,j].forEach(function(Je){return Je.parentNode&&Je.parentNode.removeChild(Je)}),Jo===D&&(Jo=0),d&&(Ve&&(Ve.uncache=1),ke=0,st.forEach(function(Je){return Je.pin===d&&ke++}),ke||(Ve.spacer=0)),n.onKill&&n.onKill(D)},st.push(D),D.enable(!1,!1),qe&&qe(D),i&&i.add&&!fe){var nt=D.update;D.update=function(){D.update=nt,lt.cache++,Me||R||D.refresh()},Ue.delayedCall(.01,D.update),fe=.01,Me=R=0}else D.refresh();d&&Ib()},r.register=function(n){return Us||(Ue=n||Sg(),xg()&&window.document&&r.enable(),Us=Lo),Us},r.defaults=function(n){if(n)for(var i in n)ol[i]=n[i];return ol},r.disable=function(n,i){Lo=0,st.forEach(function(o){return o[i?"kill":"disable"](n)}),tn(at,"wheel",Ps),tn(xt,"scroll",Ps),clearInterval(tl),tn(xt,"touchcancel",bi),tn(_t,"touchstart",bi),rl(tn,xt,"pointerdown,touchstart,mousedown",Qd),rl(tn,xt,"pointerup,touchend,mouseup",ep),Hl.kill(),il(tn);for(var s=0;s<lt.length;s+=3)sl(tn,lt[s],lt[s+1]),sl(tn,lt[s],lt[s+2])},r.enable=function(){if(at=window,xt=document,Zn=xt.documentElement,_t=xt.body,Ue){if(ga=Ue.utils.toArray,Xo=Ue.utils.clamp,fh=Ue.core.context||bi,Kc=Ue.core.suppressOverwrites||bi,rf=at.history.scrollRestoration||"auto",mh=at.pageYOffset||0,Ue.core.globals("ScrollTrigger",r),_t){Lo=1,Js=document.createElement("div"),Js.style.height="100vh",Js.style.position="absolute",Pg(),Ab(),Vt.register(Ue),r.isTouch=Vt.isTouch,ur=Vt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),hh=Vt.isTouch===1,nn(at,"wheel",Ps),nf=[at,xt,Zn,_t],Ue.matchMedia?(r.matchMedia=function(u){var f=Ue.matchMedia(),h;for(h in u)f.add(h,u[h]);return f},Ue.addEventListener("matchMediaInit",function(){Cg(),uf()}),Ue.addEventListener("matchMediaRevert",function(){return Ag()}),Ue.addEventListener("matchMedia",function(){Yr(0,1),os("matchMedia")}),Ue.matchMedia().add("(orientation: portrait)",function(){return Qc(),Qc})):console.warn("Requires GSAP 3.11.0 or later"),Qc(),nn(xt,"scroll",Ps);var n=_t.hasAttribute("style"),i=_t.style,s=i.borderTopStyle,o=Ue.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Wi(_t),Kt.m=Math.round(a.top+Kt.sc())||0,An.m=Math.round(a.left+An.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(_t.setAttribute("style",""),_t.removeAttribute("style")),tl=setInterval(ip,250),Ue.delayedCall(.5,function(){return nl=0}),nn(xt,"touchcancel",bi),nn(_t,"touchstart",bi),rl(nn,xt,"pointerdown,touchstart,mousedown",Qd),rl(nn,xt,"pointerup,touchend,mouseup",ep),uh=Ue.utils.checkPrefix("transform"),bl.push(uh),Us=dn(),Hl=Ue.delayedCall(.2,Yr).pause(),Is=[xt,"visibilitychange",function(){var u=at.innerWidth,f=at.innerHeight;xt.hidden?(Zd=u,Kd=f):(Zd!==u||Kd!==f)&&No()},xt,"DOMContentLoaded",Yr,at,"load",Yr,at,"resize",No],il(nn),st.forEach(function(u){return u.enable(0,1)}),l=0;l<lt.length;l+=3)sl(tn,lt[l],lt[l+1]),sl(tn,lt[l],lt[l+2])}else if(xt){var c=function u(){r.enable(),xt.removeEventListener("DOMContentLoaded",u)};xt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Jc=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(tl)||(tl=i)&&setInterval(ip,i),"ignoreMobileResize"in n&&(hh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(il(tn)||il(nn,n.autoRefreshEvents||"none"),gg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Pn(n),o=lt.indexOf(s),a=rs(s);~o&&lt.splice(o,a?6:2),i&&(a?Di.unshift(at,i,_t,i,Zn,i):Di.unshift(s,i))},r.clearMatchMedia=function(n){st.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Yn(n)?Pn(n):n).getBoundingClientRect(),a=o[s?Qr:es]*i||0;return s?o.right-a>0&&o.left+a<at.innerWidth:o.bottom-a>0&&o.top+a<at.innerHeight},r.positionInViewport=function(n,i,s){Yn(n)&&(n=Pn(n));var o=n.getBoundingClientRect(),a=o[s?Qr:es],l=i==null?a/2:i in Wl?Wl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/at.innerWidth:(o.top+l)/at.innerHeight},r.killAll=function(n){if(st.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ss.killAll||[];ss={},i.forEach(function(s){return s()})}},r})();et.version="3.15.0";et.saveStyles=function(r){return r?ga(r).forEach(function(e){if(e&&e.style){var t=qn.indexOf(e);t>=0&&qn.splice(t,5),qn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ue.core.getCache(e),fh())}}):qn};et.revert=function(r,e){return uf(!r,e)};et.create=function(r,e){return new et(r,e)};et.refresh=function(r){return r?No(!0):(Us||et.register())&&Yr(!0)};et.update=function(r){return++lt.cache&&Ki(r===!0?2:0)};et.clearScrollMemory=Rg;et.maxScroll=function(r,e){return Pi(r,e?An:Kt)};et.getScrollFunc=function(r,e){return wr(Pn(r),e?An:Kt)};et.getById=function(r){return ph[r]};et.getAll=function(){return st.filter(function(r){return r.vars.id!=="ScrollSmoother"})};et.isScrolling=function(){return!!fi};et.snapDirectional=cf;et.addEventListener=function(r,e){var t=ss[r]||(ss[r]=[]);~t.indexOf(e)||t.push(e)};et.removeEventListener=function(r,e){var t=ss[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};et.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],h=[],d=Ue.delayedCall(i,function(){u(f,h),f=[],h=[]}).pause();return function(p){f.length||d.restart(!0),f.push(p.trigger),h.push(p),s<=f.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&mn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return mn(s)&&(s=s(),nn(et,"refresh",function(){return s=e.batchMax()})),ga(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(et.create(c))}),t};var cp=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},tu=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Vt.isTouch?" pinch-zoom":""):"none",e===Zn&&r(_t,t)},ul={auto:1,scroll:1},Bb=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ue.core.getCache(s),a=dn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==_t&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(ul[(l=ci(s)).overflowY]||ul[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!rs(s)&&(ul[(l=ci(s)).overflowY]||ul[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Lg=function(e,t,n,i){return Vt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Bb,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&nn(xt,Vt.eventTypes[0],hp,!1,!0)},onDisable:function(){return tn(xt,Vt.eventTypes[0],hp,!0)}})},zb=/(input|label|select|textarea)/i,up,hp=function(e){var t=zb.test(e.target.tagName);(t||up)&&(e._gsapAllow=!0,up=t)},Vb=function(e){Hr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Pn(e.target)||Zn,u=Ue.core.globals().ScrollSmoother,f=u&&u.get(),h=ur&&(e.content&&Pn(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),d=wr(c,Kt),p=wr(c,An),_=1,g=(Vt.isTouch&&at.visualViewport?at.visualViewport.scale*at.visualViewport.width:at.outerWidth)/at.innerWidth,m=0,M=mn(i)?function(){return i(a)}:function(){return i||2.8},S,v,w=Lg(c,e.type,!0,s),A=function(){return v=!1},b=bi,C=bi,y=function(){l=Pi(c,Kt),C=Xo(ur?1:0,l),n&&(b=Xo(0,Pi(c,An))),S=ts},x=function(){h._gsap.y=Uo(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},L=function(){if(v){requestAnimationFrame(A);var H=Uo(a.deltaY/2),J=C(d.v-H);if(h&&J!==d.v+d.offset){d.offset=J-d.v;var D=Uo((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",h._gsap.y=D+"px",d.cacheID=lt.cache,Ki()}return!0}d.offset&&x(),v=!0},N,I,z,B,k=function(){y(),N.isActive()&&N.vars.scrollY>l&&(d()>l?N.progress(1)&&d(l):N.resetTo("scrollY",l))};return h&&Ue.set(h,{y:"+=0"}),e.ignoreCheck=function(X){return ur&&X.type==="touchmove"&&L()||_>1.05&&X.type!=="touchstart"||a.isGesturing||X.touches&&X.touches.length>1},e.onPress=function(){v=!1;var X=_;_=Uo((at.visualViewport&&at.visualViewport.scale||1)/g),N.pause(),X!==_&&tu(c,_>1.01?!0:n?!1:"x"),I=p(),z=d(),y(),S=ts},e.onRelease=e.onGestureStart=function(X,H){if(d.offset&&x(),!H)B.restart(!0);else{lt.cache++;var J=M(),D,ie;n&&(D=p(),ie=D+J*.05*-X.velocityX/.227,J*=cp(p,D,ie,Pi(c,An)),N.vars.scrollX=b(ie)),D=d(),ie=D+J*.05*-X.velocityY/.227,J*=cp(d,D,ie,Pi(c,Kt)),N.vars.scrollY=C(ie),N.invalidate().duration(J).play(.01),(ur&&N.vars.scrollY>=l||D>=l-1)&&Ue.to({},{onUpdate:k,duration:J})}o&&o(X)},e.onWheel=function(){N._ts&&N.pause(),dn()-m>1e3&&(S=0,m=dn())},e.onChange=function(X,H,J,D,ie){if(ts!==S&&y(),H&&n&&p(b(D[2]===H?I+(X.startX-X.x):p()+H-D[1])),J){d.offset&&x();var he=ie[2]===J,ze=he?z+X.startY-X.y:d()+J-ie[1],Y=C(ze);he&&ze!==Y&&(z+=Y-ze),d(Y)}(J||H)&&Ki()},e.onEnable=function(){tu(c,n?!1:"x"),et.addEventListener("refresh",k),nn(at,"resize",k),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),w.enable()},e.onDisable=function(){tu(c,!0),tn(at,"resize",k),et.removeEventListener("refresh",k),w.kill()},e.lockAxis=e.lockAxis!==!1,a=new Vt(e),a.iOS=ur,ur&&!d()&&d(1),ur&&Ue.ticker.add(bi),B=a._dc,N=Ue.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Dg(d,d(),function(){return N.pause()})},onUpdate:Ki,onComplete:B.vars.onComplete}),a};et.sort=function(r){if(mn(r))return st.sort(r);var e=at.pageYOffset||0;return et.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+at.innerHeight}),st.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};et.observe=function(r){return new Vt(r)};et.normalizeScroll=function(r){if(typeof r>"u")return bn;if(r===!0&&bn)return bn.enable();if(r===!1){bn&&bn.kill(),bn=r;return}var e=r instanceof Vt?r:Vb(r);return bn&&bn.target===e.target&&bn.kill(),rs(e.target)&&(bn=e),e};et.core={_getVelocityProp:ch,_inputObserver:Lg,_scrollers:lt,_proxies:Di,bridge:{ss:function(){fi||os("scrollStart"),fi=dn()},ref:function(){return fn}}};Sg()&&Ue.registerPlugin(et);const Hb=Object.freeze(Object.defineProperty({__proto__:null,ScrollTrigger:et,default:et},Symbol.toStringTag,{value:"Module"}));var fp="1.3.26";function Ug(r,e,t){return Math.max(r,Math.min(e,t))}function Gb(r,e,t){return(1-t)*r+t*e}function Wb(r,e,t,n){return Gb(r,e,1-Math.exp(-t*n))}function Xb(r,e){return(r%e+e)%e}var qb=class{constructor(){Ne(this,"isRunning",!1);Ne(this,"value",0);Ne(this,"from",0);Ne(this,"to",0);Ne(this,"currentTime",0);Ne(this,"lerp");Ne(this,"duration");Ne(this,"easing");Ne(this,"onUpdate")}advance(r){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=Ug(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Wb(this.value,this.to,this.lerp*60,r),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=o}};function Yb(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var $b=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){Ne(this,"width",0);Ne(this,"height",0);Ne(this,"scrollHeight",0);Ne(this,"scrollWidth",0);Ne(this,"debouncedResize");Ne(this,"wrapperResizeObserver");Ne(this,"contentResizeObserver");Ne(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ne(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ne(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=Yb(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ig=class{constructor(){Ne(this,"events",{})}emit(r,...e){var n;const t=this.events[r]||[];for(let i=0,s=t.length;i<s;i++)(n=t[i])==null||n.call(t,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}}off(r,e){var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const Zb=100/6,cr={passive:!1};function dp(r,e){return r===1?Zb:r===2?e:1}var Kb=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Ne(this,"touchStart",{x:0,y:0});Ne(this,"lastDelta",{x:0,y:0});Ne(this,"window",{width:0,height:0});Ne(this,"emitter",new Ig);Ne(this,"onTouchStart",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Ne(this,"onTouchMove",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Ne(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Ne(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r;const i=dp(n,this.window.width),s=dp(n,this.window.height);e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});Ne(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,cr),this.element.addEventListener("touchstart",this.onTouchStart,cr),this.element.addEventListener("touchmove",this.onTouchMove,cr),this.element.addEventListener("touchend",this.onTouchEnd,cr)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,cr),this.element.removeEventListener("touchstart",this.onTouchStart,cr),this.element.removeEventListener("touchmove",this.onTouchMove,cr),this.element.removeEventListener("touchend",this.onTouchEnd,cr)}};const pp=r=>Math.min(1,1.001-2**(-10*r));var Jb=class{constructor({wrapper:r=window,content:e=document.documentElement,eventsTarget:t=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaExponent:o=1.7,duration:a,easing:l,lerp:c=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:h=f==="horizontal"?"both":"vertical",touchMultiplier:d=1,wheelMultiplier:p=1,autoResize:_=!0,prevent:g,virtualScroll:m,overscroll:M=!0,autoRaf:S=!1,anchors:v=!1,autoToggle:w=!1,allowNestedScroll:A=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:C=b,stopInertiaOnNavigate:y=!1,respectReducedMotion:x=!0}={}){Ne(this,"_isScrolling",!1);Ne(this,"_isStopped",!1);Ne(this,"_isLocked",!1);Ne(this,"_preventNextNativeScrollEvent",!1);Ne(this,"_resetVelocityTimeout",null);Ne(this,"_rafId",null);Ne(this,"_isDraggingSelection",!1);Ne(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ne(this,"isTouching");Ne(this,"isIos");Ne(this,"time",0);Ne(this,"userData",{});Ne(this,"lastVelocity",0);Ne(this,"velocity",0);Ne(this,"direction",0);Ne(this,"options");Ne(this,"targetScroll");Ne(this,"animatedScroll");Ne(this,"animate",new qb);Ne(this,"emitter",new Ig);Ne(this,"dimensions");Ne(this,"virtualScroll");Ne(this,"onScrollEnd",r=>{r instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&r.stopPropagation()});Ne(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ne(this,"onTransitionEnd",r=>{var e;(e=r.propertyName)!=null&&e.includes("overflow")&&r.target===this.rootElement&&this.checkOverflow()});Ne(this,"onClick",r=>{const e=r.composedPath().filter(n=>n instanceof HTMLAnchorElement&&n.href).map(n=>new URL(n.href)),t=new URL(window.location.href);if(this.options.anchors){const n=e.find(i=>t.host===i.host&&t.pathname===i.pathname&&i.hash);if(n){const i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,s=decodeURIComponent(n.hash);this.scrollTo(s,i);return}}if(this.options.stopInertiaOnNavigate&&e.some(n=>t.host===n.host&&t.pathname!==n.pathname)){this.reset();return}});Ne(this,"onPointerDown",r=>{r.button===1&&this.reset()});Ne(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;const{deltaX:e,deltaY:t,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:t,event:n}),n.ctrlKey||n.lenisStopPropagation)return;const i=n.type.includes("touch"),s=n.type.includes("wheel");if(i&&this.isIos&&(n.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(n)),this._isDraggingSelection)){n.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=n.type==="touchstart"||n.type==="touchmove";const o=e===0&&t===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}const a=this.options.gestureOrientation==="vertical"&&t===0||this.options.gestureOrientation==="horizontal"&&e===0;if(o||a)return;let l=n.composedPath();l=l.slice(0,l.indexOf(this.rootElement));const c=this.options.prevent,u=Math.abs(e)>=Math.abs(t)?"horizontal":"vertical";if(l.find(p=>{var _,g,m,M,S;return p instanceof HTMLElement&&(typeof c=="function"&&(c==null?void 0:c(p))||((_=p.hasAttribute)==null?void 0:_.call(p,"data-lenis-prevent"))||u==="vertical"&&((g=p.hasAttribute)==null?void 0:g.call(p,"data-lenis-prevent-vertical"))||u==="horizontal"&&((m=p.hasAttribute)==null?void 0:m.call(p,"data-lenis-prevent-horizontal"))||i&&((M=p.hasAttribute)==null?void 0:M.call(p,"data-lenis-prevent-touch"))||s&&((S=p.hasAttribute)==null?void 0:S.call(p,"data-lenis-prevent-wheel"))||this.options.allowNestedScroll&&this.hasNestedScroll(p,{deltaX:e,deltaY:t}))}))return;if(this.isStopped||this.isLocked){n.cancelable&&n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let f=t;this.options.gestureOrientation==="both"?f=Math.abs(t)>Math.abs(e)?t:e:this.options.gestureOrientation==="horizontal"&&(f=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&t>0||this.animatedScroll===this.limit&&t<0))&&(n.lenisStopPropagation=!0),n.cancelable&&n.preventDefault();const h=i&&this.options.syncTouch,d=i&&n.type==="touchend";d&&(f=Math.sign(f)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+f,{programmatic:!1,...h?{lerp:d?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ne(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Ne(this,"raf",r=>{const e=r-(this.time||r);this.time=r,this.animate.advance(e*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))});window.lenisVersion=fp,window.lenis||(window.lenis={}),window.lenis.version=fp,f==="horizontal"&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!r||r===document.documentElement)&&(r=window),typeof a=="number"&&typeof l!="function"?l=pp:typeof l=="function"&&typeof a!="number"&&(a=1),this.options={wrapper:r,content:e,eventsTarget:t,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaExponent:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:h,orientation:f,touchMultiplier:d,wheelMultiplier:p,autoResize:_,prevent:g,virtualScroll:m,overscroll:M,autoRaf:S,anchors:v,autoToggle:w,allowNestedScroll:A,naiveDimensions:C,stopInertiaOnNavigate:y,respectReducedMotion:x},this.dimensions=new $b(r,e,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Kb(t,{touchMultiplier:d,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(r,e){return this.emitter.on(r,e)}off(r,e){return this.emitter.off(r,e)}get overflow(){const r=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[r]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(r){this.isHorizontal?this.options.wrapper.scrollTo({left:r,behavior:"instant"}):this.options.wrapper.scrollTo({top:r,behavior:"instant"})}isTouchOnSelectionHandle(r){const e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;const t=r.targetTouches[0]??r.changedTouches[0];if(!t)return!1;const n=e.getRangeAt(0).getClientRects();if(n.length===0)return!1;const i=n[0],s=n[n.length-1],o=40,a=Math.hypot(t.clientX-i.left,t.clientY-i.top)<=o,l=Math.hypot(t.clientX-s.right,t.clientY-s.bottom)<=o;return a||l}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}scrollTo(r,{offset:e=0,immediate:t=!1,lock:n=!1,programmatic:i=!0,lerp:s=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:a=i?this.options.easing:void 0,onStart:l,onComplete:c,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(i?t=!0:(s=1,o=void 0,a=void 0)),(this.isStopped||this.isLocked)&&!u)return;let h=r,d=e;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let p=null;if(typeof h=="string"?(p=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),p||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof HTMLElement&&(h!=null&&h.nodeType)&&(p=h),p){if(this.options.wrapper!==window){const v=this.rootElement.getBoundingClientRect();d-=this.isHorizontal?v.left:v.top}const _=p.getBoundingClientRect(),g=getComputedStyle(p),m=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),M=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);h=(this.isHorizontal?_.left:_.top)+this.animatedScroll-(Number.isNaN(m)?0:m)-(Number.isNaN(S)?0:S)}}if(typeof h=="number"){if(h+=d,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;const p=h-this.animatedScroll;p>this.limit/2?h-=this.limit:p<-this.limit/2&&(h+=this.limit)}}else h=Ug(0,h,this.limit);if(h===this.targetScroll){l==null||l(this),c==null||c(this);return}if(this.userData=f??{},t){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c==null||c(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=h),typeof o=="number"&&typeof a!="function"?a=pp:typeof a=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,h,{duration:o,easing:a,lerp:s,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",l==null||l(this)},onUpdate:(p,_)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=p-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=p,this.setScroll(this.scroll),i&&(this.targetScroll=p),_||this.emit(),_&&(this.reset(),this.emit(),c==null||c(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(r,{deltaX:e,deltaY:t}){const n=Date.now();r._lenis||(r._lenis={});const i=r._lenis;let s,o,a,l,c,u,f,h,d,p;if(n-(i.time??0)>2e3){i.time=Date.now();const A=window.getComputedStyle(r);if(i.computedStyle=A,s=["auto","overlay","scroll"].includes(A.overflowX),o=["auto","overlay","scroll"].includes(A.overflowY),c=["auto"].includes(A.overscrollBehaviorX),u=["auto"].includes(A.overscrollBehaviorY),i.hasOverflowX=s,i.hasOverflowY=o,!(s||o))return!1;f=r.scrollWidth,h=r.scrollHeight,d=r.clientWidth,p=r.clientHeight,a=f>d,l=h>p,i.isScrollableX=a,i.isScrollableY=l,i.scrollWidth=f,i.scrollHeight=h,i.clientWidth=d,i.clientHeight=p,i.hasOverscrollBehaviorX=c,i.hasOverscrollBehaviorY=u}else a=i.isScrollableX,l=i.isScrollableY,s=i.hasOverflowX,o=i.hasOverflowY,f=i.scrollWidth,h=i.scrollHeight,d=i.clientWidth,p=i.clientHeight,c=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(s&&a||o&&l))return!1;const _=Math.abs(e)>=Math.abs(t)?"horizontal":"vertical";let g,m,M,S,v,w;if(_==="horizontal")g=Math.round(r.scrollLeft),m=f-d,M=e,S=s,v=a,w=c;else if(_==="vertical")g=Math.round(r.scrollTop),m=h-p,M=t,S=o,v=l,w=u;else return!1;return!w&&(g>=m||g<=0)?!0:(M>0?g<m:g>0)&&S&&v}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const r=this.options.wrapper;return this.isHorizontal?r.scrollX??r.scrollLeft:r.scrollY??r.scrollTop}get scroll(){return this.options.infinite?Xb(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let r="lenis";return this.options.autoToggle&&(r+=" lenis-autoToggle"),this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(r=>{this.rootElement.classList.add(r)})}cleanUpClassName(){for(const r of Array.from(this.rootElement.classList))(r==="lenis"||r.startsWith("lenis-"))&&this.rootElement.classList.remove(r)}};an.registerPlugin(et);class jb{constructor({onSectionChange:e}={}){Ne(this,"_itemHandlers",{works:[],service:[]});this.lenis=new Jb({}),this.onSectionChange=e,this.section="kv",this.triggers=new Map,this.progress={worksTitle:0,worksProgress:0,worksOutro:0,missionIn:0,calcIn:0,vision:0,visionOut:0,serviceIn:0,serviceProgress:0,cognexaIn:0,cognexa:0,missionRaw:0},this.lenis.on("scroll",et.update)}update(e){this.lenis.raf(e)}get velocity(){return this.lenis.velocity}get scroll(){return this.lenis.scroll}_enterSection(e){var t;this.section!==e&&(this.section=e,document.body.setAttribute("data-section",e),(t=this.onSectionChange)==null||t.call(this,e))}init(){const e=h=>document.querySelector(h),t=h=>e(`[data-top-section="${h}"]`),n=(h,d)=>{const p=et.create(d);return this.triggers.set(h,p),p},i=h=>({onEnter:()=>this._enterSection(h),onEnterBack:()=>this._enterSection(h)});n("kv",{trigger:t("kv"),start:"top bottom",end:"bottom bottom-=100px",...i("kv")}),n("works_intro",{trigger:t("works_intro"),start:"top bottom",end:"bottom bottom",onUpdate:h=>{this.progress.worksTitle=h.progress},...i("works_intro")});const s=t("works"),o=an.utils.toArray(".works-scroll__item");n("works_snap",{trigger:s,start:"top top",end:"bottom bottom",snap:{snapTo:1/(o.length-1),duration:1,directional:!1}}),n("works_event",{trigger:s,start:"top bottom",end:"bottom bottom",...i("works")}),n("works_progress",{trigger:s,start:"top bottom",end:"bottom top",onUpdate:h=>{this.progress.worksProgress=h.progress}}),o.forEach((h,d)=>{n(`works_item_${d}`,{trigger:h,start:"top center",end:"bottom center",onEnter:()=>this._emitItem("works",d,!0),onEnterBack:()=>this._emitItem("works",d,!0),onLeave:()=>this._emitItem("works",d,!1),onLeaveBack:()=>this._emitItem("works",d,!1)})}),n("works_outro",{trigger:t("works_outro"),start:"top bottom",end:"bottom bottom",onUpdate:h=>{this.progress.worksOutro=h.progress},...i("works_outro")}),n("mission_in",{trigger:t("mission_in"),start:"top bottom",end:"top top",onUpdate:h=>{this.progress.missionIn=h.progress},...i("mission_in")}),n("mission",{trigger:t("mission"),start:"top bottom",end:"bottom bottom",onUpdate:h=>{this.progress.missionRaw=h.progress},...i("mission")}),n("calc",{trigger:t("calc"),start:"top bottom",end:"top top",onUpdate:h=>{this.progress.calcIn=h.progress},...i("calc")}),n("vision",{trigger:t("vision"),start:"top bottom",end:"top top",onUpdate:h=>{this.progress.vision=h.progress},...i("vision")}),n("vision_out",{trigger:t("vision_out"),start:"top bottom",end:"top top",onUpdate:h=>{this.progress.visionOut=h.progress},...i("vision_out")});const a=[t("works_outro"),t("mission_in"),t("mission"),t("calc"),t("vision")];if(a.every(Boolean)){const h=[1.4,1,2.1,2.6,1.8],d=h.reduce((m,M)=>m+M,0)-1,p=[.5/d];let _=0;for(const m of h)_+=m,p.push(_/d);const g=this._wrapRange(a[0],a[a.length-1]);n("mv_snapper",{trigger:g.first,endTrigger:g.last,start:"top top",end:"bottom bottom",snap:{snapTo:p.filter(m=>m<=1),duration:1,directional:!1}})}const l=t("vision_out"),c=t("service_in");n("vision_service_wrap",{trigger:l,endTrigger:c,start:"top bottom",end:"bottom top",snap:{snapTo:[0,1],duration:1,directional:!1}}),n("service_in",{trigger:t("service_in"),start:"top bottom+=150%",end:"top center",onUpdate:h=>{this.progress.serviceIn=h.progress},...i("service_in")});const u=t("service");n("service_snap",{trigger:u,start:"top top",end:"bottom bottom",snap:{snapTo:[0,.4],duration:1,directional:!1}}),n("service_progress",{trigger:u,start:"top bottom",end:"bottom top",onUpdate:h=>{this.progress.serviceProgress=h.progress}}),an.utils.toArray(".service-scroll__item").forEach((h,d)=>{n(`service_item_${d}`,{trigger:h,start:"top bottom",end:"bottom bottom",onEnter:()=>{this._emitItem("service",d,!0),this._enterSection(d===2?"cognexa":"service")},onEnterBack:()=>{this._emitItem("service",d,!0),this._enterSection(d===2?"cognexa":"service")},onLeave:()=>this._emitItem("service",d,!1),onLeaveBack:()=>this._emitItem("service",d,!1)}),d===2&&n("cognexa_in",{trigger:h,start:"top bottom",end:"bottom bottom",onUpdate:p=>{this.progress.cognexaIn=p.progress}})});const f=t("cognexa");n("cognexa",{trigger:f,start:"top bottom",end:"bottom bottom",snap:{snapTo:[.9],duration:1,directional:!1},onUpdate:h=>{this.progress.cognexa=h.progress},onEnterBack:()=>this._enterSection("cognexa"),onLeave:()=>this._enterSection("footer")}),et.refresh()}_wrapRange(e,t){return{first:e,last:t}}onItem(e,t){this._itemHandlers[e].push(t)}_emitItem(e,t,n){for(const i of this._itemHandlers[e])i(t,n)}scrollTo(e,t={}){this.lenis.scrollTo(e,{duration:1.2,easing:n=>Math.min(1,1.001-Math.pow(2,-10*n)),...t})}destroy(){for(const e of this.triggers.values())e.kill();this.lenis.destroy()}}/*!
 * SplitText 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2026, GreenSock. All rights reserved. Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle
 */let bo,Eo,mp=typeof Symbol=="function"?Symbol():"_split",_h,Qb=()=>_h||hf.register(window.gsap),gp=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,va=r=>r?typeof r=="string"?va(document.querySelectorAll(r)):"length"in r?Array.from(r).reduce((e,t)=>(typeof t=="string"?e.push(...va(t)):e.push(t),e),[]):[r]:[],_p=r=>va(r).filter(e=>e&&e.nodeType===1),vh=[],nu=function(){},eE={add:r=>r()},tE=/\s+/g,vp=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),Xl={left:0,top:0,width:0,height:0},nE=(r,e)=>{for(;++e<r.length&&r[e]===Xl;);return r[e]||Xl},xp=({element:r,html:e,ariaL:t,ariaH:n})=>{r.innerHTML=e,t?r.setAttribute("aria-label",t):r.removeAttribute("aria-label"),n?r.setAttribute("aria-hidden",n):r.removeAttribute("aria-hidden")},Sp=(r,e)=>{if(e){let t=new Set(r.join("").match(e)||vh),n=r.length,i,s,o,a;if(t.size)for(;--n>-1;){s=r[n];for(o of t)if(o.startsWith(s)&&o.length>s.length){for(i=0,a=s;o.startsWith(a+=r[n+ ++i])&&a.length<o.length;);if(i&&a.length===o.length){r[n]=o,r.splice(n+1,i);break}}}}return r},yp=r=>window.getComputedStyle(r).display==="inline"&&(r.style.display="inline-block"),Ds=(r,e,t)=>e.insertBefore(typeof r=="string"?document.createTextNode(r):r,t),xh=(r,e,t)=>{let n=e[r+"sClass"]||"",{tag:i="div",aria:s="auto",propIndex:o=!1}=e,a=r==="line"?"block":"inline-block",l=n.indexOf("++")>-1,c=u=>{let f=document.createElement(i),h=t.length+1;return n&&(f.className=n+(l?" "+n+h:"")),o&&f.style.setProperty("--"+r,h+""),s!=="none"&&f.setAttribute("aria-hidden","true"),i!=="span"&&(f.style.position="relative",f.style.display=a),f.textContent=u,t.push(f),f};return l&&(n=n.replace("++","")),c.collection=t,c},iE=(r,e,t,n)=>{let i=xh("line",t,n),s=window.getComputedStyle(r).textAlign||"left";return(o,a)=>{let l=i("");for(l.style.textAlign=s,r.insertBefore(l,e[o]);o<a;o++)l.appendChild(e[o]);l.normalize()}},Ng=(r,e,t,n,i,s,o,a,l,c)=>{var u;let f=Array.from(r.childNodes),h=0,{wordDelimiter:d,reduceWhiteSpace:p=!0,prepareText:_}=e,g=r.getBoundingClientRect(),m=g,M=!p&&window.getComputedStyle(r).whiteSpace.substring(0,3)==="pre",S=0,v=t.collection,w,A,b,C,y,x,L,N,I,z,B,k,X,H,J,D,ie,he;for(typeof d=="object"?(b=d.delimiter||d,A=d.replaceWith||""):A=d===""?"":d||" ",w=A!==" ";h<f.length;h++)if(C=f[h],C.nodeType===3){for(J=C.textContent||"",p?J=J.replace(tE," "):M&&(J=J.replace(/\n/g,A+`
`)),_&&(J=_(J,r)),C.textContent=J,y=A||b?J.split(b||A):J.match(a)||vh,ie=y[y.length-1],N=w?ie.slice(-1)===" ":!ie,ie||y.pop(),m=g,L=w?y[0].charAt(0)===" ":!y[0],L&&Ds(" ",r,C),y[0]||y.shift(),Sp(y,l),s&&c||(C.textContent=""),I=1;I<=y.length;I++)if(D=y[I-1],!p&&M&&D.charAt(0)===`
`&&((u=C.previousSibling)==null||u.remove(),Ds(document.createElement("br"),r,C),D=D.slice(1)),!p&&D==="")Ds(A,r,C);else if(D===" ")r.insertBefore(document.createTextNode(" "),C);else{if(w&&D.charAt(0)===" "&&Ds(" ",r,C),S&&I===1&&!L&&v.indexOf(S.parentNode)>-1?(x=v[v.length-1],x.appendChild(document.createTextNode(n?"":D))):(x=t(n?"":D),Ds(x,r,C),S&&I===1&&!L&&x.insertBefore(S,x.firstChild)),n)for(B=gp?Sp([...gp.segment(D)].map(ze=>ze.segment),l):D.match(a)||vh,he=0;he<B.length;he++)x.appendChild(B[he]===" "?document.createTextNode(" "):n(B[he]));if(s&&c){if(J=C.textContent=J.substring(D.length+1,J.length),z=x.getBoundingClientRect(),z.top>m.top&&z.left<=m.left){for(k=r.cloneNode(),X=r.childNodes[0];X&&X!==x;)H=X,X=X.nextSibling,k.appendChild(H);r.parentNode.insertBefore(k,r),i&&yp(k)}m=z}(I<y.length||N)&&Ds(I>=y.length?" ":w&&D.slice(-1)===" "?" "+A:A,r,C)}r.removeChild(C),S=0}else C.nodeType===1&&(o&&o.indexOf(C)>-1?(v.indexOf(C.previousSibling)>-1&&v[v.length-1].appendChild(C),S=C):(Ng(C,e,t,n,i,s,o,a,l,!0),S=0),i&&yp(C))};const Og=class Fg{constructor(e,t){this.isSplit=!1,Qb(),this.elements=_p(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(o=>{var a;t.overwrite!==!1&&((a=o[mp])==null||a._data.orig.filter(({element:l})=>l===o).forEach(xp)),o[mp]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],i,s=()=>{let o=n.length,a;for(;o--;){a=n[o];let l=a.element.offsetWidth;if(l!==a.width){a.width=l,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(i),i=setTimeout(s,200)})},nu(this),this.split(t)}split(e){return(this._ctx||eE).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t="chars,words,lines",aria:n="auto",deepSlice:i=!0,smartWrap:s,onSplit:o,autoSplit:a=!1,specialChars:l,mask:c}=this.vars,u=t.indexOf("lines")>-1,f=t.indexOf("chars")>-1,h=t.indexOf("words")>-1,d=f&&!h&&!u,p=l&&("push"in l?new RegExp("(?:"+l.join("|")+")","gu"):l),_=p?new RegExp(p.source+"|"+vp.source,"gu"):vp,g=!!e.ignore&&_p(e.ignore),{orig:m,animTime:M,obs:S}=this._data,v;(f||h||u)&&(this.elements.forEach((w,A)=>{m[A]={element:w,html:w.innerHTML,ariaL:w.getAttribute("aria-label"),ariaH:w.getAttribute("aria-hidden")},n==="auto"?w.setAttribute("aria-label",(w.textContent||"").trim()):n==="hidden"&&w.setAttribute("aria-hidden","true");let b=[],C=[],y=[],x=f?xh("char",e,b):null,L=xh("word",e,C),N,I,z,B;if(Ng(w,e,L,x,d,i&&(u||d),g,_,p,!1),u){let k=va(w.childNodes),X=iE(w,k,e,y),H,J=[],D=0,ie=k.map(Y=>Y.nodeType===1?Y.getBoundingClientRect():Xl),he=Xl,ze;for(N=0;N<k.length;N++)H=k[N],H.nodeType===1&&(H.nodeName==="BR"?((!N||k[N-1].nodeName!=="BR")&&(J.push(H),X(D,N+1)),D=N+1,he=nE(ie,N)):(ze=ie[N],N&&ze.top>he.top&&ze.left<he.left+he.width-1&&(X(D,N),D=N),he=ze));D<N&&X(D,N),J.forEach(Y=>{var se;return(se=Y.parentNode)==null?void 0:se.removeChild(Y)})}if(!h){for(N=0;N<C.length;N++)if(I=C[N],f||!I.nextSibling||I.nextSibling.nodeType!==3)if(s&&!u){for(z=document.createElement("span"),z.style.whiteSpace="nowrap";I.firstChild;)z.appendChild(I.firstChild);I.replaceWith(z)}else I.replaceWith(...I.childNodes);else B=I.nextSibling,B&&B.nodeType===3&&(B.textContent=(I.textContent||"")+(B.textContent||""),I.remove());C.length=0,w.normalize()}this.lines.push(...y),this.words.push(...C),this.chars.push(...b)}),c&&this[c]&&this.masks.push(...this[c].map(w=>{let A=w.cloneNode();return w.replaceWith(A),A.appendChild(w),w.className&&(A.className=w.className.trim().split(" ").map(b=>b+"-mask").join(" ")),A.style.overflow="clip",A}))),this.isSplit=!0,Eo&&u&&a&&Eo.addEventListener("loadingdone",this._split),(v=o&&o(this))&&v.totalTime&&(this._data.anim=M?v.totalTime(M):v),u&&a&&this.elements.forEach((w,A)=>{m[A].width=w.offsetWidth,S&&S.observe(w)})}),this}kill(){let{obs:e}=this._data;e&&e.disconnect(),Eo==null||Eo.removeEventListener("loadingdone",this._split)}revert(){var e,t;if(this.isSplit){let{orig:n,anim:i}=this._data;this.kill(),n.forEach(xp),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,i&&(this._data.animTime=i.totalTime(),i.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(e,t){return new Fg(e,t)}static register(e){bo=bo||e||window.gsap,bo&&(va=bo.utils.toArray,nu=bo.core.context||nu),!_h&&window.innerWidth>0&&(Eo=document.fonts,_h=!0)}};Og.version="3.15.0";let hf=Og;an.registerPlugin(hf);class rE{constructor(){var e;this.items=[...document.querySelectorAll(".works-item")],this.layer=document.querySelector(".works-layer"),this.current=-1,this._splits=this.items.map(t=>{const n=t.querySelector(".works-item__title"),i=n.querySelector("a")||n,s=new hf(i,{type:"chars",smartWrap:!0});return an.set(t,{opacity:0}),s}),this._visible=!1,this._links=this.items.map(t=>t.querySelector(".works-item__title a")),this._more=(e=this.layer)==null?void 0:e.querySelector(".works-more a"),this._syncLinks()}setVisible(e){var t;this._visible=e,(t=this.layer)==null||t.setAttribute("data-visible",String(e)),this._syncLinks()}_syncLinks(){this.items.forEach((e,t)=>{const n=this._visible&&t===this.current;e.setAttribute("data-current",String(n));const i=this._links[t];i&&(n?i.removeAttribute("tabindex"):i.setAttribute("tabindex","-1"))}),this._more&&(this._visible?this._more.removeAttribute("tabindex"):this._more.setAttribute("tabindex","-1"))}show(e){if(e===this.current)return;this.current=e,this._syncLinks(),this.items.forEach((i,s)=>{s!==e&&this._hideItem(s)});const t=this.items[e];if(!t)return;an.to(t,{opacity:1,duration:.3,ease:"power2.out",overwrite:"auto"}),an.fromTo(this._splits[e].chars,{y:10,opacity:0},{y:0,opacity:1,duration:.7,ease:"power4.out",stagger:.01});const n=t.querySelectorAll(".works-item__desc, .works-item__cats, .works-item__info");an.fromTo(n,{opacity:0},{opacity:1,duration:.5,delay:.3})}_hideItem(e){const t=this.items[e];t&&(an.to(this._splits[e].chars,{y:-10,opacity:0,duration:.4,ease:"power2.in",stagger:.001}),an.to(t,{opacity:0,duration:.5,ease:"power2.inOut",overwrite:"auto"}))}}class kg{constructor(e){this.root=e,this.lines=[...e.querySelectorAll(".mv__line")],this.markers=[...e.querySelectorAll(".mv__marker")],this.ttl=e.querySelector(".mv__ttl-text"),this.en=e.querySelector(".mv__en"),this.ttl&&(this.ttl.style.strokeDasharray="500",this.ttl.style.strokeDashoffset="500");for(const t of this.lines)t.style.opacity="0",t.style.transform="translateY(8px)";this.en&&(this.en.style.opacity="0"),this._in=0,this._magnet=0}update(e,t,n){this._in+=(e-this._in)*Math.min(1,n*8);const i=Math.round(this._in),s=i-(i-this._in)*.7;this._magnet+=(s-this._magnet)*Math.min(1,n*8);const o=this._magnet;this.ttl&&(this.ttl.style.strokeDashoffset=String(500*(1-o)),this.ttl.style.setProperty("--fill",String(Math.max(0,(o-.55)/.45))));const a=this.lines.length;this.lines.forEach((u,f)=>{const h=f/a*.8,d=Math.max(0,Math.min(1,(o-h)/.1)),p=1-Math.pow(1-d,3);u.style.opacity=String(p),u.style.transform=`translateY(${(1-p)*8}px)`}),this.markers.forEach((u,f)=>{const h=f/a*.8+.03,d=Math.max(0,Math.min(1,(o-h)/.5)),p=1-Math.pow(1-d,2);u.style.backgroundSize=`${p*100}% 100%`}),this.en&&(this.en.style.opacity=String(o));const l=Math.max(0,1-t*2),c=e>.02&&t<.98;this.root.style.filter=`blur(${(1-l)*10}px)`,this.root.style.opacity=c?String(l):"0",this.root.setAttribute("data-visible",String(c))}}class sE extends kg{constructor(){super(document.querySelector(".mv--mission"))}update(e,t,n){super.update(e,t,n);const i=Math.max(0,e*100-1.5);this.root.style.setProperty("--mask-height",`${i}%`)}}class oE extends kg{constructor(){super(document.querySelector(".mv--vision"))}}class aE{constructor(){this.root=document.querySelector(".calc"),this._g=0}update(e,t,n){if(!this.root)return;const i=Math.max(0,Math.min(1,e*1.6));this._g+=(i-this._g)*Math.min(1,n*8);const s=Math.max(0,1-t*2),o=Math.min(this._g,s),a=e>.02&&t<.98;this.root.style.opacity=a?String(o):"0",this.root.style.filter=`blur(${(1-o)*8}px)`,this.root.setAttribute("data-visible",String(a)),this.root.toggleAttribute("inert",!a)}}class lE{constructor(){this.layer=document.querySelector(".service-layer"),this.items=[...document.querySelectorAll(".service-item")],this.current=-1;for(const e of this.items)an.set(e,{opacity:0})}setVisible(e){var t;this._visible=e,(t=this.layer)==null||t.setAttribute("data-visible",String(e))}show(e){e!==this.current&&(this.current=e,this.items.forEach((t,n)=>{const i=n===e;an.to(t,{opacity:i?1:0,duration:.5,delay:i?.15:0,ease:i?"power2.out":"power2.inOut",overwrite:"auto"})}))}hideAll(){if(!(this.current<0)){this.current=-1;for(const e of this.items)an.to(e,{opacity:0,duration:.4,ease:"power2.inOut",overwrite:"auto"})}}setProgress(e){this.layer&&(this.layer.style.opacity=this._visible?String(Math.min(1,e)):"0")}}class cE{constructor(){this.root=document.querySelector(".cognexa")}update(e,t){if(!this.root)return;const n=Math.min(1,Math.max(0,(e-.18)/.42)),i=Math.min(1,Math.max(0,(1-e)/.08)),s=t==="footer"?0:n*i;this.root.style.opacity=String(s);const o=s>.01;this.root.setAttribute("data-visible",String(o)),this.root.toggleAttribute("inert",!o);const a=this.root.querySelector(".cognexa__frame");a&&a.style.setProperty("--progress",String(s))}}const Mp={kv:["works_intro"],works:["works","works_outro","mission_in"],mission:["mission"],calc:["calc"],vision:["vision","vision_out"],service:["service_in","service","cognexa"]};class uE{constructor(e){var t;this.sm=e,this.rail=document.querySelector(".rail"),this.items=new Map([...document.querySelectorAll(".rail__item")].map(n=>[n.dataset.rail,n]));for(const[n,i]of this.items)(t=i.querySelector(".rail__main"))==null||t.addEventListener("click",()=>{var a;const s=(a=Mp[n])==null?void 0:a[0],o=this.sm.triggers.get(s==="works"?"works_progress":s);o&&this.sm.scrollTo(o.start)})}update(e){var o,a;const t=e==="kv"||e==="cognexa"||e==="footer";(o=this.rail)==null||o.setAttribute("data-hidden",String(t));let n=null,i=null;for(const[l,c]of Object.entries(Mp)){let u=0;for(const h of c){const d=this.sm.triggers.get(h==="works"?"works_progress":h);d&&(u=Math.max(u,d.progress))}u>0&&u<1&&(n=l),u>=1&&(i=l);const f=this.items.get(l);if(f){f.setAttribute("data-active","false");const h=f.querySelectorAll(".rail__sub"),d=Math.floor(Math.min(1,u)*2);h.forEach((p,_)=>p.setAttribute("data-active",String(_<d)))}}const s=n??i??"kv";(a=this.items.get(s))==null||a.setAttribute("data-active","true")}}class hE{constructor(){this.news=document.querySelector(".news-hud"),this.hint=document.querySelector(".scroll-hint")}update(e){var i,s,o;const t=e==="kv";(i=this.news)==null||i.setAttribute("data-hidden",String(!t)),(s=this.news)==null||s.toggleAttribute("inert",!t),(o=this.hint)==null||o.setAttribute("data-hidden",String(!t));const n=e==="mission_in"||e==="mission"||e==="calc"||e==="vision"||e==="vision_out";document.body.setAttribute("data-light",String(n)),Gg(e==="cognexa"||e==="footer")}}const iu={format:r=>"R"+Math.round(r).toLocaleString("en-US")};function fE(r){return r>=10?String(Math.round(r)):String(Math.round(r*10)/10)}class dE{constructor(e=document.querySelector(".calc")){if(this.root=e,!!e){if(this.fields=[{input:e.querySelector("#calc-worth"),out:e.querySelector("#calc-worth-out"),fmt:t=>iu.format(t)},{input:e.querySelector("#calc-leads"),out:e.querySelector("#calc-leads-out"),fmt:t=>String(t)},{input:e.querySelector("#calc-close"),out:e.querySelector("#calc-close-out"),fmt:t=>`${t}%`}],this.fields.some(t=>!t.input)){this.root=null;return}this.annual=e.querySelector("#calc-annual"),this.monthly=e.querySelector("#calc-monthly"),this.customers=e.querySelector("#calc-customers");for(const t of this.fields)t.input.addEventListener("input",()=>this.render());this.render()}}_paint(e){const t=Number(e.min),n=Number(e.max)-t,i=n>0?(Number(e.value)-t)/n:0;e.style.setProperty("--fill",`${(i*100).toFixed(2)}%`)}render(){if(!this.root)return;for(const o of this.fields){const a=Number(o.input.value);o.out&&(o.out.textContent=o.fmt(a)),this._paint(o.input)}const[e,t,n]=this.fields.map(o=>Number(o.input.value)),i=t*(n/100),s=e*i;this.annual&&(this.annual.textContent=iu.format(s*12)),this.monthly&&(this.monthly.textContent=iu.format(s)),this.customers&&(this.customers.textContent=fE(i))}}const pE=new Set(["kv","works_intro","works","works_outro","mission_in","mission","calc","vision","vision_out","service_in","service","cognexa"]),mE=new Set(["mission_in","mission","calc","vision","vision_out"]),Tp=620,gE=13,_E="46, 230, 255",vE="255, 106, 31",xE="242, 245, 247",SE="10, 116, 138",yE="188, 68, 12",ME="20, 27, 34";class TE{constructor(e){this.canvas=document.createElement("canvas"),this.canvas.className="binary-trail",this.canvas.setAttribute("aria-hidden","true"),e.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.glyphs=[],this.alpha=0,this._px=-9999,this._py=-9999,this._seeded=!1,this._onMove=t=>this._track(t.clientX,t.clientY),this._onLeave=()=>{this._seeded=!1},window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerleave",this._onLeave,{passive:!0}),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),this.resize()}resize(){const e=Math.min(2,window.devicePixelRatio||1);this._w=window.innerWidth,this._h=window.innerHeight,this.canvas.width=Math.floor(this._w*e),this.canvas.height=Math.floor(this._h*e),this.ctx.setTransform(e,0,0,e,0,0),this._dpr=e}_track(e,t){if(!this._seeded){this._px=e,this._py=t,this._seeded=!0;return}const n=e-this._px,i=t-this._py;this._px=e,this._py=t;const s=Math.hypot(n,i);if(s<.8||this.alpha<.05)return;const o=-n/s,a=-i/s,l=-a,c=o,u=Math.min(4,1+Math.floor(s/16));for(let f=0;f<u;f++){const h=16+Math.random()*52,d=(Math.random()-.5)*46;this._spawnRun(e+o*h+l*d,t+a*h+c*d)}}_spawnRun(e,t){const n=4+Math.floor(Math.random()*6),i=Math.random()<.12,s=performance.now();for(let o=0;o<n;o++)this.glyphs.push({x:e,y:t+o*gE,ch:Math.random()<.5?"0":"1",born:s,delay:o*26,life:900+Math.random()*700,lead:o===0,heat:i});this.glyphs.length>Tp&&this.glyphs.splice(0,this.glyphs.length-Tp)}update(e,t){const n=pE.has(e)?1:0,i=mE.has(e);this.alpha+=(n-this.alpha)*Math.min(1,t*4);const s=this.ctx;if(s.clearRect(0,0,this._w,this._h),this.alpha<.01||!this.glyphs.length){this.alpha<.01&&(this.glyphs.length=0);return}const o=performance.now();s.font='600 12px "IBM Plex Mono", ui-monospace, monospace',s.textBaseline="top";let a=0;for(let l=0;l<this.glyphs.length;l++){const c=this.glyphs[l],u=(o-c.born-c.delay)/c.life;if(u>=1||(this.glyphs[a++]=c,u<0))continue;const f=(u<.05?u/.05:1-(u-.05)/.95)*this.alpha;if(f<=0)continue;Math.random()<.06&&(c.ch=c.ch==="0"?"1":"0");const h=i?c.lead?ME:c.heat?yE:SE:c.lead?xE:c.heat?vE:_E;s.fillStyle=`rgba(${h}, ${f.toFixed(3)})`,s.fillText(c.ch,c.x,c.y+u*9)}this.glyphs.length=a}destroy(){window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerleave",this._onLeave),window.removeEventListener("resize",this._onResize),this.canvas.remove()}}an.registerPlugin(et);const wo="ERO";class bE{constructor(){this.wrapper=document.getElementById("outro"),this.glow=document.getElementById("outro-glow"),this.canvas=document.getElementById("outro-canvas"),this.mark=document.getElementById("outro-mark"),this.ctx=this.canvas.getContext("2d"),this.gctx=this.glow.getContext("2d"),this._t=0,this._playing=!1,this._played=!1,this._glowVis=0,this._glowTarget=0,this._blobs=Array.from({length:7},(e,t)=>({x:.2+Math.random()*.6,y:.25+Math.random()*.5,r:.18+Math.random()*.22,hue:t%2?189:24,phase:Math.random()*Math.PI*2})),this._resize(),window.addEventListener("resize",()=>this._resize()),et.create({trigger:this.wrapper,start:"top bottom",end:"300px bottom",onUpdate:e=>{e.progress>=1&&!this._played&&this._play()},onLeave:()=>{this._played||this._play()},onLeaveBack:()=>this._reverse()}),this._raf=requestAnimationFrame(this._tick=this._tick.bind(this))}_resize(){const e=Math.min(window.devicePixelRatio,2)*.5;for(const a of[this.canvas,this.glow])a.width=Math.max(2,a.clientWidth*e),a.height=Math.max(2,a.clientHeight*e);const t=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,i=t>768?.59:.88,s=t>768?.3:.18,o=Math.min(t*i/4.4785,n*s);this.mark.style.width=`${o*237/206}px`}_slotLeft(){return(this.canvas.clientWidth||window.innerWidth)>768?"36%":"6%"}_play(){this._played=!0,this._playing=!0,this._glowTarget=1,an.to(this.mark,{left:this._slotLeft(),duration:1,ease:"power2.inOut"}),setTimeout(()=>{this._t0=performance.now()},1100)}_reverse(){this._played=!1,this._playing=!1,this._t=0,this._t0=null,this._glowTarget=0,an.to(this.mark,{left:"50%",duration:1,ease:"power2.inOut"})}_tick(e){this._raf=requestAnimationFrame(this._tick);const t=this.wrapper.getBoundingClientRect();t.top>window.innerHeight*1.5||t.bottom<-window.innerHeight*.5||(this._glowVis+=(this._glowTarget-this._glowVis)*.04,this._drawGlow(e/1e3),this._t0&&(this._t=Math.min(1,(e-this._t0)/3970)),this._drawConstruction())}_drawGlow(e){const t=this.gctx,n=this.glow.width,i=this.glow.height;if(t.clearRect(0,0,n,i),this._glowVis<.01)return;t.save(),t.globalAlpha=this._glowVis,t.fillStyle="#000",t.fillRect(0,0,n,i),t.globalCompositeOperation="lighter";for(const o of this._blobs){const a=(o.x+Math.sin(e*.23+o.phase)*.06)*n,l=(o.y+Math.cos(e*.19+o.phase*1.7)*.05)*i,c=o.r*Math.min(n,i)*(1+Math.sin(e*.31+o.phase)*.15),u=t.createRadialGradient(a,l,0,a,l,c);u.addColorStop(0,`hsla(${o.hue}, 85%, 42%, ${.26*this._glowVis})`),u.addColorStop(1,"hsla(196, 90%, 18%, 0)"),t.fillStyle=u,t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()}const s=t.createRadialGradient(n/2,i/2,Math.min(n,i)*.1,n/2,i/2,Math.max(n,i)*.7);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.9)"),t.globalCompositeOperation="source-over",t.fillStyle=s,t.fillRect(0,0,n,i),t.restore()}_drawConstruction(){const e=this.ctx,t=this.canvas.width,n=this.canvas.height;e.clearRect(0,0,t,n);const i=this._t;if(i<=0)return;const s=(b,C)=>Math.max(0,Math.min(1,(i-b)/(C-b))),o=s(0,.19),a=s(.1,.3),l=s(.17,.3),c=s(.31,.46),u=s(.48,.66),f=1-s(.6,.78),h=this.canvas.clientWidth||1,d=t/h,p=this.mark.getBoundingClientRect(),_=this.canvas.getBoundingClientRect(),g=p.width*d,m=p.height*d,M=(p.left-_.left)*d,S=(p.top-_.top)*d,v=M+g+m*.06,w=m*.95,A=w*.22;if(e.save(),e.globalAlpha=Math.min(1,f+.001)*.9,e.strokeStyle="rgba(145,145,145,0.8)",e.lineWidth=Math.max(.5,t/2200),o>0)for(let b=0;b<=11;b++){const C=t*.06+t*.88*(b/11),y=n*o;e.beginPath(),e.moveTo(C,(n-y)/2),e.lineTo(C,(n+y)/2),e.stroke()}if(a>0)for(const b of[S,S+m/2,S+m,S-m*.3,S+m*1.3,n*.5]){const C=t*a;e.beginPath(),e.moveTo((t-C)/2,b),e.lineTo((t+C)/2,b),e.stroke()}l>0&&(e.setLineDash([5,5]),e.lineWidth=Math.max(1,t/1100),e.beginPath(),e.arc(M+g/2,n/2,n*.42,-Math.PI/2,-Math.PI/2+l*Math.PI*2),e.stroke(),e.setLineDash([])),e.restore();for(let b=0;b<wo.length;b++){const C=v+b*(w+A),y=Math.max(0,Math.min(1,c*(wo.length+.8)-b*.9));y>0&&(this._letterPath(e,wo[b],C,S,w,m),e.save(),e.strokeStyle=`rgba(255,255,255,${.9*y})`,e.lineWidth=Math.max(1,t/1500),e.stroke(),e.restore());const x=Math.max(0,Math.min(1,u*(wo.length+.8)-b*.9));x>0&&(this._letterPath(e,wo[b],C,S,w,m),e.save(),e.fillStyle=`rgba(255,255,255,${x})`,e.fill("nonzero"),e.restore())}}_letterPath(e,t,n,i,s,o){const a=s*.26;switch(e.beginPath(),t){case"E":e.rect(n,i,a,o),e.rect(n,i,s,a),e.rect(n,i+(o-a)/2,s*.82,a),e.rect(n,i+o-a,s,a);break;case"R":{e.rect(n,i,a,o),e.rect(n,i,s,a),e.rect(n+s-a,i,a,o*.5),e.rect(n,i+o*.5-a/2,s,a),e.moveTo(n+s*.45,i+o*.5+a/2),e.lineTo(n+s*.45+a,i+o*.5+a/2),e.lineTo(n+s,i+o),e.lineTo(n+s-a,i+o),e.closePath();break}case"O":e.rect(n,i,s,a),e.rect(n,i+o-a,s,a),e.rect(n,i,a,o),e.rect(n+s-a,i,a,o);break}}destroy(){cancelAnimationFrame(this._raf)}}document.documentElement.classList.add("px-boot");document.body.classList.add("js-enabled");document.body.offsetHeight;document.documentElement.classList.remove("px-boot");Wg();const EE=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Bg=document.getElementById("gl-canvas"),wE=document.documentElement.classList.contains("intro-seen");function zg(){var r;document.body.classList.add("no-3d"),(r=document.getElementById("loading"))==null||r.setAttribute("data-done","true"),document.body.setAttribute("data-gl-ready","true")}async function AE(){var m;let r=null;if(!wE){try{sessionStorage.setItem("px-intro-seen","1")}catch{}r=new i1}let e=null;try{if(e=new ZT,!e.init(Bg))throw new Error("webgl unavailable")}catch(M){console.error("[px] scene boot failed, falling back",M);try{e==null||e.destroy()}catch{}r==null||r.hide(),zg();return}const t=new hE,n=new rE,i=new sE,s=new oE,o=new aE,a=new lE,l=new cE,c=new jb({onSectionChange:M=>{e.changeSection(M),t.update(M),n.setVisible(M==="works"||M==="works_outro"),a.setVisible(M==="service"||M==="service_in"||M==="cognexa")}});c.init(),c.onItem("works",(M,S)=>{S&&n.show(M)}),Xg();const u=new uE(c);new bE,new dE;const f=document.querySelector(".hero-layer"),h=document.querySelector(".stakes-layer"),d=document.querySelector(".kv-intro"),p=new TE(document.querySelector(".content-wrap")??document.body),_=M=>{requestAnimationFrame(_),c.update(M);const S=Math.min(.05,(M-(_._t||M))/1e3||.016);_._t=M;const v=c.progress,w=(y,x,L,N,I)=>Math.min(1,Math.max(0,y-x)/L)*Math.max(0,1-Math.max(0,y-N)/I);if(d){const y=Math.max(0,1-v.worksTitle/.035);d.style.opacity=String(y),d.toggleAttribute("inert",y<.05)}if(f){const y=w(v.worksTitle,0,.08,.34,.1);f.style.opacity=String(y),f.toggleAttribute("inert",y<.05)}if(h){const y=w(v.worksTitle,.52,.08,.86,.14);h.style.opacity=String(y),h.toggleAttribute("inert",y<.05)}e.setScrollState({worksTitle:v.worksTitle,worksProgress:v.worksProgress,worksOutro:v.worksOutro,missionIn:v.missionIn,calcIn:v.calcIn,vision:v.vision,serviceIn:v.serviceIn,serviceProgress:v.serviceProgress,cognexaIn:v.cognexaIn,cognexa:v.cognexa,lenisVelocity:c.velocity,pageScroll:c.scroll/window.innerHeight}),i.update(v.missionIn,v.calcIn,S),o.update(v.calcIn,v.vision,S),s.update(v.vision,v.visionOut,S),v.vision,a.setProgress(v.serviceIn);const A=(v.serviceProgress*7+1)/2,b=Math.max(0,Math.min(2,Math.round(A)-1));(c.section==="service"||c.section==="service_in"||c.section==="cognexa")&&v.serviceIn>.9&&e.cover>.97&&(b===2?a.hideAll():a.show(b)),l.update(v.cognexa,c.section),u.update(c.section),p.update(c.section,S)};requestAnimationFrame(_);let g=0;if(window.addEventListener("resize",()=>{clearTimeout(g),g=setTimeout(()=>{e.resize(),$g(async()=>{const{ScrollTrigger:M}=await Promise.resolve().then(()=>Hb);return{ScrollTrigger:M}},void 0).then(({ScrollTrigger:M})=>M.refresh())},200)}),!r){await e.ready,(m=document.getElementById("loading"))==null||m.setAttribute("data-done","true"),e.onLoadingComplete(1.2),document.body.setAttribute("data-gl-ready","true");return}r.setProgress(.5),requestAnimationFrame(()=>r.setProgress(1)),await Promise.all([r.finished,e.ready]),e.setLoaderTexture(r.texture),await r.hide(),e.onLoadingComplete(),setTimeout(()=>document.body.setAttribute("data-gl-ready","true"),300)}EE||!Bg?zg():AE();

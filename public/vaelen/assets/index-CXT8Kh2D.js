const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/boot-D1IsUk7A.js","assets/boot-CuTTYXpV.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,ee=1031,te=1033,M=33776,ne=33777,N=33778,re=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,P=37496,F=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,I=2200,Pe=2201,Fe=2202,Ie=2300,L=2301,Le=2302,R=2303,z=2400,Re=2401,ze=2402,Be=2500,Ve=2501,He=3200,Ue=3201,We=`srgb`,Ge=`srgb-linear`,Ke=`linear`,qe=`srgb`,Je=7680,Ye=35044,Xe=35048,Ze=`300 es`,Qe=2e3;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nt(){let e=tt(`canvas`);return e.style.display=`block`,e}var rt={};function it(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function at(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ot(...e){let t=e.join(` `);t in rt||(rt[t]=!0,B(...e))}function st(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ut=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dt=1234567,ft=Math.PI/180,pt=180/Math.PI;function mt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ut[e&255]+ut[e>>8&255]+ut[e>>16&255]+ut[e>>24&255]+`-`+ut[t&255]+ut[t>>8&255]+`-`+ut[t>>16&15|64]+ut[t>>24&255]+`-`+ut[n&63|128]+ut[n>>8&255]+`-`+ut[n>>16&255]+ut[n>>24&255]+ut[r&255]+ut[r>>8&255]+ut[r>>16&255]+ut[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function ht(e,t){return(e%t+t)%t}function gt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function _t(e,t,n){return e===t?0:(n-e)/(t-e)}function vt(e,t,n){return(1-n)*e+n*t}function yt(e,t,n,r){return vt(e,t,1-Math.exp(-n*r))}function bt(e,t=1){return t-Math.abs(ht(e,t*2)-t)}function xt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function St(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ct(e,t){return e+Math.floor(Math.random()*(t-e+1))}function wt(e,t){return e+Math.random()*(t-e)}function Tt(e){return e*(.5-Math.random())}function Et(e){e!==void 0&&(dt=e);let t=dt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dt(e){return e*ft}function Ot(e){return e*pt}function kt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function At(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function jt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Mt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Nt(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pt(e,t){if(t.constructor===Float32Array)return e;let n=Nt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ft(e,t){if(t.constructor===Float32Array)return e;let n=Nt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var It={DEG2RAD:ft,RAD2DEG:pt,generateUUID:mt,clamp:H,euclideanModulo:ht,mapLinear:gt,inverseLerp:_t,lerp:vt,damp:yt,pingpong:bt,smoothstep:xt,smootherstep:St,randInt:Ct,randFloat:wt,randFloatSpread:Tt,seededRandom:Et,degToRad:Dt,radToDeg:Ot,isPowerOfTwo:kt,ceilPowerOfTwo:At,floorPowerOfTwo:jt,setQuaternionFromProperEuler:Mt,normalize:Ft,denormalize:Pt},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rt.copy(this).projectOnVector(e),this.sub(Rt)}reflect(e){return this.sub(Rt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rt=new W,zt=new Lt,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ot(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Bt.makeScale(e,t)),this}rotate(e){return ot(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Bt.makeRotation(-e)),this}translate(e,t){return ot(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Bt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bt=new G,Vt=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ht=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ut(){let e={enabled:!0,workingColorSpace:Ge,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Wt(e.r),e.g=Wt(e.g),e.b=Wt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Gt(e.r),e.g=Gt(e.g),e.b=Gt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ke:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ge]:{primaries:t,whitePoint:r,transfer:Ke,toXYZ:Vt,fromXYZ:Ht,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:r,transfer:qe,toXYZ:Vt,fromXYZ:Ht,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),e}var K=Ut();function Wt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Gt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Kt,qt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kt===void 0&&(Kt=tt(`canvas`)),Kt.width=e.width,Kt.height=e.height;let t=Kt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Kt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Wt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Wt(t[e]/255)*255):t[e]=Wt(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Jt=0,Yt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=mt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Xt(r[t].image)):e.push(Xt(r[t]))}else e=Xt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Xt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?qt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Zt=0,Qt=new W,$t=class e extends lt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,u=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=mt(),this.name=``,this.source=new Yt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=u,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qt).x}get height(){return this.source.getSize(Qt).y}get depth(){return this.source.getSize(Qt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=300,$t.DEFAULT_ANISOTROPY=1;var q=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},en=class extends lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new q(0,0,e,t),this.scissorTest=!1,this.viewport=new q(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new $t({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Yt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tn=class extends en{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nn=class extends $t{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rn=class extends tn{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new nn(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},an=class extends $t{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},on=class extends tn{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new an(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sn.setFromMatrixColumn(e,0).length(),i=1/sn.setFromMatrixColumn(e,1).length(),a=1/sn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ln,e,un)}lookAt(e,t,n){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),dn.crossVectors(n,pn),dn.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),dn.crossVectors(n,pn)),dn.normalize(),fn.crossVectors(pn,dn),r[0]=dn.x,r[4]=fn.x,r[8]=pn.x,r[1]=dn.y,r[5]=fn.y,r[9]=pn.y,r[2]=dn.z,r[6]=fn.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sn.set(r[0],r[1],r[2]).length(),o=sn.set(r[4],r[5],r[6]).length(),s=sn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cn.copy(this);let c=1/a,l=1/o,u=1/s;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=l,cn.elements[5]*=l,cn.elements[6]*=l,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sn=new W,cn=new J,ln=new W(0,0,0),un=new W(1,1,1),dn=new W,fn=new W,pn=new W,mn=new J,hn=new Lt,gn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hn.setFromEuler(this),this.setFromQuaternion(hn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER=`XYZ`;var _n=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vn=0,yn=new W,bn=new Lt,xn=new J,Sn=new W,Cn=new W,wn=new W,Tn=new Lt,En=new W(1,0,0),Dn=new W(0,1,0),On=new W(0,0,1),kn={type:`added`},An={type:`removed`},jn={type:`childadded`,child:null},Mn={type:`childremoved`,child:null},Nn=class e extends lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=mt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new gn,r=new Lt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new G}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _n,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.multiply(bn),this}rotateOnWorldAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.premultiply(bn),this}rotateX(e){return this.rotateOnAxis(En,e)}rotateY(e){return this.rotateOnAxis(Dn,e)}rotateZ(e){return this.rotateOnAxis(On,e)}translateOnAxis(e,t){return yn.copy(e).applyQuaternion(this.quaternion),this.position.add(yn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(En,e)}translateY(e){return this.translateOnAxis(Dn,e)}translateZ(e){return this.translateOnAxis(On,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sn.copy(e):Sn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Cn,Sn,this.up):xn.lookAt(Sn,Cn,this.up),this.quaternion.setFromRotationMatrix(xn),r&&(xn.extractRotation(r.matrixWorld),bn.setFromRotationMatrix(xn),this.quaternion.premultiply(bn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kn),jn.child=e,this.dispatchEvent(jn),jn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kn),jn.child=e,this.dispatchEvent(jn),jn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,e,wn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,Tn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Nn.DEFAULT_UP=new W(0,1,0),Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Fn={type:`move`},In=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ln={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},zn={h:0,s:0,l:0};function Bn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=We){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=ht(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Bn(i,r,e+1/3),this.g=Bn(i,r,e),this.b=Bn(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=We){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=We){let n=Ln[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wt(e.r),this.g=Wt(e.g),this.b=Wt(e.b),this}copyLinearToSRGB(e){return this.r=Gt(e.r),this.g=Gt(e.g),this.b=Gt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=We){return K.workingToColorSpace(Vn.copy(this),e),Math.round(H(Vn.r*255,0,255))*65536+Math.round(H(Vn.g*255,0,255))*256+Math.round(H(Vn.b*255,0,255))}getHexString(e=We){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,r=Vn.g,i=Vn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=We){K.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,r=Vn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(zn);let n=vt(Rn.h,zn.h,t),r=vt(Rn.s,zn.s,t),i=vt(Rn.l,zn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Y;Y.NAMES=Ln;var Hn=class extends Nn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new W,Wn=new W,Gn=new W,Kn=new W,qn=new W,Jn=new W,Yn=new W,Xn=new W,Zn=new W,Qn=new W,$n=new q,er=new q,tr=new q,nr=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Un.subVectors(r,t),Wn.subVectors(n,t),Gn.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(Wn),s=Un.dot(Gn),c=Wn.dot(Wn),l=Wn.dot(Gn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kn)!==null&&Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Kn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Kn.x),s.addScaledVector(a,Kn.y),s.addScaledVector(o,Kn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return $n.setScalar(0),er.setScalar(0),tr.setScalar(0),$n.fromBufferAttribute(e,t),er.fromBufferAttribute(e,n),tr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($n,i.x),a.addScaledVector(er,i.y),a.addScaledVector(tr,i.z),a}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),Wn.subVectors(e,t),Un.cross(Wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Un.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;qn.subVectors(r,n),Jn.subVectors(i,n),Xn.subVectors(e,n);let s=qn.dot(Xn),c=Jn.dot(Xn);if(s<=0&&c<=0)return t.copy(n);Zn.subVectors(e,r);let l=qn.dot(Zn),u=Jn.dot(Zn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(qn,a);Qn.subVectors(e,i);let f=qn.dot(Qn),p=Jn.dot(Qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Jn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Yn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Yn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(qn,a).addScaledVector(Jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rr=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ar.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ar.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ar.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ar):ar.fromBufferAttribute(r,t),ar.applyMatrix4(e.matrixWorld),this.expandByPoint(ar);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ar),ar.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),mr.subVectors(this.max,pr),sr.subVectors(e.a,pr),cr.subVectors(e.b,pr),lr.subVectors(e.c,pr),ur.subVectors(cr,sr),dr.subVectors(lr,cr),fr.subVectors(sr,lr);let t=[0,-ur.z,ur.y,0,-dr.z,dr.y,0,-fr.z,fr.y,ur.z,0,-ur.x,dr.z,0,-dr.x,fr.z,0,-fr.x,-ur.y,ur.x,0,-dr.y,dr.x,0,-fr.y,fr.x,0];return!_r(t,sr,cr,lr,mr)||(t=[1,0,0,0,1,0,0,0,1],!_r(t,sr,cr,lr,mr))?!1:(hr.crossVectors(ur,dr),t=[hr.x,hr.y,hr.z],_r(t,sr,cr,lr,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new W,new W,new W,new W,new W,new W,new W,new W],ar=new W,or=new rr,sr=new W,cr=new W,lr=new W,ur=new W,dr=new W,fr=new W,pr=new W,mr=new W,hr=new W,gr=new W;function _r(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gr.fromArray(e,a);let o=i.x*Math.abs(gr.x)+i.y*Math.abs(gr.y)+i.z*Math.abs(gr.z),s=t.dot(gr),c=n.dot(gr),l=r.dot(gr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vr=yr();function yr(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function br(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=H(e,-65504,65504),vr.floatView[0]=e;let t=vr.uint32View[0],n=t>>23&511;return vr.baseTable[n]+((t&8388607)>>vr.shiftTable[n])}function xr(e){let t=e>>10;return vr.uint32View[0]=vr.mantissaTable[vr.offsetTable[t]+(e&1023)]+vr.exponentTable[t],vr.floatView[0]}var Sr=class{static toHalfFloat(e){return br(e)}static fromHalfFloat(e){return xr(e)}},Cr=new W,wr=new U,Tr=0,Er=class extends lt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ye,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:Nt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix4(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyNormalMatrix(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.transformDirection(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.array):Math.round(e*t)}},Dr=class extends Er{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Or=class extends Er{constructor(e,t,n){super(new Uint16Array(e),t,n)}},kr=class extends Er{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends Er{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ar=new rr,jr=new W,Mr=new W,Nr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ar.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(jr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(Mr)),this.expandByPoint(jr.copy(e.center).sub(Mr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pr=0,Fr=new J,Ir=new Nn,Lr=new W,Rr=new rr,zr=new rr,Br=new W,Vr=class e extends lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pr++}),this.uuid=mt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($e(e)?kr:Or)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fr.makeRotationFromQuaternion(e),this.applyMatrix4(Fr),this}rotateX(e){return Fr.makeRotationX(e),this.applyMatrix4(Fr),this}rotateY(e){return Fr.makeRotationY(e),this.applyMatrix4(Fr),this}rotateZ(e){return Fr.makeRotationZ(e),this.applyMatrix4(Fr),this}translate(e,t,n){return Fr.makeTranslation(e,t,n),this.applyMatrix4(Fr),this}scale(e,t,n){return Fr.makeScale(e,t,n),this.applyMatrix4(Fr),this}lookAt(e){return Ir.lookAt(e),Ir.updateMatrix(),this.applyMatrix4(Ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Rr.setFromBufferAttribute(n),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,Rr.min),this.boundingBox.expandByPoint(Br),Br.addVectors(this.boundingBox.max,Rr.max),this.boundingBox.expandByPoint(Br)):(this.boundingBox.expandByPoint(Rr.min),this.boundingBox.expandByPoint(Rr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Rr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zr.setFromBufferAttribute(n),this.morphTargetsRelative?(Br.addVectors(Rr.min,zr.min),Rr.expandByPoint(Br),Br.addVectors(Rr.max,zr.max),Rr.expandByPoint(Br)):(Rr.expandByPoint(zr.min),Rr.expandByPoint(zr.max))}Rr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Br.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Br));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Br.fromBufferAttribute(a,t),o&&(Lr.fromBufferAttribute(e,t),Br.add(Lr)),r=Math.max(r,n.distanceToSquared(Br))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Er(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Er(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Br.fromBufferAttribute(e,t),Br.normalize(),e.setXYZ(t,Br.x,Br.y,Br.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Er(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ye,this.updateRanges=[],this.version=0,this.uuid=mt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ur(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ur(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ur(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=mt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Wr=new W,Gr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Nt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix4(e),this.setXYZ(t,Wr.x,Wr.y,Wr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyNormalMatrix(e),this.setXYZ(t,Wr.x,Wr.y,Wr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.transformDirection(e),this.setXYZ(t,Wr.x,Wr.y,Wr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){it(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Er(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){it(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.data.array):Math.round(e*t)}},Kr=new W,qr=new W,Jr=new G,Yr=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Kr.subVectors(n,t).cross(qr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Kr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jr.getNormalMatrix(e),r=this.coplanarPoint(Kr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xr=0,Zr=class extends lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xr++}),this.uuid=mt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Je,this.stencilZFail=Je,this.stencilZPass=Je,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Yr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Qr=class extends Zr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r,ei=new W,ti=new W,ni=new W,ri=new U,ii=new U,ai=new J,oi=new W,si=new W,ci=new W,li=new U,ui=new U,di=new U,fi=class extends Nn{constructor(e=new Qr){if(super(),this.isSprite=!0,this.type=`Sprite`,$r===void 0){$r=new Vr;let e=new Hr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute(`position`,new Gr(e,3,0,!1)),$r.setAttribute(`uv`,new Gr(e,2,3,!1))}this.geometry=$r,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ti.setFromMatrixScale(this.matrixWorld),ai.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ni.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ti.multiplyScalar(-ni.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;pi(oi.set(-.5,-.5,0),ni,a,ti,r,i),pi(si.set(.5,-.5,0),ni,a,ti,r,i),pi(ci.set(.5,.5,0),ni,a,ti,r,i),li.set(0,0),ui.set(1,0),di.set(1,1);let o=e.ray.intersectTriangle(oi,si,ci,!1,ei);if(o===null&&(pi(si.set(-.5,.5,0),ni,a,ti,r,i),ui.set(0,1),o=e.ray.intersectTriangle(oi,ci,si,!1,ei),o===null))return;let s=e.ray.origin.distanceTo(ei);s<e.near||s>e.far||t.push({distance:s,point:ei.clone(),uv:nr.getInterpolation(ei,oi,si,ci,li,ui,di,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function pi(e,t,n,r,i,a){ri.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ii.copy(ri):(ii.x=a*ri.x-i*ri.y,ii.y=i*ri.x+a*ri.y),e.copy(t),e.x+=ii.x,e.y+=ii.y,e.applyMatrix4(ai)}var mi=new W,hi=new W,gi=new W,_i=new W,vi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hi.copy(e).add(t).multiplyScalar(.5),gi.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(hi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gi),o=_i.dot(this.direction),s=-_i.dot(gi),c=_i.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hi).addScaledVector(gi,d),f}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),r=mi.dot(mi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=j-M*te,ce=ee-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,F=ae*ie-oe*re;if(r){if(le<0||P<0||F<0)return null}else if((le<0||P<0||F<0)&&(le>0||P>0||F>0))return null;let ue=le+P+F;if(ue===0)return null;let de=N*(le*D+P*A+F*te);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends Zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bi=new J,xi=new vi,Si=new Nr,Ci=new W,wi=new W,Ti=new W,Ei=new W,Di=new W,Oi=new W,ki=new W,Ai=new W,ji=class extends Nn{constructor(e=new Vr,t=new yi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Oi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Di.fromBufferAttribute(s,e),a?Oi.addScaledVector(Di,r):Oi.addScaledVector(Di.sub(t),r))}t.add(Oi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Si.copy(n.boundingSphere),Si.applyMatrix4(i),xi.copy(e.ray).recast(e.near),Si.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Si,Ci)===null||xi.origin.distanceToSquared(Ci)>(e.far-e.near)**2)||(bi.copy(i).invert(),xi.copy(e.ray).applyMatrix4(bi),(n.boundingBox===null||xi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ni(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ni(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ni(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ni(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Mi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ai.copy(s),Ai.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ai);return l<n.near||l>n.far?null:{distance:l,point:Ai.clone(),object:e}}function Ni(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,wi),e.getVertexPosition(c,Ti),e.getVertexPosition(l,Ei);let u=Mi(e,t,n,r,wi,Ti,Ei,ki);if(u){let e=new W;nr.getBarycoord(ki,wi,Ti,Ei,e),i&&(u.uv=nr.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=nr.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=nr.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};nr.getNormal(wi,Ti,Ei,t.normal),u.face=t,u.barycoord=e}return u}var Pi=new q,Fi=new q,Ii=new q,Li=new q,Ri=new J,zi=new W,Bi=new Nr,Vi=new J,Hi=new vi,Ui=class extends ji{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,zi),this.boundingBox.expandByPoint(zi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,zi),this.boundingSphere.expandByPoint(zi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bi.copy(this.boundingSphere),Bi.applyMatrix4(r),e.ray.intersectsSphere(Bi)!==!1&&(Vi.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Vi),(this.boundingBox===null||Hi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Hi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new q,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Fi.fromBufferAttribute(r.attributes.skinIndex,e),Ii.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Pi.copy(t),t.set(0,0,0,0)):(Pi.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ii.getComponent(e);if(r!==0){let i=Fi.getComponent(e);Ri.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Li.copy(Pi).applyMatrix4(Ri),r)}}return t.isVector4&&(t.w=Pi.w),t.applyMatrix4(this.bindMatrixInverse)}},Wi=class extends Nn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Gi=class extends $t{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ki=new J,qi=new J,Ji=class e{constructor(e=[],t=[]){this.uuid=mt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:qi;Ki.multiplyMatrices(i,t[r]),Ki.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gi(t,e,e,E,_);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new Wi),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Yi=class extends Er{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new J,Zi=new J,Qi=[],$i=new rr,ea=new J,ta=new ji,na=new Nr,ra=class extends ji{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ea)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),$i.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union($i)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),na.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Xi),Zi.multiplyMatrices(n,Xi),ta.matrixWorld=Zi,ta.raycast(e,Qi);for(let e=0,n=Qi.length;e<n;e++){let n=Qi[e];n.instanceId=i,n.object=this,t.push(n)}Qi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ia=new Nr,aa=new U(.5,.5),oa=new W,sa=class{constructor(e=new Yr,t=new Yr,n=new Yr,r=new Yr,i=new Yr,a=new Yr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ia.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ia.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ia)}intersectsSprite(e){return ia.center.set(0,0,0),ia.radius=.7071067811865476+aa.distanceTo(e.center),ia.applyMatrix4(e.matrixWorld),this.intersectsSphere(ia)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oa.x=r.normal.x>0?e.max.x:e.min.x,oa.y=r.normal.y>0?e.max.y:e.min.y,oa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ca=new J,la=class e{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ca.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sa),n[e].setFromProjectionMatrix(ca,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sa),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ua=class extends Zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},da=new W,fa=new W,pa=new J,ma=new vi,ha=new Nr,ga=new W,_a=new W,va=class extends Nn{constructor(e=new Vr,t=new ua){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)da.fromBufferAttribute(t,e-1),fa.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=da.distanceTo(fa);e.setAttribute(`lineDistance`,new X(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ha.radius+=i,e.ray.intersectsSphere(ha)===!1)return;pa.copy(r).invert(),ma.copy(e.ray).applyMatrix4(pa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ya(this,e,ma,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ya(this,e,ma,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ya(this,e,ma,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ya(this,e,ma,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ya(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(da.fromBufferAttribute(s,i),fa.fromBufferAttribute(s,a),n.distanceSqToSegment(da,fa,ga,_a)>r)return;ga.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ga);if(!(c<t.near||c>t.far))return{distance:c,point:_a.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ba=new W,xa=new W,Sa=class extends va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ba.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ba.distanceTo(xa);e.setAttribute(`lineDistance`,new X(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ca=class extends va{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},wa=class extends Zr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ta=new J,Ea=new vi,Da=new Nr,Oa=new W,ka=class extends Nn{constructor(e=new Vr,t=new wa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Da.radius+=i,e.ray.intersectsSphere(Da)===!1)return;Ta.copy(r).invert(),Ea.copy(e.ray).applyMatrix4(Ta);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Oa.fromBufferAttribute(l,n),Aa(Oa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Oa.fromBufferAttribute(l,a),Aa(Oa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Aa(e,t,n,r,i,a,o){let s=Ea.distanceSqToPoint(e);if(s<n){let n=new W;Ea.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ja=class extends $t{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ma=class extends $t{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Na=class extends $t{constructor(e,t,n=g,r,a,o,s=i,c=i,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pa=class extends Na{constructor(e,t=g,n=301,r,a,o=i,s=i,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fa=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ia=class e extends Vr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},La=class e extends Vr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`normal`,new X(o,3)),this.setAttribute(`uv`,new X(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ra=class e extends Vr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},za=class e extends Ra{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=class e extends Vr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new X(i,3)),this.setAttribute(`normal`,new X(i.slice(),3)),this.setAttribute(`uv`,new X(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Va=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ha=class extends Va{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ua=class extends Ha{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Wa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ga=new W,Ka=new W,qa=new Wa,Ja=new Wa,Ya=new Wa,Xa=class extends Va{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ka.subVectors(r[0],r[1]).add(r[0]),c=Ka);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ga.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ga),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),qa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ja.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ya.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(qa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ja.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ya.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(qa.calc(s),Ja.calc(s),Ya.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Za(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Qa(e,t){let n=1-e;return n*n*t}function $a(e,t){return 2*(1-e)*e*t}function eo(e,t){return e*e*t}function to(e,t,n,r){return Qa(e,t)+$a(e,n)+eo(e,r)}function no(e,t){let n=1-e;return n*n*n*t}function ro(e,t){let n=1-e;return 3*n*n*e*t}function io(e,t){return 3*(1-e)*e*e*t}function ao(e,t){return e*e*e*t}function oo(e,t,n,r,i){return no(e,t)+ro(e,n)+io(e,r)+ao(e,i)}var so=class extends Va{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(oo(e,r.x,i.x,a.x,o.x),oo(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends Va{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(oo(e,r.x,i.x,a.x,o.x),oo(e,r.y,i.y,a.y,o.y),oo(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends Va{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Va{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Va{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(to(e,r.x,i.x,a.x),to(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Va{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(to(e,r.x,i.x,a.x),to(e,r.y,i.y,a.y),to(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Va{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Za(o,s.x,c.x,l.x,u.x),Za(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},ho=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Xa,CubicBezierCurve:so,CubicBezierCurve3:co,EllipseCurve:Ha,LineCurve:lo,LineCurve3:uo,QuadraticBezierCurve:fo,QuadraticBezierCurve3:po,SplineCurve:mo}),go=class extends Va{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ho[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_o=class extends go{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new fo(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new so(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new mo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ha(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vo=class extends _o{constructor(e){super(e),this.uuid=mt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new _o().fromJSON(n))}return this}};function yo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=bo(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Do(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return So(a,o,n,s,c,l,0),o}function bo(e,t,n,r,i){let a;if(i===Zo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Jo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Jo(i/r|0,e[i],e[i+1],a);return a&&Bo(a,a.next)&&(Yo(a),a=a.next),a}function xo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Bo(n,n.next)||zo(n.prev,n,n.next)===0)){if(Yo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function So(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Mo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?wo(e,r,i,a):Co(e))t.push(c.i,e.i,l.i),Yo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=To(xo(e),t),So(e,t,n,r,i,a,2)):o===2&&Eo(e,t,n,r,i,a):So(xo(e),t,n,r,i,a,1);break}}}function Co(e){let t=e.prev,n=e,r=e.next;if(zo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Lo(i,s,a,c,o,l,m.x,m.y)&&zo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(zo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Po(p,m,t,n,r),v=Po(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Lo(s,u,c,d,l,f,y.x,y.y)&&zo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Lo(s,u,c,d,l,f,b.x,b.y)&&zo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Lo(s,u,c,d,l,f,y.x,y.y)&&zo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Lo(s,u,c,d,l,f,b.x,b.y)&&zo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function To(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Bo(r,i)&&Vo(r,n,n.next,i)&&Go(r,i)&&Go(i,r)&&(t.push(r.i,n.i,i.i),Yo(n),Yo(n.next),n=e=i),n=n.next}while(n!==e);return xo(n)}function Eo(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ro(o,e)){let s=qo(o,e);o=xo(o,o.next),s=xo(s,s.next),So(o,t,n,r,i,a,0),So(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Do(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=bo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Fo(o))}i.sort(Oo);for(let e=0;e<i.length;e++)n=ko(i[e],n);return n}function Oo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function ko(e,t){let n=Ao(e,t);if(!n)return t;let r=qo(n,e);return xo(r,r.next),xo(n,n.next)}function Ao(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Bo(e,n))return n;do{if(Bo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Io(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Go(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&jo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function jo(e,t){return zo(e.prev,e,t.prev)<0&&zo(t.next,e,e.next)<0}function Mo(e,t,n,r){let i=e;do i.z===0&&(i.z=Po(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,No(i)}function No(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Po(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Fo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Io(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Lo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Io(e,t,n,r,i,a,o,s)}function Ro(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Wo(e,t)&&(Go(e,t)&&Go(t,e)&&Ko(e,t)&&(zo(e.prev,e,t.prev)||zo(e,t.prev,t))||Bo(e,t)&&zo(e.prev,e,e.next)>0&&zo(t.prev,t,t.next)>0)}function zo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Bo(e,t){return e.x===t.x&&e.y===t.y}function Vo(e,t,n,r){let i=Uo(zo(e,t,n)),a=Uo(zo(e,t,r)),o=Uo(zo(n,r,e)),s=Uo(zo(n,r,t));return!!(i!==a&&o!==s||i===0&&Ho(e,n,t)||a===0&&Ho(e,r,t)||o===0&&Ho(n,e,r)||s===0&&Ho(n,t,r))}function Ho(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Uo(e){return e>0?1:e<0?-1:0}function Wo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Vo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Go(e,t){return zo(e.prev,e,e.next)<0?zo(e,t,e.next)>=0&&zo(e,e.prev,t)>=0:zo(e,t,e.prev)<0||zo(e,e.next,t)<0}function Ko(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function qo(e,t){let n=Xo(e.i,e.x,e.y),r=Xo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Jo(e,t,n,r){let i=Xo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Yo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Xo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Qo=class{static triangulate(e,t,n=2){return yo(e,t,n)}},$o=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];es(e),ts(n,e);let a=e.length;t.forEach(es);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ts(n,t[e]);let o=Qo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function es(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ts(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ns=class e extends Vr{constructor(e=new vo([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new X(r,3)),this.setAttribute(`uv`,new X(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?rs:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!$o.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];$o.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],te,M=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);ee.push(te),M=M.concat(te)}let ne;if(p===0)ne=$o.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=$o.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);F(o[0]),F(o[1]),F(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);F(s[0]),F(s[1]),F(s[3]),F(s[1]),F(s[2]),F(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function F(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return is(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ho[i.type]().fromJSON(i)),new e(r,t.options)}},rs={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function is(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var as=class e extends Ba{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},os=class e extends Vr{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=H(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`uv`,new X(o,2)),this.setAttribute(`normal`,new X(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ss=class e extends Ba{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cs=class e extends Vr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ls=class e extends Vr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new X(s,3)),this.setAttribute(`normal`,new X(c,3)),this.setAttribute(`uv`,new X(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},us=class e extends Vr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ds=class e extends Vr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},fs=class e extends Vr{constructor(e=new po(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ho[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ps(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hs(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ms(e){let t={};for(let n=0;n<e.length;n++){let r=ps(e[n]);for(let e in r)t[e]=r[e]}return t}function hs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _s(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var vs={clone:ps,merge:ms},ys=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xs=class extends Zr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ys,this.fragmentShader=bs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=gs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ss=class extends xs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cs=class extends Zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ws=class extends Cs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ot(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ot(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ts=class extends Zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=He,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Es=class extends Zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ds(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Os(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ks(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function As(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function js(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Ms=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ns=class extends Ms{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:z,endingEnd:z}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Re:i=e,o=2*t-n;break;case ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Re:a=e,s=2*n-t;break;case ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ps=class extends Ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Fs=class extends Ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Is=class extends Ms{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=zs(n,t,g,y,r);i[p]=Ls(x,o,_,b,m)}return i}};function Ls(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Rs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function zs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ls(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Rs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Bs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ds(t,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ds(e.times,Array),values:Ds(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Os(e.settings)&&(n.settings={inTangents:Ds(e.settings.inTangents,Array),outTangents:Ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ps(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Is(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ie:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case Le:t=this.InterpolantFactoryMethodSmooth;break;case R:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ie;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return Le;case this.InterpolantFactoryMethodBezier:return R}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Os(this.settings)&&(Vs(this.settings.inTangents,e),Vs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Os(this.settings)&&(Hs(this.settings.inTangents,e),Hs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Le,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Os(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Vs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Hs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Bs.prototype.ValueTypeName=``,Bs.prototype.TimeBufferType=Float32Array,Bs.prototype.ValueBufferType=Float32Array,Bs.prototype.DefaultInterpolation=L;var Us=class extends Bs{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName=`bool`,Us.prototype.ValueBufferType=Array,Us.prototype.DefaultInterpolation=Ie,Us.prototype.InterpolantFactoryMethodLinear=void 0,Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Bs{constructor(e,t,n,r){super(e,t,n,r)}};Ws.prototype.ValueTypeName=`color`;var Gs=class extends Bs{constructor(e,t,n,r){super(e,t,n,r)}};Gs.prototype.ValueTypeName=`number`;var Ks=class extends Ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Lt.slerpFlat(i,0,a,c-o,a,c,s);return i}},qs=class extends Bs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ks(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName=`quaternion`,qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Bs{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName=`string`,Js.prototype.ValueBufferType=Array,Js.prototype.DefaultInterpolation=Ie,Js.prototype.InterpolantFactoryMethodLinear=void 0,Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Bs{constructor(e,t,n,r){super(e,t,n,r)}};Ys.prototype.ValueTypeName=`vector`;var Xs=class{constructor(e=``,t=-1,n=[],r=Be){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=mt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Qs(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Bs.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ks(o);o=As(o,1,c),s=As(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Gs(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Zs(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Gs;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Ys;case`color`:return Ws;case`quaternion`:return qs;case`bool`:case`boolean`:return Us;case`string`:return Js}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Qs(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Zs(e.type);if(e.times===void 0){let t=[],n=[];js(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Os(e.settings)&&(n.settings={inTangents:Ds(e.settings.inTangents,Float32Array),outTangents:Ds(e.settings.outTangents,Float32Array)}),n}var $s={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ec(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ec(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ec(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var tc=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},nc=class{constructor(e){this.manager=e===void 0?tc:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var rc={},ic=class extends Error{constructor(e,t){super(e),this.response=t}},ac=class extends nc{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=$s.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(rc[e]!==void 0){rc[e].push({onLoad:t,onProgress:n,onError:r});return}rc[e]=[],rc[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=rc[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ic(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{$s.add(`file:${e}`,t);let n=rc[e];delete rc[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=rc[e];if(n===void 0)throw this.manager.itemError(e),t;delete rc[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},oc=new WeakMap,sc=class extends nc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=$s.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=oc.get(a);e===void 0&&(e=[],oc.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=tt(`img`);function s(){l(),t&&t(this);let n=oc.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}oc.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),$s.remove(`image:${e}`);let n=oc.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}oc.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$s.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},cc=class extends nc{constructor(e){super(e)}load(e,t,n,r){let i=new $t,a=new sc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},lc=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uc=class extends lc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dc=new J,fc=new W,pc=new W,mc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new q(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fc.setFromMatrixPosition(e.matrixWorld),t.position.copy(fc),pc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hc=new W,gc=new Lt,_c=new W,vc=class extends Nn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hc,gc,_c),_c.x===1&&_c.y===1&&_c.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,gc,_c.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hc,gc,_c),_c.x===1&&_c.y===1&&_c.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,gc,_c.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yc=new W,bc=new U,xc=new U,Sc=class extends vc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ft*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pt*2*Math.atan(Math.tan(ft*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yc.x,yc.y).multiplyScalar(-e/yc.z),yc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yc.x,yc.y).multiplyScalar(-e/yc.z)}getViewSize(e,t){return this.getViewBounds(e,bc,xc),t.subVectors(xc,bc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ft*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cc=class extends mc{constructor(){super(new Sc(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wc=class extends lc{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Cc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tc=class extends mc{constructor(){super(new Sc(90,1,.5,500)),this.isPointLightShadow=!0}},Ec=class extends lc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Tc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Dc=class extends vc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oc=class extends mc{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kc=class extends lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Oc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ac=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},jc=class extends Vr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Mc=new WeakMap,Nc=class extends nc{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=$s.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Mc.has(a)===!0?(r&&r(Mc.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return $s.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Mc.set(s,t),$s.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});$s.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Pc=-90,Fc=1,Ic=class extends Nn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sc(Pc,Fc,e,t);r.layers=this.layers,this.add(r);let i=new Sc(Pc,Fc,e,t);i.layers=this.layers,this.add(i);let a=new Sc(Pc,Fc,e,t);a.layers=this.layers,this.add(a);let o=new Sc(Pc,Fc,e,t);o.layers=this.layers,this.add(o);let s=new Sc(Pc,Fc,e,t);s.layers=this.layers,this.add(s);let c=new Sc(Pc,Fc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Lc=class extends Sc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Rc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=zc.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zc(){this._document.hidden===!1&&this.reset()}var Bc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Lt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Lt.multiplyQuaternionsFlat(e,a,e,t,e,n),Lt.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Vc=`\\[\\]\\.:\\/`,Hc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Uc=`[^\\[\\]\\.:\\/]`,Wc=`[^`+Vc.replace(`\\.`,``)+`]`,Gc=`((?:WC+[\\/:])*)`.replace(`WC`,Uc),Kc=`(WCOD+)?`.replace(`WCOD`,Wc),qc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Uc),Jc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Uc),Yc=RegExp(`^`+Gc+Kc+qc+Jc+`$`),Xc=[`material`,`materials`,`bones`,`map`],Zc=class{constructor(e,t,n){let r=n||Qc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Hc,``)}static parseTrackName(e){let t=Yc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Xc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;V(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qc.Composite=Zc,Qc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qc.prototype.GetterByBindingType=[Qc.prototype._getValue_direct,Qc.prototype._getValue_array,Qc.prototype._getValue_arrayElement,Qc.prototype._getValue_toArray],Qc.prototype.SetterByBindingTypeAndVersioning=[[Qc.prototype._setValue_direct,Qc.prototype._setValue_direct_setNeedsUpdate,Qc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qc.prototype._setValue_array,Qc.prototype._setValue_array_setNeedsUpdate,Qc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qc.prototype._setValue_arrayElement,Qc.prototype._setValue_arrayElement_setNeedsUpdate,Qc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qc.prototype._setValue_fromArray,Qc.prototype._setValue_fromArray_setNeedsUpdate,Qc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $c=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:z,endingEnd:z};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Pe,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case Ve:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case Be:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===Fe;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));handle_stop:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break handle_stop}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Re,r.endingEnd=Re):(r.endingStart=e?this.zeroSlopeAtStart?Re:z:ze,r.endingEnd=t?this.zeroSlopeAtEnd?Re:z:ze)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},el=new Float32Array(1),tl=class extends lt{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if(u=a[e],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Bc(Qc.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ps(new Float32Array(2),new Float32Array(2),1,el),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?Xs.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?Be:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new $c(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?Xs.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},nl=new J,rl=class{constructor(e,t,n=0,r=1/0){this.ray=new vi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new _n,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return nl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nl),this}intersectObject(e,t=!0,n=[]){return al(e,this,n,t),n.sort(il),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)al(e[r],this,n,t);return n.sort(il),n}};function il(e,t){return e.distance-t.distance}function al(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)al(r[e],t,n,!0)}}var ol=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function sl(e,t,n,r){let i=cl(r);switch(n){case w:return e*t;case k:return e*t/i.components*i.byteLength;case A:return e*t/i.components*i.byteLength;case j:return e*t*2/i.components*i.byteLength;case ee:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:return e*t*4/i.components*i.byteLength;case te:return e*t*4/i.components*i.byteLength;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case F:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cl(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ll(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ul(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new Y(16777215)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},dl={basic:{uniforms:ms([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:ms([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:ms([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:ms([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:ms([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:ms([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:ms([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:ms([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:ms([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:ms([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:ms([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:ms([Q.common,Q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:ms([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};dl.physical={uniforms:ms([dl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var fl={r:0,b:0,g:0},pl=new J,ml=new G;ml.set(-1,0,0,0,1,0,0,0,1);function hl(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ji(new Ia(1,1,1),new xs({name:`BackgroundCubeMaterial`,uniforms:ps(dl.backgroundCube.uniforms),vertexShader:dl.backgroundCube.vertexShader,fragmentShader:dl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ml),l.material.toneMapped=K.getTransfer(i.colorSpace)!==qe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ji(new cs(2,2),new xs({name:`BackgroundMaterial`,uniforms:ps(dl.background.uniforms),vertexShader:dl.background.vertexShader,fragmentShader:dl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==qe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(fl,_s(e)),n.buffers.color.setClear(fl.r,fl.g,fl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function gl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function _l(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function vl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function yl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Yr,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bl=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ja(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ia(5,5,5),i=new xs({name:`CubemapFromEquirect`,uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ji(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Ic(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xl=256,Sl=3,Cl=20,wl=256,Tl=16,El=3,Dl=new W,Ol=new Y,kl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ic(1,10,null),this._boxMesh=new ji(new Ia(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Dl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ol));let h=new Ic(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xl,jt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Al(e,!1,!1),n=Math.log2(e)-Sl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Al(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ml(),this._integrationMaterial=Nl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-El)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Al(e,t,n){return new bl(e,{minFilter:l,generateMipmaps:t,type:v,colorSpace:Ge,depthBuffer:n})}function jl(e,t,n){return new xs({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ml(){return jl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nl(){return jl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pl(){return jl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fl(){return jl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Il(){return jl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ll(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new bl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new kl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new kl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Rl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function zl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?kr:Or)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Bl(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Hl(e,t,n){let r=new WeakMap,i=new q;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new nn(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ul(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Wl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Gl(e,t,n,r,i,a){let o=new tn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Vr;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new Ss({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ji(u,d),p=new Dc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new tn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new tn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Na(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Wl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Kl=new $t,ql=new Na(1,1),Jl=new Pa(1),Yl=new nn,Xl=new an,Zl=new ja,Ql=[],$l=[],eu=new Float32Array(16),tu=new Float32Array(9),nu=new Float32Array(4);function ru(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ql[i];if(a===void 0&&(a=new Float32Array(i),Ql[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function iu(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function au(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ou(e,t){let n=$l[t];n===void 0&&(n=new Int32Array(t),$l[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function su(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iu(n,t))return;e.uniform2fv(this.addr,t),au(n,t)}}function lu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(iu(n,t))return;e.uniform3fv(this.addr,t),au(n,t)}}function uu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iu(n,t))return;e.uniform4fv(this.addr,t),au(n,t)}}function du(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iu(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),au(n,t)}else{if(iu(n,r))return;nu.set(r),e.uniformMatrix2fv(this.addr,!1,nu),au(n,r)}}function fu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iu(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),au(n,t)}else{if(iu(n,r))return;tu.set(r),e.uniformMatrix3fv(this.addr,!1,tu),au(n,r)}}function pu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iu(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),au(n,t)}else{if(iu(n,r))return;eu.set(r),e.uniformMatrix4fv(this.addr,!1,eu),au(n,r)}}function mu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iu(n,t))return;e.uniform2iv(this.addr,t),au(n,t)}}function gu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(iu(n,t))return;e.uniform3iv(this.addr,t),au(n,t)}}function _u(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iu(n,t))return;e.uniform4iv(this.addr,t),au(n,t)}}function vu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iu(n,t))return;e.uniform2uiv(this.addr,t),au(n,t)}}function bu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(iu(n,t))return;e.uniform3uiv(this.addr,t),au(n,t)}}function xu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iu(n,t))return;e.uniform4uiv(this.addr,t),au(n,t)}}function Su(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Su(ql):Kl,n.setTexture2D(t||a,i)}function wu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Xl,i)}function Tu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Su(Jl):Zl,n.setTextureCube(t||a,i)}function Eu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Yl,i)}function Du(e){switch(e){case 5126:return su;case 35664:return cu;case 35665:return lu;case 35666:return uu;case 35674:return du;case 35675:return fu;case 35676:return pu;case 5124:case 35670:return mu;case 35667:case 35671:return hu;case 35668:case 35672:return gu;case 35669:case 35673:return _u;case 5125:return vu;case 36294:return yu;case 36295:return bu;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Cu;case 35679:case 36299:case 36307:return wu;case 35680:case 36300:case 36308:case 36293:return Tu;case 36289:case 36303:case 36311:case 36292:return Eu}}function Ou(e,t){e.uniform1fv(this.addr,t)}function ku(e,t){let n=ru(t,this.size,2);e.uniform2fv(this.addr,n)}function Au(e,t){let n=ru(t,this.size,3);e.uniform3fv(this.addr,n)}function ju(e,t){let n=ru(t,this.size,4);e.uniform4fv(this.addr,n)}function Mu(e,t){let n=ru(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Nu(e,t){let n=ru(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pu(e,t){let n=ru(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fu(e,t){e.uniform1iv(this.addr,t)}function Iu(e,t){e.uniform2iv(this.addr,t)}function Lu(e,t){e.uniform3iv(this.addr,t)}function Ru(e,t){e.uniform4iv(this.addr,t)}function zu(e,t){e.uniform1uiv(this.addr,t)}function Bu(e,t){e.uniform2uiv(this.addr,t)}function Vu(e,t){e.uniform3uiv(this.addr,t)}function Hu(e,t){e.uniform4uiv(this.addr,t)}function Uu(e,t,n){let r=this.cache,i=t.length,a=ou(n,i);iu(r,a)||(e.uniform1iv(this.addr,a),au(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Su(ql):Kl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Wu(e,t,n){let r=this.cache,i=t.length,a=ou(n,i);iu(r,a)||(e.uniform1iv(this.addr,a),au(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Xl,a[e])}function Gu(e,t,n){let r=this.cache,i=t.length,a=ou(n,i);iu(r,a)||(e.uniform1iv(this.addr,a),au(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Su(Jl):Zl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ku(e,t,n){let r=this.cache,i=t.length,a=ou(n,i);iu(r,a)||(e.uniform1iv(this.addr,a),au(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Yl,a[e])}function qu(e){switch(e){case 5126:return Ou;case 35664:return ku;case 35665:return Au;case 35666:return ju;case 35674:return Mu;case 35675:return Nu;case 35676:return Pu;case 5124:case 35670:return Fu;case 35667:case 35671:return Iu;case 35668:case 35672:return Lu;case 35669:case 35673:return Ru;case 5125:return zu;case 36294:return Bu;case 36295:return Vu;case 36296:return Hu;case 35678:case 36198:case 36298:case 36306:case 35682:return Uu;case 35679:case 36299:case 36307:return Wu;case 35680:case 36300:case 36308:case 36293:return Gu;case 36289:case 36303:case 36311:case 36292:return Ku}}var Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Du(t.type)}},Yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qu(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Qu(e,t){e.seq.push(t),e.map[t.id]=t}function $u(e,t,n){let r=e.name,i=r.length;for(Zu.lastIndex=0;;){let a=Zu.exec(r),o=Zu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Qu(n,l===void 0?new Ju(s,e,t):new Yu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Xu(s),Qu(n,e)),n=e}}}var ed=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);$u(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function td(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nd=37297,rd=0;function id(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ad=new G;function od(e){K._getMatrix(ad,K.workingColorSpace,e);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case Ke:return[t,`LinearTransferOETF`];case qe:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function sd(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+id(e.getShaderSource(t),r)}return i}function cd(e,t){let n=od(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ld={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ud(e,t){let n=ld[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var dd=new W;function fd(){return K.getLuminanceCoefficients(dd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dd.x.toFixed(4)}, ${dd.y.toFixed(4)}, ${dd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pd(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gd).join(`
`)}function md(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hd(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gd(e){return e!==``}function _d(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yd=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(e){return e.replace(yd,xd)}function xd(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bd(n)}var Sd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(e){return e.replace(Sd,wd)}function wd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Td(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ed={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Dd(e){return Ed[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Od={302:`ENVMAP_MODE_REFRACTION`};function kd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Od[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ad={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function jd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ad[e.combine]||`ENVMAP_BLENDING_NONE`}function Md(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Dd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=kd(n),d=jd(n),f=pd(n),p=md(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gd).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gd).join(`
`),g.length>0&&(g+=`
`)):(h=[Td(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gd).join(`
`),g=[Td(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:ud(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,cd(`linearToOutputTexel`,n.outputColorSpace),fd(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gd).join(`
`)),o=bd(o),o=_d(o,n),o=vd(o,n),s=bd(s),s=_d(s,n),s=vd(s,n),o=Cd(o),s=Cd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=td(i,i.VERTEX_SHADER,v),x=td(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=sd(i,b,`vertex`),n=sd(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ed(i,m),w=hd(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nd)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Nd=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fd(e),t.set(e,n)),n}},Fd=class{constructor(e){this.id=Nd++,this.code=e,this.usedTimes=0}};function Id(e){return e===1030||e===37490||e===36285}function Ld(e,t,n,r,i,a){let o=new _n,s=new Pd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=dl[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,F=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?L.length-1:null,envMapSize:re?L[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Id(i.normalMap.format),metalnessMap:P,roughnessMap:F,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:F&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=dl[t];n=vs.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Md(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Rd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function zd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Vd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||zd),r.length>1&&r.sort(t||Bd),i.length>1&&i.sort(t||Bd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Hd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Vd,e.set(t,[i])):n>=r.length?(i=new Vd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ud(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new Y};break;case`SpotLight`:n={position:new W,direction:new W,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function Wd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Gd=0;function Kd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function qd(e){let t=new Ud,n=Wd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new J,o=new J;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Kd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Gd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Jd(e){let t=new qd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Yd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Jd(e),t.set(n,[a])):r>=i.length?(a=new Jd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qd=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],$d=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ef=new J,tf=new W,nf=new W;function rf(e,t,n){let r=new sa,a=new U,o=new U,c=new q,l=new Ts,u=new Es,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Xd,fragmentShader:Zd}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new Vr;y.setAttribute(`position`,new Er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ji(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new tn(a.x,a.y,{format:j,type:v,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Na(a.x,a.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new bl(a.x),p.map.depthTexture=new Pa(a.x,g)):(p.map=new tn(a.x,a.y),p.map.depthTexture=new Na(a.x,a.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),tf.setFromMatrixPosition(d.matrixWorld),e.position.copy(tf),nf.copy(e.position),nf.add(Qd[t]),e.up.copy($d[t]),e.lookAt(nf),e.updateMatrixWorld(),n.makeTranslation(-tf.x,-tf.y,-tf.z),ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ef,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new tn(a.x,a.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function af(e,t){function n(){let t=!1,n=new q,r=null,i=new q(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new q().fromArray(ie),se=new q().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),P(e.CULL_FACE),he(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function F(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(F(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?F(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?F(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(te&&e.lineWidth(t),k=t)}function be(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):F(e.POLYGON_OFFSET_FILL)}function xe(t){t?P(e.SCISSOR_TEST):F(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function Ce(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function we(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function L(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function z(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:F,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:z}}function of(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tt(`canvas`)}function D(e,t,n){let r=1,i=z(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Ke:K.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),P(e)}function se(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function P(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ae(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let F=0;function ue(){F=0}function de(){return F}function fe(e){F=e}function pe(){let e=F;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e}function me(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function he(t,n){let r=f.get(t);if(t.isVideoTexture&&Le(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ee(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ge(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Ee(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function _e(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Ee(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ve(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?De(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ye={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},be={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},xe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Se(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ye[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ye[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ye[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,be[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,be[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,xe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function Ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=me(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function we(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Te(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=we(r.start,n.width,4),c=we(t.start,n.width,4);r.start<=i+1&&s===c&&we(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function Ee(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=Ce(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=n.colorSpace===``?null:K.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=R(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ee(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);Se(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=M(n,t);if(n.isDepthTexture)u=te(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&Te(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=sl(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=sl(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=z(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=z(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function De(t,n,r){if(n.image.length!==6)return;let i=Ce(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=K.getPrimaries(K.workingColorSpace),s=n.colorSpace===``?null:K.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=R(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ee(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h);Se(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=te(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=z(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Oe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ee(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),L(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ie(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ie(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);L(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ie(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ae(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ve(n.depthTexture,0):he(n.depthTexture,0);let s=a.__webglTexture,c=Ie(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)L(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)L(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function je(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ae(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ae(n.__webglFramebuffer[0],t,0):Ae(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ke(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ke(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(t,n,r){let i=f.get(t);n!==void 0&&Oe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&je(t)}function Ne(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ie),ne(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&L(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ee(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ie(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ke(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),Se(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Oe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Oe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),Se(s,i),Oe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),Se(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Oe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Oe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&je(t)}function I(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Pe=[];function Fe(t){if(t.samples>0){if(L(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Pe.length=0,Pe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Pe.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ie(e){return Math.min(p.maxSamples,e.samples)}function L(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Le(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function R(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function z(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=pe,this.resetTextureUnits=ue,this.getTextureUnits=de,this.setTextureUnits=fe,this.setTexture2D=he,this.setTexture2DArray=ge,this.setTexture3D=_e,this.setTextureCube=ve,this.rebindTextures=Me,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=L,this.dispose=se}function sf(e,t){function n(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var cf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lf=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xs({vertexShader:cf,fragmentShader:lf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ji(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new uf,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new U,k=null,A=null,j=new Sc;j.viewport=new q;let ee=new Sc;ee.viewport=new q;let te=[j,ee],M=new Lc,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new In,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new In,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new In,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tn(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Na(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tn(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=ee.near=j.near=t,M.far=ee.far=j.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,j.layers.mask=M.layers.mask&-5,ee.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(j.projectionMatrix),M.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Sc,o.layers.enable(n),o.viewport=new q,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Fa,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let P=new ll;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},ff=new J,pf=new G;pf.set(-1,0,0,0,1,0,0,0,1);function mf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,_s(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ff.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(pf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function hf(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var gf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_f=null;function vf(){return _f===null&&(_f=new Gi(gf,16,16,j,v),_f.name=`DFG_LUT`,_f.minFilter=s,_f.magFilter=s,_f.wrapS=n,_f.wrapT=n,_f.generateMipmaps=!1,_f.needsUpdate=!0),_f}var yf=class{constructor(e={}){let{canvas:t=nt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([te,ee,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,j=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=We;let ce=0,le=0,P=null,F=-1,ue=null,de=new q,fe=new q,pe=null,me=new Y(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new q(0,0,ge,_e),Se=new q(0,0,ge,_e),Ce=!1,we=new sa,Te=new la,Ee=!1,De=!1,Oe=new J,ke=new W,Ae=new q,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return P===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,z,Re,ze,Be,Ve,He,Ue,Ge,Ke,qe,Je,Ye,Xe,Ze,$e,et,tt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),V(`WebGLRenderer: `+e.message),e}function at(){Fe=new Rl(I),Fe.init(),et=new sf(I,Fe),Ie=new vl(I,Fe,e,et),L=new af(I,Fe),Ie.reversedDepthBuffer&&p&&L.buffers.depth.setReversed(!0),ae=I.createFramebuffer(),oe=I.createFramebuffer(),se=I.createFramebuffer(),Le=new Vl(I),R=new Rd,z=new of(I,Fe,L,R,Ie,et,Le),Re=new Ll(N),ze=new ul(I),tt=new gl(I,ze),Be=new zl(I,ze,Le,tt),Ve=new Ul(I,Be,ze,tt,Le),Xe=new Hl(I,Ie,z),qe=new yl(R),He=new Ld(N,Re,Fe,Ie,tt,qe),Ue=new mf(N,R),Ge=new Hd,Ke=new Yd(Fe),Ye=new hl(N,Re,L,Ve,_,s),Je=new rf(N,Ve,Ie),rt=new hf(I,Le,Ie,L),Ze=new _l(I,Fe,Le),$e=new Bl(I,Fe,Le),Le.programs=He.programs,N.capabilities=Ie,N.extensions=Fe,N.properties=R,N.renderLists=Ge,N.shadowMap=Je,N.state=L,N.info=Le}S!==1009&&(ne=new Gl(S,t.width,t.height,o,r,i));let ot=new df(N,I);this.xr=ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ot.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Ye.dispose(),Ge.dispose(),Ke.dispose(),z.dispose(),R.dispose(),Re.dispose(),Ve.dispose(),Be.dispose(),tt.dispose(),rt.dispose(),He.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,_t),vt.stop()};function ct(e){e.preventDefault(),it(`WebGLRenderer: Context Lost.`),re=!0}function lt(){it(`WebGLRenderer: Context Restored.`),re=!1;let e=Le.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;at(),Le.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function ut(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),R.remove(e)}function pt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);if(s===null)return;L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=ze.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),Ee===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),k=Ke.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ie!==null&&ie.updateLights(k.state.lightsArray),De=this.localClippingEnabled,Ee=qe.init(this.clippingPlanes,De),Ee===!0&&qe.setGlobalState(this.clippingPlanes,t),ie!==null&&Je.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),k=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let H=null;function ht(e){H&&H(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new ll;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){H=e,ot.setAnimationLoop(e),e===null?vt.stop():vt.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),k=Ke.get(e,M.length),k.init(t),k.state.textureUnits=z.getTextureUnits(),M.push(k),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,Qe,t.reversedDepth),De=this.localClippingEnabled,Ee=qe.init(this.clippingPlanes,De),O=Ge.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,N.sortObjects)}yt(e,t,0,N.sortObjects),O.finish(),ie!==null&&ie.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(ye,be),Me=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Me&&Ye.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&qe.beginShadows();let i=k.state.shadowsArray;if(Je.render(i,e,t),Ee===!0&&qe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}Me&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(O,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Me&&Ye.render(e),bt(O,e,t)}P!==null&&le===0&&(z.updateMultisampleRenderTarget(P),z.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),tt.resetDefaultState(),F=-1,ue=null,M.pop(),M.length>0?(k=M[M.length-1],z.setTextureUnits(k.state.textureUnits),Ee===!0&&qe.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,ie!==null&&ie.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ve.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&qe.setGlobalState(N.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new tn(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:l,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),u=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(me),he=N.getClearAlpha(),he<1&&N.setClearColor(16777215,.5),N.clear(),Me&&Ye.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&qe.setGlobalState(N.clippingPlanes,r),St(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,u),N.setClearColor(me,he),p!==void 0&&(r.viewport=p),N.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=He.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Ot(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ed.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=je),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=k.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===F;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;if((b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v)),N.waitForLinks===!0&&r.mustDraw!==!0&&S.isReady()===!1)return N.unlinked++,null;let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==F&&(F=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,z),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,z),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Xe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=vf()),w){if(E.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&At(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ed.upload(I,Dt(v),O,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ed.upload(I,Dt(v),O,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),F=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ae),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}F=-1};function Mt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=P===null?null:R.get(P).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=P===null?null:R.get(P).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await st(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,oe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,L.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},bf=`#version 300 es
void main(){ gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.); }`,xf=`#version 300 es
precision highp float;
uniform highp sampler2D uPlain;
out vec4 outColor;
void main(){
  vec4 c=texelFetch(uPlain,ivec2(gl_FragCoord.xy),0);
  outColor=vec4(mix(c.rgb/12.92,pow((c.rgb+.055)/1.055,vec3(2.4)),step(.04045,c.rgb)),c.a);
}`,Sf=262144;function Cf(e){let t=e.getContext(),n=t.texSubImage2D.bind(t),r=t.texStorage2D.bind(t),i=t.viewport.bind(t),a=t.colorMask.bind(t),o=new WeakSet,s=[0,0,t.drawingBufferWidth,t.drawingBufferHeight],c=[!0,!0,!0,!0];t.viewport=(e,t,n,r)=>{s=[e,t,n,r],i(e,t,n,r)},t.colorMask=(e,t,n,r)=>{c=[e,t,n,r],a(e,t,n,r)},t.texStorage2D=(e,n,i,a,s)=>{r(e,n,i,a,s),e===t.TEXTURE_2D&&i===t.SRGB8_ALPHA8&&o.add(t.getParameter(t.TEXTURE_BINDING_2D))};let l=null,u,d=null,f=null,p=()=>{let e=t.createProgram();for(let[n,r]of[[t.VERTEX_SHADER,bf],[t.FRAGMENT_SHADER,xf]]){let i=t.createShader(n);t.shaderSource(i,r),t.compileShader(i),t.attachShader(e,i),t.deleteShader(i)}t.linkProgram(e),d=t.createFramebuffer(),f=t.createVertexArray(),l=e,u=void 0};p(),e.domElement.addEventListener(`webglcontextrestored`,p),t.texSubImage2D=((...e)=>{let[p,m,h,g,_,v,y]=e,b=y?.width,x=y?.height,S=e.length===7&&p===t.TEXTURE_2D&&!h&&!g&&b*x>=Sf&&v===t.UNSIGNED_BYTE?t.getParameter(t.TEXTURE_BINDING_2D):null;if(!S||!o.has(S)||!(u??=!!t.getProgramParameter(l,t.LINK_STATUS))){n(...e);return}let C=t.getParameter(t.CURRENT_PROGRAM),w=t.getParameter(t.DRAW_FRAMEBUFFER_BINDING),T=t.getParameter(t.VERTEX_ARRAY_BINDING),E=t.getParameter(t.ACTIVE_TEXTURE),D=s,O=c,k=[t.BLEND,t.DEPTH_TEST,t.CULL_FACE,t.SCISSOR_TEST,t.STENCIL_TEST,t.SAMPLE_ALPHA_TO_COVERAGE,t.POLYGON_OFFSET_FILL].filter(e=>t.isEnabled(e));t.activeTexture(t.TEXTURE0);let A=t.getParameter(t.TEXTURE_BINDING_2D),j=t.createTexture();t.bindTexture(t.TEXTURE_2D,j),r(t.TEXTURE_2D,1,t.RGBA8,b,x),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),n(t.TEXTURE_2D,0,0,0,_,v,y);for(let e of k)t.disable(e);t.bindFramebuffer(t.DRAW_FRAMEBUFFER,d),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,S,m),i(0,0,b,x),a(!0,!0,!0,!0),t.useProgram(l),t.bindVertexArray(f),t.drawArrays(t.TRIANGLES,0,3),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,null,0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,w),t.useProgram(C),t.bindVertexArray(T),i(D[0],D[1],D[2],D[3]),a(O[0],O[1],O[2],O[3]);for(let e of k)t.enable(e);t.bindTexture(t.TEXTURE_2D,A),t.deleteTexture(j),t.activeTexture(E)})}var wf,Tf=()=>wf??=(async()=>{try{let e=document.createElement(`canvas`);e.width=1,e.height=2;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#fff`,t.fillRect(0,0,1,1);let n=await createImageBitmap(e,{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`});return t.clearRect(0,0,1,2),t.drawImage(n,0,0),n.close(),t.getImageData(0,0,1,2).data[7]===255}catch{return!1}})();async function Ef(e,t){let n=await fetch(e);if(!n.ok)throw Error(`${e}: ${n.status}`);let r=await n.blob(),i=URL.createObjectURL(r);try{let n=new Image,a=new Promise((t,r)=>{n.onload=()=>t(),n.onerror=()=>r(Error(`${e}: not a picture`))});n.src=i;let[o]=await Promise.all([Tf().then(e=>e?createImageBitmap(r,{imageOrientation:t.flipY?`flipY`:`none`,premultiplyAlpha:`none`,colorSpaceConversion:`none`}):null),a]);return o||await n.decode(),{image:n,send(e,t,r=(e,t)=>{e.image=t}){r(t,o??n),t.needsUpdate=!0,e.initTexture(t),o&&(r(t,n),o.close())},leave(e){e.image=o??n,e.needsUpdate=!0,o&&(e.onUpdate=()=>{e.onUpdate=null,e.image=n,o.close()})}}}finally{URL.revokeObjectURL(i)}}var Df=new Vr;Df.setAttribute(`position`,new Er(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Of=new Dc(-1,1,1,-1,0,1),kf=new ji(Df);kf.frustumCulled=!1;var Af=new Hn;Af.add(kf),Af.matrixAutoUpdate=!1,Af.matrixWorldAutoUpdate=!1;var jf=new Set;function Mf(e){if(!jf.size)return;let t=new Hn;for(let e of jf)t.add(new ji(Df,e.material));jf.clear();let n=e.getRenderTarget();e.compile(t,Of),e.setRenderTarget(n)}var Nf=class{material;uniforms;constructor(e,t={},n={}){this.uniforms=t,this.material=new Ss({glslVersion:Ze,vertexShader:n.vert??`
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,fragmentShader:`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler3D;
`+e,uniforms:t,defines:n.defines??{},depthTest:n.depthTest??!1,depthWrite:n.depthWrite??!1,blending:n.blending??0,transparent:n.transparent??!1,premultipliedAlpha:n.premultipliedAlpha??!1}),n.blending===5&&(this.material.blendSrc=n.blendSrc??201,this.material.blendDst=n.blendDst??205,this.material.blendSrcAlpha=n.blendSrcAlpha??this.material.blendSrc,this.material.blendDstAlpha=n.blendDstAlpha??this.material.blendDst),jf.add(this)}render(e,t,n=0){kf.material=this.material,jf.delete(this),e.setRenderTarget(t,n),e.render(Af,Of)}dispose(){jf.delete(this),this.material.dispose()}};function Pf(e,t,n={}){return new tn(e,t,{type:n.type??1016,format:n.format??1023,magFilter:n.filter??1006,minFilter:n.minFilter??(n.mips?1008:n.filter??1006),wrapS:n.wrapS??n.wrap??1001,wrapT:n.wrapT??n.wrap??1001,generateMipmaps:!!n.mips,depthBuffer:!!n.depth,stencilBuffer:!1,count:n.count??1,samples:n.samples??0,anisotropy:n.anisotropy??1,colorSpace:n.colorSpace??``})}function Ff(e,t,n,r={}){let i={type:r.type??1016,format:r.format??1023,magFilter:r.filter??1006,minFilter:r.minFilter??(r.mips?1008:r.filter??1006),wrapS:r.wrapS??r.wrap??1001,wrapT:r.wrapT??r.wrap??1001,generateMipmaps:!!r.mips,depthBuffer:!1,stencilBuffer:!1,count:r.count??1,anisotropy:r.anisotropy??1,colorSpace:r.colorSpace??``},a=new rn(e,t,n,i);for(let r=0;r<i.count;r++){let o=new nn(null,e,t,n);o.type=i.type,o.format=i.format,o.magFilter=i.magFilter,o.minFilter=i.minFilter,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.generateMipmaps=i.generateMipmaps,o.anisotropy=i.anisotropy,o.colorSpace=i.colorSpace,o.flipY=!1,o.unpackAlignment=4,o.isRenderTargetTexture=!0,a.textures[r]=o}return a}var If=`
#ifndef SW_COMMON
#define SW_COMMON
#define PI 3.14159265358979
#define TAU 6.28318530717959
float saturate(float x) { return clamp(x, 0.0, 1.0); }
vec3 saturate(vec3 x) { return clamp(x, 0.0, 1.0); }
float remap(float x, float a, float b, float c, float d) { return c + (x - a) / (b - a) * (d - c); }
float remapc(float x, float a, float b, float c, float d) { return c + clamp((x - a) / (b - a), 0.0, 1.0) * (d - c); }
float sqr(float x) { return x * x; }
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
// Interleaved gradient noise: stable, cheap screen-space dither.
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
#endif
`;function Lf(e,t){t<=0||(e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0)}function Rf(e,t,n,r={}){let i=new Gi(e,t,n,r.format??1023,r.type??(e instanceof Float32Array?1015:1009));return i.magFilter=r.filter??1003,i.minFilter=r.mips?l:r.filter??1003,i.generateMipmaps=!!r.mips,i.wrapS=i.wrapT=r.wrap??1001,r.colorSpace&&(i.colorSpace=r.colorSpace),i.needsUpdate=!0,i}var zf=class{renderer;target;value;gl;buffer=null;sync=null;done=!1;taken=!1;asked=0;cost=0;constructor(e,t){this.renderer=e,this.target=t,this.gl=e.getContext(),this.value=t.texture.type===1015?new Float32Array(4):new Uint8Array(4)}get busy(){return this.taken}take(){if(this.taken)return;let{gl:e,renderer:t}=this,n=t.getRenderTarget();this.buffer??=e.createBuffer(),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buffer),e.bufferData(e.PIXEL_PACK_BUFFER,this.value.byteLength,e.STREAM_READ),t.setRenderTarget(this.target),e.readPixels(0,0,1,1,e.RGBA,this.value instanceof Float32Array?e.FLOAT:e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),t.setRenderTarget(n),this.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),this.taken=!0,this.done=!1}poll(){if(!this.taken)return!1;let{gl:e}=this;if(e.isContextLost())return this.taken=!1,this.sync=null,this.buffer=null,!1;if(!this.done)return this.sync&&e.getSyncParameter(this.sync,e.SYNC_STATUS)!==e.SIGNALED||(this.done=!0,this.asked=performance.now()),!1;if(performance.now()-this.asked<60)return!1;let t=performance.now();return e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,this.value),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.cost=performance.now()-t,this.sync&&e.deleteSync(this.sync),this.sync=null,this.taken=!1,!0}},Bf=Math.PI*1.25,Vf=Bf*.011,Hf=`
${If}
#ifndef SW_ATMOSPHERE
#define SW_ATMOSPHERE
const float ATM_GROUND = 6.360;      // megameters
const float ATM_TOP = 6.460;
const vec3 ATM_RAYLEIGH = vec3(5.802, 13.558, 33.1);
const float ATM_MIE_SCATTER = 3.996;
const float ATM_MIE_ABSORB = 4.4;
const vec3 ATM_OZONE = vec3(0.650, 1.881, 0.085);
const vec3 ATM_GROUND_ALBEDO = vec3(0.06, 0.09, 0.12);

uniform float uAtmMie;      // haze multiplier on the Mie medium (1 = very clear air)
uniform float uAtmMieG;     // Mie anisotropy

float atmSafeAcos(float x) { return acos(clamp(x, -1.0, 1.0)); }

float atmRaySphere(vec3 ro, vec3 rd, float rad) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - rad * rad;
  if (c > 0.0 && b > 0.0) return -1.0;
  float discr = b * b - c;
  if (discr < 0.0) return -1.0;
  if (discr > b * b) return -b + sqrt(discr);
  return -b - sqrt(discr);
}

void atmMedium(vec3 pos, out vec3 rayleigh, out float mie, out vec3 extinction) {
  float altKm = (length(pos) - ATM_GROUND) * 1000.0;
  float rd = exp(-altKm / 8.0);
  float md = exp(-altKm / 1.2) * uAtmMie;
  rayleigh = ATM_RAYLEIGH * rd;
  mie = ATM_MIE_SCATTER * md;
  vec3 ozone = ATM_OZONE * max(0.0, 1.0 - abs(altKm - 25.0) / 15.0);
  extinction = rayleigh + mie + ATM_MIE_ABSORB * md + ozone;
}

float atmMiePhase(float c) {
  float g = uAtmMieG;
  float k = 3.0 / (8.0 * PI) * (1.0 - g * g) / (2.0 + g * g);
  return k * (1.0 + c * c) / pow(1.0 + g * g - 2.0 * g * c, 1.5);
}
float atmRayleighPhase(float c) { return 3.0 / (16.0 * PI) * (1.0 + c * c); }

vec2 atmLutUv(vec3 pos, vec3 lightDir) {
  float h = length(pos);
  float mu = dot(lightDir, pos / h);
  return vec2(clamp(0.5 + 0.5 * mu, 0.0, 1.0), clamp((h - ATM_GROUND) / (ATM_TOP - ATM_GROUND), 0.0, 1.0));
}

// Dome mapping: u = world azimuth (0.5 = north, +u clockwise toward east), v = elevation with the
// horizon at 0.5 and rows concentrated there.
vec2 domeUv(vec3 d) {
  float az = atan(d.x, -d.z);
  float el = asin(clamp(d.y, -1.0, 1.0));
  float v = 0.5 + 0.5 * sign(el) * sqrt(abs(el) / (0.5 * PI));
  return vec2(az / TAU + 0.5, v);
}
vec3 domeDir(vec2 uv) {
  float az = (uv.x - 0.5) * TAU;
  float t = uv.y * 2.0 - 1.0;
  float el = sign(t) * t * t * 0.5 * PI;
  float c = cos(el);
  return vec3(c * sin(az), sin(el), -c * cos(az));
}
#endif
`,Uf=`
${Hf}
in vec2 vUv;
out vec4 outColor;
void main() {
  float mu = 2.0 * vUv.x - 1.0;
  float h = mix(ATM_GROUND, ATM_TOP, vUv.y);
  vec3 pos = vec3(0.0, h, 0.0);
  vec3 dir = normalize(vec3(0.0, mu, -sin(atmSafeAcos(mu))));
  vec3 tr = vec3(1.0);
  if (atmRaySphere(pos, dir, ATM_GROUND) > 0.0) {
    tr = vec3(0.0);
  } else {
    float dist = atmRaySphere(pos, dir, ATM_TOP);
    float t = 0.0;
    const float STEPS = 40.0;
    for (float i = 0.0; i < STEPS; i += 1.0) {
      float nt = (i + 0.3) / STEPS * dist;
      float dt = nt - t; t = nt;
      vec3 r, e; float m;
      atmMedium(pos + t * dir, r, m, e);
      tr *= exp(-dt * e);
    }
  }
  outColor = vec4(tr, 1.0);
}`,Wf=`
${Hf}
uniform sampler2D uTransLut;
in vec2 vUv;
out vec4 outColor;
vec3 sphDir(float theta, float phi) {
  float cp = cos(phi), sp = sin(phi);
  return vec3(sp * sin(theta), cp, sp * cos(theta));
}
void main() {
  float mu = 2.0 * vUv.x - 1.0;
  float h = mix(ATM_GROUND, ATM_TOP, vUv.y);
  vec3 pos = vec3(0.0, h, 0.0);
  vec3 sunDir = normalize(vec3(0.0, mu, -sin(atmSafeAcos(mu))));
  vec3 lumTotal = vec3(0.0), fms = vec3(0.0);
  const int SQ = 8;
  const float STEPS = 20.0;
  float inv = 1.0 / float(SQ * SQ);
  for (int i = 0; i < SQ; i++) {
    for (int j = 0; j < SQ; j++) {
      float theta = PI * (float(i) + 0.5) / float(SQ);
      float phi = atmSafeAcos(1.0 - 2.0 * (float(j) + 0.5) / float(SQ));
      vec3 rd = sphDir(theta, phi);
      float atmoDist = atmRaySphere(pos, rd, ATM_TOP);
      float groundDist = atmRaySphere(pos, rd, ATM_GROUND);
      float tMax = groundDist > 0.0 ? groundDist : atmoDist;
      float c = dot(rd, sunDir);
      float mp = atmMiePhase(c), rp = atmRayleighPhase(-c);
      vec3 lum = vec3(0.0), lumF = vec3(0.0), tr = vec3(1.0);
      float t = 0.0;
      for (float s = 0.0; s < STEPS; s += 1.0) {
        float nt = (s + 0.3) / STEPS * tMax;
        float dt = nt - t; t = nt;
        vec3 p = pos + t * rd;
        vec3 r, e; float m;
        atmMedium(p, r, m, e);
        vec3 st = exp(-dt * e);
        vec3 scatNoPhase = r + m;
        lumF += tr * (scatNoPhase - scatNoPhase * st) / e;
        vec3 sunT = texture(uTransLut, atmLutUv(p, sunDir)).rgb;
        vec3 inS = (r * rp + m * mp) * sunT;
        lum += tr * (inS - inS * st) / e;
        tr *= st;
      }
      if (groundDist > 0.0) {
        vec3 hit = pos + groundDist * rd;
        if (dot(pos, sunDir) > 0.0) {
          hit = normalize(hit) * ATM_GROUND;
          lum += tr * ATM_GROUND_ALBEDO * texture(uTransLut, atmLutUv(hit, sunDir)).rgb;
        }
      }
      fms += lumF * inv;
      lumTotal += lum * inv;
    }
  }
  outColor = vec4(lumTotal / (1.0 - fms), 1.0);
}`,Gf=`
${Hf}
uniform sampler2D uTransLut;
uniform sampler2D uMsLut;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uSunE;      // irradiance color scale of the sun at the top of the atmosphere
uniform vec3 uMoonE;
uniform float uCamAlt;   // megameters above ground
uniform vec3 uNightGlow; // airglow / starlight floor
uniform float uAntiSun;  // how far the sky turned from a low sun is dimmed (env.ts antiSun)
uniform float uSkyNight; // the night sky against what the atmosphere gives (env.ts skyNight)
uniform float uDusk;     // 0 with the sun up, 1 with it on or under the horizon (env.ts dusk)
in vec2 vUv;
out vec4 outColor;

vec3 march(vec3 pos, vec3 rd, vec3 ld, float tMax) {
  float c = dot(rd, ld);
  float mp = atmMiePhase(c), rp = atmRayleighPhase(-c);
  vec3 lum = vec3(0.0), tr = vec3(1.0);
  float t = 0.0;
  const float STEPS = 32.0;
  for (float i = 0.0; i < STEPS; i += 1.0) {
    // Quadratic distribution: more samples near the camera where the medium is densest.
    float f = (i + 0.3) / STEPS;
    float nt = f * f * tMax;
    float dt = nt - t; t = nt;
    vec3 p = pos + t * rd;
    vec3 r, e; float m;
    atmMedium(p, r, m, e);
    vec3 st = exp(-dt * e);
    vec2 uv = atmLutUv(p, ld);
    vec3 sunT = texture(uTransLut, uv).rgb;
    vec3 psi = texture(uMsLut, uv).rgb;
    vec3 inS = r * (rp * sunT + psi) + m * (mp * sunT + psi);
    lum += tr * (inS - inS * st) / e;
    tr *= st;
  }
  return lum;
}

void main() {
  vec3 rd = domeDir(vUv);
  vec3 pos = vec3(0.0, ATM_GROUND + uCamAlt, 0.0);
  float atmoDist = atmRaySphere(pos, rd, ATM_TOP);
  float groundDist = atmRaySphere(pos, rd, ATM_GROUND);
  float tMax = groundDist < 0.0 ? atmoDist : groundDist;
  vec3 L = vec3(0.0), Lsun = vec3(0.0);
  if (uSunDir.y > -0.24) Lsun = uSunE * march(pos, rd, uSunDir, tMax);
  // The blue hour. With the sun on the horizon and under it, what lights the sky overhead and opposite has been
  // scattered many times over high up, through the ozone, and is blue: the red belongs to the sun's side. The
  // table of light scattered more than once knows nothing of air that lies in the earth's shadow, so all that was
  // left there was the last of the direct light, a deep red, and the whole east and the sea under it stood maroon.
  // The light is left as strong as it was and given its color back: blue-gray in the earth's shadow along the
  // horizon and overhead, with the pink band between them that stands opposite a sun just set.
  if (uDusk > 0.0) {
    float turned = smoothstep(0.22, 0.72, 0.5 - 0.5 * dot(rd, uSunDir));
    float el = asin(clamp(rd.y, 0.0, 1.0)) * 57.2958;
    float band = smoothstep(2.5, 8.0, el) * (1.0 - smoothstep(10.0, 24.0, el)) * smoothstep(0.62, 0.95, 0.5 - 0.5 * dot(rd, uSunDir)) * smoothstep(-0.11, -0.02, uSunDir.y);
    vec3 cool = mix(vec3(0.64, 0.96, 1.92), vec3(1.22, 0.90, 1.32), band * 0.75);
    Lsun = mix(Lsun, cool * dot(Lsun, vec3(0.2126, 0.7152, 0.0722)), uDusk * turned * 0.9);
  }
  L += Lsun;
  if (uMoonE.r > 1e-5 && uMoonDir.y > -0.2) L += uMoonE * march(pos, rd, uMoonDir, tMax);
  // Faint airglow, brighter toward the horizon.
  L += uNightGlow * (0.6 + 0.8 * pow(1.0 - abs(rd.y), 3.0));
  // The sky as it is seen: away from a low sun it is left the dimmer, most of all at the point opposite; and the
  // night sky is a shade darker than the atmosphere makes it (env.ts antiSun, skyNight).
  float away = 0.5 - 0.5 * dot(rd, uSunDir);
  vec3 seen = (L - Lsun * (uAntiSun * away * sqrt(away))) * uSkyNight;
  // (alpha: the light those take away, as luminance. The light meter gives it back: the eye is set by the light
  // the atmosphere gives, and does not open the wider for the sky being drawn the darker. meter.ts)
  outColor = vec4(seen, dot(L - seen, vec3(0.2126, 0.7152, 0.0722)));
}`,Kf=6.36,qf=6.46,Jf=[5.802,13.558,33.1],Yf=[.65,1.881,.085];function Xf(e,t,n,r){let i=e*t,a=e*e-r*r;if(a>0&&i>0)return-1;let o=i*i-a;return o<0?-1:o>i*i?-i+Math.sqrt(o):-i-Math.sqrt(o)}function Zf(e,t,n,r=5){let i=Kf+r*1e-6,a=e,o=-Math.sqrt(Math.max(0,1-a*a)),s=Xf(i,a,o,qf),c=0,l=0,u=0,d=0;for(let e=0;e<48;e++){let n=(e+.5)/48,r=n*n*s,f=r-d;d=r;let p=i+d*a,m=d*o,h=(Math.sqrt(p*p+m*m)-Kf)*1e3,g=Math.exp(-Math.max(h,0)/8),_=Math.exp(-Math.max(h,0)/1.2)*t,v=Math.max(0,1-Math.abs(h-25)/15),y=8.396*_;c+=f*(Jf[0]*g+y+Yf[0]*v),l+=f*(Jf[1]*g+y+Yf[1]*v),u+=f*(Jf[2]*g+y+Yf[2]*v)}let f=Math.min(1,Math.max(0,(e+.035)/.05)),p=f*f*(3-2*f);return n.set(Math.exp(-c)*p,Math.exp(-l)*p,Math.exp(-u)*p)}var Qf=class{transLut;msLut;skyDome;uniforms={uAtmMie:{value:1},uAtmMieG:{value:.8},uTransLut:{value:null},uMsLut:{value:null},uSunDir:{value:new W(0,1,0)},uMoonDir:{value:new W(0,-1,0)},uSunE:{value:new W},uMoonE:{value:new W},uCamAlt:{value:1e-5},uNightGlow:{value:new W(13e-5,19e-5,36e-5)},uAntiSun:{value:0},uSkyNight:{value:1},uDusk:{value:0}};transPass;msPass;domePass;lutHaze=-1;sunLight=new W;moonLight=new W;constructor(){this.transLut=Pf(256,64),this.msLut=Pf(32,32),this.skyDome=Pf(256,128,{wrapS:t}),this.uniforms.uTransLut.value=this.transLut.texture,this.uniforms.uMsLut.value=this.msLut.texture,this.transPass=new Nf(Uf,this.uniforms),this.msPass=new Nf(Wf,this.uniforms),this.domePass=new Nf(Gf,this.uniforms)}update(e,t){let n=this.uniforms;Math.abs(t.haze-this.lutHaze)>.01&&(this.lutHaze=t.haze,n.uAtmMie.value=t.haze,this.transPass.render(e,this.transLut),this.msPass.render(e,this.msLut)),n.uSunDir.value.copy(t.sunDir),n.uMoonDir.value.copy(t.moonDir),n.uSunE.value.setScalar(Bf),n.uMoonE.value.set(.92,.97,1.08).multiplyScalar(t.moonIrradiance),n.uCamAlt.value=Math.max(2,t.cameraAltitude)*1e-6,n.uAntiSun.value=t.antiSun,n.uSkyNight.value=t.skyNight,n.uDusk.value=t.dusk,this.domePass.render(e,this.skyDome),Zf(t.sunDir.y,this.lutHaze,this.sunLight).multiplyScalar(Bf),Zf(t.moonDir.y,this.lutHaze,this.moonLight).multiply(n.uMoonE.value)}},$f=Math.PI*2,ep=Math.PI/180,tp=(e,t,n)=>e<t?t:e>n?n:e,np=e=>e<0?0:e>1?1:e,rp=(e,t,n)=>e+(t-e)*n,ip=(e,t,n)=>{let r=np((n-e)/(t-e));return r*r*(3-2*r)},ap=(e,t,n)=>{let r=np((n-e)/(t-e));return r*r*r*(r*(r*6-15)+10)},op=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),sp=e=>(e=(e+Math.PI)%$f,e<0&&(e+=$f),e-Math.PI),cp=(e,t)=>sp(t-e),lp=(e,t,n,r)=>e+cp(e,t)*(1-Math.exp(-n*r)),up=(e,t)=>Math.atan2(e,-t),dp=e=>Math.round(e).toLocaleString(`en-US`),fp=e=>e*1.94384;function pp(e,t,n,r,i,a){let o=1+2*a*i*r,s=r*r*a,c=a*s,l=1/(o+c),u=o*e+a*t+c*n,d=t+s*(n-e);return[u*l,d*l]}function mp(e,t,n=0){let r=(e|0)*374761393+(t|0)*668265263+(n|0)*1274126177;return r=(r^r>>>13)*1274126177,r^=r>>>16,(r>>>0)/4294967296}function hp(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=mp(r,i,n),u=mp(r+1,i,n),d=mp(r,i+1,n),f=mp(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}var gp=class e{s;constructor(t=1){this.s=typeof t==`string`?e.hashString(t):t>>>0,this.s===0&&(this.s=2654435769)}static hashString(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}next(){let e=this.s+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}sign(){return this.next()<.5?-1:1}gauss(){let e=Math.max(1e-9,this.next()),t=this.next();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}shuffle(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(this.next()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}weighted(e,t){let n=0;for(let r of e)n+=Math.max(0,t(r));let r=this.next()*n;for(let n of e)if(r-=Math.max(0,t(n)),r<=0)return n;return e[e.length-1]}fork(t){return new e((this.s^(typeof t==`string`?e.hashString(t):Math.imul(t+1,2246822507)))>>>0)}get state(){return this.s}set state(e){this.s=e>>>0}},_p=9.81,vp=[900,173,37,7.9],yp=vp.length,bp=[0,12*Math.PI/vp[1],12*Math.PI/vp[2],12*Math.PI/vp[3]],xp=[bp[1],bp[2],bp[3],1e9],Sp=1800,Cp=2*Math.PI/Sp,wp=()=>({wind:8,windHeading:.6,fetch:15e4,swellWind:9,swellHeading:2.2,swellScale:.45,scale:1,chop:1}),Tp=null;function Ep(){if(Tp)return Tp;let e=new Float32Array(yp*256*256*4),t=new gp(99282957);for(let n=0;n<yp;n++)for(let r=0;r<256;r++)for(let i=0;i<256;i++){let a=(r*yp*256+n*256+i)*4;e[a]=t.gauss(),e[a+1]=t.gauss()}return Tp=e,e}function Dp(e,t,n){let r=.076*(_p*n/(t*t))**-.22,i=22*(t*n/(_p*_p))**-.33,a=e<=i?.07:.09,o=e-i,s=Math.exp(-(o*o)/(2*a*a*i*i)),c=e*e*e*e*e,l=i/e;return r*_p*_p/c*Math.exp(-1.25*l*l*l*l)*3.3**s}function Op(e,t,n,r,i){let a=e/(22*(t*n/(_p*_p))**-.33),o=r*(a<=1?a**5:a**-2.5);o=Math.min(Math.max(o,.35),120);let s=Math.abs(Math.cos(i*.5));return Math.sqrt(o+.28)/(2*Math.sqrt(Math.PI))*s**(2*o)}function kp(e,t,n,r){let i=Math.hypot(e,t);if(i<1e-6)return 0;let a=Math.sqrt(_p*i),o=Math.atan2(e,-t),s=0;r.wind>.3&&(s+=Dp(a,r.wind,r.fetch)*Op(a,r.wind,r.fetch,14,o-r.windHeading)),r.swellScale>.001&&(s+=r.swellScale*r.swellScale*Dp(a,r.swellWind,9e5)*Op(a,r.swellWind,9e5,60,o-r.swellHeading));let c=s*_p/(2*a*i),l=Math.exp(-i*i*4e-4*4e-4*2500);return .5*n*Math.sqrt(Math.max(c,0))*r.scale*l}function Ap(e){return Math.max(1,Math.round(Math.sqrt(_p*e)/Cp))*Cp}var jp=`
const float SEA_G = 9.81;
const float SEA_OMEGA0 = ${Cp.toFixed(10)};
uniform vec4 uSeaWind;   // wind speed, wind heading, fetch, scale
uniform vec4 uSeaSwell;  // swell wind, swell heading, swell scale, chop
float seaJonswap(float omega, float U, float F) {
  float alpha = 0.076 * pow(SEA_G * F / (U * U), -0.22);
  float wp = 22.0 * pow(U * F / (SEA_G * SEA_G), -0.33);
  float sigma = omega <= wp ? 0.07 : 0.09;
  float d = omega - wp;
  float r = exp(-(d * d) / (2.0 * sigma * sigma * wp * wp));
  float o5 = omega * omega * omega * omega * omega;
  float q = wp / omega;
  return alpha * SEA_G * SEA_G / o5 * exp(-1.25 * q * q * q * q) * pow(3.3, r);
}
float seaSpread(float omega, float U, float F, float sp, float dTheta) {
  float wp = 22.0 * pow(U * F / (SEA_G * SEA_G), -0.33);
  float ratio = omega / wp;
  float s = sp * (ratio <= 1.0 ? pow(ratio, 5.0) : pow(ratio, -2.5));
  s = clamp(s, 0.35, 120.0);
  float c = abs(cos(dTheta * 0.5));
  return sqrt(s + 0.28) / (2.0 * sqrt(3.14159265358979)) * pow(max(c, 1e-6), 2.0 * s);
}
float seaAmp(vec2 kv, float dk) {
  float k = length(kv);
  if (k < 1e-6) return 0.0;
  float omega = sqrt(SEA_G * k);
  float theta = atan(kv.x, -kv.y);
  float S = 0.0;
  if (uSeaWind.x > 0.3) S += seaJonswap(omega, uSeaWind.x, uSeaWind.z) * seaSpread(omega, uSeaWind.x, uSeaWind.z, 14.0, theta - uSeaWind.y);
  if (uSeaSwell.z > 0.001) S += uSeaSwell.z * uSeaSwell.z * seaJonswap(omega, uSeaSwell.x, 900000.0) * seaSpread(omega, uSeaSwell.x, 900000.0, 60.0, theta - uSeaSwell.y);
  float Sk = S * SEA_G / (2.0 * omega * k);
  float damp = exp(-k * k * 0.0004);
  return 0.5 * dk * sqrt(max(Sk, 0.0)) * uSeaWind.w * damp;
}
float seaQuantOmega(float k) {
  return max(1.0, floor(sqrt(SEA_G * k) / SEA_OMEGA0 + 0.5)) * SEA_OMEGA0;
}
`,Mp=class{time=0;dt=1/60;hour=9;day=3;latitude=21*ep;declination=14*ep;sunDir=new W(0,1,0);moonDir=new W(0,-1,0);moonPhase=.5;moonIrradiance=0;haze=2;cloudCover=.45;cloudDensity=1;storm=0;rain=0;fog=0;flash=0;flashDir=new W(0,.3,-1);windHeading=.6;windSpeed=8;sea=wp();water={absorb:new W(.42,.085,.055),scatter:new W(.0022,.0105,.02)};sunLight=new W;moonLight=new W;skyLight=new W;skyLow=0;skyMetered=!1;keyDir=new W(0,1,0);keyLight=new W;night=0;sunBeam=new W(1,1,1);moonBeam=new W(1,1,1);antiSun=0;skyNight=1;dusk=0;exposure=1;directOcclusion=1;updateAstronomy(){let e=(this.hour-12)*15*ep;Wp(e,this.declination,this.latitude,this.sunDir),this.moonPhase=(this.day+this.hour/24)/8%1;let t=this.moonPhase*Math.PI*2,n=-this.declination*Math.cos(t)+6*ep*Math.sin(t*2+1);Wp(e-t,n,this.latitude,this.moonDir);let r=(1-Math.cos(t))*.5;this.moonIrradiance=Vf*r**1.4,this.night=1-ip(-.16,.02,this.sunDir.y),Hp(this.sunDir.y,this.haze,this.sunBeam),Hp(this.moonDir.y,this.haze,this.moonBeam),this.antiSun=zp*(1-ip(.07,.26,this.sunDir.y)),this.dusk=1-ip(-.012,.075,this.sunDir.y),this.skyNight=rp(1,Bp,1-ip(-.21,-.1,this.sunDir.y))}updateLighting(){Up(this.sunLight)>=Up(this.moonLight)?(this.keyDir.copy(this.sunDir),this.keyLight.copy(this.sunLight)):(this.keyDir.copy(this.moonDir),this.keyLight.copy(this.moonLight)),this.keyDir.y<.03&&(this.keyDir.y=.03,this.keyDir.normalize());let e=Math.asin(tp(this.sunDir.y,-1,1))/ep,t;t=e>25?0:e>6?rp(.35,0,(e-6)/19):e>0?rp(1.15,.35,e/6):e>-6?rp(2.9,1.15,(e+6)/6):e>-14?rp(5.6,2.9,(e+14)/8):5.6;let n=np(this.moonDir.y*4)*np(this.moonIrradiance/Vf);t+=this.night*rp(1.5,0,Math.sqrt(n));let r=np((this.cloudCover-.55)/.45);if(t+=(r*.4-this.storm*.25)*(1-this.night*.6),this.directOcclusion=(1-np((this.cloudCover-.3)/.6)*.85)*(1-.75*this.storm),this.skyMetered&&e<0){let n=rp(Up(this.skyLight),this.skyLow*Math.PI*Rp,.75),i=Up(this.moonLight)*ip(0,.2,this.moonDir.y)*this.directOcclusion,a=Math.max(n+Fp*i,1e-7),o=tp(Math.max(Np*a**+-Pp,Lp/a),1.5,Ip),s=Math.log2(o/.82)-.6*this.storm-.25*r;t=rp(t,s,ip(0,-1.5,e))}this.exposure=2**t*.82}},Np=.152,Pp=.83,Fp=.08,Ip=600,Lp=.038,Rp=.62,zp=.45,Bp=.8,Vp=.06;function Hp(e,t,n){let r=Math.asin(tp(e,-1,1))/ep,i=ip(-1,8+t,r),a=rp(Vp,1,i*i);return n.set(a**.9,a,a**1.2)}function Up(e){return e.x*.2126+e.y*.7152+e.z*.0722}function Wp(e,t,n,r){let i=Math.sin(n)*Math.sin(t)+Math.cos(n)*Math.cos(t)*Math.cos(e),a=Math.asin(tp(i,-1,1)),o=Math.atan2(-Math.cos(t)*Math.sin(e),Math.sin(t)*Math.cos(n)-Math.cos(t)*Math.sin(n)*Math.cos(e)),s=Math.cos(a);r.set(Math.sin(o)*s,Math.sin(a),-Math.cos(o)*s)}var Gp=()=>({value:null}),$={uTime:{value:0},uCamPos:{value:new W},uSunDir:{value:new W(0,1,0)},uMoonDir:{value:new W(0,-1,0)},uSunLight:{value:new W(1,1,1)},uMoonLight:{value:new W},uSunBeam:{value:new W(1,1,1)},uMoonBeam:{value:new W(1,1,1)},uKeyDir:{value:new W(0,1,0)},uKeyLight:{value:new W(1,1,1)},uNight:{value:0},uSkyDome:Gp(),uEnvPano:Gp(),uCloudPano:Gp(),uCloudPanoB:Gp(),uCloudMix:{value:1},uWeatherMap:Gp(),uFog:{value:new q(1e-4,0,0,0)},uFogTint:{value:new W(1,1,1)},uWind:{value:new q(0,0,8,0)},uCloudShadow:{value:new q(0,0,0,0)},uFlash:{value:new q(0,.3,-1,0)},uResolution:{value:new U(1,1)},uSceneColor:Gp(),uSceneDepth:Gp(),uDepthNear:Gp(),uNearAbove:Gp(),uMirror:Gp(),uMirrorHit:Gp(),uMirrorCell:{value:4},uMirrorSrc:Gp(),uNearPyr:Gp(),uNearPyrLay:{value:new U(1,32)},uNearFar:{value:new U(.3,2e5)},uRayY:{value:new W(0,1,0)},uAtmMie:{value:1},uAtmMieG:{value:.8},uExposure:{value:1},uWet:{value:0},uLandShade:Gp(),uLandHeight:Gp(),uLandRect:{value:new q(0,0,0,0)},uGroundShade:Gp(),uGroundMat:{value:new J},uGroundA:{value:new q(0,0,0,1)},uGroundB:{value:new q(0,1,0,0)},uGroundC:{value:new q(0,0,0,0)},uSeaVeil:{value:new q(.055,2,0,0)},shadowTight:{value:0}},Kp=`
uniform sampler2D uNearPyr;
uniform vec2 uNearPyrLay;
ivec2 nearPyrAt(int k) {
  int hp = int(uNearPyrLay.y);
  return k == 0 ? ivec2(0) : ivec2(int(uNearPyrLay.x), hp - (hp >> (k - 1)));
}
`,qp=`
uniform vec2 uNearFar;
float linearDepth(float d) {
  float n = uNearFar.x, f = uNearFar.y;
  #ifdef DEPTH_REVERSED
    return n * f / (d * (f - n) + n);
  #else
    return n * f / (f - d * (f - n));
  #endif
}
`,Jp=`
${Hf}
uniform sampler2D uEnvPano;
uniform vec4 uFog;
uniform vec3 uFogTint;
vec3 aerialFogColor(vec3 dir, float lod) {
  vec3 hd = normalize(vec3(dir.x, max(dir.y, 0.0) * 0.6 + 0.015, dir.z));
  return textureLod(uEnvPano, domeUv(hd), lod).rgb * uFogTint;
}
// Optical depth between the eye and a point: three layers of air.
//   the clear air itself, thinning with height over 900 m (uFog.x, per meter);
//   weather fog, hugging the water (uFog.y);
//   and the sea's own haze (uFog.z): salt and water in the lowest few hundred meters. It is what sets one headland
//   behind another. It begins beyond the ship and her neighbors (uFog.w: nearer with a low sun or in thick air,
//   well out on a fair day, when a shore a mile off still has its greens), comes in over some miles and then levels
//   off, so a near shore keeps its color, the next stands paler behind it and the one behind that paler again,
//   while a high island far down the horizon still shows as a shape. Summits stand up out of it.
float aerialDepth(float d, float dy, float eyeY) {
  float y0 = max(eyeY, 0.0);
  float hf = 1.0 / 900.0, hf2 = 1.0 / 120.0, hf3 = 1.0 / 260.0;
  float flat1 = abs(dy) > 1e-4 ? (1.0 - exp(-d * dy * hf)) / (dy * hf) : d;
  float flat2 = abs(dy) > 1e-4 ? (1.0 - exp(-d * dy * hf2)) / (dy * hf2) : d;
  float flat3 = abs(dy) > 1e-4 ? (1.0 - exp(-d * dy * hf3)) / (dy * hf3) : d;
  float veil = exp(-y0 * hf3) * clamp(flat3 / max(d, 1.0), 0.0, 1.0);
  return uFog.x * max(exp(-y0 * hf) * flat1, 0.0)
    + uFog.y * 0.0046 * max(exp(-y0 * hf2) * flat2, 0.0)
    + uFog.z * veil * (1.0 - exp(-max(d - uFog.w, 0.0) / (1450.0 + 0.78 * uFog.w)));
}
// The light the air itself sends back over that distance. All the way to the horizon it is the horizon's own; a mile
// of it is thinner and bluer, so land in the middle distance stands dark against the sky and not level with it.
// (Weather fog is the same gray at any range.)
vec3 aerialLight(vec3 dir, float d) {
  vec3 near = mix(vec3(0.5, 0.64, 0.82), vec3(1.0), smoothstep(150.0, 5200.0, d));
  return aerialFogColor(dir, 1.5 + 3.0 * uFog.y) * mix(near, vec3(1.0), clamp(uFog.y * 2.2, 0.0, 1.0));
}
// Returns transmittance in .a and in-scatter in .rgb.
vec4 aerialPerspective(vec3 world, vec3 cam) {
  vec3 v = world - cam;
  float d = length(v);
  vec3 dir = v / max(d, 1e-3);
  vec3 T = exp(-aerialDepth(d, dir.y, cam.y) * vec3(0.72, 1.0, 1.55));
  return vec4(aerialLight(dir, d) * (1.0 - T), dot(T, vec3(0.333)));
}
vec3 applyAerial(vec3 color, vec3 world, vec3 cam) {
  vec3 v = world - cam;
  float d = length(v);
  vec3 dir = v / max(d, 1e-3);
  vec3 T = exp(-aerialDepth(d, dir.y, cam.y) * vec3(0.72, 1.0, 1.55));
  return color * T + aerialLight(dir, d) * (1.0 - T);
}
`,Yp=.0105,Xp=.0125,Zp=`
${Hf}
uniform sampler2D uSkyDome;
uniform sampler2D uCloudPano;
uniform sampler2D uCloudPanoB;
uniform float uCloudMix;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform float uNight;
uniform float uTime;
uniform vec4 uFlash;

vec4 cloudAt(vec3 d) {
  if (d.y <= 0.0) return vec4(0.0, 0.0, 0.0, 1.0);
  vec2 uv = domeUv(d);
  uv.y = (uv.y - 0.5) * 2.0;
  vec4 c = mix(textureLod(uCloudPano, uv, 0.0), textureLod(uCloudPanoB, uv, 0.0), uCloudMix);
  // Lightning lights the cloud from inside, strongest around the strike's bearing.
  // sheet lightning: a glow in the cloud around the bolt, falling away across the sky
  float fl = uFlash.w * (0.06 + 0.94 * pow(max(dot(d, normalize(uFlash.xyz)), 0.0), 5.0));
  c.rgb += (1.0 - c.a) * fl * vec3(0.75, 0.85, 1.0) * 6.0;
  return c;
}
`,Qp=`
precision highp float;
in vec3 position;
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform float uFarZ;
out vec3 vDir;
void main() {
  vec4 v = uProjInv * vec4(position.xy, 1.0, 1.0);
  vDir = mat3(uCamWorld) * (v.xyz / v.w);
  gl_Position = vec4(position.xy, uFarZ, 1.0);
}`,$p=`
precision highp float;
precision highp sampler2D;
${Zp}
uniform vec3 uSunDisc;     // radiance of the solar disc
uniform vec3 uMoonDisc;
in vec3 vDir;
out vec4 outColor;

float vnoise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n = mix(mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), f.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), f.x), f.y),
                mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), f.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  return n;
}
float fbm3(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return s;
}

uniform float uStarGain;   // the stars against the low exposure a night is taken at
uniform float uStarTurn;   // how far the sky has turned about the pole (radians): the stars keep the clock
uniform float uHaze;

// One class of star. The sky is ruled into cells on the six faces of a cube round the eye, finer for fainter
// stars, and a cell may hold one star, anywhere in it. px is how much sky one pixel covers: a star is a point,
// and is drawn as the lens draws a point, a soft dot a pixel or so across whatever it is seen through, so it
// neither crawls as the eye turns nor grows under a spyglass.
vec3 starClass(vec3 d, float cells, float chance, float px, float crowd, float seed, float lo, float hi, float sharp) {
  vec3 a = abs(d);
  vec2 st; float fid; vec3 ax;
  if (a.x >= a.y && a.x >= a.z) { st = d.yz / a.x; fid = d.x > 0.0 ? 0.0 : 1.0; ax = vec3(sign(d.x), 0.0, 0.0); }
  else if (a.y >= a.z) { st = d.xz / a.y; fid = d.y > 0.0 ? 2.0 : 3.0; ax = vec3(0.0, sign(d.y), 0.0); }
  else { st = d.xy / a.z; fid = d.z > 0.0 ? 4.0 : 5.0; ax = vec3(0.0, 0.0, sign(d.z)); }
  vec2 ip = floor(st * cells);
  vec3 h = hash33(vec3(ip, fid * 13.0 + seed));
  vec3 h2 = hash33(vec3(ip * 1.7 + 3.1, fid * 5.0 + seed + 41.0));
  vec2 c = (ip + 0.18 + 0.64 * h.xy) / cells;
  vec3 sd = fid < 1.5 ? vec3(ax.x, c.x, c.y) : fid < 3.5 ? vec3(c.x, ax.y, c.y) : vec3(c.x, c.y, ax.z);
  sd = normalize(sd);
  // (cells toward the corners of a face cover less sky: fewer of them are given a star, so the sky is evenly sown)
  float sown = step(h.z, chance * crowd * pow(1.0 + dot(c, c), -1.5));
  if (sown < 0.5) return vec3(0.0);
  float r = length(d - sd);
  float sig = 0.55 * px;
  float dot_ = exp(-r * r / (2.0 * sig * sig));
  // many faint, few bright: brightness falls away as a power of the draw
  float mag = mix(lo, hi, pow(h2.x, sharp));
  // colour by temperature: most near white, some blue-white, a few orange
  vec3 tint = h2.y < 0.14 ? mix(vec3(1.0, 0.62, 0.36), vec3(1.0, 0.82, 0.62), h2.y / 0.14)
            : h2.y < 0.7 ? mix(vec3(1.0, 0.9, 0.78), vec3(0.96, 0.97, 1.0), (h2.y - 0.14) / 0.56)
            : mix(vec3(0.9, 0.94, 1.0), vec3(0.68, 0.8, 1.0), (h2.y - 0.7) / 0.3);
  // the air makes them tremble, most near the horizon where there is most of it, and breaks their colour up there
  float low = 1.0 - smoothstep(0.08, 0.75, d.y);
  float t1 = sin(uTime * (5.0 + 9.0 * h2.z) + h.x * 50.0) * sin(uTime * (2.3 + 3.0 * h.y) + h2.z * 31.0);
  float tw = 1.0 + (0.07 + 0.5 * low) * t1;
  tint *= 1.0 + low * 0.35 * vec3(sin(uTime * 7.0 + h.x * 20.0), sin(uTime * 8.3 + h.y * 20.0), sin(uTime * 9.1 + h.z * 20.0));
  return tint * (mag * dot_ * tw);
}

vec3 stars(vec3 d) {
  // The celestial sphere turns about the pole with the hours.
  float ca = cos(uStarTurn), sa = sin(uStarTurn);
  vec3 axis = normalize(vec3(0.0, 0.36, -0.93));
  vec3 e = d;                                   // where this is in the sky as it stands now (for the horizon's effects)
  d = d * ca + cross(axis, d) * sa + axis * dot(axis, d) * (1.0 - ca);
  float px = max(length(dFdx(vDir)), length(dFdy(vDir))) / max(length(vDir), 1e-4);
  // The Milky Way: the plane of the galaxy seen edge on. Unresolved stars make its glow, brightest and broadest
  // toward the centre, split along its length by lanes of dust; and the stars that can be told apart crowd toward it.
  vec3 gn = normalize(vec3(0.55, 0.25, 0.8));
  vec3 gc = normalize(cross(gn, vec3(0.3, 1.0, -0.2)));           // toward the galaxy's centre
  float lat = dot(d, gn);
  float toward = 0.5 + 0.5 * dot(d, gc);
  float width = mix(0.085, 0.2, toward * toward);
  float band = exp(-lat * lat / (2.0 * width * width));
  float clump = fbm3(d * 5.0 + 2.0);
  float fine = fbm3(d * 23.0 + 9.0);
  float lane = smoothstep(0.42, 0.62, fbm3(d * vec3(6.0, 6.0, 6.0) + gn * lat * 22.0 + 31.0)) * exp(-lat * lat / (2.0 * 0.05 * 0.05));
  float glow = band * (0.25 + 0.75 * toward) * (0.35 + 1.1 * clump * clump) * (0.6 + 0.8 * fine) * (1.0 - 0.75 * lane);
  float crowd = 1.0 + 3.2 * band * (1.0 - 0.6 * lane);

  vec3 col = starClass(d, 14.0, 0.42, px, 1.0, 1.0, 0.9, 6.5, 3.8)                  // the few bright ones a navigator knows by name
           + starClass(d, 46.0, 0.3, px, 0.5 + 0.5 * crowd, 2.0, 0.14, 0.95, 2.8)    // the rest of the naked-eye sky
           + starClass(d, 120.0, 0.34, px, crowd, 3.0, 0.02, 0.15, 2.2)              // the dust of faint ones a dark night at sea shows
           + starClass(d, 260.0, 0.3, px, crowd * crowd * 0.5, 4.0, 0.007, 0.04, 1.6);
  col += glow * vec3(0.78, 0.84, 1.0) * mix(vec3(1.0), vec3(1.25, 1.05, 0.8), toward * toward * band) * 0.02;
  // (thick air: haze takes the faint ones first)
  col *= 1.0 / (1.0 + 0.12 * max(uHaze - 1.5, 0.0));
  return col * 0.0165 * uStarGain * mix(0.55, 1.0, smoothstep(0.0, 0.5, e.y));
}

void main() {
  vec3 d = normalize(vDir);
  vec3 col = textureLod(uSkyDome, domeUv(d), 0.0).rgb;

  float above = smoothstep(-0.012, 0.004, d.y);
  // stars fade in with the night and out toward the hazy horizon
  if (uNight > 0.05 && d.y > -0.02) {
    float ext = exp(-0.25 / max(d.y + 0.03, 0.02));
    col += stars(d) * uNight * uNight * ext;
  }

  // Cloud in front of a disc hides it far more than it dims the sky behind: the direct beam is lost
  // to scattering long before the cloud looks opaque. Thin cirrus still lets the disc through.
  vec4 c = cloudAt(d);
  float beam = pow(c.a, 7.0);

  // moon: a lit sphere with the right phase
  float mc = dot(d, uMoonDir);
  float sinR = ${Xp.toFixed(5)};
  if (mc > 0.999) {
    vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), uMoonDir));
    vec3 up = cross(uMoonDir, right);
    vec2 q = vec2(dot(d, right), dot(d, up)) / sinR;
    float r2 = dot(q, q);
    if (r2 < 1.0) {
      float z = sqrt(1.0 - r2);
      vec3 n = normalize(q.x * right + q.y * up - z * uMoonDir);
      float lit = smoothstep(-0.02, 0.22, dot(n, uSunDir));
      // maria and highlands
      vec3 mp = vec3(q, z) * 2.2;
      float maria = smoothstep(0.42, 0.62, fbm3(mp + 4.0));
      float craters = fbm3(mp * 5.0);
      float albedo = mix(1.0, 0.52, maria) * (0.86 + 0.28 * craters);
      float limb = 0.82 + 0.18 * z;
      float edge = smoothstep(1.0, 0.94, r2);
      // earthshine: the dark limb is faintly there, so a crescent still reads as part of a ball
      vec3 moon = uMoonDisc * (albedo * limb * lit + 0.03);
      // added to the sky in front of it, as light is: by day the dark limb is simply blue sky and
      // the lit part a pale ghost; by night (a black sky) this is the whole disc
      col += moon * edge * above * mix(beam, 1.0, 0.04);
    }
  }

  // sun: limb-darkened disc
  float sc = dot(d, uSunDir);
  float sR = ${Yp.toFixed(5)};
  float ang = acos(clamp(sc, -1.0, 1.0));
  if (ang < sR * 1.2) {
    float mu = sqrt(max(1.0 - (ang * ang) / (sR * sR), 0.0));
    float disc = smoothstep(sR, sR * 0.9, ang);
    col += uSunDisc * disc * (0.45 + 0.55 * mu) * above * beam;
  }

  col = col * c.a + c.rgb;
  outColor = vec4(min(col, vec3(60000.0)), 1.0);
}`,em=`
${Zp}
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 d = domeDir(vUv);
  d.y = abs(d.y);
  vec4 dome = textureLod(uSkyDome, domeUv(d), 0.0);
  vec4 c = cloudAt(d);
  // (alpha carries what the dome took out of the sky as it is seen, where the cloud lets it through: meter.ts)
  outColor = vec4(dome.rgb * c.a + c.rgb, dome.a * c.a);
}`,tm=class{mesh;envPano;envPass;uniforms;constructor(e){let n={uSkyDome:$.uSkyDome,uCloudPano:$.uCloudPano,uCloudPanoB:$.uCloudPanoB,uCloudMix:$.uCloudMix,uSunDir:$.uSunDir,uMoonDir:$.uMoonDir,uNight:$.uNight,uTime:$.uTime,uFlash:$.uFlash,uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG,uSunDisc:{value:new W},uMoonDisc:{value:new W},uProjInv:{value:new J},uCamWorld:{value:new J},uFarZ:{value:e?0:.9999999},uStarTurn:{value:0},uStarGain:{value:1},uHaze:$.uAtmMie};this.uniforms=n;let r=new Vr;r.setAttribute(`position`,new Er(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new Ss({glslVersion:Ze,vertexShader:Qp,fragmentShader:$p,uniforms:n,depthTest:!0,depthWrite:!1});this.mesh=new ji(r,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e3,this.mesh.name=`sky`,this.envPano=Pf(512,256,{mips:!0,wrapS:t}),this.envPass=new Nf(em,n)}update(e,t,n){let r=this.uniforms;r.uStarTurn.value=((t.day+t.hour/24)*1.00274%1+1)%1*Math.PI*2,r.uStarGain.value=3,r.uProjInv.value.copy(n.projectionMatrixInverse),r.uCamWorld.value.copy(n.matrixWorld);let i=Math.PI*Yp*Yp;r.uSunDisc.value.copy(t.sunLight).multiplyScalar(.085/i).multiply(t.sunBeam),r.uMoonDisc.value.set(1,.97,.9).multiplyScalar((.55+1*t.night)/Math.max(t.exposure,.05)).multiply(t.moonBeam),this.envPass.render(e,this.envPano)}};function nm(e){return Math.max(3,Math.round(e/1.15))}var rm=new W,im=new J,am=new sa,om=new rr,sm=new q,cm=new J;function lm(e,t,n){let{x:r,y:i,z:a,w:o}=t;return cm.set(2/(a-r),0,0,-(r+a)/(a-r),0,2/(o-i),0,-(o+i)/(o-i),0,0,1,0,0,0,0,1),cm.multiply(e.projectionMatrix).multiply(e.matrixWorldInverse),n.setFromProjectionMatrix(cm,e.coordinateSystem,e.reversedDepth)}function um(e){let{min:t,max:n}=om,r=1,i=1,a=-1,o=-1;e.set(-1,-1,1,1);for(let e=0;e<8;e++){let s=sm.set(e&1?t.x:n.x,e&2?t.y:n.y,e&4?t.z:n.z,1).applyMatrix4(im);if(s.w<=.001)return;let c=s.x/s.w,l=s.y/s.w;r=Math.min(r,c),i=Math.min(i,l),a=Math.max(a,c),o=Math.max(o,l)}a>r&&o>i&&e.set(Math.max(-1,r),Math.max(-1,i),Math.min(1,a),Math.min(1,o))}function dm(e,t,n){let{group:r,dims:i,floor:a,below:o}=e,{width:s,z0:c,z1:l,sill:u,head:d}=i;r.updateWorldMatrix(!0,!1),im.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(r.matrixWorld),am.setFromProjectionMatrix(im,t.coordinateSystem,t.reversedDepth);let f=s*.5+.14;if(om.min.set(-f,a+u-.14,l-.12),om.max.set(f,a+d+.14,l+.12),!am.intersectsBox(om))return!1;if(n&&um(n),o&&(r.worldToLocal(rm.setFromMatrixPosition(t.matrixWorld)),rm.z<c)){let e=(c-rm.z)/(l-rm.z),t=rm.x*(1-e),n=f*e;if(t+n<o.rail-.14||t-n>o.stair+o.halfStair+.14||rm.y+e*(om.max.y-rm.y)<a-.14||(om.min.set(o.rail-.14,a-.14,c-.14),om.max.set(o.stair+o.halfStair+.14,a+i.height+.14,c+.14),!am.intersectsBox(om)))return!1}return!0}var fm=class extends Nn{intensity;distance;decay;color;constructor(e,t,n,r){super(),this.intensity=t,this.distance=n,this.decay=r,this.color=new Y(e)}},pm=7,mm=new W,hm={y:0,sx:0,sz:0},gm={uBelow:{value:0},uStern:{value:new J},uPane:{value:new W(0,0,1)},uSwell:{value:new W},uLightAt:{value:Array.from({length:pm},()=>new q)},uLightPower:{value:Array.from({length:pm},()=>new q)}};function _m(e,t){let n=gm;if(n.uBelow.value=e?Math.min(pm,e.lights.length):0,!e)return;let r=e.lights;for(let e=0;e<n.uBelow.value;e++){let t=r[e],i=t.intensity,a=t.color;t.getWorldPosition(mm),n.uLightAt.value[e].set(mm.x,mm.y,mm.z,t.distance),n.uLightPower.value[e].set(i*a.r,i*a.g,i*a.b,t.decay)}if(!e.below)return;let{width:i,z1:a,sill:o,head:s}=e.dims,c=e.group.matrixWorld,l=n.uStern.value.copy(c).invert();l.elements[13]-=e.floor+(o+s)*.5,l.elements[14]-=a,n.uPane.value.set(i*.5,(s-o)*.5,i/nm(i)),e.windowLight.intensity&&(mm.set(0,0,a+7.2).applyMatrix4(c),t.heightAndSlope(mm.x,mm.z,1.65,hm),n.uSwell.value.set(-hm.sx,1,-hm.sz).transformDirection(l))}var vm=`
#ifdef SW_CABIN
attribute vec4 aRoom;
varying vec4 vLampA;
varying vec4 vLampB;
#endif
`,ym=`
#ifdef SW_CABIN
  vLampA=1.-floor(aRoom*(1./16.))*(1./15.);
  vLampB=1.-mod(aRoom,16.)*(1./15.);
#endif
`,bm=`
#ifdef SW_CABIN
  float contactCabin=saturate(1.-vLampB.w);
  reflectedLight.indirectDiffuse *= 1.-vec3(.74,.84,.9)*contactCabin;
  reflectedLight.indirectSpecular *= 1.-.65*contactCabin;
  reflectedLight.directDiffuse *= 1.-.32*contactCabin;
  reflectedLight.directSpecular *= 1.-.16*contactCabin;
#endif
`,xm=`
#ifdef SW_CABIN
varying vec4 vLampA;
varying vec4 vLampB;
uniform mat4 uStern;
uniform vec3 uPane, uSwell;
#endif
uniform int uBelow;
uniform vec4 uLightAt[${pm}],uLightPower[${pm}];
`,Sm=`
#if defined( RE_Direct )
for (int nRoom=0;nRoom<${pm};nRoom++) {
  if(nRoom>=uBelow)break;
  vec4 atRoom=uLightAt[nRoom];
  vec3 armRoom=atRoom.xyz-vSwWorld;
  float rangeRoom=length(armRoom);
  if(rangeRoom>=atRoom.w)continue;
  vec4 powerRoom=uLightPower[nRoom];
  directLight.direction=normalize(mat3(viewMatrix)*armRoom);
  directLight.color=powerRoom.rgb*getDistanceAttenuation(rangeRoom,atRoom.w,powerRoom.w);
  #ifdef SW_CABIN
    float openRoom=nRoom==0?vLampA.x:nRoom==1?vLampB.x:nRoom==2?vLampA.y:nRoom==3?vLampB.y:
                   nRoom==4?vLampA.z:nRoom==5?vLampB.z:vLampA.w;
    // The light also reaches the back of a post after reflecting off
    // nearby walls. The window is a much broader source than a flame.
    vec3 spillRoom=nRoom==1?vec3(.32,.29,.258):vec3(.226,.174,.121);
    directLight.color*=mix(spillRoom,vec3(1.),openRoom);
  #endif
  #if defined(RE_IndirectDiffuse) && defined(SW_CABIN)
    // Light scattered back by a broad panel of wood has lost its hard
    // edge and some blue. A finite patch avoids a hot point directly
    // above the flame. Keep the return local to the lamp's own bay.
    float patchRoom=1.-rangeRoom*rangeRoom/(atRoom.w*atRoom.w);
    float bounceRoom=(.064+.105*uNight)*patchRoom*patchRoom/(1.+.371*rangeRoom*rangeRoom);
    irradiance+=powerRoom.rgb*bounceRoom*vec3(1.,.914,.779)*(.71+.29*openRoom);
  #endif
  directLight.visible=true;
  RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#endif
#if defined(RE_IndirectDiffuse) && defined(SW_CABIN)
// A sheet of sky reflected up through the lights. Project back to the
// glass so the sash, frames and curtains interrupt it as the ship heels.
if(uBelow>2 && uNight<1.) {
  vec3 p=(uStern*vec4(vSwWorld,1.)).xyz;
  float d=-p.z;
  if(p.y>-.56 && d>.04 && d<6.) {
    vec3 sun=mat3(uStern)*uSunDir;
    vec2 slope=vec2(.15*sun.x,-.217)+clamp(uSwell.xz,vec2(-.16),vec2(.16))*vec2(.71,.44);
    vec2 pane=p.xy+d*slope;
    float blur=.043+.084*d;
    vec2 edge=uPane.xy-abs(pane)-vec2(.435+.36*abs(pane.y),.032);
    float light=smoothstep(-blur,blur,min(edge.x,edge.y));
    if(light>0.) {
      float bar=abs(mod(pane.x+uPane.x,uPane.z)-.5*uPane.z);
      float jamb=.5*uPane.z-bar;
      float shadow=.74*(1.-smoothstep(.023,.051+blur,jamb))
                  +.36*(1.-smoothstep(.008,.024+blur,min(bar,abs(pane.y))));
      vec3 n=mat3(uStern)*(geometryNormal*mat3(viewMatrix));
      float face=.115+.085*max(-n.y,0.)+max(dot(n,vec3(slope,1.)),0.);
      vec2 q=vec2(pane.x,d+.7*p.y);
      float t=uTime*.83;
      float a=sin(dot(q,vec2(4.8,9.1))-t+.83*sin(5.1*q.x+t));
      float b=sin(dot(q,vec2(-7.,14.2))+1.28*t+a);
      float bands=.47+.33*a+.2*b;
      float gain=(.43+1.6*bands*bands)*(.68+.32*sun.z);
      float returnRoom=light*face*gain*(1.-shadow/(1.+d*.37))*(.32+.68*vLampB.x);
      vec3 waterRoom=uLightPower[1].rgb*returnRoom;
      irradiance+=waterRoom*vec3(.211,.291,.353);
      // A little of the wide sky source reflects off the varnish.
      // Keep the highlight broad and let the wood grain break it up.
      float sheenRoom=1.-.52*max(dot(geometryNormal,geometryViewDir),0.);
      reflectedLight.indirectSpecular+=waterRoom*vec3(.014,.023,.027)*sheenRoom;
    }
  }
}
#endif
`,Cm=`
${qp}
uniform highp sampler2D uSceneDepth;
out vec4 outColor;
void main(){
  ivec2 at=min(ivec2(gl_FragCoord.xy)*2,textureSize(uSceneDepth,0)-1);
  outColor=vec4(linearDepth(texelFetch(uSceneDepth,at,0).r),0.,0.,1.);
}`,wm=`
uniform highp sampler2D uDistance;
out vec4 outColor;
void main(){
  ivec2 at=min(ivec2(gl_FragCoord.xy)*4,textureSize(uDistance,0)-1);
  outColor=vec4(texelFetch(uDistance,at,0).r,0.,0.,1.);
}`,Tm=`
${If}
${qp}
uniform highp sampler2D uSceneDepth;
uniform highp sampler2D uDistance;
uniform highp sampler2D uFar;
uniform vec4 uProj;
in vec2 vUv;
out vec4 outColor;

vec3 viewAt(vec2 uv) {
  float h = texelFetch(uDistance,ivec2(uv*vec2(textureSize(uSceneDepth,0))*.5),0).r;
  return vec3((uv*2.-1.+uProj.zw)*uProj.xy,-1.) * h;
}
vec3 tangent(vec3 p, vec2 at, vec2 px){
  vec3 l = p-viewAt(at-px), r = viewAt(at+px)-p;
  return abs(l.z)<abs(r.z)?l:r;
}

void main(){
  vec2 dim = vec2(textureSize(uSceneDepth,0));
  ivec2 here=ivec2(gl_FragCoord.xy), last=textureSize(uDistance,0)-1;
  float d = texelFetch(uDistance,here,0).r;
  if(d>21.) {outColor=vec4(0.,22.,0.,1.);return;}
  vec2 uv = (vec2(here*2)+.5)/dim;
  vec3 p = vec3((uv*2.-1.+uProj.zw)*uProj.xy,-1.)*d;
  vec2 px = 2./dim;
  vec3 dx=tangent(p,uv,vec2(px.x,0.));
  vec3 dy=tangent(p,uv,vec2(0.,px.y));
  vec3 n=cross(dx,dy);
  n *= inversesqrt(max(dot(n,n),1.e-21));
  float radius = min(.542, d*.297);
  float ray = radius*.5/(d*uProj.y);
  float limit=radius*radius;
  float jitter = ign(gl_FragCoord.xy);
  float phase = 6.2831853*jitter;
  vec2 axis = vec2(cos(phase),sin(phase));
  // A spiral packed near the contact edge. The radius is in metres.
  vec2 meters=vec2(dim.y/dim.x,1.)*ray;
  float sum=0.;
  const int N=12;
  vec2 half2=dim*.5, eighth=dim*.125;
  ivec2 lastFar=textureSize(uFar,0)-1;
  for(int i=0;i<N;i++) {
    float a=(float(i)+.22+.66*fract(jitter*4.37))/float(N);
    vec2 to=uv+axis*(px*1.1+meters*a*a);
    axis=mat2(-.7373689,.6754903,-.6754903,-.7373689)*axis;
    if(any(lessThan(to,vec2(0.))) || any(greaterThanEqual(to,vec2(1.))))continue;
    vec2 target; float away;
    if(i<4){
      ivec2 cell=min(ivec2(to*half2),last);
      target=(vec2(cell*2)+.5)/dim; away=texelFetch(uDistance,cell,0).r;
    }else{
      ivec2 cell=min(ivec2(to*eighth),lastFar);
      target=(vec2(cell*8)+.5)/dim; away=texelFetch(uFar,cell,0).r;
    }
    vec3 v=vec3((target*2.-1.+uProj.zw)*uProj.xy,-1.)*away-p;
    float len2=dot(v,v);
    float cone=max(dot(n,v)*inversesqrt(max(1.e-9,len2))-.087,0.);
    float fade=clamp(1.-len2/limit,0.,1.);
    sum+=cone*fade*fade;
  }
  outColor=vec4(sum/float(N)*(1.-smoothstep(11.,21.,d)),d,0.,1.);
}`,Em=`
${qp}
uniform highp sampler2D uSceneDepth;
uniform highp sampler2D uContact;
uniform float uOcclusion;

float accessAt(vec2 uv,float d) {
  if(uOcclusion<.001)return 1.;
  if(d>21.)return 1.;
  vec2 size=vec2(textureSize(uContact,0));
  vec2 at=uv*size-.5;
  vec2 base=floor(at+.5);
  float inv=1./(.004+.019*d);
  float light=0.,den=.007;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 p=base+vec2(i,j);
    vec2 t=texture(uContact,(p+.5)/size).rg;
    vec2 delta=at-p;
    float dz=(t.y-d)*inv;
    float weight=exp2(-.592*dot(delta,delta)-dz*dz);
    light+=weight*t.x;
    den+=weight;
  }
  return max(.202,exp2(-uOcclusion*light/den));
}`,Dm=class{u={uSceneDepth:$.uSceneDepth,uNearFar:$.uNearFar,uProj:{value:new q},uDistance:{value:null},uFar:{value:null}};pass;measure;thin=new Nf(wm,{uDistance:this.u.uDistance});buffer;distance;far;constructor(e){let t=e?{DEPTH_REVERSED:1}:{};this.measure=new Nf(Cm,this.u,{defines:t}),this.pass=new Nf(Tm,this.u,{defines:{...t}})}render(e,t,n,r){return this.buffer||=Pf(1,1,{format:j,filter:i}),this.distance??=Pf(1,1,{format:k,type:_,filter:i}),this.far??=Pf(1,1,{format:k,type:_,filter:i}),this.buffer.setSize(Math.ceil(t*.5),Math.ceil(n*.5)),this.distance.setSize(Math.ceil(t*.5),Math.ceil(n*.5)),this.far.setSize(Math.ceil(t*.125),Math.ceil(n*.125)),this.u.uProj.value.copy(r),this.u.uDistance.value=this.u.uFar.value=null,this.measure.render(e,this.distance),this.u.uDistance.value=this.distance.texture,this.thin.render(e,this.far),this.u.uFar.value=this.far.texture,this.pass.render(e,this.buffer),this.buffer.texture}},Om=320,km=.03,Am=`
uniform sampler2D uPrev;
uniform float uDt;
uniform float uAspect;
in vec2 vUv;
out vec4 outColor;
float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  float h = texture(uPrev, vUv).r;
  // A film of water on glass does not dry evenly: it draws up into beads (wherever the glass happens to hold
  // it: a pattern fixed to the lens) and the film between them goes first.
  vec2 p = vUv * vec2(uAspect, 1.0);
  float hold = smoothstep(0.5, 0.78, vn(p * 150.0) * 0.6 + vn(p * 61.0 + 7.0) * 0.4);
  float rate = mix(3.4, 0.42, hold);
  h = h * exp(-uDt * rate) - uDt * mix(0.05, 0.004, hold);
  outColor = vec4(max(h, 0.0), 0.0, 0.0, 1.0);
}`,jm=`
precision highp float;
in vec3 position;      // x, y on the glass (0..aspect across, 0..1 up), z radius; all in screen heights
in vec3 aMove;         // velocity (screen heights a second) and how far through its landing it is (0..1)
uniform float uAspect;
uniform float uPixels;  // height of the map in pixels
out vec3 vMove;
out float vStretch;
out float vRad;
void main() {
  float speed = length(aMove.xy);
  // a running drop draws out a tail behind it
  vStretch = 1.0 + min(speed * 2.6, 1.3);
  // just landed, it is a wide thin splash that pulls up into a bead
  float land = aMove.z;
  float wide = mix(1.9, 1.0, land * land * (3.0 - 2.0 * land));
  vRad = position.z;
  vMove = vec3(aMove.xy / max(speed, 1e-4), wide);
  gl_Position = vec4(position.x / uAspect * 2.0 - 1.0, position.y * 2.0 - 1.0, 0.0, 1.0);
  gl_PointSize = max(2.0, 2.0 * position.z * uPixels * vStretch * wide + 2.0);
}`,Mm=`
precision highp float;
in vec3 vMove;
in float vStretch;
in float vRad;
out vec4 outColor;
void main() {
  // in units of the drop's radius, y up
  vec2 q = (gl_PointCoord - 0.5) * vec2(2.0, -2.0) * vStretch * vMove.z;
  float along = dot(q, vMove.xy);
  vec2 perp = q - along * vMove.xy;
  // behind the way it is going the dome is drawn out and tapers; ahead it is round
  float back = max(-along, 0.0);
  float a2 = along > 0.0 ? along : along / vStretch;
  float pinch = 1.0 + back * 0.55;
  float rho = length(vec2(length(perp) * pinch, a2)) / vMove.z;
  if (rho >= 1.0) discard;
  // a dome: steep at its rim, flat on top (flatter still while it is a splash)
  float h = sqrt(1.0 - rho * rho) / (vMove.z * vMove.z);
  outColor = vec4(h * vRad / ${km.toFixed(3)}, 0.0, 0.0, 1.0);
}`,Nm=class{drops=[];a=null;b=null;dry;dryU={uPrev:{value:null},uDt:{value:0},uAspect:{value:1}};scene=new Hn;cam=new vc;points;pos;move;mat;w=0;h=0;spawnDebt=0;mistDebt=0;wet=!1;dryFor=99;constructor(){this.dry=new Nf(Am,this.dryU);let e=new Vr;this.pos=new Er(new Float32Array(1440),3).setUsage(Xe),this.move=new Er(new Float32Array(1440),3).setUsage(Xe),e.setAttribute(`position`,this.pos),e.setAttribute(`aMove`,this.move),e.boundingSphere=new Nr(new W,1e6),this.mat=new Ss({glslVersion:Ze,vertexShader:jm,fragmentShader:Mm,uniforms:{uAspect:{value:1},uPixels:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201}),this.points=new ka(e,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.cam._reversedDepth=!0,this.cam.updateProjectionMatrix=()=>{},this.cam.matrixAutoUpdate=!1,this.cam.matrixWorldAutoUpdate=!1,this.scene.matrixAutoUpdate=!1}resize(e,t){let n=Math.max(2,e>>1),r=Math.max(2,t>>1);(n!==this.w||r!==this.h)&&(this.w=n,this.h=r,this.a?.dispose(),this.b?.dispose(),this.a=Pf(n,r,{format:k}),this.b=Pf(n,r,{format:k}),this.dryFor=99)}get texture(){return this.a?this.a.texture:null}get texel(){return[1/Math.max(1,this.w),1/Math.max(1,this.h)]}clear(){this.drops.length=0,this.dryFor=0,this.wipe=!0}wipe=!1;update(e,t,n,r,i,a,o){if(!this.a||!this.b)return;let s=this.w/this.h,c=this.drops;t=Math.min(t,.05);let l=0;if(n>.003&&t>0){for(this.spawnDebt+=n*n*4*s*t;this.spawnDebt>=1&&c.length<Om;){--this.spawnDebt;let e=Math.random(),t=.0045+.0125*e*e;c.push({x:Math.random()*s,y:Math.random()*1.05,r:t,shown:t,vx:0,vy:0,seed:Math.random(),age:0})}this.spawnDebt>4&&(this.spawnDebt=4),this.mistDebt+=n*22*s*t,l=Math.min(150,Math.floor(this.mistDebt)),this.mistDebt-=l}if(!c.length&&l===0){if(this.dryFor+=t,this.dryFor>14&&!this.wipe){this.wet=!1;return}}else this.dryFor=0;this.wet=!0;let u=Math.hypot(r,i);for(let e=c.length-1;e>=0;e--){let l=c[e];l.age+=t,l.r+=t*n*.0011;let d=.0105+.0065*l.seed,f=Math.min(2.6,Math.max(0,(l.r-d)/d)),p=l.age*(.9+l.seed)+l.seed*71.3,m=Math.sin(p*2.1)*Math.sin(p*.83+l.seed*9)*.5+.5,h=f>0?Math.min(1,Math.max(0,(m-.28)/.3)):0,g=Math.min(1,Math.hypot(a,o)/26)*(.25+f),_=r*.62*f*h+a*.0085*g+Math.sin(p*3.7+l.seed*40)*.03*f*h*u,v=i*.62*f*h+o*.0085*g,y=1-Math.exp(-t*(5+6*l.seed));l.vx+=(_-l.vx)*y,l.vy+=(v-l.vy)*y;let b=Math.hypot(l.vx,l.vy);l.x+=l.vx*t,l.y+=l.vy*t,l.shown+=(l.r-l.shown)*(1-Math.exp(-t*11)),b>.004&&(l.r-=t*b*.014),n<.02&&(l.r-=t*9e-4),(l.r<.0032||l.y<-.06||l.y>1.12||l.x<-.06||l.x>s+.06)&&(c[e]=c[c.length-1],c.pop())}for(let e=0;e<c.length;e++){let t=c[e];for(let n=e+1;n<c.length;n++){let r=c[n],i=(t.r+r.r)*.78,a=t.x-r.x,o=t.y-r.y;if(a*a+o*o>i*i)continue;let s=t.r*t.r*t.r,l=r.r*r.r*r.r,u=s+l,d=s>=l,f=d?t:r,p=d?r:t,m=d?l:s;if(f.vx=(t.vx*s+r.vx*l)/u+(p.x-f.x)*(m/u)*6,f.vy=(t.vy*s+r.vy*l)/u+(p.y-f.y)*(m/u)*6,f.r=Math.min(.034,Math.cbrt(u)),d)c[n]=c[c.length-1],c.pop(),n--;else{c[e]=c[c.length-1],c.pop(),e--;break}}}let d=e.getRenderTarget();this.dryU.uPrev.value=this.a.texture,this.dryU.uDt.value=this.wipe?60:t,this.dryU.uAspect.value=s,this.wipe=!1,this.dry.render(e,this.b);let f=this.pos.array,p=this.move.array,m=0;for(let e of c)f[m*3]=e.x,f[m*3+1]=e.y,f[m*3+2]=e.shown,p[m*3]=e.vx,p[m*3+1]=e.vy,p[m*3+2]=Math.min(1,e.age/.16),m++;for(let e=0;e<l;e++){let e=Math.random();f[m*3]=Math.random()*s,f[m*3+1]=Math.random(),f[m*3+2]=.0014+.003*e*e*e,p[m*3]=0,p[m*3+1]=0,p[m*3+2]=1,m++}m>0&&(this.pos.clearUpdateRanges(),this.pos.addUpdateRange(0,m*3),this.pos.needsUpdate=!0,this.move.clearUpdateRanges(),this.move.addUpdateRange(0,m*3),this.move.needsUpdate=!0,this.points.geometry.setDrawRange(0,m),this.mat.uniforms.uAspect.value=s,this.mat.uniforms.uPixels.value=this.h,e.setRenderTarget(this.b),e.render(this.scene,this.cam)),e.setRenderTarget(d);let h=this.a;this.a=this.b,this.b=h}dispose(){this.a?.dispose(),this.b?.dispose(),this.dry.dispose(),this.mat.dispose(),this.points.geometry.dispose()}},Pm=km,Fm=6,Im=.4,Lm=.5,Rm=`
${If}
uniform sampler2D uSrc;
uniform vec2 uTexel;
uniform float uFirst;
in vec2 vUv;
out vec4 outColor;
vec3 tap(vec2 o) { return min(max(texture(uSrc, vUv + o * uTexel).rgb, 0.0), vec3(8000.0)); }
float karis(vec3 c) { return 1.0 / (1.0 + luma(c) * 0.25); }
void main() {
  // 13-tap filter (Jimenez, "Next Generation Post Processing in Call of Duty: Advanced Warfare").
  vec3 a = tap(vec2(-2, 2)), b = tap(vec2(0, 2)), c = tap(vec2(2, 2));
  vec3 d = tap(vec2(-2, 0)), e = tap(vec2(0, 0)), f = tap(vec2(2, 0));
  vec3 g = tap(vec2(-2, -2)), h = tap(vec2(0, -2)), i = tap(vec2(2, -2));
  vec3 j = tap(vec2(-1, 1)), k = tap(vec2(1, 1)), l = tap(vec2(-1, -1)), m = tap(vec2(1, -1));
  vec3 col;
  if (uFirst > 0.5) {
    // Partial Karis average on the first step stops single hot pixels from flickering.
    vec3 g0 = (j + k + l + m) * 0.25, g1 = (a + b + d + e) * 0.25, g2 = (b + c + e + f) * 0.25;
    vec3 g3 = (d + e + g + h) * 0.25, g4 = (e + f + h + i) * 0.25;
    float w0 = karis(g0) * 0.5, w1 = karis(g1) * 0.125, w2 = karis(g2) * 0.125, w3 = karis(g3) * 0.125, w4 = karis(g4) * 0.125;
    col = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
  } else {
    col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  }
  outColor = vec4(col, 1.0);
}`,zm=`
uniform sampler2D uSrc;    // the smaller level
uniform sampler2D uBase;   // this level's downsample
uniform vec2 uTexel;       // texel of the smaller level
uniform float uWeight;
uniform float uChroma;     // how much of its color the coarser levels being added keep (BLOOM_WIDE_CHROMA)
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 t = uTexel;
  vec3 s = texture(uSrc, vUv).rgb * 4.0;
  s += (texture(uSrc, vUv + vec2(t.x, 0)).rgb + texture(uSrc, vUv - vec2(t.x, 0)).rgb + texture(uSrc, vUv + vec2(0, t.y)).rgb + texture(uSrc, vUv - vec2(0, t.y)).rgb) * 2.0;
  s += texture(uSrc, vUv + t).rgb + texture(uSrc, vUv - t).rgb + texture(uSrc, vUv + vec2(t.x, -t.y)).rgb + texture(uSrc, vUv + vec2(-t.x, t.y)).rgb;
  s = mix(vec3(dot(s, vec3(0.2126, 0.7152, 0.0722))), s, uChroma);
  outColor = vec4(texture(uBase, vUv).rgb + s / 16.0 * uWeight, 1.0);
}`,Bm=`
${If}
${qp}
uniform sampler2D uSrc;
uniform sampler2D uSceneDepth;
uniform vec2 uSunUv;
uniform float uAspect;
uniform float uExposure;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 dir = uSunUv - vUv;
  float len = length(dir * vec2(uAspect, 1.0));
  const int STEPS = 56;
  // March at most a fixed screen distance toward the sun.
  vec2 stp = dir / float(STEPS) * min(1.0, 0.75 / max(len, 1e-3));
  vec2 p = vUv + stp * (0.5 + 0.5 * ign(gl_FragCoord.xy));
  vec3 acc = vec3(0.0);
  float w = 1.0, wsum = 0.0;
  for (int i = 0; i < STEPS; i++) {
    vec2 q = clamp(p, vec2(0.001), vec2(0.999));
    float depth = linearDepth(texture(uSceneDepth, q).r);
    float sky = step(uNearFar.y * 0.4, depth);
    // Only what is far brighter than the exposed scene throws shafts: the disc and lit cloud edges.
    vec3 c = texture(uSrc, q).rgb * uExposure;
    c = max(c - 2.2, 0.0);
    c = c / (1.0 + c * 0.08);
    acc += c * sky * w;
    wsum += w;
    w *= 0.972;
    p += stp;
  }
  outColor = vec4(acc / wsum, 1.0);
}`,Vm=`
uniform sampler2D uSrc;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 s = texture(uSrc, vUv).rgb * 0.25;
  s += (texture(uSrc, vUv + vec2(uTexel.x, 0)).rgb + texture(uSrc, vUv - vec2(uTexel.x, 0)).rgb + texture(uSrc, vUv + vec2(0, uTexel.y)).rgb + texture(uSrc, vUv - vec2(0, uTexel.y)).rgb) * 0.125;
  s += (texture(uSrc, vUv + uTexel).rgb + texture(uSrc, vUv - uTexel).rgb + texture(uSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb + texture(uSrc, vUv + vec2(-uTexel.x, uTexel.y)).rgb) * 0.0625;
  outColor = vec4(s, 1.0);
}`,Hm=`
${If}
${qp}
uniform sampler2D uSrc;
uniform sampler2D uSceneDepth;
uniform mat4 uToPrev;      // this frame's view space -> last frame's clip space
uniform vec4 uProj;        // 1 / P00, 1 / P11, P20, P21
uniform vec2 uResolution;
uniform float uShutter;
uniform float uMaxPx;
in vec2 vUv;
out vec4 outColor;
void main() {
  float z = linearDepth(texture(uSceneDepth, vUv).r);
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 view = vec4((ndc.x + uProj.z) * uProj.x * z, (ndc.y + uProj.w) * uProj.y * z, -z, 1.0);
  vec4 prev = uToPrev * view;
  vec2 vel = (ndc - prev.xy / max(prev.w, 1e-4)) * 0.5 * uShutter;
  // A hand-held instrument follows the eye. The world projection alone
  // would streak its dial across the frame during the turn to a bearing.
  vel *= smoothstep(.52,.84,z);
  vec2 px = vel * uResolution;
  float len = length(px);
  if (len < 0.35 || prev.w <= 0.0) { outColor = vec4(texture(uSrc, vUv).rgb, 1.0); return; }
  vel *= min(1.0, uMaxPx / len);
  const int N = 7;
  float j = ign(gl_FragCoord.xy) - 0.5;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < N; i++) {
    float t = (float(i) + 0.5 + j) / float(N) - 0.5;
    // (a single burning pixel dragged along a streak would write a line of fire: hold it down)
    acc += min(texture(uSrc, clamp(vUv + vel * t, vec2(0.001), vec2(0.999))).rgb, vec3(4000.0));
  }
  outColor = vec4(acc / float(N), 1.0);
}`,Um=`
${If}
${Em}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform sampler2D uShafts;
uniform float uExposure;
uniform float uBloomAmt;
uniform float uShaftAmt;
uniform vec2 uSunUv;
uniform float uAspect;
uniform float uNight;
uniform int uBelow;
uniform float uVignette;
uniform float uSaturation;
uniform float uContrast;
uniform vec3 uTint;
uniform float uTime;
uniform float uFade;       // 0 = black, 1 = image
uniform float uDamage;     // red pulse at the frame edge when hit
uniform float uGrain;
uniform vec4 uLens;        // x: fringing, y: spyglass 0..1, z: water on the glass 0..1, w: color drained by a fade 0..1
in vec2 vUv;
out vec4 outColor;

const mat3 SRGB_TO_REC2020 = mat3(0.6274, 0.0691, 0.0164, 0.3293, 0.9195, 0.0880, 0.0433, 0.0113, 0.8956);
const mat3 REC2020_TO_SRGB = mat3(1.6605, -0.1246, -0.0182, -0.5876, 1.1329, -0.1006, -0.0728, -0.0083, 1.1187);
const mat3 AGX_INSET = mat3(0.856627153315983, 0.137318972929847, 0.11189821299995,
                            0.0951212405381588, 0.761241990602591, 0.0767994186031903,
                            0.0482516061458583, 0.101439036467562, 0.811302368396859);
const mat3 AGX_OUTSET = mat3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826,
                             -0.11060664309660323, 1.157823702216272, -0.11060664309660294,
                             -0.016493938717834573, -0.016493938717834257, 1.2519364065950405);
vec3 agxContrast(vec3 x) {
  vec3 x2 = x * x, x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
vec3 agx(vec3 c) {
  const float minEv = -12.47393, maxEv = 4.026069;
  c = AGX_INSET * (SRGB_TO_REC2020 * c);
  c = clamp((log2(max(c, 1e-10)) - minEv) / (maxEv - minEv), 0.0, 1.0);
  c = agxContrast(c);
  // Look: a little more punch than the neutral base.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = pow(max(c, 0.0), vec3(uContrast));
  c = l + uSaturation * (c - l);
  c = AGX_OUTSET * c;
  c = pow(max(c, 0.0), vec3(2.2));
  return clamp(REC2020_TO_SRGB * c, 0.0, 1.0);
}
vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

// Rain on the glass (lensrain.ts keeps the water: uLensWet is how deep it stands at each place). Water on a
// lens is itself a lens: the picture behind a drop is bent by the slope of the drop's surface, most at its
// steep rim, where the scene shows the wrong way round; the rim is dark, and the dome catches the sky.
uniform sampler2D uLensWet;
uniform vec2 uWetTexel;
void main() {
  vec2 q0 = vUv - 0.5;
  vec2 uv = vUv;
  float beadShade = 0.0;
  if (uLens.z > 0.003) {
    vec2 e = uWetTexel;
    float hl = texture(uLensWet, vUv - vec2(e.x, 0.0)).r, hr = texture(uLensWet, vUv + vec2(e.x, 0.0)).r;
    float hd = texture(uLensWet, vUv - vec2(0.0, e.y)).r, hu = texture(uLensWet, vUv + vec2(0.0, e.y)).r;
    float hc = texture(uLensWet, vUv).r;
    if (hl + hr + hd + hu + hc > 0.0008) {
      // the slope of the water's surface (rise over run, both in screen heights)
      vec2 slope = vec2((hr - hl) / (2.0 * e.x * uAspect), (hu - hd) / (2.0 * e.y)) * ${Pm.toFixed(3)};
      float steep = length(slope);
      slope *= min(1.0, 2.6 / max(steep, 1e-4));
      steep = min(steep, 2.6);
      uv = clamp(vUv + slope * vec2(0.019 / uAspect, 0.019) * uLens.z, vec2(0.001), vec2(0.999));
      // dark where the surface turns away at the rim; a glint where the dome faces the brightest of the sky
      vec3 wn = normalize(vec3(-slope, 1.0));
      vec2 toSun = uSunUv - vUv;
      vec3 wl = normalize(vec3(length(toSun) < 1.5 ? normalize(toSun * vec2(uAspect, 1.0)) * 0.75 : vec2(-0.45, 0.6), 0.62));
      float glint = pow(max(dot(wn, wl), 0.0), 34.0) * smoothstep(0.05, 0.25, hc);
      beadShade = (0.5 * smoothstep(1.0, 2.5, steep) - 0.55 * glint) * uLens.z;
    }
  }
  vec2 fieldXY=q0*vec2(uAspect,1.);
  float lensRadius=length(fieldXY);
  if(uLens.y>.001){
    // The edge of an old objective draws a little of the scene
    // in toward its axis. Keep the middle true when taking a mark.
    float edge=smoothstep(.246,.44,lensRadius);
    uv-=q0*(uLens.y*.0195*edge*edge);
  }
  vec3 hdr = max(texture(uScene, uv).rgb, 0.0);
  if (uLens.x > 0.0) {
    // a real lens does not bring red and blue to quite the same place away from its axis
    vec2 ca = q0 * (dot(q0, q0) + 1.246*uLens.y*smoothstep(.277,.454,lensRadius)) * uLens.x;
    hdr.r = max(texture(uScene, uv + ca).r, 0.0);
    hdr.b = max(texture(uScene, uv - ca).b, 0.0);
  }
  // Resolve weave and tooling at arm's length. Control the gain with
  // local contrast so a spar against the sun cannot acquire a halo.
  float roomDepth=0.;
  if(uOcclusion>.001 || (uBelow>0 && uNight>.001))roomDepth=linearDepth(texture(uSceneDepth,uv).r);
  if (uOcclusion>.001) {
    float z=roomDepth;
    if(z<16.) {
      vec2 stepUV=1.215/vec2(textureSize(uScene,0));
      vec4 nearY=vec4(luma(texture(uScene,uv+stepUV.xy).rgb),luma(texture(uScene,uv-stepUV.xy).rgb),
        luma(texture(uScene,uv+vec2(stepUV.x,-stepUV.y)).rgb),
        luma(texture(uScene,uv+vec2(-stepUV.x,stepUV.y)).rgb));
      float high=max(max(nearY.x,nearY.y),max(nearY.z,nearY.w));
      float low=min(min(nearY.x,nearY.y),min(nearY.z,nearY.w));
      float mean=dot(nearY,vec4(.25));
      float y0=luma(hdr);
      float k=1.-smoothstep(.32,.83,(max(high,y0)-min(low,y0))/(max(high,y0)+.006));
      float ramp=(1.-smoothstep(6.,16.,z))*k;
      hdr *= 1.+clamp((y0-mean)/(.014+mean+y0)*1.41,-.237,.243)*ramp;
    }
    hdr *= accessAt(uv,z);
  }
  vec3 bloom = texture(uBloom, uv).rgb;
  vec3 col = mix(hdr, bloom, uBloomAmt) * (1.0 - clamp(beadShade, -0.6, 0.5));
  col *= uExposure;
  if (uShaftAmt > 0.001) {
    float fall = 1.0 - smoothstep(0.1, 1.1, length((vUv - uSunUv) * vec2(uAspect, 1.0)));
    vec3 sh = texture(uShafts, vUv).rgb;
    col += mix(vec3(luma(sh)), sh, ${Lm.toFixed(2)}) * uShaftAmt * fall * fall;
  }

  // Night vision: rods see no color and favor blue-green (Purkinje shift).
  float y = luma(col);
  // (Lamplight is what the eye still sees in color by night, however faint it comes: a window a mile off is amber.
  // Taken for moonlight and drained like it, every lamp in a town went the gray-white of a street of bulbs.)
  float flame = smoothstep(1.7, 3.6, col.r / max(col.b, 1e-4));
  float scot = uNight * (1.0 - smoothstep(0.0, mix(0.6, 0.12, flame), y));
  // A reader beside a lamp still perceives the colour of ink and
  // cloth. The sea seen through the stern windows keeps its night grade.
  if(uBelow>0)scot*=mix(.465,1.,smoothstep(11.,19.,roomDepth));
  col = mix(col, vec3(0.78, 0.95, 1.28) * y, scot * 0.55);

  col = agx(col) * uTint;

  // vignette
  vec2 q = vUv - 0.5;
  float vig = 1.0 - uVignette * smoothstep(0.25, 0.95, dot(q, q) * 2.2);
  col *= vig;
  // hit feedback
  col = mix(col, vec3(0.55, 0.02, 0.0), uDamage * smoothstep(0.18, 0.6, dot(q, q) * 1.6) * 0.6);

  // a fade takes the color out a little ahead of the light, as dusk does
  col = mix(col, vec3(luma(col)), uLens.w);
  // the spyglass: a round field with a soft edge and the tube's own darkness around it
  if (uLens.y > 0.001) {
    float r=lensRadius;
    float field=1.-smoothstep(.421,.441,r);
    vec3 view=col*(1.-.31*smoothstep(.189,.436,r));
    // The out-of-focus lip of the inner barrel catches daylight
    // opposite the sun. A second, softer return in the eyecup.
    vec2 light=(uSunUv-.5)*vec2(uAspect,1.);
    if(length(light)<.09 || length(light)>6.)light=vec2(-.438,.89);
    float facing=dot(-fieldXY/max(.01,r),normalize(light));
    float rim=.033*exp(-abs(r-.441)*124.)+.0116*exp(-abs(r-.474)*70.);
    float brass=pow(max(0.,.55+.45*facing),6.)+.111;
    vec3 tube=vec3(.00164,.00175,.00181)+vec3(.823,.498,.227)*rim*brass*(1.-.831*uNight);
    view+=vec3(.024,.027,.023)*exp(-abs(r-.407)*91.)*smoothstep(.3,1.,-facing)*(1.-uNight);
    col=mix(col,mix(tube,view,field),uLens.y);
  }

  col = toSrgb(col);
  // film grain + dither to hide banding in dark gradients
  float n = hash12(gl_FragCoord.xy + fract(uTime) * 331.7) + hash12(gl_FragCoord.yx + fract(uTime * 1.31) * 173.3) - 1.0;
  float yl = clamp(luma(col), 0.0, 1.0);
  col += n * (1.0 / 255.0 + uGrain * 0.010 * (1.0 - yl) * yl * 2.0);
  outColor = vec4(col * uFade, 1.0);
}`,Wm=class{down=[];up=[];shaftRT;shaftRT2;shaftBlur;blurU={uSrc:{value:null},uTexel:{value:new U}};downPass;upPass;shaftPass;finalPass;contact;occlusion=0;mblurPass;mblurRT;w=0;h=0;lens={spyglass:0,eyecup:!1,cover:0,fringe:.0042,motionBlur:1,wet:-1};spyNow=0;wetNow=0;rain=new Nm;lensG=new U(0,-1);lensAir=new U;expose=1;tQ=new Lt;tD=new W;expNow=0;lastTime=-1;fade={now:1,from:1,to:1,t:1,dur:0,hold:0,then:null};mv={has:!1,on:!1,prevWorld:new J,prevProj:new J,prevRef:new W,toPrev:new J,px:0};tA=new J;tB=new J;tC=new W;calm=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;settings={bloom:.045,shafts:.5,vignette:.32,saturation:1.18,contrast:1.12,tint:new W(1,1,1),fade:1,damage:0,grain:.5};downU={uSrc:{value:null},uTexel:{value:new U},uFirst:{value:0}};upU={uSrc:{value:null},uBase:{value:null},uTexel:{value:new U},uWeight:{value:1},uChroma:{value:1}};shaftU={uSrc:{value:null},uSceneDepth:$.uSceneDepth,uNearFar:$.uNearFar,uSunUv:{value:new U(.5,.5)},uAspect:{value:1},uExposure:{value:1}};finalU={uSceneDepth:$.uSceneDepth,uNearFar:$.uNearFar,uContact:{value:null},uOcclusion:{value:0},uScene:{value:null},uBloom:{value:null},uShafts:{value:null},uExposure:{value:1},uBloomAmt:{value:.05},uShaftAmt:{value:0},uSunUv:{value:new U(.5,.5)},uAspect:{value:1},uNight:$.uNight,uBelow:gm.uBelow,uVignette:{value:.3},uSaturation:{value:1.2},uContrast:{value:1.1},uTint:{value:new W(1,1,1)},uTime:$.uTime,uFade:{value:1},uDamage:{value:0},uGrain:{value:.5},uLens:{value:new q(0,0,0,0)},uLensWet:{value:null},uWetTexel:{value:new U(1,1)}};mblurU={uSrc:{value:null},uSceneDepth:$.uSceneDepth,uNearFar:$.uNearFar,uToPrev:{value:new J},uProj:{value:new q},uResolution:{value:new U(1,1)},uShutter:{value:.34},uMaxPx:{value:18}};constructor(e){this.downPass=new Nf(Rm,this.downU),this.upPass=new Nf(zm,this.upU),this.shaftPass=new Nf(Bm,this.shaftU,{defines:e?{DEPTH_REVERSED:1}:{}}),this.shaftBlur=new Nf(Vm,this.blurU),this.contact=new Dm(e),this.finalPass=new Nf(Um,this.finalU,{defines:e?{DEPTH_REVERSED:1}:{}}),this.mblurPass=new Nf(Hm,this.mblurU,{defines:e?{DEPTH_REVERSED:1}:{}})}fadeTo(e,t){let n=this.fade;return n.then?.(),new Promise(r=>{n.from=n.now,n.to=e,n.dur=Math.max(0,t),n.t=+(t<=0),n.hold=0,n.then=r,t<=0&&(n.now=e,n.then=null,r())})}async dip(e,t,n,r){await this.fadeTo(0,e),r?.(),t>0&&await new Promise(e=>{this.fade.hold=t,this.fade.then=e}),await this.fadeTo(1,n)}get fadeLevel(){return this.fade.now}track(e,t,n,r,i,a=!1){let o=this.mv;o.on=!1;{let t=this.tQ.copy(e.quaternion).invert(),n=this.tD.set(0,-1,0).applyQuaternion(t);this.lensG.set(n.x,n.y);let r=$.uWind.value,s=e.matrixWorld.elements,c=o.prevWorld.elements,l=this.tD.set(r.x*r.z,0,r.y*r.z);o.has&&!a&&i>1e-4&&(l.x-=Math.max(-40,Math.min(40,(s[12]-c[12])/i)),l.y-=Math.max(-40,Math.min(40,(s[13]-c[13])/i)),l.z-=Math.max(-40,Math.min(40,(s[14]-c[14])/i))),l.applyQuaternion(t);let u=i>0?1-Math.exp(-i*3):1;this.lensAir.x+=(l.x-this.lensAir.x)*u,this.lensAir.y+=(l.y-this.lensAir.y)*u}if(o.has&&!a&&this.lens.motionBlur>0&&!this.calm){let i=this.tA.copy(o.prevWorld);i.elements[12]+=t-o.prevRef.x,i.elements[13]+=n-o.prevRef.y,i.elements[14]+=r-o.prevRef.z;let a=e.matrixWorld.elements[12],s=e.matrixWorld.elements[13],c=e.matrixWorld.elements[14];i.elements[12]-=a,i.elements[13]-=s,i.elements[14]-=c;let l=this.tB.copy(e.matrixWorld);l.elements[12]=0,l.elements[13]=0,l.elements[14]=0,o.toPrev.copy(i).invert().premultiply(o.prevProj).multiply(l);let u=this.tC.set(0,0,-400).applyMatrix4(o.toPrev),d=this.tC.clone().set(240*Math.tan(e.fov*Math.PI/360)*e.aspect,0,-400).applyMatrix4(o.toPrev),f=.6-d.x,p=u.x,m=u.y,h=Math.max(Math.hypot(p,m),Math.hypot(f,d.y))*.5*this.h*this.mblurU.uShutter.value;o.px=h,o.on=h>.6&&h<400}o.prevWorld.copy(e.matrixWorld),o.prevProj.copy(e.projectionMatrix),o.prevRef.set(t,n,r),o.has=!0;let s=e.projectionMatrix.elements;this.mblurU.uProj.value.set(1/s[0],1/s[5],s[8],s[9])}resize(e,t){if(e===this.w&&t===this.h)return;this.w=e,this.h=t;for(let e of[...this.down,...this.up])e.dispose();this.down=[],this.up=[];let n=Math.max(2,e>>1),r=Math.max(2,t>>1);for(let e=0;e<Fm;e++)this.down.push(Pf(n,r)),this.up.push(Pf(n,r)),n=Math.max(2,n>>1),r=Math.max(2,r>>1);this.shaftRT?.dispose(),this.shaftRT2?.dispose(),this.shaftRT=Pf(Math.max(2,e>>2),Math.max(2,t>>2)),this.shaftRT2=Pf(Math.max(2,e>>2),Math.max(2,t>>2)),this.mblurRT?.dispose(),this.mblurRT=Pf(e,t),this.mblurU.uResolution.value.set(e,t),this.mv.has=!1,this.rain.resize(e,t)}render(e,t,n,r,i,a=0){let o=this.settings,s=$.uTime.value,c=this.lastTime<0?0:Math.min(.1,Math.max(0,s-this.lastTime));if(this.lastTime=s,this.expNow<=0||c<=0||a>.694)this.expNow=n;else{let e=n<this.expNow?3.2:1.5;this.expNow=Math.exp(Math.log(n)+(Math.log(this.expNow)-Math.log(n))*Math.exp(-e*Math.max(c,a*3.6)))}n=this.expNow;let l=this.fade;if(l.t<1){l.t=Math.min(1,l.t+c/Math.max(l.dur,.001));let e=l.t*l.t*l.t*(l.t*(l.t*6-15)+10);if(l.now=l.from+(l.to-l.from)*e,l.t>=1){let e=l.then;l.then=null,e?.()}}else if(l.hold>0&&(l.hold-=c,l.hold<=0)){let e=l.then;l.then=null,e?.()}this.spyNow+=(this.lens.spyglass-this.spyNow)*(1-Math.exp(-c*9)),this.lens.eyecup&&(this.spyNow=this.lens.spyglass);let u=this.calm?0:this.lens.spyglass,d=(this.lens.wet>=0?this.lens.wet:Math.max(0,$.uWet.value-.12)*1.15)*(1-this.lens.cover)*u;this.wetNow+=(Math.min(1,d)-this.wetNow)*(1-Math.exp(-c*(d>this.wetNow?.5:.9)));{let t=this.lens.cover>.5||u<.5?0:1;this.expose+=(t-this.expose)*(1-Math.exp(-c*7)),t===0&&this.expose<.03&&this.rain.wet&&this.rain.clear(),(d>.003||this.rain.wet)&&this.rain.update(e,c,Math.min(1,d),this.lensG.x,this.lensG.y,this.lensAir.x,this.lensAir.y)}this.mv.on&&(this.mblurU.uSrc.value=t,this.mblurU.uToPrev.value.copy(this.mv.toPrev),this.mblurPass.render(e,this.mblurRT),t=this.mblurRT.texture,this.mv.on=!1);let f=t,p=this.w,m=this.h;for(let t=0;t<Fm;t++)this.downU.uSrc.value=f,this.downU.uTexel.value.set(1/p,1/m),this.downU.uFirst.value=+(t===0),this.downPass.render(e,this.down[t]),f=this.down[t].texture,p=this.down[t].width,m=this.down[t].height;let h=this.down[5].texture,g=this.down[5].width,_=this.down[5].height;for(let t=4;t>=0;t--)this.upU.uSrc.value=h,this.upU.uBase.value=this.down[t].texture,this.upU.uTexel.value.set(1/g,1/_),this.upU.uWeight.value=1,this.upU.uChroma.value=t>=2?Im:1,this.upPass.render(e,this.up[t]),h=this.up[t].texture,g=this.up[t].width,_=this.up[t].height;let v=o.shafts*i;v>.002&&(this.shaftU.uSrc.value=this.down[1].texture,this.shaftU.uSunUv.value.copy(r),this.shaftU.uAspect.value=this.w/this.h,this.shaftU.uExposure.value=n,this.shaftPass.render(e,this.shaftRT),this.blurU.uTexel.value.set(1.5/this.shaftRT.width,1.5/this.shaftRT.height),this.blurU.uSrc.value=this.shaftRT.texture,this.shaftBlur.render(e,this.shaftRT2),this.blurU.uSrc.value=this.shaftRT2.texture,this.shaftBlur.render(e,this.shaftRT));let y=this.finalU;y.uOcclusion.value=this.occlusion,this.occlusion>0&&(y.uContact.value=this.contact.render(e,this.w,this.h,this.mblurU.uProj.value)),y.uScene.value=t,y.uBloom.value=h,y.uShafts.value=this.shaftRT.texture,y.uExposure.value=n,y.uBloomAmt.value=o.bloom,y.uShaftAmt.value=v>.002?v:0,y.uSunUv.value.copy(r),y.uAspect.value=this.w/this.h,y.uVignette.value=o.vignette,y.uSaturation.value=o.saturation,y.uContrast.value=o.contrast,y.uTint.value.copy(o.tint),y.uFade.value=o.fade*this.fade.now,y.uDamage.value=o.damage,y.uGrain.value=o.grain,y.uLens.value.set(this.calm?0:this.lens.fringe,this.spyNow,this.rain.wet?this.expose:0,Math.min(1,(1-this.fade.now)*1.6)*.75),y.uLensWet.value=this.rain.texture;{let e=this.rain.texel;y.uWetTexel.value.set(e[0],e[1])}this.finalPass.render(e,null)}};function Gm(e){let t=Math.log2(e)|0,n=e=>{let n=0;for(let r=0;r<t;r++)e&1<<r&&(n|=1<<t-1-r);return n},r=[];for(let e=0;e<t;e+=3)r.push([e,e+1,e+2].filter(e=>e<t));let i=new Float32Array(r.length*8*e*4);for(let t=0;t<r.length;t++){let a=r[t];for(let o=0;o<e;o++){let s=new Map([[o,[1,0]]]);for(let t=a.length-1;t>=0;t--){let n=a[t],r=1<<n,i=new Map,o=(e,t,n)=>{let r=i.get(e);r?(r[0]+=t,r[1]+=n):i.set(e,[t,n])};for(let[t,i]of s){let a=t%(r*2)<r?t:t-r,s=a+r,c=2*Math.PI*(t*(e>>n+1)%e)/e,l=Math.cos(c),u=Math.sin(c);o(a,i[0],i[1]),o(s,i[0]*l-i[1]*u,i[0]*u+i[1]*l)}s=i}let c=0;for(let[e,l]of s){let s=((o*r.length+t)*8+c)*4;i[s]=a[0]===0?n(e):e,i[s+1]=l[0],i[s+2]=l[1],c++}}}return{table:i,passes:r.length}}var Km=256,qm=1<<((Math.log2(Km)|0)%3||3),Jm=yp*Km,Ym=`
${jp}
#define N ${Km}
uniform sampler2D uNoise;
uniform float uTime;
uniform vec4 uLengths;
uniform vec4 uKLo;
uniform vec4 uKHi;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
vec2 cmul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  int c = px.x / N;
  int n = px.x - c * N;
  int m = px.y;
  float L = uLengths[c];
  float dk = 6.28318530717959 / L;
  vec2 kv = vec2(float(n < N / 2 ? n : n - N), float(m < N / 2 ? m : m - N)) * dk;
  float k = length(kv);
  o0 = vec4(0.0); o1 = vec4(0.0);
  if (k < 1e-6 || k < uKLo[c] || k >= uKHi[c] || n == N / 2 || m == N / 2) return;
  vec2 xi = texelFetch(uNoise, px, 0).rg;
  ivec2 mpx = ivec2(c * N + ((N - n) % N), (N - m) % N);
  vec2 xim = texelFetch(uNoise, mpx, 0).rg;
  vec2 h0 = xi * seaAmp(kv, dk);
  vec2 h0m = xim * seaAmp(-kv, dk);
  float ph = seaQuantOmega(k) * uTime;
  vec2 e = vec2(cos(ph), sin(ph));
  vec2 h = cmul(h0, vec2(e.x, -e.y)) + cmul(vec2(h0m.x, -h0m.y), e);
  vec2 ih = vec2(-h.y, h.x);
  vec2 nk = kv / k;
  vec2 dx = ih * nk.x;                 // Dx~ = i (kx/k) h
  vec2 dz = ih * nk.y;
  vec2 dy = h;
  vec2 dydx = ih * kv.x;               // d/dx -> multiply by i kx
  vec2 dydz = ih * kv.y;
  vec2 dxdx = -h * (kv.x * nk.x);
  vec2 dzdz = -h * (kv.y * nk.y);
  vec2 dxdz = -h * (kv.x * nk.y);
  // Pack two real-valued signals A, B into one complex signal A + iB.
  o0 = vec4(dx.x - dz.y, dx.y + dz.x, dy.x - dxdz.y, dy.y + dxdz.x);
  o1 = vec4(dydx.x - dydz.y, dydx.y + dydz.x, dxdx.x - dzdz.y, dxdx.y + dzdz.x);
}`,Xm=`
#define N ${Km}
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uTable;
uniform int uPass;
uniform int uTerms;
uniform int uVertical;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
vec4 turn(vec2 w, vec4 v) { return vec4(w.x * v.x - w.y * v.y, w.x * v.y + w.y * v.x, w.x * v.z - w.y * v.w, w.x * v.w + w.y * v.z); }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int local = p.x & (N - 1), base = p.x - local;
  int i = uVertical == 0 ? local : p.y;
  vec4 a = vec4(0.0), b = vec4(0.0);
  for (int j = 0; j < uTerms; j++) {
    vec4 t = texelFetch(uTable, ivec2(uPass * 8 + j, i), 0);
    int s = int(t.x + 0.5);
    ivec2 q = uVertical == 0 ? ivec2(base + s, p.y) : ivec2(p.x, s);
    a += turn(t.yz, texelFetch(uSrc0, q, 0));
    b += turn(t.yz, texelFetch(uSrc1, q, 0));
  }
  o0 = a; o1 = b;
}`,Zm=`
#define N ${Km}
uniform sampler2D uFft0;   // Dx, Dz, Dy, dDx/dz
uniform sampler2D uFft1;   // dDy/dx, dDy/dz, dDx/dx, dDz/dz
uniform highp sampler2DArray uPrev;   // last frame's deriv maps (one layer to a cascade)
uniform int uCascade;
uniform float uChop;
uniform float uDt;
uniform float uFoamRecover;
uniform float uFirst;
layout(location = 0) out vec4 oDisp;
layout(location = 1) out vec4 oDeriv;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 q = ivec2(p.x + uCascade * N, p.y);
  vec4 a = texelFetch(uFft0, q, 0);
  vec4 b = texelFetch(uFft1, q, 0);
  oDisp = vec4(uChop * a.x, a.z, uChop * a.y, 1.0);
  float jxx = 1.0 + uChop * b.z;
  float jzz = 1.0 + uChop * b.w;
  float jxz = uChop * a.w;
  float J = jxx * jzz - jxz * jxz;
  vec2 slope = b.xy / max(vec2(jxx, jzz), vec2(0.35));
  float prev = texelFetch(uPrev, ivec3(p, uCascade), 0).a;
  // Fold memory: drops at once where the surface pinches, then recovers slowly.
  float turb = min(J, prev + uDt * uFoamRecover / max(J, 0.5));
  turb = mix(turb, J, uFirst);
  oDeriv = vec4(slope, dot(slope, slope), turb);
}`,Qm=class{lengths=vp;disp;deriv;noiseTex;butterfly;passes;specRT;ping;pong;outA;outB;flip=!1;first=!0;lastTime=-1/0;specPass;stagePass;assemblePass;specU={uNoise:{value:null},uTime:{value:0},uLengths:{value:new q(...vp)},uKLo:{value:new q(...bp)},uKHi:{value:new q(...xp)},uSeaWind:{value:new q},uSeaSwell:{value:new q}};stageU={uSrc0:{value:null},uSrc1:{value:null},uTable:{value:null},uPass:{value:0},uTerms:{value:8},uVertical:{value:0}};asmU={uFft0:{value:null},uFft1:{value:null},uPrev:{value:null},uCascade:{value:0},uChop:{value:1},uDt:{value:1/60},uFoamRecover:{value:.5},uFirst:{value:1}};constructor(e,n=8){let r=e.capabilities.getMaxAnisotropy();this.noiseTex=Rf(Ep(),Jm,Km);let{table:a,passes:o}=Gm(Km);this.passes=o,this.butterfly=Rf(a,o*8,Km);let s={type:_,filter:i,count:2};this.specRT=Pf(Jm,Km,s),this.ping=Pf(Jm,Km,s),this.pong=Pf(Jm,Km,s);let c=()=>{let e=Ff(Km,Km,yp,{type:v,wrap:t,mips:!0,count:2});return e.textures[1].anisotropy=Math.min(n,r),e};this.outA=c(),this.outB=c(),this.disp=this.outA.textures[0],this.deriv=this.outA.textures[1],this.specU.uNoise.value=this.noiseTex,this.stageU.uTable.value=this.butterfly,this.specPass=new Nf(Ym,this.specU),this.stagePass=new Nf(Xm,this.stageU),this.assemblePass=new Nf(Zm,this.asmU)}update(e,t,n,r){let i=this.specU;i.uTime.value=t%Sp,i.uSeaWind.value.set(r.wind,r.windHeading,r.fetch,r.scale),i.uSeaSwell.value.set(r.swellWind,r.swellHeading,r.swellScale,r.chop),this.specPass.render(e,this.specRT);let a=this.specRT,o=this.ping,s=this.stageU;for(let t=0;t<2;t++){s.uVertical.value=t;for(let t=0;t<this.passes;t++)s.uPass.value=t,s.uTerms.value=t===this.passes-1?qm:8,s.uSrc0.value=a.textures[0],s.uSrc1.value=a.textures[1],this.stagePass.render(e,o),a=o,o=o===this.ping?this.pong:this.ping}let c=this.asmU;c.uFft0.value=a.textures[0],c.uFft1.value=a.textures[1],c.uChop.value=r.chop,c.uDt.value=Math.min(n,.05),c.uFirst.value=this.first||Math.abs(t-this.lastTime)>.15?1:0,this.lastTime=t;let l=this.flip?this.outA:this.outB,u=this.flip?this.outB:this.outA;c.uPrev.value=u.textures[1];for(let t=0;t<yp;t++)c.uCascade.value=t,this.assemblePass.render(e,l,t);this.disp=l.textures[0],this.deriv=l.textures[1],this.flip=!this.flip,this.first=!1}};function $m(e,t,n,r){let i=8/n,a=e=>n===4?new Uint32Array(e.buffer,e.byteOffset,e.length/4):new Uint16Array(e.buffer,e.byteOffset,e.length/2),o=a(e.byteOffset%n?e.slice():e),s=a(t),c=0;for(let e=0;e<i;e++)if(r)for(let t=e;t<o.length;t+=i)s[t]=o[c++];else for(let t=e;t<o.length;t+=i)s[c++]=o[t];e.set(t.subarray(0,e.length))}function eh(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=20+n.getUint32(12,!0);if(n.getUint32(0,!0)!==1179937895||r+8>e.length)return;let{bufferViews:i,accessors:a}=JSON.parse(new TextDecoder().decode(e.subarray(20,r)));if(!i)return;let o=new Uint8Array(i.length);for(let e of a??[]){let t=e.bufferView;t===void 0||e.byteOffset||e.count*8!==i[t].byteLength||(e.type===`VEC2`&&e.componentType===5126&&(o[t]=4),e.type===`VEC4`&&e.componentType===5123&&(o[t]=2))}let s=new Uint8Array;for(let n=0;n<i.length;n++){let a=i[n],c=a.target===34962&&!a.byteStride?o[n]:0;if(a.buffer!==0||a.target!==34963&&!c)continue;let l=r+8+(a.byteOffset??0),u=a.byteLength;if(u<144||u%2||l+u>e.length)continue;u>s.length&&(s=new Uint8Array(Math.ceil(u/4)*4));let d=e.subarray(l,l+u);if(c)$m(d,s,c,t);else{for(let e=0;e<2;e++){let n=e*u/2,r=0;if(t)for(let t=e;t<u;t+=2)s[t]=r=r+d[n++]&255;else for(let t=e;t<u;t+=2){let e=d[t];s[n++]=e-r,r=e}}d.set(s.subarray(0,u))}}}function th(e){eh(e,!0)}function nh(e,t){if(!t.length||t.some(e=>!Number.isSafeInteger(e)||e<=0)||t.reduce((e,t)=>e+6*t*t,0)!==e)throw Error(`Unexpected island layout`)}function rh(e,t){nh(e.length,t);let n=Math.max(...t),r=new Uint8Array(n*n*6),i=0;for(let n of t){let t=n*n,a=i+t*2;r.set(e.subarray(i,i+6*t));let o=new Uint16Array(e.buffer,e.byteOffset+i,t);for(let i=0;i<5;i++){let s=(i?i+1:0)*t,c=i?e:o,l=i?4:1,u=i?a+i-1:0;for(let e=0;e<n;e++){let a=0;for(let o=0;o<n;o++){let d=e*n+o,f=u+d*l,p=i?r[s+d]:r[d]+(r[t+d]<<8);a+=p>>>1^-(p&1),c[f]=a+(e?c[f-l*n]:0)}}}i+=t*6}}var ih=`modulepreload`,ah=function(e){return`/vaelen/`+e},oh={},sh=function(e){return e.pathname.endsWith(`.css`)},ch=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},lh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ah(t,n);let r=s(t),i=sh(r);return ch(oh,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:ih,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},uh={"crew/captain.glb":[`captain.glb.1ed79cc5de792fa5.vpack`,989028],"crew/captain_lod1.glb":[`captain_lod1.glb.acddb8e34a6d5d34.vpack`,560956],"crew/corsair.glb":[`corsair.glb.1a98f38a9bf4637f.vpack`,957264],"crew/corsair_lod1.glb":[`corsair_lod1.glb.b00843400de2f2d9.vpack`,563628],"crew/merchant.glb":[`merchant.glb.5bf92f0eb331df07.vpack`,942104],"crew/merchant_lod1.glb":[`merchant_lod1.glb.6697c4ba7591b377.vpack`,552204],"crew/officer.glb":[`officer.glb.50e256d42eaa98cf.vpack`,1029816],"crew/officer_lod1.glb":[`officer_lod1.glb.338fb76c97171bd4.vpack`,585192],"crew/sailor_a.glb":[`sailor_a.glb.6e8aa992ce990165.vpack`,949188],"crew/sailor_a_lod1.glb":[`sailor_a_lod1.glb.d9b2961f98d9d065.vpack`,561944],"crew/sailor_b.glb":[`sailor_b.glb.e82f6fe0b8b49f82.vpack`,959168],"crew/sailor_b_lod1.glb":[`sailor_b_lod1.glb.2aa6994cfa7ed30e.vpack`,550800],"crew/sailor_c.glb":[`sailor_c.glb.b7b9c3795e7bbdb3.vpack`,943124],"crew/sailor_c_lod1.glb":[`sailor_c_lod1.glb.f826404202cfc0bb.vpack`,549968],"crew/watch/bram.glb":[`bram.glb.898ae4102e3efdcb.vpack`,3019960],"crew/watch/captain.glb":[`captain.glb.c6592bd4320f0a82.vpack`,930536],"crew/watch/els.glb":[`els.glb.e0cb287b30d37245.vpack`,3013756],"crew/watch/ena.glb":[`ena.glb.9e010c37d9f94c0e.vpack`,3060700],"crew/watch/harrow.glb":[`harrow.glb.59d900d9256b97ac.vpack`,3021952],"crew/watch/iona.glb":[`iona.glb.bd481ec7a5629bf7.vpack`,3067512],"crew/watch/ivo.glb":[`ivo.glb.5fcb6397263e3bb4.vpack`,3510100],"crew/watch/jin.glb":[`jin.glb.2f728214ac47cba0.vpack`,2731240],"crew/watch/kit.glb":[`kit.glb.8e9cb784d2ba7abd.vpack`,2665028],"crew/watch/mae.glb":[`mae.glb.eea63ff2c72872af.vpack`,2536596],"crew/watch/mara.glb":[`mara.glb.36639d46ee6d7061.vpack`,2779712],"crew/watch/mateo.glb":[`mateo.glb.91b2162e3a1c32cf.vpack`,3549336],"crew/watch/min.glb":[`min.glb.0a2c124363a5f0d9.vpack`,3003116],"crew/watch/nell.glb":[`nell.glb.4f390d0e3489bd0d.vpack`,2977604],"crew/watch/neri.glb":[`neri.glb.a1ddd0f8436231d4.vpack`,2513704],"crew/watch/orla.glb":[`orla.glb.c52e2ddb57897209.vpack`,2797968],"crew/watch/rook.glb":[`rook.glb.9c056046e9a3a97c.vpack`,3472728],"crew/watch/sen.glb":[`sen.glb.935e7e20b5a4cef7.vpack`,2879700],"crew/watch/tavi.glb":[`tavi.glb.dfb667eab683010f.vpack`,2876512],"crew/watch/wes.glb":[`wes.glb.c1d45d8472b93271.vpack`,3103128],"crew/watch/wynn.glb":[`wynn.glb.0a03597a98caecd0.vpack`,2919672],"kit/town.glb":[`town.glb.8cf84382e0230660.vpack`,6179800],"nature/creatures.glb":[`creatures.glb.d67bc9b7d838e744.vpack`,1146276],"nature/landmarks.glb":[`landmarks.glb.82b7cd2965b70e13.vpack`,3104548],"nature/rock-levels.bin":[`rock-levels.bin.2d3e0411f3e25ec0.vpack`,89598],"nature/rocks.glb":[`rocks.glb.d1d6aaaebd571748.vpack`,3088704],"nature/trees.glb":[`trees.glb.ab8fa2ceabdad810.vpack`,726408],"ships/brigantine.glb":[`brigantine.glb.a9a0513782d4cb74.vpack`,3055948],"ships/brigantine_cabin.bin":[`brigantine_cabin.bin.fc26453f0b049b78.vpack`,959292],"ships/brigantine_lod1.glb":[`brigantine_lod1.glb.8e42d8dec92d4c3a.vpack`,1652640],"ships/brigantine_lod2.glb":[`brigantine_lod2.glb.55f1779fb32d4c80.vpack`,341196],"ships/fluyt.glb":[`fluyt.glb.69b1933b4e9bb41a.vpack`,3218284],"ships/fluyt_cabin.bin":[`fluyt_cabin.bin.2e8474badb169a8a.vpack`,1066888],"ships/fluyt_lod1.glb":[`fluyt_lod1.glb.a9ecc73379002af8.vpack`,1768108],"ships/fluyt_lod2.glb":[`fluyt_lod2.glb.c55cec04e2231b32.vpack`,356344],"ships/frigate.glb":[`frigate.glb.41885c876ce10670.vpack`,4374896],"ships/frigate_cabin.bin":[`frigate_cabin.bin.6e255838692e5a3d.vpack`,1201504],"ships/frigate_lod1.glb":[`frigate_lod1.glb.ac8b9ae9f1972f7a.vpack`,2283412],"ships/frigate_lod2.glb":[`frigate_lod2.glb.33cdee1a0b24acc1.vpack`,449008],"ships/galleon.glb":[`galleon.glb.88a6db9b61ab6988.vpack`,4803176],"ships/galleon_cabin.bin":[`galleon_cabin.bin.fb87352691735393.vpack`,1201504],"ships/galleon_lod1.glb":[`galleon_lod1.glb.042a5bd842b2e07f.vpack`,2460048],"ships/galleon_lod2.glb":[`galleon_lod2.glb.a68a9655ac2847c7.vpack`,429936],"ships/manowar.glb":[`manowar.glb.b4aedffb54455e81.vpack`,6050764],"ships/manowar_cabin.bin":[`manowar_cabin.bin.a233af7d615f8748.vpack`,1201504],"ships/manowar_lod1.glb":[`manowar_lod1.glb.36f138404f985f78.vpack`,2827192],"ships/manowar_lod2.glb":[`manowar_lod2.glb.6a483d18fc762528.vpack`,485520],"ships/skiff.glb":[`skiff.glb.0f901ebd7ad0e32c.vpack`,1439064],"ships/skiff_lod1.glb":[`skiff_lod1.glb.42fdf0c72b4237a2.vpack`,699068],"ships/skiff_lod2.glb":[`skiff_lod2.glb.6a832e63349b97c5.vpack`,120024],"ships/sloop.glb":[`sloop.glb.04b21832e86332b6.vpack`,2015044],"ships/sloop_lod1.glb":[`sloop_lod1.glb.de4d72629cb0d7e6.vpack`,1098684],"ships/sloop_lod2.glb":[`sloop_lod2.glb.6a3795c6e7d4540e.vpack`,220272],"shore/approach.glb":[`approach.glb.13260702a45b8356.vpack`,173120],"shore/cutter.glb":[`cutter.glb.1684a2b421934aba.vpack`,1137308],"shore/fishing.glb":[`fishing.glb.0a3493a39b3e84cb.vpack`,872776],"shore/leads.glb":[`leads.glb.cc7110460063efc1.vpack`,506064],"shore/optic.glb":[`optic.glb.d25280e9cb214593.vpack`,1293992],"shore/quarters.glb":[`quarters.glb.f7c86a4375a0f34b.vpack`,4910988],"shore/tow.glb":[`tow.glb.5a02881119c5e914.vpack`,2148660],"shore/tower.glb":[`tower.glb.ab5ff813a2a31884.vpack`,4684072],"world/crags.bin":[`crags.bin.965302abeb5c9332.vpack`,3656108],"world/islands.bin":[`islands.bin.b63b0322288fbc10.vpack`,34820184,[395,335,377,281,253,331,233,295,363,271,219,209,213,431,307,263,345,189,189,397,175,165,177,403,313,313,291,327,265,351,199,193,183,293,395,317,297,209,195,181,317,143,323,281,289,253,219,331,271,353,321,287,343,261,233,261,253,301,165,173,179,159,169,229,75,127,113,75,75,75,75,75,113,99,111,131,95,107,107,103,99,131,119,111,87,93,69,97,99,103,95,97,99,121,119,97,105,85,115,117,93,109,101,93,113,91,61,97,103,113,129,127,115,121,121,101,103,119,111,123,109,99,103,97,139,99,95,111,103,101,107,99,87,123,97,83,99,89,105,105]],"world/nav.bin":[`nav.bin.c1ea5a0bc16fc529.vpack`,2332800],"world/shore.bin":[`shore.bin.524e863a836f9827.vpack`,2359296]};async function dh(e){if(!uh||typeof document>`u`)return null;let t=typeof DecompressionStream==`function`,n=new URL(`/vaelen/assets/`,document.baseURI).href,r=new URL(e,document.baseURI).href,i=r.startsWith(n)?uh[r.slice(n.length)]:void 0;if(!i)return null;let[a,o,s]=i,c=e=>{if(e.byteLength!==o)throw Error(`Incomplete asset `+a);return s?rh(new Uint8Array(e),s):r.endsWith(`.glb`)&&th(new Uint8Array(e)),e},l=new URL(a,r);try{let e=await fetch(l);if(!e.ok||!e.body)throw Error(`Cannot read `+a+` (`+e.status+`)`);return c(t?await new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():await fh(e,o))}catch{let e=await fetch(l,{cache:`reload`});if(!e.ok)throw Error(`Cannot load `+a+` (`+e.status+`)`);return c(await fh(e,o))}}async function fh(e,t){let[{gunzipSync:n},r]=await Promise.all([lh(()=>import(`./fflate.module-DCz1EQL9.js`),[]),e.arrayBuffer()]),i=n(new Uint8Array(r));if(i.byteLength!==t)throw Error(`Incomplete asset `+e.url);let a=i.buffer;return i.byteOffset===0&&a.byteLength===t?a:a.slice(i.byteOffset,i.byteOffset+t)}async function ph(e){let t=await dh(e);if(t)return t;let n=await fetch(e);if(!n.ok)throw Error(`Cannot read `+e+` (`+n.status+`)`);return n.arrayBuffer()}function mh(e){let t=new Map;if(uh)for(let n of e){let e=dh(n);e.catch(()=>{}),t.set(n,e)}return(e,n)=>hh(e,n,t.get(n))}async function hh(e,t,n){let r=await(n??dh(t));if(!r)return e.loadAsync(t);let i=e.manager;i.itemStart(t);try{return await e.parseAsync(r,t.slice(0,t.lastIndexOf(`/`)+1))}catch(e){throw i.itemError(t),e}finally{i.itemEnd(t)}}var gh=[{x:-4331.6,z:4469.8,y:.812,heading:.38,sign:`South Light`,beach:!0},{x:-4328.2,z:4459,y:2.768,heading:-.339,beach:!0},{x:-4313,z:4446,y:8.175,heading:-1.013},{x:-4312.42,z:4421.5,y:11.039,heading:-1.443},{x:-4308,z:4405,y:13.539,heading:.692},{x:-4307.3,z:4392.15,y:15.668,heading:-.76},{x:-4308.456,z:4376.69,y:17.34,heading:-.337,sign:`Keeper`}],_h={x:-4322.6,z:4469.2,y:1.562,heading:-.106},vh=[...gh.map(e=>({x:e.x+.313*Math.sin(e.heading),y:e.y+1.931,z:e.z+.313*Math.cos(e.heading),scale:1.046,beach:e.beach})),...[-1,1].map(e=>{let t=_h,n=e*2.314,r=1.163;return{x:t.x+n*Math.cos(t.heading)+r*Math.sin(t.heading),z:t.z+r*Math.cos(t.heading)-n*Math.sin(t.heading),y:t.y+2.231,beach:!0,scale:1.25}})],yh=(e,t,n,r=n,i=0)=>({x:e,z:t,r:Math.hypot(n,r),a:n,b:r,ux:Math.cos(i),uz:-Math.sin(i),box:!0,what:`Fishing gear`}),bh=[...gh.map(e=>yh(e.x,e.z,.108)),yh(_h.x,_h.z,2.557,1.047,_h.heading),yh(-4334.22,4467.614,1.275,.59,.211)],xh={island:`sister2`,x:-4301,z:4364,y:19.942,grade:19.03,house:{x:-4318,z:4362,y:18.76,width:11.4,depth:7.08},step:.1824,count:144,perTurn:36,inner:.943,outer:2.512,landing:1.795,balcony:4.31,panes:2.949,door:Math.PI/3,get angle(){return $f/this.perTurn},get rise(){return this.step*this.count},get gallery(){return this.y+this.rise},get fire(){return this.gallery+1.91}},Sh=Array.from({length:8},(e,t)=>{let n=5+18*t,r=xh.angle*n,i=xh.step*n+2.044,a=3.759-1.028*i/xh.rise;return{angle:r,y:i,radius:a,x:(a-.315)*Math.sin(r),z:(a-.315)*Math.cos(r)}}),Ch=xh.house,wh=[[-29.6,142.4],[-27.7,136.5],[-27.3,131.78],[-23.87,127.54],[-18.7,124.23],[-17.74,120.1],[-19.7,114.24],[-19.18,110.75],[-13.38,102.57],[-13.19,98.35],[-15.33,93.57],[-14.8,89.7],[-10.6,85.75],[-6.28,80.58],[-5.432,76.74],[-5.81,69.07],[-9.33,62.82],[-10.61,57.23],[-10.07,52.31],[-7.61,48.35],[-2.04,45.68],[-1.1,43.89],[-1,39.1]],Th=[[-7.61,48.35],[-11.91,46.03],[-17.67,42.88],[-18.03,40.54],[-18,35.54]];function Eh(e){return e.slice(1).map(([t,n],r)=>{let[i,a]=e[r],o=t-i,s=n-a;return{x:i,z:a,a:o,b:s,f:1/(o*o+s*s)}})}var Dh=[...Eh(wh),...Eh(Th)];function Oh(e,t){let n=3600;if(e<-48||e>15||t<21||t>155)return 60;for(let r of Dh){if(Math.abs(r.z-t)>17)continue;let i=e-r.x,a=t-r.z,o=np((i*r.a+a*r.b)*r.f),s=i-o*r.a,c=a-o*r.b;n=Math.min(n,s*s+c*c)}return Math.sqrt(n)}function kh(e,t){let n=Math.hypot(e+1,t-34)-4.976,r=Math.max(Math.abs(e+18)-Ch.width*.5,Math.abs(t-32)-Ch.depth*.5);return Math.min(n,r)}function Ah(e,t,n,r){if(e.id!==xh.island)return!1;for(let e of bh)if((t-e.x)**2+(n-e.z)**2<(r+e.r+.252)**2)return!0;return t-=e.x,n-=e.z,kh(t,n)<.961+r||Oh(t,n)<1.136+r}function jh(e){let{n:t,cell:n,half:r,heights:i,mask:a}=e;for(let e=0;e<t;e++)for(let o=0;o<t;o++){let s=o*n-r,c=e*n-r;if(s<-57||s>25||c<6||c>157)continue;let l=e*t+o,u=Math.hypot(s+1,c-34),d=Math.max(Math.abs(s+18)-Ch.width*.5,Math.abs(c-32)-Ch.depth*.5);i[l]=rp(i[l],Ch.y-.54,ip(9,3.1,d)),i[l]=rp(i[l],xh.grade,ip(15.25,8.45,u));let f=ip(59,42,c)*ip(11,6,Math.abs(s+4)),p=Math.max(f,ip(10.75,5.5,kh(s,c)),ip(6.83,2.23,Oh(s,c)));a[4*l]*=1-p}}function Mh(e){let t=e.n,n=t*4,r=new Uint8Array(n*n*4),i=e.mask;for(let a=0;a<n;a++){let o=tp((a+.5)*.25-.5,0,t-1.00001),s=Math.floor(o),c=o-s,l=o*e.cell-e.half;for(let o=0;o<n;o++){let u=tp((o+.5)*.25-.5,0,t-1.00001),d=Math.floor(u),f=u-d,p=(s*t+d)*4,m=(a*n+o)*4;for(let e=0;e<4;e++){let n=p+e,a=n+t*4;r[m+e]=rp(rp(i[n],i[n+4],f),rp(i[a],i[a+4],f),c)}let h=u*e.cell-e.half;if(h<-48||h>15||l<9||l>147)continue;let g=.14*Math.sin(l*1.96-h*2.45)+.09*Math.sin(h-.671*l),_=Oh(h,l)+g,v=ip(1.697,.705,_)*ip(143,137,l)*(1-.136*ip(.421,.156,_)),y=ip(3.241,.5,kh(h,l)+g)*.832;r[m+1]=Math.max(r[m+1],255*Math.max(v,y))}}return{mask:r,n}}var Nh={rotation:25.72*ep,radius:1.904,dial:{x:-.181,y:.652,z:1.054,r:.156},arm:{x:.174,y:.597,z:1.139,r:.136,pin:1.236},hold:{x:-.407,y:.61,z:1.206},lamp:{x:.327,y:.793,z:1.055},turns:3};xh.x+Nh.radius*Math.sin(Nh.rotation),xh.gallery,xh.z+Nh.radius*Math.cos(Nh.rotation);var Ph=e=>.476*(e-12),Fh=e=>.361+$f*e,Ih=166*ep,Lh=[610,1260],Rh=151.5*ep,zh=7.5*ep,Bh=(e,t)=>({x:xh.x+t*Math.sin(e),z:xh.z-t*Math.cos(e)}),Vh=[{key:`fork`,radius:2.363,height:9.173,...Bh(Ih,Lh[0])},{key:`diamond`,radius:3.184,height:12.361,...Bh(Ih,Lh[1])},{key:`decoy`,radius:0,height:6.56,x:-4167.7,z:4609.2}],Hh={angle:14*ep,r:xh.balcony-.037,height:1.563,get x(){return Math.sin(this.angle)*this.r},get z(){return Math.cos(this.angle)*this.r}},Uh={x:xh.x-Math.tan(Ih)*(Vh[2].z-xh.z),z:Vh[2].z},Wh={angle:-Ih,platform:Vh[2].height-1.49+.082,centre:{x:.512,y:5.666,z:.912},guide:{x:.258,z:1.061},grip:{x:.811,y:5.746,z:1.09},rise:3.864},Gh=`/vaelen/assets/world/`,Kh=class e{half=10800;layout=4;seas=[];deep=-70;regions=[];islands=[];ports=[];landmarks=[];seaProps=[];far=[];digs=[];maw={x:3500,z:-5100,r:420};startPort=`solace`;shore;shoreSize=1024;nav;chart;navSize=720;solids=[];footprints={};kitFootprints={};grid=new Map;solidGrid=new Map;static CELL=512;static REACH=48;static async load(t){let n=new e,[r,i,a,o,s,c]=await Promise.all([fetch(Gh+`world.json`).then(e=>e.json()),ph(Gh+`islands.bin`),ph(Gh+`shore.bin`),ph(Gh+`nav.bin`),fetch(Gh+`../nature/footprints.json`).then(e=>e.ok?e.json():{}).catch(()=>({})),fetch(Gh+`../kit/footprints.json`).then(e=>e.ok?e.json():{}).catch(()=>({}))]);n.footprints=s,n.kitFootprints=c,t?.(.5),n.half=r.half,n.deep=r.deep,n.regions=r.regions,n.landmarks=r.landmarks,n.seaProps=r.seaProps,n.digs=r.digs,n.maw=r.maw,n.startPort=r.start.port,n.layout=r.layout??3,n.seas=r.seas??[],n.far=r.far??[],n.shoreSize=r.shoreSize,n.navSize=r.navSize,n.shore=new Uint8Array(a),n.nav=new Uint8Array(o,0,n.navSize*n.navSize),n.chart=new Int8Array(o,n.navSize*n.navSize,n.navSize*n.navSize);let[l,u]=r.heightScale;for(let e of r.islands){let t=e.n,r=new Uint16Array(i,e.heightOffset,t*t),a=new Float32Array(t*t);for(let e=0;e<t*t;e++)a[e]=l+r[e]/65535*u;let o=new Uint8Array(i,e.maskOffset,t*t*4),s={...e,half:(t-1)*e.cell/2,heights:a,mask:o};s.id===xh.island&&jh(s),n.islands.push(s)}return n.ports=r.ports.map(e=>({...e,region:n.islands.find(t=>t.id===e.island).region})),n.seaProps=n.seaProps.filter(e=>!n.ports.some(t=>Math.hypot(e.x-t.dock[0],e.z-t.dock[1])<48)),n.index(),t?.(1),n}static outline(e,t,n,r,i,a,o){if(!e)return{x:t,z:n,r:a*i,ux:1,uz:0,a:a*i,b:a*i};let s=Math.cos(r),c=Math.sin(r),l=Math.cos(e.rot),u=Math.sin(e.rot),d=e.hx*i+o,f=e.hz*i+o;return{x:t+(e.cx*s+e.cz*c)*i,z:n+(-e.cx*c+e.cz*s)*i,r:e.box?Math.hypot(d,f):Math.max(d,f),ux:l*s+u*c,uz:-l*c+u*s,a:d,b:f}}index(){let t=e.CELL;for(let e of this.islands){let n=Math.floor((e.x-e.half)/t),r=Math.floor((e.x+e.half)/t),i=Math.floor((e.z-e.half)/t),a=Math.floor((e.z+e.half)/t);for(let t=i;t<=a;t++)for(let i=n;i<=r;i++){let n=i*73856093^t*19349663,r=this.grid.get(n);r||this.grid.set(n,r=[]),r.push(e)}}let n=e.outline;for(let e of Vh)if(e.radius>0){let t=n(void 0,e.x,e.z,0,1,e.radius,0);t.what=`lead_`+e.key,this.solids.push(t)}for(let e of this.landmarks)e.solid>0&&this.solids.push(n(this.footprints[e.asset],e.x,e.z,e.r,e.s,e.solid,.5));for(let e of this.seaProps)e.solid>0&&this.solids.push(n(this.footprints[e.a],e.x,e.z,e.r,e.s,e.solid,.5));for(let e of this.islands)for(let[t,n,r,i,a,o]of e.feet??[])this.solids.push({x:t,z:n,ux:r,uz:i,a:a+.5,b:o+.5,r:a+.5,what:`crag`});for(let e of this.islands)for(let t of e.buildings){let e=this.kitFootprints[t.a];if(!e)continue;let r=n(e,t.x,t.z,t.r,1,0,0),i=!1;for(let e=-2;e<=2&&!i;e++)for(let t=-2;t<=2&&!i;t++){let n=e/2*r.a,a=t/2*r.b;i=this.heightAt(r.x+n*r.ux-a*r.uz,r.z+n*r.uz+a*r.ux)<-.25}i&&(r.box=!!e.box,r.made=!0,r.what=t.a,this.solids.push(r))}for(let n of this.solids){let r=n.r+e.REACH,i=Math.floor((n.x-r)/t),a=Math.floor((n.x+r)/t),o=Math.floor((n.z-r)/t),s=Math.floor((n.z+r)/t);for(let e=o;e<=s;e++)for(let t=i;t<=a;t++){let r=t*73856093^e*19349663,i=this.solidGrid.get(r);i||this.solidGrid.set(r,i=[]),i.push(n)}}}static sampleIsland(e,t,n){let r=e.n,i=tp((t-e.x+e.half)/e.cell,0,r-1.001),a=tp((n-e.z+e.half)/e.cell,0,r-1.001),o=i|0,s=a|0,c=i-o,l=a-s,u=e.heights,d=s*r+o,f=u[d],p=u[d+1],m=u[d+r],h=u[d+r+1];return f+(p-f)*c+(m-f)*l+(f-p-m+h)*c*l}heightAt(t,n){let r=e.CELL,i=this.grid.get(Math.floor(t/r)*73856093^Math.floor(n/r)*19349663),a=this.deep;if(!i)return a;for(let r=0;r<i.length;r++){let o=i[r];if(Math.abs(t-o.x)>=o.half||Math.abs(n-o.z)>=o.half)continue;let s=e.sampleIsland(o,t,n);s>a&&(a=s)}return a}topAt(t,n,r=.92){let i=e.CELL,a=this.heightAt(t,n),o=this.grid.get(Math.floor(t/i)*73856093^Math.floor(n/i)*19349663);if(a>-14&&o)for(let i of o)i.feet&&(a=Math.max(a,e.rockOver(i,t,n,r)));return a}rockAt(t,n,r){let i=e.CELL,a=this.grid.get(Math.floor(t/i)*73856093^Math.floor(n/i)*19349663),o=-1e3;if(a)for(let i of a)i.feet&&(o=Math.max(o,e.rockOver(i,t,n,r)));return o}static rockOver(e,t,n,r){let i=-1e3;for(let[a,o,s,c,l,u,d]of e.feet){let e=t-a,f=n-o,p=(e*s+f*c)/(l*r),m=(-e*c+f*s)/(u*r),h=p*p+m*m;h<1&&(i=Math.max(i,d*(.94-.3*h*h)))}return i}islandAt(t,n){let r=e.CELL,i=this.grid.get(Math.floor(t/r)*73856093^Math.floor(n/r)*19349663);if(!i)return null;let a=null,o=0xde0b6b3a7640000;for(let e of i){if(e.minor)continue;let r=(t-e.x)**2+(n-e.z)**2;r<o&&(o=r,a=e)}let s=a?e.sampleIsland(a,t,n):-1e3;for(let r of i){if(!r.minor||Math.abs(t-r.x)>=r.half||Math.abs(n-r.z)>=r.half)continue;let i=e.sampleIsland(r,t,n);i>-6&&i>s&&(s=i,a=r)}return a}static touches(e,t,n,r){let i=e.r+r,a=t-e.x,o=n-e.z;if(a*a+o*o>=i*i)return!1;let s=a*e.ux+o*e.uz,c=-a*e.uz+o*e.ux;if(e.box){let t=Math.max(Math.abs(s)-e.a,0),n=Math.max(Math.abs(c)-e.b,0);return t*t+n*n<r*r}let l=s/(e.a+r),u=c/(e.b+r);return l*l+u*u<1}solidAt(t,n,r){let i=e.CELL,a=this.solidGrid.get(Math.floor(t/i)*73856093^Math.floor(n/i)*19349663);if(!a)return null;for(let i=0;i<a.length;i++)if(e.touches(a[i],t,n,r))return a[i];return null}solidsNear(t,n,r,i){i.length=0;let a=e.CELL,o=this.solidGrid.get(Math.floor(t/a)*73856093^Math.floor(n/a)*19349663);if(!o)return 0;for(let e=0;e<o.length;e++){let a=o[e],s=a.r+r,c=t-a.x,l=n-a.z;c*c+l*l<s*s&&i.push(a)}return i.length}builtAcross(t,n,r,i,a){let o=e.CELL,s=r-t,c=i-n,l=Math.hypot(s,c);if(l<.001)return!1;let u=Math.floor(t/o)*73856093^Math.floor(n/o)*19349663,d=Math.floor(r/o)*73856093^Math.floor(i/o)*19349663;for(let r=0;r<2&&!(r&&d===u);r++){let i=this.solidGrid.get(r?d:u);if(i)for(let r=0;r<i.length;r++){let o=i[r];if(!o.made)continue;let u=tp(((o.x-t)*s+(o.z-n)*c)/(l*l),0,1),d=t+s*u-o.x,f=n+c*u-o.z,p=o.r+a;if(d*d+f*f>=p*p)continue;let m=Math.max(1,Math.min(o.a,o.b)+a),h=Math.ceil(l/m);for(let r=0;r<=h;r++)if(e.touches(o,t+s*r/h,n+c*r/h,a))return!0}}return!1}solidPush(t,n,r,i){let a=this.solidAt(t,n,r);return!!a&&e.pushOut(a,t,n,r,i,t,n)}static pushOut(t,n,r,i,a,o,s){if(!e.touches(t,n,r,i))return!1;let c=n-t.x,l=r-t.z;if(t.box){let e=c*t.ux+l*t.uz,n=-c*t.uz+l*t.ux,r=tp(e,-t.a,t.a),u=tp(n,-t.b,t.b),d=e-r,f=n-u,p=Math.hypot(d,f);if(p>1e-6){let e=(i-p+.02)/p;d*=e,f*=e}else{let r=t.a-Math.abs(e),a=t.b-Math.abs(n),c=(o-t.x)*t.ux+(s-t.z)*t.uz,l=-(o-t.x)*t.uz+(s-t.z)*t.ux;if(r<a){let n=Math.abs(c)>.001?Math.sign(c):e>=0?1:-1;d=n*(t.a-n*e+i+.02),f=0}else{let e=Math.abs(l)>.001?Math.sign(l):n>=0?1:-1;f=e*(t.b-e*n+i+.02),d=0}}return a.x=d*t.ux-f*t.uz,a.z=d*t.uz+f*t.ux,!0}let u=t.a+i,d=t.b+i,f=c*t.ux+l*t.uz,p=-c*t.uz+l*t.ux;f*f+p*p<1e-6&&(f=0,p=.001);let m=f/(u*u),h=p/(d*d),g=Math.hypot(m,h),_=m/g,v=h/g,y=_*_/(u*u)+v*v/(d*d),b=2*(f*_/(u*u)+p*v/(d*d)),x=f*f/(u*u)+p*p/(d*d)-1,S=(-b+Math.sqrt(Math.max(0,b*b-4*y*x)))/(2*y)+.02,C=_*S,w=v*S;return a.x=C*t.ux-w*t.uz,a.z=C*t.uz+w*t.ux,!0}shelterAt=(e,t)=>{let n=this.shoreSize,r=(e+this.half)/(2*this.half)*n-.5,i=(t+this.half)/(2*this.half)*n-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=tp(a,0,n-1),u=tp(a+1,0,n-1),d=tp(o,0,n-1),f=tp(o+1,0,n-1),p=this.shore,m=p[d*n+l],h=p[d*n+u],g=p[f*n+l],_=p[f*n+u];return(m+(h-m)*s+(g-m)*c+(m-h-g+_)*s*c)/255};navAt(e,t){let n=this.navSize,r=tp(Math.floor((e+this.half)/(2*this.half)*n),0,n-1),i=tp(Math.floor((t+this.half)/(2*this.half)*n),0,n-1);return this.nav[i*n+r]}clearPath(e,t,n,r,i=!1){let a=Math.hypot(n-e,r-t),o=Math.max(1,Math.ceil(a/40));for(let a=1;a<=o;a++){let s=a/o,c=this.navAt(e+(n-e)*s,t+(r-t)*s);if(c===2||c===1&&!i)return!1}return!0}regionAt(e,t){let n=this.regions[0],r=1e9;for(let i of this.regions){let a=Math.hypot(e-i.cx,t-i.cz)/i.r;a<r&&(r=a,n=i)}return n}regionBlend(e,t,n){n.length=0;let r=0,i=1e9;for(let n of this.regions)i=Math.min(i,Math.hypot(e-n.cx,t-n.cz)/n.r);for(let a of this.regions){let o=Math.hypot(e-a.cx,t-a.cz)/a.r,s=np(1.45-o)**3+.004*Math.exp(-(o-i)*7);s>2e-5&&(n.push([a,s]),r+=s)}if(r<=0)n.push([this.regionAt(e,t),1]);else for(let e of n)e[1]/=r}port(e){return this.ports.find(t=>t.id===e)}island(e){return this.islands.find(t=>t.id===e)}nearestPort(e,t){let n=this.ports[0],r=0xde0b6b3a7640000;for(let i of this.ports){let a=Math.hypot(e-i.dock[0],t-i.dock[1]);a<r&&(r=a,n=i)}return{port:n,dist:r}}inBounds(e,t,n=0){return Math.abs(e)<this.half-n&&Math.abs(t)<this.half-n}},qh=3072,Jh=1536,Yh=12,Xh=`
uniform sampler2D uHeights;
uniform sampler2D uCanopy; // how wooded the ground is (the skyline there is treetops, not rock)
uniform sampler2D uShore;  // how much of the open sea's waves reach each place (the world's shelter map)
uniform vec3 uDir;       // xy: unit direction on the map toward the light, z: tan(elevation)
uniform float uReach;    // meters marched toward the light
uniform float uWorld;    // meters across the map
in vec2 vUv;
out vec4 outColor;
void main() {
  const int N = 96;
  float stepLen = uReach / float(N);
  // read the height field at the scale of a step, so a ridge between two samples still counts
  float lod = max(0.0, log2(stepLen / (uWorld / ${qh.toFixed(1)})) - 0.5);
  vec2 duv = uDir.xy * stepLen / uWorld;
  float s = -1000.0, far = 0.0;
  vec2 p = vUv + duv * 0.75, at = vUv;
  float t = stepLen * 0.75;
  for (int i = 0; i < N; i++) {
    float h = textureLod(uHeights, p, lod).r;
    float v = h - t * uDir.z;
    if (v > s) { s = v; far = t; at = p; }
    p += duv; t += stepLen;
  }
  // green carries the shelter map along, so the sea needs one lookup (and one texture unit) for both;
  // blue is how far off the thing that throws the shadow stands, alpha whether it is woodland
  outColor = vec4(s, texture(uShore, vUv).r, far, textureLod(uCanopy, at, lod).r);
}`,Zh=`
uniform sampler2D uA;
uniform sampler2D uB;
uniform float uMix;
in vec2 vUv;
out vec4 outColor;
void main() { outColor = mix(texture(uA, vUv), texture(uB, vUv), uMix); }`,Qh=`
uniform sampler2D uLandShade;
uniform vec4 uLandRect;    // xy = world min corner, zw = 1 / size; z == 0 while there is no map
float lsHash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lsNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(lsHash(i), lsHash(i + vec2(1.0, 0.0)), f.x), mix(lsHash(i + vec2(0.0, 1.0)), lsHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float landShade(vec3 world, float lift) {
  if (uLandRect.z <= 0.0) return 1.0;
  vec2 uv = (world.xz - uLandRect.xy) * uLandRect.zw;
  vec4 q = textureLod(uLandShade, uv, 0.0);
  float s = q.r;
  // The sun is a disc half a degree across: the edge of a shadow is as wide as a hundredth of the way to
  // whatever throws it, so a hill's shadow far out on the sea has a broad soft edge and a near one a firm edge.
  float pen = q.b * 0.0047;
  // A skyline of trees is not a wall. Light comes through between the crowns and through their thin tops, in
  // patches the size of a crown close to the wood, running together into an even dimness far from it: the
  // sun going down behind a wooded shore is eaten by it a bite at a time. (The height field carries the wood
  // as a solid eight meters; the top seven of them are given back here as something light gets through.)
  float gaps = lsNoise(world.xz * 0.11) * 0.6 + lsNoise(world.xz * 0.31 + 7.3) * 0.4;
  s -= q.a * 7.0 * mix(0.5, gaps, exp(-q.b * 0.0025));
  return smoothstep(s - 1.5 - pen, s + 4.0 + pen + 3.0 * q.a, world.y + lift);
}
`,$h=class{heights;canopy;shore;a;b;c;out;pass;mixPass;u={uHeights:{value:null},uCanopy:{value:null},uShore:{value:null},uDir:{value:new W(0,0,1)},uReach:{value:1e3},uWorld:{value:14400}};mu={uA:{value:null},uB:{value:null},uMix:{value:1}};strip=-1;perFrame=1;begun=new W;last=new W(0,1,0);mix=1;mixRate=1;mixShown=-1;maxH=100;first=!0;constructor(e){let t=qh,r=e.half*2,i=new Float32Array(t*t).fill(e.deep),a=new Uint8Array(t*t),o=0;for(let n of e.islands){let s=Math.max(0,Math.floor((n.x-n.half+e.half)/r*t)),c=Math.min(3071,Math.ceil((n.x+n.half+e.half)/r*t)),l=Math.max(0,Math.floor((n.z-n.half+e.half)/r*t)),u=Math.min(3071,Math.ceil((n.z+n.half+e.half)/r*t));for(let d=l;d<=u;d++)for(let l=s;l<=c;l++){let s=(l+.5)/t*r-e.half,c=(d+.5)/t*r-e.half;if(Math.abs(s-n.x)>=n.half||Math.abs(c-n.z)>=n.half)continue;let u=Kh.sampleIsland(n,s,c);n.feet&&(u=Math.max(u,Kh.rockOver(n,s,c,.62)));let f=d*t+l;if(u>1.5&&!n.minor){let e=Math.min(n.n-1,Math.max(0,Math.round((s-n.x+n.half)/n.cell))),t=Math.min(n.n-1,Math.max(0,Math.round((c-n.z+n.half)/n.cell))),r=n.mask[(t*n.n+e)*4]/255;u+=r*8,u>i[f]&&(a[f]=Math.round(r*255))}u>i[f]&&(i[f]=u),u>o&&(o=u)}}this.maxH=o;let c=new Uint16Array(t*t);for(let e=0;e<t*t;e++)c[e]=Sr.toHalfFloat(i[e]);let u=new Gi(c,t,t,k,v);u.magFilter=s,u.minFilter=l,u.generateMipmaps=!0,u.wrapS=u.wrapT=n,u.needsUpdate=!0,this.heights=u,this.u.uHeights.value=u,$.uLandHeight.value=u;let f=new Gi(a,t,t,k,d);f.magFilter=s,f.minFilter=l,f.generateMipmaps=!0,f.wrapS=f.wrapT=n,f.needsUpdate=!0,this.canopy=f,this.u.uCanopy.value=f,this.u.uWorld.value=r;let p=new Gi(e.shore,e.shoreSize,e.shoreSize,k,d);p.minFilter=p.magFilter=s,p.wrapS=p.wrapT=n,p.needsUpdate=!0,this.shore=p,this.u.uShore.value=p;let m=()=>Pf(Jh,Jh,{format:E,type:v});this.a=m(),this.b=m(),this.c=m(),this.out=m(),this.pass=new Nf(Xh,this.u),this.mixPass=new Nf(Zh,this.mu),$.uLandRect.value.set(-e.half,-e.half,1/r,1/r)}update(e,t){let n=e.getRenderTarget(),r=Math.acos(Math.min(1,this.last.dot(t)));if(this.last.copy(t),this.strip<0&&(this.first||this.begun.dot(t)<1-1.4e-9)){this.begun.copy(t);let e=t.x,n=t.z,i=Math.max(Math.hypot(e,n),1e-4),a=Math.max(t.y,.012)/i;this.u.uDir.value.set(e/i,n/i,a),this.u.uReach.value=Math.min(6e3,Math.max(120,(this.maxH+70)/a)),this.strip=0,this.perFrame=this.first?Yh:Math.max(1,Math.min(Yh,Math.ceil(r/7e-5))),this.mixRate=Math.max(this.mixRate,(1-this.mix)/Math.max(1,Math.ceil(Yh/this.perFrame)-1))}if(this.strip>=0){let t=Jh/Yh;for(let n=0;n<this.perFrame&&this.strip>=0;n++)if(this.c.scissorTest=!0,this.c.scissor.set(0,this.strip*t,Jh,t),this.pass.render(e,this.c),++this.strip>=Yh){if(this.strip=-1,this.c.scissorTest=!1,this.first){this.first=!1;let e=this.b;this.b=this.c,this.c=e,this.mix=1,this.mixRate=1}else{let e=this.a;this.a=this.b,this.b=this.c,this.c=e,this.mix=0,this.mixRate=1/Math.ceil(Yh/this.perFrame)}this.mixShown=-1}}this.mix=Math.min(1,this.mix+this.mixRate),this.mix!==this.mixShown&&(this.mixShown=this.mix,this.mu.uA.value=this.mix>=1?this.b.texture:this.a.texture,this.mu.uB.value=this.b.texture,this.mu.uMix.value=this.mix,this.mixPass.render(e,this.out)),e.setRenderTarget(n),$.uLandShade.value=this.out.texture}get heightTexture(){return this.heights}dispose(){this.heights.dispose(),this.canopy.dispose(),this.shore.dispose(),this.a.dispose(),this.b.dispose(),this.c.dispose(),this.out.dispose(),this.pass.dispose(),this.mixPass.dispose()}},eg=`
uniform sampler2DShadow uShipShadow;   // the key light's shadow map: the ships near the eye, and what stands on them
uniform mat4 uShipShadowMat;           // world to its unit cube
uniform vec2 uShipShadowInfo;          // x: 1 when there is a map, y: one texel of it
// A ship between this water and the light: her shadow lies on the sea beside her, as it does on her own deck.
// 1 in the light, 0 in her shadow, soft at the edge.
float shipShade(vec3 world, float bias, float radius) {
  if (uShipShadowInfo.x < 0.5) return 1.0;
  vec4 sc = uShipShadowMat * vec4(world, 1.0);
  sc.xyz /= sc.w;
  if (sc.x <= 0.0 || sc.x >= 1.0 || sc.y <= 0.0 || sc.y >= 1.0 || sc.z <= 0.0 || sc.z >= 1.0) return 1.0;
  #ifdef DEPTH_REVERSED
    sc.z += bias;
  #else
    sc.z -= bias;
  #endif
  vec2 e = min(sc.xy, 1.0 - sc.xy);
  float r = uShipShadowInfo.y * radius;
  float lit = (texture(uShipShadow, sc.xyz)
    + texture(uShipShadow, vec3(sc.xy + vec2(r, r * 0.4), sc.z)) + texture(uShipShadow, vec3(sc.xy + vec2(-r * 0.4, r), sc.z))
    + texture(uShipShadow, vec3(sc.xy + vec2(-r, -r * 0.4), sc.z)) + texture(uShipShadow, vec3(sc.xy + vec2(r * 0.4, -r), sc.z))) * 0.2;
  return mix(1.0, lit, smoothstep(0.0, 0.06, min(e.x, e.y)));
}
`,tg=384,ng=448,rg=900,ig=[1,.56,.2],ag=[1,.39,.085],og={uLampPos:{value:Array.from({length:12},()=>new q(0,-1e4,0,1))},uLampCol:{value:Array.from({length:12},()=>new W)},uLampCount:{value:0},uLampBound:{value:new q(0,-1e4,0,0)}},sg=`
uniform vec4 uLampPos[12];
uniform vec3 uLampCol[12];
uniform int uLampCount;
uniform vec4 uLampBound;
// Is p anywhere a lamp's light reaches? (One question, before each lamp is asked its own.)
bool lampsNear(vec3 p) {
  vec3 d = p - uLampBound.xyz;
  return uLampCount > 0 && dot(d, d) < uLampBound.w * uLampBound.w;
}
// What lamp i throws on a surface at p that faces it squarely; L is the way to the lamp. Nothing beyond its reach.
vec3 lampAt(int i, vec3 p, out vec3 L) {
  vec3 d = uLampPos[i].xyz - p;
  float d2 = dot(d, d), r2 = uLampPos[i].w * uLampPos[i].w;
  if (d2 >= r2) { L = vec3(0.0, 1.0, 0.0); return vec3(0.0); }
  L = d * inversesqrt(max(d2, 1e-6));
  float w = 1.0 - d2 / r2;
  return uLampCol[i] * (w * w / (d2 + 0.5));
}
// All of them on a matte surface at p with normal n (irradiance).
vec3 lampsOn(vec3 p, vec3 n) {
  vec3 E = vec3(0.0), L;
  if (!lampsNear(p)) return E;
  for (int i = 0; i < 12; i++) {
    if (i >= uLampCount) break;
    if (uLampPos[i].w < 0.0) continue;
    vec3 e = lampAt(i, p, L);
    E += e * max(dot(n, L), 0.0);
  }
  return E;
}
`,cg=`
in vec3 position;          // the quad's corner, -1..1
in vec4 aLamp;             // xyz: where the flame is; w: how strong it shows (1: a ship's lantern)
in vec2 aLampB;            // x: how big the lit thing is, m (a lantern's glass, a window); y: how far toward the eye to draw it, m (clear of its own glass or walls)
uniform mat4 viewMatrix, projectionMatrix;
uniform vec3 uCamPos;
uniform vec2 uResolution;
uniform vec4 uFog;         // x: extinction per meter, y: weather fog 0..1
uniform vec3 uGlint;       // x: what a flame shows at, against the exposure of the moment; y: rain 0..1; z: 0..1 lit
out vec2 vQ;
out vec3 vShow;            // x: the point's strength, y: the halo's, z: the point's radius as a fraction of the quad's
void main() {
  vec3 to = aLamp.xyz - uCamPos;
  float dist = length(to);
  vec3 dir = to / max(dist, 1e-3);
  // the air between (the same two layers the aerial perspective uses)
  float y0 = max(uCamPos.y, 0.0), dy = dir.y;
  float i1 = abs(dy) > 1e-4 ? exp(-y0 / 900.0) * (1.0 - exp(-dist * dy / 900.0)) / (dy / 900.0) : dist * exp(-y0 / 900.0);
  float i2 = abs(dy) > 1e-4 ? exp(-y0 / 120.0) * (1.0 - exp(-dist * dy / 120.0)) / (dy / 120.0) : dist * exp(-y0 / 120.0);
  float od = uFog.x * max(i1, 0.0) + uFog.y * 0.0046 * max(i2, 0.0) + uGlint.y * 0.0009 * dist;
  float T = exp(-od);
  vec4 clip = projectionMatrix * viewMatrix * vec4(aLamp.xyz - dir * min(aLampB.y, dist * 0.5), 1.0);
  // A lantern's flame and glass are a hand's breadth of light. Its size on the picture, in pixels:
  float px = aLampB.x * projectionMatrix[1][1] * uResolution.y * 0.5 / max(clip.w, 0.1);
  // Nearer than where that is a pixel the lantern itself is drawn and lit, and the point is not wanted; farther,
  // the point is held at a pixel and dimmed instead. (Dimmed far more slowly than by the square of the
  // distance: the flame is shown at a small part of its true brightness against the night, and a real one
  // is picked out by the eye for miles.)
  float core = max(px, 1.25);
  // (a house stands for the lit rooms of it, a meter and more across: its own windows show as soon as they are
  // near a pixel, and a round light over a square window is what makes a town look strung with bulbs)
  float house = step(0.6, aLampB.x);
  float far = 1.0 - mix(smoothstep(1.4, 3.0, px), smoothstep(0.55, 1.3, px), house);
  float carry = sqrt(min(px / core, 1.0));
  float point = uGlint.x * aLamp.w * T * carry * far;
  // What the air scatters on the way is not lost to the eye: it lies round the flame as a halo, wide in fog
  // and rain, nothing in clear air. A lamp close by in thick weather wears one too.
  float thick = clamp(uFog.y * 1.4 + uGlint.y * 0.6, 0.0, 1.0);
  float halo = uGlint.x * aLamp.w * (1.0 - T) * T * (0.12 + 1.2 * thick) * carry + uGlint.x * aLamp.w * thick * 0.033 * smoothstep(0.6, 3.0, px);
  float haloR = max(core * 3.0, min(1.4 * projectionMatrix[1][1] * uResolution.y * 0.5 / max(clip.w, 0.1), 90.0) * (0.35 + thick));
  float size = max(core * 2.5, haloR) * step(0.002, point + halo) * uGlint.z;
  vQ = position.xy;
  vShow = vec3(point, halo, core / max(size, 1e-3));
  gl_Position = clip + vec4(position.xy * size * 2.0 / uResolution * clip.w, 0.0, 0.0);
  if (clip.w < 0.1 || size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,lg=`
precision highp float;
in vec2 vQ;
in vec3 vShow;
uniform vec3 uFlame;
out vec4 outColor;
void main() {
  float r = length(vQ);
  if (r >= 1.0) discard;
  float c = r / max(vShow.z, 1e-3);
  float point = exp(-c * c * 1.6);
  float halo = (1.0 - r) * (1.0 - r);
  outColor = vec4(uFlame * (vShow.x * point + vShow.y * halo * halo), 0.0);
}`,ug=new sa,dg=new J,fg=new Nr,pg=class{lit=0;tint=[];indoor=new Uint8Array(ng);held=-1;covered=!1;enabled=!0;limit=5;glints;cx=new Float32Array(ng*8);n=0;order=[];glintAttr;glintAttrB;glintU={uCamPos:$.uCamPos,uResolution:$.uResolution,uFog:$.uFog,uGlint:{value:new W},uFlame:{value:new W(...ag)}};constructor(){let e=new jc;e.setAttribute(`position`,new Er(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3)),this.glintAttr=new Yi(new Float32Array(tg*4),4),this.glintAttr.setUsage(Xe),e.setAttribute(`aLamp`,this.glintAttr),this.glintAttrB=new Yi(new Float32Array(tg*2),2),this.glintAttrB.setUsage(Xe),e.setAttribute(`aLampB`,this.glintAttrB),e.instanceCount=0;let t=new Ss({glslVersion:Ze,vertexShader:cg,fragmentShader:lg,uniforms:this.glintU,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201});this.glints=new ji(e,t),this.glints.frustumCulled=!1,this.glints.renderOrder=30,this.glints.name=`lamp glints`,this.glints.visible=!1}add(e,t,n,r,i,a=1,o=.16,s=.45,c=!1,l,u=!1){if(this.n>=447&&!u||this.n>=ng||this.n>=tg&&!r||this.lit<=0&&!c)return;u&&(this.held=this.n),this.tint[this.n]=l,this.indoor[this.n]=Number(c),this.covered||=c;let d=this.n++*8,f=this.cx;f[d]=e,f[d+1]=t,f[d+2]=n,f[d+3]=r,f[d+4]=i,f[d+5]=a,f[d+6]=o,f[d+7]=s}commit(e,t){let n=e.position;this.lit=ip(.04,.4,t.night);let r=og,i=this.cx,a=this.n,o=this.held;this.held=-1,this.n=0;let s=this.covered;if(this.covered=!1,!s&&this.lit<=0||a===0||!this.enabled){r.uLampCount.value=0,this.glints.visible=!1;return}let c=this.order;c.length=0,ug.setFromProjectionMatrix(dg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let e=0;e<a;e++){let t=e*8;i[t+3]<=0||Math.hypot(i[t]-n.x,i[t+1]-n.y,i[t+2]-n.z)-Math.abs(i[t+4])>=rg||(fg.center.set(i[t],i[t+1],i[t+2]),fg.radius=Math.abs(i[t+4]),ug.intersectsSphere(fg)&&c.push(e))}let l=e=>e===o?-900:Math.hypot(i[e*8]-n.x,i[e*8+1]-n.y,i[e*8+2]-n.z)-Math.abs(i[e*8+4]);c.sort((e,t)=>l(e)-l(t));let u=Math.min(this.limit,12),d=c.length>u?Math.max(l(c[u]),1):rg,f=(40/Math.max(t.exposure,1))**.75,p=f*this.lit,m=Math.min(c.length,u);for(let e=0;e<m;e++){let t=c[e]*8,n=Math.max(l(c[e]),0),a=c[e]===o?1:np((d-n)/(.3*d+4)),s=i[t+3]*(this.indoor[c[e]]?f:p)*a;r.uLampPos.value[e].set(i[t],i[t+1],i[t+2],i[t+4]);let u=this.tint[c[e]]??ig;r.uLampCol.value[e].set(u[0]*s,u[1]*s,u[2]*s)}r.uLampCount.value=m;{let e=0,t=0,n=0,i=0;for(let i=0;i<m;i++){let a=r.uLampPos.value[i];e+=a.x,t+=a.y,n+=a.z}m&&(e/=m,t/=m,n/=m);for(let a=0;a<m;a++){let o=r.uLampPos.value[a];i=Math.max(i,Math.hypot(o.x-e,o.y-t,o.z-n)+Math.abs(o.w))}r.uLampBound.value.set(e,t,n,i)}let h=this.glintAttr.array,g=this.glintAttrB.array,_=0;for(let e=0;e<a;e++){let t=e*8;if(!(i[t+5]<=0)){if(_===tg)break;h[_*4]=i[t],h[_*4+1]=i[t+1],h[_*4+2]=i[t+2],h[_*4+3]=i[t+5],g[_*2]=i[t+6],g[_*2+1]=i[t+7],_++}}Lf(this.glintAttr,_),Lf(this.glintAttrB,_),this.glints.geometry.instanceCount=_,this.glints.visible=_>0,this.glintU.uGlint.value.set(mg(t.exposure,3.6),np(t.rain),this.lit)}};function mg(e,t){return t*(Math.max(e,1)/60)**.15/Math.max(e,.05)}var hg=new pg,gg=.2,_g=10,vg=22,yg=8,bg=36,xg=Math.PI/bg,Sg=32;function Cg(e,t,n){e+=yg*.5,t+=yg*.5;let r=Math.SQRT2*6+Sg/(gg*2**n),i=Math.hypot(e,t);if(i<=r)return 0;let a=Math.asin(r/i),o=Math.atan2(e,-t);return Math.sign(o)*Math.max(0,Math.floor((Math.abs(o)-a)/xg))}var wg=class{geometry=new Vr;axis=new U(1,0);start=new Uint32Array(74);constructor(){let e=new Float32Array(94090),t=new Float32Array(3*e.length),n=Array.from({length:73},()=>[]),r=0;for(let i=0;i<_g;i++){let a=r;for(let n=-48;n<=48;n++)for(let a=-48;a<=48;a++)t[r*3]=a,t[r*3+1]=n,t[r*3+2]=i,i===9&&(Math.abs(a)===48||Math.abs(n)===48)&&(e[r]=1),r++;for(let e=-48;e<48;e+=yg)for(let t=-48;t<48;t+=yg){let r=n[bg+Cg(t,e,i)];for(let n=e;n<e+yg;n++)for(let e=t;e<t+yg;e++){if(i>0&&e>=-22&&e<vg&&n>=-22&&n<vg)continue;let t=a+(n+48)*97+e+48,o=t+1,s=t+97,c=s+1;e+n&1?r.push(t,s,o,o,s,c):r.push(t,s,c,t,c,o)}}}let i=new Uint32Array(n.reduce((e,t)=>e+t.length,0));for(let e=0;e<n.length;e++)i.set(n[e],this.start[e]),this.start[e+1]=this.start[e]+n[e].length;let a=this.geometry;a.setAttribute(`position`,new Er(t,3)),a.setAttribute(`aSkirt`,new Er(e,1)),a.setIndex(new Er(i,1)),a.boundingSphere=new Nr(new W,1e7)}update(e,t){let n=e.matrixWorld.elements,r=e.projectionMatrix.elements,i=this.axis;Math.abs(n[8])>Math.abs(n[10])?i.set(0,-Math.sign(n[8])):i.set(n[10]<0?-1:1,0);let a=0,o=0;for(let e=-1;e<=1;e+=2)for(let s=-1;s<=1;s+=2){let c=t?s<0?t.x:t.z:s,l=t?e<0?t.y:t.w:e,u=(c+r[8])/r[0],d=(l+r[9])/r[5],f=n[0]*u+n[4]*d-n[8],p=n[2]*u+n[6]*d-n[10],m=Math.atan2(f*i.x+p*i.y,f*i.y-p*i.x);a=Math.min(a,m),o=Math.max(o,m)}if(r[11]!==-1||!(o-a<Math.PI-1e-4)){this.geometry.setDrawRange(0,1/0);return}let s=Math.max(-a,o);s>=Math.PI*.5&&(a=-s,o=s);let c=this.start[bg+Math.floor(a/xg)],l=this.start[bg+Math.ceil(o/xg)+1];this.geometry.setDrawRange(c,l-c)}},Tg=60,Eg=.9/.22,Dg=3,Og=.5,kg=.6,Ag=`
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
in vec3 position;
in float aSkirt;
uniform vec2 uAxis;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uCamPos;
uniform float uSpacing;     // level-0 cell size in meters (already scaled for camera height)
uniform float uLodBlend;    // 0..1: level 0 fully morphed to level 1 ahead of a scale change
uniform sampler2DArray uDisp;  // the four cascades' displacement, a layer each
uniform vec4 uLengths;
uniform sampler2D uLandShade; // green: shelter, how much of the open sea's waves reach each place (landshade.ts)
uniform vec4 uLandRect;       // xy = world min, zw = 1/size ; zw == 0: no map
#ifdef SURF
uniform sampler2D uLandHeight; // ground and sea bed, meters (landshade.ts)
out vec2 vBed;                // depth of water here; how open the sea is before this shore, 0..1
#endif
uniform sampler2D uIntDisp;   // displacement of the surface by the interactive water (interact.ts), mipmapped
uniform vec4 uIntRect;        // xy = world min, zw = 1/size ; zw == 0: off
uniform float uIntCell;       // meters per texel of it
uniform float uDispScale;
uniform float uTime;
centroid out vec3 vWorld;
centroid out vec2 vXZ;
out float vViewZ;
out float vShore;
uniform sampler2D uDisc;      // one texel: how much of the sun's and the moon's disc shows through the cloud, 0..1
flat out vec2 vDisc;

const float HALF = ${48 .toFixed(1)};
const float TEXN = ${256 .toFixed(1)};

vec3 cascade(float layer, float L, vec2 xz, float spacing) {
  float texel = L / TEXN;
  float lod = max(0.0, log2(spacing / texel) + 0.5);
  return textureLod(uDisp, vec3(xz / L + 0.5 / TEXN, layer), lod).xyz;
}

void main() {
  vDisc = texelFetch(uDisc, ivec2(0), 0).xy;
  float level = position.z;
  float s = uSpacing * exp2(level);
  vec2 snapped = floor(uCamPos.xz / (2.0 * s) + 0.5) * (2.0 * s);
  vec2 g = mat2(uAxis, vec2(-uAxis.y, uAxis.x)) * position.xy;
  vec2 wp = snapped + g * s;
  vec2 dc = abs(wp - uCamPos.xz);
  float d = max(dc.x, dc.y);
  float R = HALF * s;
  float k = smoothstep(0.58 * R, 0.83 * R, d);
  if (level < 0.5) k = max(k, uLodBlend);
  vec2 odd = fract(g * 0.5) * 2.0;
  wp -= odd * s * k;
  float effS = s * (1.0 + k);
  wp = mix(wp, uCamPos.xz + (wp - uCamPos.xz) * ${Tg.toFixed(1)}, aSkirt);

  vec3 disp = cascade(0.0, uLengths.x, wp, effS)
            + cascade(1.0, uLengths.y, wp, effS)
            + cascade(2.0, uLengths.z, wp, effS)
            + cascade(3.0, uLengths.w, wp, effS);
  float shore = 1.0;
  if (uLandRect.z > 0.0) {
    vec2 suv = (wp - uLandRect.xy) * uLandRect.zw;
    shore = textureLod(uLandShade, suv, 0.0).g;
  }
  vShore = shore;
#ifdef SURF
  vBed = vec2(60.0, 0.0);
  if (uLandRect.z > 0.0 && shore < 0.75) {
    vec2 suv = (wp - uLandRect.xy) * uLandRect.zw, c = vec2(9.0 * uLandRect.z, 0.0);
    float bed = -textureLod(uLandHeight, suv, 0.0).r;
    // Seaward is down the slope of the bed. A shore is open if there is deep water off it, and goes on being.
    vec2 down = vec2(textureLod(uLandHeight, suv - c.xy, 1.0).r - textureLod(uLandHeight, suv + c.xy, 1.0).r,
                     textureLod(uLandHeight, suv - c.yx, 1.0).r - textureLod(uLandHeight, suv + c.yx, 1.0).r);
    down *= uLandRect.z / max(length(down), 0.05);
    float off = min(-textureLod(uLandHeight, suv + down * 110.0, 3.0).r, -textureLod(uLandHeight, suv + down * 260.0, 4.0).r);
    vBed = vec2(bed, smoothstep(2.0, 13.0, off));
  }
#endif
  disp *= (1.0 - aSkirt) * shore * uDispScale;
  vec3 world = vec3(wp.x + disp.x, disp.y, wp.y + disp.z);
  // Once the swell has spent itself in the shallows, a thin sheet of
  // water still runs up the beach. The shelter gradient points seaward.
  // Use it as the wave coordinate so the last wash rounds each cove.
  float reach = (1.0 - smoothstep(0.18, 0.5, shore)) * (1.0 - smoothstep(26.0, 61.0, d));
  if (reach > 0.0) {
    float phase = shore * 24.0 + uTime * 1.56 + sin(dot(wp, vec2(.22, .37)) + uTime * .24) * .78;
    float runup = sin(phase) + .41 * sin(dot(wp, vec2(.64,-.56)) + uTime * 2.14);
    world.y += reach * (.026 + .062 * runup + .015 * sin(phase * 2.0 + dot(wp, vec2(2.13,.94))));
  }
  // the waves that hulls and shot have made, near the eye
  if (uIntRect.z > 0.0) {
    vec2 iuv = (wp - uIntRect.xy) * uIntRect.zw;
    vec2 ie = min(iuv, 1.0 - iuv);
    float im = min(ie.x, ie.y);
    if (im > 0.0) world += textureLod(uIntDisp, iuv, max(0.0, log2(effS / uIntCell) + 0.5)).xyz * smoothstep(0.0, 0.06, im) * (1.0 - aSkirt);
  }
  vXZ = wp;
  vWorld = world;
  vec4 view = viewMatrix * vec4(world, 1.0);
  vViewZ = -view.z;
  gl_Position = projectionMatrix * view;
}`,jg=`
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
${Jp}
${qp}
${Qh}
centroid in vec3 vWorld;
centroid in vec2 vXZ;
in float vViewZ;
in float vShore;
in vec2 vBed;
out vec4 outColor;

uniform vec3 uCamPos;
uniform float uTime;
uniform sampler2DArray uDeriv;    // the four cascades' slopes, slope variance and fold memory, a layer each
uniform vec4 uLengths;
uniform vec3 uSunDir, uMoonDir, uSunLight, uMoonLight;
uniform sampler2D uSceneColor, uSceneDepth;
uniform sampler2D uMirror;       // the mirror image of what stands on the sea, a fraction of the picture's size (the mirror passes, below)
uniform float uMirrorCell;       // pixels of the picture to one of its, each way
uniform vec2 uResolution;
uniform sampler2D uFoamTex;
uniform sampler2D uWakeMap;      // r foam, g/b slope offset, a calm
uniform vec4 uWakeRect;          // xy world min, zw 1/size
uniform sampler2D uWeatherMap;
uniform vec4 uCloudShadow;
flat in vec2 vDisc;              // how much of the sun's and the moon's disc shows through the cloud, 0..1
uniform vec3 uSunBeam;           // ... and through the low air when it stands near the horizon (env.ts lowVeil)
uniform vec3 uMoonBeam;
uniform vec3 uAbsorb;
uniform vec3 uScatter;
uniform float uWindSpeed;
uniform float uFoamBias;         // fold-memory threshold: higher = more whitecaps
uniform float uRain;
uniform float uNight;
uniform vec4 uFlash;
uniform float uDebug;
${sg}
uniform vec4 uHullA[4];   // x, z, sin(heading), cos(heading)
uniform vec4 uHullB[4];   // half length (0 = unused), y, roll (+ = starboard side down), pitch (+ = bow up)
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

uniform sampler2D uHullTex;      // every class's sections: half-breadth at 24 stations bow to stern (across), 8 heights to a class (down)
uniform vec4 uHullC[4];          // per hull: lowest height, height step, transom z, the first row of her class (-1: no sections)
float hullHalf(float row, float f) {
  int k = int(floor(f)), r = int(row + 0.5);
  return mix(texelFetch(uHullTex, ivec2(k, r), 0).r, texelFetch(uHullTex, ivec2(min(k + 1, 23), r), 0).r, f - float(k));
}

const float TEXN = ${256 .toFixed(1)};
// The moon's path on the water against what its light would make of it: kept below the full strength, so that under
// a bright moon the sea shows a lane of broken light toward it and not a lit sheet round the ship.
const float MOON_PATH = 0.6;

float fresnelRough(float cosI, float sigma) {
  float c = clamp(cosI, 0.0, 1.0);
  return 0.02 + 0.98 * pow(1.0 - c, 5.0 * exp(-2.69 * sigma)) / (1.0 + 22.7 * pow(sigma, 1.5));
}

vec3 envSample(vec3 d, float lod) {
  d.y = abs(d.y);
  return textureLod(uEnvPano, domeUv(d), lod).rgb;
}

// Beckmann lobe on slope variance; returns reflected radiance per unit irradiance.
float glitter(vec3 N, vec3 V, vec3 L, float sigma2) {
  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 1e-4);
  float nv = max(dot(N, V), 0.03);
  float nl = max(dot(N, L), 0.0);
  float vh = max(dot(V, H), 1e-4);
  float a2 = 2.0 * sigma2;
  float nh2 = nh * nh;
  float tan2 = (1.0 - nh2) / nh2;
  float D = exp(-tan2 / a2) / (PI * a2 * nh2 * nh2);
  float G = min(1.0, min(2.0 * nh * nv / vh, 2.0 * nh * nl / vh));
  float F = 0.02 + 0.98 * pow(1.0 - vh, 5.0);
  return F * D * G / (4.0 * nv) * step(0.0, L.y);
}

${eg}

float cloudShade(vec3 world) {
  if (uCloudShadow.x <= 0.0) return 1.0;
  // Project along the sun direction up to the cloud deck.
  vec3 L = normalize(uSunDir.y > 0.02 ? uSunDir : uMoonDir);
  vec2 p = world.xz + L.xz / max(L.y, 0.08) * 1700.0;
  float cov = textureLod(uWeatherMap, p / 56000.0 + uCloudShadow.zw, 1.0).r;
  float shade = smoothstep(1.0 - uCloudShadow.y - 0.08, 1.0 - uCloudShadow.y + 0.22, cov);
  shade = max(shade, smoothstep(0.74, 0.97, uCloudShadow.y));   // a full deck has no holes (as the clouds drawn: clouds.ts coverAt)
  return 1.0 - shade * uCloudShadow.x;
}

void main() {
  // No sea inside a hull: find this piece of water in the ship's own frame (as she lies, heeled and pitched)
  // and drop it if it falls within her planking at that height. Above her rail it is dropped within her rail's
  // outline, so a sea that rears higher than her side alongside never shows inboard, in a boat or on a deck.
  for (int i = 0; i < 4; i++) {
    float hl = uHullB[i].x;
    if (hl <= 0.0) continue;
    vec2 d = vWorld.xz - uHullA[i].xy;
    float lx = d.x * uHullA[i].w + d.y * uHullA[i].z;
    float lz = -d.x * uHullA[i].z + d.y * uHullA[i].w;
    if (abs(lz) >= hl) continue;
    float ly = vWorld.y - uHullB[i].y + uHullB[i].z * lx + uHullB[i].w * lz;
    lx -= uHullB[i].z * ly;
    vec4 hc = uHullC[i];
    if (hc.w > -0.5) {
      if (lz > hc.z) continue;
      float f = clamp(lz / hl * 0.5 + 0.5, 0.0, 1.0) * 23.0;
      float g = clamp((ly - hc.x) / hc.y, 0.0, 6.999);
      float j = floor(g);
      if (abs(lx) < mix(hullHalf(hc.w + j, f), hullHalf(hc.w + j + 1.0, f), g - j)) discard;
    } else {
      // no model to go by: a point at the stem, most of her beam kept to the transom
      float t = abs(lz) / (hl * 0.94);
      if (t < 1.0 && abs(lx) < hl * 0.3 * (lz > 0.0 ? 1.0 - 0.42 * pow(t, 3.0) : 1.0 - pow(t, 2.1))) discard;
    }
  }
  vec3 Vv = uCamPos - vWorld;
  float dist = length(Vv);
  vec3 V = Vv / dist;

  // ---- slopes and their variance from the four cascades
  vec4 d0 = texture(uDeriv, vec3(vXZ / uLengths.x + 0.5 / TEXN, 0.0));
  vec4 d1 = texture(uDeriv, vec3(vXZ / uLengths.y + 0.5 / TEXN, 1.0));
  vec4 d2 = texture(uDeriv, vec3(vXZ / uLengths.z + 0.5 / TEXN, 2.0));
  vec4 d3 = texture(uDeriv, vec3(vXZ / uLengths.w + 0.5 / TEXN, 3.0));
  // Fine ripples fade with distance a little faster than the mips alone would do (kills tiling shimmer).
  float f3 = 1.0 / (1.0 + dist * 0.012);
  float f2 = 1.0 / (1.0 + dist * 0.0025);
  vec2 slope = (d0.xy + d1.xy + d2.xy * f2 + d3.xy * f3) * vShore;
  float m2 = d0.z + d1.z + d2.z + d3.z;
  float mean2 = dot(d0.xy, d0.xy) + dot(d1.xy, d1.xy) + dot(d2.xy, d2.xy) * f2 * f2 + dot(d3.xy, d3.xy) * f3 * f3;
  float variance = max(m2 - mean2, 0.0) * 0.5 * vShore * vShore;   // per axis

  // ---- wake field
  vec4 wake = vec4(0.0);
  vec2 wuv = (vXZ - uWakeRect.xy) * uWakeRect.zw;
  if (uWakeRect.z > 0.0 && wuv.x > 0.0 && wuv.x < 1.0 && wuv.y > 0.0 && wuv.y < 1.0) {
    wake = texture(uWakeMap, wuv);
    vec2 edge = smoothstep(vec2(0.0), vec2(0.04), wuv) * smoothstep(vec2(0.0), vec2(0.04), 1.0 - wuv);
    wake *= edge.x * edge.y;
    wake.a = min(wake.a, 1.0);
  }
  slope = slope * (1.0 - 0.75 * wake.a) + wake.gb;

  // Capillary roughness the cascades do not resolve (Cox-Munk remainder), plus rain pitting.
  float sigma2 = variance + 0.0006 + 0.00022 * uWindSpeed + uRain * 0.012 + wake.r * 0.01;
  sigma2 = max(sigma2, 3.0e-4);
  float sigma = sqrt(sigma2);

  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  float nv = dot(N, V);
  // A normal facing away from the eye cannot be seen: bend it back.
  if (nv < 0.02) { N = normalize(N + V * (0.02 - nv)); nv = dot(N, V); }

  // ---- reflection
  float F = fresnelRough(nv, sigma);
  vec3 R = reflect(-V, N);
  // Rough water seen at grazing angles shows the sky from higher up than a mirror would.
  R.y = abs(R.y) + sigma * 0.35 * (1.0 - nv);
  R = normalize(R);
  float lod = clamp(log2(max(2.0 * sigma / 0.0123, 1.0)), 0.0, 7.0);
  vec3 refl = envSample(R, lod);
  // what stands on the sea near the eye is mirrored in it: broken up by the waves, fainter as the sea roughens
  // (the image is carried by the longer waves; the ripples only scatter it, which is what the fade with roughness is for.
  // Walked along the ripples' own normals it would break into single stray pixels of hull color.)
  // (The image is made before the sea is drawn, smaller than the picture: see the mirror passes. Read here between
  // its pixels, half a pixel of it over: MIRROR_SMOOTH_FRAG says why. rgb is already times how much of an image there is.)
  if (dist < 900.0) {
    vec4 mir = textureLod(uMirror, (gl_FragCoord.xy / uMirrorCell - 0.5) / vec2(textureSize(uMirror, 0)), 0.0);
    float much = mix(1.0, 0.45, smoothstep(0.06, 0.24, sigma)) * (1.0 - smoothstep(600.0, 900.0, dist));
    refl = refl * (1.0 - mir.a * much) + mir.rgb * much;
  }

  vec2 suv = gl_FragCoord.xy / uResolution;
  // ---- direct light
  float shade = cloudShade(vWorld);
  vec3 sunE = uSunLight * shade;
  vec3 moonE = uMoonLight * shade;
  // land between this water and the light: an island's shadow lies on the sea
  float land = landShade(vec3(vWorld.x, 0.0, vWorld.z), 0.0);
  // ... and a ship between it and the light: her shadow lies on the water alongside
  land *= shipShade(vWorld, .0006, 2.2);
  if (uSunDir.y > -0.03) sunE *= land; else moonE *= land;
  // the glitter is the light's own image: cloud across the sun or moon takes it away
  float discSun = mix(0.08, 1.0, smoothstep(0.12, 0.75, vDisc.x));
  // (a moon in the daytime sky throws no path on the water that the eye can pick out)
  // (and the moon's path is a quieter thing than the sun's: a broken lane of light, never a sheet)
  float discMoon = mix(0.15, 1.0, smoothstep(0.12, 0.75, vDisc.y)) * mix(0.06, 1.0, uNight) * MOON_PATH;
  // The smooth lobe is the envelope of the glitter. Inside it the sea glints facet by facet: evaluate a
  // tight lobe on the un-averaged fine slopes, so sparkles sit on real wavelets and twinkle as they move.
  vec4 h2 = texture(uDeriv, vec3(vXZ / uLengths.z + 0.5 / TEXN, 2.0), -2.0);
  vec4 h3 = texture(uDeriv, vec3(vXZ / uLengths.w + 0.5 / TEXN, 3.0), -2.5);
  vec2 slopeHi = (d0.xy + d1.xy + h2.xy + h3.xy * (0.4 + 0.6 * f3)) * vShore * (1.0 - 0.75 * wake.a) + wake.gb;
  vec3 Nh = normalize(vec3(-slopeHi.x, 1.0, -slopeHi.y));
  float sHi = 0.0016 + 0.00012 * uWindSpeed + uRain * 0.01;
  float gs = glitter(N, V, uSunDir, sigma2), gm = glitter(N, V, uMoonDir, sigma2);
  float gsHi = glitter(Nh, V, uSunDir, sHi), gmHi = glitter(Nh, V, uMoonDir, sHi);
  // seen from above the smooth lobe would be one white sheet: keep it as a faint sheen there
  float cap = mix(160.0, 0.35, smoothstep(0.1, 0.5, nv));
  float nearK = 1.0 / (1.0 + dist * 0.0009);
  vec3 spec = sunE * uSunBeam * discSun * (min(gs, cap) * mix(1.0, 0.35, nearK) + min(gsHi, 46.0) * 0.55 * nearK)
            + moonE * uMoonBeam * discMoon * (min(gm, cap * 2.0) * mix(1.0, 0.35, nearK) + min(gmHi, 90.0) * 0.55 * nearK);
  // Lamps near the eye (lamps.ts): a lantern's flame lies on the water as the moon's does, a broken path toward
  // the eye, and what it throws on the sea lights the foam and the churned water of a wake. (The path is only
  // looked for where the lamp stands near the mirror of the line of sight: nowhere else can a wave send it
  // to the eye, and that is most of the sea.)
  vec3 lampE = vec3(0.0);
  if (lampsNear(vWorld)) for (int i = 0; i < 12; i++) {
    if (i >= uLampCount) break;
    vec3 Ll;
    vec3 e = lampAt(i, vWorld, Ll);
    if (e.r <= 0.0) continue;
    lampE += e * max(dot(N, Ll), 0.0);
    if (dot(Ll, vec3(-V.x, V.y, -V.z)) > 0.55)
      spec += e * (min(glitter(N, V, Ll, sigma2), cap * 2.0) * mix(1.0, 0.35, nearK) + min(glitter(Nh, V, Ll, sHi), 90.0) * 0.55 * nearK);
  }

  // ---- water body: refracted scene through absorbing water, plus light scattered back up
  float sceneZ = linearDepth(texture(uSceneDepth, suv).r);
  // The picture of the world was drawn with several samples to the pixel, but its depth is kept as one of them. At
  // the edge of anything that stands in front of the sea (a rope, a yard, the leech of a sail, her own rail seen
  // from her deck) that one may be the thing's, though the sea still shows in the rest of the pixel and is drawn
  // there. Taken for the bed it is a bed nearer than the surface: no water over it at all, so the pixel was given
  // the thing's own color unabsorbed and the bright line of a shore, and every rope against the sea ran in a
  // string of pale dots. What lies behind this water is what lies behind it in the pixel beside; and where no
  // pixel beside says, open water.
  if (sceneZ < vViewZ - (0.25 + 0.012 * vViewZ)) {
    ivec2 at = ivec2(gl_FragCoord.xy), top = ivec2(uResolution) - 1;
    sceneZ = uNearFar.y;
    for (int i = 0; i < 8; i++) {
      ivec2 q = clamp(at + (i < 4 ? 1 : 2) * ivec2((i & 1) == 0 ? ((i & 2) == 0 ? 1 : -1) : 0, (i & 1) == 1 ? ((i & 2) == 0 ? 1 : -1) : 0), ivec2(0), top);
      float z = linearDepth(texelFetch(uSceneDepth, q, 0).r);
      if (z >= vViewZ) { sceneZ = z; suv = (vec2(q) + 0.5) / uResolution; break; }
    }
  }
  float thick0 = sceneZ - vViewZ;
  // How near this water is to where the sea meets something solid, for the foam that lies there: 1 at the outer
  // edge of the bright line along the land, ${Eg.toFixed(2)} at the outer edge of the swash. It is taken from how much water
  // the line of sight passes through before the bed (or a quay, or a hull). Looking down, that is the distance
  // from the land: 0.22 m of it for the bright line. Looking along the sea it is the depth of the water that
  // counts (the bright line lies where there are 6 cm of it), because the water a low line of sight passes
  // through to reach a shelving beach shrinks to nothing, and a line drawn by that alone is thinner than a pixel:
  // it showed as a row of dashes.
  float sightUp = max(V.y, 0.02);
  float shoreU = thick0 * dist / vViewZ / max(0.06 / sightUp, 0.22 / sqrt(1.0 - min(sightUp * sightUp, 0.9)));
  // ... and how much of that one pixel spans (taken here, before anything is decided by it)
  float shoreSpan = fwidth(shoreU);
  // Use explicit derivatives for the sub-centimetre bubbles in the
  // divergent band of fragments where the sea runs out.
  vec2 dSurfX = dFdx(vXZ), dSurfY = dFdy(vXZ);
  vec2 offs = N.xz * 0.045 * clamp(thick0 * 0.4, 0.0, 1.0) / (1.0 + vViewZ * 0.02);
  vec2 ruv = clamp(suv + offs, vec2(0.002), vec2(0.998));
  float sceneZ2 = linearDepth(texture(uSceneDepth, ruv).r);
  if (sceneZ2 < vViewZ + 0.02) { ruv = suv; sceneZ2 = sceneZ; }
  float thick = max(sceneZ2 - vViewZ, 0.0);
  vec3 bed = texture(uSceneColor, ruv).rgb;
  float depthV = thick * clamp(0.25 + 0.75 * V.y, 0.0, 1.0);
  vec3 T = exp(-uAbsorb * (thick + depthV));
  if (sceneZ2 > uNearFar.y * 0.5) T = vec3(0.0);   // nothing behind: open water

  // Sky irradiance from the heavily blurred dome.
  vec3 skyE = (textureLod(uEnvPano, vec2(0.25, 0.86), 7.0).rgb + textureLod(uEnvPano, vec2(0.75, 0.86), 7.0).rgb) * 0.5 * PI;
  vec3 Ed = skyE + sunE * max(uSunDir.y, 0.0) + moonE * max(uMoonDir.y, 0.0) + lampE * 0.5;
  Ed += uFlash.w * vec3(0.7, 0.8, 1.0) * 2.0;
  vec3 body = bed * T + uScatter * Ed * (1.0 - T);
  // churned water is full of air: the bubbles turn the light back before the sea has taken more than its red,
  // so a fresh wake is pale and milky-green under the foam, and stays so after the foam has gone
  float aer = min(wake.a * 1.5, 1.0);
  // ---- surf. Where the swell first feels the bottom it stands up, breaks, and comes in as a line of white that
  // follows the shore: steep in front, torn out behind, gone by the time the next one is up. It comes in at the
  // speed of a wave in that depth of water, so the lines crowd together as it shoals. A line is never the length
  // of a beach: it breaks here before it breaks there.
  float surf = 0.0;
  {
    float swell = 0.3 + 0.085 * uWindSpeed, deepest = 2.6 * swell;
    float reach = vBed.y * smoothstep(deepest, deepest * 0.5, vBed.x) * smoothstep(-0.25, 0.12, vBed.x);
    vec2 w1 = texture(uFoamTex, vXZ * 0.0031 + 0.13).rg;
    float ph = (uTime + 9.0 * sqrt(max(vBed.x, 0.0)) + 11.0 * w1.r) / 7.5, pw = fwidth(ph);
    if (reach > 0.003) {
      float n = floor(ph), p = fract(ph);
      float gate = smoothstep(0.18, 0.46, textureLod(uFoamTex, vXZ * 0.0107 + n * vec2(0.37, 0.71), 0.0).r + 0.22 * w1.g);
      float line = smoothstep(0.0, 0.05, p) * pow(1.0 - p, 1.7);
      surf = reach * mix(1.25 * line * gate, 0.3, smoothstep(0.3, 1.0, pw));
      aer = max(aer, reach * (0.3 + 0.5 * line * gate));
    }
  }
  body = mix(body, exp(-uAbsorb * 2.6) * Ed * (0.3 / PI), aer * 0.7);

  // Light through the thin tops of waves when looking toward a low sun.
  vec3 Lk = uSunDir.y > -0.05 ? uSunDir : uMoonDir;
  vec3 Ek = uSunDir.y > -0.05 ? sunE : moonE;
  float toward = pow(max(dot(-V, vec3(Lk.x, 0.0, Lk.z)) / max(length(Lk.xz), 1e-3), 0.0), 3.0);
  float crest = clamp(vWorld.y * 0.45 + 0.15, 0.0, 1.5) * (0.4 + 0.6 * clamp(length(slope) * 3.0, 0.0, 1.0));
  vec3 sss = Ek * vec3(0.012, 0.085, 0.075) * toward * crest * (1.0 - clamp(Lk.y * 1.6, 0.0, 0.85));
  body += sss * (1.0 - T * 0.8);

  vec3 color = body * (1.0 - F) + refl * F + spec;

  // ---- foam: breaking crests (fold memory), wakes, the shoreline
  float fold = d0.a + d1.a + d2.a;
  float crestFoam = clamp((uFoamBias - fold) * 2.2, 0.0, 1.0) * vShore;
  float foamBase = clamp(crestFoam + wake.r + surf, 0.0, 1.0);
  // The shoreline: swash, thin lines of foam running up the beach, and a bright edge where water meets land.
  // Both are bands along the land, and far off (or seen low) a band is narrower than a pixel. So each is taken
  // over the whole of what this pixel covers of the water: how much of the pixel the band lies across, and how
  // strong the foam is there. A band a tenth of a pixel wide is then a tenth of the foam all along its length,
  // not all of it in one pixel in ten.
  float swashIn = 0.0, edgeIn = 0.0, swashAmt = 0.0, edgeAmt = 0.0;
  if (sceneZ < uNearFar.y * 0.5 && shoreU - 0.5 * shoreSpan < ${Eg.toFixed(2)} && shoreSpan < 20.0) {
    // (what the pixel covers, from the land outward; land itself, where the picture's depth says the pixel's
    // middle is ashore, is none of it)
    float lo = max(shoreU - 0.5 * shoreSpan, 0.0), hi = max(shoreU + 0.5 * shoreSpan, lo + 0.02);
    float per = 1.0 / (hi - lo);
    // (each band is full at the land and falls away smoothly to its outer edge: the sum of that over a stretch)
    vec2 ue = min(vec2(lo, hi), 1.0), us = min(vec2(lo, hi) * ${(1/Eg).toFixed(4)}, 1.0);
    vec2 me = ue - ue * ue * ue + 0.5 * ue * ue * ue * ue, ms = us - us * us * us + 0.5 * us * us * us * us;
    // (a pixel that takes in far more than both bands is the foot of a cliff seen from a mile off, or the edge of
    // a hull against deep water: no shore to draw)
    float thin = 1.0 - smoothstep(8.0, 20.0, shoreSpan);
    edgeIn = clamp((min(hi, 1.0) - lo) * per, 0.0, 1.0);
    swashIn = clamp((min(hi, ${Eg.toFixed(2)}) - lo) * per, 0.0, 1.0);
    float edge = (me.y - me.x) * per / max(edgeIn, 1e-3), swash = ${Eg.toFixed(2)} * (ms.y - ms.x) * per / max(swashIn, 1e-3);
    // A hull is not a shore, nor is a floating spar. The same shallow line of sight is found where planking goes
    // down into the water, and swash laid there is a white band cut to the shape of whatever of it is under: a
    // ship's own foam is the water she breaks (the wake map), which lies where she breaks it. Things afloat mark
    // themselves in the picture's alpha (materials.ts, SW_AFLOAT).
    thin *= smoothstep(0.25, 0.75, textureLod(uSceneColor, suv, 0.0).a);
    edgeIn *= thin; swashIn *= thin;
    // the lap of it, in lines along the shore (evened out where a pixel takes in a whole line or more)
    float lap = 0.5 + 0.5 * sin(0.5 * (lo + min(hi, ${Eg.toFixed(2)})) * 1.54 - uTime * 1.4 + (vXZ.x + vXZ.y) * 0.13);
    swashAmt = 0.85 * swash * (0.25 + 0.5 * mix(0.375, lap * lap, clamp(1.0 - shoreSpan / 3.0, 0.0, 1.0)));
    edgeAmt = 0.85 * 0.8 * edge;
  }
  if (foamBase + swashIn > 0.001) {
    vec2 fuv = vXZ * 0.07;
    float t1 = texture(uFoamTex, fuv + vec2(uTime * 0.004, 0.0)).r;
    float t2 = texture(uFoamTex, fuv * 2.63 + vec2(0.37, uTime * 0.007)).g;
    float lace = t1 * 0.6 + t2 * 0.4;
    // Soft-edged film: thick foam is solid, thin foam breaks into lace. (Three of it: the open sea's own foam,
    // that with the swash, and that with the swash and the bright edge; then as much of each as the pixel holds.)
    vec3 amt = min(vec3(foamBase, foamBase + swashAmt, foamBase + swashAmt + edgeAmt), 1.0);
    vec3 film = smoothstep(1.0 - amt * 1.25, 1.0 - amt * 1.25 + 0.42, lace + amt * 0.35);
    float cover = film.x + swashIn * (film.y - film.x) + edgeIn * (film.z - film.y);
    if (swashIn > .001 && dist < 43.) {
      // At eye level the old filtered band would be half a metre of
      // opaque white. Separate the front, the torn film behind it and
      // flecks caught in the undertow. Fade through the clear leading
      // lip so the triangle cut at the bed never reads as a hard line.
      vec2 flow = textureGrad(uFoamTex, vXZ * .189 + uTime * vec2(.017, -.011),
        dSurfX * .189, dSurfY * .189).rg;
      vec2 drift = uTime * vec2(-.013,.021);
      vec2 film1 = textureGrad(uFoamTex, vXZ * .747 + drift + flow * .037,
        dSurfX * .747, dSurfY * .747).rg;
      vec2 film2 = textureGrad(uFoamTex, vXZ * 2.74 - drift * 2.76 + film1 * .036,
        dSurfX * 2.74, dSurfY * 2.74).rg;
      float lap = .5 + .5 * sin(vShore * 24.0 + uTime * 1.56 + sin(dot(vXZ, vec2(.22,.37)) + uTime*.24)*.78);
      float wash = max(.0, shoreU) * mix(.82,1.34,flow.y) + .37*(flow.x-.39) + .13*(film1.x-.38);
      float head = 1. - smoothstep(.05, .37, abs(wash - (.21+.41*lap)));
      float tail = .76 * (1. - smoothstep(.07,.64,abs(wash - 1.3 - .55*lap)));
      float froth = dot(film1, vec2(.39,.26)) + dot(film2,vec2(.2,.15));
      float hold = .47*head + .305*tail + .3*flow.x + .11*flow.y + .092*lap;
      float micro = smoothstep(.58,1.055,froth+hold) * (.42 + .51*film2.r);
      micro *= smoothstep(.003,.133,shoreU) * (1. - smoothstep(1.76,3.99,shoreU));
      float rim = smoothstep(.17,.54,flow.x) * .14 * head;
      float local = mix(film.x, 1., swashIn * min(micro+rim,1.));
      cover = mix(local, cover, smoothstep(12.,43.,dist));
      lace = mix(lace, froth, 1. - smoothstep(10.,31.,dist));
    }
    cover *= 1.0 / (1.0 + dist * 0.0006);
    float wrap = clamp(dot(N, Lk) * 0.6 + 0.4, 0.0, 1.0);
    vec3 foamCol = vec3(0.86) * (Ek * wrap + skyE + lampE * 0.6) / PI * (0.72 + 0.28 * lace);
    color = mix(color, foamCol, cover);
  }

  if (uDebug > 0.5) {
    if (uDebug < 1.5) color = N * 0.5 + 0.5;
    else if (uDebug < 2.5) color = vec3(sigma * 4.0);
    else if (uDebug < 3.5) color = vec3(F);
    else if (uDebug < 4.5) color = refl;
    else if (uDebug < 5.5) color = body;
    else color = vec3(0.5 + wake.gb * 2.0, wake.r) * 0.2;   // the wake map: slopes and foam
  }

  color = applyAerial(color, vWorld, uCamPos);
  outColor = vec4(min(color, vec3(60000.0)), 1.0);
}`,Mg=`
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
${qp}
centroid in vec3 vWorld;
centroid in vec2 vXZ;
in float vViewZ;
in float vShore;
out vec4 outColor;

uniform vec3 uCamPos;
uniform sampler2DArray uDeriv;    // the four cascades' slopes, a layer each
uniform vec4 uLengths;
uniform sampler2D uSceneColor, uSceneDepth;
uniform float uWindSpeed, uRain;
uniform float uMirrorCell;       // pixels of the picture to one of these, each way
uniform vec3 uRayY;              // how fast a line of sight climbs per meter of depth: dot(uRayY, vec3(ndc.xy, 1))
uniform vec2 uResolution;        // of the picture of the world, not of this one
uniform sampler2D uWakeMap;      // g/b slope offset, a calm
uniform vec4 uWakeRect;          // xy world min, zw 1/size
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

const float TEXN = ${256 .toFixed(1)};

// The fan of rays this pixel of sea throws: which way it runs over the water, how high its middle ray climbs
// (radians) and how far to either side of that the slopes it does not follow spread it (one spread; the fan is
// taken two each way). Returns 0 where the sea shows no image at all, 1 where this water is hidden by something
// nearer (whose color is given, with how much of it), 2 where there is a fan to follow.
int mirrorFan(out vec4 hidden, out vec2 flat2, out float rise, out float fan) {
  hidden = vec4(0.0);
  // The slopes the ray follows: those of the waves this pixel can show, and no finer. A pixel of far water seen
  // aslant is meters long, and a wave shorter than a few of them is a different slope in every pixel: each map of
  // slopes is read no finer than ${Dg.toFixed(0)} such lengths to a texel, the long way of the pixel. (What is left out is not lost:
  // its second moment is in the maps at every level, and is what draws the image out.)
  // (All of this is worked out for every pixel, before any is turned away: how the fan changes from one pixel to
  // the next is asked for below, and can only be asked where the pixels beside this one have worked it out too.)
  vec2 fx = dFdx(vXZ), fy = dFdy(vXZ);
  float foot = sqrt(max(dot(fx, fx), dot(fy, fy)));
  // (what the sea's depth changes by from one of these pixels to the next)
  float span = fwidth(vViewZ);
  float dist = length(uCamPos - vWorld);
  vec3 lods = max(log2(${Dg.toFixed(1)} * foot * TEXN / uLengths.xyz), 0.0);
  vec4 d0 = textureLod(uDeriv, vec3(vXZ / uLengths.x + 0.5 / TEXN, 0.0), lods.x);
  vec4 d1 = textureLod(uDeriv, vec3(vXZ / uLengths.y + 0.5 / TEXN, 1.0), lods.y);
  vec4 d2 = textureLod(uDeriv, vec3(vXZ / uLengths.z + 0.5 / TEXN, 2.0), lods.z);
  // (the ripples are never followed: only how steep they are, over a patch of them, is wanted)
  float m3 = textureLod(uDeriv, vec3(vXZ / uLengths.w + 0.5 / TEXN, 3.0), 4.0).z;
  vec3 V = (uCamPos - vWorld) / dist;
  vec4 wake = vec4(0.0);
  vec2 wuv = (vXZ - uWakeRect.xy) * uWakeRect.zw;
  if (uWakeRect.z > 0.0 && wuv.x > 0.0 && wuv.x < 1.0 && wuv.y > 0.0 && wuv.y < 1.0) {
    wake = textureLod(uWakeMap, wuv, 0.0);
    vec2 edge = smoothstep(vec2(0.0), vec2(0.04), wuv) * smoothstep(vec2(0.0), vec2(0.04), 1.0 - wuv);
    wake *= edge.x * edge.y;
    wake.a = min(wake.a, 1.0);
  }
  float calm = vShore * (1.0 - 0.75 * wake.a);
  vec2 followed = d0.xy + d1.xy + d2.xy * 0.35;
  vec2 slopeLo = followed * calm + wake.gb * 0.5;
  // How the slopes not followed are spread about the one that is (each way): all the steepness there is in the
  // patch, less the followed slope's own, and the ripples too fine for any map (which the wind raises on open
  // water; in the lee of the land, where the waves are stilled, there are next to none, and the water is a glass).
  float spread2 = (max(d0.z + d1.z + d2.z + m3 - dot(followed, followed), 0.0) * 0.5 + 0.0006 + 0.00022 * uWindSpeed) * calm * calm
    + 0.00004 + uRain * 0.012 + wake.r * 0.01;
  vec3 Rm = reflect(-V, normalize(vec3(-slopeLo.x, 1.0, -slopeLo.y)));
  Rm.y = abs(Rm.y) + 0.02;
  Rm = normalize(Rm);
  rise = asin(Rm.y);
  flat2 = normalize(Rm.xz);
  // A slope tips its ray twice as far. Only a part of that is kept: the eye sees the faces of the waves that are
  // turned to it more than the rest, and they are the flatter ones. And the fan is never narrower than the middle
  // ray itself changes by from this pixel to the next: a pixel holds every slope between its neighbors' and its
  // own, and an image read narrower than that would break where the followed waves are steep.
  float step2 = dot(vec2(dFdx(rise), dFdy(rise)), vec2(dFdx(rise), dFdy(rise)));
  fan = sqrt(${(4*Og*Og).toFixed(2)} * spread2 + 0.5 * min(step2, 0.01));
  // (farther off than this the sea shows no image: see where it is read)
  if (dist >= 900.0) return 0;
  // This water is hidden, where this pixel looks, by something nearer. It is drawn all the same: the sea beside
  // it that does show reads this pixel too, in part. Where what hides it stands in the water at about this depth
  // (the sand at the water's edge, a hull at her waterline), that thing is what the water against it mirrors;
  // where it is something well in front (a mast across far water), there is no image to give.
  ivec2 at = min(ivec2(gl_FragCoord.xy * uMirrorCell), ivec2(uResolution) - 1);
  float under = vViewZ - linearDepth(texelFetch(uSceneDepth, at, 0).r);
  if (under > 0.0) {
    hidden = vec4(texelFetch(uSceneColor, at, 0).rgb, 1.0) * (1.0 - smoothstep(2.0 * span + 0.1, 4.0 * span + 0.3, under));
    return 1;
  }
  return 2;
}
`,Ng=`
${Mg}
${Kp}
uniform sampler2D uNearAbove;    // the nearest thing anywhere at or above each row of the picture, in broad upright bands (engine.ts)

// The mirror image of what stands on the sea: hulls, canvas, a quay, a shore and its trees. The reflected ray is
// followed across the picture of the world already drawn, and followed exactly: over the empty parts of the
// picture in the largest blocks that hold nothing nearer than the ray has got (uNearPyr: blocks of 8 pixels up to
// 1024), and one pixel at a time through any block where something may stand in its way. Where it meets
// what is drawn, that is what the water shows there. Every pixel of water is answered the same way, with no chance
// in it, so the image has the edges of the thing itself and lies still from one frame to the next; and the ray
// is followed until it leaves the picture, so whatever is in the picture is in the water.
// (It was once walked in sixteen long strides thrown a little differently at every pixel: whether a stride came
// down on a tree or over it was luck, and the image of a wooded shore was a scatter of dots.)
// Returns where in the picture the ray met the world, and how deep that is from the eye (0: it met nothing).
#ifdef MIRROR_DEBUG
float gSteps = 0.0, gReads = 0.0, gEnd = 0.0;
#define MIRROR_END(x) gEnd = x;
#define MIRROR_READ gReads += 1.0;
#else
#define MIRROR_END(x)
#define MIRROR_READ
#endif
#define mirrorAt(q, w) vec3(q, w)
// How far the ray is behind what the picture shows at a place along it (negative: in front of it), and its depth there.
// The ray: p0 + dp * f in the picture, 1/depth k0 + dk * f.
#define MIRROR_LOOK(f, q, w, gone) vec2 q = p0 + dp * (f); float w = 1.0 / (k0 + dk * (f)); float gone = w - linearDepth(texelFetch(uSceneDepth, ivec2(q), 0).r); MIRROR_READ
// How deep the fan's highest ray is where it crosses a place in the picture.
#define MIRROR_TOP(q) (1.0 / (kt0 + dkt * clamp((upright ? q.y : q.x) * tBy + tAt, 0.0, 1.0)))
vec3 seaMirror(vec3 P, vec3 R, vec3 Rtop) {
  vec3 pv = (viewMatrix * vec4(P, 1.0)).xyz, rv = (viewMatrix * vec4(R, 0.0)).xyz;
  // (where a point of the ray falls in the picture is one sum for its start and one for its run; its w is its depth
  // from the eye in meters)
  vec4 c0 = projectionMatrix * vec4(pv, 1.0), c1 = projectionMatrix * vec4(rv, 0.0);
  // from just off the water to farther than anything shows through the air, and never back through the eye
  float tA = 0.02 + 0.0015 * c0.w, tB = 8000.0;
  if (c1.w < 0.0) tB = min(tB, (0.3 - c0.w) / c1.w);
  if (tB <= tA) return vec3(0.0);
  vec4 ca = c0 + c1 * tA, cb = c0 + c1 * tB;
  vec2 pa = (ca.xy / ca.w * 0.5 + 0.5) * uResolution, pb = (cb.xy / cb.w * 0.5 + 0.5) * uResolution;
  // The part of it that lies in the picture. Along a straight line in the picture it is 1/depth that runs evenly.
  float ka = 1.0 / ca.w, kb = 1.0 / cb.w;
  vec2 dAll = pb - pa;
  vec2 dSafe = vec2(abs(dAll.x) < 1e-4 ? 1e-4 : dAll.x, abs(dAll.y) < 1e-4 ? 1e-4 : dAll.y);
  vec2 sa = (vec2(0.5) - pa) / dSafe, sb = (uResolution - 0.5 - pa) / dSafe;
  float sIn = max(0.0, max(min(sa.x, sb.x), min(sa.y, sb.y))), sOut = min(1.0, min(max(sa.x, sb.x), max(sa.y, sb.y)));
  if (sOut <= sIn) return vec3(0.0);
  vec2 p0 = pa + dAll * sIn, dp = dAll * (sOut - sIn);
  float k0 = mix(ka, kb, sIn), dk = (kb - ka) * (sOut - sIn);
  // The fan's highest ray, which runs up the same line of the picture (the fan stands upright, and all but edge on
  // to the eye) but is nearer at every place along it: 1/depth kt0 + dkt * (how far along its own run), and how
  // far along that is for a place in the picture, measured the way the line mostly runs.
  bool upright = abs(dAll.y) >= abs(dAll.x);
  float kt0 = 1e9, dkt = 0.0, tAt = 0.0, tBy = 0.0;
  {
    vec4 c1t = projectionMatrix * vec4((viewMatrix * vec4(Rtop, 0.0)).xyz, 0.0);
    float tBt = 8000.0;
    if (c1t.w < 0.0) tBt = min(tBt, (0.3 - c0.w) / c1t.w);
    if (tBt > tA) {
      vec4 cat = c0 + c1t * tA, cbt = c0 + c1t * tBt;
      vec2 pat = (cat.xy / cat.w * 0.5 + 0.5) * uResolution, pbt = (cbt.xy / cbt.w * 0.5 + 0.5) * uResolution;
      float a0 = upright ? pat.y : pat.x, a1 = upright ? pbt.y : pbt.x;
      if (abs(a1 - a0) > 1e-3) { kt0 = 1.0 / cat.w; dkt = 1.0 / cbt.w - kt0; tBy = 1.0 / (a1 - a0); tAt = -a0 * tBy; }
    }
  }
  {
    // Is there anything for this ray to meet at all? It runs straight across the picture from where it starts to
    // where it leaves; if nothing in the picture from its lowest point up, in the band it starts in and the bands
    // beside it, stands nearer than the farthest it goes, it meets nothing and is not followed.
    // (Asked only of a ray that keeps to those bands; the rest are followed.)
    ivec2 ns = textureSize(uNearAbove, 0);
    float band = ${256 .toFixed(1)};
    float bs = floor(p0.x / band), be = floor((p0.x + dp.x) / band);
    if (abs(be - bs) <= 1.0) {
      int row = int(min(p0.y, p0.y + dp.y)) / 8;
      float nearest = texelFetch(uNearAbove, ivec2(clamp(int(bs), 0, ns.x - 1), clamp(row, 0, ns.y - 1)), 0).r;
      if (1.0 / min(k0, k0 + dk) <= nearest * 0.9995) return vec3(0.0);
    }
  }
  float len = max(length(dp), 1e-3), px = 1.0 / len;
  vec2 dq = vec2(abs(dp.x) < 1e-4 ? 1e-4 : dp.x, abs(dp.y) < 1e-4 ? 1e-4 : dp.y);
  vec2 inv = 1.0 / dq, fwd = step(vec2(0.0), dq), nudge = (fwd * 2.0 - 1.0) * 0.02;
  vec2 top = uResolution - 0.01;
  // (not the pixel it starts in, nor the next: at the edge of something standing in the water that is the thing itself)
  float s = min(1.5 * px, 1.0);
  // (from the largest blocks down: most rays cross a picture that is mostly sky and open water, and meet nothing)
  int lev = 7;
  // Two things by turns, each a loop of its own, and nothing carried from one turn to the next but where the ray
  // has got to. What a ray does when it passes behind something is settled there and then, in a few looks, and not
  // by following it on behind: the few rays in a hundred that were followed on, for dozens of steps more than
  // their neighbors, were half of what the whole mirror cost (measured: tools/shots/pair.mjs, mirrorwork.mjs).
  for (int small = 0; small < 24; small++) {
    // 1. On across the picture, block by block, to the first 8 x 8 pixels that hold something nearer than the ray
    // gets in them.
    float s1 = s, nearest = 0.0;
    bool found = false;
    for (int i = 0; i < 40; i++) {
      if (s >= 1.0) break;
      #ifdef MIRROR_DEBUG
        gSteps += 1.0;
      #endif
      float cs = float(8 << lev);
      vec2 cell = floor(clamp(p0 + dp * s + nudge, vec2(0.0), top) / cs);
      // where it leaves this block
      vec2 edge = cell + fwd;
      vec2 se = (edge * cs - p0) * inv;
      s1 = min(max(min(se.x, se.y), s + 0.02 * px), 1.0);
      // Nothing in the block nearer than the ray is anywhere in it (1/depth, which is what runs evenly: the least
      // of it is the deepest): on to the next block, and to as large a one as begins where this one ends.
      nearest = texelFetch(uNearPyr, nearPyrAt(lev) + ivec2(cell), 0).r;
      if ((k0 + dk * (dk < 0.0 ? s1 : s)) * nearest >= 1.0005) {
        s = s1;
        float e = se.x < se.y ? edge.x : edge.y;
        if (lev < 7 && fract(e * 0.5) < 0.25) {
          lev++;
          if (lev < 7 && fract(e * 0.25) < 0.125) lev++;
        }
        continue;
      }
      if (lev > 0) { lev--; continue; }
      found = true;
      break;
    }
    if (!found) break;
    // 2. Through those pixels one at a time, from where the ray is first as deep as the nearest of them (short of
    // that it is in front of them all).
    float from = s;
    if (dk < 0.0) from = clamp((1.0005 / nearest - k0) / dk, s, s1);
    vec2 run = abs(dp) * (s1 - from);
    float n = clamp(ceil(max(run.x, run.y)), 1.0, 8.0);
    float df = (s1 - from) / n;
    for (float j = 0.0; j < n; j += 1.0) {
      float f = from + df * j;
      MIRROR_LOOK(f, q, w, gone)
      if (gone <= 0.0) continue;
      // In behind what is drawn here. If what is drawn is no nearer than the fan's highest ray, it stands in the
      // fan: some ray of it, this one or a higher, meets it, and that is where the image is read from.
      if (w - gone >= MIRROR_TOP(q) - (0.05 + 0.001 * w)) { MIRROR_END(1.0) return mirrorAt(q, w - gone); }
      // It is nearer than the whole fan: something that stands in front of it. Either the ray has gone into the
      // back of that thing's own surface (it rarely has, now), or it has passed behind the edge of
      // something that stands nearer the eye. Look back one pixel, where it was in front of what is drawn (if it
      // was not, nothing is known of that pixel). It has met the thing if the thing is all of a piece from that
      // pixel to this and the ray has gone through its face (the two looks differ by no more than the ray's own
      // depth has changed, twice over), or if this pixel is where the ray is at the thing's own depth (within
      // half of what its depth changes by in a pixel). Nothing looser: taken for met whenever it was anywhere
      // near behind, every gap between two leaves was filled with the leaf above it, and a palm's image was a comb.
      float fb = max(f - px, 0.0);
      MIRROR_LOOK(fb, qb, wb, goneB)
      bool known = goneB <= 0.0;
      float wstep = abs(w - wb), slack = 0.05 + 0.001 * w;
      if (known && gone - goneB < 2.0 * (wstep + slack)) { MIRROR_END(1.0) return mirrorAt(mix(q, qb, gone / (gone - goneB)), mix(w, wb, gone / (gone - goneB))); }
      if (gone < 0.5 * wstep + slack) { MIRROR_END(2.0) return mirrorAt(q, w); }
      // Passed behind something. If it is a thin thing, a rope or a leaf, the ray is out from behind it a pixel
      // or two on, and goes on from there.
      float fa = f + 2.0 * px;
      MIRROR_LOOK(fa, qa, wa, goneA)
      if (goneA > 0.0) { fa = f + 6.0 * px; qa = p0 + dp * fa; wa = 1.0 / (k0 + dk * fa); goneA = wa - linearDepth(texelFetch(uSceneDepth, ivec2(qa), 0).r); MIRROR_READ }
      if (goneA <= 0.0 && fa < 1.0) { s1 = fa; break; }
      // It is not: what the ray meets behind this thing the picture does not hold, and following the ray on
      // behind it finds nothing (nothing can be met until it is out again, and it may never be). What the water
      // shows is settled here, from what is known.
      // The look back says what the ray was heading for: what was drawn there, seen past the edge of the nearer
      // thing. (Not the sky, which is nothing to meet; not the sea's bed, which a ray off the surface never
      // reaches: the bed is whatever lies lower than the ray began.)
      float seen = wb - goneB;
      bool heading = known && seen < uNearFar.y * 0.5 && uCamPos.y + seen * dot(uRayY, vec3(qb / uResolution * 2.0 - 1.0, 1.0)) > P.y;
      if (heading && dk < 0.0 && seen - (w - gone) < 0.35 * w) {
        // Heading for something that stands close behind the thing it has gone behind: the far side of the same
        // wood, the next mast of the same ship. Its image is taken from the place in the picture where the ray
        // gets to that depth, whatever is drawn in front of it there: what hides a thing stands for it, in its
        // own shape, and no hole is left in the image nor one pixel of it drawn out into a streak to fill one.
        float fs = (1.0 / seen - k0) / dk;
        if (fs < 1.0) {
          vec2 qs = p0 + dp * fs;
          MIRROR_READ
          if (seen - linearDepth(texelFetch(uSceneDepth, ivec2(qs), 0).r) > -2.0 * slack) { MIRROR_END(3.0) return mirrorAt(qs, seen); }
          // (out from behind before it gets there: on from that place)
          s1 = fs;
          break;
        }
      }
      // Behind something large: still behind it where the ray leaves the picture, a ship's canvas beside the
      // water she floats in. What the ray meets behind it is likely more of the same, the next sail of the stack,
      // so the thing stands for what it hides: its image is taken as far past the edge the ray went behind as the
      // ray was short of that edge when it was at the thing's own depth (so each ray takes a place of its own and
      // the image is the thing's, not one pixel of it drawn out), if the thing reaches that far. (Not if the ray
      // set out from farther off than the thing stands: then the thing is nothing to it.)
      float fAt = dk < 0.0 ? (1.0 / (w - gone) - k0) / dk : -1.0, fold = 2.0 * f - fAt;
      if (fAt >= 0.0 && fold < 1.0) {
        float fe = 1.0 - 0.5 * px;
        MIRROR_LOOK(fe, qe, we, goneE)
        if (goneE > 0.0) {
          MIRROR_LOOK(fold, qf, wf, goneF)
          if (goneF > 0.0) { MIRROR_END(7.0) return mirrorAt(qf, w - gone); }
        }
      }
      // Heading for something far beyond, a hill behind the palms: that is what the water shows.
      if (heading) { MIRROR_END(4.0) return mirrorAt(qb, seen); }
      MIRROR_END(6.0)
      return vec3(0.0);
    }
    s = s1;
  }
  MIRROR_END(5.0)
  return vec3(0.0);
}

void main() {
  vec4 hidden; vec2 flat2; float rise, fan;
  vec3 met = vec3(0.0);
  if (mirrorFan(hidden, flat2, rise, fan) == 2) {
    // The fan's lowest ray is the one followed across the picture (never lower than one that skims the water), and
    // the world is met wherever anything stands between it and the fan's highest: where the middle of the fan
    // clears the top of a thing its lower rays still meet it, and where its lowest passes under a yard or a flag
    // the higher ones do not.
    float riseLow = max(rise - 2.0 * fan, min(rise, 0.012)), riseTop = min(rise + 2.0 * fan, 1.45);
    met = seaMirror(vWorld, vec3(flat2.x * cos(riseLow), sin(riseLow), flat2.y * cos(riseLow)), vec3(flat2.x * cos(riseTop), sin(riseTop), flat2.y * cos(riseTop)));
  }
  outColor = vec4(met, 1.0);
  #ifdef MIRROR_DEBUG
    // what the mirror cost here, as plain numbers for tools/shots/mirrorwork.mjs to read back: blocks looked
    // into, pixels of the picture's depth read, a mark that says a ray was asked for here, and how it ended
    outColor = vec4(gSteps, gReads, 7.0, gEnd);
  #endif
}`,Pg=`
${Mg}
${Kp}
uniform sampler2D uMirrorHit;    // where each pixel's fan met the world (the first pass): xy the place in the picture, z its depth (0: nowhere)
uniform sampler2D uMirrorSrc;    // what stands above the sea in the picture, small, and in ever broader blurs of that (engine.ts)

// How much of a stroke of the picture (its middle and half its length, in pixels) is taken up by things that stand
// well on this side of the water at this pixel: three looks along it (the strokes of a fan lie end to end, so
// that is fifteen up the whole of it).
float inFront(vec2 mid, vec2 half2) {
  ivec2 top = ivec2(uResolution) - 1;
  float n = 0.0;
  for (int i = -1; i <= 1; i++) {
    ivec2 q = clamp(ivec2(mid + half2 * (0.667 * float(i))), ivec2(0), top);
    n += step(linearDepth(texelFetch(uSceneDepth, q, 0).r), ${kg.toFixed(2)} * vViewZ);
  }
  return n / 3.0;
}
// The nearest thing the picture holds anywhere between two places in it (the blocks the two lie in, of a size that
// takes in the stretch between them). Asked once for the whole of what a fan is read from, and then of each stroke
// by itself: where nothing there stands on this side of the water, which is nearly everywhere, the picture's own
// depth does not have to be looked at along any stroke.
float nearestBetween(vec2 a, vec2 b) {
  vec2 lim = uResolution - 1.0;
  a = clamp(a, vec2(0.0), lim); b = clamp(b, vec2(0.0), lim);
  float len = max(abs(b.x - a.x), abs(b.y - a.y));
  int lev = int(clamp(ceil(log2(max(len, 8.0) / 8.0)), 0.0, 7.0));
  ivec2 org = nearPyrAt(lev);
  float cs = float(8 << lev);
  return min(texelFetch(uNearPyr, org + ivec2(a / cs), 0).r, texelFetch(uNearPyr, org + ivec2(b / cs), 0).r);
}

void main() {
  vec4 hidden; vec2 flat2; float rise, fan;
  int kind = mirrorFan(hidden, flat2, rise, fan);
  // Water hidden, where this pixel looks, by something standing in the water at about its own depth shows that
  // thing (see mirrorFan). Water hidden by something well in front of it (a rope, a yard, the edge of a sail across
  // far water) is given what the water beside it mirrors: the sea that shows past the rope reads this pixel too, in
  // part, and was shown an image with a hole in it wherever a rope crossed. Its own rays were not followed (the
  // first pass turns it away), so it takes the place a pixel beside it found, as any pixel does whose fan met nothing.
  if (kind == 0 || (kind == 1 && hidden.a > 0.0)) { outColor = hidden; return; }
  // Where this pixel's fan met the world; or, if it met nothing, where the fan of the pixel beside it did (to
  // either side first: an image is drawn out up and down, so it is its sides that are sharp), shifted to this
  // pixel's own column.
  ivec2 here = ivec2(gl_FragCoord.xy), top = textureSize(uMirrorHit, 0) - 1;
  vec3 met = texelFetch(uMirrorHit, here, 0).xyz;
  if (met.z <= 0.0) {
    for (int i = 0; i < 4; i++) {
      ivec2 o = i == 0 ? ivec2(-1, 0) : i == 1 ? ivec2(1, 0) : i == 2 ? ivec2(0, 1) : ivec2(0, -1);
      vec3 m = texelFetch(uMirrorHit, clamp(here + o, ivec2(0), top), 0).xyz;
      if (m.z > 0.0) { met = vec3(m.xy - vec2(o) * uMirrorCell, m.z); break; }
    }
  }
  vec4 mir = vec4(0.0);
  if (met.z > 0.0) {
    // That place: how far off over the water, how high the ray that reaches it from here climbs, and what a meter
    // of height there is in the picture.
    vec2 ndc = met.xy / uResolution * 2.0 - 1.0;
    vec3 pv = (viewMatrix * vec4(vWorld, 1.0)).xyz;
    vec3 hv = vec3(ndc * met.z / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -met.z);
    float high = uCamPos.y + met.z * dot(uRayY, vec3(ndc, 1.0)) - vWorld.y;
    float away = sqrt(max(dot(hv - pv, hv - pv) - high * high, 1e-4));
    float tanMet = high / away;
    vec2 upPix = 0.5 * uResolution * vec2(projectionMatrix[0][0] * viewMatrix[1].x, projectionMatrix[1][1] * viewMatrix[1].y) / met.z;
    // The fan, five rays of it from low to high, each read where it would come to on a thing standing upright
    // at that distance: over the place found, by as much as it climbs more than the ray that reaches that place.
    // Each is read over a stroke as long as the rays are apart, up and down, and hardly broader than the small
    // picture's own grain: the five lie end to end, and a mast's image stays a line. (A ray of the fan that
    // would run down into the sea is not one the eye gets.)
    float upLen = max(length(upPix), 1e-6);
    vec2 stroke = upPix / upLen * max(fan * away * upLen, 1.5 * uMirrorCell);
    vec2 along = stroke / uResolution;
    vec2 across = vec2(upPix.y, -upPix.x) / upLen * 1.5 * uMirrorCell / uResolution;
    float sum = 0.0;
    // (is anything in the part of the picture the fan is read from well on this side of the water? see below)
    bool nearer = nearestBetween(met.xy + upPix * (away * (tan(max(rise - 2.0 * fan, 0.0)) - tanMet)) - 0.5 * stroke,
      met.xy + upPix * (away * (tan(min(rise + 2.0 * fan, 1.45)) - tanMet)) + 0.5 * stroke) < ${kg.toFixed(2)} * vViewZ;
    for (int i = 0; i < 5; i++) {
      float t = float(i) - 2.0;
      float r = rise + t * fan;
      if (r < 0.0 || r > 1.45) continue;
      float wgt = exp(-0.5 * t * t);
      sum += wgt;
      vec2 ph = met.xy + upPix * (away * (tan(r) - tanMet));
      // The picture is flat: whatever is drawn across this stroke of it is read as if it stood where the fan met the
      // world. A thing well on this side of the water itself cannot be in its mirror at all (a ray off the water
      // runs away from the eye), yet her own sail across the far sea was read into the image of the shore behind
      // it: a pale ghost of her canvas lying in the water under her flag, from the horizon down. As much of a
      // stroke as such a thing takes up shows nothing (the sky, which is what the eye is given where no image is).
      vec2 uh = ph / uResolution;
      if (nearer && uh.x > 0.0 && uh.x < 1.0 && uh.y > 0.0 && uh.y < 1.0 && nearestBetween(ph - 0.5 * stroke, ph + 0.5 * stroke) < ${kg.toFixed(2)} * vViewZ) {
        float clear = 1.0 - inFront(ph, 0.5 * stroke);
        if (clear <= 0.0) continue;
        wgt *= clear * clear;
      }
      // (fading out toward the picture's edge, where an image has to stop)
      vec2 e = min(uh, 1.0 - uh);
      mir += textureGrad(uMirrorSrc, uh, across, along) * (wgt * smoothstep(0.0, 0.07, min(e.x, e.y)));
    }
    mir /= max(sum, 1e-3);
  }
  outColor = mir;
}`,Fg=`
uniform sampler2D uMirrorRaw;
out vec4 outColor;
void main() {
  outColor = textureLod(uMirrorRaw, (gl_FragCoord.xy + 0.5) / vec2(textureSize(uMirrorRaw, 0)), 0.0);
}`,Ig=`
in vec2 vUv;
out vec4 outColor;
vec2 hash2(vec2 p, float period) {
  p = mod(p, period);
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
// Tiling Worley F1 and F2.
vec2 worley(vec2 uv, float period) {
  vec2 p = uv * period;
  vec2 ip = floor(p), fp = fract(p);
  float f1 = 9.0, f2 = 9.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j));
    vec2 r = o + hash2(ip + o, period) - fp;
    float d = dot(r, r);
    if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
  }
  return sqrt(vec2(f1, f2));
}
float lace(vec2 uv, float period) {
  vec2 w = worley(uv, period);
  // Cell walls are where F2 - F1 is small: bubble film.
  float wall = 1.0 - smoothstep(0.0, 0.22, w.y - w.x);
  float blob = 1.0 - smoothstep(0.0, 0.7, w.x);
  return clamp(wall * 0.85 + blob * 0.35, 0.0, 1.0);
}
void main() {
  float a = lace(vUv, 6.0) * 0.5 + lace(vUv + 0.31, 13.0) * 0.32 + lace(vUv + 0.77, 29.0) * 0.18;
  float b = lace(vUv + 0.5, 9.0) * 0.5 + lace(vUv + 0.13, 21.0) * 0.3 + lace(vUv + 0.91, 47.0) * 0.2;
  outColor = vec4(a, b, 0.0, 1.0);
}`,Lg=`
${Hf}
uniform sampler2D uCloudPano, uCloudPanoB;
uniform float uCloudMix;
uniform vec3 uSunDir, uMoonDir;
uniform float uTake;
out vec4 outColor;
float through(vec3 L) {
  vec3 d = normalize(vec3(L.x, max(L.y, 0.012), L.z));
  vec2 uv = domeUv(d);
  uv.y = (uv.y - 0.5) * 2.0;
  float a = 0.0;
  for (int i = 0; i < 5; i++) {
    vec2 o = i == 0 ? vec2(0.0) : vec2(i < 3 ? (i == 1 ? -1.0 : 1.0) : 0.0, i > 2 ? (i == 3 ? -1.0 : 1.0) : 0.0) * vec2(0.0035, 0.007);
    vec2 q = uv + o;
    a += mix(textureLod(uCloudPano, q, 0.0).a, textureLod(uCloudPanoB, q, 0.0).a, uCloudMix);
  }
  return a * 0.2;
}
void main() { outColor = vec4(through(uSunDir), through(uMoonDir), 0.0, uTake); }`,Rg=class{renderer;fft;grid=new wg;mesh;material;mirrorMaterial;mirrorGatherMaterial;mirrorScene=new Hn;mirrorGatherScene=new Hn;uniforms;foamRT;blank;discRT=Pf(1,1,{filter:i});discPass=new Nf(Lg,{uCloudPano:$.uCloudPano,uCloudPanoB:$.uCloudPanoB,uCloudMix:$.uCloudMix,uSunDir:$.uSunDir,uMoonDir:$.uMoonDir,uTake:{value:1}},{transparent:!0,blending:5,blendSrc:204,blendDst:205});discFirst=!0;frame=0;constructor(e,n,r){this.renderer=e,this.fft=n,this.blank=new Gi(new Uint8Array([0,0,0,0]),1,1),this.blank.needsUpdate=!0,this.foamRT=Pf(512,512,{type:d,wrap:t,mips:!0,anisotropy:8}),new Nf(Ig).render(e,this.foamRT),e.setRenderTarget(null);let i={uCamPos:$.uCamPos,uTime:$.uTime,uAxis:{value:this.grid.axis},uSpacing:{value:gg},uLodBlend:{value:0},uDispScale:{value:1},uDisp:{value:null},uDeriv:{value:null},uLengths:{value:new q(...vp)},uIntDisp:{value:this.blank},uIntRect:{value:new q(0,0,0,0)},uIntCell:{value:.5},uSunDir:$.uSunDir,uMoonDir:$.uMoonDir,uSunLight:$.uSunLight,uMoonLight:$.uMoonLight,...og,uSceneColor:$.uSceneColor,uSceneDepth:$.uSceneDepth,uNearPyr:$.uNearPyr,uNearPyrLay:$.uNearPyrLay,uNearAbove:$.uNearAbove,uResolution:$.uResolution,uRayY:$.uRayY,uMirror:$.uMirror,uMirrorSrc:$.uMirrorSrc,uMirrorHit:$.uMirrorHit,uMirrorCell:$.uMirrorCell,uNearFar:$.uNearFar,uEnvPano:$.uEnvPano,uFog:$.uFog,uFogTint:$.uFogTint,uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG,uFoamTex:{value:this.foamRT.texture},uWakeMap:{value:this.blank},uWakeRect:{value:new q(0,0,0,0)},uWeatherMap:$.uWeatherMap,uCloudShadow:$.uCloudShadow,uDisc:{value:this.discRT.texture},uSunBeam:$.uSunBeam,uMoonBeam:$.uMoonBeam,uLandShade:$.uLandShade,uLandRect:$.uLandRect,uLandHeight:$.uLandHeight,uAbsorb:{value:new W(.42,.085,.055)},uScatter:{value:new W(.0022,.0105,.02)},uWindSpeed:{value:8},uFoamBias:{value:2.6},uRain:{value:0},uNight:$.uNight,uFlash:$.uFlash,uDebug:{value:0},uHullA:{value:[new q,new q,new q,new q]},uHullB:{value:[new q,new q,new q,new q]},uShipShadow:{value:null},uShipShadowMat:{value:new J},uShipShadowInfo:{value:new U(0,0)},uHullTex:{value:null},uHullC:{value:[new q(0,1,0,-1),new q(0,1,0,-1),new q(0,1,0,-1),new q(0,1,0,-1)]}};this.uniforms=i,this.material=new Ss({glslVersion:Ze,vertexShader:Ag,fragmentShader:jg,uniforms:i,defines:r?{SURF:1,DEPTH_REVERSED:1}:{SURF:1},depthTest:!0,depthWrite:!0}),this.mesh=new ji(this.grid.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.name=`ocean`,this.setShipShadow(null),this.mirrorMaterial=new Ss({glslVersion:Ze,vertexShader:Ag,fragmentShader:Ng,uniforms:i,defines:r?{DEPTH_REVERSED:1}:{},depthTest:!0,depthWrite:!0}),this.mirrorGatherMaterial=new Ss({glslVersion:Ze,vertexShader:Ag,fragmentShader:Pg,uniforms:i,defines:r?{DEPTH_REVERSED:1}:{},depthTest:!0,depthWrite:!0});for(let[e,t]of[[this.mirrorScene,this.mirrorMaterial],[this.mirrorGatherScene,this.mirrorGatherMaterial]]){let n=new ji(this.mesh.geometry,t);n.frustumCulled=!1,n.matrixAutoUpdate=!1,e.add(n)}}get foamTexture(){return this.foamRT.texture}renderMirror(e,t,n,r,i){let a=e.getClearAlpha();e.getClearColor(this.clearWas),e.setClearColor(0,0),e.setRenderTarget(n),e.clear(!0,!0,!1),e.render(this.mirrorScene,t),e.setRenderTarget(r),e.clear(!0,!0,!1),e.render(this.mirrorGatherScene,t),e.setClearColor(this.clearWas,a),this.smoothU.uMirrorRaw.value=r.texture,this.smoothPass.render(e,i)}clearWas=new Y;smoothU={uMirrorRaw:{value:null}};smoothPass=new Nf(Fg,this.smoothU);noShadow=null;setShipShadow(e){let t=this.uniforms,n=e?.map?.depthTexture??null;n&&e?(t.uShipShadow.value=n,t.uShipShadowMat.value=e.matrix,t.uShipShadowInfo.value.set(1,1/e.mapSize.x)):(this.noShadow||(this.noShadow=new Na(2,2,g),this.noShadow.compareFunction=this.material.defines.DEPTH_REVERSED?518:515,this.noShadow.minFilter=this.noShadow.magFilter=s,this.noShadow.needsUpdate=!0),t.uShipShadow.value=this.noShadow,t.uShipShadowInfo.value.set(0,0))}setHulls(e){let t=this.uniforms.uHullA.value,n=this.uniforms.uHullB.value,r=this.uniforms.uHullC.value;for(let i=0;i<4;i++){let a=e[i];if(!a){n[i].set(0,0,0,0);continue}t[i].set(a.x,a.z,Math.sin(a.heading),Math.cos(a.heading)),n[i].set(a.length*.5,a.y,a.roll,a.pitch);let o=a.cls?this.hullRows.get(a.cls):void 0;o?r[i].set(o.h0,o.dh,o.aft,o.row):r[i].set(0,1,0,-1)}}hullRows=new Map;setHullProfiles(e){let t=new Float32Array(192*Math.max(1,e.length));this.hullRows.clear(),e.forEach(({cls:e,sec:n},r)=>{for(let e=0;e<8;e++)for(let i=0;i<24;i++){let a=n.table[e*24+i];a<=0&&e>0&&(a=t[(r*8+e-1)*24+i]),t[(r*8+e)*24+i]=a}this.hullRows.set(e,{row:r*8,h0:n.h0,dh:n.dh,aft:n.aft})});let n=new Gi(t,24,8*Math.max(1,e.length),k,_);n.minFilter=n.magFilter=i,n.needsUpdate=!0,this.uniforms.uHullTex.value?.dispose(),this.uniforms.uHullTex.value=n}setShoreMap(e,t){}setInteraction(e,t,n){let r=this.uniforms;r.uIntDisp.value=e??this.blank,r.uIntRect.value.copy(t),e||r.uIntRect.value.set(0,0,0,0),r.uIntCell.value=n}drawDisc(){if(this.frame++&3||!$.uCloudPano.value)return;let e=this.renderer,t=e.getRenderTarget(),n=e.autoClear;this.discPass.uniforms.uTake.value=this.discFirst?1:.4,e.autoClear=!1,this.discPass.render(e,this.discRT),e.autoClear=n,e.setRenderTarget(t),this.discFirst=!1}update(e,t){this.drawDisc(),this.grid.update(e,t);let n=this.uniforms;n.uDisp.value=this.fft.disp,n.uDeriv.value=this.fft.deriv;let r=Math.max(Math.abs(e.position.y),6),i=Math.log2(r/12),a=Math.max(0,Math.floor(i)),o=i-Math.floor(i);n.uSpacing.value=gg*2**a;let s=i<0?0:Math.min(1,Math.max(0,(o-.55)/.4));n.uLodBlend.value=s*s*(3-2*s)}},zg=`
float remapn(float x, float a, float b, float c, float d) { return c + (x - a) / (b - a) * (d - c); }
vec3 nhash33(vec3 p, float period) {
  p = mod(p, period);
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
float worley(vec3 uvw, float freq) {
  vec3 p = uvw * freq;
  vec3 ip = floor(p), fp = fract(p);
  float md = 10.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 r = o + nhash33(ip + o, freq) - fp;
    md = min(md, dot(r, r));
  }
  return 1.0 - clamp(sqrt(md), 0.0, 1.0);
}
float worleyFbm(vec3 p, float freq) {
  return worley(p, freq) * 0.625 + worley(p, freq * 2.0) * 0.25 + worley(p, freq * 4.0) * 0.125;
}
float gradNoise(vec3 p, float period) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  #define G(o) dot(normalize(nhash33(i + o, period) * 2.0 - 1.0), f - o)
  float n = mix(mix(mix(G(vec3(0, 0, 0)), G(vec3(1, 0, 0)), u.x), mix(G(vec3(0, 1, 0)), G(vec3(1, 1, 0)), u.x), u.y),
                mix(mix(G(vec3(0, 0, 1)), G(vec3(1, 0, 1)), u.x), mix(G(vec3(0, 1, 1)), G(vec3(1, 1, 1)), u.x), u.y), u.z);
  #undef G
  return n * 1.25;
}
float perlinFbm(vec3 p, float freq, int octaves) {
  float a = 1.0, s = 0.0, n = 0.0;
  for (int i = 0; i < octaves; i++) {
    s += a * gradNoise(p * freq, freq);
    n += a; a *= 0.5; freq *= 2.0;
  }
  return s / n;
}
`,Bg=`
${zg}
uniform float uSlice;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 uvw = vec3(vUv, uSlice);
  float pf = mix(1.0, perlinFbm(uvw, 4.0, 6), 0.5);
  pf = abs(pf * 2.0 - 1.0);
  float g = worleyFbm(uvw, 4.0);
  float b = worleyFbm(uvw, 8.0);
  float a = worleyFbm(uvw, 16.0);
  float r = remapn(pf, 0.0, 1.0, g, 1.0);
  outColor = vec4(r, g, b, a);
}`,Vg=`
${zg}
uniform float uSlice;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 uvw = vec3(vUv, uSlice);
  outColor = vec4(worleyFbm(uvw, 2.0), worleyFbm(uvw, 4.0), worleyFbm(uvw, 8.0), 1.0);
}`,Hg=`
${zg}
in vec2 vUv;
out vec4 outColor;
void main() {
  // r: cover field. Large systems with ragged edges. g: cloud type. b: wetness. a: high cirrus streaks.
  vec3 p = vec3(vUv, 0.37);
  float big = perlinFbm(p, 3.0, 5) * 0.5 + 0.5;
  float w = worleyFbm(p + 0.21, 5.0);
  float cover = clamp((big * 0.72 + w * 0.42 - 0.08 - 0.36) / 0.34, 0.0, 1.0);
  float type = clamp(perlinFbm(p + 0.63, 2.0, 4) * 0.9 + 0.5, 0.0, 1.0);
  float wet = clamp(perlinFbm(p + 1.41, 4.0, 4) * 0.8 + 0.5, 0.0, 1.0);
  vec3 q = vec3(vUv.x * 1.0, vUv.y * 1.0, 0.81);
  float cir = perlinFbm(vec3(q.x, q.y, q.z), 6.0, 5) * 0.5 + 0.5;
  float streak = perlinFbm(vec3(q.x * 1.0 + cir * 0.15, q.y, 0.3), 14.0, 3) * 0.5 + 0.5;
  outColor = vec4(cover, type, wet, clamp(cir * 0.7 + streak * 0.5 - 0.25, 0.0, 1.0));
}`,Ug=`
precision highp sampler3D;
${Hf}
uniform sampler2D uPrev;
uniform sampler3D uNoiseBase;
uniform sampler3D uNoiseDetail;
uniform sampler2D uWeather;
uniform sampler2D uTransLut;
uniform sampler2D uSkyDome;
uniform ivec2 uPhase;
uniform vec2 uSize;
uniform float uBlend;
uniform float uCycle;       // which snapshot this is (every texel of one snapshot draws its lot from the same throw)
uniform vec3 uCamPrev;      // where the snapshot before this one was marched from
uniform vec2 uDrift;        // how far the clouds have drifted since then (x, z; meters)
uniform vec3 uCam;          // world camera position
uniform vec2 uWindOffset;   // weather-map uv drift
uniform vec3 uNoiseOffset;  // noise drift, meters
uniform vec3 uLightDir;     // toward the light that lights the clouds
uniform vec3 uLightColor;   // its irradiance at cloud height
uniform vec3 uSecondDir;    // the other body (moon by day's end), weak fill
uniform vec3 uSecondColor;
uniform float uCover;
uniform float uDensity;
uniform float uStorm;
uniform float uRain;
uniform float uBottom;
uniform float uTop;
uniform float uHaze;
uniform float uCirrus;
in vec2 vUv;
out vec4 outColor;

const float RE = 6360000.0;
const float WEATHER_SCALE = 1.0 / 56000.0;
const float BASE_SCALE = 1.0 / 7200.0;
#ifdef HIGH
  #define STEPS 84
  #define LIGHT_STEPS 6
#else
  #define STEPS 52
  #define LIGHT_STEPS 4
#endif

float heightGradient(float h, float type) {
  float stratus = smoothstep(0.0, 0.06, h) * (1.0 - smoothstep(0.16, 0.30, h));
  float cumulus = smoothstep(0.0, 0.10, h) * (1.0 - smoothstep(0.38, 0.72, h));
  float cb = smoothstep(0.0, 0.08, h) * (1.0 - smoothstep(0.70, 1.0, h));
  float a = mix(stratus, cumulus, clamp(type * 2.0, 0.0, 1.0));
  return mix(a, cb, clamp(type * 2.0 - 1.0, 0.0, 1.0));
}

vec4 weatherAt(vec2 xz) {
  return textureLod(uWeather, xz * WEATHER_SCALE + uWindOffset, 0.0);
}
float coverAt(vec4 w) {
  // Fraction of the sky under cloud follows uCover; systems keep ragged, soft edges.
  float c = smoothstep(1.0 - uCover - 0.22, 1.0 - uCover + 0.26, w.r);
  c = max(c, smoothstep(0.74, 0.97, uCover));   // a full deck has no holes
  return clamp(c * (0.7 + 0.5 * uCover), 0.0, 1.0);
}

float density(vec3 p, float hf, vec4 w, float cov, float lod, bool detail) {
  if (cov <= 0.003 || hf <= 0.0) return 0.0;
  float type = clamp(w.g * 0.8 + uStorm * 0.7, 0.0, 1.0);
  // Local top of the cloud column: taller where cover is strong and the type is towering.
  float topH = mix(0.2, 1.0, clamp(cov * (0.42 + 0.8 * type), 0.0, 1.0));
  float hn = hf / topH;
  if (hn >= 1.0) return 0.0;
  vec3 uvw = (p + uNoiseOffset) * BASE_SCALE;
  vec4 n = textureLod(uNoiseBase, uvw, lod);
  float wfbm = n.g * 0.625 + n.b * 0.25 + n.a * 0.125;
  float base = remap(n.r, wfbm - 1.0, 1.0, 0.0, 1.0);
  // Flat base, column narrowing to a rounded top.
  float thr = mix(0.985, 0.40, cov);
  thr = mix(thr, 1.0, pow(hn, 2.4) * 0.8 + smoothstep(0.7, 1.0, hn) * 0.2);
  float d = clamp((base - thr) / (1.0 - min(thr, 0.97)), 0.0, 1.0);
  d *= smoothstep(0.0, 0.045, hf);
  if (d <= 0.0) return 0.0;
  if (detail) {
    // Billows: carve with cellular noise at two finer scales, strongest at the cloud's edge.
    vec4 m = textureLod(uNoiseBase, uvw * 3.7 + 0.13, lod);
    float mid = m.g * 0.6 + m.b * 0.4;
    d = clamp(remap(d, (1.0 - mid) * 0.46, 1.0, 0.0, 1.0), 0.0, 1.0);
    vec3 dn = textureLod(uNoiseDetail, uvw * 15.0, lod).rgb;
    float hfbm = dn.r * 0.625 + dn.g * 0.25 + dn.b * 0.125;
    float wisp = mix(hfbm, 1.0 - hfbm, clamp(hn * 5.0, 0.0, 1.0));
    d = clamp(remap(d, wisp * 0.24, 1.0, 0.0, 1.0), 0.0, 1.0);
  }
  return d * uDensity * mix(0.65, 1.0, cov);
}

float hg(float c, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(1.0 + g2 - 2.0 * g * c, 1.5));
}

float altitudeAt(float camY, float dy, float t) {
  return camY + dy * t + t * t * (1.0 - dy * dy) / (2.0 * RE);
}
float shellHit(float camY, float dy, float h) {
  float b = (RE + camY) * dy;
  float c = -(2.0 * RE * (h - camY) + h * h - camY * camY);
  return -c / (b + sqrt(max(b * b - c, 0.0)));
}

void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  if ((px.x & 3) != uPhase.x || (px.y & 3) != uPhase.y) discard;

  vec2 uv = gl_FragCoord.xy / uSize;
  vec3 rd = domeDir(vec2(uv.x, 0.5 + 0.5 * uv.y));
  rd.y = max(rd.y, 0.0012);
  rd = normalize(rd);
  float camY = clamp(uCam.y, 0.0, uBottom - 50.0);

  float t0 = shellHit(camY, rd.y, uBottom);
  float t1 = shellHit(camY, rd.y, uTop);
  // (a deck of cloud goes on to the horizon, which for a base a kilometer up is 120 km off: under one the march
  // goes that far, or a strip of open sky is left along the horizon, and by night it glows)
  float maxT = min(t1, mix(95000.0, 170000.0, smoothstep(0.5, 0.8, uCover)));

  vec3 ro = uCam;
  float cosL = dot(rd, uLightDir);
  // Two forward lobes and a back lobe: silver linings, and a soft glow away from the sun.
  float phase = mix(hg(cosL, 0.82), hg(cosL, 0.3), 0.55) * 0.82 + hg(cosL, -0.25) * 0.18;
  float cos2 = dot(rd, uSecondDir);
  float phase2 = mix(hg(cos2, 0.8), hg(cos2, 0.2), 0.6);

  // Ambient: sky above, and what the cloud sees of the horizon and the sea below.
  vec3 skyTop = textureLod(uSkyDome, vec2(0.25, 0.95), 0.0).rgb * 0.5 + textureLod(uSkyDome, vec2(0.75, 0.95), 0.0).rgb * 0.5;
  vec3 skyHor = (textureLod(uSkyDome, domeUv(vec3(rd.x, 0.12, rd.z)), 0.0).rgb + textureLod(uSkyDome, domeUv(vec3(-rd.x, 0.12, -rd.z)), 0.0).rgb) * 0.5;
  vec3 ambTop = skyTop * PI * 0.75 + skyHor * PI * 0.25;
  vec3 ambBot = skyHor * PI * 0.32 + (uLightColor * max(uLightDir.y, 0.0)) * vec3(0.03, 0.05, 0.06);
  // under a full deck the light is gray: the blue of clear air does not reach the cloud base
  float gray = smoothstep(0.5, 0.95, uCover);
  ambTop = mix(ambTop, vec3(luma(ambTop)) * vec3(0.96, 0.99, 1.04), gray * 0.85);
  ambBot = mix(ambBot, vec3(luma(ambBot)) * vec3(0.96, 0.99, 1.04), gray * 0.85) * mix(1.0, 0.6, gray);

  vec3 scatter = vec3(0.0);
  float T = 1.0;
  // (the lot is drawn per texel and per snapshot, never per frame: the sixteen frames a snapshot is built over
  // would otherwise each shift their own texels, and the picture carried a weave four texels square)
  float jitter = fract(ign(gl_FragCoord.xy) + uCycle * 0.61803);
  float tMean = 0.0, wSum = 0.0;

  // ---- rain falling below the deck: gray veils between the eye and the cloud base
  if (uRain > 0.01) {
    const int RS = 10;
    float seg = min(t0, 30000.0) / float(RS);
    for (int i = 0; i < RS; i++) {
      float t = (float(i) + jitter) * seg;
      vec3 p = ro + rd * t;
      vec4 w = weatherAt(p.xz);
      float cov = coverAt(w);
      float streak = 0.55 + 0.45 * textureLod(uWeather, p.xz * WEATHER_SCALE * 23.0 + uWindOffset * 5.0, 0.0).b;
      float rd0 = uRain * smoothstep(0.35, 0.9, cov * (0.5 + w.b)) * streak;
      float ext = rd0 * 0.00016 * seg;
      float st = exp(-ext);
      vec3 S = ambBot * 0.55 + ambTop * 0.10;
      scatter += T * S * (1.0 - st);
      T *= st;
    }
  }

  // ---- the cloud deck
  if (t0 < maxT) {
    float stepBase = (t1 - t0) / float(STEPS);
    stepBase = clamp(stepBase, 45.0, 420.0);
    float t = t0 + jitter * stepBase;
    const float SIGMA = 0.034;
    for (int i = 0; i < STEPS; i++) {
      if (t > maxT || T < 0.012) break;
      vec3 p = ro + rd * t;
      float alt = altitudeAt(camY, rd.y, t);
      float hf = (alt - uBottom) / (uTop - uBottom);
      float stepLen = max(stepBase, t * 0.014);
      if (hf >= 0.0 && hf <= 1.0) {
        vec4 w = weatherAt(p.xz);
        float cov = coverAt(w);
        if (cov > 0.002) {
          float lod = clamp(log2(stepLen / 60.0), 0.0, 4.0);
          vec3 pp = vec3(p.x, alt, p.z);
          float d = density(pp, hf, w, cov, lod, true);
          if (d > 0.0) {
            // march toward the light
            float od = 0.0;
            float ls = 55.0;
            vec3 lp = pp;
            for (int j = 0; j < LIGHT_STEPS; j++) {
              lp += uLightDir * ls;
              float lhf = (lp.y - uBottom) / (uTop - uBottom);
              if (lhf > 1.0 || lhf < 0.0) break;
              vec4 lw = weatherAt(lp.xz);
              od += density(lp, lhf, lw, coverAt(lw), lod + 1.0, j < 2) * ls;
              ls *= 1.9;
            }
            // multiple scattering approximated by octaves of softened extinction
            float e1 = exp(-od * SIGMA), e2 = exp(-od * SIGMA * 0.3), e3 = exp(-od * SIGMA * 0.075);
            float wet = mix(1.0, 0.4, uStorm * clamp(w.b * 1.2, 0.0, 1.0));
            // A thick cloud is close to a white diffuse reflector: the octaves stand in for
            // multiple scattering; the forward lobe adds the silver lining toward the sun.
            float ms = e1 * 0.26 + e2 * 0.46 + e3 * 0.40;
            // Under a full deck the light that has wandered through the body of the cloud has lost the color of the
            // beam that fed it: a low sun's deep red stays on the edges it strikes and the silver lining toward it, and
            // the rest of the deck is a warm gray, not a red-brown that tinted the whole sea and sky at dawn and dusk.
            vec3 deep = mix(uLightColor, vec3(luma(uLightColor)) * vec3(1.04, 0.99, 0.93), gray * (1.0 - e1) * 0.75);
            vec3 direct = (deep * ms * 0.37 + uLightColor * e1 * phase * 0.85) * wet;
            vec3 second = uSecondColor * (exp(-od * SIGMA * 0.3) * 0.2 + exp(-od * SIGMA) * phase2 * 0.6);
            vec3 amb = mix(ambBot, ambTop, clamp(hf * 1.1, 0.0, 1.0)) * 0.16 * mix(1.0, 0.3, uStorm) * (0.6 + 0.4 * exp(-d * 4.0));
            vec3 S = (direct + second + amb);
            float ext = d * SIGMA * stepLen;
            float st = exp(-ext);
            scatter += T * S * (1.0 - st);
            tMean += t * T * (1.0 - st); wSum += T * (1.0 - st);
            T *= st;
          }
        }
      }
      t += stepLen;
    }
  }

  // ---- high cirrus, far above and behind everything
  if (uCirrus > 0.01) {
    float tc = shellHit(camY, rd.y, 9500.0);
    if (tc < 160000.0) {
      vec3 p = ro + rd * tc;
      vec2 cuv = p.xz / 68000.0 + uWindOffset * 1.7 + 0.3;
      float c = textureLod(uWeather, cuv, 0.0).a * textureLod(uWeather, cuv * 3.1 + 0.17, 0.0).a;
      float a = smoothstep(0.12, 0.6, c * 1.9) * uCirrus * 0.62;
      vec3 hiLight = uLightColor * (hg(cosL, 0.7) * 0.75 + 0.08) + ambTop * 0.05;
      float far = exp(-tc / 90000.0);
      scatter += T * hiLight * a * far;
      T *= 1.0 - a * far * 0.72;
    }
  }

  // ---- distance: far cloud sinks into the haze (the sky dome behind shows through)
  float dist = wSum > 0.0 ? tMean / wSum : t0;
  float fade = exp(-dist / (52000.0 / (0.6 + 0.4 * uHaze)));
  // an overcast sky is overcast all the way to the horizon: do not let far cloud melt into clear air
  fade = mix(fade, 1.0, smoothstep(0.55, 0.92, uCover));
  vec4 res = vec4(scatter * fade, 1.0 - (1.0 - T) * fade);
  // The snapshot before, read where this cloud stood in it: it has drifted since, and the eye has moved.
  vec4 prev = res;
  if (uBlend < 0.999) {
    vec3 was = ro + rd * dist - vec3(uDrift.x, 0.0, uDrift.y) - uCamPrev;
    was.y = max(was.y, 0.0012 * length(was));
    vec2 q = domeUv(normalize(was));
    prev = textureLod(uPrev, vec2(q.x, (q.y - 0.5) * 2.0), 0.0);
  }
  outColor = mix(prev, res, uBlend);
}`,Wg=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Gg=.3,Kg=class{weatherMap;noiseBase;noiseDetail;weatherRT;older;newer;building;pass;frame=0;warm=0;taken=0;windOffset=new U;noiseOffset=new W;liveWind=new U;liveNoise=new W;coverage=.45;lightColor=new W;secondColor=new W;u={uPrev:{value:null},uNoiseBase:{value:null},uNoiseDetail:{value:null},uWeather:{value:null},uTransLut:{value:null},uSkyDome:$.uSkyDome,uPhase:{value:new U},uSize:{value:new U},uBlend:{value:1},uCycle:{value:0},uCamPrev:{value:new W},uDrift:{value:new U},uCam:{value:new W},uWindOffset:{value:this.windOffset},uNoiseOffset:{value:this.noiseOffset},uLightDir:{value:new W(0,1,0)},uLightColor:{value:this.lightColor},uSecondDir:{value:new W(0,1,0)},uSecondColor:{value:this.secondColor},uCover:{value:.45},uDensity:{value:1},uStorm:{value:0},uRain:{value:0},uBottom:{value:1150},uTop:{value:4e3},uHaze:{value:1},uCirrus:{value:.6},uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG};constructor(e,n){let r=(n,r)=>{let i=new on(n,n,n,{type:d,format:E,depthBuffer:!1,minFilter:l,magFilter:s,generateMipmaps:!0});i.texture.wrapS=i.texture.wrapT=i.texture.wrapR=t;let a={uSlice:{value:0}},o=new Nf(r,a);for(let t=0;t<n;t++)a.uSlice.value=(t+.5)/n,i.texture.generateMipmaps=t===0||t===n-1,o.render(e,i,t);return i.texture.generateMipmaps=!0,o.dispose(),i};this.noiseBase=r(128,Bg),this.noiseDetail=r(32,Vg),this.weatherRT=Pf(512,512,{type:d,wrap:t,mips:!0});let i=new Nf(Hg);i.render(e,this.weatherRT),i.dispose(),this.weatherMap=this.weatherRT.texture;let a=n===`high`?3072:1536,o=n===`high`?960:480,c=()=>Pf(a,o,{wrapS:t});this.older=c(),this.newer=c(),this.building=c();for(let t of[this.older,this.newer,this.building])e.setRenderTarget(t),e.setClearColor(0,1),e.clear(!0,!1,!1);e.setRenderTarget(null),this.u.uNoiseBase.value=this.noiseBase.texture,this.u.uNoiseDetail.value=this.noiseDetail.texture,this.u.uWeather.value=this.weatherMap,this.u.uSize.value.set(a,o),this.pass=new Nf(Ug,this.u,{defines:n===`high`?{HIGH:1}:{}})}get panoramaA(){return this.older.texture}get panoramaB(){return this.newer.texture}mix=1;invalidate(){this.warm=0}lastLight=new W(0,1,0);lastCover=-1;update(e,t,n,r,i){let a=this.u,o=Math.sin(t.windHeading),s=-Math.cos(t.windHeading),c=t.windSpeed*1.6+4;this.liveWind.x-=o*c*r/56e3,this.liveWind.y-=s*c*r/56e3,this.liveNoise.x-=o*c*r*1.15,this.liveNoise.z-=s*c*r*1.15,this.liveNoise.y+=r*1.5,this.coverage=t.cloudCover,a.uCover.value=t.cloudCover,a.uDensity.value=t.cloudDensity*rp(1,1.5,t.storm),a.uStorm.value=t.storm,a.uRain.value=t.rain,a.uBottom.value=rp(1150,700,t.storm),a.uTop.value=rp(3700,7200,t.storm),a.uHaze.value=t.haze,a.uCirrus.value=np(.75-t.storm)*(.35+.65*np(1.2-t.cloudCover));let l=Zf(t.sunDir.y,t.haze,this.lightColor,2600).multiplyScalar(Bf);l.x+l.y+l.z>=t.moonLight.x+t.moonLight.y+t.moonLight.z?(a.uLightDir.value.copy(t.sunDir),a.uSecondDir.value.copy(t.moonDir),this.secondColor.copy(t.moonLight)):(this.secondColor.copy(l),a.uSecondDir.value.copy(t.sunDir),a.uLightDir.value.copy(t.moonDir),this.lightColor.copy(t.moonLight).multiplyScalar(rp(1,.62,t.night))),a.uLightDir.value.y<.02&&(a.uLightDir.value.y=.02,a.uLightDir.value.normalize()),(this.lastLight.dot(t.sunDir)<.9995||Math.abs(this.lastCover-t.cloudCover)>.12)&&this.invalidate(),this.lastLight.copy(t.sunDir),this.lastCover=t.cloudCover,this.warm===0&&(this.frame-=this.frame%16,this.taken=0);let u=this.warm<32?16:1;for(let t=0;t<u;t++){let t=this.frame%16;t===0&&(a.uCamPrev.value.copy(a.uCam.value),a.uDrift.value.set((this.windOffset.x-this.liveWind.x)*56e3,(this.windOffset.y-this.liveWind.y)*56e3),this.windOffset.copy(this.liveWind),this.noiseOffset.copy(this.liveNoise),a.uCam.value.copy(n.position),this.warm>=32&&a.uCam.value.distanceToSquared(a.uCamPrev.value)>36e4&&(this.warm=0));let r=Wg[t];if(a.uPhase.value.set(r&3,r>>2),a.uCycle.value=Math.floor(this.frame/16)%1024,a.uBlend.value=Math.max(Gg,1/(this.taken+1)),a.uPrev.value=this.newer.texture,this.pass.render(e,this.building),this.frame++,this.warm++,t===15){let e=this.older;this.older=this.newer,this.newer=this.building,this.building=e,this.taken++}}this.mix=this.warm<33?1:(this.frame%16+1)/16,$.uCloudPano.value=this.older.texture,$.uCloudPanoB.value=this.newer.texture,$.uCloudMix.value=this.mix}},qg=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Jg=`
${Hf}
uniform sampler2D uEnvPano;
uniform vec3 uScatter;
uniform vec3 uSunLight;
uniform vec3 uSunDir;
uniform float uSkyNight;  // (the night sky is drawn darker than the atmosphere makes it; the world is lit as before: env.ts skyNight)
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 col;
  if (d.y >= 0.0) {
    col = textureLod(uEnvPano, domeUv(d), 1.0).rgb;
  } else {
    // The sea as a light source from below: mirrored sky by Fresnel plus the water's own color.
    vec3 r = vec3(d.x, -d.y, d.z);
    float F = 0.02 + 0.98 * pow(1.0 - clamp(-d.y, 0.0, 1.0), 5.0);
    vec3 sky = textureLod(uEnvPano, domeUv(r), 3.0).rgb;
    vec3 skyE = (textureLod(uEnvPano, vec2(0.25, 0.86), 7.0).rgb + textureLod(uEnvPano, vec2(0.75, 0.86), 7.0).rgb) * 0.5 * PI;
    vec3 Ed = skyE + uSunLight * max(uSunDir.y, 0.0);
    col = sky * F + uScatter * Ed * (1.0 - F);
  }
  gl_FragColor = vec4(min(col / uSkyNight, vec3(500.0)), 1.0);
}`,Yg=class{cubeRT;cubeCam;scene=new Hn;pmrem;target=null;material;interval=24;lastMs=0;constructor(e){this.cubeRT=new bl(96,{type:v,generateMipmaps:!1,minFilter:s}),this.cubeCam=new Ic(.1,10,this.cubeRT),this.material=new xs({vertexShader:qg,fragmentShader:Jg,side:1,depthTest:!1,depthWrite:!1,uniforms:{uEnvPano:$.uEnvPano,uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG,uScatter:{value:new W(.002,.01,.02)},uSunLight:$.uSunLight,uSunDir:$.uSunDir,uSkyNight:{value:1}}});let t=new ji(new Ia(2,2,2),this.material);t.frustumCulled=!1,this.scene.add(t),this.pmrem=new kl(e),this.target=this.pmrem.fromScene(new Hn,0,.1,10)}get texture(){return this.target.texture}update(e,t,n,r=!1){if(!r&&n>3&&n%this.interval!==0)return!1;let i=performance.now();this.material.uniforms.uScatter.value.copy(t.water.scatter),this.material.uniforms.uSkyNight.value=t.skyNight;let a=e.getRenderTarget();return this.cubeCam.update(e,this.scene),this.target=this.pmrem.fromCubemap(this.cubeRT.texture,this.target??void 0),e.setRenderTarget(a),this.lastMs=performance.now()-i,!0}},Xg=`
uniform sampler2D uEnvPano;
out vec4 outColor;
const float PI = 3.14159265358979;
vec2 domeUv(vec3 d) {
  float az = atan(d.x, -d.z);
  float el = asin(clamp(d.y, -1.0, 1.0));
  return vec2(az / (2.0 * PI) + 0.5, 0.5 + 0.5 * sqrt(abs(el) / (0.5 * PI)));
}
// (the luminance weights add to one, so the light given back as gray adds exactly its luminance)
vec3 sky(vec3 d, float lod) { vec4 s = textureLod(uEnvPano, domeUv(d), lod); return s.rgb + s.a; }
void main() {
  // Irradiance on a level surface: directions drawn in proportion to the cosine of their angle from the
  // zenith, so the plain mean of the sky's radiance over them, times pi, is the answer.
  vec3 sum = vec3(0.0);
  for (int j = 0; j < 6; j++) {
    float sy = sqrt((float(j) + 0.5) / 6.0), c = sqrt(1.0 - sy * sy);
    for (int i = 0; i < 12; i++) {
      float az = (float(i) + 0.5 * float(j & 1)) / 12.0 * 2.0 * PI;
      sum += sky(vec3(c * sin(az), sy, -c * cos(az)), 3.0);
    }
  }
  // ... and how bright the sky stands low on the horizon, all the way round: most of what the eye sees of the sky,
  // and all the sea mirrors of it. The afterglow lies there, on one side, long after it has stopped lighting
  // anything from above.
  float low = 0.0;
  for (int j = 0; j < 3; j++) {
    float sy = sin(radians(3.0 + 7.0 * float(j))), c = sqrt(1.0 - sy * sy);
    for (int i = 0; i < 16; i++) {
      float az = (float(i) + 0.33 * float(j)) / 16.0 * 2.0 * PI;
      low += dot(sky(vec3(c * sin(az), sy, -c * cos(az)), 3.0), vec3(0.2126, 0.7152, 0.0722));
    }
  }
  outColor = vec4(sum * (PI / 72.0), low / 48.0);
}`,Zg=class{sky=new W;low=0;ready=!1;rt=Pf(1,1,{type:_,filter:i});u={uEnvPano:{value:null}};pass=new Nf(Xg,this.u);reading;latest=new q;capture=0;taken=0;rest=0;invalidate(){this.capture++,this.ready=!1}update(e,t,n,r){let i=this.reading??=new zf(e,this.rt);if(i.poll()&&this.taken===this.capture){let[e,t,n,r]=i.value;Number.isFinite(e+t+n+r)&&e+t+n>=0&&(this.latest.set(e,t,n,Math.max(r,0)),this.ready||=(this.sky.set(e,t,n),this.low=this.latest.w,!0))}if(this.ready){let e=1-Math.exp(-r*3),t=this.latest;this.sky.x+=(t.x-this.sky.x)*e,this.sky.y+=(t.y-this.sky.y)*e,this.sky.z+=(t.z-this.sky.z)*e,this.low+=(t.w-this.low)*e}this.rest-=r,i.busy||!n||this.ready&&this.rest>0||(this.rest=.8+Math.min(i.cost,100)*.06,this.u.uEnvPano.value=t,this.pass.render(e,this.rt),this.taken=this.capture,i.take())}},Qg={low:{maxPixelRatio:1,msaa:0,shadowSize:1024,clouds:`low`,seaAniso:4},medium:{maxPixelRatio:1.25,msaa:2,shadowSize:2048,clouds:`low`,seaAniso:8},high:{maxPixelRatio:1.5,msaa:4,shadowSize:2048,clouds:`high`,seaAniso:8},ultra:{maxPixelRatio:2,msaa:4,shadowSize:4096,clouds:`high`,seaAniso:8}},$g=[1,.866,.75],e_=`
${qp}
uniform sampler2D uSceneDepth;
uniform vec2 uResolution;
uniform vec3 uRayY;      // how fast a line of sight climbs per meter of depth: dot(uRayY, vec3(ndc.x, ndc.y, 1))
uniform vec2 uEyeSea;    // x: the eye's height, y: the level under which nothing shows above the sea (negative)
out vec4 outColor;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * 8;
  ivec2 hi = ivec2(uResolution) - 1;
  #ifdef DEPTH_REVERSED
    float d = 0.0;
  #else
    float d = 1.0;
  #endif
  for (int y = 0; y < 8; y++) {
    for (int x = 0; x < 8; x++) {
      float r = texelFetch(uSceneDepth, clamp(base + ivec2(x, y), ivec2(0), hi), 0).r;
      #ifdef DEPTH_REVERSED
        d = max(d, r);
      #else
        d = min(d, r);
      #endif
    }
  }
  float z = linearDepth(d);
  vec2 n0 = vec2(base) / uResolution * 2.0 - 1.0, n1 = vec2(base + 8) / uResolution * 2.0 - 1.0;
  float climb = max(max(dot(uRayY, vec3(n0, 1.0)), dot(uRayY, vec3(n1, 1.0))), max(dot(uRayY, vec3(n0.x, n1.y, 1.0)), dot(uRayY, vec3(n1.x, n0.y, 1.0))));
  if (climb < 0.0 && uEyeSea.x + z * climb < uEyeSea.y) z = 1e9;
  outColor = vec4(z, 0.0, 0.0, 1.0);
}`,t_=`
uniform sampler2D uDepthNear;
out vec4 outColor;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int w = textureSize(uDepthNear, 0).x;
  int x0 = max((p.x - 1) * 32, 0), x1 = min((p.x + 2) * 32, w);
  float d = 1e9;
  for (int x = x0; x < x1; x++) d = min(d, texelFetch(uDepthNear, ivec2(x, p.y), 0).r);
  outColor = vec4(d, 0.0, 0.0, 1.0);
}`,n_=`
uniform sampler2D uBands;
out vec4 outColor;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int h = textureSize(uBands, 0).y;
  float d = 1e9;
  for (int y = p.y; y < h; y++) d = min(d, texelFetch(uBands, ivec2(p.x, y), 0).r);
  outColor = vec4(d, 0.0, 0.0, 1.0);
}`,r_=`
${qp}
uniform sampler2D uSceneColor, uSceneDepth, uDepthNear;
uniform vec2 uResolution;
uniform float uMirrorCell;
uniform vec3 uRayY;      // how fast a line of sight climbs per meter of depth: dot(uRayY, vec3(ndc.x, ndc.y, 1))
uniform vec2 uEyeSea;    // x: the eye's height
out vec4 outColor;
// How far off the nearest water is that can show in a pixel's column of the picture: where the line of sight
// through the foot of that column comes down on the sea (less a part, for the waves that stand above its level).
float nearestSea(ivec2 q) {
  float climb = dot(uRayY, vec3((float(q.x) + 0.5) / uResolution.x * 2.0 - 1.0, -1.0, 1.0));
  return climb < -1e-4 ? 0.8 * uEyeSea.x / -climb : 1e9;
}
void main() {
  // (the pixels of a cell are taken in fours; in a cell of three each way the fours overlap by a pixel, which
  // weighs its middle row and column double, as a reduction by three should)
  int cell = int(uMirrorCell), n = (cell + 1) / 2, stride = n > 1 ? (cell - 2) / (n - 1) : 0;
  ivec2 base = ivec2(gl_FragCoord.xy) * cell;
  float nearest = texelFetch(uDepthNear, min(base / 8, textureSize(uDepthNear, 0) - 1), 0).r;
  if (nearest > uNearFar.y * 0.4) { outColor = vec4(0.0); return; }
  ivec2 hi = ivec2(uResolution) - 1;
  vec4 sum = vec4(0.0);
  // four pixels at a time: one of them says whether they are of something standing above the water, and if they
  // are, their color is taken as one (read between the four)
  for (int j = 0; j < n; j++) {
    for (int i = 0; i < n; i++) {
      ivec2 p = base + stride * ivec2(i, j);
      ivec2 q = min(p + ivec2(i, j), hi);
      float z = linearDepth(texelFetch(uSceneDepth, q, 0).r);
      vec2 at = vec2(p) + 1.0;
      if (z < nearestSea(q)) {
        // (too near to be in any mirror: a rope's breadth to either side, or above or below, then twice as far)
        bool found = false;
        for (int k = 0; k < 8; k++) {
          int d = k < 4 ? 16 : 32;
          ivec2 q2 = clamp(q + d * ivec2((k & 1) == 0 ? ((k & 2) == 0 ? 1 : -1) : 0, (k & 1) == 1 ? ((k & 2) == 0 ? 1 : -1) : 0), ivec2(0), hi);
          float z2 = linearDepth(texelFetch(uSceneDepth, q2, 0).r);
          if (z2 >= nearestSea(q2)) { z = z2; q = q2; at = vec2(q2) + 0.5; found = true; break; }
        }
        if (!found) continue;
      }
      float up = uEyeSea.x + z * dot(uRayY, vec3((vec2(q) + 0.5) / uResolution * 2.0 - 1.0, 1.0));
      if (z < uNearFar.y * 0.4 && up > 0.0) sum += vec4(textureLod(uSceneColor, at / uResolution, 0.0).rgb, 1.0);
    }
  }
  outColor = sum / float(n * n);
}`,i_=3,a_=`
uniform vec2 uLay;
out vec4 outColor;
// which level a texel right of the first map belongs to, and which block of that level it is
int levelAt(ivec2 p, out ivec2 q) {
  int x0 = int(uLay.x), hp = int(uLay.y);
  int k = 1;
  for (; k < 7; k++) if (p.y < hp - (hp >> k)) break;
  q = ivec2(p.x - x0, p.y - (hp - (hp >> (k - 1))));
  return k;
}
ivec2 levelOrigin(int k) { int hp = int(uLay.y); return ivec2(int(uLay.x), hp - (hp >> (k - 1))); }
// the nearest in a square of side n texels of a map (from b, kept inside size)
float nearestIn(sampler2D map, ivec2 org, ivec2 b, int n, ivec2 size) {
  float d = 1e9;
  if (b.x < size.x && b.y < size.y) {
    ivec2 e = min(b + n, size);
    for (int y = b.y; y < e.y; y++) for (int x = b.x; x < e.x; x++) d = min(d, texelFetch(map, org + ivec2(x, y), 0).r);
  }
  return d;
}
`,o_=`
uniform sampler2D uDepthNear;
${a_}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), q;
  float d = 1e9;
  if (p.x >= int(uLay.x)) {
    int k = levelAt(p, q);
    if (k <= ${i_}) d = nearestIn(uDepthNear, ivec2(0), q << k, 1 << k, textureSize(uDepthNear, 0));
  }
  outColor = vec4(d, 0.0, 0.0, 1.0);
}`,s_=`
uniform sampler2D uDepthNear, uLow;
${a_}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), q;
  ivec2 n0 = textureSize(uDepthNear, 0);
  float d = 1e9;
  if (p.x < int(uLay.x)) {
    if (p.y < n0.y) d = texelFetch(uDepthNear, p, 0).r;
  } else {
    int k = levelAt(p, q);
    if (k <= ${i_}) d = texelFetch(uLow, p, 0).r;
    else d = nearestIn(uLow, levelOrigin(${i_}), q << (k - ${i_}), 1 << (k - ${i_}), (n0 + 7) >> ${i_});
  }
  outColor = vec4(d, 0.0, 0.0, 1.0);
}`,c_=class{renderer;camera;world=new Hn;water=new Hn;env=new Mp;atmosphere;sky;clouds;probe;meter=new Zg;lamps=hg;landShade=null;fft;ocean;post;keyLight;fillLight;reversedDepth;quality;sceneRT;enclosed;aperture;glazing;reflection;hidden=[];submerged;depthNearRT;nearBandRT;nearAboveRT;nearPyrRT;nearPyrLowRT;mirrorRT;mirrorHitRT;mirrorRawRT;mirrorSrcRT;mirrorSrcPass;nearPyrPass;nearPyrLowPass;nearPyrU={uDepthNear:$.uDepthNear,uLow:{value:null},uLay:$.uNearPyrLay};depthNearPass;nearBandPass;nearAbovePass;depthNearU={uRayY:$.uRayY,uEyeSea:{value:new U}};nearBandU={uDepthNear:$.uDepthNear};nearAboveU={uBands:{value:null}};width=1;height=1;shadowFocus=new W;shadowRange=70;frame=0;lastHour=NaN;reflectedHour=NaN;tmpV=new W;sunUv=new U;onBeforeWorld=null;cpuMs=0;constructor(e,t){this.quality=t,this.renderer=new yf({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,reversedDepthBuffer:!0});let n=this.renderer;Cf(n),n.autoClear=!1,n.toneMapping=0,n.outputColorSpace=Ge,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.info.autoReset=!1,this.reversedDepth=!!n.capabilities.reversedDepthBuffer,this.camera=new Sc(50,1,.3,2e5),this.camera.position.set(0,8,30),$.uNearFar.value.set(this.camera.near,this.camera.far),this.atmosphere=new Qf,this.sky=new tm(this.reversedDepth),this.clouds=new Kg(n,t.clouds),this.probe=new Yg(n),this.fft=new Qm(n,t.seaAniso),this.ocean=new Rg(n,this.fft,this.reversedDepth),this.post=new Wm(this.reversedDepth),this.depthNearPass=new Nf(e_,{uSceneDepth:$.uSceneDepth,uNearFar:$.uNearFar,uResolution:$.uResolution,...this.depthNearU},{defines:this.reversedDepth?{DEPTH_REVERSED:1}:{}}),this.mirrorSrcPass=new Nf(r_,{uSceneColor:$.uSceneColor,uSceneDepth:$.uSceneDepth,uDepthNear:$.uDepthNear,uNearFar:$.uNearFar,uResolution:$.uResolution,uMirrorCell:$.uMirrorCell,...this.depthNearU},{defines:this.reversedDepth?{DEPTH_REVERSED:1}:{}}),this.nearBandPass=new Nf(t_,this.nearBandU),this.nearAbovePass=new Nf(n_,this.nearAboveU),this.nearPyrLowPass=new Nf(o_,{uDepthNear:$.uDepthNear,uLay:$.uNearPyrLay}),this.nearPyrPass=new Nf(s_,this.nearPyrU),this.world.add(this.sky.mesh),this.water.add(this.ocean.mesh),this.water.add(hg.glints),this.keyLight=new kc(16777215,1),this.keyLight.castShadow=!0;let r=this.keyLight.shadow;r.mapSize.set(t.shadowSize,t.shadowSize),r.bias=-4e-4,r.normalBias=.05,r.radius=2,this.world.add(this.keyLight,this.keyLight.target),this.fillLight=new uc(16777215,3359829,0),this.world.add(this.fillLight),this.world.environment=this.probe.texture,this.world.environmentIntensity=3,$.uSkyDome.value=this.atmosphere.skyDome.texture,$.uEnvPano.value=this.sky.envPano.texture,$.uWeatherMap.value=this.clouds.weatherMap,this.resize();for(let e of[this.sky.mesh,this.ocean.mesh])e.material.mustDraw=!0;Mf(n)}get unlinked(){return this.renderer.unlinked??0}setWorld(e){this.landShade?.dispose(),this.landShade=new $h(e)}fineness=0;get coarsest(){return this.fineness===$g.length-1}refine(e){let t=this.fineness-e;return t<0||t>=$g.length?!1:(this.fineness=t,this.resize(),!0)}resize(){let e=this.renderer.domElement,t=Math.min(window.devicePixelRatio||1,this.quality.maxPixelRatio)*$g[this.fineness],n=e.clientWidth||window.innerWidth,r=e.clientHeight||window.innerHeight,a=Math.max(2,Math.round(n*t)),o=Math.max(2,Math.round(r*t));if(a===this.width&&o===this.height&&this.sceneRT)return;this.width=a,this.height=o,this.renderer.setPixelRatio(1),this.renderer.setSize(a,o,!1),this.camera.aspect=a/o,this.camera.updateProjectionMatrix(),this.sceneRT?.dispose();let c=new Na(a,o,_);this.sceneRT=new tn(a,o,{type:v,format:E,colorSpace:``,minFilter:s,magFilter:s,depthBuffer:!0,stencilBuffer:!1,depthTexture:c,samples:Math.max(2,this.quality.msaa)}),$.uResolution.value.set(a,o),$.uSceneColor.value=this.sceneRT.texture,$.uSceneDepth.value=c,this.depthNearRT?.dispose(),this.nearBandRT?.dispose(),this.nearAboveRT?.dispose(),this.nearPyrRT?.dispose(),this.nearPyrLowRT?.dispose(),this.mirrorRT?.dispose(),this.mirrorHitRT?.dispose(),this.mirrorRawRT?.dispose(),this.mirrorSrcRT?.dispose();let l=Math.ceil(a/8),u=Math.ceil(o/8),d={type:_,format:k,filter:i};this.depthNearRT=Pf(l,u,d),this.nearBandRT=Pf(Math.ceil(l/32),u,d),this.nearAboveRT=Pf(Math.ceil(l/32),u,d),$.uDepthNear.value=this.depthNearRT.texture,this.nearAboveU.uBands.value=this.nearBandRT.texture,$.uNearAbove.value=this.nearAboveRT.texture;{let e=Math.ceil(u/128)*128;this.nearPyrRT=Pf(l+Math.ceil(l/2),e,d),this.nearPyrLowRT=Pf(l+Math.ceil(l/2),e,d),this.nearPyrU.uLow.value=this.nearPyrLowRT.texture,$.uNearPyr.value=this.nearPyrRT.texture,$.uNearPyrLay.value.set(l,e)}{let e=t>=1.75?4:t>=1.4?3:2;$.uMirrorCell.value=e;let n=Math.ceil(a/e),r=Math.ceil(o/e),c=(e,t)=>new tn(n,r,{type:e,format:E,colorSpace:``,minFilter:t,magFilter:t,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,depthTexture:new Na(n,r,_)});this.mirrorRT=Pf(n,r,{type:v,filter:s}),this.mirrorRawRT=c(v,s),this.mirrorHitRT=c(this.renderer.extensions.has(`EXT_color_buffer_float`)?_:v,i),$.uMirror.value=this.mirrorRT.texture,$.uMirrorHit.value=this.mirrorHitRT.texture,this.mirrorSrcRT=Pf(n,r,{mips:!0,anisotropy:this.renderer.capabilities.getMaxAnisotropy()}),$.uMirrorSrc.value=this.mirrorSrcRT.texture}this.post.resize(a,o)}syncEnv(){let e=this.env,t=this.camera;$.uTime.value=e.time,$.uCamPos.value.copy(t.position),$.uSunDir.value.copy(e.sunDir),$.uMoonDir.value.copy(e.moonDir),$.uSunLight.value.copy(e.sunLight),$.uMoonLight.value.copy(e.moonLight),$.uSunBeam.value.copy(e.sunBeam),$.uMoonBeam.value.copy(e.moonBeam),$.uKeyDir.value.copy(e.keyDir),$.uKeyLight.value.copy(e.keyLight),$.uNight.value=e.night,$.uAtmMie.value=e.haze,$.uExposure.value=e.exposure,$.uNearFar.value.set(t.near,t.far);let n=Math.sin(e.windHeading),r=-Math.cos(e.windHeading);$.uWind.value.set(n,r,e.windSpeed,e.time);let i=46e3/(.55+e.haze*.3+e.rain*6+e.storm*2.5),a=np((e.sunDir.y-.2)/.3)*np(1-(e.fog+e.rain)*4);$.uFog.value.set(3.2/i,e.fog+e.rain*.22,.5+.12*Math.min(e.haze,2.5),320+1380*a),$.uFlash.value.set(e.flashDir.x,e.flashDir.y,e.flashDir.z,e.flash*(.82/e.exposure)**.86),$.uCloudShadow.value.x=np((.92+.07*e.storm)*(1-e.night*.3)),$.uCloudShadow.value.y=this.clouds.coverage,$.uCloudShadow.value.z=this.clouds.windOffset.x,$.uCloudShadow.value.w=this.clouds.windOffset.y;let o=e.keyLight,s=Math.max(o.x,o.y,o.z,1e-6);this.keyLight.color.setRGB(o.x/s,o.y/s,o.z/s),this.keyLight.intensity=s*e.directOcclusion;let c=this.ocean.uniforms;c.uAbsorb.value.copy(e.water.absorb),$.uSeaVeil.value.set(Math.min(e.water.absorb.x,e.water.absorb.y,e.water.absorb.z),.6+.24*e.sea.wind*e.sea.scale,0,0),c.uScatter.value.copy(e.water.scatter),c.uWindSpeed.value=e.sea.wind,c.uRain.value=e.rain,c.uFoamBias.value=2.3+.55*ip(5,19,e.sea.wind)}updateShadowFrustum(){let e=this.keyLight,t=e.shadow.camera,n=$.shadowTight.value,r=n>0?Math.min(this.shadowRange,n):this.shadowRange,i=e.shadow.mapSize.x,a=this.env.keyDir,o=2*r/i,s=this.tmpV.copy(this.shadowFocus),c=Math.abs(a.y)>.99?new W(1,0,0):new W(0,1,0),l=new W().crossVectors(c,a).normalize(),u=new W().crossVectors(a,l),d=Math.round(s.dot(l)/o)*o,f=Math.round(s.dot(u)/o)*o,p=s.dot(a),m=new W().addScaledVector(l,d).addScaledVector(u,f).addScaledVector(a,p);e.target.position.copy(m);let h=r*2.5+90;e.position.copy(m).addScaledVector(a,h),t.left=-r,t.right=r,t.top=r,t.bottom=-r,t.near=1,t.far=h*2,e.shadow.bias=-.02/(h*2),e.shadow.normalBias=Math.min(.06,Math.max(.012,o*1.6)),t.updateProjectionMatrix(),e.target.updateMatrixWorld(),e.updateMatrixWorld()}renderInterior(e){for(let t of this.world.children)t.visible&&t!==e&&t!==this.keyLight&&t!==this.keyLight.target&&t!==this.fillLight&&(t.visible=!1,this.hidden.push(t));try{this.renderer.render(this.world,this.camera)}finally{for(let e of this.hidden)e.visible=!0;this.hidden.length=0}}renderSea(){let e=this.renderer,t=this.camera;{let e=t.matrixWorld.elements,n=t.projectionMatrix.elements;this.depthNearU.uRayY.value.set(e[1]/n[0],e[5]/n[5],-e[9]),this.depthNearU.uEyeSea.value.set(t.position.y,-($.uSeaVeil.value.y+.5))}this.depthNearPass.render(e,this.depthNearRT),this.nearBandPass.render(e,this.nearBandRT),this.nearAbovePass.render(e,this.nearAboveRT),this.nearPyrLowPass.render(e,this.nearPyrLowRT),this.nearPyrPass.render(e,this.nearPyrRT),this.mirrorSrcPass.render(e,this.mirrorSrcRT);let n=this.aperture;if(n){let{width:e,height:t}=this.mirrorHitRT,r=Math.max(0,Math.floor((n.x+1)*.5*e)-5),i=Math.max(0,Math.floor((n.y+1)*.5*t)-5),a=Math.min(e,Math.ceil((n.z+1)*.5*e)+5),o=Math.min(t,Math.ceil((n.w+1)*.5*t)+5);for(let e of[this.mirrorHitRT,this.mirrorRawRT,this.mirrorRT])e.scissor.set(r,i,a-r,o-i),e.scissorTest=!0}try{this.ocean.renderMirror(e,t,this.mirrorHitRT,this.mirrorRawRT,this.mirrorRT)}finally{n&&(this.mirrorHitRT.scissorTest=this.mirrorRawRT.scissorTest=this.mirrorRT.scissorTest=!1)}this.ocean.setShipShadow(this.keyLight.castShadow?this.keyLight.shadow:null),e.setRenderTarget(this.sceneRT);let r=this.glazing;if(r){if(!this.reflection){let e=this.reflection=new ji(r.geometry,r.material);e.matrixAutoUpdate=!1,e.renderOrder=100,this.water.add(e)}this.reflection.geometry=r.geometry,this.reflection.material=r.material,this.reflection.matrix.copy(r.matrixWorld),this.reflection.matrixWorldNeedsUpdate=!0}this.reflection&&(this.reflection.visible=!!r),e.render(this.water,t)}render(e){let t=performance.now(),n=this.renderer,r=this.env,i=this.camera;this.frame++,n.info.reset(),n.unlinked=0,Mf(n),r.dt=e,r.updateAstronomy();let a=r.day*24+r.hour,o=Number.isFinite(this.lastHour)?Math.abs(a-this.lastHour):0;o>.694&&(this.meter.invalidate(),r.skyMetered=!1),this.lastHour=a,i.updateMatrixWorld(),this.atmosphere.update(n,{sunDir:r.sunDir,moonDir:r.moonDir,moonIrradiance:r.moonIrradiance,haze:r.haze,cameraAltitude:i.position.y,antiSun:r.antiSun,skyNight:r.skyNight,dusk:r.dusk}),r.sunLight.copy(this.atmosphere.sunLight),r.moonLight.copy(this.atmosphere.moonLight),r.updateLighting(),hg.commit(i,r),this.syncEnv(),this.landShade?.update(n,r.sunDir.y>-.03?r.sunDir:r.moonDir),this.clouds.update(n,r,i,e);{let t=$.uFlash.value.w;$.uFlash.value.w=0,this.sky.update(n,r,i),this.meter.update(n,this.sky.envPano.texture,r.sunDir.y<.07,e),this.meter.ready&&(r.skyLight.copy(this.meter.sky),r.skyLow=this.meter.low,r.skyMetered=!0);let o=Math.abs(a-this.reflectedHour)>(Math.abs(r.sunDir.y)<.17?.092:.402);this.probe.update(n,r,this.frame,o)&&(this.reflectedHour=a),$.uFlash.value.w=t}if((!this.enclosed||this.submerged)&&(this.fft.update(n,r.time,e,r.sea),this.ocean.update(i,this.aperture)),this.submerged){let e=this.submerged.render(this);this.post.render(n,e,r.exposure,this.sunUv,0,o),n.setRenderTarget(null),this.cpuMs=performance.now()-t;return}this.updateShadowFrustum(),n.waitForLinks=!0,this.onBeforeWorld&&this.onBeforeWorld(this),n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!1),this.enclosed?this.renderInterior(this.enclosed):(n.render(this.world,i),this.renderSea()),n.waitForLinks=!1;let s=this.tmpV.copy(r.sunDir).multiplyScalar(1e5).add(i.position).project(i);this.sunUv.set(s.x*.5+.5,s.y*.5+.5);let c=this.tmpV.set(0,0,-1).applyQuaternion(i.quaternion).dot(r.sunDir),l=1-ip(.25,.75,r.sunDir.y),u=np(c*2.2)*ip(-.06,.03,r.sunDir.y)*(.35+.65*l)*(1-r.storm*.7);this.post.render(n,this.sceneRT.texture,r.exposure,this.sunUv,u,o),n.setRenderTarget(null),this.cpuMs=performance.now()-t}},l_=768,u_=48,d_=l_/u_,f_=new q,p_={uBedShade:{value:null},uBedExtent:{value:f_}},m_=`
uniform sampler2D uBedShade;
uniform vec4 uBedExtent;
vec2 shadeAtFeet(vec2 xz) {
  if(uBedExtent.z==0.)return vec2(0.);
  vec2 st=(xz-uBedExtent.xy)*uBedExtent.z;
  vec2 outside=min(st,1.-st);
  float show=smoothstep(.021,.172,min(outside.x,outside.y));
  if(show<=.001)return vec2(0.);
  return texture(uBedShade,st).rg*show;
}
`,h_={ginger:[.711,.711,.68,.91],palm:[.694,.694,.681,.866],fern:[.477,.489,.593,.682],vine:[.528,.535,.683,.72],flower:[.513,.514,.676,.707],reed:[.391,.398,.639,.451],dune:[.288,.289,.521,.447],sedge:[.269,.287,.572,.447],bent:[.396,1.07,.548,.131],spent:[.275,.972,.633,.126],scree:[.345,.34,.381,.083],trunk:[.327,1.241,.771,.009],wrack:[.131,.56,.695,0],husk:[.671,.771,.889,0],limpet:[.516,.554,.77,0],cobble:[.795,.943,.815,.04],flint:[.661,.817,.676,0]},g_=class{trees;data=new Uint8Array(l_*l_*2);texture=new Gi(this.data,l_,l_,j,d);anchor=new W(1/0,0,0);constructor(e){this.trees=e;let t=this.texture;t.name=`Roots, shingle and undergrowth`,t.generateMipmaps=!0,t.minFilter=l,t.magFilter=s,p_.uBedShade.value=t}lay(e,t,n,r,i,a,o,s){let c=(e-f_.x)*d_-.5,l=(t-f_.y)*d_-.5,u=Math.max(1.03,n*d_),d=Math.max(1.04,r*d_),f=Math.ceil(Math.max(u,d));if(c<-f||l<-f||c>l_+f||l>l_+f)return;let p=a/u,m=i/u,h=i/d,g=a/d;for(let e=Math.max(0,Math.ceil(l-f));e<=Math.min(767,l+f);e++){let t=e-l;for(let n=Math.max(0,Math.ceil(c-f));n<=Math.min(767,c+f);n++){let r=n-c,i=(r*p-t*m)**2+(r*h+t*g)**2;if(i>=1)continue;let a=(1-i)**2,l=(n+e*l_)*2;this.data[l]+=(255-this.data[l])*o*a,this.data[l+1]+=(255-this.data[l+1])*s*a}}}update(e,t){if(this.anchor.distanceToSquared(e)<4.2**2&&f_.z>0)return;this.anchor.copy(e),f_.set(Math.round(e.x)-u_*.5,Math.round(e.z)-u_*.5,1/u_,1/l_),this.data.fill(0);for(let n of t)if(n.data)for(let[t,r]of n.data){let[n,i,a,o]=h_[t];for(let t=0;t<r.length;t+=19){let s=r[t+12],c=r[t+14];if(Math.abs(s-e.x)>26||Math.abs(c-e.z)>26)continue;let l=Math.hypot(r[t+8],r[t+9],r[t+10]);this.lay(s,c,n*l,i*l,r[t+8]/l,r[t+10]/l,a,o)}}let n=this.trees(e.x,e.z,36);for(let e=0;e<n.length;e+=6){let t=tp((n[e+3]-n[e+2])*.063,.18,1.34);this.lay(n[e],n[e+1],t,t,0,1,.929,.948),this.lay(n[e],n[e+1],t*2.72,t*2.72,0,1,.27,.519)}this.texture.needsUpdate=!0}hide(){f_.z=0}},__=1024,v_=48,y_=88,b_=1/y_,x_=b_*__;function S_(e,t){let n=e-.006*Math.sin((t+.092)*20),r=(1-Math.sqrt((n/.061)**2+((t-.073)/.088)**2))*.065,i=(1-Math.sqrt(((n+.004)/.052)**2+((t-.117)/.058)**2))*.054,a=Math.abs(e)-.022,o=Math.abs(t+.092)-.026,s=.028-Math.sqrt(Math.max(a,0)**2+Math.max(o,0)**2)-Math.min(Math.max(a,o),0),c=(1-Math.sqrt(((e-.02)/.029)**2+((t+.019)/.063)**2))*.029,l=Math.max(s,r,i,c);return l<-.029?0:(ip(-.009,.02,l)*(.985-.11*ip(.023,.046,l))-(1-ip(0,.013,Math.abs(l+.012)))*.224)*(c===l?.43:1)}var C_=class{pixels=new Uint8Array(__*__);tex=new Gi(this.pixels,__,__,k,d);rect=new q;uniforms={uTracks:{value:this.tex},uTrackRect:{value:this.rect}};placed;seq=-1;redraw=0;constructor(){this.pixels.fill(v_),this.tex.name=`Impressions`,this.tex.minFilter=l,this.tex.magFilter=s,this.tex.generateMipmaps=!0,this.tex.needsUpdate=!0}stamp(e,t){let n=Math.cos(e.angle),r=Math.sin(e.angle),i=(e.x-this.rect.x)*y_-.5,a=(e.z-this.rect.y)*y_-.5;for(let o=Math.max(0,Math.floor(a-19));o<=Math.min(1023,a+19);o++){let s=(o-a)*b_;for(let a=Math.max(0,Math.floor(i-19));a<=Math.min(1023,i+19);a++){let c=(a-i)*b_,l=S_((c*n+s*r)*e.side,c*r-s*n);if(l===0)continue;let u=a+__*o,d=((u*1947^o*7431)&31)/400;this.pixels[u]=tp(this.pixels[u]+l*t*(201-165*d),0,255)}}}update(e){if(!e||!e.prints.length)this.rect.z=0,this.placed=void 0;else if(!(e===this.placed&&e.count===this.seq&&e.clock<this.redraw)){this.seq=e.count,this.placed=e,this.redraw=e.clock+1.46,this.rect.set((Math.round(e.x*y_)-__/2)*b_,(Math.round(e.z*y_)-__/2)*b_,1/x_,1/__),this.pixels.fill(v_);for(let t=e.prints.length-1;t>=0;t--){let n=e.prints[t];if(Math.abs(e.x-n.x)>6.068181818181818||Math.abs(e.z-n.z)>6.068181818181818)continue;let r=n.tide?11:166,i=1-ip(r*.24,r,e.clock-n.clock);i>.01&&this.stamp(n,i)}this.tex.needsUpdate=!0}}},w_=`
uniform sampler2D uTracks;
uniform vec4 uTrackRect;
void footprints(vec2 xz, inout vec3 normal, inout vec3 albedo, inout float roughness, float substrate) {
  if(uTrackRect.z<=0. || substrate<=.001) return;
  vec2 st=(xz-uTrackRect.xy)*uTrackRect.z;
  vec2 side=min(st,1.-st);
  float weight=smoothstep(.012,.167,min(side.x,side.y))*substrate;
  if(weight<=.001) return;
  vec2 dx=vec2(uTrackRect.w,0.);
  float imprint=(texture(uTracks,st).r-${(v_/255).toFixed(8)})*weight;
  // Inward gradients turn the normal into the heel. Shade the compressed
  // grains, keep the ridge bright, let damp depressions catch the sun.
  vec2 fall=vec2(texture(uTracks,st+dx).r-texture(uTracks,st-dx).r,
    texture(uTracks,st+dx.yx).r-texture(uTracks,st-dx.yx).r);
  normal=normalize(normal+vec3(fall.x,0.,fall.y)*weight*.964);
  albedo*=1.-.502*imprint;
  roughness*=1.-.31*max(imprint,0.);
}`;function T_(e,t,n){let r=[e],i=E_(e,16,t),a=e.width;for(;a>1;){let o=a>>1,s=n(o),c=e.data,l=s.data;for(let e=0;e<o;e++)for(let t=0;t<o;t++){let n=(e*2*a+t*2)*4,r=n+4,i=n+a*4,s=i+4,u=c[n+3],d=c[r+3],f=c[i+3],p=c[s+3],m=(e*o+t)*4,h=u+d+f+p;h>0?(l[m]=(c[n]*u+c[r]*d+c[i]*f+c[s]*p)/h,l[m+1]=(c[n+1]*u+c[r+1]*d+c[i+1]*f+c[s+1]*p)/h,l[m+2]=(c[n+2]*u+c[r+2]*d+c[i+2]*f+c[s+2]*p)/h):(l[m]=c[n]+c[r]+c[i]+c[s]>>2,l[m+1]=c[n+1]+c[r+1]+c[i+1]+c[s+1]>>2,l[m+2]=c[n+2]+c[r+2]+c[i+2]+c[s+2]>>2),l[m+3]=h>>2}if(o>=32){let e=o/16;for(let n=0;n<16;n++)for(let r=0;r<16;r++){let a=i[n*16+r];if(a<=.002)continue;let s=.5,c=4;for(let i=0;i<8;i++){let i=(s+c)*.5,u=0;for(let a=n*e;a<(n+1)*e;a++)for(let n=r*e;n<(r+1)*e;n++)l[(a*o+n)*4+3]*i>=t*255&&u++;u/(e*e)<a?s=i:c=i}let u=(s+c)*.5;for(let t=n*e;t<(n+1)*e;t++)for(let n=r*e;n<(r+1)*e;n++){let e=(t*o+n)*4+3;l[e]=Math.min(255,l[e]*u)}}}else for(let e=3;e<l.length;e+=4)l[e]=Math.min(255,l[e]*1.6);r.push(s),e=s,a=o}return r}function E_(e,t,n){let r=e.width,i=r/t,a=e.data,o=new Float32Array(t*t);for(let e=0;e<t;e++)for(let s=0;s<t;s++){let c=0;for(let t=e*i;t<(e+1)*i;t++)for(let e=s*i;e<(s+1)*i;e++)a[(t*r+e)*4+3]>=n*255&&c++;o[e*t+s]=c/(i*i)}return o}function D_(e){if(e<2||e&e-1)throw Error(`Unexpected tree atlas width`);let t=[{x:0,y:0,width:e}];for(let n=e>>1;n>0;n>>=1)t.push({x:e,y:e-2*n,width:n});return t}var O_={"kit/canvas_arm.jpg":`canvas_arm.f58f385f45f34272.jpg`,"kit/canvas_color.jpg":`canvas_color.3b15a22186f851b5.jpg`,"kit/canvas_normal.jpg":`canvas_normal.2b9decb278edf7eb.jpg`,"kit/door_normal.jpg":`door_normal.10dcad5eb9c8000f.jpg`,"kit/metal_arm.jpg":`metal_arm.649c35da3691d0fd.jpg`,"kit/metal_color.jpg":`metal_color.bc841e4099c442ca.jpg`,"kit/roofslate_arm.jpg":`roofslate_arm.fd39ff9932963ace.jpg`,"kit/roofslate_color.jpg":`roofslate_color.847c0627f29faa4c.jpg`,"kit/roofslate_normal.jpg":`roofslate_normal.93e3fdacacb99c3f.jpg`,"kit/roofthatch_arm.jpg":`roofthatch_arm.03b6e7d519db5f56.jpg`,"kit/roofthatch_color.jpg":`roofthatch_color.3917827a1d2e8919.jpg`,"kit/roofthatch_normal.jpg":`roofthatch_normal.e795417f916eaba4.jpg`,"kit/rooftile_arm.jpg":`rooftile_arm.ad9a79e1a1b7273a.jpg`,"kit/rooftile_color.jpg":`rooftile_color.c83710cd07e3a109.jpg`,"kit/rooftile_normal.jpg":`rooftile_normal.9624dcbaf119a255.jpg`,"kit/rope_arm.jpg":`rope_arm.55218300a073ae19.jpg`,"kit/rope_color.jpg":`rope_color.857fd6e96e0e35a3.jpg`,"kit/rope_normal.jpg":`rope_normal.c97fd9bd8cdfb6c1.jpg`,"kit/snow_arm.jpg":`snow_arm.f08b00e0c1fc970a.jpg`,"kit/snow_normal.jpg":`snow_normal.5ce0bc93cc2ee1dc.jpg`,"kit/stonedark_arm.jpg":`stonedark_arm.41b750630f87b2f8.jpg`,"kit/stonedark_color.jpg":`stonedark_color.313a9f1092bc6115.jpg`,"kit/stonedark_normal.jpg":`stonedark_normal.341b7dd418598352.jpg`,"kit/stonewall_arm.jpg":`stonewall_arm.3f61c476b04d2b9c.jpg`,"kit/stonewall_color.jpg":`stonewall_color.d1ce17a7dcc9eb4e.jpg`,"kit/stonewall_normal.jpg":`stonewall_normal.7a7b5c7f7fcdde77.jpg`,"kit/stucco_arm.jpg":`stucco_arm.8a43c77cafab523c.jpg`,"kit/stucco_color.jpg":`stucco_color.47ab1b413b1eda63.jpg`,"kit/stucco_normal.jpg":`stucco_normal.ac46e8348d2b0a01.jpg`,"kit/wooddark_arm.jpg":`wooddark_arm.6c7c442dae2bdb1f.jpg`,"kit/wooddark_color.jpg":`wooddark_color.99749995beb09d3e.jpg`,"kit/wooddark_normal.jpg":`wooddark_normal.c955ed61b9f4d4d1.jpg`,"kit/woodplank_arm.jpg":`woodplank_arm.67d09104062317a1.jpg`,"kit/woodplank_color.jpg":`woodplank_color.84e4fb1fa898a1d2.jpg`,"kit/woodplank_normal.jpg":`woodplank_normal.ff820054fdb95065.jpg`,"nature/bark_arm.jpg":`bark_arm.b00fe8b85113fa60.jpg`,"nature/bark_color.jpg":`bark_color.61d79df7030f4ced.jpg`,"nature/bark_normal.jpg":`bark_normal.f12c857c050fc9de.jpg`,"nature/bone_normal.jpg":`bone_normal.99c0a18a9a2c24d1.jpg`,"nature/impostors_color.png":`impostors_color.81e47ce701e3c5ed.webp`,"nature/impostors_color.png.mips":`impostors_color.mips.af7ef48ad5196757.webp`,"nature/lava_arm.jpg":`lava_arm.21fd2042d538850e.jpg`,"nature/lava_color.jpg":`lava_color.d084ba26092bed33.jpg`,"nature/lava_emissive.jpg":`lava_emissive.a9273dbd6ec306bb.jpg`,"nature/lava_normal.jpg":`lava_normal.258d637e763745e0.jpg`,"nature/leaf_color.png":`leaf_color.304046f2d13d2e70.webp`,"nature/leaf_color.png.mips":`leaf_color.mips.498c8172d3fb4b8b.webp`,"nature/leaf_normal.jpg":`leaf_normal.c7ae680531478708.jpg`,"nature/palmbark_arm.jpg":`palmbark_arm.6589c50aa0495886.jpg`,"nature/palmbark_color.jpg":`palmbark_color.7ddc492c753af608.jpg`,"nature/palmbark_normal.jpg":`palmbark_normal.8575bd2993b2efae.jpg`,"nature/rock_arm.jpg":`rock_arm.f47159a67ea1efc3.jpg`,"nature/rock_color.jpg":`rock_color.8dfbd6daa436deb9.jpg`,"nature/rock_normal.jpg":`rock_normal.3c001ae6716162ed.jpg`,"nature/rockdark_normal.jpg":`rockdark_normal.4658d509cc5ff8ac.jpg`,"nature/ruin_arm.jpg":`ruin_arm.05c4b9057f0a1f22.jpg`,"nature/ruin_color.jpg":`ruin_color.101c66560d466cf8.jpg`,"nature/ruin_normal.jpg":`ruin_normal.186514b1469ec46b.jpg`,"nature/rune_color.jpg":`rune_color.d63d71debe1b162f.jpg`,"nature/rune_emissive.jpg":`rune_emissive.9e0b80a6a96a9092.jpg`,"nature/rune_normal.jpg":`rune_normal.7c8af80e5344367f.jpg`,"nature/skin_dolphin_normal.jpg":`skin_dolphin_normal.cee5b4b29dd7a5da.jpg`,"nature/skin_kraken_head_color.jpg":`skin_kraken_head_color.4caee114e239c8e0.jpg`,"nature/skin_kraken_head_normal.jpg":`skin_kraken_head_normal.44a02f29e590bfd2.jpg`,"nature/skin_kraken_tentacle_color.jpg":`skin_kraken_tentacle_color.150c478afb65c820.jpg`,"nature/skin_kraken_tentacle_normal.jpg":`skin_kraken_tentacle_normal.d831926099e6b25c.jpg`,"nature/skin_serpent_color.jpg":`skin_serpent_color.78493de23d35ff25.jpg`,"nature/skin_serpent_normal.jpg":`skin_serpent_normal.cc51fb11cb08a1b8.jpg`,"nature/skin_shark_normal.jpg":`skin_shark_normal.eef759eb5aa74dae.jpg`,"nature/skin_turtle_color.jpg":`skin_turtle_color.0f4e2ef0573718f8.jpg`,"nature/skin_turtle_normal.jpg":`skin_turtle_normal.382e656c565d3c68.jpg`,"nature/skin_whale_color.jpg":`skin_whale_color.0f68eaa90718780e.jpg`,"nature/skin_whale_normal.jpg":`skin_whale_normal.26df071010f9ed9a.jpg`,"nature/snow_normal.jpg":`snow_normal.3645cd3223bb13fb.jpg`,"nature/wreckwood_color.jpg":`wreckwood_color.8a3b2c6300a6b39b.jpg`,"nature/wreckwood_normal.jpg":`wreckwood_normal.28ab113406e9e389.jpg`,"ship/copper_arm.jpg":`copper_arm.939da6ee1b65f497.jpg`,"ship/copper_color.jpg":`copper_color.f4adde9952991774.jpg`,"ship/deck_arm.jpg":`deck_arm.5bea028ba901f48d.jpg`,"ship/deck_color.jpg":`deck_color.ad40c12ab9512f33.jpg`,"ship/deck_normal.jpg":`deck_normal.1f3716118a0e9637.jpg`,"ship/flag_arm.jpg":`flag_arm.b0e3e484e36f358e.jpg`,"ship/flag_color.jpg":`flag_color.46dac85343ee9004.jpg`,"ship/flag_normal.jpg":`flag_normal.0c4f64ffdb2fc69a.jpg`,"ship/hullpaint_arm.jpg":`hullpaint_arm.1ba0cc4ef8687759.jpg`,"ship/hullpaint_color.jpg":`hullpaint_color.6f170780c6fec9e2.jpg`,"ship/hullpaint_normal.jpg":`hullpaint_normal.f9adf457104a14dd.jpg`,"ship/hullwood_arm.jpg":`hullwood_arm.4be816155e7bd737.jpg`,"ship/hullwood_color.jpg":`hullwood_color.a610d34abb8ec487.jpg`,"ship/hullwood_normal.jpg":`hullwood_normal.711f0997015f0957.jpg`,"ship/sail_arm.jpg":`sail_arm.75f775f7c442dd71.jpg`,"ship/sail_color.jpg":`sail_color.c00bc5037a31eb66.jpg`,"ship/sail_normal.jpg":`sail_normal.05640fc2499d8a5b.jpg`,"terrain/cliff_color.jpg":`cliff_color.5f23e148baeccc8b.jpg`,"terrain/cliff_normal.jpg":`cliff_normal.67e5e5e4671fd17d.jpg`,"terrain/cliff_rough.jpg":`cliff_rough.c20a787c6e7bd77e.jpg`,"terrain/darkrock_color.jpg":`darkrock_color.5864899bb9963279.jpg`,"terrain/darkrock_normal.jpg":`darkrock_normal.e879410c69acd5fd.jpg`,"terrain/darkrock_rough.jpg":`darkrock_rough.c543221865c64a36.jpg`,"terrain/forest_color.jpg":`forest_color.25801056528312ca.jpg`,"terrain/forest_normal.jpg":`forest_normal.fd8383643f1943cb.jpg`,"terrain/forest_rough.jpg":`forest_rough.16f860f524d927ab.jpg`,"terrain/grass_color.jpg":`grass_color.6b10fc036efb3f21.jpg`,"terrain/grass_normal.jpg":`grass_normal.aa52c6f413517b1b.jpg`,"terrain/grass_rough.jpg":`grass_rough.4c4543dfef3c92ac.jpg`,"terrain/mud_color.jpg":`mud_color.a0c95e2c1313bb80.jpg`,"terrain/mud_normal.jpg":`mud_normal.b0db8d7270b79c78.jpg`,"terrain/mud_rough.jpg":`mud_rough.1e3deff16dae57e4.jpg`,"terrain/rock_color.jpg":`rock_color.12f723f317d9e55f.jpg`,"terrain/rock_normal.jpg":`rock_normal.eaf2396b37b22fac.jpg`,"terrain/rock_rough.jpg":`rock_rough.1a327d5d884e941f.jpg`,"terrain/sand_color.jpg":`sand_color.50f9cf57bc6f9a8f.jpg`,"terrain/sand_normal.jpg":`sand_normal.50724ae6090145a3.jpg`,"terrain/sand_rough.jpg":`sand_rough.76eebc6297cc028e.jpg`,"terrain/snow_color.jpg":`snow_color.9f80cb7fbd757cd6.jpg`,"terrain/snow_normal.jpg":`snow_normal.259ef84957c609e8.jpg`,"terrain/snow_rough.jpg":`snow_rough.0c51429fb9d3aff7.jpg`},k_=``,A_=!1,j_=[];function M_(e){O_&&(k_=new URL(`/vaelen/assets/tex/`,document.baseURI).href,A_=!e)}function N_(e){if(!k_||!O_)return e;let t=new URL(e,document.baseURI).href;if(!t.startsWith(k_))return e;let n=O_[t.slice(k_.length)];return n&&(A_||n.endsWith(`.webp`))?new URL(n,t).href:e}async function P_(e,t,n,r){let i=new sc(n),a=N_(t),o;try{o=await i.loadAsync(a)}catch(e){if(a===t)throw e;o=await i.loadAsync(t)}r?r(o):(e.image=o,e.needsUpdate=!0),a===t||a.endsWith(`.webp`)||o.src!==a||I_(/\/ship\/(deck|hullwood)_/.test(t)?-1:t.includes(`/ship/`)?0:/skin_|ice_|lava_|snow_|rune_|bone_/.test(t)?3:/bark_|rock_|wood|stonewall|stucco/.test(t)?1:2,async()=>{let n=await Ef(t,e);return t=>{e.dispose(),n.send(t,e)}})}async function F_(e,t,n){if(!O_||!k_)return!1;let r=new URL(t,document.baseURI).href;if(!r.startsWith(k_))return!1;let i=O_[r.slice(k_.length)+`.mips`];if(!i)return!1;try{let a=await new sc(n).loadAsync(new URL(i,r).href),o=a.height;if(o*1.5!==a.width)return!1;let s=document.createElement(`canvas`);s.width=a.width,s.height=o;let c=s.getContext(`2d`,{willReadFrequently:!0});c.drawImage(a,0,0);let l=D_(o).map(({x:e,y:t,width:n})=>c.getImageData(e,t,n,n));s.width=s.height=1;let u=t=>{e.image=t??l[0],e.mipmaps=t?[t,...l]:l,e.generateMipmaps=!1},d=async()=>{let n=await Ef(N_(t),e);if(n.image.width!==2*o||n.image.height!==2*o)throw Error(`Unexpected canopy size`);return t=>{e.dispose(),t?n.send(t,e,(e,t)=>u(t)):(u(n.image),e.needsUpdate=!0)}};return A_?(u(),e.needsUpdate=!0,I_(1,d)):(await d())(),!0}catch{return!1}}function I_(e,t){j_.push({priority:e,read:t})}function L_(){for(let e of j_)if(e.priority<0){let t=e.read().catch(e=>()=>{throw e});e.read=()=>t}}async function R_(e,t){if(!j_.length)return;performance.mark(`vaelen-detail`),j_.sort((e,t)=>e.priority-t.priority);let n=Promise.resolve(),r=()=>new Promise(e=>t(e));async function i(){for(;j_.length;){let t=j_.shift();try{let i=await t.read();n=n.then(r).then(()=>i(e)).catch(e=>console.warn(`[scenery] detail unavailable`,e)),await n}catch(e){console.warn(`[scenery] retaining background map`,e)}}}await Promise.all([i(),i(),i()]),performance.measure(`vaelen-detail-ready`,`vaelen-detail`)}var z_=`
uniform sampler2D uGroundShade;
uniform mat4 uGroundMat;      // world -> map uv
uniform vec4 uGroundA;        // xyz: where the light's eye stands, w: its far distance
uniform vec4 uGroundB;        // xyz: direction to the light, w: how far from the place below the map's shadows reach (m)
uniform vec4 uGroundC;        // x: strength 0..1 (0 while there is no map), y: map size in texels, zw: the place they thin out from (world x, z)
// x: how much of the key light reaches the point (1 where the map does not reach), y: how far the map can be
// trusted there, 0..1 (it thins out toward its edge, and with distance from a town it is centered on)
vec2 groundShadeAt(vec3 world, float bias) {
  if (uGroundC.x <= 0.001) return vec2(1.0, 0.0);
  vec3 p = (uGroundMat * vec4(world, 1.0)).xyz;
  if (p.x <= 0.0 || p.x >= 1.0 || p.y <= 0.0 || p.y >= 1.0) return vec2(1.0, 0.0);
  float d = (dot(uGroundA.xyz - world, uGroundB.xyz) - bias) / uGroundA.w;
  // four bilinear comparisons: each blends the lit/unlit answers of the texels around it, so the edge
  // of a shadow is a smooth ramp and not a staircase of map texels
  float n = uGroundC.y;
  float lit = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 st = p.xy * n + vec2(k == 0 || k == 2 ? -0.75 : 0.75, k < 2 ? -0.75 : 0.75) - 0.5;
    ivec2 i0 = ivec2(floor(st));
    vec2 f = st - vec2(i0);
    vec4 c = step(vec4(d), vec4(texelFetch(uGroundShade, i0, 0).r, texelFetch(uGroundShade, i0 + ivec2(1, 0), 0).r,
                                texelFetch(uGroundShade, i0 + ivec2(0, 1), 0).r, texelFetch(uGroundShade, i0 + ivec2(1, 1), 0).r));
    lit += mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y);
  }
  lit *= 0.25;
  // The map's shadows thin out with distance from a place (the eye, or the middle of a town), not toward the
  // map's own edge: the map follows the eye in steps, and a shadow far off must come and go with the eye's
  // own movement, never between one step and the next.
  vec2 e = min(p.xy, 1.0 - p.xy);
  float fade = smoothstep(0.0, 0.02, min(e.x, e.y)) * (1.0 - smoothstep(0.6 * uGroundB.w, uGroundB.w, distance(world.xz, uGroundC.zw))) * uGroundC.x;
  return vec2(mix(1.0, lit, fade), fade);
}
float groundShade(vec3 world, float bias) { return groundShadeAt(world, bias).x; }
`,B_=`
uniform vec3 uEye;
uniform vec3 uToLight;
uniform float uFar;
varying float vD;
varying vec2 vUv2;
void main() {
  vUv2 = uv;
  vec4 wp = vec4(position, 1.0);
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp;
  #endif
  wp = modelMatrix * wp;
  vD = dot(uEye - wp.xyz, uToLight) / uFar;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,V_=`
uniform sampler2D uMap;
varying float vD;
varying vec2 vUv2;
void main() {
  #ifdef CUTOUT
    if (texture2D(uMap, vUv2).a < 0.45) discard;
  #endif
  gl_FragColor = vec4(vD, 0.0, 0.0, 1.0);
}`,H_=1-12e-7,U_=.04,W_=14,G_=6,K_=30,q_=8,J_=class{scene=new Hn;cam;reversed;front;back;frontInfo={mat:new J,eye:new W,light:new W(0,1,0),far:1400};backInfo={mat:new J,eye:new W,light:new W(0,1,0),far:1400};u={uEye:{value:new W},uToLight:{value:new W(0,1,0)},uFar:{value:1400}};plain;cut=new Map;focus=new W;radius=0;dirty=!0;have=!1;lastLight=new W(0,1,0);pace=0;job=null;bias=new J().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);hidden=[];strength=1;size;constructor(e,t=2048){this.size=t;let n=e.extensions.has(`EXT_color_buffer_float`),r=()=>new tn(t,t,{type:n?_:v,format:k,colorSpace:``,minFilter:i,magFilter:i,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});this.front=r(),this.back=r(),this.reversed=!!e.capabilities.reversedDepthBuffer;let a=new vc;a._reversedDepth=this.reversed,a.updateProjectionMatrix=()=>{},a.matrixAutoUpdate=!1,a.matrixWorldAutoUpdate=!1,this.cam=a,this.plain=new xs({vertexShader:B_,fragmentShader:V_,uniforms:{...this.u,uMap:{value:null}},side:2}),this.scene.matrixAutoUpdate=!1,$.uGroundShade.value=this.front.texture}material(e){if(!e)return this.plain;let t=this.cut.get(e);return t||(t=new xs({vertexShader:B_,fragmentShader:V_,uniforms:{...this.u,uMap:{value:e}},defines:{CUTOUT:1},side:2}),this.cut.set(e,t)),t}setFocus(e,t,n,r){r===this.radius&&Math.abs(e-this.focus.x)<.01&&Math.abs(n-this.focus.z)<.01||(this.focus.set(e,t,n),this.radius=r,this.dirty=!0)}setFade(e,t,n){$.uGroundC.value.z=e,$.uGroundC.value.w=t,$.uGroundB.value.w=n}invalidate(){this.dirty=!0}get covers(){return{x:this.focus.x,z:this.focus.z,r:this.radius}}shareOut(e){let t=[],n=e=>{if(!e.visible)return;let r=e;if(r.isMesh){let e=r.isInstancedMesh?r.count:1;if(e>0){let n=r.geometry;t.push({mesh:r,cost:e*((n.index?n.index.count:n.attributes.position.count)/3)})}}for(let t of e.children)n(t)};n(this.scene),t.sort((e,t)=>t.cost-e.cost);let r=Array.from({length:e},()=>[]),i=Array(e).fill(0);for(let n of t){let t=0;for(let n=1;n<e;n++)i[n]<i[t]&&(t=n);r[t].push(n.mesh),i[t]+=n.cost}return r}lay(e,t){let n=this.radius,r=1400,i=2*n/this.size,a=Math.round(this.focus.x/i)*i,o=this.focus.y,s=Math.round(this.focus.z/i)*i,c=Math.max(e.y,.04),l=-e.x/c,u=-e.z/c,d=r*.5+(a*e.x+o*e.y+s*e.z),f=this.reversed?1/r:-2/r,p=this.reversed?1-d/r:2*d/r-1;this.cam.projectionMatrix.set(1/n,l/n,0,-(a+o*l)/n,0,u/n,1/n,-(s+o*u)/n,e.x*f,e.y*f,e.z*f,p,0,0,0,1),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),t.eye.set(a,o,s).addScaledVector(e,r*.5),t.light.copy(e),t.far=r,t.mat.copy(this.cam.projectionMatrix).premultiply(this.bias)}slide(e,t){let n=Math.max(e.y,.04),r=Math.max(t.y,.04);return W_*Math.hypot(e.x/n-t.x/r,e.z/n-t.z/r)}render(e,t){let n=this.radius>0?It.smoothstep(t.y,.045,.12):0;$.uGroundC.value.x=this.have?n*this.strength:0,$.uGroundC.value.y=this.size;let r=this.lastLight.dot(t),i=this.slide(this.lastLight,t);if(this.lastLight.copy(t),i<1&&(this.pace+=(i-this.pace)*.1),n<=0){this.job=null,this.have=!1;return}if(this.job&&this.dirty&&(this.job=null),!this.job){if(this.have&&!this.dirty&&this.slide(this.frontInfo.light,t)<U_*.5)return;let e=this.dirty;this.dirty=!1;let i=this.backInfo;this.lay(t,i);let a=this.have?r<H_?2:e?q_:Math.round(Math.min(K_,Math.max(G_,U_/Math.max(this.pace,1e-5)))):n>.1?1:q_;this.job={shares:this.shareOut(a),at:0}}let a=this.job,o=this.backInfo;this.u.uEye.value.copy(o.eye),this.u.uToLight.value.copy(o.light),this.u.uFar.value=o.far;let s=e.getRenderTarget(),c=e.getClearColor(new Y),l=e.getClearAlpha();e.setRenderTarget(this.back),a.at===0&&(e.setClearColor(16777215,1),e.clear(!0,!0,!1));let u=new Set(a.shares[a.at]),d=this.hidden;d.length=0,this.scene.traverseVisible(e=>{e.isMesh&&!u.has(e)&&d.push(e)});for(let e of d)e.visible=!1;e.render(this.scene,this.cam);for(let e of d)e.visible=!0;if(e.setRenderTarget(s),e.setClearColor(c,l),++a.at<a.shares.length)return;this.job=null;let f=this.front;this.front=this.back,this.back=f;let p=this.frontInfo;this.frontInfo=this.backInfo,this.backInfo=p;let m=this.frontInfo;$.uGroundShade.value=this.front.texture,$.uGroundMat.value.copy(m.mat),$.uGroundA.value.set(m.eye.x,m.eye.y,m.eye.z,m.far),$.uGroundB.value.x=m.light.x,$.uGroundB.value.y=m.light.y,$.uGroundB.value.z=m.light.z,this.have||(this.have=!0,$.uGroundC.value.x=n*this.strength)}},Y_={nearA:105,nearB:175,farA:3e3,farB:4200},X_={uFolRange:{value:new q(Y_.nearA,Y_.nearB,Y_.farA,Y_.farB)}};function Z_(e){let t=Math.min(4,Math.max(1,Math.tan(50*Math.PI/360)/Math.tan(Math.max(5,e)*Math.PI/360))),n=t*(globalThis.__treeFar??1),r=X_.uFolRange.value.set(Y_.nearA*t,Y_.nearB*t,Y_.farA*n,Y_.farB*n);return{nearA:r.x,nearB:r.y,farA:r.z,farB:r.w}}var Q_=`
uniform vec4 uFolCrown;    // center height, half height, half breadth (tree's own frame), leaf density
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
varying vec3 vFolP;        // where this is in the crown: the crown is the unit ball
varying vec4 vFolL;        // the way to the light in that frame (per meter), and the tree's scale
varying vec3 vFolV;        // the way to the eye in that frame (per meter)
varying vec3 vFolN;        // view space: straight out of the crown at this point
varying vec3 vFolB;        // view space: how that changes per meter traveled toward the eye
varying vec3 vFolT;        // a number of the tree's own (0..1), another, and its distance from the eye
float folHash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
`,$_=`
{
  #ifdef USE_INSTANCING
    mat3 folRot = mat3(instanceMatrix);
    vec3 folOrg = instanceMatrix[3].xyz;
  #else
    mat3 folRot = mat3(1.0);
    vec3 folOrg = vec3(0.0);
  #endif
  float folScale = max(length(folRot[0]), 1e-3);
  vec3 folInv = 1.0 / vec3(uFolCrown.z, uFolCrown.y, uFolCrown.z);
  vec3 folC = position - vec3(0.0, uFolCrown.x, 0.0);
  vFolP = folC * folInv;
  vec3 folLw = uSunDir.y > -0.03 ? uSunDir : uMoonDir;
  vFolL = vec4(((folLw * folRot) / folScale) * folInv, folScale);
  vec3 folW = folRot * position + folOrg;
  vec3 folVo = normalize((cameraPosition - folW) * folRot);
  vFolV = folVo * folInv;
  vFolN = normalMatrix * (folRot * (folC * folInv * folInv));
  vFolB = normalMatrix * (folRot * (folVo * folInv * folInv));
  vFolT = vec3(folHash(folOrg.xz * 0.731), folHash(folOrg.zx * 1.377 + 17.0), distance(folOrg, cameraPosition));
}
`,ev=`
uniform vec4 uFolCrown;
uniform vec4 uFolLook;     // shelter 0..1, tone of the picture, 0, 0
uniform vec4 uFolRange;    // tree gives way to picture between x and y meters; pictures come out of the haze between w and z
uniform vec3 uSunLight;
uniform vec3 uMoonLight;
varying vec3 vFolP;
varying vec4 vFolL;
varying vec3 vFolV;
varying vec3 vFolN;
varying vec3 vFolB;
varying vec3 vFolT;
// How far a ray from p along d runs inside the unit ball (d is per meter, so the answer is meters), ahead of p only.
float folChord(vec3 p, vec3 d) {
  float a = dot(d, d), b = dot(p, d), c = dot(p, p) - 1.0;
  float disc = b * b - a * c;
  if (disc <= 0.0) return 0.0;
  float q = sqrt(disc);
  return max((-b + q) / a, 0.0) - max((-b - q) / a, 0.0);
}
float folDither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,tv=`
{
  float folD = vFolT.z, folI = folDither(gl_FragCoord.xy);
  float folNear = smoothstep(uFolRange.x, uFolRange.y, folD);
  #ifdef FOL_CARD
    if (folI >= folNear || folI >= 1.0 - smoothstep(uFolRange.z, uFolRange.w, folD)) discard;
  #else
    if (folI < folNear) discard;
  #endif
}
`,nv=`
vec3 outgoingLight;
{
  vec3 folAlb = diffuseColor.rgb;
  vec3 folP = vFolP;
  vec3 folNc = vFolN;
  float folScale = vFolL.w, folDens = uFolCrown.w;
  #ifdef FOL_CARD
    // The picture is a flat cut through the middle of the crown. What the eye would have seen is the crown's
    // near side: carry the point out toward the eye to the skin of the ball (less where the picture is dark,
    // which is where the real crown is hollow), and light it there.
    float folLum = dot(folAlb, vec3(0.3, 0.55, 0.15));
    float folOut = folChord(folP, vFolV) * clamp(0.25 + folLum * 5.0, 0.3, 1.0);
    folP += vFolV * folOut;
    folNc += vFolB * folOut;
    folAlb *= uFolLook.y;
    // (the picture was rendered with its own hollows already dark: less is left for the reckoning below to take)
    folDens *= 0.5;
  #endif
  folNc = normalize(folNc);
  #ifdef FOL_LEAF
    // a leaf's own tilt counts for something, the roundness of the crown it hangs in for more
    vec3 folN = normalize(mix(normal, folNc, 0.6));
  #elif defined(FOL_CARD)
    vec3 folN = folNc;
  #else
    vec3 folN = normal;
  #endif

  // no two trees quite of a color, and groves differ from one another more than neighbors do
  float folG = swNoise(vSwWorld.xz * 0.021) * 0.6 + swNoise(vSwWorld.xz * 0.0063 + 5.0) * 0.4;
  #ifdef FOL_LEAF
    // In a dense crown the few yellowed leaves of the leaf picture are too small to be seen as leaves beyond a
    // few strides: they shimmer as orange specks. They are drawn back toward the green of the leaves round them.
    float folWarm = clamp((folAlb.r - folAlb.g * 0.9) * 7.0, 0.0, 1.0) * step(0.9, uFolCrown.w);
    folAlb = mix(folAlb, vec3(folAlb.g * 0.66, folAlb.g, folAlb.g * 0.36), folWarm * 0.7);
  #endif
  #ifndef FOL_WOOD
    folAlb *= (0.8 + 0.4 * vFolT.x) * (0.9 + 0.2 * folG);
    folAlb *= mix(vec3(1.1, 1.02, 0.74), vec3(0.88, 1.0, 0.98), clamp(vFolT.y * 0.7 + folG * 0.5 - 0.1, 0.0, 1.0));
  #else
    folAlb *= 0.85 + 0.3 * vFolT.x;
  #endif

  vec3 folLw = uSunDir.y > -0.03 ? uSunDir : uMoonDir;
  vec3 folLv = normalize((viewMatrix * vec4(folLw, 0.0)).xyz);
  vec3 folVv = normalize(vViewPosition);
  vec3 folE = (uSunDir.y > -0.03 ? uSunLight : uMoonLight) * swCloudShade(vSwWorld) * landShade(vSwWorld, 5.0);

  // ---- sunlight spent on its way into the crown
  float folDeep = folChord(folP, vFolL.xyz) * folScale;
  float folT = exp(-0.5 * folDens * folDeep);
  // ---- the neighbors: the ground shadow map where it reaches, else what a wood does on the average
  // (with the sun at this height a tree a crown's breadth off shades this one from so far up and no further)
  float folH = folP.y * 0.5 + 0.5;
  float folTan = folLw.y / max(sqrt(1.0 - folLw.y * folLw.y), 1e-3);
  float folLine = 1.0 - clamp(9.0 * folTan / (2.0 * uFolCrown.y * folScale), 0.0, 1.7);
  float folStat = mix(1.0, smoothstep(folLine - 0.4, folLine + 0.3, folH), uFolLook.x);
  vec2 folGs = groundShadeAt(vSwWorld, 0.75);
  // (the map holds the crown's own shadow on itself too: where it is in use, less is left to the reckoning above)
  float folLit = pow(folT, 1.0 - 0.55 * folGs.y) * mix(folStat, folGs.x, folGs.y);

  // ---- what a leaf does with it: throws some back whichever way it faces, lets some through
  float folNl = dot(folN, folLv);
  #ifdef FOL_WOOD
    float folFace = max(folNl, 0.0);
    vec3 folThru = vec3(0.0);
  #else
    float folFace = 0.38 + 0.62 * clamp(folNl * 0.5 + 0.5, 0.0, 1.0);
    // lit from behind: the light that has come through the crown, yellowed by the leaves it passed
    float folBack = pow(clamp(dot(-folVv, folLv), 0.0, 1.0), 3.0);
    vec3 folThru = vec3(0.9, 1.0, 0.25) * folBack * exp(-0.22 * folDens * folDeep) * 0.9;
  #endif
  vec3 folSun = folE * (folFace * folLit + folThru * mix(folStat, folGs.x, folGs.y));

  // ---- skylight from above, lost on its way down through the crown and through the wood
  float folUp = folChord(folP, vec3(0.0, 1.0 / uFolCrown.y, 0.0)) * folScale;
  float folAo = exp(-0.26 * folDens * folUp) * mix(1.0, 0.5 + 0.5 * clamp(folH, 0.0, 1.0), uFolLook.x);
  vec3 folNw = inverseTransformDirection(folN, viewMatrix);
  vec3 folAn = normalize(folNw + vec3(0.0, 0.6, 0.0));
  folAn.y = abs(folAn.y);
  vec3 folSky = textureLod(uEnvPano, domeUv(folAn), 6.0).rgb * PI * (0.55 + 0.45 * folNw.y) * 1.35;
  // light thrown up by the sunlit ground and sea round about
  vec3 folOpen = (uSunDir.y > -0.03 ? uSunLight : uMoonLight) * swCloudShade(vSwWorld);
  vec3 folBounce = folOpen * max(folLw.y, 0.0) * vec3(0.16, 0.15, 0.12);
  float folAmb = 0.22 + 0.78 * folAo;
  #ifdef USE_AOMAP
    folAmb *= (texture2D(aoMap, vAoMapUv).r - 1.0) * aoMapIntensity + 1.0;
  #endif
  outgoingLight = folAlb * (folSun + (folSky + folBounce) * folAmb) / PI;
  #ifndef FOL_WOOD
    // waxy leaves catch the sun: a glint on the few that lie just so, not a sheen on the crown
    vec3 folHv = normalize(folLv + folVv);
    outgoingLight += folE * folLit * pow(max(dot(normal, folHv), 0.0), 60.0) * 0.012;
  #endif
}
`;function rv(e,t,n,r=1){Object.assign(e.uniforms,X_,{uFolCrown:{value:new q(n.crown.cy,n.crown.ry,n.crown.rx,n.density)},uFolLook:{value:new q(n.shelter,r,0,0)},uSunLight:$.uSunLight,uMoonLight:$.uMoonLight,uSunDir:$.uSunDir,uMoonDir:$.uMoonDir}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+Q_).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+$_);let i=t===`leaf`?`#define FOL_LEAF
`:t===`card`?`#define FOL_CARD
`:`#define FOL_WOOD
`,a=e.fragmentShader,o=`vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;`;a.includes(o)?(a=a.replace(`#include <common>`,`#include <common>
`+i+ev).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
`+tv).replace(`#include <lights_fragment_begin>`,``).replace(`#include <lights_fragment_maps>`,``).replace(`#include <lights_fragment_end>`,``).replace(`#include <aomap_fragment>`,``).replace(o,nv),e.fragmentShader=a):console.warn(`[foliage] the light sum was not found: trees keep the stock lighting`)}var iv=[384,192,96,48];function av(e,t=0){let n=Math.max(e.cell,t*.011),r=0;for(;r<iv.length-1&&2*e.half/iv[r+1]<=n;)r++;return e.minor?Math.max(2,r):r===0&&e.n<260?1:r}function ov(e,t,n){let r=iv[av(e)],i=e.half*2/r,a=(t-e.x+e.half)/i,o=(n-e.z+e.half)/i;if(a<0||o<0||a>=r||o>=r)return-1/0;let s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=e.x-e.half+s*i,f=e.z-e.half+c*i,p=Kh.sampleIsland(e,d,f),m=Kh.sampleIsland(e,d+i,f+i);return l<u?p*(1-u)+Kh.sampleIsland(e,d,f+i)*(u-l)+m*l:p*(1-l)+Kh.sampleIsland(e,d+i,f)*(l-u)+m*u}var sv=12;function cv(e,t){let n=[],{n:r,heights:i,half:a}=e,o=2*a/sv,s=(r-1)/sv;for(let c=0;c<sv;c++)for(let l=0;l<sv;l++){let u=Math.floor(s*l),d=Math.ceil(s*(l+1)),f=Math.floor(s*c),p=Math.ceil(s*(c+1)),m=1/0,h=-1/0;for(let e=f;e<=p;e++)for(let t=e*r+u;t<=e*r+d;t++){let e=i[t];e<m&&(m=e),e>h&&(h=e)}let g=e.x-a+o*l,_=e.z-a+o*c,v=new rr(new W(g,m,_),new W(g+o,h+(h>.96?t:0),_+o));n.push(v.expandByScalar(.085))}return n}var lv=class{cells;geometry=new Vr;constructor(e,t){this.cells=t,this.geometry.setAttribute(`position`,e.attributes.position),this.geometry.setIndex(e.index),this.geometry.boundingSphere=e.boundingSphere}select(e){let t=(this.cells/sv)**2*6,n=this.geometry.groups,r=0,i=-1;for(let a=0;a<sv;a++){let o=e[a*2],s=e[a*2+1];if(s<=o)continue;let c=(a*sv+o)*t,l=(s-o)*t;if(c===i)n[r-1].count+=l;else{let e=n[r++]??={start:0,count:0,materialIndex:0};e.start=c,e.count=l}i=c+l}return n.length=r,this.geometry}},uv=class{grid;cells;pool=[];edges=new Int8Array(24);used=0;constructor(e,t){this.grid=e,this.cells=t}begin(){this.used=0}visible(e,t){let n=0;for(let r=0;r<sv;r++){let i=r*sv,a=0,o=sv;for(;a<o&&!t.intersectsBox(e[i+a]);)a++;for(;o>a&&!t.intersectsBox(e[i+o-1]);)o--;this.edges[r*2]=a,this.edges[r*2+1]=o,n+=o-a}if(n)return n>118.08||this.cells===48?this.grid:(this.pool[this.used++]??=new lv(this.grid,this.cells)).select(this.edges)}};function dv(e){let t=e+1,n=new Float32Array(t*t*3);for(let r=0;r<t;r++)for(let i=0;i<t;i++){let a=(r*t+i)*3;n[a]=i/e-.5,n[a+1]=0,n[a+2]=r/e-.5}let r=new Uint32Array(e*e*6),i=e/sv,a=0;for(let e=0;e<sv;e++)for(let n=0;n<sv;n++)for(let o=e*i;o<(e+1)*i;o++)for(let e=n*i;e<(n+1)*i;e++){let n=o*t+e,i=n+1,s=n+t,c=s+1;r[a++]=n,r[a++]=s,r[a++]=c,r[a++]=n,r[a++]=c,r[a++]=i}let o=new Vr;return o.setAttribute(`position`,new Er(n,3)),o.setIndex(new Er(r,1)),o.addGroup(0,r.length,0),o.boundingSphere=new Nr(new W,1e7),o}var fv=[`sand`,`grass`,`forest`,`rock`,`darkrock`,`snow`,`mud`,`cliff`],pv={sand:0,grass:1,forest:2,rock:3,darkrock:4,snow:5,mud:6,cliff:7},mv=`/vaelen/assets/tex/terrain/`,hv={tropic:{ground:pv.grass,rock:pv.cliff,sandTint:[1.3,1.27,1.2],groundTint:[.22,.47,.13],dryTint:[.56,.57,.27],rockTint:[2.5,2.25,1.9],forestTint:[.36,.62,.3],snowLine:9999,beachTop:2.7},temperate:{ground:pv.grass,rock:pv.rock,sandTint:[1.04,1.01,.95],groundTint:[.24,.48,.15],dryTint:[.52,.58,.27],rockTint:[1.5,1.42,1.28],forestTint:[.34,.54,.3],snowLine:9999,beachTop:2.2},corsair:{ground:pv.grass,rock:pv.cliff,sandTint:[1.15,1.09,.98],groundTint:[.62,.8,.28],dryTint:[1.12,1,.5],rockTint:[2.35,2.05,1.62],forestTint:[.66,.8,.46],snowLine:9999,beachTop:2.5},volcanic:{ground:pv.darkrock,rock:pv.darkrock,sandTint:[.2,.19,.2],groundTint:[.42,.4,.4],dryTint:[.42,.4,.4],rockTint:[.4,.37,.37],forestTint:[.45,.5,.36],snowLine:9999,beachTop:2},frost:{ground:pv.grass,rock:pv.rock,sandTint:[.52,.52,.55],groundTint:[.46,.6,.34],dryTint:[.7,.68,.46],rockTint:[.95,.98,1.06],forestTint:[.5,.6,.5],snowLine:9,beachTop:1.6},mist:{ground:pv.mud,rock:pv.rock,sandTint:[.6,.6,.56],groundTint:[.62,.72,.58],dryTint:[.62,.72,.58],rockTint:[.8,.86,.86],forestTint:[.42,.56,.44],snowLine:9999,beachTop:1.8},maw:{ground:pv.darkrock,rock:pv.darkrock,sandTint:[.14,.14,.16],groundTint:[.25,.25,.28],dryTint:[.25,.25,.28],rockTint:[.26,.26,.3],forestTint:[.3,.3,.3],snowLine:9999,beachTop:1.2}},gv={tropic:10,temperate:11,corsair:9,volcanic:4,frost:14,mist:8,maw:0},_v=`
precision highp float;
precision highp sampler2D;
in vec3 position;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uHeight;
uniform vec4 uRect;      // xy = center (world x, z), z = size (m), w = n (samples per side)
uniform vec4 uMorph;     // x: cells per side of the grid in use, y: how far off it has wholly become the next coarser grid (0: there is none), z: the island's own distance
uniform vec3 uCamPos;
uniform sampler2D uMask;
uniform vec4 uFolRange;  // trees are drawn out to between z and w meters (foliage.ts)
uniform float uCanopyH;  // how high this island's woods stand, meters
out vec3 vWorld;
out vec2 vUv;
out float vLift;
void main() {
  vec2 p = position.xz;
  // The grid thins with distance by degrees, never by a step: each vertex the next coarser grid does not have
  // slides along the ground to its neighbor that the coarser grid does have, further the further off it is, so
  // that by the distance at which the coarser grid is put in its place the two are the same surface. (A vertex
  // is always on the height field, so nothing lifts or drops: the mesh only becomes sparser.)
  if (uMorph.y > 0.0) {
    vec2 g = (p + 0.5) * uMorph.x;
    float d = max(distance(uRect.xy + p * uRect.z, uCamPos.xz), uMorph.z);
    g -= mod(floor(g + 0.5), 2.0) * smoothstep(0.55, 0.9, d / uMorph.y);
    p = g / uMorph.x - 0.5;
  }
  float n = uRect.w;
  vec2 uv = ((p + 0.5) * (n - 1.0) + 0.5) / n;
  float h = textureLod(uHeight, uv, 0.0).r;
  vec3 world = vec3(uRect.x + p.x * uRect.z, h, uRect.y + p.y * uRect.z);
  // Beyond where trees are drawn one by one, the wood is the ground itself lifted to the height of its canopy:
  // it rises as the trees thin out into the distance, so an island keeps the outline its woods give it from as
  // far as it can be seen, and does not grow them as it is approached.
  // (a wood half grown over still closes over the ground under it: the canopy is whole long before the mask is)
  vLift = uCanopyH * smoothstep(0.04, 0.3, textureLod(uMask, uv, 0.0).r) * smoothstep(uFolRange.z, uFolRange.w, distance(world, uCamPos)) * step(1.0, h);
  world.y += vLift;
  vWorld = world;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`,vv=`
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
${eg}
${w_}
${m_}
${Jp}
${Qh}
${z_}
in vec3 vWorld;
in vec2 vUv;
in float vLift;
out vec4 outColor;
uniform sampler2D uHeight;
uniform sampler2D uNormalMap;
uniform sampler2D uMask;
uniform sampler2DArray uColorArr;
uniform sampler2DArray uDetailArr;
uniform sampler2D uCaustic;
uniform sampler2D uWeatherMap;
uniform vec4 uCloudShadow;
uniform vec3 uCamPos;
uniform vec3 uSunDir, uMoonDir, uSunLight, uMoonLight;
uniform float uTime;
uniform vec4 uFlash;
${sg}
uniform float uGround, uRockLayer, uSnowLine, uBeachTop, uWet;
uniform vec4 uRect;      // as in the vertex stage: w = height samples per side
uniform vec3 uSandTint, uGroundTint, uDryTint, uRockTint, uForestTint;
uniform vec4 uFolRange;    // trees are drawn out to between z and w meters (foliage.ts): past that the wood is lifted ground
uniform float uTurf;       // 1 where the ground layer is grass (tinted from gray), 0 where it is rock or mud (own color)
vec3 toGrey(vec3 c, float keep) { return mix(vec3(dot(c, vec3(0.3, 0.55, 0.15))), c, keep); }
uniform float uExposure;
uniform mat4 viewMatrix;
uniform vec4 uSeaVeil;     // x: the least the sea takes from light per meter of water, y: how far below its level a trough can lie (m)

// How much of this piece of sea bed can reach the eye through the water over it: 1 in the shallows, 0 where the
// sea takes all its light on the way up. It is the sum the sea itself does when it draws the bed through its
// own body (surface.ts: thickness along the camera's axis, and again for the light's way down), done with the
// least water there could be, so the answer is never darker than the sea's. Deep bed is most of what an island
// puts on the screen and none of what is seen: where this is 0 the ground is not shaded at all.
float bedSeen(float h) {
  if (h > -uSeaVeil.y - 0.5 || uCamPos.y < 0.5) return 1.0;
  vec3 toEye = uCamPos - vWorld;
  float dist = length(toEye);
  vec3 v = toEye / dist;
  if (v.y < 1e-3) return 1.0;
  float path = (-h - uSeaVeil.y) / v.y;
  float thick = path * max(dot(v, vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])), 0.0) * 0.8;
  float through = exp(-uSeaVeil.x * thick * (1.0 + clamp(0.25 + 0.75 * v.y, 0.0, 1.0)));
  return smoothstep(0.0012, 0.004, through);
}

vec3 colAt(float layer, vec2 uvN, vec2 uvF, float farMix) {
  vec3 a = texture(uColorArr, vec3(uvN, layer)).rgb;
  vec3 b = texture(uColorArr, vec3(uvF, layer)).rgb;
  return mix(a, b, farMix);
}

// The ground's scans are filtered along the line of sight (anisotropy), which is what keeps a beach sharp where
// it runs away from the eye. Under water that sharpness is thrown away twice over, by the water's own bending of
// the picture and by the little of the bed's light that comes back up, and it is the dearest part of the lookup:
// \`drown\` (0 at the waterline .. 1 a few meters down) draws the footprint out square, to one probe.
vec4 layerAt(sampler2DArray t, vec3 p, vec2 dx, vec2 dy, float drown) {
  if (drown <= 0.0) return texture(t, p);
  bool wide = dot(dx, dx) > dot(dy, dy);
  vec2 major = wide ? dx : dy, minor = wide ? dy : dx;
  return textureGrad(t, p, major, mix(minor, vec2(-major.y, major.x), drown));
}
vec3 colAtDrowned(float layer, vec2 uvN, vec2 uvF, float farMix, float drown) {
  vec3 a = layerAt(uColorArr, vec3(uvN, layer), dFdx(uvN), dFdy(uvN), drown).rgb;
  vec3 b = layerAt(uColorArr, vec3(uvF, layer), dFdx(uvF), dFdy(uvF), drown).rgb;
  return mix(a, b, farMix);
}

float cloudShade(vec3 world) {
  if (uCloudShadow.x <= 0.0) return 1.0;
  vec3 Ld = normalize(uSunDir.y > 0.02 ? uSunDir : uMoonDir);
  vec2 p = world.xz + Ld.xz / max(Ld.y, 0.08) * (1700.0 - world.y);
  float cov = textureLod(uWeatherMap, p / 56000.0 + uCloudShadow.zw, 1.0).r;
  float shade = smoothstep(1.0 - uCloudShadow.y - 0.08, 1.0 - uCloudShadow.y + 0.22, cov);
  shade = max(shade, smoothstep(0.74, 0.97, uCloudShadow.y));   // a full deck has no holes (as the clouds drawn: clouds.ts coverAt)
  return 1.0 - shade * uCloudShadow.x;
}

void main() {
  float h = vWorld.y - vLift;     // the ground's own height (far off, woods are drawn as lifted ground: see the vertex stage)
  float seen = bedSeen(h);
  if (seen <= 0.0) { outColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec3 N = normalize(texture(uNormalMap, vUv).xyz * 2.0 - 1.0);
  vec4 m = texture(uMask, vUv);
  float slope = 1.0 - N.y;
  float vary = m.a;
  float dist = length(vWorld - uCamPos);
  float farMix = smoothstep(60.0, 420.0, dist);

  vec2 uvN = vWorld.xz / 5.5;
  vec2 uvF = vWorld.xz / 47.0 + vary * 0.05;
  // steep faces: project from the side so the rock does not smear
  vec2 uvSide = abs(N.x) > abs(N.z) ? vWorld.zy : vWorld.xy;

  // ---- layer weights
  // rock breaks through where the ground is steep; its own grain decides exactly where, so the edge
  // of an outcrop is ragged the way a real one is and not a soft-focus stain on the hill
  // (how far under: see layerAt)
  float drown = smoothstep(0.5, 3.0, -h);
  vec2 sdx = dFdx(uvSide), sdy = dFdy(uvSide);
  vec3 rkTex = mix(layerAt(uColorArr, vec3(uvSide / 7.0, uRockLayer), sdx / 7.0, sdy / 7.0, drown).rgb, layerAt(uColorArr, vec3(uvSide / 39.0, uRockLayer), sdx / 39.0, sdy / 39.0, drown).rgb, farMix * 0.8 + 0.1);
  float rkL = dot(rkTex, vec3(0.3, 0.55, 0.15));
  float patchy = texture(uCaustic, vWorld.xz * 0.0043).r * 0.6 + texture(uCaustic, vWorld.xz * 0.019 + 0.37).g * 0.4;
  // (a grassy hillside holds its turf to well past 45 degrees: only real faces go bare)
  // A steep bank is not bare from end to end: turf hangs on in tongues and the rock shows through in crags. (The
  // height field steps its hillsides in terraces; without this every riser came out as one long brown slab.)
  float crag = texture(uCaustic, vWorld.xz * 0.0117 + 0.21).r * 0.55 + texture(uCaustic, vec2(vWorld.x + vWorld.z, h * 1.9) * 0.023 + 0.6).g * 0.45;
  // How steep the ground is hereabouts, not at this one sample: the height field's own steps make single cells
  // steeper than their hillside, and stone drawn on those came out as a grid of scratches.
  vec2 nPx = vec2(1.6 / uRect.w);
  float slopeWide = 1.0 - 0.25 * (normalize(texture(uNormalMap, vUv + nPx * vec2(1.0, 0.4)).xyz * 2.0 - 1.0).y + normalize(texture(uNormalMap, vUv + nPx * vec2(-0.4, 1.0)).xyz * 2.0 - 1.0).y
    + normalize(texture(uNormalMap, vUv + nPx * vec2(-1.0, -0.4)).xyz * 2.0 - 1.0).y + normalize(texture(uNormalMap, vUv + nPx * vec2(0.4, -1.0)).xyz * 2.0 - 1.0).y);
  float rockSlope = mix(slope, min(slope, slopeWide + 0.02), uTurf);
  // ... but a steep face that stands many metres high is a cliff, however narrow it is on the map, and a cliff is
  // rock: the fall of the ground across it tells a cliff from the riser of a terrace.
  vec2 hPx = vec2(2.2 / uRect.w);
  float hHere = texture(uHeight, vUv).r;
  float fall = max(max(abs(texture(uHeight, vUv + hPx * vec2(1.0, 0.0)).r - hHere), abs(texture(uHeight, vUv - hPx * vec2(1.0, 0.0)).r - hHere)),
                   max(abs(texture(uHeight, vUv + hPx * vec2(0.0, 1.0)).r - hHere), abs(texture(uHeight, vUv - hPx * vec2(0.0, 1.0)).r - hHere)));
  float cliff = smoothstep(7.0, 15.0, fall) * smoothstep(0.34, 0.5, slope);
  rockSlope = mix(rockSlope, max(rockSlope, slope + 0.06), cliff * uTurf);
  float rockAmt = rockSlope + (vary - 0.5) * 0.10 + (rkL - 0.12) * mix(0.5, 0.1, uTurf) * (1.0 - farMix * 0.6) + (patchy - 0.5) * 0.08 + (crag - 0.55) * 0.5 * uTurf;
  // the bank over the sea is where the wind and the spray have the turf off first: rock breaks out along it in crags
  rockAmt += uTurf * 0.24 * smoothstep(0.12, 0.24, slopeWide) * smoothstep(0.1, 0.2, slope) * (1.0 - smoothstep(26.0, 52.0, h)) * smoothstep(1.0, 4.0, h) * smoothstep(0.42, 0.6, crag);
  // (on turf the edge of an outcrop is an edge: a half-and-half blend of grass and stone reads as scratches on the hill)
  float rockW = smoothstep(mix(0.46, 0.5, uTurf), mix(0.55, 0.545, uTurf), rockAmt);
  // Where the turf gives out to the beach it does so in tongues and tufts, not along a contour: the line is
  // carried up and down the shore by the ground's own wandering, and broken finely by the grain of the growth.
  // (Below the lowest the beach's edge can wander, all is sand: none of what follows down to the sand is worked
  // out there, which is every piece of sea bed that shows. The answer is the same either way.)
  bool ashore = h > uBeachTop - 2.7;
  float beachW = 1.0;
  if (ashore) {
    float tufts = texture(uCaustic, vWorld.xz * 0.061 + 0.13).g * 0.6 + texture(uCaustic, vWorld.xz * 0.23 + 0.7).r * 0.4;
    float beachEdge = (h + (vary - 0.5) * 1.4 + (patchy - 0.5) * 1.6 - uBeachTop) / 0.9;
    beachW = 1.0 - smoothstep(-0.5, 0.5, beachEdge + (tufts - 0.5) * 1.5 * (1.0 - farMix * 0.6));
  }
  float forestW = m.r * (1.0 - beachW);
  float clearW = m.g;
  float snowW = smoothstep(uSnowLine - 14.0, uSnowLine + 22.0, h + vary * 26.0) * (1.0 - smoothstep(0.42, 0.7, slope));
  // a dusting lies lower in sheltered hollows
  snowW = max(snowW, smoothstep(uSnowLine * 0.25, uSnowLine, h) * smoothstep(0.55, 0.8, vary) * 0.7 * (1.0 - rockW));

  // ---- albedo
  // Past where trees are drawn the ground is the wood (lifted to its height in the vertex stage), and it is all
  // canopy there: crowns close over a wood long before the mask says it is full.
  float woodFar = smoothstep(uFolRange.z, uFolRange.w, dist);
  float wood = mix(clamp(forestW * 1.15, 0.0, 1.0), smoothstep(0.04, 0.3, m.r) * (1.0 - beachW), woodFar);
  vec3 sand = colAtDrowned(${pv.sand}.0, uvN, uvF, farMix, drown) * uSandTint;
  vec3 alb = sand;
  if (ashore) {
    vec3 gTex = colAt(uGround, uvN, uvF, farMix);
    // (on a steep bank the growth is laid on from the side, as the rock is: laid on from above it is drawn out into stripes down the slope)
    float bankW = smoothstep(0.3, 0.48, slope);
    if (bankW > 0.01) gTex = mix(gTex, colAt(uGround, uvSide / 5.5, uvSide / 47.0 + vary * 0.05, farMix), bankW);
    // lush in hollows and on the flat, parched on steep ground, on the tops and in wandering patches
    float dry = clamp((patchy - 0.47) * 2.2 + (vary - 0.5) * 1.2 + smoothstep(0.3, 0.56, slope) * 0.5 + smoothstep(40.0, 160.0, h) * 0.3, 0.0, 1.0);
    vec3 turf = toGrey(gTex, 0.25) * 3.3 * mix(uGroundTint, uDryTint, dry);
    // rough pasture, not a lawn: rank dark growth in the hollows and where the ground holds water, bleached
    // seed heads on the open tops, in patches a few strides across
    float rank = texture(uCaustic, vWorld.xz * 0.0091 + 0.47).g;
    float seed = texture(uCaustic, vWorld.xz * 0.033 + 0.81).r;
    turf *= mix(vec3(0.74, 0.8, 0.72), vec3(1.0), smoothstep(0.3, 0.62, rank + (vary - 0.5) * 0.3));
    turf = mix(turf, turf * vec3(1.22, 1.14, 0.86), smoothstep(0.55, 0.85, seed) * dry * 0.6);
    alb = mix(gTex * uGroundTint, turf, uTurf) * (0.78 + 0.44 * vary);
    // bare earth shows where turf gives way to rock
    alb = mix(alb, alb * vec3(1.12, 0.92, 0.7), smoothstep(0.38, 0.47, slope) * uTurf * 0.55);
    // from afar, woodland reads as a dark canopy
    float canopy = smoothstep(120.0, 900.0, dist);
    if (wood > 0.01) alb = mix(alb, mix(colAt(${pv.forest}.0, uvN, uvF, farMix) * uForestTint, uForestTint * vec3(0.072, 0.1, 0.05) * (0.75 + 0.5 * vary) * (0.85 + 0.3 * patchy), canopy), wood);
    // town ground: trodden earth and sand, paler where feet and carts have packed it
    if (clearW > 0.01) {
      vec3 earth = mix(colAt(${pv.mud}.0, uvN * 1.3, uvF, farMix) * vec3(1.9, 1.62, 1.22), sand * 0.86, 0.45 + 0.3 * patchy);
      alb = mix(alb, earth, clamp(clearW * 0.9, 0.0, 1.0));
    }
    alb = mix(alb, sand, beachW);
  }
  float rough = 0.92;
  float detailLayer = mix(uGround, ${pv.sand}.0, step(0.5, beachW));
  if (rockW > 0.01) {
    vec3 rk = toGrey(rkTex, mix(0.4, 1.0, 1.0 - uTurf)) * uRockTint;
    // the scan's own light and dark, pushed apart so a face reads as stone from across the bay
    rk *= mix(1.0, 0.62 + rkL * 2.4, 0.5 * uTurf);
    // weather runs down a face: darker streaks, and a paler, drier top to every crag
    rk *= 0.86 + 0.22 * texture(uCaustic, vec2((vWorld.x + vWorld.z) * 0.07, h * 0.011)).r;
    // strata: faint horizontal banding on the cliffs
    rk *= 0.86 + 0.2 * sin(h * 0.55 + vary * 5.0) * 0.5 + 0.14 * vary;
    alb = mix(alb, rk, rockW);
    detailLayer = mix(detailLayer, uRockLayer, step(0.5, rockW));
    rough = mix(rough, 0.8, rockW);
  }
  if (snowW > 0.01) {
    vec3 sn = colAtDrowned(${pv.snow}.0, uvN, uvF, farMix, drown) * vec3(0.93, 0.96, 1.02);
    alb = mix(alb, sn, snowW);
    rough = mix(rough, 0.55, snowW);
    detailLayer = mix(detailLayer, ${pv.snow}.0, step(0.5, snowW));
  }

  // ---- detail normal
  vec2 duv = rockW > 0.5 ? uvSide / 7.0 : uvN;
  vec3 dn = layerAt(uDetailArr, vec3(duv, detailLayer), dFdx(duv), dFdy(duv), drown).xyz;
  vec2 dxy = (dn.xy * 2.0 - 1.0) * (1.0 - farMix * 0.75) * 0.9;
  rough *= 0.75 + 0.5 * dn.z;
  vec3 T = normalize(vec3(1.0, 0.0, 0.0) - N * N.x);
  vec3 B = cross(N, T);
  vec3 Nd = normalize(N + T * dxy.x + B * dxy.y);

  // At walking distance break up the dune into fine aggregate, set
  // the porous high beach apart from the flat reflective tidal strip.
  // Rotate the second sample across the first to suppress repeats.
  vec2 grainsAt=mat2(.947,.321,-.321,.947)*duv*5.837;
  vec2 gx=dFdx(grainsAt),gy=dFdy(grainsAt);
  float closeup=(1.-smoothstep(6.,27.,dist))*smoothstep(-1.4,-.35,h);
  if(closeup>0.) {
    vec3 grain=textureGrad(uDetailArr,vec3(grainsAt,detailLayer),gx,gy).xyz;
    vec2 flake=(grain.xy-.5)*(.621+.378*beachW)*closeup;
    Nd=normalize(Nd+flake.x*T+flake.y*B);
    alb*=1.+closeup*(.425*(grain.z-.48)+.107*(grain.x-grain.y));
    rough=clamp(rough*mix(1.,.694+.471*grain.z,closeup),.1,1.);
  }

  // ---- the waterline: wet sand is darker and shinier
  float tideH=h+(.135*(patchy-.49)+.09*(vary-.5)+.022*(dn.z-.57));
  float tidal=beachW*closeup*(1.-smoothstep(.27,.78,tideH))*smoothstep(-.91,-.15,h);
  float wet = (1.0 - smoothstep(0.0, 0.55 + uWet * 2.0, h)) * smoothstep(-0.9, -0.15, h) + uWet * 0.4;
  float lime=closeup*beachW*(1.-rockW)*(1.-snowW)*smoothstep(.14,.95,h);
  alb*=mix(vec3(1.),vec3(1.216,1.234,1.246),lime);
  alb*=mix(vec3(1.),vec3(.681,.707,.749),tidal);
  wet=max(wet,tidal*.84);
  alb *= mix(1.0, 0.76, clamp(wet, 0.0, 1.0));
  rough = mix(rough, 0.25, clamp(wet, 0.0, 1.0));
  footprints(vWorld.xz,Nd,alb,rough,max(beachW,snowW)*(1.-rockW)*smoothstep(-.055,.06,h));
  vec2 rootBed=shadeAtFeet(vWorld.xz);
  alb*=mix(vec3(1.),vec3(.517,.626,.39),rootBed.g*(1.-snowW));
  alb*=1.-.416*rootBed.r;
  // below the water: seabed
  float under = step(h, 0.0);
  float depth = max(-h, 0.0);

  // ---- light
  float shade = cloudShade(vWorld);
  vec3 V = normalize(uCamPos - vWorld);
  vec3 Lk = uSunDir.y > -0.03 ? uSunDir : uMoonDir;
  // hills throw real shadows across the land and the shallows
  vec3 Ek = (uSunDir.y > -0.03 ? uSunLight : uMoonLight) * shade * landShade(vWorld, 5.0) * groundShade(vWorld, 0.3);
  if(dist<108.) Ek*=shipShade(vWorld,.000033,1.27);
  // self-shadow hint: slopes facing away darken a little more than Lambert (stands in for cast shadow)
  float nl = max(dot(Nd, Lk), 0.0);
  float nlGeo = clamp(dot(N, Lk) * 4.0 + 0.6, 0.0, 1.0);
  vec3 direct = Ek * nl * nlGeo;
  // quay lamps, lit windows, a lantern alongside: what they throw on the ground
  direct += lampsOn(vWorld, Nd);
  if (under > 0.5) {
    // caustics dance on the bed and die with depth; light dims on its way down
    vec2 cuv = vWorld.xz * 0.11;
    float c1 = texture(uCaustic, cuv + vec2(uTime * 0.021, uTime * 0.013)).r;
    float c2 = texture(uCaustic, cuv * 1.31 - vec2(uTime * 0.017, -uTime * 0.019)).g;
    float ca = pow(min(c1, c2) * 1.9, 2.2) * 2.6;
    float cs = smoothstep(0.1, 1.2, depth) * exp(-depth * 0.16);
    direct *= mix(1.0, 0.45 + ca, cs) ;
  }
  // sky light: the blurred dome in the direction of the normal, lifted toward the zenith
  vec3 an = normalize(Nd + vec3(0.0, 0.6, 0.0));
  an.y = abs(an.y);
  vec3 skyE = textureLod(uEnvPano, domeUv(an), 6.0).rgb * PI * (0.55 + 0.45 * N.y);
  // light thrown back by the sunlit land and sea around: shade on a bright day is never black
  vec3 Eopen = (uSunDir.y > -0.03 ? uSunLight : uMoonLight) * shade;
  skyE = skyE * 1.35 + Eopen * max(Lk.y, 0.0) * vec3(0.16, 0.15, 0.12);
  skyE += uFlash.w * vec3(0.7, 0.8, 1.0) * 3.0 * max(dot(Nd, normalize(uFlash.xyz)), 0.0);
  // crevices and forest floor read darker
  float ao = mix(1.0, 0.72, forestW) * (0.8 + 0.2 * smoothstep(0.0, 0.5, vary));
  // a canopy seen from far off is crowns and the shade between them: less of it is in the sun the lower the sun stands
  float crowns = wood * woodFar;
  direct *= mix(1.0, 0.42 + 0.4 * max(Lk.y, 0.0), crowns);
  ao = mix(ao, 0.62, crowns);
  vec3 col = alb * (direct + skyE * ao * (1.-.563*rootBed.r)) / PI;

  // specular: wet sand, snow sparkle
  vec3 H = normalize(Lk + V);
  float a2 = max(rough * rough, 0.01); a2 *= a2;
  float nh = max(dot(Nd, H), 0.0);
  float D = a2 / (PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0));
  col += Ek * nl * D * 0.04 * (0.25 + wet * 0.75 + snowW * 0.4) * (1.0 - under);

  // ---- lava: slow, pulsing, lights its own surroundings
  if (m.b > 0.02) {
    float n1 = texture(uCaustic, vWorld.xz * 0.035 + vec2(0.0, uTime * 0.004)).r;
    float n2 = texture(uCaustic, vWorld.xz * 0.09 - vec2(uTime * 0.006, 0.0)).g;
    float crust = smoothstep(0.35, 0.75, n1 * 0.6 + n2 * 0.5);
    float heat = m.b * (1.0 - crust * 0.85) * (0.8 + 0.2 * sin(uTime * 0.7 + vWorld.x * 0.05));
    col = mix(col, col * 0.25, m.b * crust);
    float glowK = pow(0.82 / max(uExposure, 0.2), 0.72);
    col += (vec3(5.2, 1.05, 0.12) * heat * heat * 2.4 + vec3(1.2, 0.2, 0.02) * m.b * 0.5) * glowK;
  }

  col = applyAerial(col, vWorld, uCamPos);
  outColor = vec4(col * seen, 1.0);
}`;async function yv(e,t){let n=await fetch(e);if(!n.ok)throw Error(`Cannot read `+e+` (`+n.status+`)`);let r=await createImageBitmap(await n.blob()),i=new OffscreenCanvas(t,t).getContext(`2d`,{willReadFrequently:!0});return i.drawImage(r,0,0,t,t),r.close(),i.getImageData(0,0,t,t).data}var bv=class e{group=new Pn;items=[];grains;tracks=new C_;grids;strips;frustum=new sa;pv=new J;shoreMap;constructor(){this.grids=iv.map(dv),this.strips=this.grids.map((e,t)=>new uv(e,iv[t])),this.group.name=`terrain`}static async create(r,i,a){let o=new e,c=1024,u=new Uint8Array(c*c*4*fv.length),f=new Uint8Array(c*c*4*fv.length),p=0;await Promise.all(fv.map(async(e,t)=>{let n=[`color`,`normal`,`rough`].map(t=>mv+e+`_`+t+`.jpg`),r=n.map(N_),i=async e=>{let[n,r,i]=await Promise.all(e.map(e=>yv(e,c)));for(let e=2;e<r.length;e+=4)r[e]=i[e-2];return()=>{let e=t*c*c*4;u.set(n,e),f.set(r,e)}};if(r.some((e,t)=>e!==n[t]))try{(await i(r))(),I_(t<4?0:2,async()=>{let e=await i(n);return()=>{e();for(let e of[o.grains.color,o.grains.detail])e.addLayerUpdate(t),e.needsUpdate=!0}})}catch{(await i(n))()}else(await i(n))();a?.(++p/fv.length*.7)}));let m=(e,n)=>{let r=new nn(e,c,c,fv.length);return r.format=E,r.type=d,r.colorSpace=n?We:``,r.wrapS=r.wrapT=t,r.minFilter=l,r.magFilter=s,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r},h=m(u,!0),g=m(f,!1);o.grains={color:h,detail:g};let[v,y]=await Promise.all([r,i]);o.shoreMap=new Gi(v.shore,v.shoreSize,v.shoreSize,k,d),o.shoreMap.minFilter=o.shoreMap.magFilter=s,o.shoreMap.wrapS=o.shoreMap.wrapT=n,o.shoreMap.needsUpdate=!0;for(let e of v.islands){let t=e.n,n=new Gi(e.heights,t,t,k,_);n.minFilter=n.magFilter=s,n.needsUpdate=!0;let r=new Uint8Array(t*t*4),i=e.heights,a=e.cell;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let o=Math.max(n-1,0),s=Math.min(n+1,t-1),c=Math.max(e-1,0),l=Math.min(e+1,t-1),u=(i[e*t+s]-i[e*t+o])/((s-o)*a),d=(i[l*t+n]-i[c*t+n])/((l-c)*a),f=1/Math.sqrt(u*u+1+d*d),p=(e*t+n)*4;r[p]=(-u*f*.5+.5)*255,r[p+1]=(f*.5+.5)*255,r[p+2]=(-d*f*.5+.5)*255,r[p+3]=255}let c=new Gi(r,t,t,E,d);c.minFilter=c.magFilter=s,c.needsUpdate=!0;let l=e.id===xh.island?Mh(e):e,u=new Gi(l.mask,l.n,l.n,E,d);u.minFilter=u.magFilter=s,u.needsUpdate=!0;let f=hv[e.biome],p=e.half*2,m=new Ss({glslVersion:Ze,vertexShader:_v,fragmentShader:vv,defines:{...y.material.defines},uniforms:{...o.tracks.uniforms,...p_,uShipShadow:y.uniforms.uShipShadow,uShipShadowMat:y.uniforms.uShipShadowMat,uShipShadowInfo:y.uniforms.uShipShadowInfo,uHeight:{value:n},uNormalMap:{value:c},uMask:{value:u},uRect:{value:new q(e.x,e.z,p,t)},uMorph:{value:new q(iv[1],0,0,0)},uColorArr:{value:h},uDetailArr:{value:g},uCaustic:{value:y.foamTexture},uWeatherMap:$.uWeatherMap,uCloudShadow:$.uCloudShadow,uCamPos:$.uCamPos,uSunDir:$.uSunDir,uMoonDir:$.uMoonDir,uSunLight:$.uSunLight,uMoonLight:$.uMoonLight,...og,uTime:$.uTime,uFlash:$.uFlash,uEnvPano:$.uEnvPano,uFog:$.uFog,uFogTint:$.uFogTint,uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG,uGround:{value:f.ground},uRockLayer:{value:f.rock},uSnowLine:{value:f.snowLine},uBeachTop:{value:f.beachTop},uSandTint:{value:new W(...f.sandTint)},uGroundTint:{value:new W(...f.groundTint)},uDryTint:{value:new W(...f.dryTint)},uTurf:{value:+(f.ground===pv.grass)},uRockTint:{value:new W(...f.rockTint)},uForestTint:{value:new W(...f.forestTint)},uFolRange:X_.uFolRange,uCanopyH:{value:gv[e.biome]},uExposure:$.uExposure,uWet:$.uWet,uSeaVeil:$.uSeaVeil,uLandShade:$.uLandShade,uLandRect:$.uLandRect,uGroundShade:$.uGroundShade,uGroundMat:$.uGroundMat,uGroundA:$.uGroundA,uGroundB:$.uGroundB,uGroundC:$.uGroundC}}),v=new ji(o.grids[1],[m]);v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.name=`island:`+e.id,o.group.add(v),o.items.push({island:e,mesh:v,mat:m,size:p,boxes:cv(e,gv[e.biome]),sphere:new Nr(new W(e.x,e.maxH*.3,e.z),e.half*1.45+e.maxH)})}return a?.(1),o}update(e,t,n){this.tracks.update(t);let r=n??this.frustum.setFromProjectionMatrix(this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth);for(let e of this.strips)e.begin();let i=e.position;for(let t of this.items){let n=r.intersectsSphere(t.sphere);if(t.mesh.visible=n,!n)continue;let a=Math.max(0,Math.hypot(i.x-t.island.x,i.z-t.island.z)-t.island.R*.9);if(t.island.minor&&a>2400*e.projectionMatrix.elements[5]){t.mesh.visible=!1;continue}let o=av(t.island,a),s=this.strips[o].visible(t.boxes,r);if(!s){t.mesh.visible=!1;continue}t.mesh.geometry=s;let c=o<iv.length-1?t.size/iv[o+1]:0;t.mat.uniforms.uMorph.value.set(iv[o],c>t.island.cell?c/.011:0,a,0)}}};async function xv(e){let t=document.getElementById(`view`),n=(t,n)=>e.has(t)?parseFloat(e.get(t)):n,r=new c_(t,Qg[e.get(`q`)??`high`]??Qg.high),i=r.env;i.hour=n(`hour`,9.5),i.day=n(`day`,4),i.cloudCover=n(`cover`,.45),i.cloudDensity=n(`density`,1),i.storm=n(`storm`,0),i.rain=n(`rain`,0),i.fog=n(`fog`,0),i.haze=n(`haze`,2),i.windSpeed=n(`wind`,8),i.windHeading=n(`windh`,35)*ep,i.sea.wind=i.windSpeed,i.sea.windHeading=i.windHeading,i.sea.swellScale=n(`swell`,.45),i.sea.chop=n(`chop`,1),i.sea.scale=n(`scale`,1),r.ocean.uniforms.uDebug.value=n(`debug`,0);let a=n(`timescale`,0),o=r.camera;o.fov=n(`fov`,50),o.updateProjectionMatrix();let s=(e.get(`cam`)??`0,7,0,0,-4`).split(`,`).map(Number),c=(s[3]??0)*ep,l=(s[4]??0)*ep;o.position.set(s[0]??0,s[1]??7,s[2]??0);let u=()=>{o.rotation.set(l,-c,0,`YXZ`)};u();let d=new Set;addEventListener(`keydown`,e=>d.add(e.code)),addEventListener(`keyup`,e=>d.delete(e.code));let f=!1;t.addEventListener(`mousedown`,()=>f=!0),addEventListener(`mouseup`,()=>f=!1),addEventListener(`mousemove`,e=>{f&&(c+=e.movementX*.0035,l=Math.max(-1.5,Math.min(1.5,l-e.movementY*.0035)),u())}),addEventListener(`resize`,()=>r.resize());let p=null;if(e.has(`world`)){let e=await Kh.load();p=await bv.create(e,r.ocean),r.world.add(p.group),r.setWorld(e),window.__world=e}if(e.has(`props`)){let e=new Cs({color:12169892,roughness:.8});for(let t=0;t<6;t++){let n=new ji(new Ia(6,14,6),e);n.position.set(-40+t*40,3,-60-t*120),n.castShadow=n.receiveShadow=!0,r.world.add(n)}let t=new ji(new za(260,40,64),new Cs({color:14207392,roughness:.95}));t.position.set(260,-32,-340),t.receiveShadow=!0,r.world.add(t)}let m=performance.now(),h=0,g=[];function _(e){let t=Math.min(.1,(e-m)/1e3);m=e,g.push(t*1e3),g.length>120&&g.shift(),i.time+=t,i.hour=(i.hour+t*a/3600+24)%24;let n=(d.has(`ShiftLeft`)?120:20)*t,s=new W(0,0,-1).applyQuaternion(o.quaternion),c=new W(1,0,0).applyQuaternion(o.quaternion);d.has(`KeyW`)&&o.position.addScaledVector(s,n),d.has(`KeyS`)&&o.position.addScaledVector(s,-n),d.has(`KeyD`)&&o.position.addScaledVector(c,n),d.has(`KeyA`)&&o.position.addScaledVector(c,-n),d.has(`KeyE`)&&(o.position.y+=n),d.has(`KeyQ`)&&(o.position.y-=n),r.shadowFocus.copy(o.position).addScaledVector(s,40),p?.update(o),r.render(t),h++,h===40&&(window.__ready=!0),requestAnimationFrame(_)}requestAnimationFrame(_),window.__engine=r,window.__stats=()=>{let e=[...g].sort((e,t)=>e-t);return{frames:h,ms50:+e[Math.floor(e.length*.5)]?.toFixed(2),ms95:+e[Math.floor(e.length*.95)]?.toFixed(2),cpuMs:+r.cpuMs.toFixed(2),calls:r.renderer.info.render.calls,tris:r.renderer.info.render.triangles,size:[r.width,r.height],reversedDepth:r.reversedDepth,probeMs:+r.probe.lastMs.toFixed(2)}}}var Sv=new URLSearchParams(location.search);async function Cv(){if(Sv.has(`sandbox`)){document.getElementById(`loading`)?.remove(),await xv(Sv);return}let{startGame:e}=await lh(async()=>{let{startGame:e}=await import(`./boot-D1IsUk7A.js`);return{startGame:e}},__vite__mapDeps([0,1]));await e(Sv)}Cv().catch(e=>{document.getElementById(`loading`)?.remove(),console.error(e);let t=document.createElement(`pre`);t.style.cssText=`position:fixed;inset:0;margin:0;padding:24px;color:#f88;background:#100;font:13px/1.5 monospace;white-space:pre-wrap;z-index:99`,t.textContent=`Vaelen failed to start:

`+(e?.stack||e),document.body.appendChild(t)});export{gm as $,yi as $n,Ys as $r,Ma as $t,Vh as A,Ms as An,Hn as Ar,ap as At,gh as B,l as Bn,Qr as Br,kl as Bt,Kh as C,as as Cn,ee as Cr,op as Ct,zh as D,ra as Dn,t as Dr,up as Dt,Rh as E,jc as En,k as Er,mp as Et,Fh as F,ua as Fn,Nr as Fr,Nf as Ft,mh as G,I as Gn,fs as Gr,tl as Gt,bh as H,Ge as Hn,cc as Hr,bl as Ht,xh as I,Ca as In,us as Ir,Rf as It,fm as J,It as Jn,g as Jr,rr as Jt,lh as K,Pe as Kn,Dr as Kr,e as Kt,Sh as L,Sa as Ln,mo as Lr,Pf as Lt,Bh as M,L as Mn,vo as Mr,pp as Mt,Wh as N,os as Nn,Ji as Nr,hp as Nt,Lh as O,Hr as On,ls as Or,fp as Ot,Hh as P,va as Pn,Ui as Pr,sp as Pt,xm as Q,ji as Qn,q as Qr,vc as Qt,Ah as R,s as Rn,wc as Rr,Lf as Rt,Qh as S,v as Sn,j as Sr,np as St,Ph as T,Yi as Tn,rl as Tr,dp as Tt,ph as U,nc as Un,Rc as Ur,yf as Ut,_h as V,c as Vn,$t as Vr,Z as Vt,hh as W,Ac as Wn,ds as Wr,Xs as Wt,bm as X,G as Xn,U as Xr,Er as Xt,_m as Y,ol as Yn,m as Yr,Ia as Yt,Sm as Z,J as Zn,W as Zr,Vr as Zt,Qg as _,X as _n,Lt as _r,gp as _t,Z_ as a,za as an,o as ar,Jp as at,og as b,Ze as bn,E as br,cp as bt,F_ as c,an as cn,Nn as cr,yp as ct,I_ as d,Na as dn,Sc as dr,bp as dt,rn as ei,Xa as en,Ts as er,ym as et,P_ as f,kc as fn,cs as fr,Sp as ft,c_ as g,ac as gn,Qc as gr,kp as gt,g_ as h,ns as hn,wa as hr,Ap as ht,rv as i,K as in,i as ir,lm as it,Uh as j,Ie as jn,xs as jr,ip as jt,Ih as k,Gr as kn,We as kr,rp as kt,M_ as l,nn as ln,ss as lr,vp as lt,T_ as m,gn as mn,ka as mr,Ep as mt,ov as n,n as nn,Cs as nr,dm as nt,z_ as o,Ic as on,a as or,qp as ot,R_ as p,Xe as pn,Ec as pr,wp as pt,Gm as q,Zr as qn,d as qr,Wi as qt,Y_ as r,Y as rn,r as rr,nm as rt,J_ as s,Ra as sn,Gs as sr,$ as st,bv as t,tn as ti,La as tn,ws as tr,vm as tt,L_ as u,Gi as un,Dc as ur,xp as ut,sg as v,_ as vn,qs as vr,ep as vt,Nh as w,Nc as wn,Ss as wr,lp as wt,hg as x,Pn as xn,te as xr,tp as xt,mg as y,sa as yn,Ue as yr,$f as yt,vh as z,u as zn,fi as zr,Ef as zt};
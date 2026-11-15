import{H as e,On as t,Pn as n,R as r,Wn as i,ar as a,f as o,gt as s,it as c,rt as l,xt as u}from"./three.core-DkmCiM2z.js";import{U as d}from"./index-DGiomzuH.js";import{t as f}from"./boot-RloPkHl2.js";var p={uNatureTime:{value:0},uNatureWind:{value:new a(1,0,.35)}},m={N_Bark:{tex:`bark`,normal:!0,arm:!0},N_PalmBark:{tex:`palmbark`,normal:!0,arm:!0},N_Leaf:{tex:`leaf`,colorExt:`png`,normal:!0,alphaTest:.38,doubleSided:!0,clamp:!0,roughness:.72,foliage:!0,normalScale:.8},N_Rock:{tex:`rock`,normal:!0,arm:!0},N_RockDark:{tex:`rockdark`,normal:!0,arm:!0},N_Lava:{tex:`lava`,normal:!0,arm:!0,emissive:!0,emissiveIntensity:2.6},N_Ice:{tex:`ice`,normal:!0,arm:!0,normalScale:.9},N_Snow:{tex:`snow`,normal:!0,arm:!0,normalScale:.6},N_WreckWood:{tex:`wreckwood`,normal:!0,arm:!0},N_Ruin:{tex:`ruin`,normal:!0,arm:!0},N_Rune:{tex:`rune`,normal:!0,emissive:!0,emissiveIntensity:1.8,roughness:.8,clamp:!0},N_Bone:{tex:`bone`,normal:!0,arm:!0},N_Eye:{tex:`eye`,emissive:!0,emissiveIntensity:1.4,roughness:.25,clamp:!0},N_Impostor:{tex:`impostors`,colorExt:`png`,alphaTest:.4,doubleSided:!0,clamp:!0,roughness:.85,foliage:!0}};for(let e of[`gull`,`dolphin`,`shark`,`whale`,`fish`,`turtle`,`kraken_tentacle`,`kraken_head`,`serpent`,`jellyfish`])m[`N_Skin_${e}`]={tex:`skin_${e}`,normal:!0,clamp:!0,roughness:e===`gull`?.8:.42};m.N_Skin_jellyfish={tex:`skin_jellyfish`,clamp:!0,roughness:.3,emissive:`color`,emissiveIntensity:1.6,transparent:!0,opacity:.82,doubleSided:!0};var h=Object.keys(m),g=new Map,_=[];function v(r,a){let s=g.get(r);if(s)return s;let u=new i;u.flipY=!1,u.colorSpace=a.srgb?n:``,u.wrapS=u.wrapT=a.clamp?o:t,u.anisotropy=a.aniso,u.minFilter=c,u.magFilter=l,g.set(r,u);let d=new e(a.manager);return _.push(new Promise(e=>{d.load(r,t=>{if(a.coverage!==void 0){let n=y(t,a.coverage);if(n){u.image=n[0],u.mipmaps=n,u.generateMipmaps=!1,u.needsUpdate=!0,e();return}}u.image=t,u.needsUpdate=!0,e()},void 0,()=>{console.warn(`[nature] missing texture`,r),e()})})),u}function y(e,t){try{let n=e.width,r=e.height;if(n!==r||n&n-1)return null;let i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(e,0,0);let o=a.getImageData(0,0,n,r),s=[o],c=b(o,16,t),l=n;for(;l>1;){let e=l>>1,n=new ImageData(e,e),r=o.data,i=n.data;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=(t*2*l+n*2)*4,o=a+4,s=a+l*4,c=s+4,u=r[a+3],d=r[o+3],f=r[s+3],p=r[c+3],m=(t*e+n)*4,h=u+d+f+p;h>0?(i[m]=(r[a]*u+r[o]*d+r[s]*f+r[c]*p)/h,i[m+1]=(r[a+1]*u+r[o+1]*d+r[s+1]*f+r[c+1]*p)/h,i[m+2]=(r[a+2]*u+r[o+2]*d+r[s+2]*f+r[c+2]*p)/h):(i[m]=r[a]+r[o]+r[s]+r[c]>>2,i[m+1]=r[a+1]+r[o+1]+r[s+1]+r[c+1]>>2,i[m+2]=r[a+2]+r[o+2]+r[s+2]+r[c+2]>>2),i[m+3]=h>>2}if(e>=32){let n=e/16;for(let r=0;r<16;r++)for(let a=0;a<16;a++){let o=c[r*16+a];if(o<=.002)continue;let s=.5,l=4;for(let c=0;c<8;c++){let c=(s+l)*.5,u=0;for(let o=r*n;o<(r+1)*n;o++)for(let r=a*n;r<(a+1)*n;r++)i[(o*e+r)*4+3]*c>=t*255&&u++;u/(n*n)<o?s=c:l=c}let u=(s+l)*.5;for(let t=r*n;t<(r+1)*n;t++)for(let r=a*n;r<(a+1)*n;r++){let n=(t*e+r)*4+3;i[n]=Math.min(255,i[n]*u)}}}else for(let e=3;e<i.length;e+=4)i[e]=Math.min(255,i[e]*1.6);s.push(n),o=n,l=e}return s}catch{return null}}function b(e,t,n){let r=e.width,i=r/t,a=e.data,o=new Float32Array(t*t);for(let e=0;e<t;e++)for(let s=0;s<t;s++){let c=0;for(let t=e*i;t<(e+1)*i;t++)for(let e=s*i;e<(s+1)*i;e++)a[(t*r+e)*4+3]>=n*255&&c++;o[e*t+s]=c/(i*i)}return o}var x={wind:`
    {
      float nSway = color.r; float nPh = color.g * 6.2831853;
      #ifdef USE_INSTANCING
        vec3 nOrg = instanceMatrix[3].xyz;
      #else
        vec3 nOrg = vec3(0.0);
      #endif
      float nT = uNatureTime + dot(nOrg.xz, vec2(0.071, 0.053));
      float nGust = 0.55 + 0.45 * sin(nT * 0.7 + nPh * 0.25);
      vec2 nW = uNatureWind.xz;
      float nBend = nSway * nSway * (0.35 + 0.5 * nGust);
      transformed.xz += nW * nBend * 0.9 + nW * nSway * 0.12 * sin(nT * 1.9 + nPh);
      transformed.y -= nBend * length(nW) * 0.25;
      transformed += objectNormal * (nSway * 0.045 * sin(nT * 4.3 + nPh * 5.0) * length(nW));
    }`,swim:`
    {
      float nS = color.r; float nFin = color.g;
      float nT = uNatureTime * 3.0;
      float nLen = 1.0;
      #ifdef USE_INSTANCING
        nT += instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.21;
      #endif
      float nAmp = uNatureSwim.x * (0.15 + nS * nS);
      transformed.x += sin(nT - nS * uNatureSwim.y) * nAmp * (1.0 - nFin * 0.5);
      transformed.y += nFin * sin(nT * 0.7 - nS * 3.0) * uNatureSwim.z;
    }`,flap:`
    {
      float nF = color.r;
      float nT = uNatureTime * 7.0;
      #ifdef USE_INSTANCING
        nT += instanceMatrix[3].x * 1.7;
      #endif
      float nA = sin(nT) * 0.55;
      transformed.y += nF * nF * sin(nT) * 0.32 + nF * 0.05 * cos(nT);
      transformed.x *= 1.0 - nF * 0.12 * abs(nA);
    }`,tentacle:`
    {
      float nH = color.r;
      float nT = uNatureTime * 0.9;
      #ifdef USE_INSTANCING
        nT += instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.29;
      #endif
      float nB = nH * nH;
      transformed.x += sin(nT + nH * 4.2) * nB * 4.5 + sin(nT * 0.6) * nB * 2.5;
      transformed.z += cos(nT * 0.8 + nH * 3.1) * nB * 4.0;
      transformed.y -= nB * nB * 2.0 * (0.5 + 0.5 * sin(nT * 0.6));
    }`,pulse:`
    {
      float nD = color.r; float nArm = color.g;
      float nT = uNatureTime * 2.2;
      float nP = sin(nT - nD * 3.0);
      transformed.xz *= 1.0 + 0.14 * nP * (1.0 - nArm) + 0.08 * nArm * sin(nT - nD * 6.0);
      transformed.y += 0.05 * nP * (1.0 - nArm);
      transformed.x += nArm * nD * 0.12 * sin(nT * 0.7 + nD * 5.0);
    }`},S={default:[.12,5,.04]};function C(e,t){let n=t.userData,r=n.rig??`ao`;r!==`ao`&&r!==`none`&&(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#ifdef USE_COLOR
	diffuseColor.rgb *= mix( 1.0, vColor.b, 0.8 );
#endif`)),n.foliage&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,d.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`))),n.animate&&x[r]&&(e.uniforms.uNatureTime=p.uNatureTime,e.uniforms.uNatureWind=p.uNatureWind,e.uniforms.uNatureSwim={value:new a(...n.swim??S.default)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uNatureTime;
uniform vec3 uNatureWind;
uniform vec3 uNatureSwim;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_COLOR
`+x[r]+`
#endif`))}var w=null,T={},E=new Map;function D(e,t,n){let r=(n.basePath??`assets/`)+`tex/nature/`,i=n.anisotropy??8,a=!!t.clamp,o=new u({name:e,color:t.color??16777215,roughness:t.roughness??1,metalness:t.metalness??0});if(t.tex){if(o.map=v(`${r}${t.tex}_color.${t.colorExt??`jpg`}`,{srgb:!0,clamp:a,aniso:i,manager:n.manager,coverage:t.foliage?t.alphaTest??.4:void 0}),t.normal&&(o.normalMap=v(`${r}${t.tex}_normal.jpg`,{srgb:!1,clamp:a,aniso:i,manager:n.manager}),o.normalScale.setScalar(t.normalScale??1)),t.arm){let e=v(`${r}${t.tex}_arm.jpg`,{srgb:!1,clamp:a,aniso:i,manager:n.manager});o.roughnessMap=e,o.aoMap=e,o.aoMapIntensity=.8,o.roughness=1}t.emissive===!0?(o.emissiveMap=v(`${r}${t.tex}_emissive.jpg`,{srgb:!0,clamp:a,aniso:i,manager:n.manager}),o.emissive.set(t.emissiveColor??16777215),o.emissiveIntensity=t.emissiveIntensity??1):t.emissive===`color`&&(o.emissiveMap=o.map,o.emissive.set(t.emissiveColor??16777215),o.emissiveIntensity=t.emissiveIntensity??1)}return t.alphaTest&&(o.alphaTest=t.alphaTest),t.doubleSided&&(o.side=2,o.shadowSide=2),t.transparent&&(o.transparent=!0,o.opacity=t.opacity??1,o.depthWrite=!1),o.userData.rig=`none`,o.userData.foliage=!!t.foliage,o.userData.natureName=e,o}function O(e={}){if(w)return w;T=e;let t={};for(let[n,r]of Object.entries(m))t[n]=D(n,r,e);return t.N_Skin_kraken=t.N_Skin_kraken_head,w=t,t}function k(){return Promise.all(_).then(()=>void 0)}function A(e,t,n=T){let r=O(n),i=`${e}|${t}|${+!!n.animate}`,a=E.get(i);if(a)return a;let o=r[e];o||(console.warn(`[nature] unknown material`,e),o=r[e]=new u({name:e,color:16711935}),o.userData={rig:`none`,foliage:!1});let s=o.clone();return s.name=e,s.userData={...o.userData,rig:t,animate:!!n.animate},s.vertexColors=t!==`none`,(t!==`ao`||s.userData.foliage||s.userData.animate)&&(s.onBeforeCompile=e=>C(e,s),s.customProgramCacheKey=()=>`nature|${t}|${+!!s.userData.foliage}|${+!!s.userData.animate}`),E.set(i,s),s}var j=null;function M(e={}){return j||(j=(async()=>{let t=(e.basePath??`assets/`)+`nature/`,n=O(e),r=await(await fetch(t+`nature.json`)).json(),i=e.groups??[`trees`,`rocks`,`landmarks`,`creatures`],a=new Set(r.assets.map(e=>e.group)),o=new f(e.manager),s=new Map;await Promise.all(i.filter(e=>a.has(e)).map(async e=>{let n=await o.loadAsync(`${t}${e}.glb`);for(let e of n.scene.children)s.set(e.name,e)}));let c=[],l={};for(let t of r.assets){if(!i.includes(t.group))continue;let n=s.get(t.id);if(!n){console.warn(`[nature] asset missing from GLB`,t.id);continue}let r=[];n.updateMatrixWorld(!0),n.traverse(n=>{let i=n;if(!i.isMesh)return;let a=i.material.name,o=i.geometry;o.boundingSphere||o.computeBoundingSphere(),o.boundingBox||o.computeBoundingBox(),r.push({geometry:o,material:A(a,t.rig,e),materialName:a})});let a={id:t.id,group:t.group,parts:r,size:t.size,bbox:t.bbox,tris:t.tris,materials:t.materials,rig:t.rig,impostor:t.impostor,lod1:t.lod1,lodOf:t.lodOf};c.push(a),l[t.id]=a}let u=(e,t)=>Object.defineProperty(c,e,{value:t,enumerable:!1,configurable:!0});u(`byId`,l),u(`materials`,n),u(`get`,e=>{let t=l[e];if(!t)throw Error(`[nature] unknown asset '${e}'`);return t}),u(`group`,e=>c.filter(t=>t.group===e));for(let e of Object.keys(l))u(e,l[e]);return await k(),c})(),j)}function N(e){let t=new r;t.name=e.id;for(let n of e.parts){let r=new s(n.geometry,n.material);r.name=`${e.id}:${n.materialName}`,r.castShadow=!0,r.receiveShadow=!0,t.add(r)}return t}export{h as NATURE_MATERIAL_NAMES,N as createNatureObject,M as loadNature,O as loadNatureMaterials,A as natureMaterial,k as natureTexturesReady,p as natureUniforms,C as patchNatureShader};
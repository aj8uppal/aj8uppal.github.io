const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/boot-RloPkHl2.js","assets/three.core-DkmCiM2z.js","assets/boot-BiczL2mc.css"])))=>i.map(i=>d[i]);
import{A as e,At as t,B as n,Bt as r,C as i,Cn as a,Cr as o,Ct as s,D as c,Dn as l,E as u,En as d,F as f,Fn as p,Gt as m,I as h,In as g,Jn as _,Kt as v,L as y,Ln as b,Lt as x,Mt as S,N as C,O as w,On as T,P as E,Pn as D,Pt as O,Q as k,Qn as ee,R as A,S as j,Sn as M,Sr as N,St as te,T as P,Tt as ne,Vn as re,Wn as ie,Xn as ae,Yn as oe,_ as se,_r as F,ar as I,at as ce,b as le,br as ue,c as de,cr as fe,d as pe,dr as me,er as he,f as ge,fr as _e,g as ve,gr as L,gt as R,h as ye,hr as be,ht as z,i as xe,ir as B,it as Se,j as Ce,jt as we,kn as Te,kt as Ee,l as De,lr as Oe,m as ke,mr as Ae,mt as V,nr as je,or as H,ot as Me,p as U,pr as Ne,pt as Pe,qn as Fe,rr as Ie,rt as W,s as G,st as Le,tr as Re,ur as ze,v as Be,vr as Ve,vt as K,w as He,wn as q,wr as J,wt as Ue,x as We,xr as Ge,xt as Ke,yr as qe,yt as Je,z as Ye}from"./three.core-DkmCiM2z.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function Xe(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ze(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Z={basic:{uniforms:Ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Ge([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Ge([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new U(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Ge([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Ge([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Ge([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Ge([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Ge([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Ge([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Ge([X.common,X.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Ge([X.lights,X.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Z.physical={uniforms:Ge([Z.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Qe={r:0,b:0,g:0},$e=new z,et=new V;et.set(-1,0,0,0,1,0,0,0,1);function tt(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(l===void 0&&(l=new R(new G(1,1,1),new b({name:`BackgroundCubeMaterial`,uniforms:Ne(Z.backgroundCube.uniforms),vertexShader:Z.backgroundCube.vertexShader,fragmentShader:Z.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($e.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(et),l.material.toneMapped=ke.getTransfer(i.colorSpace)!==p,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new R(new S(2,2),new b({name:`BackgroundMaterial`,uniforms:Ne(Z.background.uniforms),vertexShader:Z.background.vertexShader,fragmentShader:Z.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ke.getTransfer(i.colorSpace)!==p,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(Qe,qe(e)),n.buffers.color.setClear(Qe.r,Qe.g,Qe.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:h,addToRenderList:g,dispose:v}}function nt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function rt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function it(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function c(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=n.precision===void 0?`highp`:n.precision,d=l(u);d!==u&&(o(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&o(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&f===!0&&o(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function at(e){let t=this,n=null,r=0,i=!1,a=!1,o=new we,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ot=class extends me{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Be(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new G(5,5,5),i=new b({name:`CubemapFromEquirect`,uniforms:Ne(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new R(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=W),new ve(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},st=256,ct=3,lt=20,ut=256,dt=16,ft=3,pt=new I,mt=new U,ht=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ve(1,10,null),this._boxMesh=new R(new G(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mt));let h=new ve(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=St(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(st,F(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?st:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gt(e,!1,!1),n=Math.log2(e)-ct;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=St()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vt(),this._integrationMaterial=yt());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ft)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ut*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function gt(e,t,n){return new ot(e,{minFilter:Se,generateMipmaps:t,type:Ye,colorSpace:Me,depthBuffer:n})}function _t(e,t,n){return new b({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vt(){return _t(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ut}u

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
	`)}function yt(){return _t(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dt}},`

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
	`)}function bt(){return _t(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lt}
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
	`)}function xt(){return _t(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function St(){return _t(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ct(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new ot(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ht(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ht(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function wt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&J(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tt(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?_:Fe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Et(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Dt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ot(e,t,n){let r=new WeakMap,i=new H;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new We(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function kt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var At={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function jt(e,t,n,r,i,a){let o=new me(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,d=new De;d.setAttribute(`position`,new C([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new C([0,2,0,0,2,0],2));let f=new q({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new R(d,f),m=new Ee(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new me(t,n,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),c=new me(t,n,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new u(t,n),a===!0&&(l.format=P,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},ke.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=At[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var Mt=new ie,Nt=new u(1,1),Pt=new se(1),Ft=new We,It=new le,Lt=new Be,Rt=[],zt=[],Bt=new Float32Array(16),Vt=new Float32Array(9),Ht=new Float32Array(4);function Ut(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Rt[i];if(a===void 0&&(a=new Float32Array(i),Rt[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Wt(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Gt(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Kt(e,t){let n=zt[t];n===void 0&&(n=new Int32Array(t),zt[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function qt(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Jt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wt(n,t))return;e.uniform2fv(this.addr,t),Gt(n,t)}}function Yt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Wt(n,t))return;e.uniform3fv(this.addr,t),Gt(n,t)}}function Xt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wt(n,t))return;e.uniform4fv(this.addr,t),Gt(n,t)}}function Zt(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gt(n,t)}else{if(Wt(n,r))return;Ht.set(r),e.uniformMatrix2fv(this.addr,!1,Ht),Gt(n,r)}}function Qt(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gt(n,t)}else{if(Wt(n,r))return;Vt.set(r),e.uniformMatrix3fv(this.addr,!1,Vt),Gt(n,r)}}function $t(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gt(n,t)}else{if(Wt(n,r))return;Bt.set(r),e.uniformMatrix4fv(this.addr,!1,Bt),Gt(n,r)}}function en(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wt(n,t))return;e.uniform2iv(this.addr,t),Gt(n,t)}}function nn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wt(n,t))return;e.uniform3iv(this.addr,t),Gt(n,t)}}function rn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wt(n,t))return;e.uniform4iv(this.addr,t),Gt(n,t)}}function an(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function on(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wt(n,t))return;e.uniform2uiv(this.addr,t),Gt(n,t)}}function sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wt(n,t))return;e.uniform3uiv(this.addr,t),Gt(n,t)}}function cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wt(n,t))return;e.uniform4uiv(this.addr,t),Gt(n,t)}}function ln(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function un(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ln(Nt):Mt,n.setTexture2D(t||a,i)}function dn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||It,i)}function fn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ln(Pt):Lt,n.setTextureCube(t||a,i)}function pn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ft,i)}function mn(e){switch(e){case 5126:return qt;case 35664:return Jt;case 35665:return Yt;case 35666:return Xt;case 35674:return Zt;case 35675:return Qt;case 35676:return $t;case 5124:case 35670:return en;case 35667:case 35671:return tn;case 35668:case 35672:return nn;case 35669:case 35673:return rn;case 5125:return an;case 36294:return on;case 36295:return sn;case 36296:return cn;case 35678:case 36198:case 36298:case 36306:case 35682:return un;case 35679:case 36299:case 36307:return dn;case 35680:case 36300:case 36308:case 36293:return fn;case 36289:case 36303:case 36311:case 36292:return pn}}function hn(e,t){e.uniform1fv(this.addr,t)}function gn(e,t){let n=Ut(t,this.size,2);e.uniform2fv(this.addr,n)}function _n(e,t){let n=Ut(t,this.size,3);e.uniform3fv(this.addr,n)}function vn(e,t){let n=Ut(t,this.size,4);e.uniform4fv(this.addr,n)}function yn(e,t){let n=Ut(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bn(e,t){let n=Ut(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xn(e,t){let n=Ut(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sn(e,t){e.uniform1iv(this.addr,t)}function Cn(e,t){e.uniform2iv(this.addr,t)}function wn(e,t){e.uniform3iv(this.addr,t)}function Tn(e,t){e.uniform4iv(this.addr,t)}function En(e,t){e.uniform1uiv(this.addr,t)}function Dn(e,t){e.uniform2uiv(this.addr,t)}function On(e,t){e.uniform3uiv(this.addr,t)}function kn(e,t){e.uniform4uiv(this.addr,t)}function An(e,t,n){let r=this.cache,i=t.length,a=Kt(n,i);Wt(r,a)||(e.uniform1iv(this.addr,a),Gt(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ln(Nt):Mt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function jn(e,t,n){let r=this.cache,i=t.length,a=Kt(n,i);Wt(r,a)||(e.uniform1iv(this.addr,a),Gt(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||It,a[e])}function Mn(e,t,n){let r=this.cache,i=t.length,a=Kt(n,i);Wt(r,a)||(e.uniform1iv(this.addr,a),Gt(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ln(Pt):Lt;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Nn(e,t,n){let r=this.cache,i=t.length,a=Kt(n,i);Wt(r,a)||(e.uniform1iv(this.addr,a),Gt(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ft,a[e])}function Pn(e){switch(e){case 5126:return hn;case 35664:return gn;case 35665:return _n;case 35666:return vn;case 35674:return yn;case 35675:return bn;case 35676:return xn;case 5124:case 35670:return Sn;case 35667:case 35671:return Cn;case 35668:case 35672:return wn;case 35669:case 35673:return Tn;case 5125:return En;case 36294:return Dn;case 36295:return On;case 36296:return kn;case 35678:case 36198:case 36298:case 36306:case 35682:return An;case 35679:case 36299:case 36307:return jn;case 35680:case 36300:case 36308:case 36293:return Mn;case 36289:case 36303:case 36311:case 36292:return Nn}}var Fn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mn(t.type)}},In=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pn(t.type)}},Ln=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Rn=/(\w+)(\])?(\[|\.)?/g;function zn(e,t){e.seq.push(t),e.map[t.id]=t}function Bn(e,t,n){let r=e.name,i=r.length;for(Rn.lastIndex=0;;){let a=Rn.exec(r),o=Rn.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){zn(n,l===void 0?new Fn(s,e,t):new In(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ln(s),zn(n,e)),n=e}}}var Vn=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Bn(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Hn(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Un=37297,Wn=0;function Gn(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Kn=new V;function qn(e){ke._getMatrix(Kn,ke.workingColorSpace,e);let t=`mat3( ${Kn.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(e)){case Le:return[t,`LinearTransferOETF`];case p:return[t,`sRGBTransferOETF`];default:return o(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Jn(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Gn(e.getShaderSource(t),r)}return i}function Yn(e,t){let n=qn(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Xn={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Zn(e,t){let n=Xn[t];return n===void 0?(o(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Qn=new I;function $n(){return ke.getLuminanceCoefficients(Qn),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Qn.x.toFixed(4)}, ${Qn.y.toFixed(4)}, ${Qn.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function er(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rr).join(`
`)}function tr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function nr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rr(e){return e!==``}function ir(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ar(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var or=/^[ \t]*#include +<([\w\d./]+)>/gm;function sr(e){return e.replace(or,cr)}function cr(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sr(n)}var lr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ur(e){return e.replace(lr,dr)}function dr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fr(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var pr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function mr(e){return pr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var hr={302:`ENVMAP_MODE_REFRACTION`};function gr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:hr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var _r={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:_r[e.combine]||`ENVMAP_BLENDING_NONE`}function yr(e,t,n,r){let i=e.getContext(),a=n.defines,s=n.vertexShader,c=n.fragmentShader,l=mr(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=gr(n),f=vr(n),p=er(n),m=tr(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(rr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(rr).join(`
`),_.length>0&&(_+=`
`)):(g=[fr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rr).join(`
`),_=[fr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Zn(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Yn(`linearToOutputTexel`,n.outputColorSpace),$n(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rr).join(`
`)),s=sr(s),s=ir(s,n),s=ar(s,n),c=sr(c),c=ir(c,n),c=ar(c,n),s=ur(s),c=ur(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+s,b=v+_+c,x=Hn(i,i.VERTEX_SHADER,y),S=Hn(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,s=n.trim(),c=r.trim(),l=a.trim(),u=!0,d=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Jn(i,x,`vertex`),n=Jn(i,S,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||l===``)&&(d=!1):o(`WebGLProgram: Program Info Log:`,s);d&&(t.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Vn(i,h),T=nr(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Un)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Wn++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var br=0,xr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sr(e),t.set(e,n)),n}},Sr=class{constructor(e){this.id=br++,this.code=e,this.usedTimes=0}};function Cr(e){return e===1030||e===37490||e===36285}function wr(e,t,n,r,i,a){let s=new k,c=new xr,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(i,s,u,d,h,g){let _=d.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?d.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&o(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,ee;if(S){let e=Z[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),k=e.id,ee=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,F=!!i.displacementMap,I=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,L=de&&!!i.clearcoatMap,R=de&&!!i.clearcoatNormalMap,ye=de&&!!i.clearcoatRoughnessMap,be=fe&&!!i.diffuseRoughnessMap,z=he&&!!i.iridescenceMap,xe=he&&!!i.iridescenceThicknessMap,B=ge&&!!i.sheenColorMap,Se=ge&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=_e&&!!i.transmissionMap,De=_e&&!!i.thicknessMap,Oe=!!i.gradientMap,Ae=!!i.alphaMap,V=i.alphaTest>0,je=!!i.alphaHash,H=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let U=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Ne={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?U.length-1:null,envMapSize:re?U[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:F,emissiveMap:I,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Cr(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:ye,diffuseRoughness:fe,diffuseRoughnessMap:be,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:z,iridescenceThicknessMap:xe,sheen:ge,sheenColorMap:B,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:_e,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:V,alphaHash:je,combine:i.combine,mapUv:te&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:se&&m(i.normalMap.channel),displacementMapUv:F&&m(i.displacementMap.channel),emissiveMapUv:I&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:ve&&m(i.anisotropyMap.channel),clearcoatMapUv:L&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:R&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:B&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&m(i.sheenRoughnessMap.channel),specularMapUv:Ce&&m(i.specularMap.channel),specularColorMapUv:we&&m(i.specularColorMap.channel),specularIntensityMapUv:Te&&m(i.specularIntensityMap.channel),transmissionMapUv:Ee&&m(i.transmissionMap.channel),thicknessMapUv:De&&m(i.thicknessMap.channel),alphaMapUv:Ae&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(te||Ae),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&ke.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&ke.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:H&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(H&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=Z[t];n=oe.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new yr(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Tr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Er(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Dr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Or(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Er),r.length>1&&r.sort(t||Dr),i.length>1&&i.sort(t||Dr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function kr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Or,e.set(t,[i])):n>=r.length?(i=new Or,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ar(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new U};break;case`SpotLight`:n={position:new I,direction:new I,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function jr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Mr=0;function Nr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Pr(e){let t=new Ar,n=jr(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new z,o=new z;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Nr);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Mr++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Fr(e){let t=new Pr(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ir(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Fr(e),t.set(n,[a])):r>=i.length?(a=new Fr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lr=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rr=`uniform sampler2D shadow_pass;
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
}`,zr=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Br=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Vr=new z,Hr=new I,Ur=new I;function Wr(e,t,n){let r=new f,i=new B,a=new B,c=new H,l=new K,d=new Je,p={},m=n.maxTextureSize,h={0:1,1:0,2:2},g=new b({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Lr,fragmentShader:Rr}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new De;v.setAttribute(`position`,new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new R(v,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(o(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=S!==this.type;g&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let d=0,f=t.length;d<f;d++){let f=t[d],p=f.shadow;if(p===void 0){o(`WebGLShadowMap:`,f,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let _=p.getFrameExtents();i.multiply(_),a.copy(p.mapSize),(i.x>m||i.y>m)&&(i.x>m&&(a.x=Math.floor(m/_.x),i.x=a.x*_.x,p.mapSize.x=a.x),i.y>m&&(a.y=Math.floor(m/_.y),i.y=a.y*_.y,p.mapSize.y=a.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(f.isPointLight){o(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new me(i.x,i.y,{format:M,type:Ye,minFilter:W,magFilter:W,generateMipmaps:!1}),p.map.texture.name=f.name+`.shadowMap`,p.map.depthTexture=new u(i.x,i.y,E),p.map.depthTexture.name=f.name+`.shadowMapDepth`,p.map.depthTexture.format=He,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s}else f.isPointLight?(p.map=new ot(i.x),p.map.depthTexture=new se(i.x,he)):(p.map=new me(i.x,i.y),p.map.depthTexture=new u(i.x,i.y,he)),p.map.depthTexture.name=f.name+`.shadowMap`,p.map.depthTexture.format=He,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=W,p.map.depthTexture.magFilter=W):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let y=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();f.isPointLight!==!0&&p.updateMatrices(f,l);let b=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<y;t++){let i=p.getCamera(t);if(f.isPointLight){let e=p.camera,n=p.matrix,r=f.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Hr.setFromMatrixPosition(f.matrixWorld),e.position.copy(Hr),Ur.copy(e.position),Ur.add(zr[t]),e.up.copy(Br[t]),e.lookAt(Ur),e.updateMatrixWorld(),n.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Vr,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),h.viewport(c)}r=p.getFrustum(t),T(n,l,i,f,b,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(d,f,p)};function C(n,r){let a=t.update(y);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new me(i.x,i.y,{format:M,type:Ye}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),g.uniforms.shadow_pass.value=n.map.depthTexture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,g,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Gr(e,t){function n(){let t=!1,n=new H,r=null,i=new H(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Te[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,ee=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new H().fromArray(re),oe=new H().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),R(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(M&&e.lineWidth(t),k=t)}function R(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(ee!==n||A!==r)&&(ee=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ye(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function z(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)}function xe(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function B(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function V(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Pe(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function W(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,ee=null,A=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:R,setScissorTest:ye,activeTexture:be,bindTexture:z,unbindTexture:xe,compressedTexImage2D:B,compressedTexImage3D:Se,texImage2D:Ae,texImage3D:V,pixelStorei:Me,getParameter:je,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:Pe,reset:W}}function Kr(e,t,n,r,i,a,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new B,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):be(`canvas`)}function b(e,t,n){let r=1,i=Ie(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let s=t?y(n,a):m;return s.width=n,s.height=a,s.getContext(`2d`).drawImage(e,0,0,n,a),o(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),s}return`data`in e&&o(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];o(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;a&&(l=t.get(`EXT_texture_norm16`),l||o(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),i===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),i===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),i===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?Le:ke.getTransfer(s);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),i===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,o(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function ee(e){j(e.target)}function A(e){M(e.target)}function j(e){e.removeEventListener(`dispose`,ee),k(e),re(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function M(e){e.removeEventListener(`dispose`,A),k(e),ae(e)}function N(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):j(t))}g.clear(),p.clear()}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],c.memory.textures--}function ae(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(a[t])}r.remove(t)}let oe=0;function se(){oe=0}function F(){return oe}function I(e){oe=e}function le(){let e=oe;return e>=i.maxTextures&&o(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e}function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&Pe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)o(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)o(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function pe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function me(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?we(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let he={[T]:e.REPEAT,[ge]:e.CLAMP_TO_EDGE,[te]:e.MIRRORED_REPEAT},_e={[s]:e.NEAREST,[ne]:e.NEAREST_MIPMAP_NEAREST,[Ue]:e.NEAREST_MIPMAP_LINEAR,[W]:e.LINEAR,[ce]:e.LINEAR_MIPMAP_NEAREST,[Se]:e.LINEAR_MIPMAP_LINEAR},ve={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&o(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,he[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,_e[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,_e[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ve[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),O(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=ue(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function z(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=z(n.start,r.width,4),c=z(t.start,r.width,4);n.start<=i+1&&a===c&&z(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ce(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=ye(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=ke.getPrimaries(ke.workingColorSpace),r=s.colorSpace===``?null:ke.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=b(s.image,!1,i.maxTextureSize);t=Fe(s,t);let r=a.convert(s.format,s.colorSpace),m=a.convert(s.type),h=w(s.internalFormat,r,m,s.normalized,s.colorSpace,s.isVideoTexture);R(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,y=f.__version===void 0||u===!0,C=d.dataReady,T=D(s,t);if(s.isDepthTexture)h=E(s.format===P,s.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(s.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);s.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height),C&&xe(s,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],s.format!==1023){if(r!==null){if(v){if(C){if(s.layerUpdates.size>0){let t=Ve(g.width,g.height,s.format,s.type);for(let a of s.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else o(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],s.format===1023?v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?o(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,t.width,t.height,t.depth),C){if(s.layerUpdates.size>0){let i=Ve(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(s.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,T,h,t.width,t.height,t.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(s.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<T;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ie(_[0]);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);s.generateMipmaps=!1}else if(v){if(y){let r=Ie(t);n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);x(s)&&s.mipmapsAutoUpdate===!0&&S(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function we(t,s,c){if(s.image.length!==6)return;let l=ye(t,s),u=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=ke.getPrimaries(ke.workingColorSpace),r=s.colorSpace===``?null:ke.getPrimaries(s.colorSpace),f=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=b(s.image[e],!0,i.maxCubemapSize):h[e]=m?s.image[e].image:s.image[e],h[e]=Fe(s,h[e]);let g=h[0],_=a.convert(s.format,s.colorSpace),v=a.convert(s.type),y=w(s.internalFormat,_,v,s.normalized,s.colorSpace),C=s.isVideoTexture!==!0,T=d.__version===void 0||l===!0,O=u.dataReady,k=D(s,g);R(e.TEXTURE_CUBE_MAP,s);let ee;if(s.isDepthTexture){if(y=E(s.format===P,s.type),T){if(C)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){C&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){ee=h[t].mipmaps;for(let r=0;r<ee.length;r++){let i=ee[r];s.format===1023?C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?o(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(ee=s.mipmaps,C&&T){ee.length>0&&k++;let t=Ie(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<ee.length;r++){let i=ee[r].image[t].image;C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<ee.length;r++){let i=ee[r];C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}x(s)&&s.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function Te(t,i,o,s,c,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ne(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,U(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ne(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,U(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,U(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),u=w(o.internalFormat,s,c,o.normalized,o.colorSpace);Ne(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,U(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,U(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?me(i.depthTexture,0):de(i.depthTexture,0);let u=s.__webglTexture,d=U(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ne(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ne(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)De(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?De(i.__webglFramebuffer[0],t,0):De(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ee(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(t,n,i){let a=r.get(t);n!==void 0&&Te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Oe(t)}function V(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,A),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,c.memory.textures++),u){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&Ne(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),c=w(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=U(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Te(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Te(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],s=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),R(c,a),Te(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),R(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Te(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Te(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Oe(t)}function je(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let H=[];function Me(t){if(t.samples>0){if(Ne(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(H.length=0,H.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&H.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,H))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function U(e){return Math.min(i.maxSamples,e.samples)}function Ne(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Pe(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ke.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&o(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ie(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=le,this.resetTextureUnits=se,this.getTextureUnits=F,this.setTextureUnits=I,this.setTexture2D=de,this.setTexture2DArray=fe,this.setTexture3D=pe,this.setTextureCube=me,this.rebindTextures=Ae,this.setupRenderTarget=V,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ne,this.dispose=N}function qr(e,t){function n(n,r=``){let i,a=ke.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Jr=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yr=`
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

}`,Xr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ce(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new b({vertexShader:Jr,fragmentShader:Yr,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new S(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zr=class extends e{constructor(e,n){super();let i=this,a=null,s=1,c=null,l=`local-floor`,d=1,f=null,p=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new Xr,x={},S=n.getContextAttributes(),C=null,w=null,T=[],E=[],D=new B,O=null,k=null,A=new t;A.viewport=new H;let j=new t;j.viewport=new H;let M=[A,j],N=new xe,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new _e,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new _e,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new _e,T[e]=t),t.getHandSpace()};function re(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,f||c),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){a.removeEventListener(`select`,re),a.removeEventListener(`selectstart`,re),a.removeEventListener(`selectend`,re),a.removeEventListener(`squeeze`,re),a.removeEventListener(`squeezestart`,re),a.removeEventListener(`squeezeend`,re),a.removeEventListener(`end`,ie),a.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}te=null,ne=null,b.reset();for(let e in x)delete x[e];if(e.setRenderTarget(C),_=null,g=null,h=null,a=null,w=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}i.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){s=e,i.isPresenting===!0&&o(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,i.isPresenting===!0&&o(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(e){f=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(a,n)),h},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(t){if(a=t,a!==null){if(C=e.getRenderTarget(),a.addEventListener(`select`,re),a.addEventListener(`selectstart`,re),a.addEventListener(`selectend`,re),a.addEventListener(`squeeze`,re),a.addEventListener(`squeezestart`,re),a.addEventListener(`squeezeend`,re),a.addEventListener(`end`,ie),a.addEventListener(`inputsourceschange`,oe),S.xrCompatible!==!0&&await n.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let t=null,r=null,i=null;S.depth&&(i=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,t=S.stencil?P:He,r=S.stencil?ee:he);let o={colorFormat:n.RGBA8,depthFormat:i,scaleFactor:s};h=this.getBinding(),g=h.createProjectionLayer(o),a.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),w=new me(g.textureWidth,g.textureHeight,{format:m,type:ae,depthTexture:new u(g.textureWidth,g.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,t),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(a,n,t),a.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new me(_.framebufferWidth,_.framebufferHeight,{format:m,type:ae,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(d),f=null,c=await a.requestReferenceSpace(l),le.setContext(a),le.start(),i.isPresenting=!0,i.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(te!==N.near||ne!==N.far)&&(a.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let r=e.parent,i=N.cameras;se(N,r);for(let e=0;e<i.length;e++)se(i[e],r);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),F(e,N,r)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=r*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(g!==null||_!==null)return d},this.setFoveation=function(e){d=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(N)},this.getCameraTexture=function(e){return x[e]};let I=null;function ce(n,r){if(p=r.getViewerPose(f||c),v=r,p!==null){let n=p.views;_!==null&&(e.setRenderTargetFramebuffer(w,_.framebuffer),e.setRenderTarget(w));let r=!1;n.length!==N.cameras.length&&(N.cameras.length=0,r=!0);for(let i=0;i<n.length;i++){let a=n[i],o=null;if(_!==null)o=_.getViewport(a);else{let t=h.getViewSubImage(g,a);o=t.viewport,i===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let s=M[i];s===void 0&&(s=new t,s.layers.enable(i),s.viewport=new H,M[i]=s),s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(a.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),i===0&&(N.matrix.copy(s.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),r===!0&&N.cameras.push(s)}let o=a.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&y){h=i.getBinding();let e=h.getDepthInformation(n[0]);e&&e.isValid&&e.texture&&b.init(e,a.renderState)}if(o&&o.includes(`camera-access`)&&y){e.state.unbindTexture(),h=i.getBinding();for(let e=0;e<n.length;e++){let t=n[e].camera;if(t){let e=x[t];e||(e=new Ce,x[t]=e);let n=h.getCameraImage(t);e.sourceTexture=n}}}}for(let e=0;e<T.length;e++){let t=E[e],n=T[e];t!==null&&n!==void 0&&n.update(t,r,f||c)}I&&I(n,r),r.detectedPlanes&&i.dispatchEvent({type:`planesdetected`,data:r}),v=null}let le=new Xe;le.setAnimationLoop(ce),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Qr=new z,$r=new V;$r.set(-1,0,0,0,1,0,0,0,1);function ei(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,qe(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Qr.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply($r),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ti(e,t,n,r){let i={},a={};function s(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function c(e,n){let o=i[e.id];o===void 0&&(h(e),o=l(e),i[e.id]=o,e.addEventListener(`dispose`,_));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(u(e),a[e.id]=c)}function l(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,a);else d(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=g(i,!0);f(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)m(i[n],e,n)===!0&&(t=!0);return t}return m(i,r,a)}function m(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function h(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=g(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function g(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?o(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):o(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function _(t){let n=t.target;n.removeEventListener(`dispose`,_),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function v(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:s,update:c,dispose:v}}var ni=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function ii(){return ri===null&&(ri=new j(ni,16,16,M,Ye),ri.name=`DFG_LUT`,ri.minFilter=W,ri.magFilter=W,ri.wrapS=ge,ri.wrapT=ge,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var ai=class{constructor(e={}){let{canvas:t=Ae(),context:n=null,depth:r=!0,stencil:i=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:_=ae}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=n.getContextAttributes().alpha}else y=s;let b=_,x=new Set([v,a,l]),S=new Set([ae,he,Ie,ee,Re,je]),C=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},E=null,O=null,k=[],A=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,P=null,ne=null,re=null,ie=null;this._outputColorSpace=D;let oe=0,se=0,F=null,ce=-1,le=null,de=new H,fe=new H,pe=null,ge=new U(0),_e=0,ve=t.width,R=t.height,ye=1,be=null,xe=null,B=new H(0,0,ve,R),Ce=new H(0,0,ve,R),we=!1,Te=new f,Ee=new h,De=!1,Oe=!1,V=new z,Me=new I,Ne=new H,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function W(){return F===null?ye:1}let G=n;function Le(e,n){return t.getContext(e,n)}let Be,Ve,K,He,q,J,Ue,We,Ge,Ke,qe,Je,Y,X,Z,Qe,$e,et,ot,st,ct,lt,ut;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),G===null){let t=`webgl2`;if(G=Le(t,e),G===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dt()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),L(`WebGLRenderer: `+e.message),e}function dt(){Be=new wt(G),Be.init(),ct=new qr(G,Be),Ve=new it(G,Be,e,ct),K=new Gr(G,Be),Ve.reversedDepthBuffer&&g&&K.buffers.depth.setReversed(!0),ne=G.createFramebuffer(),re=G.createFramebuffer(),ie=G.createFramebuffer(),He=new Dt(G),q=new Tr,J=new Kr(G,Be,K,q,Ve,ct,He),Ue=new Ct(M),We=new Ze(G),lt=new nt(G,We),Ge=new Tt(G,We,He,lt),Ke=new kt(G,Ge,We,lt,He),et=new Ot(G,Ve,J),Z=new at(q),qe=new wr(M,Ue,Be,Ve,lt,Z),Je=new ei(M,q),Y=new kr,X=new Ir(Be),$e=new tt(M,Ue,K,Ke,y,u),Qe=new Wr(M,Ke,Ve),ut=new ti(G,He,Ve,K),ot=new rt(G,Be,He),st=new Et(G,Be,He),He.programs=qe.programs,M.capabilities=Ve,M.extensions=Be,M.properties=q,M.renderLists=Y,M.shadowMap=Qe,M.state=K,M.info=He}b!==1009&&(j=new jt(b,t.width,t.height,c,r,i));let ft=new Zr(M,G);this.xr=ft,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(ve,R,!1))},this.getSize=function(e){return e.set(ve,R)},this.setSize=function(e,n,r=!0){ft.isPresenting?o(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,R=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*ye,R*ye).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,R=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){o(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(B)},this.setViewport=function(e,t,n,r){e.isVector4?B.set(e.x,e.y,e.z,e.w):B.set(e,t,n,r),K.viewport(de.copy(B).multiplyScalar(W()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),K.scissor(fe.copy(Ce).multiplyScalar(W()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){K.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=x.has(t)}if(e){let e=F.texture.type,t=S.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,G.clearBufferuiv(G.COLOR,0,C)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,G.clearBufferiv(G.COLOR,0,w))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),$e.dispose(),Y.dispose(),X.dispose(),J.dispose(),q.dispose(),Ue.dispose(),Ke.dispose(),Ge.dispose(),lt.dispose(),ut.dispose(),qe.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,St),ft.removeEventListener(`sessionend`,At),Mt.stop()};function pt(e){e.preventDefault(),ue(`WebGLRenderer: Context Lost.`),te=!0}function mt(){ue(`WebGLRenderer: Context Restored.`),te=!1;let e=He.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;dt(),He.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function ht(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),_t(t)}function _t(e){vt(e),q.remove(e)}function vt(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ut(e,t,n,r,i);K.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=We.get(c),g=st,g.setIndex(h)),i.isMesh)r.wireframe===!0?(K.setLineWidth(r.wireframeLinewidth*W()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),K.setLineWidth(e*W()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(Be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?We.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),De===!0&&Z.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,zt(e,t,r),e.side=0,e.needsUpdate=!0,zt(e,t,r),e.side=2):zt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),O=X.get(n),O.init(t),A.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),P!==null&&P.updateLights(O.state.lightsArray),Oe=this.localClippingEnabled,De=Z.init(this.clippingPlanes,Oe),De===!0&&Z.setGlobalState(this.clippingPlanes,t),P!==null&&Qe.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),O=A.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(e){bt&&bt(e)}function St(){Mt.stop()}function At(){Mt.start()}let Mt=new Xe;Mt.setAnimationLoop(xt),typeof self<`u`&&Mt.setContext(self),this.setAnimationLoop=function(e){bt=e,ft.setAnimationLoop(e),e===null?Mt.stop():Mt.start()},ft.addEventListener(`sessionstart`,St),ft.addEventListener(`sessionend`,At),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;P!==null&&P.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=j!==null&&(F===null||n)&&j.begin(M,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,F),O=X.get(e,A.length),O.init(t),O.state.textureUnits=J.getTextureUnits(),A.push(O),V.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(V,ze,t.reversedDepth),Oe=this.localClippingEnabled,De=Z.init(this.clippingPlanes,Oe),E=Y.get(e,k.length),E.init(),k.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Nt(e,t,-1/0,M.sortObjects)}Nt(e,t,0,M.sortObjects),E.finish(),P!==null&&P.updateLights(O.state.lightsArray),M.sortObjects===!0&&E.sort(be,xe),Fe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Fe&&$e.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Z.beginShadows();let i=O.state.shadowsArray;if(Qe.render(i,e,t),De===!0&&Z.endShadows(),(r&&j.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ft(n,r,e,a)}Fe&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Pt(E,e,n,n.viewport)}}else r.length>0&&Ft(n,r,e,t),Fe&&$e.render(e),Pt(E,e,t)}F!==null&&se===0&&(J.updateMultisampleRenderTarget(F),J.updateRenderTargetMipmap(F)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),lt.resetDefaultState(),ce=-1,le=null,A.pop(),A.length>0?(O=A[A.length-1],J.setTextureUnits(O.state.textureUnits),De===!0&&Z.setGlobalState(M.clippingPlanes,O.state.camera)):O=null,k.pop(),E=k.length>0?k[k.length-1]:null,P!==null&&P.renderEnd()};function Nt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ne.setFromMatrixPosition(e.matrixWorld).applyMatrix4(V);let i=Ke.update(e),a=e.material;a.visible&&E.push(e,i,a,n,Ne.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ne.copy(e.boundingSphere.center)),Ne.applyMatrix4(e.matrixWorld).applyMatrix4(V)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,Ne.z,s,t)}}else a.visible&&E.push(e,i,a,n,Ne.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Nt(i[e],t,n,r)}function Pt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),De===!0&&Z.setGlobalState(M.clippingPlanes,n),r&&K.viewport(de.copy(r)),i.length>0&&It(i,t,n),a.length>0&&It(a,t,n),o.length>0&&It(o,t,n),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ft(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=Be.has(`EXT_color_buffer_half_float`)||Be.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new me(1,1,{generateMipmaps:!0,type:e?Ye:ae,minFilter:Se,samples:Math.max(4,Ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(16777215,.5),M.clear(),Fe&&$e.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),De===!0&&Z.setGlobalState(M.clippingPlanes,r),It(e,n,r),J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a),Be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Lt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),M.toneMapping=u}function It(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Lt(o,t,n,s,l,c)}}function Lt(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Rt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function zt(e,t,n){t.isScene!==!0&&(t=Pe);let r=q.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ue.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ht(e,s),d}else s.uniforms=qe.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,M),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Z.uniform),Ht(e,s),r.needsLights=Gt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Rt(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Bt(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=zt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Vt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Vn.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ht(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ut(e,t,n,r,i){t.isScene!==!0&&(t=Pe),J.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ke.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ue.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=q.get(r),y=O.state.lights;if(De===!0&&(Oe===!0||e!==le)){let t=e===le&&r.id===ce;Z.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Z.numPlanes||v.numIntersection!==Z.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Rt(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Bt(r,t,i,s,h):zt(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,D=S.getUniforms(),k=v.uniforms;if(K.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){K.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(G,`projectionMatrix`,e.projectionMatrix),D.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(G,Me.setFromMatrixPosition(e.matrixWorld)),Ve.logarithmicDepthBuffer&&D.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,w=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(G,`sunShadowMap`,y.state.sunShadowMap,J),y.state.directionalShadowMap.length>0&&D.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,J),y.state.spotShadowMap.length>0&&D.setValue(G,`spotShadowMap`,y.state.spotShadowMap,J),y.state.pointShadowMap.length>0&&D.setValue(G,`pointShadowMap`,y.state.pointShadowMap,J)),i.isSkinnedMesh){D.setOptional(G,i,`bindMatrix`),D.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(G,`boneTexture`,e.boneTexture,J))}i.isBatchedMesh&&(D.setOptional(G,i,`batchingTexture`),D.setValue(G,`batchingTexture`,i._matricesTexture,J),D.setOptional(G,i,`batchingIdTexture`),D.setValue(G,`batchingIdTexture`,i._indirectTexture,J),D.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(G,`batchingColorTexture`,i._colorsTexture,J));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=ii()),w){if(D.setValue(G,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Wt(k,E),a&&r.fog===!0&&Je.refreshFogUniforms(k,a),Je.refreshMaterialUniforms(k,r,ye,R,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=T,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Vn.upload(G,Vt(v),k,J)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Vn.upload(G,Vt(v),k,J),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(G,`center`,i.center),D.setValue(G,`modelViewMatrix`,i.modelViewMatrix),D.setValue(G,`normalMatrix`,i.normalMatrix),D.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,S),ut.bind(n,S)}}return S}function Wt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Gt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,K.viewport(de),K.scissor(fe),K.setScissorTest(pe),ce=-1;return}if(o.__webglFramebuffer===void 0)J.setupRenderTarget(e);else if(o.__hasExternalTextures)J.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);J.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&J.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(B).multiplyScalar(ye).floor(),fe.copy(Ce).multiplyScalar(ye).floor(),pe=we;if(n!==0&&(r=ne),K.bindFramebuffer(G.FRAMEBUFFER,r)&&K.drawBuffers(e,r),K.viewport(de),K.scissor(fe),K.setScissorTest(pe),i){let r=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=q.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Kt(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ve.textureFormatReadable(e.format),t.__typeReadable=Ve.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){K.bindFramebuffer(G.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let u=Kt(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{let e=F===null?null:q.get(F).__webglFramebuffer;K.bindFramebuffer(G.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){K.bindFramebuffer(G.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=Kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,ct.convert(l),ct.convert(u),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let p=F===null?null:q.get(F).__webglFramebuffer;K.bindFramebuffer(G.FRAMEBUFFER,p);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await N(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(f),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;J.setTexture2D(e,0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),K.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(J.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(J.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(J.setTexture2D(t,0),v=G.TEXTURE_2D),K.activeTexture(G.TEXTURE0),K.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),K.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),K.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=K.getParameter(G.UNPACK_ROW_LENGTH),b=K.getParameter(G.UNPACK_IMAGE_HEIGHT),x=K.getParameter(G.UNPACK_SKIP_PIXELS),S=K.getParameter(G.UNPACK_SKIP_ROWS),C=K.getParameter(G.UNPACK_SKIP_IMAGES);K.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),K.pixelStorei(G.UNPACK_SKIP_PIXELS,l),K.pixelStorei(G.UNPACK_SKIP_ROWS,u),K.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);K.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);K.bindFramebuffer(G.READ_FRAMEBUFFER,re),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);K.pixelStorei(G.UNPACK_ROW_LENGTH,y),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),K.pixelStorei(G.UNPACK_SKIP_PIXELS,x),K.pixelStorei(G.UNPACK_SKIP_ROWS,S),K.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),K.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&J.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?J.setTextureCube(e,0):e.isData3DTexture?J.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?J.setTexture2DArray(e,0):J.setTexture2D(e,0),K.unbindTexture()},this.resetState=function(){oe=0,se=0,F=null,K.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}},oi=new De;oi.setAttribute(`position`,new de(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var si=new Ee(-1,1,1,-1,0,1),ci=new R(oi);ci.frustumCulled=!1;var li=new g;li.add(ci),li.matrixAutoUpdate=!1,li.matrixWorldAutoUpdate=!1;var Q=class{material;uniforms;constructor(e,t={},n={}){this.uniforms=t,this.material=new q({glslVersion:y,vertexShader:n.vert??`
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,fragmentShader:`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler3D;
`+e,uniforms:t,defines:n.defines??{},depthTest:n.depthTest??!1,depthWrite:n.depthWrite??!1,blending:n.blending??0,transparent:n.transparent??!1,premultipliedAlpha:n.premultipliedAlpha??!1}),n.blending===5&&(this.material.blendSrc=n.blendSrc??201,this.material.blendDst=n.blendDst??205,this.material.blendSrcAlpha=n.blendSrcAlpha??this.material.blendSrc,this.material.blendDstAlpha=n.blendDstAlpha??this.material.blendDst)}render(e,t,n=0){ci.material=this.material,e.setRenderTarget(t,n),e.render(li,si)}dispose(){this.material.dispose()}};function ui(e,t,n={}){return new me(e,t,{type:n.type??1016,format:n.format??1023,magFilter:n.filter??1006,minFilter:n.minFilter??(n.mips?1008:n.filter??1006),wrapS:n.wrapS??n.wrap??1001,wrapT:n.wrapT??n.wrap??1001,generateMipmaps:!!n.mips,depthBuffer:!!n.depth,stencilBuffer:!1,count:n.count??1,samples:n.samples??0,anisotropy:n.anisotropy??1,colorSpace:n.colorSpace??``})}function di(e,t,n,r={}){let i={type:r.type??1016,format:r.format??1023,magFilter:r.filter??1006,minFilter:r.minFilter??(r.mips?1008:r.filter??1006),wrapS:r.wrapS??r.wrap??1001,wrapT:r.wrapT??r.wrap??1001,generateMipmaps:!!r.mips,depthBuffer:!1,stencilBuffer:!1,count:r.count??1,anisotropy:r.anisotropy??1,colorSpace:r.colorSpace??``},a=new Oe(e,t,n,i);for(let r=0;r<i.count;r++){let o=new We(null,e,t,n);o.type=i.type,o.format=i.format,o.magFilter=i.magFilter,o.minFilter=i.minFilter,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.generateMipmaps=i.generateMipmaps,o.anisotropy=i.anisotropy,o.colorSpace=i.colorSpace,o.flipY=!1,o.unpackAlignment=4,o.isRenderTargetTexture=!0,a.textures[r]=o}return a}var fi=`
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
`;function pi(e,t,n,r={}){let i=new j(e,t,n,r.format??1023,r.type??(e instanceof Float32Array?1015:1009));return i.magFilter=r.filter??1003,i.minFilter=r.mips?Se:r.filter??1003,i.generateMipmaps=!!r.mips,i.wrapS=i.wrapT=r.wrap??1001,r.colorSpace&&(i.colorSpace=r.colorSpace),i.needsUpdate=!0,i}var mi=Math.PI*1.25,hi=mi*.011,gi=`
${fi}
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
`,_i=`
${gi}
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
}`,vi=`
${gi}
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
}`,yi=`
${gi}
uniform sampler2D uTransLut;
uniform sampler2D uMsLut;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uSunE;      // irradiance color scale of the sun at the top of the atmosphere
uniform vec3 uMoonE;
uniform float uCamAlt;   // megameters above ground
uniform vec3 uNightGlow; // airglow / starlight floor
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
  vec3 L = vec3(0.0);
  if (uSunDir.y > -0.24) L += uSunE * march(pos, rd, uSunDir, tMax);
  if (uMoonE.r > 1e-5 && uMoonDir.y > -0.2) L += uMoonE * march(pos, rd, uMoonDir, tMax);
  // Faint airglow, brighter toward the horizon.
  L += uNightGlow * (0.6 + 0.8 * pow(1.0 - abs(rd.y), 3.0));
  outColor = vec4(L, 1.0);
}`,bi=6.36,xi=6.46,Si=[5.802,13.558,33.1],Ci=[.65,1.881,.085];function wi(e,t,n,r){let i=e*t,a=e*e-r*r;if(a>0&&i>0)return-1;let o=i*i-a;return o<0?-1:o>i*i?-i+Math.sqrt(o):-i-Math.sqrt(o)}function Ti(e,t,n,r=5){let i=bi+r*1e-6,a=e,o=-Math.sqrt(Math.max(0,1-a*a)),s=wi(i,a,o,xi),c=0,l=0,u=0,d=0;for(let e=0;e<48;e++){let n=(e+.5)/48,r=n*n*s,f=r-d;d=r;let p=i+d*a,m=d*o,h=(Math.sqrt(p*p+m*m)-bi)*1e3,g=Math.exp(-Math.max(h,0)/8),_=Math.exp(-Math.max(h,0)/1.2)*t,v=Math.max(0,1-Math.abs(h-25)/15),y=8.396*_;c+=f*(Si[0]*g+y+Ci[0]*v),l+=f*(Si[1]*g+y+Ci[1]*v),u+=f*(Si[2]*g+y+Ci[2]*v)}let f=Math.min(1,Math.max(0,(e+.035)/.05)),p=f*f*(3-2*f);return n.set(Math.exp(-c)*p,Math.exp(-l)*p,Math.exp(-u)*p)}var Ei=class{transLut;msLut;skyDome;uniforms={uAtmMie:{value:1},uAtmMieG:{value:.8},uTransLut:{value:null},uMsLut:{value:null},uSunDir:{value:new I(0,1,0)},uMoonDir:{value:new I(0,-1,0)},uSunE:{value:new I},uMoonE:{value:new I},uCamAlt:{value:1e-5},uNightGlow:{value:new I(13e-5,19e-5,36e-5)}};transPass;msPass;domePass;lutHaze=-1;sunLight=new I;moonLight=new I;constructor(){this.transLut=ui(256,64),this.msLut=ui(32,32),this.skyDome=ui(256,128,{wrapS:T}),this.uniforms.uTransLut.value=this.transLut.texture,this.uniforms.uMsLut.value=this.msLut.texture,this.transPass=new Q(_i,this.uniforms),this.msPass=new Q(vi,this.uniforms),this.domePass=new Q(yi,this.uniforms)}update(e,t){let n=this.uniforms;Math.abs(t.haze-this.lutHaze)>.01&&(this.lutHaze=t.haze,n.uAtmMie.value=t.haze,this.transPass.render(e,this.transLut),this.msPass.render(e,this.msLut)),n.uSunDir.value.copy(t.sunDir),n.uMoonDir.value.copy(t.moonDir),n.uSunE.value.setScalar(mi),n.uMoonE.value.set(.92,.97,1.08).multiplyScalar(t.moonIrradiance),n.uCamAlt.value=Math.max(2,t.cameraAltitude)*1e-6,this.domePass.render(e,this.skyDome),Ti(t.sunDir.y,this.lutHaze,this.sunLight).multiplyScalar(mi),Ti(t.moonDir.y,this.lutHaze,this.moonLight).multiply(n.uMoonE.value)}},Di=Math.PI*2,Oi=Math.PI/180,ki=(e,t,n)=>e<t?t:e>n?n:e,Ai=e=>e<0?0:e>1?1:e,ji=(e,t,n)=>e+(t-e)*n,Mi=(e,t,n)=>{let r=Ai((n-e)/(t-e));return r*r*(3-2*r)},Ni=(e,t,n)=>{let r=Ai((n-e)/(t-e));return r*r*r*(r*(r*6-15)+10)},Pi=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),Fi=e=>(e=(e+Math.PI)%Di,e<0&&(e+=Di),e-Math.PI),Ii=(e,t)=>Fi(t-e),Li=(e,t,n,r)=>e+Ii(e,t)*(1-Math.exp(-n*r)),Ri=(e,t)=>Math.atan2(e,-t),zi=e=>Math.round(e).toLocaleString(`en-US`),Bi=e=>e*1.94384;function Vi(e,t,n,r,i,a){let o=1+2*a*i*r,s=r*r*a,c=a*s,l=1/(o+c),u=o*e+a*t+c*n,d=t+s*(n-e);return[u*l,d*l]}var Hi=class e{s;constructor(t=1){this.s=typeof t==`string`?e.hashString(t):t>>>0,this.s===0&&(this.s=2654435769)}static hashString(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}next(){let e=this.s+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}sign(){return this.next()<.5?-1:1}gauss(){let e=Math.max(1e-9,this.next()),t=this.next();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}shuffle(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(this.next()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}weighted(e,t){let n=0;for(let r of e)n+=Math.max(0,t(r));let r=this.next()*n;for(let n of e)if(r-=Math.max(0,t(n)),r<=0)return n;return e[e.length-1]}fork(t){return new e((this.s^(typeof t==`string`?e.hashString(t):Math.imul(t+1,2246822507)))>>>0)}get state(){return this.s}set state(e){this.s=e>>>0}},Ui=9.81,Wi=[900,173,37,7.9],Gi=Wi.length,Ki=[0,12*Math.PI/Wi[1],12*Math.PI/Wi[2],12*Math.PI/Wi[3]],qi=[Ki[1],Ki[2],Ki[3],1e9],Ji=1800,Yi=2*Math.PI/Ji,Xi=()=>({wind:8,windHeading:.6,fetch:15e4,swellWind:9,swellHeading:2.2,swellScale:.45,scale:1,chop:1}),Zi=null;function Qi(){if(Zi)return Zi;let e=new Float32Array(Gi*256*256*4),t=new Hi(99282957);for(let n=0;n<Gi;n++)for(let r=0;r<256;r++)for(let i=0;i<256;i++){let a=(r*Gi*256+n*256+i)*4;e[a]=t.gauss(),e[a+1]=t.gauss()}return Zi=e,e}function $i(e,t,n){let r=.076*(Ui*n/(t*t))**-.22,i=22*(t*n/(Ui*Ui))**-.33,a=e<=i?.07:.09,o=e-i,s=Math.exp(-(o*o)/(2*a*a*i*i)),c=e*e*e*e*e,l=i/e;return r*Ui*Ui/c*Math.exp(-1.25*l*l*l*l)*3.3**s}function ea(e,t,n,r,i){let a=e/(22*(t*n/(Ui*Ui))**-.33),o=r*(a<=1?a**5:a**-2.5);o=Math.min(Math.max(o,.35),120);let s=Math.abs(Math.cos(i*.5));return Math.sqrt(o+.28)/(2*Math.sqrt(Math.PI))*s**(2*o)}function ta(e,t,n,r){let i=Math.hypot(e,t);if(i<1e-6)return 0;let a=Math.sqrt(Ui*i),o=Math.atan2(e,-t),s=0;r.wind>.3&&(s+=$i(a,r.wind,r.fetch)*ea(a,r.wind,r.fetch,14,o-r.windHeading)),r.swellScale>.001&&(s+=r.swellScale*r.swellScale*$i(a,r.swellWind,9e5)*ea(a,r.swellWind,9e5,60,o-r.swellHeading));let c=s*Ui/(2*a*i),l=Math.exp(-i*i*4e-4*4e-4*2500);return .5*n*Math.sqrt(Math.max(c,0))*r.scale*l}function na(e){return Math.max(1,Math.round(Math.sqrt(Ui*e)/Yi))*Yi}var ra=`
const float SEA_G = 9.81;
const float SEA_OMEGA0 = ${Yi.toFixed(10)};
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
`,ia=class{time=0;dt=1/60;hour=9;day=3;latitude=21*Oi;declination=14*Oi;sunDir=new I(0,1,0);moonDir=new I(0,-1,0);moonPhase=.5;moonIrradiance=0;haze=2;cloudCover=.45;cloudDensity=1;storm=0;rain=0;fog=0;flash=0;flashDir=new I(0,.3,-1);windHeading=.6;windSpeed=8;sea=Xi();water={absorb:new I(.42,.085,.055),scatter:new I(.0022,.0105,.02)};sunLight=new I;moonLight=new I;keyDir=new I(0,1,0);keyLight=new I;night=0;exposure=1;directOcclusion=1;updateAstronomy(){let e=(this.hour-12)*15*Oi;oa(e,this.declination,this.latitude,this.sunDir),this.moonPhase=(this.day+this.hour/24)/8%1;let t=this.moonPhase*Math.PI*2,n=-this.declination*Math.cos(t)+6*Oi*Math.sin(t*2+1);oa(e-t,n,this.latitude,this.moonDir);let r=(1-Math.cos(t))*.5;this.moonIrradiance=hi*r**1.4,this.night=1-Mi(-.16,.02,this.sunDir.y)}updateLighting(){aa(this.sunLight)>=aa(this.moonLight)?(this.keyDir.copy(this.sunDir),this.keyLight.copy(this.sunLight)):(this.keyDir.copy(this.moonDir),this.keyLight.copy(this.moonLight)),this.keyDir.y<.03&&(this.keyDir.y=.03,this.keyDir.normalize());let e=Math.asin(ki(this.sunDir.y,-1,1))/Oi,t;t=e>25?0:e>6?ji(.35,0,(e-6)/19):e>0?ji(1.15,.35,e/6):e>-6?ji(2.9,1.15,(e+6)/6):e>-14?ji(5.6,2.9,(e+14)/8):5.6;let n=Ai(this.moonDir.y*4)*Ai(this.moonIrradiance/hi);t+=this.night*ji(1.5,0,Math.sqrt(n));let r=Ai((this.cloudCover-.55)/.45);t+=(r*.4-this.storm*.25)*(1-this.night*.6),this.exposure=2**t*.82,this.directOcclusion=1-Ai((this.cloudCover-.3)/.6)*.85}};function aa(e){return e.x*.2126+e.y*.7152+e.z*.0722}function oa(e,t,n,r){let i=Math.sin(n)*Math.sin(t)+Math.cos(n)*Math.cos(t)*Math.cos(e),a=Math.asin(ki(i,-1,1)),o=Math.atan2(-Math.cos(t)*Math.sin(e),Math.sin(t)*Math.cos(n)-Math.cos(t)*Math.sin(n)*Math.cos(e)),s=Math.cos(a);r.set(Math.sin(o)*s,Math.sin(a),-Math.cos(o)*s)}var sa=()=>({value:null}),$={uTime:{value:0},uCamPos:{value:new I},uSunDir:{value:new I(0,1,0)},uMoonDir:{value:new I(0,-1,0)},uSunLight:{value:new I(1,1,1)},uMoonLight:{value:new I},uKeyDir:{value:new I(0,1,0)},uKeyLight:{value:new I(1,1,1)},uNight:{value:0},uSkyDome:sa(),uEnvPano:sa(),uCloudPano:sa(),uCloudPanoB:sa(),uCloudMix:{value:1},uWeatherMap:sa(),uFog:{value:new H(1e-4,0,0,0)},uFogTint:{value:new I(1,1,1)},uWind:{value:new H(0,0,8,0)},uCloudShadow:{value:new H(0,0,0,0)},uFlash:{value:new H(0,.3,-1,0)},uResolution:{value:new B(1,1)},uSceneColor:sa(),uSceneDepth:sa(),uDepthNear:sa(),uNearAbove:sa(),uNearFar:{value:new B(.3,2e5)},uAtmMie:{value:1},uAtmMieG:{value:.8},uExposure:{value:1},uWet:{value:0},uLandShade:sa(),uLandRect:{value:new H(0,0,0,0)},uGroundShade:sa(),uGroundMat:{value:new z},uGroundA:{value:new H(0,0,0,1)},uGroundB:{value:new H(0,1,0,0)},uGroundC:{value:new H(0,0,0,0)},uSeaVeil:{value:new H(.055,2,0,0)},shadowTight:{value:0}},ca=`
uniform vec2 uNearFar;
float linearDepth(float d) {
  float n = uNearFar.x, f = uNearFar.y;
  #ifdef DEPTH_REVERSED
    return n * f / (d * (f - n) + n);
  #else
    return n * f / (f - d * (f - n));
  #endif
}
`,la=`
${gi}
uniform sampler2D uEnvPano;
uniform vec4 uFog;
uniform vec3 uFogTint;
vec3 aerialFogColor(vec3 dir, float lod) {
  vec3 hd = normalize(vec3(dir.x, max(dir.y, 0.0) * 0.6 + 0.015, dir.z));
  return textureLod(uEnvPano, domeUv(hd), lod).rgb * uFogTint;
}
// Returns transmittance in .a and in-scatter in .rgb.
vec4 aerialPerspective(vec3 world, vec3 cam) {
  vec3 v = world - cam;
  float d = length(v);
  vec3 dir = v / max(d, 1e-3);
  // Exponential height falloff: integrate density along the ray analytically.
  float hf = 1.0 / 900.0;
  float y0 = max(cam.y, 0.0), dy = dir.y;
  float integ = abs(dy) > 1e-4 ? exp(-y0 * hf) * (1.0 - exp(-d * dy * hf)) / (dy * hf) : d * exp(-y0 * hf);
  // Weather fog hugs the water: a second, shallower and much denser layer.
  float hf2 = 1.0 / 120.0;
  float integ2 = abs(dy) > 1e-4 ? exp(-y0 * hf2) * (1.0 - exp(-d * dy * hf2)) / (dy * hf2) : d * exp(-y0 * hf2);
  float od = uFog.x * max(integ, 0.0) + uFog.y * 0.0046 * max(integ2, 0.0);
  vec3 T = exp(-od * vec3(0.72, 1.0, 1.55));
  float lod = 1.5 + 3.0 * uFog.y;
  vec3 fogCol = aerialFogColor(dir, lod);
  return vec4(fogCol * (1.0 - T), dot(T, vec3(0.333)));
}
vec3 applyAerial(vec3 color, vec3 world, vec3 cam) {
  vec3 v = world - cam;
  float d = length(v);
  vec3 dir = v / max(d, 1e-3);
  float hf = 1.0 / 900.0;
  float y0 = max(cam.y, 0.0), dy = dir.y;
  float integ = abs(dy) > 1e-4 ? exp(-y0 * hf) * (1.0 - exp(-d * dy * hf)) / (dy * hf) : d * exp(-y0 * hf);
  float hf2 = 1.0 / 120.0;
  float integ2 = abs(dy) > 1e-4 ? exp(-y0 * hf2) * (1.0 - exp(-d * dy * hf2)) / (dy * hf2) : d * exp(-y0 * hf2);
  float od = uFog.x * max(integ, 0.0) + uFog.y * 0.0046 * max(integ2, 0.0);
  vec3 T = exp(-od * vec3(0.72, 1.0, 1.55));
  vec3 fogCol = aerialFogColor(dir, 1.5 + 3.0 * uFog.y);
  return color * T + fogCol * (1.0 - T);
}
`,ua=.0105,da=.0125,fa=`
${gi}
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
`,pa=`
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
}`,ma=`
precision highp float;
precision highp sampler2D;
${fa}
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
  return col * 0.0165 * mix(0.55, 1.0, smoothstep(0.0, 0.5, e.y));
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
  float sinR = ${da.toFixed(5)};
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
  float sR = ${ua.toFixed(5)};
  float ang = acos(clamp(sc, -1.0, 1.0));
  if (ang < sR * 1.2) {
    float mu = sqrt(max(1.0 - (ang * ang) / (sR * sR), 0.0));
    float disc = smoothstep(sR, sR * 0.9, ang);
    col += uSunDisc * disc * (0.45 + 0.55 * mu) * above * beam;
  }

  col = col * c.a + c.rgb;
  outColor = vec4(min(col, vec3(60000.0)), 1.0);
}`,ha=`
${fa}
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 d = domeDir(vUv);
  d.y = abs(d.y);
  vec3 col = textureLod(uSkyDome, domeUv(d), 0.0).rgb;
  vec4 c = cloudAt(d);
  col = col * c.a + c.rgb;
  outColor = vec4(col, 1.0);
}`,ga=class{mesh;envPano;envPass;uniforms;constructor(e){let t={uSkyDome:$.uSkyDome,uCloudPano:$.uCloudPano,uCloudPanoB:$.uCloudPanoB,uCloudMix:$.uCloudMix,uSunDir:$.uSunDir,uMoonDir:$.uMoonDir,uNight:$.uNight,uTime:$.uTime,uFlash:$.uFlash,uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG,uSunDisc:{value:new I},uMoonDisc:{value:new I},uProjInv:{value:new z},uCamWorld:{value:new z},uFarZ:{value:e?0:.9999999},uStarTurn:{value:0},uHaze:$.uAtmMie};this.uniforms=t;let n=new De;n.setAttribute(`position`,new de(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=new q({glslVersion:y,vertexShader:pa,fragmentShader:ma,uniforms:t,depthTest:!0,depthWrite:!1});this.mesh=new R(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e3,this.mesh.name=`sky`,this.envPano=ui(512,256,{mips:!0,wrapS:T}),this.envPass=new Q(ha,t)}update(e,t,n){let r=this.uniforms;r.uStarTurn.value=((t.day+t.hour/24)*1.00274%1+1)%1*Math.PI*2,r.uProjInv.value.copy(n.projectionMatrixInverse),r.uCamWorld.value.copy(n.matrixWorld);let i=Math.PI*ua*ua;r.uSunDisc.value.copy(t.sunLight).multiplyScalar(.085/i),r.uMoonDisc.value.set(1,.97,.9).multiplyScalar((.55+1*t.night)/Math.max(t.exposure,.05)),this.envPass.render(e,this.envPano)}},_a=320,va=.03,ya=`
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
}`,ba=`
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
}`,xa=`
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
  outColor = vec4(h * vRad / ${va.toFixed(3)}, 0.0, 0.0, 1.0);
}`,Sa=class{drops=[];a=null;b=null;dry;dryU={uPrev:{value:null},uDt:{value:0},uAspect:{value:1}};scene=new g;cam=new pe;points;pos;move;mat;w=0;h=0;spawnDebt=0;mistDebt=0;wet=!1;dryFor=99;constructor(){this.dry=new Q(ya,this.dryU);let e=new De;this.pos=new de(new Float32Array(1440),3).setUsage(w),this.move=new de(new Float32Array(1440),3).setUsage(w),e.setAttribute(`position`,this.pos),e.setAttribute(`aMove`,this.move),e.boundingSphere=new re(new I,1e6),this.mat=new q({glslVersion:y,vertexShader:ba,fragmentShader:xa,uniforms:{uAspect:{value:1},uPixels:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201}),this.points=new O(e,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.cam._reversedDepth=!0,this.cam.updateProjectionMatrix=()=>{},this.cam.matrixAutoUpdate=!1,this.cam.matrixWorldAutoUpdate=!1,this.scene.matrixAutoUpdate=!1}resize(e,t){let n=Math.max(2,e>>1),r=Math.max(2,t>>1);(n!==this.w||r!==this.h)&&(this.w=n,this.h=r,this.a?.dispose(),this.b?.dispose(),this.a=ui(n,r,{format:d}),this.b=ui(n,r,{format:d}),this.dryFor=99)}get texture(){return this.a?this.a.texture:null}get texel(){return[1/Math.max(1,this.w),1/Math.max(1,this.h)]}clear(){this.drops.length=0,this.dryFor=0,this.wipe=!0}wipe=!1;update(e,t,n,r,i,a,o){if(!this.a||!this.b)return;let s=this.w/this.h,c=this.drops;t=Math.min(t,.05);let l=0;if(n>.003&&t>0){for(this.spawnDebt+=n*n*15*s*t;this.spawnDebt>=1&&c.length<_a;){--this.spawnDebt;let e=Math.random(),t=.0045+.0125*e*e;c.push({x:Math.random()*s,y:Math.random()*1.05,r:t,shown:t,vx:0,vy:0,seed:Math.random(),age:0})}this.spawnDebt>4&&(this.spawnDebt=4),this.mistDebt+=n*70*s*t,l=Math.min(150,Math.floor(this.mistDebt)),this.mistDebt-=l}if(!c.length&&l===0){if(this.dryFor+=t,this.dryFor>14&&!this.wipe){this.wet=!1;return}}else this.dryFor=0;this.wet=!0;let u=Math.hypot(r,i);for(let e=c.length-1;e>=0;e--){let l=c[e];l.age+=t,l.r+=t*n*.0011;let d=.0105+.0065*l.seed,f=Math.min(2.6,Math.max(0,(l.r-d)/d)),p=l.age*(.9+l.seed)+l.seed*71.3,m=Math.sin(p*2.1)*Math.sin(p*.83+l.seed*9)*.5+.5,h=f>0?Math.min(1,Math.max(0,(m-.28)/.3)):0,g=Math.min(1,Math.hypot(a,o)/26)*(.25+f),_=r*.62*f*h+a*.0085*g+Math.sin(p*3.7+l.seed*40)*.03*f*h*u,v=i*.62*f*h+o*.0085*g,y=1-Math.exp(-t*(5+6*l.seed));l.vx+=(_-l.vx)*y,l.vy+=(v-l.vy)*y;let b=Math.hypot(l.vx,l.vy);l.x+=l.vx*t,l.y+=l.vy*t,l.shown+=(l.r-l.shown)*(1-Math.exp(-t*11)),b>.004&&(l.r-=t*b*.014),n<.02&&(l.r-=t*9e-4),(l.r<.0032||l.y<-.06||l.y>1.12||l.x<-.06||l.x>s+.06)&&(c[e]=c[c.length-1],c.pop())}for(let e=0;e<c.length;e++){let t=c[e];for(let n=e+1;n<c.length;n++){let r=c[n],i=(t.r+r.r)*.78,a=t.x-r.x,o=t.y-r.y;if(a*a+o*o>i*i)continue;let s=t.r*t.r*t.r,l=r.r*r.r*r.r,u=s+l,d=s>=l,f=d?t:r,p=d?r:t,m=d?l:s;if(f.vx=(t.vx*s+r.vx*l)/u+(p.x-f.x)*(m/u)*6,f.vy=(t.vy*s+r.vy*l)/u+(p.y-f.y)*(m/u)*6,f.r=Math.min(.034,Math.cbrt(u)),d)c[n]=c[c.length-1],c.pop(),n--;else{c[e]=c[c.length-1],c.pop(),e--;break}}}let d=e.getRenderTarget();this.dryU.uPrev.value=this.a.texture,this.dryU.uDt.value=this.wipe?60:t,this.dryU.uAspect.value=s,this.wipe=!1,this.dry.render(e,this.b);let f=this.pos.array,p=this.move.array,m=0;for(let e of c)f[m*3]=e.x,f[m*3+1]=e.y,f[m*3+2]=e.shown,p[m*3]=e.vx,p[m*3+1]=e.vy,p[m*3+2]=Math.min(1,e.age/.16),m++;for(let e=0;e<l;e++){let e=Math.random();f[m*3]=Math.random()*s,f[m*3+1]=Math.random(),f[m*3+2]=.0014+.003*e*e*e,p[m*3]=0,p[m*3+1]=0,p[m*3+2]=1,m++}m>0&&(this.pos.clearUpdateRanges(),this.pos.addUpdateRange(0,m*3),this.pos.needsUpdate=!0,this.move.clearUpdateRanges(),this.move.addUpdateRange(0,m*3),this.move.needsUpdate=!0,this.points.geometry.setDrawRange(0,m),this.mat.uniforms.uAspect.value=s,this.mat.uniforms.uPixels.value=this.h,e.setRenderTarget(this.b),e.render(this.scene,this.cam)),e.setRenderTarget(d);let h=this.a;this.a=this.b,this.b=h}dispose(){this.a?.dispose(),this.b?.dispose(),this.dry.dispose(),this.mat.dispose(),this.points.geometry.dispose()}},Ca=va,wa=6,Ta=`
${fi}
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
}`,Ea=`
uniform sampler2D uSrc;    // the smaller level
uniform sampler2D uBase;   // this level's downsample
uniform vec2 uTexel;       // texel of the smaller level
uniform float uWeight;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 t = uTexel;
  vec3 s = texture(uSrc, vUv).rgb * 4.0;
  s += (texture(uSrc, vUv + vec2(t.x, 0)).rgb + texture(uSrc, vUv - vec2(t.x, 0)).rgb + texture(uSrc, vUv + vec2(0, t.y)).rgb + texture(uSrc, vUv - vec2(0, t.y)).rgb) * 2.0;
  s += texture(uSrc, vUv + t).rgb + texture(uSrc, vUv - t).rgb + texture(uSrc, vUv + vec2(t.x, -t.y)).rgb + texture(uSrc, vUv + vec2(-t.x, t.y)).rgb;
  outColor = vec4(texture(uBase, vUv).rgb + s / 16.0 * uWeight, 1.0);
}`,Da=`
${fi}
${ca}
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
}`,Oa=`
uniform sampler2D uSrc;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 s = texture(uSrc, vUv).rgb * 0.25;
  s += (texture(uSrc, vUv + vec2(uTexel.x, 0)).rgb + texture(uSrc, vUv - vec2(uTexel.x, 0)).rgb + texture(uSrc, vUv + vec2(0, uTexel.y)).rgb + texture(uSrc, vUv - vec2(0, uTexel.y)).rgb) * 0.125;
  s += (texture(uSrc, vUv + uTexel).rgb + texture(uSrc, vUv - uTexel).rgb + texture(uSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb + texture(uSrc, vUv + vec2(-uTexel.x, uTexel.y)).rgb) * 0.0625;
  outColor = vec4(s, 1.0);
}`,ka=`
${fi}
${ca}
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
}`,Aa=`
${fi}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform sampler2D uShafts;
uniform float uExposure;
uniform float uBloomAmt;
uniform float uShaftAmt;
uniform vec2 uSunUv;
uniform float uAspect;
uniform float uNight;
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
      vec2 slope = vec2((hr - hl) / (2.0 * e.x * uAspect), (hu - hd) / (2.0 * e.y)) * ${Ca.toFixed(3)};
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
  vec3 hdr = max(texture(uScene, uv).rgb, 0.0);
  if (uLens.x > 0.0) {
    // a real lens does not bring red and blue to quite the same place away from its axis
    vec2 ca = q0 * dot(q0, q0) * uLens.x;
    hdr.r = max(texture(uScene, uv + ca).r, 0.0);
    hdr.b = max(texture(uScene, uv - ca).b, 0.0);
  }
  vec3 bloom = texture(uBloom, uv).rgb;
  vec3 col = mix(hdr, bloom, uBloomAmt) * (1.0 - clamp(beadShade, -0.6, 0.5));
  col *= uExposure;
  if (uShaftAmt > 0.001) {
    float fall = 1.0 - smoothstep(0.1, 1.1, length((vUv - uSunUv) * vec2(uAspect, 1.0)));
    col += texture(uShafts, vUv).rgb * uShaftAmt * fall * fall;
  }

  // Night vision: rods see no color and favor blue-green (Purkinje shift).
  float y = luma(col);
  float scot = uNight * (1.0 - smoothstep(0.0, 0.6, y));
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
    float rr = length(q * vec2(uAspect, 1.0));
    float field = 1.0 - smoothstep(0.415, 0.445, rr);
    col *= mix(1.0, field * (1.0 - 0.35 * smoothstep(0.2, 0.44, rr)), uLens.y);
  }

  col = toSrgb(col);
  // film grain + dither to hide banding in dark gradients
  float n = hash12(gl_FragCoord.xy + fract(uTime) * 331.7) + hash12(gl_FragCoord.yx + fract(uTime * 1.31) * 173.3) - 1.0;
  float yl = clamp(luma(col), 0.0, 1.0);
  col += n * (1.0 / 255.0 + uGrain * 0.010 * (1.0 - yl) * yl * 2.0);
  outColor = vec4(col * uFade, 1.0);
}`,ja=class{down=[];up=[];shaftRT;shaftRT2;shaftBlur;blurU={uSrc:{value:null},uTexel:{value:new B}};downPass;upPass;shaftPass;finalPass;mblurPass;mblurRT;w=0;h=0;lens={spyglass:0,cover:0,fringe:.0042,motionBlur:1,wet:-1};spyNow=0;wetNow=0;rain=new Sa;lensG=new B(0,-1);lensAir=new B;expose=1;tQ=new x;tD=new I;expNow=0;lastTime=-1;fade={now:1,from:1,to:1,t:1,dur:0,hold:0,then:null};mv={has:!1,on:!1,prevWorld:new z,prevProj:new z,prevRef:new I,toPrev:new z,px:0};tA=new z;tB=new z;tC=new I;calm=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;settings={bloom:.045,shafts:.5,vignette:.32,saturation:1.18,contrast:1.12,tint:new I(1,1,1),fade:1,damage:0,grain:.5};downU={uSrc:{value:null},uTexel:{value:new B},uFirst:{value:0}};upU={uSrc:{value:null},uBase:{value:null},uTexel:{value:new B},uWeight:{value:1}};shaftU={uSrc:{value:null},uSceneDepth:$.uSceneDepth,uNearFar:$.uNearFar,uSunUv:{value:new B(.5,.5)},uAspect:{value:1},uExposure:{value:1}};finalU={uScene:{value:null},uBloom:{value:null},uShafts:{value:null},uExposure:{value:1},uBloomAmt:{value:.05},uShaftAmt:{value:0},uSunUv:{value:new B(.5,.5)},uAspect:{value:1},uNight:$.uNight,uVignette:{value:.3},uSaturation:{value:1.2},uContrast:{value:1.1},uTint:{value:new I(1,1,1)},uTime:$.uTime,uFade:{value:1},uDamage:{value:0},uGrain:{value:.5},uLens:{value:new H(0,0,0,0)},uLensWet:{value:null},uWetTexel:{value:new B(1,1)}};mblurU={uSrc:{value:null},uSceneDepth:$.uSceneDepth,uNearFar:$.uNearFar,uToPrev:{value:new z},uProj:{value:new H},uResolution:{value:new B(1,1)},uShutter:{value:.34},uMaxPx:{value:18}};constructor(e){this.downPass=new Q(Ta,this.downU),this.upPass=new Q(Ea,this.upU),this.shaftPass=new Q(Da,this.shaftU,{defines:e?{DEPTH_REVERSED:1}:{}}),this.shaftBlur=new Q(Oa,this.blurU),this.finalPass=new Q(Aa,this.finalU),this.mblurPass=new Q(ka,this.mblurU,{defines:e?{DEPTH_REVERSED:1}:{}})}fadeTo(e,t){let n=this.fade;return n.then?.(),new Promise(r=>{n.from=n.now,n.to=e,n.dur=Math.max(0,t),n.t=+(t<=0),n.hold=0,n.then=r,t<=0&&(n.now=e,n.then=null,r())})}async dip(e,t,n,r){await this.fadeTo(0,e),r?.(),t>0&&await new Promise(e=>{this.fade.hold=t,this.fade.then=e}),await this.fadeTo(1,n)}get fadeLevel(){return this.fade.now}track(e,t,n,r,i,a=!1){let o=this.mv;o.on=!1;{let t=this.tQ.copy(e.quaternion).invert(),n=this.tD.set(0,-1,0).applyQuaternion(t);this.lensG.set(n.x,n.y);let r=$.uWind.value,s=e.matrixWorld.elements,c=o.prevWorld.elements,l=this.tD.set(r.x*r.z,0,r.y*r.z);o.has&&!a&&i>1e-4&&(l.x-=Math.max(-40,Math.min(40,(s[12]-c[12])/i)),l.y-=Math.max(-40,Math.min(40,(s[13]-c[13])/i)),l.z-=Math.max(-40,Math.min(40,(s[14]-c[14])/i))),l.applyQuaternion(t);let u=i>0?1-Math.exp(-i*3):1;this.lensAir.x+=(l.x-this.lensAir.x)*u,this.lensAir.y+=(l.y-this.lensAir.y)*u}if(o.has&&!a&&this.lens.motionBlur>0&&!this.calm){let i=this.tA.copy(o.prevWorld);i.elements[12]+=t-o.prevRef.x,i.elements[13]+=n-o.prevRef.y,i.elements[14]+=r-o.prevRef.z;let a=e.matrixWorld.elements[12],s=e.matrixWorld.elements[13],c=e.matrixWorld.elements[14];i.elements[12]-=a,i.elements[13]-=s,i.elements[14]-=c;let l=this.tB.copy(e.matrixWorld);l.elements[12]=0,l.elements[13]=0,l.elements[14]=0,o.toPrev.copy(i).invert().premultiply(o.prevProj).multiply(l);let u=this.tC.set(0,0,-400).applyMatrix4(o.toPrev),d=this.tC.clone().set(240*Math.tan(e.fov*Math.PI/360)*e.aspect,0,-400).applyMatrix4(o.toPrev),f=.6-d.x,p=u.x,m=u.y,h=Math.max(Math.hypot(p,m),Math.hypot(f,d.y))*.5*this.h*this.mblurU.uShutter.value;o.px=h,o.on=h>.6&&h<400}o.prevWorld.copy(e.matrixWorld),o.prevProj.copy(e.projectionMatrix),o.prevRef.set(t,n,r),o.has=!0;let s=e.projectionMatrix.elements;this.mblurU.uProj.value.set(1/s[0],1/s[5],s[8],s[9])}resize(e,t){if(e===this.w&&t===this.h)return;this.w=e,this.h=t;for(let e of[...this.down,...this.up])e.dispose();this.down=[],this.up=[];let n=Math.max(2,e>>1),r=Math.max(2,t>>1);for(let e=0;e<wa;e++)this.down.push(ui(n,r)),this.up.push(ui(n,r)),n=Math.max(2,n>>1),r=Math.max(2,r>>1);this.shaftRT?.dispose(),this.shaftRT2?.dispose(),this.shaftRT=ui(Math.max(2,e>>2),Math.max(2,t>>2)),this.shaftRT2=ui(Math.max(2,e>>2),Math.max(2,t>>2)),this.mblurRT?.dispose(),this.mblurRT=ui(e,t),this.mblurU.uResolution.value.set(e,t),this.mv.has=!1,this.rain.resize(e,t)}render(e,t,n,r,i){let a=this.settings,o=$.uTime.value,s=this.lastTime<0?0:Math.min(.1,Math.max(0,o-this.lastTime));if(this.lastTime=o,this.expNow<=0||s<=0)this.expNow=n;else{let e=n<this.expNow?3.2:1.5;this.expNow=Math.exp(Math.log(n)+(Math.log(this.expNow)-Math.log(n))*Math.exp(-e*s))}n=this.expNow;let c=this.fade;if(c.t<1){c.t=Math.min(1,c.t+s/Math.max(c.dur,.001));let e=c.t*c.t*c.t*(c.t*(c.t*6-15)+10);if(c.now=c.from+(c.to-c.from)*e,c.t>=1){let e=c.then;c.then=null,e?.()}}else if(c.hold>0&&(c.hold-=s,c.hold<=0)){let e=c.then;c.then=null,e?.()}this.spyNow+=(this.lens.spyglass-this.spyNow)*(1-Math.exp(-s*9));let l=(this.lens.wet>=0?this.lens.wet:Math.max(0,$.uWet.value-.12)*1.15)*(1-this.lens.cover)*!this.calm;this.wetNow+=(Math.min(1,l)-this.wetNow)*(1-Math.exp(-s*(l>this.wetNow?.5:.9)));{let t=this.lens.cover>.5||this.calm?0:1;this.expose+=(t-this.expose)*(1-Math.exp(-s*7)),t===0&&this.expose<.03&&this.rain.wet&&this.rain.clear(),(l>.003||this.rain.wet)&&this.rain.update(e,s,Math.min(1,l),this.lensG.x,this.lensG.y,this.lensAir.x,this.lensAir.y)}this.mv.on&&(this.mblurU.uSrc.value=t,this.mblurU.uToPrev.value.copy(this.mv.toPrev),this.mblurPass.render(e,this.mblurRT),t=this.mblurRT.texture,this.mv.on=!1);let u=t,d=this.w,f=this.h;for(let t=0;t<wa;t++)this.downU.uSrc.value=u,this.downU.uTexel.value.set(1/d,1/f),this.downU.uFirst.value=+(t===0),this.downPass.render(e,this.down[t]),u=this.down[t].texture,d=this.down[t].width,f=this.down[t].height;let p=this.down[5].texture,m=this.down[5].width,h=this.down[5].height;for(let t=4;t>=0;t--)this.upU.uSrc.value=p,this.upU.uBase.value=this.down[t].texture,this.upU.uTexel.value.set(1/m,1/h),this.upU.uWeight.value=1,this.upPass.render(e,this.up[t]),p=this.up[t].texture,m=this.up[t].width,h=this.up[t].height;let g=a.shafts*i;g>.002&&(this.shaftU.uSrc.value=this.down[1].texture,this.shaftU.uSunUv.value.copy(r),this.shaftU.uAspect.value=this.w/this.h,this.shaftU.uExposure.value=n,this.shaftPass.render(e,this.shaftRT),this.blurU.uTexel.value.set(1.5/this.shaftRT.width,1.5/this.shaftRT.height),this.blurU.uSrc.value=this.shaftRT.texture,this.shaftBlur.render(e,this.shaftRT2),this.blurU.uSrc.value=this.shaftRT2.texture,this.shaftBlur.render(e,this.shaftRT));let _=this.finalU;_.uScene.value=t,_.uBloom.value=p,_.uShafts.value=this.shaftRT.texture,_.uExposure.value=n,_.uBloomAmt.value=a.bloom,_.uShaftAmt.value=g>.002?g:0,_.uSunUv.value.copy(r),_.uAspect.value=this.w/this.h,_.uVignette.value=a.vignette,_.uSaturation.value=a.saturation,_.uContrast.value=a.contrast,_.uTint.value.copy(a.tint),_.uFade.value=a.fade*this.fade.now,_.uDamage.value=a.damage,_.uGrain.value=a.grain,_.uLens.value.set(this.calm?0:this.lens.fringe,this.spyNow,this.rain.wet?this.expose:0,Math.min(1,(1-this.fade.now)*1.6)*.75),_.uLensWet.value=this.rain.texture;{let e=this.rain.texel;_.uWetTexel.value.set(e[0],e[1])}this.finalPass.render(e,null)}},Ma=256,Na=Math.log2(Ma)|0,Pa=Gi*Ma;function Fa(e){let t=0;for(let n=0;n<Na;n++)e&1<<n&&(t|=1<<Na-1-n);return t}function Ia(){let e=new Float32Array(Na*Ma*4);for(let t=0;t<Ma;t++)for(let n=0;n<Na;n++){let r=t*(Ma>>n+1)%Ma,i=2*Math.PI*r/Ma,a=1<<n,o=t%(1<<n+1)<a,s,c;n===0?(s=Fa(o?t:t-1),c=Fa(o?t+1:t)):(s=o?t:t-a,c=o?t+a:t);let l=(t*Na+n)*4;e[l]=Math.cos(i),e[l+1]=Math.sin(i),e[l+2]=s,e[l+3]=c}return pi(e,Na,Ma)}var La=`
${ra}
#define N ${Ma}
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
}`,Ra=`
#define N ${Ma}
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uButterfly;
uniform int uStage;
uniform int uVertical;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
vec2 cmul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 ia, ib; vec2 w;
  if (uVertical == 0) {
    int local = p.x & (N - 1);
    int base = p.x - local;
    vec4 bf = texelFetch(uButterfly, ivec2(uStage, local), 0);
    w = bf.xy;
    ia = ivec2(base + int(bf.z + 0.5), p.y);
    ib = ivec2(base + int(bf.w + 0.5), p.y);
  } else {
    vec4 bf = texelFetch(uButterfly, ivec2(uStage, p.y), 0);
    w = bf.xy;
    ia = ivec2(p.x, int(bf.z + 0.5));
    ib = ivec2(p.x, int(bf.w + 0.5));
  }
  vec4 a0 = texelFetch(uSrc0, ia, 0), b0 = texelFetch(uSrc0, ib, 0);
  vec4 a1 = texelFetch(uSrc1, ia, 0), b1 = texelFetch(uSrc1, ib, 0);
  o0 = vec4(a0.xy + cmul(w, b0.xy), a0.zw + cmul(w, b0.zw));
  o1 = vec4(a1.xy + cmul(w, b1.xy), a1.zw + cmul(w, b1.zw));
}`,za=`
#define N ${Ma}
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
}`,Ba=class{lengths=Wi;disp;deriv;noiseTex;butterfly;specRT;ping;pong;outA;outB;flip=!1;first=!0;specPass;stagePass;assemblePass;specU={uNoise:{value:null},uTime:{value:0},uLengths:{value:new H(...Wi)},uKLo:{value:new H(...Ki)},uKHi:{value:new H(...qi)},uSeaWind:{value:new H},uSeaSwell:{value:new H}};stageU={uSrc0:{value:null},uSrc1:{value:null},uButterfly:{value:null},uStage:{value:0},uVertical:{value:0}};asmU={uFft0:{value:null},uFft1:{value:null},uPrev:{value:null},uCascade:{value:0},uChop:{value:1},uDt:{value:1/60},uFoamRecover:{value:.5},uFirst:{value:1}};constructor(e,t=8){let n=e.capabilities.getMaxAnisotropy();this.noiseTex=pi(Qi(),Pa,Ma),this.butterfly=Ia();let r={type:E,filter:s,count:2};this.specRT=ui(Pa,Ma,r),this.ping=ui(Pa,Ma,r),this.pong=ui(Pa,Ma,r);let i=()=>{let e=di(Ma,Ma,Gi,{type:Ye,wrap:T,mips:!0,count:2});return e.textures[1].anisotropy=Math.min(t,n),e};this.outA=i(),this.outB=i(),this.disp=this.outA.textures[0],this.deriv=this.outA.textures[1],this.specU.uNoise.value=this.noiseTex,this.stageU.uButterfly.value=this.butterfly,this.specPass=new Q(La,this.specU),this.stagePass=new Q(Ra,this.stageU),this.assemblePass=new Q(za,this.asmU)}update(e,t,n,r){let i=this.specU;i.uTime.value=t%Ji,i.uSeaWind.value.set(r.wind,r.windHeading,r.fetch,r.scale),i.uSeaSwell.value.set(r.swellWind,r.swellHeading,r.swellScale,r.chop),this.specPass.render(e,this.specRT);let a=this.specRT,o=this.ping,s=this.stageU;for(let t=0;t<2;t++){s.uVertical.value=t;for(let t=0;t<Na;t++)s.uStage.value=t,s.uSrc0.value=a.textures[0],s.uSrc1.value=a.textures[1],this.stagePass.render(e,o),a=o,o=o===this.ping?this.pong:this.ping}let c=this.asmU;c.uFft0.value=a.textures[0],c.uFft1.value=a.textures[1],c.uChop.value=r.chop,c.uDt.value=Math.min(n,.05),c.uFirst.value=+!!this.first;let l=this.flip?this.outA:this.outB,u=this.flip?this.outB:this.outA;c.uPrev.value=u.textures[1];for(let t=0;t<Gi;t++)c.uCascade.value=t,this.assemblePass.render(e,l,t);this.disp=l.textures[0],this.deriv=l.textures[1],this.flip=!this.flip,this.first=!1}},Va=`/vaelen/assets/world/`,Ha=class e{half=7200;deep=-70;regions=[];islands=[];ports=[];landmarks=[];seaProps=[];digs=[];maw={x:3500,z:-5100,r:420};startPort=`solace`;shore;shoreSize=1024;nav;chart;navSize=720;solids=[];footprints={};grid=new Map;solidGrid=new Map;static CELL=512;static async load(t){let n=new e,[r,i,a,o,s]=await Promise.all([fetch(Va+`world.json`).then(e=>e.json()),fetch(Va+`islands.bin`).then(e=>e.arrayBuffer()),fetch(Va+`shore.bin`).then(e=>e.arrayBuffer()),fetch(Va+`nav.bin`).then(e=>e.arrayBuffer()),fetch(Va+`../nature/footprints.json`).then(e=>e.ok?e.json():{}).catch(()=>({}))]);n.footprints=s,t?.(.5),n.half=r.half,n.deep=r.deep,n.regions=r.regions,n.landmarks=r.landmarks,n.seaProps=r.seaProps,n.digs=r.digs,n.maw=r.maw,n.startPort=r.start.port,n.shoreSize=r.shoreSize,n.navSize=r.navSize,n.shore=new Uint8Array(a),n.nav=new Uint8Array(o,0,n.navSize*n.navSize),n.chart=new Int8Array(o,n.navSize*n.navSize,n.navSize*n.navSize);let[c,l]=r.heightScale;for(let e of r.islands){let t=e.n,r=new Uint16Array(i,e.heightOffset,t*t),a=new Float32Array(t*t);for(let e=0;e<t*t;e++)a[e]=c+r[e]/65535*l;let o=new Uint8Array(i,e.maskOffset,t*t*4);n.islands.push({...e,half:(t-1)*e.cell/2,heights:a,mask:o})}return n.ports=r.ports.map(e=>({...e,region:n.islands.find(t=>t.id===e.island).region})),n.index(),t?.(1),n}index(){let t=e.CELL;for(let e of this.islands){let n=Math.floor((e.x-e.half)/t),r=Math.floor((e.x+e.half)/t),i=Math.floor((e.z-e.half)/t),a=Math.floor((e.z+e.half)/t);for(let t=i;t<=a;t++)for(let i=n;i<=r;i++){let n=i*73856093^t*19349663,r=this.grid.get(n);r||this.grid.set(n,r=[]),r.push(e)}}let n=(e,t,n,r,i,a)=>{let o=this.footprints[e];if(!o)return{x:t,z:n,r:a*i,ux:1,uz:0,a:a*i,b:a*i};let s=Math.cos(r),c=Math.sin(r),l=Math.cos(o.rot),u=Math.sin(o.rot),d=o.hx*i+.5,f=o.hz*i+.5;return{x:t+(o.cx*s+o.cz*c)*i,z:n+(-o.cx*c+o.cz*s)*i,r:Math.max(d,f),ux:l*s+u*c,uz:-l*c+u*s,a:d,b:f}};for(let e of this.landmarks)e.solid>0&&this.solids.push(n(e.asset,e.x,e.z,e.r,e.s,e.solid));for(let e of this.seaProps)e.solid>0&&this.solids.push(n(e.a,e.x,e.z,e.r,e.s,e.solid));for(let e of this.solids){let n=Math.floor((e.x-e.r)/t),r=Math.floor((e.x+e.r)/t),i=Math.floor((e.z-e.r)/t),a=Math.floor((e.z+e.r)/t);for(let t=i;t<=a;t++)for(let i=n;i<=r;i++){let n=i*73856093^t*19349663,r=this.solidGrid.get(n);r||this.solidGrid.set(n,r=[]),r.push(e)}}}static sampleIsland(e,t,n){let r=e.n,i=ki((t-e.x+e.half)/e.cell,0,r-1.001),a=ki((n-e.z+e.half)/e.cell,0,r-1.001),o=i|0,s=a|0,c=i-o,l=a-s,u=e.heights,d=s*r+o,f=u[d],p=u[d+1],m=u[d+r],h=u[d+r+1];return f+(p-f)*c+(m-f)*l+(f-p-m+h)*c*l}heightAt(t,n){let r=e.CELL,i=this.grid.get(Math.floor(t/r)*73856093^Math.floor(n/r)*19349663),a=this.deep;if(!i)return a;for(let r=0;r<i.length;r++){let o=i[r];if(Math.abs(t-o.x)>=o.half||Math.abs(n-o.z)>=o.half)continue;let s=e.sampleIsland(o,t,n);s>a&&(a=s)}return a}islandAt(t,n){let r=e.CELL,i=this.grid.get(Math.floor(t/r)*73856093^Math.floor(n/r)*19349663);if(!i)return null;let a=null,o=0xde0b6b3a7640000;for(let e of i){let r=(t-e.x)**2+(n-e.z)**2;r<o&&(o=r,a=e)}return a}solidAt(t,n,r){let i=e.CELL,a=this.solidGrid.get(Math.floor(t/i)*73856093^Math.floor(n/i)*19349663);if(!a)return null;for(let e=0;e<a.length;e++){let i=a[e],o=i.r+r,s=t-i.x,c=n-i.z;if(s*s+c*c>=o*o)continue;let l=(s*i.ux+c*i.uz)/(i.a+r),u=(-s*i.uz+c*i.ux)/(i.b+r);if(l*l+u*u<1)return i}return null}solidPush(e,t,n,r){let i=this.solidAt(e,t,n);if(!i)return!1;let a=e-i.x,o=t-i.z,s=i.a+n,c=i.b+n,l=a*i.ux+o*i.uz,u=-a*i.uz+o*i.ux;l*l+u*u<1e-6&&(l=0,u=.001);let d=l/(s*s),f=u/(c*c),p=Math.hypot(d,f),m=Math.sqrt(l/s*(l/s)+u/c*(u/c)),h=(1-m)*m/p+.02,g=d/p*h,_=f/p*h;return r.x=g*i.ux-_*i.uz,r.z=g*i.uz+_*i.ux,!0}shelterAt=(e,t)=>{let n=this.shoreSize,r=(e+this.half)/(2*this.half)*n-.5,i=(t+this.half)/(2*this.half)*n-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=ki(a,0,n-1),u=ki(a+1,0,n-1),d=ki(o,0,n-1),f=ki(o+1,0,n-1),p=this.shore,m=p[d*n+l],h=p[d*n+u],g=p[f*n+l],_=p[f*n+u];return(m+(h-m)*s+(g-m)*c+(m-h-g+_)*s*c)/255};navAt(e,t){let n=this.navSize,r=ki(Math.floor((e+this.half)/(2*this.half)*n),0,n-1),i=ki(Math.floor((t+this.half)/(2*this.half)*n),0,n-1);return this.nav[i*n+r]}clearPath(e,t,n,r,i=!1){let a=Math.hypot(n-e,r-t),o=Math.max(1,Math.ceil(a/40));for(let a=1;a<=o;a++){let s=a/o,c=this.navAt(e+(n-e)*s,t+(r-t)*s);if(c===2||c===1&&!i)return!1}return!0}regionAt(e,t){let n=this.regions[0],r=1e9;for(let i of this.regions){let a=Math.hypot(e-i.cx,t-i.cz)/i.r;a<r&&(r=a,n=i)}return n}regionBlend(e,t,n){n.length=0;let r=0;for(let i of this.regions){let a=Ai(1.45-Math.hypot(e-i.cx,t-i.cz)/i.r)**3;a>5e-4&&(n.push([i,a]),r+=a)}if(r<=0)n.push([this.regionAt(e,t),1]);else for(let e of n)e[1]/=r}port(e){return this.ports.find(t=>t.id===e)}island(e){return this.islands.find(t=>t.id===e)}nearestPort(e,t){let n=this.ports[0],r=0xde0b6b3a7640000;for(let i of this.ports){let a=Math.hypot(e-i.dock[0],t-i.dock[1]);a<r&&(r=a,n=i)}return{port:n,dist:r}}inBounds(e,t,n=0){return Math.abs(e)<this.half-n&&Math.abs(t)<this.half-n}},Ua=2048,Wa=1024,Ga=8,Ka=`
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
  float lod = max(0.0, log2(stepLen / (uWorld / ${Ua.toFixed(1)})) - 0.5);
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
}`,qa=`
uniform sampler2D uA;
uniform sampler2D uB;
uniform float uMix;
in vec2 vUv;
out vec4 outColor;
void main() { outColor = mix(texture(uA, vUv), texture(uB, vUv), uMix); }`,Ja=`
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
`,Ya=class{heights;canopy;shore;a;b;c;out;pass;mixPass;u={uHeights:{value:null},uCanopy:{value:null},uShore:{value:null},uDir:{value:new I(0,0,1)},uReach:{value:1e3},uWorld:{value:14400}};mu={uA:{value:null},uB:{value:null},uMix:{value:1}};strip=-1;perFrame=1;begun=new I;last=new I(0,1,0);mix=1;mixRate=1;mixShown=-1;maxH=100;first=!0;constructor(e){let t=Ua,n=e.half*2,r=new Float32Array(t*t).fill(e.deep),a=new Uint8Array(t*t),o=0;for(let i of e.islands){let s=Math.max(0,Math.floor((i.x-i.half+e.half)/n*t)),c=Math.min(2047,Math.ceil((i.x+i.half+e.half)/n*t)),l=Math.max(0,Math.floor((i.z-i.half+e.half)/n*t)),u=Math.min(2047,Math.ceil((i.z+i.half+e.half)/n*t));for(let d=l;d<=u;d++)for(let l=s;l<=c;l++){let s=(l+.5)/t*n-e.half,c=(d+.5)/t*n-e.half;if(Math.abs(s-i.x)>=i.half||Math.abs(c-i.z)>=i.half)continue;let u=Ha.sampleIsland(i,s,c),f=d*t+l;if(u>1.5){let e=Math.min(i.n-1,Math.max(0,Math.round((s-i.x+i.half)/i.cell))),t=Math.min(i.n-1,Math.max(0,Math.round((c-i.z+i.half)/i.cell))),n=i.mask[(t*i.n+e)*4]/255;u+=n*8,u>r[f]&&(a[f]=Math.round(n*255))}u>r[f]&&(r[f]=u),u>o&&(o=u)}}this.maxH=o;let s=new Uint16Array(t*t);for(let e=0;e<t*t;e++)s[e]=i.toHalfFloat(r[e]);let c=new j(s,t,t,d,Ye);c.magFilter=W,c.minFilter=Se,c.generateMipmaps=!0,c.wrapS=c.wrapT=ge,c.needsUpdate=!0,this.heights=c,this.u.uHeights.value=c;let l=new j(a,t,t,d,ae);l.magFilter=W,l.minFilter=Se,l.generateMipmaps=!0,l.wrapS=l.wrapT=ge,l.needsUpdate=!0,this.canopy=l,this.u.uCanopy.value=l,this.u.uWorld.value=n;let u=new j(e.shore,e.shoreSize,e.shoreSize,d,ae);u.minFilter=u.magFilter=W,u.wrapS=u.wrapT=ge,u.needsUpdate=!0,this.shore=u,this.u.uShore.value=u;let f=()=>ui(Wa,Wa,{format:m,type:Ye});this.a=f(),this.b=f(),this.c=f(),this.out=f(),this.pass=new Q(Ka,this.u),this.mixPass=new Q(qa,this.mu),$.uLandRect.value.set(-e.half,-e.half,1/n,1/n)}update(e,t){let n=e.getRenderTarget(),r=Math.acos(Math.min(1,this.last.dot(t)));if(this.last.copy(t),this.strip<0&&(this.first||this.begun.dot(t)<1-1.4e-9)){this.begun.copy(t);let e=t.x,n=t.z,i=Math.max(Math.hypot(e,n),1e-4),a=Math.max(t.y,.012)/i;this.u.uDir.value.set(e/i,n/i,a),this.u.uReach.value=Math.min(6e3,Math.max(120,(this.maxH+70)/a)),this.strip=0,this.perFrame=this.first?Ga:Math.max(1,Math.min(Ga,Math.ceil(r/7e-5))),this.mixRate=Math.max(this.mixRate,(1-this.mix)/Math.max(1,Math.ceil(Ga/this.perFrame)-1))}if(this.strip>=0){let t=Wa/Ga;for(let n=0;n<this.perFrame&&this.strip>=0;n++)if(this.c.scissorTest=!0,this.c.scissor.set(0,this.strip*t,Wa,t),this.pass.render(e,this.c),++this.strip>=Ga){if(this.strip=-1,this.c.scissorTest=!1,this.first){this.first=!1;let e=this.b;this.b=this.c,this.c=e,this.mix=1,this.mixRate=1}else{let e=this.a;this.a=this.b,this.b=this.c,this.c=e,this.mix=0,this.mixRate=1/Math.ceil(Ga/this.perFrame)}this.mixShown=-1}}this.mix=Math.min(1,this.mix+this.mixRate),this.mix!==this.mixShown&&(this.mixShown=this.mix,this.mu.uA.value=this.mix>=1?this.b.texture:this.a.texture,this.mu.uB.value=this.b.texture,this.mu.uMix.value=this.mix,this.mixPass.render(e,this.out)),e.setRenderTarget(n),$.uLandShade.value=this.out.texture}get heightTexture(){return this.heights}dispose(){this.heights.dispose(),this.canopy.dispose(),this.shore.dispose(),this.a.dispose(),this.b.dispose(),this.c.dispose(),this.out.dispose(),this.pass.dispose(),this.mixPass.dispose()}},Xa=48,Za=10,Qa=Xa/2-2,$a=.2,eo=60;function to(){let e=[],t=[],n=[];for(let r=0;r<Za;r++){let i=e.length/3;for(let n=-48;n<=Xa;n++)for(let i=-48;i<=Xa;i++){e.push(i,n,r);let a=r===9&&(Math.abs(i)===Xa||Math.abs(n)===Xa);t.push(+!!a)}for(let e=-48;e<Xa;e++)for(let t=-48;t<Xa;t++){if(r>0&&t>=-22&&t<Qa&&e>=-22&&e<Qa)continue;let a=i+(e+Xa)*97+(t+Xa),o=a+1,s=a+97,c=s+1;t+e&1?n.push(a,s,o,o,s,c):n.push(a,s,c,a,c,o)}}let r=new De;return r.setAttribute(`position`,new C(e,3)),r.setAttribute(`aSkirt`,new C(t,1)),r.setIndex(new _(n,1)),r.boundingSphere=new re(new I,1e7),r}var no=`
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
in vec3 position;
in float aSkirt;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uCamPos;
uniform float uSpacing;     // level-0 cell size in meters (already scaled for camera height)
uniform float uLodBlend;    // 0..1: level 0 fully morphed to level 1 ahead of a scale change
uniform sampler2DArray uDisp;  // the four cascades' displacement, a layer each
uniform vec4 uLengths;
uniform sampler2D uLandShade; // green: shelter, how much of the open sea's waves reach each place (landshade.ts)
uniform vec4 uLandRect;       // xy = world min, zw = 1/size ; zw == 0: no map
uniform sampler2D uIntDisp;   // displacement of the surface by the interactive water (interact.ts), mipmapped
uniform vec4 uIntRect;        // xy = world min, zw = 1/size ; zw == 0: off
uniform float uIntCell;       // meters per texel of it
uniform float uDispScale;
centroid out vec3 vWorld;
centroid out vec2 vXZ;
out float vViewZ;
out float vShore;

const float HALF = ${Xa.toFixed(1)};
const float TEXN = ${256 .toFixed(1)};

vec3 cascade(float layer, float L, vec2 xz, float spacing) {
  float texel = L / TEXN;
  float lod = max(0.0, log2(spacing / texel) + 0.5);
  return textureLod(uDisp, vec3(xz / L + 0.5 / TEXN, layer), lod).xyz;
}

void main() {
  float level = position.z;
  float s = uSpacing * exp2(level);
  vec2 snapped = floor(uCamPos.xz / (2.0 * s) + 0.5) * (2.0 * s);
  vec2 g = position.xy;
  vec2 wp = snapped + g * s;
  vec2 dc = abs(wp - uCamPos.xz);
  float d = max(dc.x, dc.y);
  float R = HALF * s;
  float k = smoothstep(0.58 * R, 0.83 * R, d);
  if (level < 0.5) k = max(k, uLodBlend);
  vec2 odd = fract(g * 0.5) * 2.0;
  wp -= odd * s * k;
  float effS = s * (1.0 + k);
  wp = mix(wp, uCamPos.xz + (wp - uCamPos.xz) * ${eo.toFixed(1)}, aSkirt);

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
  disp *= (1.0 - aSkirt) * shore * uDispScale;
  vec3 world = vec3(wp.x + disp.x, disp.y, wp.y + disp.z);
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
}`,ro=`
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
${la}
${ca}
${Ja}
centroid in vec3 vWorld;
centroid in vec2 vXZ;
in float vViewZ;
in float vShore;
out vec4 outColor;

uniform vec3 uCamPos;
uniform float uTime;
uniform sampler2DArray uDeriv;    // the four cascades' slopes, slope variance and fold memory, a layer each
uniform vec4 uLengths;
uniform vec3 uSunDir, uMoonDir, uSunLight, uMoonLight;
uniform sampler2D uSceneColor, uSceneDepth;
uniform sampler2D uDepthNear;    // the nearest thing in each block of the picture, meters from the eye (engine.ts)
uniform sampler2D uNearAbove;    // the nearest thing anywhere at or above each row of it, in broad upright bands
uniform vec2 uResolution;
uniform sampler2D uFoamTex;
uniform sampler2D uWakeMap;      // r foam, g/b slope offset, a calm
uniform vec4 uWakeRect;          // xy world min, zw 1/size
uniform sampler2D uWeatherMap;
uniform vec4 uCloudShadow;
uniform vec2 uDisc;              // how much of the sun's and the moon's disc shows through the cloud, 0..1
uniform vec3 uAbsorb;
uniform vec3 uScatter;
uniform float uWindSpeed;
uniform float uFoamBias;         // fold-memory threshold: higher = more whitecaps
uniform float uRain;
uniform float uNight;
uniform vec4 uFlash;
uniform float uDebug;
uniform vec4 uHullA[4];   // x, z, sin(heading), cos(heading)
uniform vec4 uHullB[4];   // half length (0 = unused), y, roll (+ = starboard side down), pitch (+ = bow up)
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2DShadow uShipShadow;   // the key light's shadow map: the ships near the eye, and what stands on them
uniform mat4 uShipShadowMat;           // world to its unit cube
uniform vec2 uShipShadowInfo;          // x: 1 when there is a map, y: one texel of it
uniform sampler2D uHullTex;      // every class's sections: half-breadth at 24 stations bow to stern (across), 8 heights to a class (down)
uniform vec4 uHullC[4];          // per hull: lowest height, height step, transom z, the first row of her class (-1: no sections)
float hullHalf(float row, float f) {
  int k = int(floor(f)), r = int(row + 0.5);
  return mix(texelFetch(uHullTex, ivec2(k, r), 0).r, texelFetch(uHullTex, ivec2(min(k + 1, 23), r), 0).r, f - float(k));
}

const float TEXN = ${256 .toFixed(1)};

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

// A ship between this water and the light: her shadow lies on the sea beside her, as it does on her own deck.
// 1 in the light, 0 in her shadow, soft at the edge.
float shipShade(vec3 world) {
  if (uShipShadowInfo.x < 0.5) return 1.0;
  vec4 sc = uShipShadowMat * vec4(world, 1.0);
  sc.xyz /= sc.w;
  if (sc.x <= 0.0 || sc.x >= 1.0 || sc.y <= 0.0 || sc.y >= 1.0 || sc.z <= 0.0 || sc.z >= 1.0) return 1.0;
  #ifdef DEPTH_REVERSED
    sc.z += 0.0006;
  #else
    sc.z -= 0.0006;
  #endif
  vec2 e = min(sc.xy, 1.0 - sc.xy);
  float r = uShipShadowInfo.y * 2.2;
  float lit = (texture(uShipShadow, sc.xyz)
    + texture(uShipShadow, vec3(sc.xy + vec2(r, r * 0.4), sc.z)) + texture(uShipShadow, vec3(sc.xy + vec2(-r * 0.4, r), sc.z))
    + texture(uShipShadow, vec3(sc.xy + vec2(-r, -r * 0.4), sc.z)) + texture(uShipShadow, vec3(sc.xy + vec2(r * 0.4, -r), sc.z))) * 0.2;
  return mix(1.0, lit, smoothstep(0.0, 0.06, min(e.x, e.y)));
}

// The mirror image of what stands on the sea: hulls, canvas, a quay. The reflected ray is walked out through the
// picture of the world already drawn (in longer and longer steps, then closed on what it struck), and where it
// meets something nearer than the sky, that is what the water shows there. rgb, and how much of an image (0: none).
vec4 seaMirror(vec3 P, vec3 R) {
  vec3 pv = (viewMatrix * vec4(P, 1.0)).xyz, rv = (viewMatrix * vec4(R, 0.0)).xyz;
  // (where a point of the ray falls in the picture is one sum for its start and one for its run, not a matrix a step)
  vec4 c0 = projectionMatrix * vec4(pv, 1.0), c1 = projectionMatrix * vec4(rv, 0.0);
  float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float t = (0.3 + 0.012 * -pv.z) * (1.0 + 0.2 * jit), prev = 0.0;
  {
    // Is there anything for this ray to meet at all? It runs straight across the picture from where it starts to
    // where its last step would fall; if nothing in the picture from its lowest point up, in the band it starts in
    // and the bands beside it, stands nearer than the farthest it goes, it meets nothing and is not walked.
    // (Asked only of a ray that ends in front of the eye and keeps to those bands; the rest are walked as before.)
    float tEnd = t * ${(1.42**15).toFixed(3)};
    float zEnd = pv.z + rv.z * tEnd;
    if (zEnd < -0.3) {
      vec4 cs = c0 + c1 * t, ce = c0 + c1 * tEnd;
      vec2 us = cs.xy / cs.w * 0.5 + 0.5, ue = ce.xy / ce.w * 0.5 + 0.5;
      ivec2 ns = textureSize(uNearAbove, 0);
      float band = ${256 .toFixed(1)};
      float bs = floor(us.x * uResolution.x / band), be = floor(clamp(ue.x, 0.0, 1.0) * uResolution.x / band);
      if (abs(be - bs) <= 1.0) {
        int row = int(clamp(min(us.y, ue.y), 0.0, 1.0) * uResolution.y) / 8;
        float nearest = texelFetch(uNearAbove, ivec2(min(int(bs), ns.x - 1), min(row, ns.y - 1)), 0).r;
        if (max(-pv.z, -zEnd) <= nearest * 0.9995) return vec4(0.0);
      }
    }
  }
  for (int i = 0; i < 16; i++) {
    float qz = pv.z + rv.z * t;
    if (qz > -0.3) break;
    vec4 c = c0 + c1 * t;
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x <= 0.0 || uv.x >= 1.0 || uv.y <= 0.0 || uv.y >= 1.0) break;
    // Most of the picture is sky and open water, where nothing stands nearer than the ray has got: the small map
    // of the nearest thing in each block says so, and the world's own depth is read only where it does not.
    if (-qz > texelFetch(uDepthNear, ivec2(uv * uResolution) / 8, 0).r * 0.9995) {
      float gone = -qz - linearDepth(texture(uSceneDepth, uv).r);
      // behind something, and by no more than this step could have carried it: the ray went into it here
      if (gone > 0.0 && gone < (t - prev) * 1.3 + 0.8) {
        float a = prev, b = t;
        for (int k = 0; k < 4; k++) {
          float m = 0.5 * (a + b);
          vec4 cm = c0 + c1 * m;
          if (-(pv.z + rv.z * m) > linearDepth(texture(uSceneDepth, cm.xy / cm.w * 0.5 + 0.5).r)) b = m; else a = m;
        }
        vec4 ch = c0 + c1 * b;
        vec2 uh = ch.xy / ch.w * 0.5 + 0.5;
        vec2 e = min(uh, 1.0 - uh);
        return vec4(texture(uSceneColor, uh).rgb, smoothstep(0.0, 0.07, min(e.x, e.y)) * smoothstep(0.0, 0.25, gone + 0.12));
      }
    }
    prev = t;
    t *= 1.42;
  }
  return vec4(0.0);
}

float cloudShade(vec3 world) {
  if (uCloudShadow.x <= 0.0) return 1.0;
  // Project along the sun direction up to the cloud deck.
  vec3 L = normalize(uSunDir.y > 0.02 ? uSunDir : uMoonDir);
  vec2 p = world.xz + L.xz / max(L.y, 0.08) * 1700.0;
  float cov = textureLod(uWeatherMap, p / 56000.0 + uCloudShadow.zw, 1.0).r;
  float shade = smoothstep(1.0 - uCloudShadow.y - 0.08, 1.0 - uCloudShadow.y + 0.22, cov);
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
  if (dist < 900.0) {
    vec2 slopeLo = (d0.xy + d1.xy + d2.xy * 0.35) * vShore * (1.0 - 0.75 * wake.a) + wake.gb * 0.5;
    vec3 Rm = reflect(-V, normalize(vec3(-slopeLo.x, 1.0, -slopeLo.y)));
    Rm.y = abs(Rm.y) + 0.02;
    vec4 mir = seaMirror(vWorld, normalize(Rm));
    refl = mix(refl, mir.rgb, mir.a * mix(1.0, 0.45, smoothstep(0.06, 0.24, sigma)) * (1.0 - smoothstep(600.0, 900.0, dist)));
  }

  vec2 suv = gl_FragCoord.xy / uResolution;
  // ---- direct light
  float shade = cloudShade(vWorld);
  vec3 sunE = uSunLight * shade;
  vec3 moonE = uMoonLight * shade;
  // land between this water and the light: an island's shadow lies on the sea
  float land = landShade(vec3(vWorld.x, 0.0, vWorld.z), 0.0);
  // ... and a ship between it and the light: her shadow lies on the water alongside
  land *= shipShade(vWorld);
  if (uSunDir.y > -0.03) sunE *= land; else moonE *= land;
  // the glitter is the light's own image: cloud across the sun or moon takes it away
  float discSun = mix(0.08, 1.0, smoothstep(0.12, 0.75, uDisc.x));
  // (a moon in the daytime sky throws no path on the water that the eye can pick out)
  float discMoon = mix(0.15, 1.0, smoothstep(0.12, 0.75, uDisc.y)) * mix(0.06, 1.0, uNight);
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
  vec3 spec = sunE * discSun * (min(gs, cap) * mix(1.0, 0.35, nearK) + min(gsHi, 46.0) * 0.55 * nearK)
            + moonE * discMoon * (min(gm, cap * 2.0) * mix(1.0, 0.35, nearK) + min(gmHi, 90.0) * 0.55 * nearK);

  // ---- water body: refracted scene through absorbing water, plus light scattered back up
  float sceneZ = linearDepth(texture(uSceneDepth, suv).r);
  float thick0 = sceneZ - vViewZ;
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
  vec3 Ed = skyE + sunE * max(uSunDir.y, 0.0) + moonE * max(uMoonDir.y, 0.0);
  Ed += uFlash.w * vec3(0.7, 0.8, 1.0) * 2.0;
  vec3 body = bed * T + uScatter * Ed * (1.0 - T);
  // churned water is full of air: the bubbles turn the light back before the sea has taken more than its red,
  // so a fresh wake is pale and milky-green under the foam, and stays so after the foam has gone
  float aer = min(wake.a * 1.5, 1.0);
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
  float shoreFoam = 0.0;
  if (thick0 > 0.0 && thick0 < 3.0 && sceneZ < uNearFar.y * 0.5) {
    // swash: thin lines of foam running up the beach, and a bright edge where water meets land
    float lap = 0.5 + 0.5 * sin(thick0 * 7.0 - uTime * 1.4 + (vXZ.x + vXZ.y) * 0.13);
    shoreFoam = smoothstep(0.9, 0.0, thick0) * (0.25 + 0.5 * lap * lap) + smoothstep(0.22, 0.0, thick0) * 0.8;
    shoreFoam *= 0.85;
  }
  float foamAmt = clamp(crestFoam + wake.r + shoreFoam, 0.0, 1.0);
  if (foamAmt > 0.001) {
    vec2 fuv = vXZ * 0.07;
    float t1 = texture(uFoamTex, fuv + vec2(uTime * 0.004, 0.0)).r;
    float t2 = texture(uFoamTex, fuv * 2.63 + vec2(0.37, uTime * 0.007)).g;
    float lace = t1 * 0.6 + t2 * 0.4;
    // Soft-edged film: thick foam is solid, thin foam breaks into lace.
    float cover = smoothstep(1.0 - foamAmt * 1.25, 1.0 - foamAmt * 1.25 + 0.42, lace + foamAmt * 0.35);
    cover *= 1.0 / (1.0 + dist * 0.0006);
    float wrap = clamp(dot(N, Lk) * 0.6 + 0.4, 0.0, 1.0);
    vec3 foamCol = vec3(0.86) * (Ek * wrap + skyE) / PI * (0.72 + 0.28 * lace);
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
}`,io=`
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
}`,ao=`
${gi}
uniform sampler2D uCloudPano, uCloudPanoB;
uniform float uCloudMix;
uniform vec3 uSunDir, uMoonDir;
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
void main() { outColor = vec4(through(uSunDir), through(uMoonDir), 0.0, 1.0); }`,oo=class{renderer;fft;mesh;material;uniforms;foamRT;blank;disc=new B(1,1);discWant=new B(1,1);discRT=ui(1,1,{type:ae,filter:s});discPass=new Q(ao,{uCloudPano:$.uCloudPano,uCloudPanoB:$.uCloudPanoB,uCloudMix:$.uCloudMix,uSunDir:$.uSunDir,uMoonDir:$.uMoonDir});discBuf=new Uint8Array(4);discBusy=!1;discOff=!1;discFirst=!0;frame=0;constructor(e,t,n){this.renderer=e,this.fft=t,this.blank=new j(new Uint8Array([0,0,0,0]),1,1),this.blank.needsUpdate=!0,this.foamRT=ui(512,512,{type:ae,wrap:T,mips:!0,anisotropy:8}),new Q(io).render(e,this.foamRT),e.setRenderTarget(null);let r={uCamPos:$.uCamPos,uTime:$.uTime,uSpacing:{value:$a},uLodBlend:{value:0},uDispScale:{value:1},uDisp:{value:null},uDeriv:{value:null},uLengths:{value:new H(...Wi)},uIntDisp:{value:this.blank},uIntRect:{value:new H(0,0,0,0)},uIntCell:{value:.5},uSunDir:$.uSunDir,uMoonDir:$.uMoonDir,uSunLight:$.uSunLight,uMoonLight:$.uMoonLight,uSceneColor:$.uSceneColor,uSceneDepth:$.uSceneDepth,uDepthNear:$.uDepthNear,uNearAbove:$.uNearAbove,uResolution:$.uResolution,uNearFar:$.uNearFar,uEnvPano:$.uEnvPano,uFog:$.uFog,uFogTint:$.uFogTint,uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG,uFoamTex:{value:this.foamRT.texture},uWakeMap:{value:this.blank},uWakeRect:{value:new H(0,0,0,0)},uWeatherMap:$.uWeatherMap,uCloudShadow:$.uCloudShadow,uDisc:{value:this.disc},uLandShade:$.uLandShade,uLandRect:$.uLandRect,uAbsorb:{value:new I(.42,.085,.055)},uScatter:{value:new I(.0022,.0105,.02)},uWindSpeed:{value:8},uFoamBias:{value:2.6},uRain:{value:0},uNight:$.uNight,uFlash:$.uFlash,uDebug:{value:0},uHullA:{value:[new H,new H,new H,new H]},uHullB:{value:[new H,new H,new H,new H]},uShipShadow:{value:null},uShipShadowMat:{value:new z},uShipShadowInfo:{value:new B(0,0)},uHullTex:{value:null},uHullC:{value:[new H(0,1,0,-1),new H(0,1,0,-1),new H(0,1,0,-1),new H(0,1,0,-1)]}};this.uniforms=r,this.material=new q({glslVersion:y,vertexShader:no,fragmentShader:ro,uniforms:r,defines:n?{DEPTH_REVERSED:1}:{},depthTest:!0,depthWrite:!0}),this.mesh=new R(to(),this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.name=`ocean`}get foamTexture(){return this.foamRT.texture}noShadow=null;setShipShadow(e){let t=this.uniforms,n=e?.map?.depthTexture??null;n&&e?(t.uShipShadow.value=n,t.uShipShadowMat.value.copy(e.matrix),t.uShipShadowInfo.value.set(1,1/e.mapSize.x)):(this.noShadow||(this.noShadow=new u(2,2,he),this.noShadow.compareFunction=this.material.defines.DEPTH_REVERSED?518:515,this.noShadow.minFilter=this.noShadow.magFilter=W),t.uShipShadow.value=this.noShadow,t.uShipShadowInfo.value.set(0,0))}setHulls(e){let t=this.uniforms.uHullA.value,n=this.uniforms.uHullB.value,r=this.uniforms.uHullC.value;for(let i=0;i<4;i++){let a=e[i];if(!a){n[i].set(0,0,0,0);continue}t[i].set(a.x,a.z,Math.sin(a.heading),Math.cos(a.heading)),n[i].set(a.length*.5,a.y,a.roll,a.pitch);let o=a.cls?this.hullRows.get(a.cls):void 0;o?r[i].set(o.h0,o.dh,o.aft,o.row):r[i].set(0,1,0,-1)}}hullRows=new Map;setHullProfiles(e){let t=new Float32Array(192*Math.max(1,e.length));this.hullRows.clear(),e.forEach(({cls:e,sec:n},r)=>{for(let e=0;e<8;e++)for(let i=0;i<24;i++){let a=n.table[e*24+i];a<=0&&e>0&&(a=t[(r*8+e-1)*24+i]),t[(r*8+e)*24+i]=a}this.hullRows.set(e,{row:r*8,h0:n.h0,dh:n.dh,aft:n.aft})});let n=new j(t,24,8*Math.max(1,e.length),d,E);n.minFilter=n.magFilter=s,n.needsUpdate=!0,this.uniforms.uHullTex.value?.dispose(),this.uniforms.uHullTex.value=n}setShoreMap(e,t){}setInteraction(e,t,n){let r=this.uniforms;r.uIntDisp.value=e??this.blank,r.uIntRect.value.copy(t),e||r.uIntRect.value.set(0,0,0,0),r.uIntCell.value=n}readDisc(){this.frame++;let e=this.disc,t=this.discWant;if(e.x+=(t.x-e.x)*.12,e.y+=(t.y-e.y)*.12,this.discBusy||this.discOff||this.frame%4!=0||!$.uCloudPano.value)return;let n=this.renderer,r=n.getRenderTarget();this.discPass.render(n,this.discRT),n.setRenderTarget(r),this.discBusy=!0,n.readRenderTargetPixelsAsync(this.discRT,0,0,1,1,this.discBuf).then(()=>{t.set(this.discBuf[0]/255,this.discBuf[1]/255),this.discFirst&&=(e.copy(t),!1),this.discBusy=!1}).catch(()=>{this.discOff=!0,t.set(1,1)})}update(e){this.readDisc();let t=this.uniforms;t.uDisp.value=this.fft.disp,t.uDeriv.value=this.fft.deriv;let n=Math.max(Math.abs(e.position.y),6),r=Math.log2(n/12),i=Math.max(0,Math.floor(r)),a=r-Math.floor(r);t.uSpacing.value=$a*2**i;let o=r<0?0:Math.min(1,Math.max(0,(a-.55)/.4));t.uLodBlend.value=o*o*(3-2*o)}},so=`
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
`,co=`
${so}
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
}`,lo=`
${so}
uniform float uSlice;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 uvw = vec3(vUv, uSlice);
  outColor = vec4(worleyFbm(uvw, 2.0), worleyFbm(uvw, 4.0), worleyFbm(uvw, 8.0), 1.0);
}`,uo=`
${so}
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
}`,fo=`
precision highp sampler3D;
${gi}
uniform sampler2D uPrev;
uniform sampler3D uNoiseBase;
uniform sampler3D uNoiseDetail;
uniform sampler2D uWeather;
uniform sampler2D uTransLut;
uniform sampler2D uSkyDome;
uniform ivec2 uPhase;
uniform vec2 uSize;
uniform float uBlend;
uniform float uFrame;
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
  vec4 prev = texelFetch(uPrev, px, 0);

  vec2 uv = gl_FragCoord.xy / uSize;
  vec3 rd = domeDir(vec2(uv.x, 0.5 + 0.5 * uv.y));
  rd.y = max(rd.y, 0.0012);
  rd = normalize(rd);
  float camY = clamp(uCam.y, 0.0, uBottom - 50.0);

  float t0 = shellHit(camY, rd.y, uBottom);
  float t1 = shellHit(camY, rd.y, uTop);
  float maxT = min(t1, 95000.0);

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
  float jitter = fract(ign(gl_FragCoord.xy) + uFrame * 0.61803);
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
            vec3 direct = uLightColor * (ms * 0.37 + e1 * phase * 0.85) * wet;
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
  outColor = mix(prev, res, uBlend);
}`,po=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],mo=class{weatherMap;noiseBase;noiseDetail;weatherRT;older;newer;building;pass;frame=0;warm=0;windOffset=new B;noiseOffset=new I;liveWind=new B;liveNoise=new I;coverage=.45;lightColor=new I;secondColor=new I;u={uPrev:{value:null},uNoiseBase:{value:null},uNoiseDetail:{value:null},uWeather:{value:null},uTransLut:{value:null},uSkyDome:$.uSkyDome,uPhase:{value:new B},uSize:{value:new B},uBlend:{value:1},uFrame:{value:0},uCam:{value:new I},uWindOffset:{value:this.windOffset},uNoiseOffset:{value:this.noiseOffset},uLightDir:{value:new I(0,1,0)},uLightColor:{value:this.lightColor},uSecondDir:{value:new I(0,1,0)},uSecondColor:{value:this.secondColor},uCover:{value:.45},uDensity:{value:1},uStorm:{value:0},uRain:{value:0},uBottom:{value:1150},uTop:{value:4e3},uHaze:{value:1},uCirrus:{value:.6},uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG};constructor(e,t){let n=(t,n)=>{let r=new fe(t,t,t,{type:ae,format:m,depthBuffer:!1,minFilter:Se,magFilter:W,generateMipmaps:!0});r.texture.wrapS=r.texture.wrapT=r.texture.wrapR=T;let i={uSlice:{value:0}},a=new Q(n,i);for(let n=0;n<t;n++)i.uSlice.value=(n+.5)/t,r.texture.generateMipmaps=n===0||n===t-1,a.render(e,r,n);return r.texture.generateMipmaps=!0,a.dispose(),r};this.noiseBase=n(128,co),this.noiseDetail=n(32,lo),this.weatherRT=ui(512,512,{type:ae,wrap:T,mips:!0});let r=new Q(uo);r.render(e,this.weatherRT),r.dispose(),this.weatherMap=this.weatherRT.texture;let i=t===`high`?3072:1536,a=t===`high`?960:480,o=()=>ui(i,a,{wrapS:T});this.older=o(),this.newer=o(),this.building=o();for(let t of[this.older,this.newer,this.building])e.setRenderTarget(t),e.setClearColor(0,1),e.clear(!0,!1,!1);e.setRenderTarget(null),this.u.uNoiseBase.value=this.noiseBase.texture,this.u.uNoiseDetail.value=this.noiseDetail.texture,this.u.uWeather.value=this.weatherMap,this.u.uSize.value.set(i,a),this.pass=new Q(fo,this.u,{defines:t===`high`?{HIGH:1}:{}})}get panoramaA(){return this.older.texture}get panoramaB(){return this.newer.texture}mix=1;invalidate(){this.warm=0}lastLight=new I(0,1,0);lastCover=-1;update(e,t,n,r,i){let a=this.u,o=Math.sin(t.windHeading),s=-Math.cos(t.windHeading),c=t.windSpeed*1.6+4;this.liveWind.x-=o*c*r/56e3,this.liveWind.y-=s*c*r/56e3,this.liveNoise.x-=o*c*r*1.15,this.liveNoise.z-=s*c*r*1.15,this.liveNoise.y+=r*1.5,this.coverage=t.cloudCover,a.uCover.value=t.cloudCover,a.uDensity.value=t.cloudDensity*ji(1,1.5,t.storm),a.uStorm.value=t.storm,a.uRain.value=t.rain,a.uBottom.value=ji(1150,700,t.storm),a.uTop.value=ji(3700,7200,t.storm),a.uHaze.value=t.haze,a.uCirrus.value=Ai(.75-t.storm)*(.35+.65*Ai(1.2-t.cloudCover));let l=Ti(t.sunDir.y,t.haze,this.lightColor,2600).multiplyScalar(mi);l.x+l.y+l.z>=t.moonLight.x+t.moonLight.y+t.moonLight.z?(a.uLightDir.value.copy(t.sunDir),a.uSecondDir.value.copy(t.moonDir),this.secondColor.copy(t.moonLight)):(this.secondColor.copy(l),a.uSecondDir.value.copy(t.sunDir),a.uLightDir.value.copy(t.moonDir),this.lightColor.copy(t.moonLight)),a.uLightDir.value.y<.02&&(a.uLightDir.value.y=.02,a.uLightDir.value.normalize()),(this.lastLight.dot(t.sunDir)<.9995||Math.abs(this.lastCover-t.cloudCover)>.12)&&this.invalidate(),this.lastLight.copy(t.sunDir),this.lastCover=t.cloudCover;let u=this.warm<32?16:1;for(let t=0;t<u;t++){let t=this.frame%16;t===0&&(this.windOffset.copy(this.liveWind),this.noiseOffset.copy(this.liveNoise),a.uCam.value.copy(n.position));let r=po[t];if(a.uPhase.value.set(r&3,r>>2),a.uFrame.value=this.frame,a.uBlend.value=this.warm<32?1:.65,a.uPrev.value=this.newer.texture,this.pass.render(e,this.building),this.frame++,this.warm++,t===15){let e=this.older;this.older=this.newer,this.newer=this.building,this.building=e}}this.mix=this.warm<33?1:(this.frame%16+1)/16,$.uCloudPano.value=this.older.texture,$.uCloudPanoB.value=this.newer.texture,$.uCloudMix.value=this.mix}},ho=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,go=`
${gi}
uniform sampler2D uEnvPano;
uniform vec3 uScatter;
uniform vec3 uSunLight;
uniform vec3 uSunDir;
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
  gl_FragColor = vec4(min(col, vec3(500.0)), 1.0);
}`,_o=class{cubeRT;cubeCam;scene=new g;pmrem;target=null;material;interval=24;lastMs=0;constructor(e){this.cubeRT=new ot(96,{type:Ye,generateMipmaps:!1,minFilter:W}),this.cubeCam=new ve(.1,10,this.cubeRT),this.material=new b({vertexShader:ho,fragmentShader:go,side:1,depthTest:!1,depthWrite:!1,uniforms:{uEnvPano:$.uEnvPano,uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG,uScatter:{value:new I(.002,.01,.02)},uSunLight:$.uSunLight,uSunDir:$.uSunDir}});let t=new R(new G(2,2,2),this.material);t.frustumCulled=!1,this.scene.add(t),this.pmrem=new ht(e),this.target=this.pmrem.fromScene(new g,0,.1,10)}get texture(){return this.target.texture}update(e,t,n,r=!1){if(!r&&n>3&&n%this.interval!==0)return!1;let i=performance.now();this.material.uniforms.uScatter.value.copy(t.water.scatter);let a=e.getRenderTarget();return this.cubeCam.update(e,this.scene),this.target=this.pmrem.fromCubemap(this.cubeRT.texture,this.target??void 0),e.setRenderTarget(a),this.lastMs=performance.now()-i,!0}},vo={low:{maxPixelRatio:1,msaa:0,shadowSize:1024,clouds:`low`,seaAniso:4},medium:{maxPixelRatio:1.25,msaa:2,shadowSize:2048,clouds:`low`,seaAniso:8},high:{maxPixelRatio:1.5,msaa:4,shadowSize:2048,clouds:`high`,seaAniso:8},ultra:{maxPixelRatio:2,msaa:4,shadowSize:4096,clouds:`high`,seaAniso:8}},yo=`
${ca}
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
}`,bo=`
uniform sampler2D uDepthNear;
out vec4 outColor;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int w = textureSize(uDepthNear, 0).x;
  int x0 = max((p.x - 1) * 32, 0), x1 = min((p.x + 2) * 32, w);
  float d = 1e9;
  for (int x = x0; x < x1; x++) d = min(d, texelFetch(uDepthNear, ivec2(x, p.y), 0).r);
  outColor = vec4(d, 0.0, 0.0, 1.0);
}`,xo=`
uniform sampler2D uBands;
out vec4 outColor;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int h = textureSize(uBands, 0).y;
  float d = 1e9;
  for (int y = p.y; y < h; y++) d = min(d, texelFetch(uBands, ivec2(p.x, y), 0).r);
  outColor = vec4(d, 0.0, 0.0, 1.0);
}`,So=class{renderer;camera;world=new g;water=new g;env=new ia;atmosphere;sky;clouds;probe;landShade=null;fft;ocean;post;keyLight;fillLight;reversedDepth;quality;sceneRT;depthNearRT;nearBandRT;nearAboveRT;depthNearPass;nearBandPass;nearAbovePass;depthNearU={uRayY:{value:new I},uEyeSea:{value:new B}};nearBandU={uDepthNear:$.uDepthNear};nearAboveU={uBands:{value:null}};width=1;height=1;shadowFocus=new I;shadowRange=70;frame=0;tmpV=new I;sunUv=new B;onBeforeWorld=null;cpuMs=0;constructor(e,r){this.quality=r,this.renderer=new ai({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,reversedDepthBuffer:!0});let i=this.renderer;i.autoClear=!1,i.toneMapping=0,i.outputColorSpace=Me,i.shadowMap.enabled=!0,i.shadowMap.type=1,i.info.autoReset=!1,this.reversedDepth=!!i.capabilities.reversedDepthBuffer,this.camera=new t(50,1,.3,2e5),this.camera.position.set(0,8,30),$.uNearFar.value.set(this.camera.near,this.camera.far),this.atmosphere=new Ei,this.sky=new ga(this.reversedDepth),this.clouds=new mo(i,r.clouds),this.probe=new _o(i),this.fft=new Ba(i,r.seaAniso),this.ocean=new oo(i,this.fft,this.reversedDepth),this.post=new ja(this.reversedDepth),this.depthNearPass=new Q(yo,{uSceneDepth:$.uSceneDepth,uNearFar:$.uNearFar,uResolution:$.uResolution,...this.depthNearU},{defines:this.reversedDepth?{DEPTH_REVERSED:1}:{}}),this.nearBandPass=new Q(bo,this.nearBandU),this.nearAbovePass=new Q(xo,this.nearAboveU),this.world.add(this.sky.mesh),this.water.add(this.ocean.mesh),this.keyLight=new c(16777215,1),this.keyLight.castShadow=!0;let a=this.keyLight.shadow;a.mapSize.set(r.shadowSize,r.shadowSize),a.bias=-4e-4,a.normalBias=.05,a.radius=2,this.world.add(this.keyLight,this.keyLight.target),this.fillLight=new n(16777215,3359829,0),this.world.add(this.fillLight),this.world.environment=this.probe.texture,this.world.environmentIntensity=3,$.uSkyDome.value=this.atmosphere.skyDome.texture,$.uEnvPano.value=this.sky.envPano.texture,$.uWeatherMap.value=this.clouds.weatherMap,this.resize()}setWorld(e){this.landShade?.dispose(),this.landShade=new Ya(e)}resize(){let e=this.renderer.domElement,t=Math.min(window.devicePixelRatio||1,this.quality.maxPixelRatio),n=e.clientWidth||window.innerWidth,r=e.clientHeight||window.innerHeight,i=Math.max(2,Math.round(n*t)),a=Math.max(2,Math.round(r*t));if(i===this.width&&a===this.height&&this.sceneRT)return;this.width=i,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(i,a,!1),this.camera.aspect=i/a,this.camera.updateProjectionMatrix(),this.sceneRT?.dispose();let o=new u(i,a,E);this.sceneRT=new me(i,a,{type:Ye,format:m,colorSpace:``,minFilter:W,magFilter:W,depthBuffer:!0,stencilBuffer:!1,depthTexture:o,samples:Math.max(2,this.quality.msaa)}),$.uResolution.value.set(i,a),$.uSceneColor.value=this.sceneRT.texture,$.uSceneDepth.value=o,this.depthNearRT?.dispose(),this.nearBandRT?.dispose(),this.nearAboveRT?.dispose();let c=Math.ceil(i/8),l=Math.ceil(a/8),f={type:E,format:d,filter:s};this.depthNearRT=ui(c,l,f),this.nearBandRT=ui(Math.ceil(c/32),l,f),this.nearAboveRT=ui(Math.ceil(c/32),l,f),$.uDepthNear.value=this.depthNearRT.texture,this.nearAboveU.uBands.value=this.nearBandRT.texture,$.uNearAbove.value=this.nearAboveRT.texture,this.post.resize(i,a)}syncEnv(){let e=this.env,t=this.camera;$.uTime.value=e.time,$.uCamPos.value.copy(t.position),$.uSunDir.value.copy(e.sunDir),$.uMoonDir.value.copy(e.moonDir),$.uSunLight.value.copy(e.sunLight),$.uMoonLight.value.copy(e.moonLight),$.uKeyDir.value.copy(e.keyDir),$.uKeyLight.value.copy(e.keyLight),$.uNight.value=e.night,$.uAtmMie.value=e.haze,$.uExposure.value=e.exposure,$.uNearFar.value.set(t.near,t.far);let n=Math.sin(e.windHeading),r=-Math.cos(e.windHeading);$.uWind.value.set(n,r,e.windSpeed,e.time);let i=46e3/(.55+e.haze*.3+e.rain*6+e.storm*2.5);$.uFog.value.set(3.2/i,e.fog+e.rain*.22,0,0),$.uFlash.value.set(e.flashDir.x,e.flashDir.y,e.flashDir.z,e.flash*(.82/e.exposure)**.86),$.uCloudShadow.value.x=Ai(.92*(1-e.night*.3)),$.uCloudShadow.value.y=this.clouds.coverage,$.uCloudShadow.value.z=this.clouds.windOffset.x,$.uCloudShadow.value.w=this.clouds.windOffset.y;let a=e.keyLight,o=Math.max(a.x,a.y,a.z,1e-6);this.keyLight.color.setRGB(a.x/o,a.y/o,a.z/o),this.keyLight.intensity=o*e.directOcclusion;let s=this.ocean.uniforms;s.uAbsorb.value.copy(e.water.absorb),$.uSeaVeil.value.set(Math.min(e.water.absorb.x,e.water.absorb.y,e.water.absorb.z),.6+.24*e.sea.wind*e.sea.scale,0,0),s.uScatter.value.copy(e.water.scatter),s.uWindSpeed.value=e.sea.wind,s.uRain.value=e.rain,s.uFoamBias.value=2.3+.55*Mi(5,19,e.sea.wind)}updateShadowFrustum(){let e=this.keyLight,t=e.shadow.camera,n=$.shadowTight.value,r=n>0?Math.min(this.shadowRange,n):this.shadowRange,i=e.shadow.mapSize.x,a=this.env.keyDir,o=2*r/i,s=this.tmpV.copy(this.shadowFocus),c=Math.abs(a.y)>.99?new I(1,0,0):new I(0,1,0),l=new I().crossVectors(c,a).normalize(),u=new I().crossVectors(a,l),d=Math.round(s.dot(l)/o)*o,f=Math.round(s.dot(u)/o)*o,p=s.dot(a),m=new I().addScaledVector(l,d).addScaledVector(u,f).addScaledVector(a,p);e.target.position.copy(m);let h=r*2.5+90;e.position.copy(m).addScaledVector(a,h),t.left=-r,t.right=r,t.top=r,t.bottom=-r,t.near=1,t.far=h*2,e.shadow.bias=-.02/(h*2),e.shadow.normalBias=Math.min(.06,Math.max(.012,o*1.6)),t.updateProjectionMatrix(),e.target.updateMatrixWorld(),e.updateMatrixWorld()}render(e){let t=performance.now(),n=this.renderer,r=this.env,i=this.camera;this.frame++,n.info.reset(),r.dt=e,r.updateAstronomy(),i.updateMatrixWorld(),this.atmosphere.update(n,{sunDir:r.sunDir,moonDir:r.moonDir,moonIrradiance:r.moonIrradiance,haze:r.haze,cameraAltitude:i.position.y}),r.sunLight.copy(this.atmosphere.sunLight),r.moonLight.copy(this.atmosphere.moonLight),r.updateLighting(),this.syncEnv(),this.landShade?.update(n,r.sunDir.y>-.03?r.sunDir:r.moonDir),this.clouds.update(n,r,i,e);{let e=$.uFlash.value.w;$.uFlash.value.w=0,this.sky.update(n,r,i),this.probe.update(n,r,this.frame),$.uFlash.value.w=e}this.fft.update(n,r.time,e,r.sea),this.ocean.update(i),this.updateShadowFrustum(),this.onBeforeWorld&&this.onBeforeWorld(this),n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!1),n.render(this.world,i);{let e=i.matrixWorld.elements,t=i.projectionMatrix.elements;this.depthNearU.uRayY.value.set(e[1]/t[0],e[5]/t[5],-e[9]),this.depthNearU.uEyeSea.value.set(i.position.y,-($.uSeaVeil.value.y+.5))}this.depthNearPass.render(n,this.depthNearRT),this.nearBandPass.render(n,this.nearBandRT),this.nearAbovePass.render(n,this.nearAboveRT),this.ocean.setShipShadow(this.keyLight.castShadow?this.keyLight.shadow:null),n.setRenderTarget(this.sceneRT),n.render(this.water,i);let a=this.tmpV.copy(r.sunDir).multiplyScalar(1e5).add(i.position).project(i);this.sunUv.set(a.x*.5+.5,a.y*.5+.5);let o=this.tmpV.set(0,0,-1).applyQuaternion(i.quaternion).dot(r.sunDir),s=1-Mi(.25,.75,r.sunDir.y),c=Ai(o*2.2)*Mi(-.06,.03,r.sunDir.y)*(.35+.65*s)*(1-r.storm*.7);this.post.render(n,this.sceneRT.texture,r.exposure,this.sunUv,c),n.setRenderTarget(null),this.cpuMs=performance.now()-t}},Co=`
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
`,wo=`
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
}`,To=`
uniform sampler2D uMap;
varying float vD;
varying vec2 vUv2;
void main() {
  #ifdef CUTOUT
    if (texture2D(uMap, vUv2).a < 0.45) discard;
  #endif
  gl_FragColor = vec4(vD, 0.0, 0.0, 1.0);
}`,Eo=1-16e-9,Do=1-12e-7,Oo=4,ko=class{scene=new g;cam;reversed;front;back;frontInfo={mat:new z,eye:new I,light:new I(0,1,0),far:1400};backInfo={mat:new z,eye:new I,light:new I(0,1,0),far:1400};u={uEye:{value:new I},uToLight:{value:new I(0,1,0)},uFar:{value:1400}};plain;cut=new Map;focus=new I;radius=0;dirty=!0;have=!1;lastLight=new I(0,1,0);job=null;bias=new z().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);hidden=[];strength=1;size;constructor(e,t=2048){this.size=t;let n=e.extensions.has(`EXT_color_buffer_float`),r=()=>new me(t,t,{type:n?E:Ye,format:d,colorSpace:``,minFilter:s,magFilter:s,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});this.front=r(),this.back=r(),this.reversed=!!e.capabilities.reversedDepthBuffer;let i=new pe;i._reversedDepth=this.reversed,i.updateProjectionMatrix=()=>{},i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,this.cam=i,this.plain=new b({vertexShader:wo,fragmentShader:To,uniforms:{...this.u,uMap:{value:null}},side:2}),this.scene.matrixAutoUpdate=!1,$.uGroundShade.value=this.front.texture}material(e){if(!e)return this.plain;let t=this.cut.get(e);return t||(t=new b({vertexShader:wo,fragmentShader:To,uniforms:{...this.u,uMap:{value:e}},defines:{CUTOUT:1},side:2}),this.cut.set(e,t)),t}setFocus(e,t,n,r){r===this.radius&&Math.abs(e-this.focus.x)<.01&&Math.abs(n-this.focus.z)<.01||(this.focus.set(e,t,n),this.radius=r,this.dirty=!0)}setFade(e,t,n){$.uGroundC.value.z=e,$.uGroundC.value.w=t,$.uGroundB.value.w=n}invalidate(){this.dirty=!0}get covers(){return{x:this.focus.x,z:this.focus.z,r:this.radius}}shareOut(e){let t=[],n=e=>{if(!e.visible)return;let r=e;if(r.isMesh){let e=r.isInstancedMesh?r.count:1;if(e>0){let n=r.geometry;t.push({mesh:r,cost:e*((n.index?n.index.count:n.attributes.position.count)/3)})}}for(let t of e.children)n(t)};n(this.scene),t.sort((e,t)=>t.cost-e.cost);let r=Array.from({length:e},()=>[]),i=Array(e).fill(0);for(let n of t){let t=0;for(let n=1;n<e;n++)i[n]<i[t]&&(t=n);r[t].push(n.mesh),i[t]+=n.cost}return r}lay(e,t){let n=this.radius,r=1400,i=2*n/this.size,a=Math.round(this.focus.x/i)*i,o=this.focus.y,s=Math.round(this.focus.z/i)*i,c=Math.max(e.y,.04),l=-e.x/c,u=-e.z/c,d=r*.5+(a*e.x+o*e.y+s*e.z),f=this.reversed?1/r:-2/r,p=this.reversed?1-d/r:2*d/r-1;this.cam.projectionMatrix.set(1/n,l/n,0,-(a+o*l)/n,0,u/n,1/n,-(s+o*u)/n,e.x*f,e.y*f,e.z*f,p,0,0,0,1),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),t.eye.set(a,o,s).addScaledVector(e,r*.5),t.light.copy(e),t.far=r,t.mat.copy(this.cam.projectionMatrix).premultiply(this.bias)}render(e,t){let n=this.radius>0?Pe.smoothstep(t.y,.045,.12):0;$.uGroundC.value.x=this.have?n*this.strength:0,$.uGroundC.value.y=this.size;let r=this.lastLight.dot(t);if(this.lastLight.copy(t),n<=0){this.job=null,this.have=!1;return}if(this.job&&this.dirty&&(this.job=null),!this.job){if(this.have&&!this.dirty&&this.frontInfo.light.dot(t)>Eo)return;this.dirty=!1;let e=this.backInfo;this.lay(t,e),this.job={shares:this.shareOut(!this.have||r<Do?1:Oo),at:0}}let i=this.job,a=this.backInfo;this.u.uEye.value.copy(a.eye),this.u.uToLight.value.copy(a.light),this.u.uFar.value=a.far;let o=e.getRenderTarget(),s=e.getClearColor(new U),c=e.getClearAlpha();e.setRenderTarget(this.back),i.at===0&&(e.setClearColor(16777215,1),e.clear(!0,!0,!1));let l=new Set(i.shares[i.at]),u=this.hidden;u.length=0,this.scene.traverseVisible(e=>{e.isMesh&&!l.has(e)&&u.push(e)});for(let e of u)e.visible=!1;e.render(this.scene,this.cam);for(let e of u)e.visible=!0;if(e.setRenderTarget(o),e.setClearColor(s,c),++i.at<i.shares.length)return;this.job=null;let d=this.front;this.front=this.back,this.back=d;let f=this.frontInfo;this.frontInfo=this.backInfo,this.backInfo=f;let p=this.frontInfo;$.uGroundShade.value=this.front.texture,$.uGroundMat.value.copy(p.mat),$.uGroundA.value.set(p.eye.x,p.eye.y,p.eye.z,p.far),$.uGroundB.value.x=p.light.x,$.uGroundB.value.y=p.light.y,$.uGroundB.value.z=p.light.z,this.have||(this.have=!0,$.uGroundC.value.x=n*this.strength)}},Ao={nearA:105,nearB:175,farA:3e3,farB:4200},jo={uFolRange:{value:new H(Ao.nearA,Ao.nearB,Ao.farA,Ao.farB)}};function Mo(e){let t=Math.min(4,Math.max(1,Math.tan(50*Math.PI/360)/Math.tan(Math.max(5,e)*Math.PI/360))),n=t*(globalThis.__treeFar??1),r=jo.uFolRange.value.set(Ao.nearA*t,Ao.nearB*t,Ao.farA*n,Ao.farB*n);return{nearA:r.x,nearB:r.y,farA:r.z,farB:r.w}}var No=`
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
`,Po=`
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
`,Fo=`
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
`,Io=`
{
  float folD = vFolT.z, folI = folDither(gl_FragCoord.xy);
  float folNear = smoothstep(uFolRange.x, uFolRange.y, folD);
  #ifdef FOL_CARD
    if (folI >= folNear || folI >= 1.0 - smoothstep(uFolRange.z, uFolRange.w, folD)) discard;
  #else
    if (folI < folNear) discard;
  #endif
}
`,Lo=`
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
`;function Ro(e,t,n,r=1){Object.assign(e.uniforms,jo,{uFolCrown:{value:new H(n.crown.cy,n.crown.ry,n.crown.rx,n.density)},uFolLook:{value:new H(n.shelter,r,0,0)},uSunLight:$.uSunLight,uMoonLight:$.uMoonLight,uSunDir:$.uSunDir,uMoonDir:$.uMoonDir}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+No).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Po);let i=t===`leaf`?`#define FOL_LEAF
`:t===`card`?`#define FOL_CARD
`:`#define FOL_WOOD
`,a=e.fragmentShader,o=`vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;`;a.includes(o)?(a=a.replace(`#include <common>`,`#include <common>
`+i+Fo).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
`+Io).replace(`#include <lights_fragment_begin>`,``).replace(`#include <lights_fragment_maps>`,``).replace(`#include <lights_fragment_end>`,``).replace(`#include <aomap_fragment>`,``).replace(o,Lo),e.fragmentShader=a):console.warn(`[foliage] the light sum was not found: trees keep the stock lighting`)}var zo=[`sand`,`grass`,`forest`,`rock`,`darkrock`,`snow`,`mud`,`cliff`],Bo={sand:0,grass:1,forest:2,rock:3,darkrock:4,snow:5,mud:6,cliff:7},Vo=`/vaelen/assets/tex/terrain/`,Ho=[384,192,96,48],Uo={tropic:{ground:Bo.grass,rock:Bo.cliff,sandTint:[1.2,1.12,.98],groundTint:[.22,.47,.13],dryTint:[.56,.57,.27],rockTint:[2.5,2.25,1.9],forestTint:[.36,.62,.3],snowLine:9999,beachTop:2.7},temperate:{ground:Bo.grass,rock:Bo.rock,sandTint:[1,.95,.85],groundTint:[.24,.48,.15],dryTint:[.52,.58,.27],rockTint:[1.5,1.42,1.28],forestTint:[.34,.54,.3],snowLine:9999,beachTop:2.2},corsair:{ground:Bo.grass,rock:Bo.cliff,sandTint:[1.08,1,.86],groundTint:[.62,.8,.28],dryTint:[1.12,1,.5],rockTint:[2.35,2.05,1.62],forestTint:[.66,.8,.46],snowLine:9999,beachTop:2.5},volcanic:{ground:Bo.darkrock,rock:Bo.darkrock,sandTint:[.2,.19,.2],groundTint:[.42,.4,.4],dryTint:[.42,.4,.4],rockTint:[.4,.37,.37],forestTint:[.45,.5,.36],snowLine:9999,beachTop:2},frost:{ground:Bo.grass,rock:Bo.rock,sandTint:[.52,.52,.55],groundTint:[.46,.6,.34],dryTint:[.7,.68,.46],rockTint:[.95,.98,1.06],forestTint:[.5,.6,.5],snowLine:9,beachTop:1.6},mist:{ground:Bo.mud,rock:Bo.rock,sandTint:[.6,.6,.56],groundTint:[.62,.72,.58],dryTint:[.62,.72,.58],rockTint:[.8,.86,.86],forestTint:[.42,.56,.44],snowLine:9999,beachTop:1.8},maw:{ground:Bo.darkrock,rock:Bo.darkrock,sandTint:[.14,.14,.16],groundTint:[.25,.25,.28],dryTint:[.25,.25,.28],rockTint:[.26,.26,.3],forestTint:[.3,.3,.3],snowLine:9999,beachTop:1.2}},Wo={tropic:10,temperate:11,corsair:9,volcanic:4,frost:14,mist:8,maw:0},Go=`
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
}`,Ko=`
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
${la}
${Ja}
${Co}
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
  vec3 sand = colAtDrowned(${Bo.sand}.0, uvN, uvF, farMix, drown) * uSandTint;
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
    if (wood > 0.01) alb = mix(alb, mix(colAt(${Bo.forest}.0, uvN, uvF, farMix) * uForestTint, uForestTint * vec3(0.072, 0.1, 0.05) * (0.75 + 0.5 * vary) * (0.85 + 0.3 * patchy), canopy), wood);
    // town ground: trodden earth and sand, paler where feet and carts have packed it
    if (clearW > 0.01) {
      vec3 earth = mix(colAt(${Bo.mud}.0, uvN * 1.3, uvF, farMix) * vec3(1.9, 1.62, 1.22), sand * 0.86, 0.45 + 0.3 * patchy);
      alb = mix(alb, earth, clamp(clearW * 0.9, 0.0, 1.0));
    }
    alb = mix(alb, sand, beachW);
  }
  float rough = 0.92;
  float detailLayer = mix(uGround, ${Bo.sand}.0, step(0.5, beachW));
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
    vec3 sn = colAtDrowned(${Bo.snow}.0, uvN, uvF, farMix, drown) * vec3(0.93, 0.96, 1.02);
    alb = mix(alb, sn, snowW);
    rough = mix(rough, 0.55, snowW);
    detailLayer = mix(detailLayer, ${Bo.snow}.0, step(0.5, snowW));
  }

  // ---- detail normal
  vec2 duv = rockW > 0.5 ? uvSide / 7.0 : uvN;
  vec3 dn = layerAt(uDetailArr, vec3(duv, detailLayer), dFdx(duv), dFdy(duv), drown).xyz;
  vec2 dxy = (dn.xy * 2.0 - 1.0) * (1.0 - farMix * 0.75) * 0.9;
  rough *= 0.75 + 0.5 * dn.z;
  vec3 T = normalize(vec3(1.0, 0.0, 0.0) - N * N.x);
  vec3 B = cross(N, T);
  vec3 Nd = normalize(N + T * dxy.x + B * dxy.y);

  // ---- the waterline: wet sand is darker and shinier
  float wet = (1.0 - smoothstep(0.0, 0.55 + uWet * 2.0, h)) * smoothstep(-0.9, -0.15, h) + uWet * 0.4;
  alb *= mix(1.0, 0.76, clamp(wet, 0.0, 1.0));
  rough = mix(rough, 0.25, clamp(wet, 0.0, 1.0));
  // below the water: seabed
  float under = step(h, 0.0);
  float depth = max(-h, 0.0);

  // ---- light
  float shade = cloudShade(vWorld);
  vec3 V = normalize(uCamPos - vWorld);
  vec3 Lk = uSunDir.y > -0.03 ? uSunDir : uMoonDir;
  // hills throw real shadows across the land and the shallows
  vec3 Ek = (uSunDir.y > -0.03 ? uSunLight : uMoonLight) * shade * landShade(vWorld, 5.0) * groundShade(vWorld, 0.3);
  // self-shadow hint: slopes facing away darken a little more than Lambert (stands in for cast shadow)
  float nl = max(dot(Nd, Lk), 0.0);
  float nlGeo = clamp(dot(N, Lk) * 4.0 + 0.6, 0.0, 1.0);
  vec3 direct = Ek * nl * nlGeo;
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
  vec3 col = alb * (direct + skyE * ao) / PI;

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
}`;async function qo(e,t){let n=await fetch(e),r=await createImageBitmap(await n.blob()),i=new OffscreenCanvas(t,t).getContext(`2d`,{willReadFrequently:!0});return i.drawImage(r,0,0,t,t),i.getImageData(0,0,t,t).data}function Jo(e){let t=e+1,n=new Float32Array(t*t*3);for(let r=0;r<t;r++)for(let i=0;i<t;i++){let a=(r*t+i)*3;n[a]=i/e-.5,n[a+1]=0,n[a+2]=r/e-.5}let r=new Uint32Array(e*e*6),i=0;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let e=n*t+a,o=e+1,s=e+t,c=s+1;r[i++]=e,r[i++]=s,r[i++]=c,r[i++]=e,r[i++]=c,r[i++]=o}let a=new De;return a.setAttribute(`position`,new de(n,3)),a.setIndex(new de(r,1)),a.boundingSphere=new re(new I,1e7),a}var Yo=class e{group=new A;items=[];grids;frustum=new f;pv=new z;shoreMap;constructor(){this.grids=Ho.map(Jo),this.group.name=`terrain`}static async create(t,n,r){let i=new e,a=1024,o=new Uint8Array(a*a*4*zo.length),s=new Uint8Array(a*a*4*zo.length),c=0;await Promise.all(zo.map(async(e,t)=>{let[n,i,l]=await Promise.all([qo(`${Vo}${e}_color.jpg`,a),qo(`${Vo}${e}_normal.jpg`,a),qo(`${Vo}${e}_rough.jpg`,a)]);o.set(n,t*a*a*4);let u=t*a*a*4;for(let e=0;e<a*a;e++)s[u+e*4]=i[e*4],s[u+e*4+1]=i[e*4+1],s[u+e*4+2]=l[e*4],s[u+e*4+3]=255;r?.(++c/zo.length*.7)}));let l=(e,t)=>{let n=new We(e,a,a,zo.length);return n.format=m,n.type=ae,n.colorSpace=t?D:``,n.wrapS=n.wrapT=T,n.minFilter=Se,n.magFilter=W,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n},u=l(o,!0),f=l(s,!1);i.shoreMap=new j(t.shore,t.shoreSize,t.shoreSize,d,ae),i.shoreMap.minFilter=i.shoreMap.magFilter=W,i.shoreMap.wrapS=i.shoreMap.wrapT=ge,i.shoreMap.needsUpdate=!0;for(let e of t.islands){let t=e.n,r=new j(e.heights,t,t,d,E);r.minFilter=r.magFilter=W,r.needsUpdate=!0;let a=new Uint8Array(t*t*4),o=e.heights,s=e.cell;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=Math.max(n-1,0),i=Math.min(n+1,t-1),c=Math.max(e-1,0),l=Math.min(e+1,t-1),u=(o[e*t+i]-o[e*t+r])/((i-r)*s),d=(o[l*t+n]-o[c*t+n])/((l-c)*s),f=1/Math.sqrt(u*u+1+d*d),p=(e*t+n)*4;a[p]=(-u*f*.5+.5)*255,a[p+1]=(f*.5+.5)*255,a[p+2]=(-d*f*.5+.5)*255,a[p+3]=255}let c=new j(a,t,t,m,ae);c.minFilter=c.magFilter=W,c.needsUpdate=!0;let l=new j(e.mask,t,t,m,ae);l.minFilter=l.magFilter=W,l.needsUpdate=!0;let p=Uo[e.biome],h=e.half*2,g=new q({glslVersion:y,vertexShader:Go,fragmentShader:Ko,uniforms:{uHeight:{value:r},uNormalMap:{value:c},uMask:{value:l},uRect:{value:new H(e.x,e.z,h,t)},uMorph:{value:new H(Ho[1],0,0,0)},uColorArr:{value:u},uDetailArr:{value:f},uCaustic:{value:n},uWeatherMap:$.uWeatherMap,uCloudShadow:$.uCloudShadow,uCamPos:$.uCamPos,uSunDir:$.uSunDir,uMoonDir:$.uMoonDir,uSunLight:$.uSunLight,uMoonLight:$.uMoonLight,uTime:$.uTime,uFlash:$.uFlash,uEnvPano:$.uEnvPano,uFog:$.uFog,uFogTint:$.uFogTint,uAtmMie:$.uAtmMie,uAtmMieG:$.uAtmMieG,uGround:{value:p.ground},uRockLayer:{value:p.rock},uSnowLine:{value:p.snowLine},uBeachTop:{value:p.beachTop},uSandTint:{value:new I(...p.sandTint)},uGroundTint:{value:new I(...p.groundTint)},uDryTint:{value:new I(...p.dryTint)},uTurf:{value:+(p.ground===Bo.grass)},uRockTint:{value:new I(...p.rockTint)},uForestTint:{value:new I(...p.forestTint)},uFolRange:jo.uFolRange,uCanopyH:{value:Wo[e.biome]},uExposure:$.uExposure,uWet:$.uWet,uSeaVeil:$.uSeaVeil,uLandShade:$.uLandShade,uLandRect:$.uLandRect,uGroundShade:$.uGroundShade,uGroundMat:$.uGroundMat,uGroundA:$.uGroundA,uGroundB:$.uGroundB,uGroundC:$.uGroundC}}),_=new R(i.grids[1],g);_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.name=`island:`+e.id,i.group.add(_),i.items.push({island:e,mesh:_,size:h,sphere:new re(new I(e.x,e.maxH*.3,e.z),e.half*1.45+e.maxH)})}return r?.(1),i}update(e){this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.pv);let t=e.position;for(let e of this.items){let n=this.frustum.intersectsSphere(e.sphere);if(e.mesh.visible=n,!n)continue;let r=Math.max(0,Math.hypot(t.x-e.island.x,t.z-e.island.z)-e.island.R*.9),i=Math.max(e.island.cell,r*.011),a=0;for(;a<Ho.length-1&&e.size/Ho[a+1]<=i;)a++;a===0&&e.island.n<260&&(a=1),e.mesh.geometry=this.grids[a];let o=a<Ho.length-1?e.size/Ho[a+1]:0;e.mesh.material.uniforms.uMorph.value.set(Ho[a],o>e.island.cell?o/.011:0,r,0)}}};async function Xo(e){let t=document.getElementById(`view`),n=(t,n)=>e.has(t)?parseFloat(e.get(t)):n,r=new So(t,vo[e.get(`q`)??`high`]??vo.high),i=r.env;i.hour=n(`hour`,9.5),i.day=n(`day`,4),i.cloudCover=n(`cover`,.45),i.cloudDensity=n(`density`,1),i.storm=n(`storm`,0),i.rain=n(`rain`,0),i.fog=n(`fog`,0),i.haze=n(`haze`,2),i.windSpeed=n(`wind`,8),i.windHeading=n(`windh`,35)*Oi,i.sea.wind=i.windSpeed,i.sea.windHeading=i.windHeading,i.sea.swellScale=n(`swell`,.45),i.sea.chop=n(`chop`,1),i.sea.scale=n(`scale`,1),r.ocean.uniforms.uDebug.value=n(`debug`,0);let a=n(`timescale`,0),o=r.camera;o.fov=n(`fov`,50),o.updateProjectionMatrix();let s=(e.get(`cam`)??`0,7,0,0,-4`).split(`,`).map(Number),c=(s[3]??0)*Oi,l=(s[4]??0)*Oi;o.position.set(s[0]??0,s[1]??7,s[2]??0);let u=()=>{o.rotation.set(l,-c,0,`YXZ`)};u();let d=new Set;addEventListener(`keydown`,e=>d.add(e.code)),addEventListener(`keyup`,e=>d.delete(e.code));let f=!1;t.addEventListener(`mousedown`,()=>f=!0),addEventListener(`mouseup`,()=>f=!1),addEventListener(`mousemove`,e=>{f&&(c+=e.movementX*.0035,l=Math.max(-1.5,Math.min(1.5,l-e.movementY*.0035)),u())}),addEventListener(`resize`,()=>r.resize());let p=null;if(e.has(`world`)){let e=await Ha.load();p=await Yo.create(e,r.ocean.foamTexture),r.world.add(p.group),r.setWorld(e),window.__world=e}if(e.has(`props`)){let e=new Ke({color:12169892,roughness:.8});for(let t=0;t<6;t++){let n=new R(new G(6,14,6),e);n.position.set(-40+t*40,3,-60-t*120),n.castShadow=n.receiveShadow=!0,r.world.add(n)}let t=new R(new ye(260,40,64),new Ke({color:14207392,roughness:.95}));t.position.set(260,-32,-340),t.receiveShadow=!0,r.world.add(t)}let m=performance.now(),h=0,g=[];function _(e){let t=Math.min(.1,(e-m)/1e3);m=e,g.push(t*1e3),g.length>120&&g.shift(),i.time+=t,i.hour=(i.hour+t*a/3600+24)%24;let n=(d.has(`ShiftLeft`)?120:20)*t,s=new I(0,0,-1).applyQuaternion(o.quaternion),c=new I(1,0,0).applyQuaternion(o.quaternion);d.has(`KeyW`)&&o.position.addScaledVector(s,n),d.has(`KeyS`)&&o.position.addScaledVector(s,-n),d.has(`KeyD`)&&o.position.addScaledVector(c,n),d.has(`KeyA`)&&o.position.addScaledVector(c,-n),d.has(`KeyE`)&&(o.position.y+=n),d.has(`KeyQ`)&&(o.position.y-=n),r.shadowFocus.copy(o.position).addScaledVector(s,40),p?.update(o),r.render(t),h++,h===40&&(window.__ready=!0),requestAnimationFrame(_)}requestAnimationFrame(_),window.__engine=r,window.__stats=()=>{let e=[...g].sort((e,t)=>e-t);return{frames:h,ms50:+e[Math.floor(e.length*.5)]?.toFixed(2),ms95:+e[Math.floor(e.length*.95)]?.toFixed(2),cpuMs:+r.cpuMs.toFixed(2),calls:r.renderer.info.render.calls,tris:r.renderer.info.render.triangles,size:[r.width,r.height],reversedDepth:r.reversedDepth,probeMs:+r.probe.lastMs.toFixed(2)}}}var Zo=`modulepreload`,Qo=function(e){return`/vaelen/`+e},$o={},es=function(e){return e.pathname.endsWith(`.css`)},ts=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ns=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Qo(t,n);let r=s(t),i=es(r);return ts($o,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Zo,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rs=new URLSearchParams(location.search);async function is(){if(rs.has(`sandbox`)){await Xo(rs);return}let{startGame:e}=await ns(async()=>{let{startGame:e}=await import(`./boot-RloPkHl2.js`);return{startGame:e}},__vite__mapDeps([0,1,2]));await e(rs)}is().catch(e=>{console.error(e);let t=document.createElement(`pre`);t.style.cssText=`position:fixed;inset:0;margin:0;padding:24px;color:#f88;background:#100;font:13px/1.5 monospace;white-space:pre-wrap;z-index:99`,t.textContent=`Vaelen failed to start:

`+(e?.stack||e),document.body.appendChild(t)});export{Pi as A,Q as B,ta as C,Ii as D,Di as E,ji as F,ui as H,Ni as I,Mi as L,zi as M,Ri as N,ki as O,Bi as P,Vi as R,na as S,Oi as T,Y as U,pi as V,qi as _,Mo as a,Xi as b,So as c,Ha as d,la as f,Wi as g,Gi as h,Ro as i,Li as j,Ai as k,vo as l,$ as m,Yo as n,Co as o,ca as p,Ao as r,ko as s,ns as t,Ja as u,Ki as v,Hi as w,Qi as x,Ji as y,Fi as z};
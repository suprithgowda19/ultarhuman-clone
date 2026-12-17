;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="9f9c4fac-10ef-3984-6f37-3d03bd7da621")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,767558,a=>{"use strict";var b=a.i(843476),c=a.i(271645),d=a.i(356413);let e=500,f=500,g={cx:250,cy:250,r:182},h={lumBins:[0,.02,.05,.1,.16,.24,.34,.46,.6,.8,1.01],std:[[.008082057349383831,.014300026930868626,.017509615048766136,.023309284821152687,.028288643807172775,.03386358916759491,.03786562755703926,.040631577372550964,.03871649503707886,.02991459146142006],[.009772357530891895,.013709034770727158,.01758815161883831,.021517302840948105,.023840876296162605,.026336457580327988,.027303844690322876,.027866153046488762,.027574198320508003,.02617546170949936],[.013832119293510914,.02029583416879177,.02376045659184456,.027797188609838486,.033934157341718674,.03757958486676216,.03706556186079979,.037832535803318024,.04166193678975105,.041421957314014435]],cholesky:[[1,0,0],[.5898286830087759,.8075284048874893,0],[.17272872603682934,.5132157253343569,.8406987608360226]],gain:[1,1,1]},i=`#version 300 es
void main(){vec2 p=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3))[gl_VertexID];gl_Position=vec4(p,0,1);}`;var j=a.i(836748);let k={original:{grade:0,accent:[0,.757,.773],accentAmt:0},middle:{grade:.5,accent:[.96,.84,.56],accentAmt:.45},emerald:{grade:.85,accent:[0,.757,.773],accentAmt:1}},l=(0,d.f)("glass-marble/structure.mp4"),m=[1,0,0,0,1,0,0,0,1],n=(a,b,c)=>{let d;return(d=(a-b)/(c-b))<0?0:d>1?1:d},o=a=>a<.5?2*a*a:1-(-2*a+2)**2/2,p=a=>.5*Math.tanh(a/.5);a.s(["GLASS_TIMING",()=>j.f,"default",0,function({progressRef:a,getOrbCanvas:d,onUnavailable:q,look:r="middle",orbPx:s=180,className:t}){let u=(0,c.useRef)(null),v=(0,c.useRef)(d);v.current=d;let w=(0,c.useRef)(q);w.current=q;let x=(0,c.useRef)(r);x.current=r;let y=(0,c.useRef)(s);return y.current=s,(0,c.useEffect)(()=>{let b=u.current;if(!b)return;let c=b.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!c)return;let d=!1,q=0,r=[],s=document.createElement("video");s.muted=!0,s.loop=!0,s.playsInline=!0,s.preload="auto",s.crossOrigin="anonymous",s.src=l;let t=a=>{let b=c.createTexture();return c.bindTexture(c.TEXTURE_2D,b),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,a),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),b};return(async()=>{let l,u,w,z,A;if(d)return;let B=((a,b)=>{let d=c.createProgram();[[c.VERTEX_SHADER,a],[c.FRAGMENT_SHADER,b]].forEach(([a,b])=>{let e=c.createShader(a);c.shaderSource(e,b),c.compileShader(e),c.getShaderParameter(e,c.COMPILE_STATUS)||console.error("[GlassMarble] shader",c.getShaderInfoLog(e)),c.attachShader(d,e)}),c.linkProgram(d);let e={},f=c.getProgramParameter(d,c.ACTIVE_UNIFORMS);for(let a=0;a<f;a+=1){let b=c.getActiveUniform(d,a);b&&(e[b.name.replace("[0]","")]=c.getUniformLocation(d,b.name))}return{p:d,U:e}})(i,(l=e,u=f,w=g.cx,z=g.cy,A=g.r,`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uVid;            // ${3*l}\xd7${u}: R | G | B grey panels (mip-mapped)
uniform vec2 uRes, uCenter;        // canvas px, sphere centre (canvas px, y down)
uniform float uRpx;                // sphere radius in canvas px
uniform float uFrame, uGrain, uExposure, uSat, uIor, uCond, uDark, uFade, uVerify, uSurface, uLod;
uniform mat3 uRot;                 // inverse ball rotation (identity = the reference pose)
uniform vec2 uTilt;                // ball yaw/pitch (rad)
uniform vec4 uPulse;               // tap ripple: centre (sphere units), age (s), strength
uniform float uStd[30];
uniform float uBins[11];
uniform mat3 uChol;
uniform vec2 uLightP;              // where the key light sits (follows the pointer), sphere units
uniform float uGrainLive;          // 1 = per-frame grain (reference/verify), 0 = fixed in the glass
uniform float uGrade, uAccentAmt;  // orb-palette grade amount; strength of the warm-panel accent
uniform vec3 uAccent;              // what the warm (amber) panels become
out vec4 o;
const vec2 FC=vec2(${w}.0,${z}.0);
const float FR=${A}.0;
const vec2 TS=vec2(${3*l}.0,${u}.0);
float deltaOf(float r, float n){ return 2.0*(asin(r)-asin(r/n)); }
float rOfDelta(float d, float n){ float lo=0.0, hi=1.0; for(int i=0;i<18;i++){ float m=0.5*(lo+hi); if(deltaOf(m,n)<d) lo=m; else hi=m; } return 0.5*(lo+hi); }
float h(vec3 p){ p=fract(p*vec3(443.897,441.423,437.195)); p+=dot(p,p.yzx+19.19); return fract((p.x+p.y)*p.z); }
float vn(vec2 x){ vec2 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  float a=h(vec3(i,1.0)), b=h(vec3(i+vec2(1,0),1.0)), c=h(vec3(i+vec2(0,1),1.0)), d=h(vec3(i+vec2(1,1),1.0));
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
float fbm(vec2 x){ float s=0.0,a=0.5; for(int i=0;i<4;i++){ s+=a*vn(x); x=x*2.03+vec2(1.7,9.2); a*=0.5; } return s; }
vec3 tap(vec2 f, float lod){        // one (bi)linear tap of all three panels at frame px f
  vec2 uv=f/TS; vec2 du=vec2(${l}.0/TS.x,0.0);
  return vec3(textureLod(uVid,uv,lod).r, textureLod(uVid,uv+du,lod).r, textureLod(uVid,uv+2.0*du,lod).r);
}
// Catmull-Rom bicubic from 9 bilinear taps (exact at texel centres)
vec3 bicubic(vec2 f){
  vec2 sp=f-0.5, tp=floor(sp)+0.5, t=sp-floor(sp);
  vec2 w0=t*(-0.5+t*(1.0-0.5*t)), w1=1.0+t*t*(-2.5+1.5*t), w2=t*(0.5+t*(2.0-1.5*t)), w3=t*t*(-0.5+0.5*t);
  vec2 w12=w1+w2, o12=w2/w12;
  vec2 p0=tp-1.0, p3=tp+2.0, p12=tp+o12;
  return tap(vec2(p0.x,p0.y),0.0)*w0.x*w0.y + tap(vec2(p12.x,p0.y),0.0)*w12.x*w0.y + tap(vec2(p3.x,p0.y),0.0)*w3.x*w0.y
       + tap(vec2(p0.x,p12.y),0.0)*w0.x*w12.y + tap(vec2(p12.x,p12.y),0.0)*w12.x*w12.y + tap(vec2(p3.x,p12.y),0.0)*w3.x*w12.y
       + tap(vec2(p0.x,p3.y),0.0)*w0.x*w3.y + tap(vec2(p12.x,p3.y),0.0)*w12.x*w3.y + tap(vec2(p3.x,p3.y),0.0)*w3.x*w3.y;
}
// smooth cubic B-spline from 4 bilinear taps (no ringing; irons out the source's
// stair-steps + scanlines when the 500px reference is magnified on screen)
vec3 bspline(vec2 f){
  vec2 sp=f-0.5, tp=floor(sp)+0.5, t=sp-floor(sp);
  vec2 it=1.0-t;
  vec2 w0=it*it*it/6.0, w1=(4.0-6.0*t*t+3.0*t*t*t)/6.0, w2=(1.0+3.0*t+3.0*t*t-3.0*t*t*t)/6.0, w3=t*t*t/6.0;
  vec2 g0=w0+w1, g1=w2+w3;
  vec2 h0=tp-1.0+w1/g0, h1=tp+1.0+w3/g1;
  return (tap(vec2(h0.x,h0.y),0.0)*g0.x+tap(vec2(h1.x,h0.y),0.0)*g1.x)*g0.y
       + (tap(vec2(h0.x,h1.y),0.0)*g0.x+tap(vec2(h1.x,h1.y),0.0)*g1.x)*g1.y;
}
uniform float uSmooth;             // 0 = exact (Catmull-Rom), 1 = smooth B-spline
uniform sampler2D uOrb;            // the REAL orb canvas (same box as this canvas)
uniform float uMorph;              // 0 = glass fan … 1 = the orb's own marble
vec3 light(vec2 f){
  if(uLod>0.05) return tap(f,uLod);
  vec3 a=max(bicubic(f),0.0);
  return uSmooth>0.0 ? mix(a,bspline(f),uSmooth) : a;
}
void main(){
  vec2 frag=vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y);
  vec2 q=(frag-uCenter)/uRpx; q.y=-q.y;                 // sphere units, y up
  float r=length(q);
  vec2 fp=FC+vec2(q.x,-q.y)*FR;                          // this pixel in frame px (unrotated)
  // ── refraction through the 3D ball ──
  vec2 sp=fp;
  if(r<1.0){
    vec2 qh=q/max(r,1e-6);
    float d=deltaOf(r,uIor);
    vec3 D=uRot*vec3(-qh*sin(d), cos(d));
    float d2=acos(clamp(D.z,-1.0,1.0));
    vec2 u2=D.xy/max(length(D.xy),1e-6);
    float dmax=deltaOf(0.99999,uIor);
    vec2 q2=-u2*rOfDelta(min(d2,dmax),uIor);
    sp=FC+vec2(q2.x,-q2.y)*FR;
  }
  // tap ripple refracts through the marble
  float rd=length(q-uPulse.xy);
  float ring=exp(-pow((rd-uPulse.z*1.45)/0.1,2.0))*exp(-uPulse.z*1.4)*uPulse.w;
  sp-=normalize(vec2(q.x-uPulse.x,-(q.y-uPulse.y))+1e-5)*ring*6.0;
  vec3 c=light(sp);
  // the Fresnel rim + halo belong to the silhouette; the reflection slides with the tilt
  float wr=clamp((r-0.90)/0.05,0.0,1.0);
  if(wr>0.0){
    float ang=uTilt.x*0.55-uTilt.y*0.35*sign(q.x+1e-4);
    float ca=cos(ang), sa=sin(ang);
    vec2 qr=vec2(ca*q.x-sa*q.y, sa*q.x+ca*q.y);
    c=mix(c,light(FC+vec2(qr.x,-qr.y)*FR),wr);
  }
  c*=1.0+0.45*ring;
  // ── ORB-FAMILY GRADE: keep the light's contrast (graded by luminance) but move
  //    its colours into the orb's palette — navy → recovery blue → sky → white, with
  //    the warm (amber) panels carried into sleep-teal / movement-terracotta accents ──
  if(uGrade>0.0){
    float l=dot(c,vec3(0.299,0.587,0.114));
    float warm=clamp((c.r-c.b)*3.0,0.0,1.0);
    vec3 navy=vec3(0.035,0.06,0.13), deep=vec3(0.09,0.2,0.48), rec=vec3(0.231,0.51,0.965), sky=vec3(0.66,0.84,1.0);
    vec3 g=mix(navy,deep,smoothstep(0.0,0.18,l));
    g=mix(g,rec,smoothstep(0.14,0.45,l));
    g=mix(g,sky,smoothstep(0.42,0.78,l));
    g=mix(g,vec3(0.97,0.98,1.0),smoothstep(0.78,1.0,l));
    g=mix(g,uAccent*(0.45+0.9*l),warm*smoothstep(0.12,0.4,l)*0.75*uAccentAmt);
    c=mix(c,g,uGrade);
  }
  // grain in the light: cells follow the refracted coordinate, at screen resolution
  float gs=max(1.0,uRpx/FR);
  vec2 gcell=floor((wr>0.5?fp:sp)*gs);
  float lum=dot(c,vec3(0.299,0.587,0.114));
  int b=0; for(int i=0;i<10;i++){ if(lum>=uBins[i]) b=i; }
  vec3 sd=vec3(uStd[b],uStd[10+b],uStd[20+b]);
  // live (reference) grain refreshes each frame; on the page it is FIXED in the glass —
  // a micro-texture that only moves with the light, never TV static
  vec3 seed=vec3(gcell+0.5,(uGrainLive>0.5?uFrame*1.618:0.0)+3.0);
  float u1=max(h(seed),1e-6), u2=h(seed+17.1), u3=max(h(seed+41.7),1e-6), u4=h(seed+73.3);
  float r1=sqrt(-2.0*log(u1)), r2=sqrt(-2.0*log(u3));
  vec3 n=vec3(r1*cos(6.2831853*u2), r1*sin(6.2831853*u2), r2*cos(6.2831853*u4));
  c+=(uChol*n)*sd*uGrain;
  c*=uExposure;
  c=mix(vec3(dot(c,vec3(0.299,0.587,0.114))),c,uSat);
  if(uVerify>0.5){ o=vec4(clamp(c,0.0,1.0),1.0); return; }
  // ── the glass SURFACE, drawn at screen resolution so it reads as a real 3D object:
  //    curved studio reflections + a key glint that follow the pointer light, thick
  //    glass darkening just inside the edge, a faint dispersion fringe and the
  //    caustic the ball focuses at its base ──
  float nz=sqrt(max(0.0,1.0-r*r));
  vec3 N=vec3(q,nz);
  vec3 Rv=vec3(2.0*nz*N.xy, 2.0*nz*nz-1.0);           // reflected view ray
  vec2 lp=uLightP;
  vec3 Lk=normalize(vec3(lp.x-uTilt.x*0.6, lp.y+uTilt.y*0.6, 0.62));
  float sdot=max(dot(Rv,Lk),0.0);
  float glint=pow(sdot,110.0)*0.34+pow(sdot,16.0)*0.06;
  // two soft studio windows reflected in the curve (they slide as the light moves)
  vec2 rw=Rv.xy/(1.0+Rv.z+1e-3);
  vec2 wc=vec2(lp.x*0.55,lp.y*0.55);
  float win=smoothstep(0.16,0.05,abs(rw.x-wc.x+0.22))*smoothstep(0.42,0.2,abs(rw.y-wc.y-0.05))
          +0.6*smoothstep(0.1,0.03,abs(rw.x-wc.x-0.26))*smoothstep(0.3,0.12,abs(rw.y-wc.y+0.1));
  float fres=pow(1.0-nz,5.0);
  float thick=smoothstep(0.80,0.95,r)*(1.0-smoothstep(0.95,1.0,r));
  float caust=exp(-pow(length(q-vec2(-lp.x*0.25,-0.72-lp.y*0.1))/0.22,2.0));
  vec3 surf=vec3(0.92,0.95,1.0)*glint+vec3(0.85,0.9,1.0)*win*(0.035+0.09*fres)
           +vec3(0.62,0.72,0.9)*fres*0.24+vec3(1.0,0.93,0.8)*caust*0.07;
  c=c*(1.0-0.22*thick*uSurface)+uSurface*surf;
  // dispersion: the rim splits warm/cool very slightly
  float sideL=dot(q,normalize(lp+vec2(0.01)));
  c+=uSurface*fres*0.08*(sideL>0.0?vec3(0.6,0.0,-0.2):vec3(-0.2,0.0,0.6));
  // ── the MORPH: the figure stays in the ball and its light changes shape into the
  //    orb's own marble — a liquid front grows out of the light's convergence point,
  //    bending the fan as it passes, until the ball shows exactly the real orb ──
  float aa=1.2/uRpx;
  float inside=1.0-smoothstep(1.0-aa,1.0+aa,r);
  if(uMorph>0.0){
    /* a soft, wide radial wipe from the centre out (no hard noise threshold, which
       read as blotchy mid-morph), mixed with a little global crossfade so the
       glass and the orb's marble blend rather than cut */
    vec2 V=vec2(-0.02,0.06);
    float tau=0.78*length(q-V)+0.10*fbm(q*1.6+vec2(uFrame*0.002,-uFrame*0.0015));
    float m=uMorph*1.7-0.35;
    float k=smoothstep(tau-0.32,tau+0.32,m);
    k=mix(k,smoothstep(0.0,1.0,uMorph),0.35);
    float front=exp(-pow((m-tau)/0.14,2.0))*(1.0-smoothstep(0.9,1.0,uMorph));
    vec2 uvO=gl_FragCoord.xy/uRes;
    vec2 pull=normalize(q-V+1e-4)*front*0.006;
    vec3 orbC=texture(uOrb,uvO-vec2(pull.x,pull.y)*vec2(uRpx/uRes.x,uRpx/uRes.y)*8.0).rgb;
    c=mix(c,orbC,k)+vec3(0.75,0.85,1.0)*front*0.08*(1.0-k);
    if(uMorph>=0.999) c=orbC;
  }
  // no glow around the sphere — the glass ends at its own (anti-aliased) edge
  float a=inside;
  o=(vec4(c*a,a)+vec4(0.0,0.0,0.0,uDark)*(1.0-a))*uFade;
}`)),C=B.U,D=c.createVertexArray(),E=t(c.LINEAR_MIPMAP_LINEAR),F=t(c.LINEAR);c.texImage2D(c.TEXTURE_2D,0,c.RGBA8,1,1,0,c.RGBA,c.UNSIGNED_BYTE,null),c.useProgram(B.p);let G=h.gain||[1,1,1];c.uniform1fv(C.uStd,h.std.flatMap((a,b)=>a.map(a=>a*G[b]))),c.uniform1fv(C.uBins,h.lumBins);let H=h.cholesky;if(c.uniformMatrix3fv(C.uChol,!1,[H[0][0],H[1][0],H[2][0],H[0][1],H[1][1],H[2][1],H[0][2],H[1][2],H[2][2]]),r.push(()=>{c.deleteProgram(B.p),c.deleteTexture(E),c.deleteTexture(F),c.deleteVertexArray(D)}),await new Promise((a,b)=>{let c=!1,d=d=>{c||(c=!0,window.clearTimeout(e),d?a():b(Error("structure video unavailable")))},e=window.setTimeout(()=>d(!1),4e3);s.readyState>=2?d(!0):(s.addEventListener("loadeddata",()=>d(!0),{once:!0}),s.addEventListener("error",()=>d(!1),{once:!0})),s.play().catch(()=>{})}),d)return;let I=window.matchMedia("(prefers-reduced-motion: reduce)").matches;I&&s.pause();let J=0,K=0,L=1,M={x:0,y:0,t0:-99,bx:0,by:0},N={tx:0,ty:0,want:0},O={yaw:0,pitch:0,vy:0,vp:0},P={on:!1,x:0,y:0,moved:0,lt:0},Q={x:-.55,y:.62},R=0,S=0,T=0,U=a.current,V={cx:0,cy:0,rpx:1},W=a=>{let c=b.getBoundingClientRect();return{nx:((a.clientX-c.left)*L-V.cx)/V.rpx,ny:((a.clientY-c.top)*L-V.cy)/V.rpx,inside:a.clientY>=c.top&&a.clientY<=c.bottom}},X=a=>{let b=W(a);if(N.want=b.inside&&1.8>Math.hypot(b.nx,b.ny)&&S<j.f.condense[0]?1:0,N.tx=Math.max(-1.2,Math.min(1.2,b.nx)),N.ty=Math.max(-1.2,Math.min(1.2,b.ny)),P.on){let b=a.clientX-P.x,c=a.clientY-P.y,d=performance.now(),e=Math.max(8,d-P.lt)/1e3;P.x=a.clientX,P.y=a.clientY,P.lt=d,P.moved+=Math.abs(b)+Math.abs(c),O.yaw=Math.max(-1.2,Math.min(1.2,O.yaw+.0065*b)),O.pitch=Math.max(-1.2,Math.min(1.2,O.pitch+.0065*c)),O.vy=Math.max(-2.5,Math.min(2.5,.0065*b/e)),O.vp=Math.max(-2.5,Math.min(2.5,.0065*c/e))}},Y=a=>{if(S>j.f.condense[0])return;let b=W(a);!b.inside||Math.hypot(b.nx,b.ny)>1.1||(P.on=!0,P.x=a.clientX,P.y=a.clientY,P.moved=0,P.lt=performance.now(),O.vy=O.vp=0,M.bx=b.nx,M.by=-b.ny)},Z=()=>{P.on&&P.moved<6&&(M.x=M.bx,M.y=M.by,M.t0=performance.now()/1e3),P.on=!1};I||(window.addEventListener("pointermove",X,{passive:!0}),window.addEventListener("pointerdown",Y,{passive:!0}),window.addEventListener("pointerup",Z,{passive:!0}),r.push(()=>{window.removeEventListener("pointermove",X),window.removeEventListener("pointerdown",Y),window.removeEventListener("pointerup",Z)}));let $=!0,_=new IntersectionObserver(([a])=>{$=!!a?.isIntersecting},{threshold:0});_.observe(b),r.push(()=>_.disconnect());let aa=performance.now(),ab=0,ac=-1,ad=d=>{var e,f;let h,i,l,r,t,u,w,z;q=requestAnimationFrame(ad);let A=Math.min(.1,(d-aa)/1e3);aa=d;let G=a.current;S=G;let H=G<j.f.handoff;if(b.style.opacity=H?"1":"0",!$||!H){s.paused||s.pause();return}if(I?s.paused||s.pause():s.paused&&s.play().catch(()=>{}),L=Math.min(window.devicePixelRatio||1,2),h=Math.round(b.offsetWidth*L),i=Math.round(b.offsetHeight*L),h&&i&&(h!==J||i!==K)&&(J=h,K=i,b.width=h,b.height=i),!J)return;let W=Math.abs(G-U)/Math.max(A,.001);if(U=G,T+=(Math.min(1,6*W)-T)*Math.min(1,A*(6*W>T?8:1.6)),s.playbackRate=Math.max(.0625,1+.6*T),s.currentTime!==ac&&(ac=s.currentTime,ab+=1,c.bindTexture(c.TEXTURE_2D,E),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!1),c.texImage2D(c.TEXTURE_2D,0,c.RGBA8,c.RGBA,c.UNSIGNED_BYTE,s),c.generateMipmap(c.TEXTURE_2D)),!P.on){O.yaw=Math.max(-1.2,Math.min(1.2,O.yaw+O.vy*A)),O.pitch=Math.max(-1.2,Math.min(1.2,O.pitch+O.vp*A));let a=Math.exp(-(2.6*A));O.vy*=a,O.vp*=a;let b=N.want*N.tx*.42+.25*T,c=N.want*N.ty*.34,d=1-Math.exp(-(2.2*A));O.yaw+=(b-O.yaw)*d,O.pitch+=(c-O.pitch)*d}let X=N.want?.9*Math.max(-1,Math.min(1,N.tx)):-.55,Y=N.want?.9*Math.max(-1,Math.min(1,-N.ty)):.62;Q.x+=(X-Q.x)*Math.min(1,6*A),Q.y+=(Y-Q.y)*Math.min(1,6*A),R+=(!!P.on-R)*Math.min(1,A*(P.on?10:5));let Z=o(n(G,j.f.condense[0],j.f.condense[1])),_=o(n(G,j.f.morph[0],j.f.morph[1])),ae=Math.min(.33*K,.44*J),af=(ae+(y.current/2*L-ae)*Z)*(1+.035*R*(1-Z));V={cx:J/2,cy:K/2,rpx:af};let ag=k[x.current],ah=d/1e3-M.t0,ai=1-n(G,.52,.68);c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,J,K),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.useProgram(B.p),c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,E),c.uniform1i(C.uVid,0);let aj=_>0?v.current():null;aj&&(c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,F),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!0),c.texImage2D(c.TEXTURE_2D,0,c.RGBA8,c.RGBA,c.UNSIGNED_BYTE,aj),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!1),c.activeTexture(c.TEXTURE0)),c.uniform1i(C.uOrb,1),c.uniform1f(C.uMorph,aj?_:0),c.uniform2f(C.uRes,J,K),c.uniform2f(C.uCenter,V.cx,V.cy),c.uniform1f(C.uRpx,af),c.uniform1f(C.uFrame,ab),c.uniform1f(C.uGrain,.55),c.uniform1f(C.uGrainLive,0),c.uniform1f(C.uExposure,1),c.uniform1f(C.uSat,1),c.uniform1f(C.uIor,1.5),c.uniform1f(C.uCond,0),c.uniform1f(C.uDark,ai),c.uniform1f(C.uFade,1),c.uniform1f(C.uVerify,0),c.uniform1f(C.uSurface,1),c.uniform1f(C.uLod,Math.max(0,Math.log2(g.r/af))),c.uniform1f(C.uSmooth,Math.min(1,Math.max(0,(af/g.r-1.1)/.9))),c.uniform1f(C.uGrade,ag.grade),c.uniform3f(C.uAccent,ag.accent[0],ag.accent[1],ag.accent[2]),c.uniform1f(C.uAccentAmt,ag.accentAmt),c.uniformMatrix3fv(C.uRot,!1,Z<1?(e=O.yaw*(1-Z),f=O.pitch*(1-Z),l=p(e),r=p(f),t=Math.cos(l),u=Math.sin(l),w=Math.cos(r),[t,(z=Math.sin(r))*u,-w*u,0,w,z,u,-z*t,w*t]):m),c.uniform2f(C.uTilt,p(O.yaw)*(1-Z),p(O.pitch)*(1-Z)),c.uniform4f(C.uPulse,M.x,M.y,ah,+(ah<3)),c.uniform2f(C.uLightP,Q.x,Q.y),c.bindVertexArray(D),c.drawArrays(c.TRIANGLES,0,3)};q=requestAnimationFrame(ad)})().catch(a=>{d||w.current?.(),console.error("[GlassMarble]",a)}),()=>{d=!0,cancelAnimationFrame(q),r.forEach(a=>a()),s.pause(),s.removeAttribute("src"),s.load()}},[a]),(0,b.jsx)("canvas",{ref:u,className:t,"aria-hidden":"true"})}],767558)},57639,function(a){a.n(a.i(767558))}]);

//# debugId=9f9c4fac-10ef-3984-6f37-3d03bd7da621
//# sourceMappingURL=00hylh0t0ay5h.js.map
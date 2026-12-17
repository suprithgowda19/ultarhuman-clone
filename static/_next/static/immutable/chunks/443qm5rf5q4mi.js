;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="e3a52fda-54ef-d050-9c71-f056a95e44f4")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[954208,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(948148),e=a.i(778191),f=a.i(617359),g=a.i(83237),h=a.i(978416),i=a.i(401483),j=a.i(249814),k=a.i(497161);a.s(["GiftingOccasions",0,()=>{var a;let l,m,n=(0,d.f)("gifting"),{store:o}=(0,g.s)(),{headerHeight:p=j.f}=(0,c.useContext)(h.j),q=o===i.R.IN?{image:"diwali",name:n("landing.occasions.items.diwali")}:o===i.R.AE?{image:"eid",name:n("landing.occasions.items.eid")}:o===i.R.US||o===i.R.GB||o===i.R.EU?{image:"christmas",name:n("landing.occasions.items.christmas")}:{image:"christmas",name:n("landing.occasions.items.holidays")},r=[{image:"retreats",name:n("landing.occasions.items.retreats")},{image:"welcome-kits",name:n("landing.occasions.items.welcomeKits")},{image:"wellness-programs",name:n("landing.occasions.items.wellnessPrograms")},{image:"milestones",name:n("landing.occasions.items.milestones")},{image:"birthdays",name:n("landing.occasions.items.birthdays")},{image:"anniversaries",name:n("landing.occasions.items.anniversaries")},{image:"new-parents",name:n("landing.occasions.items.newParents")},{image:"graduations",name:n("landing.occasions.items.graduations")},q],s=r.length,t=(0,c.useRef)(null),u=(0,c.useRef)(null),v=(0,c.useRef)(null),w=(0,c.useRef)(null),x=(0,c.useRef)(null),[y,z]=(0,c.useState)(0),[A,B]=(0,c.useState)(2),C=(0,c.useCallback)(a=>{z(a),B(b=>Math.max(b,a+2))},[]),D=(a={section:t,pin:u,listWrap:v,list:w,frame:x},(l=(0,c.useRef)(C)).current=C,m=(0,c.useRef)(()=>{}),(0,c.useEffect)(()=>{let b=a.section.current,c=a.pin.current,d=a.listWrap.current,e=a.list.current,f=a.frame.current;if(!b||!c||!d||!e||!f)return;let g=!0,h=window.matchMedia("(prefers-reduced-motion: reduce)"),i=Math.max(1,s-1),j=Array.from(e.children),k=Array.from(f.children),n=j.map(()=>["","","",""]),o=k.map(()=>["","","",""]),q="",r=()=>{let a=window.innerWidth<=900,e=f.getBoundingClientRect(),g=d.getBoundingClientRect();return{centers:j.map(a=>a.offsetTop+a.offsetHeight/2),mid:a?d.clientHeight/2:e.top+e.height/2-g.top,range:Math.max(1,b.offsetHeight-c.offsetHeight),mobile:a}},t=r(),u=a=>Math.min(1,Math.max(0,(p-b.getBoundingClientRect().top)/a.range))*(s-1),v=(a,b,c,d,e)=>{b[c]!==e&&(b[c]=e,a.style[d]=e)},w=-1,x=(a,b)=>{let c=h.matches,d=Math.min(s-1,Math.floor(b)),f=Math.min(s-1,d+1),g=a.centers[d]+(b-d)*(a.centers[f]-a.centers[d]),i=`translate3d(0,${Math.round((a.mid-g)*10)/10}px,0)`;i!==q&&(q=i,e.style.transform=i);for(let d=0;d<s;d++){let e=d-b,f=Math.abs(e),g=Math.max(-3,Math.min(3,e)),h=j[d],i=n[d],k=a.mobile?0:Math.round(-g*g*9*10)/10;v(h,i,0,"transform",c?"none":`perspective(900px) translate3d(${k}px,0,0) rotateX(${(-(17*g)).toFixed(2)}deg) rotateZ(${(-(1.1*g)).toFixed(2)}deg) scale(${(1-.04*Math.min(f,3)).toFixed(3)})`),v(h,i,1,"filter",c||f<.03?"none":`blur(${(1.5*Math.min(f,3)).toFixed(2)}px)`),v(h,i,2,"opacity",Math.max(.14,1-.2*Math.min(f,4)).toFixed(3)),v(h,i,3,"color",`rgba(0,0,0,${(.2+.8*Math.max(0,1-f)).toFixed(3)})`)}let m=Math.min(1,Math.max(0,b-d)),p=m*m*(3-2*m),r=p*p*p*(p*(6*p-15)+10);k.forEach((a,b)=>{let e=0,f=0,g=1.06,h="none";b===d?(e=1,f=1,g=1+.035*r,h=`blur(${(2.2*r).toFixed(2)}px)`):b===d+1&&(e=r,f=2,g=1.07-.07*r,h=`blur(${(10*(1-r)).toFixed(2)}px)`);let i=o[b];v(a,i,0,"opacity",e.toFixed(3)),v(a,i,1,"zIndex",String(f)),v(a,i,2,"filter",c?"none":h),v(a,i,3,"transform",c?"none":`scale(${g.toFixed(4)})`)});let t=Math.round(b);t!==w&&(w=t,l.current(t))},y=0,z=!1,A=0,B=0,C=()=>{B=u(t),A+=(B-A)*.075,(h.matches||.002>Math.abs(B-A))&&(A=B),x(t,A),A!==B?y=requestAnimationFrame(C):z=!1},D=()=>{z||(z=!0,y=requestAnimationFrame(C))},E=!1,F=new IntersectionObserver(([a])=>{(E=a.isIntersecting)&&D()},{rootMargin:"200px 0px"});F.observe(b);let G=()=>{E&&D()},H=()=>{t=r(),D()};window.addEventListener("scroll",G,{passive:!0}),window.addEventListener("resize",H,{passive:!0});let I=new ResizeObserver(H);return I.observe(e),document.fonts?.ready.then(()=>{g&&H()}),A=u(t),x(t,A),m.current=a=>{let c=t,d=b.getBoundingClientRect().top;window.scrollTo({top:window.scrollY+d-p+a/i*c.range+1,behavior:h.matches?"auto":"smooth"})},()=>{g=!1,F.disconnect(),I.disconnect(),window.removeEventListener("scroll",G),window.removeEventListener("resize",H),y&&cancelAnimationFrame(y)}},[a.section,a.pin,a.listWrap,a.list,a.frame,s,p]),m),E={"--navh":`${p}px`,"--ocn":s};return(0,b.jsx)("section",{ref:t,className:k.default.root,style:E,"aria-label":n("landing.occasions.label"),children:(0,b.jsx)("div",{ref:u,className:k.default.pin,children:(0,b.jsxs)("div",{className:k.default.wrap,children:[(0,b.jsx)("div",{ref:v,className:k.default.listWrap,children:(0,b.jsx)("div",{ref:w,className:k.default.list,children:r.map((a,c)=>(0,b.jsx)("button",{type:"button",className:k.default.item,"aria-current":c===y?"true":void 0,onClick:()=>D.current(c),onFocus:a=>{a.currentTarget.matches(":focus-visible")&&D.current(c)},children:a.name},a.image+c))})}),(0,b.jsx)("div",{className:k.default.side,children:(0,b.jsx)("div",{ref:x,className:k.default.frame,children:r.map((a,c)=>(0,b.jsx)("div",{className:k.default.layer,"aria-hidden":c!==y,children:c<=A&&(0,b.jsx)(e.C,{src:(0,f.q)(`occ/${a.image}.jpg`),alt:"",fill:!0,sizes:"(max-width: 900px) calc(100vw - 32px), 32vw",loading:"lazy",className:k.default.photo})},a.image+c))})})]})})})}],954208)},934020,315392,a=>{let b=`precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform vec3 uDark,uMid,uLight;uniform float uFringe,uStrength,uQ0,uLine,uEdgeS,uRim,uGrain;uniform vec3 uEdgeC;uniform vec2 uTilt;uniform float uHolo;uniform float uBevel;uniform float uSw,uSa;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}

float prof(float x,float w){return (0.66*exp(-pow(x/w,2.))+0.26*exp(-pow(x/(w*2.6),2.))+0.08*exp(-pow(x/(w*5.),2.)));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 fc=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
 vec2 uv=fc/uRes; vec2 p=(uv-.5)*vec2(uRes.x/uRes.y,1.);
 float ang=radians(-27.+uTilt.x*9.-uTilt.y*5.); vec2 dir=vec2(cos(ang),sin(ang)); vec2 nrm=vec2(-dir.y,dir.x);
 float q=dot(p,nrm), along=dot(p,dir);
 float qs=uQ0+uTilt.x*0.42+uTilt.y*0.14; float qb=qs+uSw;
 
 float s1=smoothstep(-0.75,qs,q), s2=smoothstep(qs+0.02,0.62,q);
 vec3 col=mix(uMid,uLight,s1*0.55); col=mix(col,uDark,s2*0.88);
 col*=1.0+0.05*sin(along*2.2);
 
 float w=0.095*(1.+0.4*uHolo), dsp=0.022*uFringe;
 float bR=prof(q-qb-dsp,w), bG=prof(q-qb,w), bB=prof(q-qb+dsp,w);
 float mod=0.8+0.2*sin(along*3.1+0.6);
 vec3 band=vec3(bR*1.0,bG*0.92,bB*1.0);
 col+=band*uStrength*mod*uSa;
 float glow=exp(-pow((q-qb)/(w*3.8*(1.+0.45*uHolo)),2.));
 col+=glow*uStrength*0.2*uLight*uSa;
 float glow2=exp(-pow((q-qb-0.34)/0.2,2.));col+=glow2*uStrength*0.07*uLight*uSa;
 
 if(uHolo>0.001){
  float ph=(q-qs)*1.5+along*0.35+uTilt.x*0.9+uTilt.y*0.5;
  vec3 hue=0.5+0.5*cos(6.2832*(ph+vec3(0.0,0.33,0.67)));
  float zone=exp(-pow((q-qs)/(0.45+0.75*uHolo),2.))*0.9;
  col=mix(col,col*0.55+hue*0.6*mix(vec3(1.),uLight,.45),uHolo*zone*0.13);
  col+=hue*uHolo*zone*0.015;
 }
 
 if(uLine>0.5){
  float pitch=2.0*uDpr; float tt;
  if(uLine<1.5) tt=fc.x/pitch; else if(uLine<2.5) tt=fc.y/pitch; else tt=(fc.x+fc.y)*0.70711/pitch;
  float f=fract(tt);
  float ridge=smoothstep(0.0,0.28,f)*(1.-smoothstep(0.3,0.58,f));
  float groove=smoothstep(0.55,0.78,f)*(1.-smoothstep(0.84,1.0,f));
  float bm=clamp(bG*1.1+glow*0.9,0.,1.);
  col*=1.0-0.07*groove;
  col+=uLight*0.055*ridge*(0.35+0.9*bm);
 }
 
 vec2 px=fc-uRes*.5, hs=uRes*.5; float r=uRes.x*.035; float d=sdRB(px,hs,r);
 vec2 e=vec2(1.,0.);
 vec2 n=normalize(vec2(sdRB(px+e,hs,r)-sdRB(px-e,hs,r),sdRB(px+e.yx,hs,r)-sdRB(px-e.yx,hs,r))+1e-5);
 float lit=clamp(dot(n,normalize(vec2(-1.-uTilt.x*1.1,-1.-uTilt.y*1.1)))*.5+.5,0.,1.);
 float edge=smoothstep(-1.5*uDpr,-1.0*uDpr,d)*(1.-smoothstep(-0.4*uDpr,0.2*uDpr,d));
 float bn=exp(-pow((q-qb)/(0.3+0.25*uHolo),2.));
 col+=edge*pow(lit,1.6)*uEdgeC*uEdgeS*mix(1.,0.3+1.0*bn,uHolo)*(1.-.8*uBevel);
 if(uHolo>0.001){vec3 eh=0.5+0.5*cos(6.2832*(dot(n,vec2(.7,.7))*.6+uTilt.x*.5+vec3(0.,.33,.67)));col+=edge*pow(lit,2.2)*eh*uHolo*0.12*bn;}

 col=mix(col,col*0.62,edge*(1.-lit)*0.7*(1.-0.6*uHolo));
 
 float g=(hash(fc)*0.78+hash(floor(fc/uDpr)+17.3)*0.22)-0.5;
 col*=1.0+g*uGrain;
 float alpha=1.;
 if(uBevel>.5){
  
  float bw=max(2.2*uDpr,uRes.x*.0042);
  float tb=clamp((d+bw)/bw,0.,1.);
  float L2=clamp(dot(n,normalize(vec2(-.55,-1.)))*.5+.5,0.,1.);
  vec3 bhi=col*1.1+uEdgeC*.07, blo=col*.58;
  vec3 bev=mix(blo,bhi,smoothstep(.2,.85,L2));
  float bz=smoothstep(0.,.55,tb)*(1.-smoothstep(-.2*uDpr,.35*uDpr,d));
  col=mix(col,bev,bz*.92);
  float hair=smoothstep(-1.5*uDpr,-.9*uDpr,d)*(1.-smoothstep(-.55*uDpr,0.,d));
  col+=hair*pow(L2,2.4)*uEdgeC*.3;
  col*=1.-hair*(1.-L2)*.3;
  alpha=1.-smoothstep(-.75*uDpr,.45*uDpr,d);
 }
 col+=(hash(fc+3.1)-.5)/255.;
 gl_FragColor=vec4(clamp(col,0.,1.),alpha);
}`;a.s(["L",0,b,"V",0,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}","n",0,{dark:[.5,.51,.55],mid:[.73,.74,.77],light:[.91,.91,.94],fringe:1.4,strength:.2,q0:-.02,edgeColor:[1,1,1],edgeStrength:.9,rim:0,grain:.03}],934020);let c=`precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform sampler2D uImg;uniform vec4 uCrop;uniform vec2 uTilt;uniform float uHolo,uSw,uStr,uFloor,uT,uImgA,uSway,uGam;uniform vec2 uPtr;uniform vec3 uLight;
uniform vec4 uG[3];uniform vec4 uGC[3];uniform vec4 uSp;uniform vec3 uSpC;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float prof(float x,float w){return .66*exp(-pow(x/w,2.))+.26*exp(-pow(x/(w*2.6),2.))+.08*exp(-pow(x/(w*5.),2.));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 screen(vec3 a,vec3 b){return 1.-(1.-a)*(1.-b);}
void main(){
 vec2 fc=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);vec2 uv=fc/uRes;vec2 p=(uv-.5)*vec2(uRes.x/uRes.y,1.);
 /* the print sits slightly below the surface: it drifts against the tilt */
 vec2 tc=uCrop.xy+(uv-.5)*uCrop.zw-uTilt*vec2(.005,.005);
 /* breeze: shadow areas sway a little (leaves, balloons, pine) */
 if(uSway>0.){float sl=dot(texture2D(uImg,tc).rgb,vec3(.299,.587,.114));float m=smoothstep(.78,.45,sl);
  tc+=vec2(sin(uT*.9+tc.y*7.+tc.x*3.),cos(uT*.7+tc.x*6.))*uSway*m*(1.+.5*uHolo);}
 vec3 img=pow(texture2D(uImg,tc).rgb,vec3(uGam));
 float lum=dot(img,vec3(.299,.587,.114));
 /* light streak geometry, same as the metal cards */
 float ang=radians(-27.+uTilt.x*9.-uTilt.y*5.);vec2 dir=vec2(cos(ang),sin(ang)),nrm=vec2(-dir.y,dir.x);
 float q=dot(p,nrm),along=dot(p,dir);
 float qb=-.02+uTilt.x*.42+uTilt.y*.14+uSw;
 float s1=smoothstep(-.75,qb,q),s2=smoothstep(qb+.02,.62,q);
 vec3 col=img*(.9+.13*s1-.12*s2);
 float refl=mix(uFloor,1.,smoothstep(.15,.9,lum));
 float w=.095*(1.+.4*uHolo),dsp=.026;
 float bR=prof(q-qb-dsp,w),bG=prof(q-qb,w),bB=prof(q-qb+dsp,w);
 float md=.8+.2*sin(along*3.1+.6);
 col+=vec3(bR,bG*.92,bB)*uStr*md*refl*uLight;
 float glow=exp(-pow((q-qb)/(w*3.8*(1.+.45*uHolo)),2.));col+=glow*uStr*.25*uLight*refl;
 float warm=smoothstep(.06,.3,img.r-img.b)*smoothstep(.42,.8,lum);
 col+=warm*vec3(1.,.84,.5)*(bG*1.5+glow*.35)*(.55+.45*uHolo);
 /* the picture's own light sources: flames, tea, sunlight, gold */
 vec3 add=vec3(0.);
 for(int i=0;i<3;i++){vec4 g=uG[i];vec4 gc=uGC[i];if(g.w<=0.)continue;float fi=float(i);
  float fl=1.-gc.w*(.22+.18*sin(uT*9.1+fi*2.3)*sin(uT*5.7+fi)+.08*sin(uT*23.+fi*4.));
  float br=1.+(1.-gc.w)*.18*sin(uT*.6+fi);
  vec2 dd=(tc-g.xy+vec2(0.,gc.w*.004*sin(uT*7.+fi)))*vec2(uImgA,1.);float rr=g.z*(1.+gc.w*.05*sin(uT*11.+fi*3.));
  float e=exp(-dot(dd,dd)/(rr*rr)),core=exp(-dot(dd,dd)/(rr*rr*.05)),halo=exp(-dot(dd,dd)/(rr*rr*5.));
  add+=gc.rgb*(e*.5+core*.45+halo*.12)*g.w*fl*br*(1.+.7*uHolo);}
 col=screen(col,add);
 /* twinkles on gold details or bright specks */
 if(uSp.y>0.){vec2 cid=floor(fc/(2.6*uDpr));float h=hash(cid);
  float msk=uSp.x<.5?warm*1.4:smoothstep(.5,.78,lum)*smoothstep(.5,.2,abs(img.g-img.b)*0.+lum-.3);
  float tw=step(1.-.035*uSp.y,h)*pow(.5+.5*sin(uT*(2.+h*3.)+h*60.),12.);
  col+=uSpC*tw*clamp(msk,0.,1.)*(.7+1.1*uHolo);}
 float f=fract((fc.x+fc.y)*.70711/(2.*uDpr));float ridge=smoothstep(0.,.28,f)*(1.-smoothstep(.3,.58,f));
 col+=uLight*.03*ridge*(.3+.9*clamp(bG*1.1+glow*.9,0.,1.))*refl;
 vec2 pp=(uPtr-.5)*vec2(uRes.x/uRes.y,1.);col+=uHolo*exp(-dot(p-pp,p-pp)*8.)*.1*refl*uLight;
 if(uHolo>.001){float ph=(q-qb)*1.5+along*.35+uTilt.x*.9+uTilt.y*.5;vec3 hue=.5+.5*cos(6.2832*(ph+vec3(0.,.33,.67)));
  float zone=exp(-pow((q-qb)/(.45+.75*uHolo),2.))*.9;col=mix(col,col*.7+hue*.5*mix(vec3(1.),uLight,.4),uHolo*zone*.1*refl);}
 vec2 px=fc-uRes*.5,hs=uRes*.5;float r=uRes.x*.035,d=sdRB(px,hs,r);vec2 e=vec2(1.,0.);
 vec2 n=normalize(vec2(sdRB(px+e,hs,r)-sdRB(px-e,hs,r),sdRB(px+e.yx,hs,r)-sdRB(px-e.yx,hs,r))+1e-5);
 float lit=clamp(dot(n,normalize(vec2(-1.-uTilt.x*1.1,-1.-uTilt.y*1.1)))*.5+.5,0.,1.);
 float edge=smoothstep(-1.5*uDpr,-1.*uDpr,d)*(1.-smoothstep(-.4*uDpr,.2*uDpr,d));
 col+=edge*pow(lit,1.6)*uLight*.75;col=mix(col,col*.62,edge*(1.-lit)*.7);
 float g=(hash(fc)*.78+hash(floor(fc/uDpr)+17.3)*.22)-.5;col*=1.+g*.035;
 col+=(hash(fc+3.1)-.5)/255.;
 gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;a.s(["e",0,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}","g",0,c,"v",0,{thanksgiving:{light:[1,.9,.74],str:.2,floor:.4,sway:.0014,spark:[0,.9,1,.82,.5],glow:[[.27,.35,.08,.22,1,.76,.4,.15],[.8,.74,.09,.16,1,.8,.46,.1],[.19,.225,.04,.08,1,.86,.6,.05]]},christmas:{light:[1,.9,.78],str:.27,floor:.45,sway:.0012,spark:[1,1.3,1,.9,.7],glow:[[.15,.325,.05,.6,1,.84,.5,.25],[.15,.33,.14,.22,1,.76,.44,.35],[.72,.6,.12,.1,1,.9,.72,.05]]},newyear:{light:[1,.92,.76],str:.3,floor:.5,sway:0,spark:[1,1.7,1,.88,.55],glow:[[.785,.735,.05,1.1,1,.88,.6,1],[.785,.735,.17,.32,1,.76,.42,.75],[.19,.2,.08,.22,1,.92,.68,.2]]},bhaidooj:{light:[1,.9,.72],str:.24,floor:.45,sway:.0012,spark:[0,1.1,1,.82,.45],glow:[[.27,.245,.04,.95,1,.78,.42,1],[.27,.26,.13,.3,1,.72,.38,.75],[.82,.72,.08,.12,1,.78,.4,.1]]},birthday:{light:[1,.97,.92],str:.09,floor:.15,gam:1.22,cy:.462,sway:.0018,spark:[0,.6,1,.86,.5],glow:[[.112,.058,.045,.5,1,.74,.4,1],[.785,.715,.04,.18,1,.84,.48,.15]]},baby:{light:[1,.97,.9],str:.07,floor:.15,gam:1.2,sway:.0024,spark:[0,.25,1,.85,.55],glow:[[.137,.17,.06,.38,1,.78,.4,.25],[.783,.708,.02,.4,1,.88,.58,.1]]},diwali:{light:[1,.86,.62],str:.3,floor:.5,sway:0,spark:[0,1.4,1,.8,.4],glow:[[.268,.308,.13,.6,1,.72,.36,1],[.727,.582,.085,.55,1,.72,.36,1],[.86,.78,.075,.55,1,.72,.36,1]]},holidays:{light:[1,.93,.8],str:.28,floor:.5,sway:.0018,spark:[1,1.2,.9,.95,1],glow:[[.905,.855,.035,1.05,1,.86,.5,.2],[.125,.09,.11,.4,1,.78,.55,.35],[.88,.83,.18,.22,1,.7,.45,.5]]}}],315392)},348059,377178,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(62734),e=a.i(553517),f=a.i(449742),g=a.i(934020),h=a.i(597948),i=a.i(651513),j=a.i(315392),k=a.i(412191),l=a.i(634302);let m=({title:a,subtitle:c,amount:d})=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("svg",{className:l.default.logo,viewBox:"7 9 19 14","aria-hidden":"true",children:(0,b.jsx)("path",{d:"M23.9866 9H9.01343V14.3976H12.0194L7 19.008L10.6866 23L16.4716 17.7711L22.3134 23L26 19.008L20.9522 14.3976H23.9866V9Z"})}),(0,b.jsxs)("div",{className:l.default.label,children:[d&&(0,b.jsx)("span",{className:l.default.amount,children:d}),(0,b.jsx)("span",{className:l.default.l1,children:a}),(0,b.jsx)("span",{className:l.default.l2,children:c})]})]}),n=(a,{onMove:b,onLeave:c,reducedMotion:d=!1,track:e="card"}={})=>{let f=a.parentElement;if(!f)return()=>{};let g="card"===e,h=!1,i=()=>{h&&(h=!1,delete a.dataset.hover,g&&(a.style.transform=""),c?.())},j=c=>{let e=f.getBoundingClientRect();if(!g){h=!0,a.dataset.hover="";let d=a=>Math.max(0,Math.min(1,a));b?.(d((c.clientX-e.left)/e.width),d((c.clientY-e.top)/e.height));return}let j=(c.clientX-e.left-a.offsetLeft)/a.offsetWidth,k=(c.clientY-e.top-a.offsetTop)/a.offsetHeight;if(j<0||j>1||k<0||k>1)return i();h=!0,a.dataset.hover="",a.style.setProperty("--gx",`${100*j}%`),a.style.setProperty("--gy",`${100*k}%`),d||(a.style.transform=`rotateX(${((.5-k)*6).toFixed(2)}deg) rotateY(${((j-.5)*7).toFixed(2)}deg)`),b?.(j,k)};return f.addEventListener("pointermove",j),f.addEventListener("pointerleave",i),()=>{f.removeEventListener("pointermove",j),f.removeEventListener("pointerleave",i),delete a.dataset.hover,g&&(a.style.transform="")}},o={thanksgiving:{"--tint":"rgba(255,234,204,.92)","--hi":"rgba(255,240,215,.22)","--sh":"rgba(60,18,6,.6)"},christmas:{"--tint":"rgba(255,228,184,.92)","--hi":"rgba(255,240,210,.22)","--sh":"rgba(50,0,12,.6)"},newyear:{"--tint":"rgba(240,214,160,.92)","--hi":"rgba(255,240,210,.2)","--sh":"rgba(0,4,20,.7)"},bhaidooj:{"--tint":"rgba(255,234,196,.94)","--hi":"rgba(255,245,220,.22)","--sh":"rgba(0,46,40,.6)"},birthday:{"--tint":"rgba(24,44,98,.78)","--hi":"rgba(255,255,255,.55)","--sh":"rgba(10,20,50,.35)"},baby:{"--tint":"rgba(62,80,56,.8)","--hi":"rgba(255,255,255,.6)","--sh":"rgba(40,50,30,.3)"},diwali:{"--tint":"rgba(255,222,165,.9)","--hi":"rgba(255,240,210,.25)","--sh":"rgba(10,5,30,.6)"},holidays:{"--tint":"rgba(246,232,205,.88)","--hi":"rgba(255,255,255,.2)","--sh":"rgba(0,20,10,.6)"}},p=({finish:a,title:g,subtitle:p,label:q,amount:r,className:s})=>{let t=(0,c.useRef)(null),u=(0,k.f)((0,f.y)(a)),v=(0,i.f)();return(0,c.useEffect)(()=>{let b=t.current;if(!b?.parentElement)return;let c=j.v[a],d=document.createElement("canvas");d.className=l.default.canvas,d.setAttribute("aria-hidden","true");let e=d.getContext("webgl",{antialias:!0,preserveDrawingBuffer:!0});if(!e)return;let f=(0,h.L)(e,j.e,j.g);if(!f)return void(0,h.U)(e);let g=Array(12).fill(0),i=Array(12).fill(0);c.glow.forEach((a,b)=>{g.splice(4*b,4,a[0],a[1],a[2],a[3]),i.splice(4*b,4,a[4],a[5],a[6],a[7])});let k={tx:0,ty:0,h:0,sw:v?0:-.7,px:.5,py:.5},m=performance.now(),o=m,p=!1,q=1,r=1,s=a=>{p&&(e.uniform1f(e.getUniformLocation(f,"uT"),a),e.uniform2f(e.getUniformLocation(f,"uTilt"),k.tx,k.ty),e.uniform1f(e.getUniformLocation(f,"uHolo"),k.h),e.uniform1f(e.getUniformLocation(f,"uSw"),k.sw),e.uniform2f(e.getUniformLocation(f,"uPtr"),k.px,k.py),(0,h.D)(e))},w=()=>{if(!p)return;let a=Math.min(1.25*(window.devicePixelRatio||1),2.5),h=Math.max(2,Math.round(b.clientWidth*a)),j=Math.max(2,Math.round(b.clientHeight*a));d.width=h,d.height=j,e.viewport(0,0,h,j);let k=h/j,l=q/r,[n,o]=l>=k?[.95*k/l,.95]:[.95,.95*l/k];e.uniform2f(e.getUniformLocation(f,"uRes"),h,j),e.uniform1f(e.getUniformLocation(f,"uDpr"),a),e.uniform4f(e.getUniformLocation(f,"uCrop"),c.cx??.5,c.cy??.5,n,o),e.uniform1f(e.getUniformLocation(f,"uImgA"),l),e.uniform3fv(e.getUniformLocation(f,"uLight"),c.light),e.uniform1f(e.getUniformLocation(f,"uStr"),c.str),e.uniform1f(e.getUniformLocation(f,"uFloor"),c.floor),e.uniform1f(e.getUniformLocation(f,"uGam"),c.gam??1),e.uniform1f(e.getUniformLocation(f,"uSway"),v?0:c.sway),e.uniform1i(e.getUniformLocation(f,"uImg"),0),e.uniform4fv(e.getUniformLocation(f,"uG"),g),e.uniform4fv(e.getUniformLocation(f,"uGC"),i),e.uniform4f(e.getUniformLocation(f,"uSp"),c.spark[0],c.spark[1],0,0),e.uniform3f(e.getUniformLocation(f,"uSpC"),c.spark[2],c.spark[3],c.spark[4]),s(v?0:(performance.now()-m)/1e3)},x=new Image;x.crossOrigin="anonymous",x.onload=()=>{q=x.naturalWidth,r=x.naturalHeight,e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,x),p=!0,b.prepend(d),w(),b.dataset.gl="on",o=performance.now()},x.src=u;let y=new ResizeObserver(w);y.observe(b);let z=0,A=0,B=0,C=0,D=!1,E=!0,F=new IntersectionObserver(([a])=>{E=a.isIntersecting},{rootMargin:"100px"});F.observe(b);let G=0,H=a=>{if(G=requestAnimationFrame(H),!E||!p)return;let c=D?.08:.045;z+=(.6*B-z)*c,A+=(.6*C-A)*c;let d=Math.min(1,1.1*Math.hypot(z,A)+.25*!!D);k.h+=(d-k.h)*.1,k.tx=z,k.ty=A,k.px=.5+.8*z,k.py=.5+.8*A,k.sw=-.7*Math.pow(1-Math.min(1,(a-o)/2400),3);let e=Math.abs(z)+Math.abs(A)+k.h>.003;b.style.transform=e?`rotateX(${(-(5*A)).toFixed(2)}deg) rotateY(${(5*z).toFixed(2)}deg) translateZ(${(5*k.h).toFixed(1)}px)`:"",b.style.boxShadow=e?`0 2px 4px rgba(0,0,0,.12),${(-(8*z)).toFixed(1)}px ${(18-4*A+4*k.h).toFixed(1)}px ${(28+8*k.h).toFixed(0)}px -14px rgba(0,0,0,${(.28+.06*k.h).toFixed(2)})`:"",s((a-m)/1e3)},I=v?void 0:n(b,{track:"stage",onMove:(a,b)=>{B=(a-.5)*2,C=(b-.5)*2,D=!0},onLeave:()=>{D=!1,B=0,C=0}});return v||(G=requestAnimationFrame(H)),()=>{cancelAnimationFrame(G),I?.(),y.disconnect(),F.disconnect(),x.onload=null,(0,h.U)(e),d.remove(),delete b.dataset.gl,b.style.transform="",b.style.boxShadow=""}},[a,u,v]),(0,b.jsx)("div",{ref:t,className:`${l.default.card} ${d.f.variable} ${e.f.variable} ${s??""}`,style:{...o[a],"--bg":`url(${u})`},role:"img","aria-label":q,children:(0,b.jsx)(m,{title:g,subtitle:p,amount:r})})},q="#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",r=`#version 300 es
precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uHover;uniform sampler2D uTex;uniform float uTexAsp;
out vec4 fragColor;
#define T uTime
#define PI 3.14159265
#define TAU 6.2831853
#define PX (1./uRes.y)
#define M ((uMouse-.5)*vec2(uRes.x/uRes.y,1.))
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 hash2(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
float hash1(float n){return fract(sin(n*12.9898)*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*f*(f*(f*6.-15.)+10.);
 float a=dot(hash2(i)*2.-1.,f),b=dot(hash2(i+vec2(1,0))*2.-1.,f-vec2(1,0)),c=dot(hash2(i+vec2(0,1))*2.-1.,f-vec2(0,1)),d=dot(hash2(i+1.)*2.-1.,f-1.);
 return .5+.75*mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
float fbm3(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<3;i++){v+=a*noise(p);p=m*p;a*=.5;}return v/.875;}
vec3 pal(float t,vec3 a,vec3 b,vec3 c,vec3 d){return a+b*cos(TAU*(c*t+d));}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float sdSeg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float sdMark(vec2 p){
 const vec2 v[11]=vec2[11](vec2(.3942,.3684),vec2(-.3942,.3684),vec2(-.3942,.0842),vec2(-.2358,.0842),vec2(-.5,-.1584),vec2(-.3058,-.3684),vec2(-.0016,-.0932),vec2(.3058,-.3684),vec2(.5,-.1584),vec2(.2342,.0842),vec2(.3942,.0842));
 float d=dot(p-v[0],p-v[0]),s=1.;
 for(int i=0,j=10;i<11;j=i,i++){vec2 e=v[j]-v[i],w=p-v[i];vec2 b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));
  bvec3 c=bvec3(p.y>=v[i].y,p.y<v[j].y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s*=-1.;}
 return s*sqrt(d);}
vec3 studio(vec3 r,vec3 top,vec3 hz,vec3 gr){
 vec3 c=r.y>0.?mix(hz,top,pow(r.y,.5)):mix(hz*.3,gr,pow(-r.y,.4));
 c+=1.3*exp(-pow((r.x+.45)*6.,2.))*smoothstep(-.1,.45,r.y);
 c+=.7*exp(-pow((r.x-.55)*9.,2.))*smoothstep(.15,.6,r.y);
 c+=2.*pow(max(dot(r,normalize(vec3(-.3,.5,.8))),0.),80.);
 return c;}
vec3 card(vec2 uv,vec2 p);
void main(){vec2 uv=gl_FragCoord.xy/uRes;vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;vec3 c=card(uv,p);c+=(hash(gl_FragCoord.xy+fract(T)*91.)-.5)/255.;fragColor=vec4(clamp(c,0.,1.),1.);}
uniform float uCells;uniform float uLine;
`,s={marble:`vec3 card(vec2 uv,vec2 p){
 float t=T*.04;vec2 q=p*1.2;
 vec2 w=vec2(fbm(q*1.3+t),fbm(q*1.3+vec2(3.1,7.7)-t));
 float f=fbm(q+2.4*w+vec2(t*.5,0.));
 float v=f*9.;float ln=abs(fract(v)-.5)/fwidth(v);float lines=1.-smoothstep(0.,uLine,ln);
 vec3 col=mix(vec3(.02,.33,.20),vec3(.10,.72,.46),smoothstep(.3,.75,f));
 col=mix(col,col*1.28,lines*.7);
 col*=.9+.18*hash(floor(gl_FragCoord.xy));
 col+=.15*uHover*exp(-length(p-M)*3.)*vec3(.5,1.,.7);
 return col;}`,halftone:`vec3 card(vec2 uv,vec2 p){
 float cs=1./uCells;vec2 id=floor(p/cs);vec2 cp=(id+.5)*cs;vec2 f=(p-cp)/cs;
 float dm=sdMark(cp/.62)*.62;float inM=smoothstep(.01,-.02,dm);
 float w=.5+.5*sin(length(cp)*18.-T*2.5);
 float near=uHover*exp(-length(cp-M)*7.);
 float r=min(.06+.1*w+.3*inM+.22*near,.48);
 float l=length(f);float aa=fwidth(l)*1.2;
 return mix(vec3(.07,.2,1.),vec3(1.),smoothstep(r+aa,r-aa,l));}`,prism:`vec3 card(vec2 uv,vec2 p){
 float t=T*.25;vec2 q=rot(-.5)*p;
 float w=q.x*1.5+.4*sin(q.y*2.+t)+.25*fbm(q*2.+t);
 float band=fract(w*.6-t*.15);
 vec3 spec=pal(band*1.2,vec3(.5),vec3(.5),vec3(1.),vec3(0.,.33,.67));
 float lum=smoothstep(0.,.5,band)*smoothstep(1.,.55,band);
 vec3 col=mix(vec3(.12,.13,.16),vec3(.97,.96,1.),lum*lum);
 col+=spec*exp(-pow((band-.62)*14.,2.))*.9;
 col+=vec3(1.,.55,.2)*exp(-pow((band-.3)*20.,2.))*.6;
 return col;}`},t={marble:"#0a6b44",halftone:"#1238ff",prism:"#000"};a.s(["$",0,t,"d",0,q,"g",0,r,"i",0,s],377178);let u={marble:{"--tint":"rgba(222,255,238,.94)","--hi":"rgba(255,255,255,.16)","--sh":"rgba(0,40,20,.5)"},halftone:{"--tint":"#fff","--hi":"rgba(255,255,255,.15)","--sh":"rgba(0,0,60,.45)"},prism:{"--tint":"rgba(255,255,255,.88)","--hi":"rgba(255,255,255,.08)","--sh":"rgba(0,0,0,.6)"}},v=({finish:a,title:f,subtitle:g,label:j,amount:k,className:o})=>{let p=(0,c.useRef)(null),v=(0,i.f)(),w=(0,c.useRef)(v),x=(0,c.useRef)({x:.5,y:.65,tx:.5,ty:.65,h:0,th:0});return(0,c.useEffect)(()=>{w.current=v;let a=p.current;if(!a)return;let b=x.current;return n(a,{reducedMotion:v,onMove:(a,c)=>{b.tx=a,b.ty=1-c,b.th=1},onLeave:()=>{b.th=0}})},[v]),(0,c.useEffect)(()=>{let b=p.current;if(!b)return;let c=document.createElement("canvas");c.className=l.default.canvas,c.setAttribute("aria-hidden","true");let d=c.getContext("webgl2",{antialias:!1,premultipliedAlpha:!1,alpha:!1,preserveDrawingBuffer:!0});if(!d)return;let e=(0,h.L)(d,q,r+s[a]);if(!e)return void(0,h.U)(d);let f={res:d.getUniformLocation(e,"uRes"),time:d.getUniformLocation(e,"uTime"),mouse:d.getUniformLocation(e,"uMouse"),hover:d.getUniformLocation(e,"uHover"),cells:d.getUniformLocation(e,"uCells"),line:d.getUniformLocation(e,"uLine")};b.prepend(c);let g=x.current,i=!0,j=new IntersectionObserver(([a])=>{i=a.isIntersecting},{rootMargin:"100px"});j.observe(b);let k=performance.now(),m=0,n=a=>{let e,j,l;m=requestAnimationFrame(n),i&&(e=Math.min(window.devicePixelRatio||1,2),j=Math.max(2,Math.round(b.clientWidth*e)),l=Math.max(2,Math.round(b.clientHeight*e)),(c.width!==j||c.height!==l)&&(c.width=j,c.height=l),g.x+=(g.tx-g.x)*.1,g.y+=(g.ty-g.y)*.1,g.h+=(g.th-g.h)*.06,d.viewport(0,0,j,l),d.uniform2f(f.res,j,l),d.uniform1f(f.time,w.current?8:(a-k)/1e3+6),d.uniform2f(f.mouse,g.x,g.y),d.uniform1f(f.hover,g.h),d.uniform1f(f.cells,Math.max(20,Math.min(42,Math.round(l/e/7.4)))),d.uniform1f(f.line,1.6*Math.max(.7,Math.min(3.2,l/280))),(0,h.D)(d),b.dataset.gl="on")};return m=requestAnimationFrame(n),()=>{cancelAnimationFrame(m),j.disconnect(),(0,h.U)(d),c.remove(),delete b.dataset.gl}},[a]),(0,b.jsxs)("div",{ref:p,className:`${l.default.card} ${d.f.variable} ${e.f.variable} ${o??""}`,style:{...u[a],background:t[a]},role:"img","aria-label":j,children:["prism"===a&&(0,b.jsxs)("svg",{className:l.default.cut,viewBox:"0 0 164 100","aria-hidden":"true","data-morph-plate":"",children:[(0,b.jsx)("rect",{width:"164",height:"100",fill:"#000"}),(0,b.jsx)("path",{d:"M20.28 55.45Q17.87 55.45 16.07 54.52Q14.26 53.6 13.3 51.91Q12.33 50.21 12.33 47.89L12.33 35.12L15.97 35.12L15.97 47.89Q15.97 49.99 17.09 51.14Q18.21 52.28 20.28 52.28Q22.35 52.28 23.49 51.14Q24.62 49.99 24.62 47.89L24.62 35.12L28.26 35.12L28.26 47.89Q28.26 50.21 27.28 51.91Q26.3 53.6 24.52 54.52Q22.75 55.45 20.28 55.45ZM34.31 55Q32.69 55 31.71 54.16Q30.73 53.32 30.73 51.47L30.73 35.12L34.31 35.12L34.31 51.11Q34.31 51.67 34.6 51.95Q34.9 52.23 35.43 52.23L36.52 52.23L36.52 55ZM42.46 55Q40.22 55 39.17 53.96Q38.12 52.93 38.12 50.72L38.12 36.55L41.7 36.55L41.7 50.38Q41.7 51.42 42.15 51.82Q42.6 52.23 43.55 52.23L45.65 52.23L45.65 55ZM35.76 42.82L35.76 40.05L45.65 40.05L45.65 42.82ZM47.27 55L47.27 40.05L50.63 40.05L50.77 44.19L50.46 44.14Q50.79 41.98 51.73 41.01Q52.67 40.05 54.29 40.05L55.67 40.05L55.67 43.13L54.27 43.13Q53.12 43.13 52.36 43.46Q51.61 43.8 51.23 44.51Q50.85 45.23 50.85 46.38L50.85 55ZM60.76 55.34Q58.41 55.34 56.98 54.26Q55.56 53.18 55.56 51.25Q55.56 49.32 56.76 48.22Q57.96 47.13 60.43 46.66L65.38 45.68Q65.38 44.08 64.66 43.28Q63.93 42.48 62.5 42.48Q61.21 42.48 60.47 43.09Q59.73 43.69 59.45 44.81L55.81 44.64Q56.26 42.26 57.99 40.99Q59.73 39.71 62.5 39.71Q65.69 39.71 67.33 41.32Q68.97 42.93 68.97 45.93L68.97 51.36Q68.97 51.95 69.18 52.17Q69.39 52.4 69.81 52.4L70.28 52.4L70.28 55Q70.12 55.06 69.74 55.08Q69.36 55.11 68.97 55.11Q68.04 55.11 67.32 54.82Q66.59 54.52 66.2 53.78Q65.8 53.04 65.8 51.75L66.11 51.98Q65.89 52.96 65.15 53.73Q64.4 54.5 63.28 54.92Q62.16 55.34 60.76 55.34ZM61.49 52.73Q62.7 52.73 63.56 52.26Q64.43 51.78 64.91 50.94Q65.38 50.1 65.38 48.95L65.38 48.11L61.52 48.9Q60.32 49.15 59.8 49.64Q59.28 50.13 59.28 50.91Q59.28 51.78 59.85 52.26Q60.43 52.73 61.49 52.73ZM71.13 55L71.13 35.12L74.71 35.12L74.71 43.46L74.27 43.46Q74.49 42.18 75.16 41.35Q75.83 40.52 76.81 40.12Q77.79 39.71 78.97 39.71Q80.62 39.71 81.76 40.43Q82.89 41.14 83.46 42.43Q84.04 43.72 84.04 45.4L84.04 55L80.45 55L80.45 46.26Q80.45 44.44 79.84 43.53Q79.22 42.62 77.91 42.62Q76.45 42.62 75.58 43.58Q74.71 44.53 74.71 46.35L74.71 55ZM91.21 55.34Q88.94 55.34 87.61 53.84Q86.28 52.34 86.28 49.68L86.28 40.05L89.87 40.05L89.87 48.78Q89.87 50.66 90.5 51.54Q91.13 52.42 92.41 52.42Q93.87 52.42 94.67 51.46Q95.47 50.49 95.47 48.64L95.47 40.05L99.05 40.05L99.05 55L95.77 55L95.69 50.88L96.14 51.02Q95.8 53.15 94.54 54.24Q93.28 55.34 91.21 55.34ZM101.69 55L101.69 40.05L104.93 40.05L105.05 43.72L104.71 43.55Q104.96 42.34 105.59 41.49Q106.22 40.64 107.13 40.17Q108.04 39.71 109.13 39.71Q111.04 39.71 112.21 40.79Q113.39 41.87 113.7 43.74L113.22 43.74Q113.47 42.43 114.09 41.55Q114.71 40.66 115.64 40.19Q116.58 39.71 117.76 39.71Q119.3 39.71 120.42 40.37Q121.54 41.03 122.14 42.29Q122.74 43.55 122.74 45.4L122.74 55L119.16 55L119.16 46.32Q119.16 44.47 118.53 43.55Q117.9 42.62 116.61 42.62Q115.74 42.62 115.13 43.07Q114.51 43.52 114.19 44.37Q113.87 45.23 113.87 46.43L113.87 55L110.53 55L110.53 46.43Q110.53 44.58 109.97 43.6Q109.41 42.62 108.04 42.62Q107.17 42.62 106.57 43.07Q105.97 43.52 105.62 44.37Q105.27 45.23 105.27 46.43L105.27 55ZM129.37 55.34Q127.02 55.34 125.59 54.26Q124.16 53.18 124.16 51.25Q124.16 49.32 125.36 48.22Q126.57 47.13 129.03 46.66L133.99 45.68Q133.99 44.08 133.26 43.28Q132.53 42.48 131.1 42.48Q129.82 42.48 129.07 43.09Q128.33 43.69 128.05 44.81L124.41 44.64Q124.86 42.26 126.6 40.99Q128.33 39.71 131.1 39.71Q134.3 39.71 135.93 41.32Q137.57 42.93 137.57 45.93L137.57 51.36Q137.57 51.95 137.78 52.17Q137.99 52.4 138.41 52.4L138.89 52.4L138.89 55Q138.72 55.06 138.34 55.08Q137.96 55.11 137.57 55.11Q136.65 55.11 135.92 54.82Q135.19 54.52 134.8 53.78Q134.41 53.04 134.41 51.75L134.72 51.98Q134.49 52.96 133.75 53.73Q133.01 54.5 131.89 54.92Q130.77 55.34 129.37 55.34ZM130.1 52.73Q131.3 52.73 132.17 52.26Q133.04 51.78 133.51 50.94Q133.99 50.1 133.99 48.95L133.99 48.11L130.12 48.9Q128.92 49.15 128.4 49.64Q127.88 50.13 127.88 50.91Q127.88 51.78 128.46 52.26Q129.03 52.73 130.1 52.73ZM139.92 55L139.92 40.05L143.17 40.05L143.31 44.25L142.89 44.08Q143.11 42.51 143.81 41.56Q144.51 40.61 145.52 40.16Q146.53 39.71 147.73 39.71Q149.38 39.71 150.52 40.44Q151.65 41.17 152.24 42.44Q152.83 43.72 152.83 45.4L152.83 55L149.24 55L149.24 46.54Q149.24 45.28 148.99 44.42Q148.74 43.55 148.16 43.09Q147.59 42.62 146.64 42.62Q145.21 42.62 144.36 43.63Q143.5 44.64 143.5 46.54L143.5 55Z",fill:"#fff",stroke:"#fff",strokeWidth:"1.6",strokeLinejoin:"round"})]}),(0,b.jsx)(m,{title:f,subtitle:g,amount:k})]})};var w=a.i(237954);let x={"aster-black":{dark:[.045,.045,.05],mid:[.125,.125,.135],light:[.42,.42,.44],fringe:.2,strength:.24,q0:-.02,edgeColor:[.82,.82,.84],edgeStrength:1,rim:0,grain:.05},"bionic-gold":{dark:[.3,.19,.05],mid:[.7,.54,.26],light:[.93,.81,.52],fringe:.7,strength:.15,q0:-.02,edgeColor:[.9,.8,.58],edgeStrength:.8,rim:.12,grain:.03},"space-silver":g.n},y={"aster-black":w.default.black,"bionic-gold":w.default.gold,"space-silver":w.default.silver},z=({finish:a,title:f,subtitle:j,label:k,amount:l,className:m})=>{let o=(0,c.useRef)(null),p=(0,c.useRef)(null),q=(0,c.useRef)(a),r=(0,i.f)();return(0,c.useEffect)(()=>{let a=o.current;if(!a)return;let b=null,c=null,d=null,e=new IntersectionObserver(([f])=>{f.isIntersecting&&(e.disconnect(),(()=>{if(b)return;if((d=document.createElement("canvas")).className=w.default.gl,d.setAttribute("aria-hidden","true"),!(b=(a=>{let b=a.getContext("webgl",{antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!b)return null;let c=(0,h.L)(b,g.V,g.L);return c?{draw:(d,e,f)=>{let g=Math.min(window.devicePixelRatio||1,2);a.width=Math.max(2,Math.round(d*g)),a.height=Math.max(2,Math.round(e*g)),b.viewport(0,0,a.width,a.height),b.uniform2f(b.getUniformLocation(c,"uRes"),a.width,a.height),b.uniform1f(b.getUniformLocation(c,"uDpr"),g),b.uniform3fv(b.getUniformLocation(c,"uDark"),f.dark),b.uniform3fv(b.getUniformLocation(c,"uMid"),f.mid),b.uniform3fv(b.getUniformLocation(c,"uLight"),f.light),b.uniform1f(b.getUniformLocation(c,"uFringe"),f.fringe),b.uniform1f(b.getUniformLocation(c,"uStrength"),f.strength),b.uniform1f(b.getUniformLocation(c,"uQ0"),f.q0),b.uniform3fv(b.getUniformLocation(c,"uEdgeC"),f.edgeColor),b.uniform1f(b.getUniformLocation(c,"uEdgeS"),f.edgeStrength),b.uniform1f(b.getUniformLocation(c,"uRim"),f.rim),b.uniform1f(b.getUniformLocation(c,"uGrain"),f.grain),b.uniform1f(b.getUniformLocation(c,"uLine"),0),b.uniform1f(b.getUniformLocation(c,"uBevel"),0),b.uniform1f(b.getUniformLocation(c,"uSa"),1),b.uniform2f(b.getUniformLocation(c,"uTilt"),0,0),b.uniform1f(b.getUniformLocation(c,"uHolo"),0),b.uniform1f(b.getUniformLocation(c,"uSw"),0),(0,h.D)(b)},dispose:()=>(0,h.U)(b)}:((0,h.U)(b),null)})(d))){d=null;return}a.prepend(d),a.dataset.gl="on";let e=b;p.current=()=>e.draw(a.clientWidth,a.clientHeight,x[q.current]),(c=new ResizeObserver(()=>p.current?.())).observe(a),p.current()})())},{rootMargin:"300px 0px"});return e.observe(a),()=>{e.disconnect(),c?.disconnect(),b?.dispose(),d?.remove(),p.current=null,delete a.dataset.gl}},[]),(0,c.useEffect)(()=>{q.current=a,p.current?.()},[a]),(0,c.useEffect)(()=>{let a=o.current;return a?n(a,{reducedMotion:r}):void 0},[r]),(0,b.jsxs)("div",{ref:o,className:`${w.default.card} ${y[a]} ${d.f.variable} ${e.f.variable} ${m??""}`,role:"img","aria-label":k,children:[(0,b.jsxs)("div",{className:w.default.tag,children:[l&&(0,b.jsx)("span",{className:w.default.amount,children:l}),(0,b.jsx)("span",{className:w.default.t1,children:f}),(0,b.jsx)("span",{className:w.default.t2,children:j})]}),(0,b.jsxs)("i",{className:w.default.mark,"aria-hidden":"true",children:[(0,b.jsx)("b",{className:w.default.markShadow}),(0,b.jsx)("b",{className:w.default.markHighlight}),(0,b.jsx)("b",{className:w.default.markFill})]})]})};a.s(["VoucherCard",0,({finish:a,...c})=>(0,f._)(a)?(0,b.jsx)(p,{finish:a,...c},a):(0,f.P)(a)?(0,b.jsx)(v,{finish:a,...c},a):(0,b.jsx)(z,{finish:a,...c})],348059)},412191,a=>{var b=a.i(617359);a.s(["f",0,a=>(0,b.v)(`voucher/${a}`)])}]})(),497161,a=>{a.v({frame:"DeEOoG_frame",item:"DeEOoG_item",layer:"DeEOoG_layer",list:"DeEOoG_list",listWrap:"DeEOoG_listWrap",photo:"DeEOoG_photo",pin:"DeEOoG_pin",root:"DeEOoG_root",side:"DeEOoG_side",wrap:"DeEOoG_wrap"})},237954,a=>{a.v({amount:"mn6KRG_amount",black:"mn6KRG_black",card:"mn6KRG_card",gl:"mn6KRG_gl",gold:"mn6KRG_gold",mark:"mn6KRG_mark",markFill:"mn6KRG_markFill",markHighlight:"mn6KRG_markHighlight",markShadow:"mn6KRG_markShadow",silver:"mn6KRG_silver",t1:"mn6KRG_t1",t2:"mn6KRG_t2",tag:"mn6KRG_tag"})},634302,a=>{a.v({amount:"_2ahnla_amount",canvas:"_2ahnla_canvas",card:"_2ahnla_card",cut:"_2ahnla_cut",l1:"_2ahnla_l1",l2:"_2ahnla_l2",label:"_2ahnla_label",logo:"_2ahnla_logo"})}]);

//# debugId=e3a52fda-54ef-d050-9c71-f056a95e44f4
//# sourceMappingURL=3kuv-x9sjv39a.js.map
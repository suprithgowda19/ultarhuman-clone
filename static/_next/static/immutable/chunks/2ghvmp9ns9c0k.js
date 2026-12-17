;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="caab44dd-fc5a-a508-a070-669cad228552")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[946752,a=>{var b=a.i(887677);let c={className:b.default.className,style:{fontFamily:"'Instrument Serif', 'Instrument Serif Fallback', Georgia, serif",fontWeight:400}};null!=b.default.variable&&(c.variable=b.default.variable),a.s(["f",0,c],946752)},501484,a=>{var b=a.i(843476),c=a.i(326760),d=a.i(503865);a.s(["f",0,({heading:a,text:e})=>(0,b.jsx)("div",{className:d.default.centred,children:(0,b.jsx)(c.f,{heading:a,text:e,link:"https://ultrahuman.com/pulsomics"})})])},210066,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(139014),e=a.i(948148),f=a.i(841658),g=a.i(573112),h=a.i(484404);let i="UGGz7onQ";a.s(["f",0,({source:a="web",typeformId:j=i})=>{let k=(0,e.f)("common");(0,d.f)(!0);let l=(0,c.useMemo)(()=>(0,g.E)({utm_source:(0,g.r)("pulsomics"),utm_medium:a,utm_campaign:"pulsomics_partnerships"}),[a]);return(0,b.jsx)("div",{className:h.default.modalRoot,children:(0,b.jsx)("div",{className:h.default.typeformContainer,children:(0,b.jsx)(f.TypeformSnippet,{typeformId:j,frameTitle:k("pulsomics.partnerTypeform.frameTitle"),className:"typeform-container",trackingParams:l})})})}])},251487,a=>{let b=()=>"ultrahuman://pulsomics_entry?target=join",c=()=>{if("u"<typeof navigator)return"other";let a=navigator.userAgent,b=/Macintosh/.test(a)&&"maxTouchPoints"in navigator&&navigator.maxTouchPoints>1;return/iPhone|iPad|iPod/.test(a)||b?"ios":/Android/.test(a)?"android":"other"};a.s(["F",0,a=>a?`ultrahuman://pulsomics_entry?target=join_study&id=${encodeURIComponent(a)}`:b(),"J",0,b,"O",0,a=>{let b=c();if("other"===b)return!1;let d=!1,e=()=>{d=!0};return document.addEventListener("visibilitychange",e,{once:!0}),window.addEventListener("pagehide",e,{once:!0}),window.addEventListener("blur",e,{once:!0}),window.setTimeout(()=>{document.removeEventListener("visibilitychange",e),window.removeEventListener("pagehide",e),window.removeEventListener("blur",e),d||document.hidden||(window.location.href="ios"===b?"https://apps.apple.com/us/app/ultrahuman/id1491286709":"https://play.google.com/store/apps/details?id=com.ultrahuman.android")},1200),window.location.href=a,!0},"y",0,c])},312115,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(342136);let e=2,f=0,g=.18,h=.65,i=1,j=.05,k=.8,l=3.2,m=!0,n=2.6,o=.08,p=.8,q=1,r=148,s=.9,t=-18,u=.62,v=1,w=.5,x=4,y=1.4,z=1.7,A=4,B=3,C=20,D=.02,E={bg:"#F1F3FE",dark:"#101A4D",highlight:"#1539F5",mid:"#3A4BA8",glitter:"#1539F5"},F=v+w+x+y+z+A;var G=a.i(464861),H=a.i(904951);let I=[{label:"HbA1c",value:"5.2 %",at:{x:.28,y:.18}},{label:"VO₂ max",value:"52.4 mL/kg/min",at:{x:.72,y:.34}},{label:"Blood pressure",value:"118/76 mmHg",at:{x:.25,y:.6}},{label:"Woke rested",value:"8/10",at:{x:.73,y:.79}}],J=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]].map(a=>a.map(a=>a/16)),K=a=>a<.5?2*a*a:1-(-2*a+2)**2/2,L=a=>{let b=parseInt(a.slice(1),16);return{r:b>>16&255,g:b>>8&255,b:255&b}},M={expand:0,whiteFade:0,plusActive:0,plusFadeOut:0,plusTime:0,darkShrink:0},N=(a,b)=>{let c=.9+.7*b,d=Math.max(0,a-1.2*b),e=Math.floor(d/c),f=d%c,g=Math.PI/4*e;return f<.15?g+K(f/.15)*(Math.PI/4):g+Math.PI/4},O=(0,G._)("/web_v2/pulsomics-1/nights/body.png");a.s(["default",0,({palette:a,transparent:A=!1,leaders:G=!1}={})=>{let P=(0,c.useRef)(null),Q=(0,c.useRef)(null),R=(0,c.useRef)([]),S=(0,c.useRef)([]),T=(0,c.useRef)([]);return(0,c.useEffect)(()=>{let b=P.current,c=Q.current;if(!b||!c)return;let G=c.getContext("2d");if(!G)return;let H=window.matchMedia("(prefers-reduced-motion: reduce)").matches,U={...E,...a},V=0,W=!0,X=0,Y=null,Z=0,$=0,_=!1,aa=!1,ab=!1,ac=null,ad="",ae=[],af=1,ag=1,ah=()=>{af=Math.min(window.devicePixelRatio||1,2),ac=null,ad="";let a=b.clientWidth,d=Math.round(700*a/640);c.width=Math.round(a*af),c.height=Math.round(d*af),ag=a*af/760},ai=a=>{let b;if(!Y)return;A&&G.clearRect(0,0,c.width,c.height);let E=H?M:(a=>{let b=a%F,c=v,d=c+w,e=d+x,f=e+y;if(b<c)return{...M,expand:K(b/c)};if(b<d){let a=K((b-c)/w);return{...M,expand:1,whiteFade:a,darkShrink:a}}if(b<e)return{expand:1,whiteFade:1,plusActive:1,plusFadeOut:0,plusTime:b-d,darkShrink:1};if(b<f)return{expand:1,whiteFade:1,plusActive:1,plusFadeOut:(b-e)/y,plusTime:b-d,darkShrink:1};if(b<f+z){let a=1-K((b-f)/z);return{...M,expand:a,whiteFade:a,darkShrink:a}}return M})(a),O=e+E.expand*B,P=(1-E.expand)/ag*1.1,Q=O+(f+E.expand*C),V=Math.floor(760/Q),X=Math.floor(831/Q),af=1+E.expand*D,ah=0===E.expand,ai=`${V}x${X}x${c.width}`;if(ah&&ac&&ad===ai){G.save(),G.imageSmoothingEnabled=!1,G.drawImage(ac,0,0,c.width,c.height),G.scale(ag,ag);for(let b=0;b<ae.length;b+=1){let c=ae[b],d=.5*Math.sin(a*n*3+7.3*c.gx+13.7*c.gy)+.5,e=Math.max(0,Math.min(1,.3+.7*d+Math.sin(a*n*1.5+3.1*c.gx+5.9*c.gy)*q));if(e<.01)continue;let f=L(U.glitter);G.strokeStyle=`rgba(${Math.min(255,Math.round(c.r+f.r*p*d))},${Math.min(255,Math.round(c.g+f.g*p*d))},${Math.min(255,Math.round(c.b+f.b*p*d))},${e})`,G.lineWidth=l,G.strokeRect(c.cx-c.rw/2,c.cy-c.rw/2,c.rw,c.rw)}G.restore();return}G.save(),G.scale(ag,ag),A||(G.fillStyle=U.bg,G.fillRect(0,0,760,831)),G.translate(380,415.5),G.scale(af,af),G.translate(-380,-415.5);let aj=(760-V*Q)/2,ak=(831-X*Q)/2,al=(b=r,()=>{b|=0;let a=Math.imul((b=b+0x6d2b79f5|0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}),am=[],an=L(U.dark),ao=L(U.highlight),ap=L(U.mid),aq=L(U.glitter);for(let b=0;b<X;b+=1)for(let c=0;c<V;c+=1){let d,e=Math.floor(c/V*Z),f=(Math.floor(b/X*$)*Z+e)*4;if(Y[f+3]<10){al();continue}let r=Y[f],v=Y[f+1],w=Y[f+2],x=(.299*r+.587*v+.114*w)/255,y=(x=Math.max(0,Math.min(1,x=(x-.5)*s+.5+t/255)))<g,z=x>h;y||z||(J[b%4][c%4]>(x-g)/(h-g+.001)*i+(1-i)*.5?y=!0:z=!0);let A=al(),B=y&&A<u;d=y?O*(E.darkShrink>0&&!(B&&E.plusActive>0)?1-.8*E.darkShrink:1)+P:O*(j+(k-j)*x);let C=y?an:z?ao:ap,D=C.r,F=C.g,H=C.b;if(y||(D=Math.round((C.r+r)/2),F=Math.round((C.g+v)/2),H=Math.round((C.b+w)/2)),E.expand>0){let a=y?an.r:255,b=y?an.g:255,c=y?an.b:255;D=Math.round(D+(a-D)*E.expand),F=Math.round(F+(b-F)*E.expand),H=Math.round(H+(c-H)*E.expand)}let I=!y&&E.whiteFade>0?1-E.whiteFade:1;if(m&&z&&I>.1&&al()<o){ah&&ad!==ai&&am.push({cx:aj+c*Q+O/2,cy:ak+b*Q+O/2,rw:O*(j+(k-j)*x),r:Math.round((ao.r+r)/2),g:Math.round((ao.g+v)/2),b:Math.round((ao.b+w)/2),gx:c,gy:b});let d=.5*Math.sin(a*n*3+7.3*c+13.7*b)+.5;I=Math.max(0,Math.min(1,(.3+.7*d+Math.sin(a*n*1.5+3.1*c+5.9*b)*q)*(1-E.whiteFade))),D=Math.min(255,Math.round(D+aq.r*p*d)),F=Math.min(255,Math.round(F+aq.g*p*d)),H=Math.min(255,Math.round(H+aq.b*p*d))}if(I<.01)continue;let K=aj+c*Q+O/2,L=ak+b*Q+O/2,M=`rgba(${D},${F},${H},${I})`;if(B&&E.plusActive>0){let a=E.plusTime-1.5*A,b=(7.3*A+.17)%1;if(a>0&&(0===E.plusFadeOut||b>E.plusFadeOut)){let b=N(a,A),c=2*O,d=c/2,e=.22*c;G.save(),G.translate(K,L),G.rotate(b),G.fillStyle=M,G.fillRect(-d,-e/2,c,e),G.fillRect(-e/2,-d,e,c),G.restore()}}else y?(G.fillStyle=M,G.fillRect(K-d/2,L-d/2,d,d)):(G.strokeStyle=M,G.lineWidth=l,G.strokeRect(K-d/2,L-d/2,d,d))}if(G.restore(),ah&&ad!==ai){let a=document.createElement("canvas");a.width=c.width,a.height=c.height;let b=a.getContext("2d");b&&(b.drawImage(c,0,0),ac=a,ad=ai,ae=am)}let ar=E.plusActive>0,as=E.plusFadeOut>0,at=+!!ar;ar&&!_&&I.forEach((a,b)=>{let c=R.current[b];c&&(c.style.left=`${100*a.at.x}%`,c.style.top=`${100*a.at.y}%`);let e=S.current[b];e&&(e.textContent=a.label.toUpperCase());let f=T.current[b];f&&(f.textContent="",window.setTimeout(()=>{W&&f&&(0,d.u)(f,a.value,800)},120+190*b))}),as&&!aa&&(ab=!0,T.current.forEach((a,b)=>{let c=a?.textContent??"",e=R.current[b],f=120*b;if(!a||!c){e&&(e.style.opacity="0");return}window.setTimeout(()=>{let b,e;W&&a&&(b=performance.now(),e=f=>{let g=Math.min((f-b)/800,1);if(g>=1){a.textContent="";return}let h=Math.ceil((1-g)*c.length),i="";for(let a=0;a<c.length;a+=1)a<h?i+=c[a]:" "===c[a]?i+=" ":i+=d.k[Math.floor(Math.random()*d.k.length)];a.textContent=i,requestAnimationFrame(e)},requestAnimationFrame(e))},f),window.setTimeout(()=>{W&&e&&(e.style.opacity="0")},f+700)})),ar||(ab=!1),_=ar,aa=as,ab||R.current.forEach(a=>{a&&(a.style.opacity=String(at))})},aj=()=>{W&&(ai((performance.now()-X)/1e3),V=requestAnimationFrame(aj))},ak=()=>{V&&cancelAnimationFrame(V),V=0},al=new IntersectionObserver(a=>a.forEach(a=>a.isIntersecting?(()=>{if(!V&&Y){if(X=performance.now(),H)return void ai(0);V=requestAnimationFrame(aj)}})():ak()),{threshold:.05}),am=new Image;am.crossOrigin="anonymous",am.onload=()=>{if(!W)return;Z=am.width,$=am.height;let a=document.createElement("canvas");a.width=Z,a.height=$;let c=a.getContext("2d",{willReadFrequently:!0});c&&(c.drawImage(am,0,0),Y=c.getImageData(0,0,Z,$).data,ah(),al.observe(b))},am.src=O;let an=()=>{ah(),Y&&ai((performance.now()-X)/1e3)};return window.addEventListener("resize",an),()=>{W=!1,ak(),al.disconnect(),window.removeEventListener("resize",an)}},[a,A]),(0,b.jsxs)("div",{ref:P,className:H.default.frame,style:{...A?{background:"transparent"}:{},...G?{overflow:"visible"}:{}},role:"img","aria-label":"A body dissolving into a grid of readings and reassembling",children:[(0,b.jsx)("canvas",{ref:Q,className:H.default.surface}),I.map((a,c)=>(0,b.jsxs)("div",{ref:a=>{R.current[c]=a},className:H.default.readout,"data-leaders":G?"":void 0,"data-side":a.at.x<.5?"left":"right",style:{"--readout-x":`${100*a.at.x}%`,"--readout-y":`${100*a.at.y}%`},"aria-hidden":"true",children:[(0,b.jsx)("span",{ref:a=>{S.current[c]=a},className:H.default.rLabel,children:a.label}),(0,b.jsxs)("div",{className:H.default.rFrame,children:[(0,b.jsx)("span",{className:`${H.default.rDot} ${H.default.rDotTop} ${H.default.rDotLeft}`}),(0,b.jsx)("span",{className:`${H.default.rDot} ${H.default.rDotBottom} ${H.default.rDotLeft}`}),(0,b.jsx)("span",{className:`${H.default.rDot} ${H.default.rDotTop} ${H.default.rDotRight}`}),(0,b.jsx)("span",{className:`${H.default.rDot} ${H.default.rDotBottom} ${H.default.rDotRight}`}),(0,b.jsx)("span",{ref:a=>{T.current[c]=a},className:H.default.rValue,children:a.value})]})]},a.label))]})}],312115)},670061,a=>{var b=a.i(843476),c=a.i(271645);let d="rgba(255, 255, 255, 0.1)",e=[{from:2.997,to:121.667},{from:127.671,to:357.004}],f=(a,b,c,d)=>{let e=d=>{let e=d*Math.PI/180;return[a+c*Math.sin(e),b-c*Math.cos(e)]},[f,g]=e(d.from),[h,i]=e(d.to),j=+(d.to-d.from>180);return`M${f.toFixed(2)} ${g.toFixed(2)}A${c} ${c} 0 ${j} 1 ${h.toFixed(2)} ${i.toFixed(2)}`},g=[{label:"Live today",stroke:"#1539F5"},{label:"Exploratory",stroke:"#8CA0FF"}].map((a,b)=>({...a,d:f(650,546,352,e[b])})),h="#1539F5",i="#8CA0FF",j=[{label:"Cardiovascular",dot:{x:794.3576,y:242.5912},sin:.42964,cos:.903,deep:!0},{label:"Metabolic",dot:{x:947.5831,y:389.9862},sin:.88566,cos:.46433,deep:!0},{label:"Nervous",dot:{x:981.6569,y:599.8487},sin:.98707,cos:-.16026,deep:!0},{label:"Respiratory",dot:{x:817.4354,y:837.3098},sin:.49832,cos:-.86699,deep:!1},{label:"Endocrine",dot:{x:609.0519,y:879.4955},sin:-.12187,cos:-.99255,deep:!1},{label:"Renal",dot:{x:417.0639,y:788.1503},sin:-.69326,cos:-.72069,deep:!1},{label:"Hepatic",dot:{x:318.3431,y:599.8487},sin:-.98707,cos:-.16026,deep:!1},{label:"Immune",dot:{x:352.4169,y:389.9862},sin:-.88566,cos:.46433,deep:!1},{label:"Musculoskeletal",dot:{x:505.6424,y:242.5912},sin:-.42964,cos:.903,deep:!1}].map(a=>.3>=Math.abs(a.sin)?{label:a.label,dot:a.dot,text:{x:a.dot.x,y:a.dot.y+(a.cos>0?-34:34),anchor:"middle"},deep:a.deep}:{label:a.label,dot:a.dot,text:{x:a.dot.x+34*a.sin,y:a.dot.y-34*a.cos,anchor:a.sin>0?"start":"end"},deep:a.deep}),k=a=>["Cardiovascular","Metabolic","Nervous"].includes(a)?h:i,l=[{from:"Cardiovascular",to:"Respiratory",stroke:"#1539F5",opacity:.6,width:1.7,d:"M794.40 242.60C693.30 455.00 700.20 633.40 817.40 837.30"},{from:"Cardiovascular",to:"Nervous",stroke:"#1539F5",opacity:.6,width:1.7,d:"M794.40 242.60C684.60 473.20 729.60 558.90 981.70 599.80"},{from:"Cardiovascular",to:"Metabolic",stroke:"#1539F5",opacity:.6,width:1.7,d:"M794.40 242.60C699.10 442.80 751.20 493.00 947.60 390.00"},{from:"Cardiovascular",to:"Renal",stroke:"#1539F5",opacity:.34,width:1.15,d:"M794.40 242.60C689.00 464.10 587.10 611.40 417.10 788.20"},{from:"Cardiovascular",to:"Endocrine",stroke:"#1539F5",opacity:.34,width:1.15,d:"M794.40 242.60C694.80 451.90 637.30 649.40 609.10 879.50"},{from:"Cardiovascular",to:"Musculoskeletal",stroke:"#1539F5",opacity:.2,width:.9,d:"M794.40 242.60C681.80 479.30 618.20 479.30 505.60 242.60"},{from:"Respiratory",to:"Nervous",stroke:"#8CA0FF",opacity:.6,width:1.7,d:"M817.40 837.30C700.20 633.40 749.50 562.20 981.70 599.80"},{from:"Respiratory",to:"Immune",stroke:"#8CA0FF",opacity:.2,width:.9,d:"M817.40 837.30C690.20 615.90 578.60 508.60 352.40 390.00"},{from:"Nervous",to:"Endocrine",stroke:"#1539F5",opacity:.34,width:1.15,d:"M981.70 599.80C762.80 564.30 636.10 659.40 609.10 879.50"},{from:"Nervous",to:"Musculoskeletal",stroke:"#1539F5",opacity:.34,width:1.15,d:"M981.70 599.80C739.50 560.50 611.00 464.10 505.60 242.60"},{from:"Nervous",to:"Immune",stroke:"#1539F5",opacity:.2,width:.9,d:"M981.70 599.80C752.80 562.70 557.70 497.60 352.40 390.00"},{from:"Metabolic",to:"Hepatic",stroke:"#1539F5",opacity:.6,width:1.7,d:"M947.60 390.00C715.50 511.70 577.00 557.80 318.30 599.80"},{from:"Metabolic",to:"Endocrine",stroke:"#1539F5",opacity:.6,width:1.7,d:"M947.60 390.00C739.30 499.20 637.70 646.00 609.10 879.50"},{from:"Metabolic",to:"Renal",stroke:"#1539F5",opacity:.34,width:1.15,d:"M947.60 390.00C721.40 508.60 594.10 604.10 417.10 788.20"},{from:"Metabolic",to:"Immune",stroke:"#1539F5",opacity:.34,width:1.15,d:"M947.60 390.00C751.20 493.00 548.80 493.00 352.40 390.00"},{from:"Metabolic",to:"Musculoskeletal",stroke:"#1539F5",opacity:.34,width:1.15,d:"M947.60 390.00C730.30 503.90 611.00 464.10 505.60 242.60"},{from:"Endocrine",to:"Renal",stroke:"#8CA0FF",opacity:.34,width:1.15,d:"M609.10 879.50C637.30 649.40 577.80 621.10 417.10 788.20"},{from:"Endocrine",to:"Immune",stroke:"#8CA0FF",opacity:.2,width:.9,d:"M609.10 879.50C641.00 619.40 584.50 511.70 352.40 390.00"},{from:"Renal",to:"Hepatic",stroke:"#8CA0FF",opacity:.34,width:1.15,d:"M417.10 788.20C580.10 618.60 550.50 562.20 318.30 599.80"},{from:"Hepatic",to:"Immune",stroke:"#8CA0FF",opacity:.34,width:1.15,d:"M318.30 599.80C570.40 558.90 578.60 508.60 352.40 390.00"}],m=186/336,n=j.map(a=>{let b=Math.atan2(a.dot.x-650,-(a.dot.y-546));return{n:a,sin:Math.sin(b),cos:Math.cos(b)}}),o=+(335.2*m).toFixed(3),p=+(352*m).toFixed(3),q=(a,b)=>.3>=Math.abs(a)?-186*b+(b>0?-30:34):-208*b,r=p+1,s=Math.min(-r,...n.map(({sin:a,cos:b})=>q(a,b)-8)),t=Math.round(Math.max(r,...n.map(({sin:a,cos:b})=>q(a,b)+8))-s+36),u={x:283.5,y:Math.round(-s+18)},v=a=>Math.round(1e3*a)/1e3,w=n.map(({n:a,sin:b,cos:c})=>{let d={x:v(u.x+186*b),y:v(u.y-186*c)};return .3>=Math.abs(b)?{label:a.label,dot:d,text:{x:d.x,y:v(c>0?d.y-30:d.y+34),anchor:"middle"},deep:a.deep}:{label:a.label,dot:d,text:{x:v(d.x+22*b),y:v(d.y-22*c),anchor:b>0?"start":"end"},deep:a.deep}}),x=g.map((a,b)=>({...a,d:f(u.x,u.y,p,e[b])})),y=`translate(${(u.x-650*m).toFixed(3)} ${(u.y-546*m).toFixed(3)}) scale(${m.toFixed(5)})`,z=1.08/m;var A=a.i(989970);let B=[3.4,4.8],C=[.35,1.4],D=([a,b])=>a+Math.random()*(b-a),E=a=>{let b=Array.from({length:a},(a,b)=>b);for(let a=b.length-1;a>0;a-=1){let c=Math.floor(Math.random()*(a+1));[b[a],b[c]]=[b[c],b[a]]}return b},F=(a,b,{enabled:d=!0,dotR:e=3.17834,hubR:f=36,softFilterId:g="po-signal-soft"}={})=>{let h=(0,c.useRef)([]),i=(0,c.useRef)([]),j=(0,c.useRef)(new Set),k=(0,c.useRef)(!1);(0,c.useEffect)(()=>{let c=b.current;if(!c||!d||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let{base:l,core:m,glow:n,dots:o,hub:p,ends:q}=a.current,r=l.map(a=>{let b=a?.getAttribute("stroke-opacity");return b?parseFloat(b):1}),s=m.length;if(!s)return;let t=m.map(a=>a?a.getTotalLength():0);m.forEach((a,b)=>{if(!a)return;let c=t[b];A.U.set([a,n[b]],{strokeDasharray:`34 ${c}`,strokeDashoffset:34,opacity:0})});let u=a=>{if(!k.current)return;let b=(()=>{for(let a=0;a<2*s;a+=1){i.current.length||(i.current=E(s));let a=i.current.pop();if(void 0===a)break;if(!j.current.has(a))return a;i.current.unshift(a)}return null})();if(null===b)return;let c=t[b],d=m[b],v=n[b];if(!d||!c)return;j.current.add(b);let w=.5>Math.random(),x=.32>Math.random(),y=D(B)*(x?1.12:1);[d,v].forEach(a=>{a&&(x?a.setAttribute("filter",`url(#${g})`):a.removeAttribute("filter"))});let z=o[w?q[b].from:q[b].to],F=o[w?q[b].to:q[b].from],G=A.U.timeline({onComplete:()=>{j.current.delete(b),A.U.set([d,v],{opacity:0}),k.current&&A.U.delayedCall(D(C),()=>u(a))}}),H=l[b];if(H){let a=Math.min(1,2.1*r[b]);G.to(H,{attr:{"stroke-opacity":a},duration:.4,ease:"sine.out"},.05).to(H,{attr:{"stroke-opacity":r[b]},duration:.7,ease:"sine.inOut"},.05+y-.5)}z&&G.to(z,{attr:{r:1.89*e},duration:.22,ease:"power2.out"},0).to(z,{attr:{r:e},duration:.5,ease:"power2.inOut"},.22),G.to([d,v],{opacity:x?.58:1,duration:.35,ease:"none"},.05),G.fromTo([d,v],{strokeDashoffset:w?34:-c},{strokeDashoffset:w?-c:34,duration:y,ease:"power1.inOut"},.05),G.to([d,v],{opacity:0,duration:.45,ease:"none"},.05+y-.45),p&&G.to(p,{attr:{r:1.07*f},duration:.3,ease:"sine.out"},.05+.5*y).to(p,{attr:{r:f},duration:.6,ease:"sine.inOut"},.05+.5*y+.3),F&&G.to(F,{attr:{r:1.89*e},duration:.22,ease:"power2.out"},.05+y-.16).to(F,{attr:{r:e},duration:.5,ease:"power2.inOut"},.05+y+.06),h.current.push(G)},v=()=>{k.current=!1,A.U.globalTimeline.getChildren(!0,!0,!0).forEach(a=>{h.current.includes(a)&&a.kill()}),h.current.forEach(a=>a.kill()),h.current=[],j.current.clear(),m.forEach((a,b)=>{a&&A.U.set([a,n[b]],{opacity:0,strokeDashoffset:34})}),l.forEach((a,b)=>a&&A.U.set(a,{attr:{"stroke-opacity":r[b]}})),o.forEach(a=>a&&A.U.set(a,{attr:{r:e}})),p&&A.U.set(p,{attr:{r:f}})},w=new IntersectionObserver(a=>a.forEach(a=>a.isIntersecting?(()=>{if(!k.current){k.current=!0;for(let a=0;a<6;a+=1)A.U.delayedCall(.6*a+.5*Math.random(),()=>u(a))}})():v()),{threshold:.15});return w.observe(c),()=>{w.disconnect(),v()}},[a,b,d,e,f,g])};var G=a.i(134792);let H="#8CA0FF",I="#1539F5",J=new Map(j.map((a,b)=>[a.label,b])),K=l.map(a=>({from:J.get(a.from)??0,to:J.get(a.to)??0})),L=()=>({base:[],core:[],glow:[],dots:[],hub:null,ends:K});a.s(["default",0,({children:a,compact:e=!1})=>{let f=(0,c.useRef)(null),m=(()=>{let[a,b]=(0,c.useState)(null);return(0,c.useEffect)(()=>{let a=window.matchMedia("(min-width: 992px)"),c=()=>b(a.matches);return c(),a.addEventListener("change",c),()=>a.removeEventListener("change",c)},[]),a})(),n=(0,c.useRef)(L()),p=(0,c.useRef)(L());return F(n,f,{enabled:!e&&!0===m,dotR:4.5}),F(p,f,{enabled:e||!1===m,dotR:4,softFilterId:"po-signal-soft-m"}),(0,b.jsxs)("section",{ref:f,className:G.default.section,role:"region","aria-labelledby":"pulseomics-heading",children:[a,(0,b.jsxs)("figure",{className:G.default.figure,children:[(0,b.jsxs)("svg",{className:G.default.plot,viewBox:"208 161 884 770",role:"img","aria-label":"Nine body systems on a ring, each bound to the others through a single pulse",style:e?{display:"none"}:void 0,children:[(0,b.jsxs)("defs",{children:[(0,b.jsx)("filter",{id:"po-signal-soft",x:"-25%",y:"-25%",width:"150%",height:"150%",children:(0,b.jsx)("feGaussianBlur",{stdDeviation:"2.4"})}),l.map((a,c)=>{let d=j.find(b=>b.label===a.from),e=j.find(b=>b.label===a.to);return d&&e?(0,b.jsxs)("linearGradient",{id:`po-chord-${c}`,gradientUnits:"userSpaceOnUse",x1:d.dot.x,y1:d.dot.y,x2:e.dot.x,y2:e.dot.y,children:[(0,b.jsx)("stop",{offset:"0",stopColor:k(a.from)}),(0,b.jsx)("stop",{offset:"1",stopColor:k(a.to)})]},`g-${c}`):null})]}),(0,b.jsx)("circle",{cx:650,cy:546,r:335.2,fill:"none",stroke:d,strokeWidth:1.6}),g.map(a=>(0,b.jsx)("path",{d:a.d,fill:"none",stroke:a.stroke,strokeOpacity:.9,strokeWidth:2.8,strokeLinecap:"round"},a.label)),l.map((a,c)=>(0,b.jsx)("path",{ref:a=>{n.current.base[c]=a},d:a.d,fill:"none",stroke:`url(#po-chord-${c})`,strokeOpacity:.9*a.opacity,strokeWidth:a.width,strokeLinecap:"round"},`base-${c}`)),l.map((a,c)=>(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{ref:a=>{n.current.glow[c]=a},d:a.d,fill:"none",stroke:I,strokeOpacity:.2,strokeWidth:6*a.width,strokeLinecap:"round",opacity:0}),(0,b.jsx)("path",{ref:a=>{n.current.core[c]=a},d:a.d,fill:"none",stroke:H,strokeWidth:1.9*a.width,strokeLinecap:"round",opacity:0})]},`sig-${c}`)),j.map((a,c)=>(0,b.jsxs)("g",{children:[(0,b.jsx)("circle",{ref:a=>{n.current.dots[c]=a},cx:a.dot.x,cy:a.dot.y,r:4.5,fill:a.deep?h:i}),(0,b.jsx)("text",{className:G.default.nodeLabel,x:a.text.x,y:a.text.y,textAnchor:a.text.anchor,dominantBaseline:"middle",children:a.label})]},a.label))]}),(0,b.jsxs)("svg",{className:G.default.plotMobile,viewBox:`0 0 567 ${t}`,role:"img","aria-label":"Nine body systems on a ring, each bound to the others through a single pulse",style:e?{display:"block"}:void 0,children:[(0,b.jsxs)("defs",{children:[(0,b.jsx)("filter",{id:"po-signal-soft-m",x:"-25%",y:"-25%",width:"150%",height:"150%",children:(0,b.jsx)("feGaussianBlur",{stdDeviation:"4"})}),l.map((a,c)=>{let d=j.find(b=>b.label===a.from),e=j.find(b=>b.label===a.to);return d&&e?(0,b.jsxs)("linearGradient",{id:`po-chord-m-${c}`,gradientUnits:"userSpaceOnUse",x1:d.dot.x,y1:d.dot.y,x2:e.dot.x,y2:e.dot.y,children:[(0,b.jsx)("stop",{offset:"0",stopColor:k(a.from)}),(0,b.jsx)("stop",{offset:"1",stopColor:k(a.to)})]},`gm-${c}`):null})]}),(0,b.jsx)("circle",{cx:u.x,cy:u.y,r:o,fill:"none",stroke:d,strokeWidth:1.4}),x.map(a=>(0,b.jsx)("path",{d:a.d,fill:"none",stroke:a.stroke,strokeOpacity:.9,strokeWidth:2,strokeLinecap:"round"},a.label)),(0,b.jsxs)("g",{transform:y,children:[l.map((a,c)=>(0,b.jsx)("path",{ref:a=>{p.current.base[c]=a},d:a.d,fill:"none",stroke:`url(#po-chord-m-${c})`,strokeOpacity:.9*a.opacity,strokeWidth:a.width*z,strokeLinecap:"round"},`m-base-${c}`)),l.map((a,c)=>(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{ref:a=>{p.current.glow[c]=a},d:a.d,fill:"none",stroke:I,strokeOpacity:.2,strokeWidth:a.width*z*6,strokeLinecap:"round",opacity:0}),(0,b.jsx)("path",{ref:a=>{p.current.core[c]=a},d:a.d,fill:"none",stroke:H,strokeWidth:a.width*z*1.9,strokeLinecap:"round",opacity:0})]},`m-sig-${c}`))]}),w.map((a,c)=>(0,b.jsxs)("g",{children:[(0,b.jsx)("circle",{ref:a=>{p.current.dots[c]=a},cx:a.dot.x,cy:a.dot.y,r:4,fill:a.deep?h:i}),(0,b.jsx)("text",{className:G.default.mobileNodeLabel,x:a.text.x,y:a.text.y,textAnchor:a.text.anchor,dominantBaseline:"middle",children:a.label})]},a.label))]})]})]})}],670061)},512839,a=>{var b=a.i(442537);let c=[{id:"bangor-university",src:(0,b.l)("bangor-university.png"),alt:"Bangor University",width:48,height:56},{id:"stanford-university",src:(0,b.l)("stanford-university.png"),alt:"Stanford University",width:49,height:56},{id:"pfizer",src:(0,b.l)("pfizer.png"),alt:"Pfizer",width:110,height:45},{id:"ut-dallas",src:(0,b.l)("ut-dallas.png"),alt:"University of Texas at Dallas",width:89,height:48},{id:"iit-madras",src:(0,b.l)("iit-madras.png"),alt:"IIT Madras",width:54,height:54},{id:"johns-hopkins-aramco",src:(0,b.l)("johns-hopkins-aramco.png"),alt:"Johns Hopkins Aramco Healthcare",width:150,height:42},{id:"beth-israel-deaconess",src:(0,b.l)("beth-israel-deaconess.png"),alt:"Beth Israel Deaconess Medical Center",width:91,height:47},{id:"university-of-arizona",src:(0,b.l)("university-of-arizona.png"),alt:"University of Arizona",width:57,height:53},{id:"unsw",src:(0,b.l)("unsw.png"),alt:"UNSW Sydney",width:156,height:41},{id:"university-of-adelaide",src:(0,b.l)("university-of-adelaide.png"),alt:"University of Adelaide",width:69,height:51},{id:"liverpool-john-moores",src:(0,b.l)("liverpool-john-moores.png"),alt:"Liverpool John Moores University",width:144,height:42},{id:"ivi-rma-global",src:(0,b.l)("ivi-rma-global.png"),alt:"IVI RMA Global",width:117,height:45},{id:"la-trobe-university",src:(0,b.l)("la-trobe-university.png"),alt:"La Trobe University",width:104,height:70},{id:"universitat-leipzig",src:(0,b.l)("universitat-leipzig.png"),alt:"Universitat Leipzig",width:125,height:44},{id:"iit-gandhinagar",src:(0,b.l)("iit-gandhinagar.png"),alt:"IIT Gandhinagar",width:54,height:54},{id:"lehigh-university",src:(0,b.l)("lehigh-university.png"),alt:"Lehigh University",width:184,height:40},{id:"university-of-melbourne",src:(0,b.l)("university-of-melbourne.png"),alt:"University of Melbourne",width:59,height:53},{id:"unilever",src:(0,b.l)("unilever.png"),alt:"Unilever",width:50,height:55}];a.s(["f",0,c])},618314,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(660126);let e=(0,c.createContext)(0);a.s(["default",0,function({children:a,targetId:f="science-library"}){let g=(0,c.useRef)(null),h=(0,c.useRef)(null),[i,j]=(0,c.useState)(0);return(0,c.useEffect)(()=>{let a=g.current,b=h.current;if(!a||!b)return;let c=a.querySelector(`#${f}`)??a.querySelector(`.${d.default.content}`)?.lastElementChild;if(!c)return;let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=()=>{let a=window.innerHeight||1;return Math.max(0,Math.min(1,(1-c.getBoundingClientRect().top/a-.2)/(.6-.2)))},k=0,l=i(),m=!1,n=-1,o=c=>{let d;d=Math.round(255*(1-c)),b.style.backgroundColor=`rgb(${d}, ${d}, ${d})`,a.style.setProperty("--bridge-p",String(c));let e=+(c>.45);e!==n&&(n=e,j(c))},p=()=>{let a=i();e?l=a:(l+=(a-l)*.18,5e-4>Math.abs(a-l)&&(l=a)),o(l),k=requestAnimationFrame(p)};o(l);let q=new IntersectionObserver(([a])=>{a?.isIntersecting?m||(m=!0,k=requestAnimationFrame(p)):(m=!1,cancelAnimationFrame(k),o(+(c.getBoundingClientRect().top<0)))},{threshold:0,rootMargin:"100% 0px 50% 0px"});return q.observe(c),()=>{q.disconnect(),cancelAnimationFrame(k)}},[f]),(0,b.jsx)(e.Provider,{value:i,children:(0,b.jsxs)("div",{ref:g,className:d.default.bridge,style:{"--bridge-p":i},children:[(0,b.jsx)("div",{ref:h,className:d.default.wash,"aria-hidden":"true"}),(0,b.jsx)("div",{className:d.default.content,children:a})]})})}])},356413,836748,a=>{var b=a.i(442537);a.s(["f",0,a=>(0,b.T)(`/landing/${a}`)],356413),a.s(["f",0,{condense:[.44,.64],morph:[.64,.76],handoff:.76}],836748)},968215,411569,a=>{var b=a.i(442537);let c=a=>(0,b.T)(`/gradients/dither-ii/hd/grad_${a}.webp`),d=[{id:"01",src:c("01"),lum:.375},{id:"02",src:c("02"),lum:.301},{id:"03",src:c("03"),lum:.308},{id:"04",src:c("04"),lum:.361},{id:"05",src:c("05"),lum:.2},{id:"06",src:c("06"),lum:.672},{id:"07",src:c("07"),lum:.676},{id:"08",src:c("08"),lum:.736},{id:"09",src:c("09"),lum:.556},{id:"10",src:c("10"),lum:.161},{id:"11",src:c("11"),lum:.594},{id:"12",src:c("12"),lum:.259},{id:"13",src:c("13"),lum:.697},{id:"14",src:c("14"),lum:.229},{id:"15",src:c("15"),lum:.592},{id:"16",src:c("16"),lum:.171},{id:"17",src:c("17"),lum:.276},{id:"18",src:c("18"),lum:.329},{id:"19",src:c("19"),lum:.378},{id:"20",src:c("20"),lum:.345},{id:"21",src:c("21"),lum:.795},{id:"22",src:c("22"),lum:.55},{id:"23",src:c("23"),lum:.899},{id:"24",src:c("24"),lum:.313},{id:"26",src:c("26"),lum:.799},{id:"27",src:c("27"),lum:.4},{id:"28",src:c("28"),lum:.202},{id:"29",src:c("29"),lum:.507},{id:"30",src:c("30"),lum:.21},{id:"31",src:c("31"),lum:.5},{id:"r1",src:c("r1"),lum:.8}];a.s(["f",0,{amount:1,freq:1,speed:1,zoom:1.22,dither:.5,ditherSize:1,grain:.08},"m",0,a=>d.find(b=>b.id===a)??d[0]],968215);var e=a.i(271645);a.s(["f",0,function(){let[a,b]=(0,e.useState)(!1);return(0,e.useEffect)(()=>{let a=window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)"),c=()=>b(a.matches);return c(),a.addEventListener("change",c),()=>a.removeEventListener("change",c)},[]),a}],411569)},831969,a=>{let b=`attribute vec2 p; varying vec2 v_uv;
void main(){ v_uv=(p+1.0)*0.5; gl_Position=vec4(p,0.0,1.0); }`,c=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v_uv;
uniform vec2  u_res;
uniform float u_time;        // animationTime * 0.42
uniform float u_yaw;
uniform vec2  u_lightDir;
uniform vec2  u_tapUV;
uniform float u_tapTime;
uniform float u_flowPhase;
uniform float u_ambient;
uniform float u_beat;
uniform float u_loading;
uniform float u_radius;
uniform float u_saturation;
uniform float u_contrast;
uniform float u_specularI;
uniform float u_rimI;
uniform float u_grayscale;
uniform float u_redness;
uniform float u_green;
uniform vec3  u_tint;      // per-state hue the marble leans into
uniform float u_tintAmt;   // 0 = untouched marble, 1 = full lean
uniform float u_zoom;          // 0 = sphere, 1 = flat fullscreen (animated dive-in)
uniform float u_fieldPerPixel; // flat view: field units per device pixel, matched to the sphere
uniform vec3  u_base0, u_base1, u_base2;  // navy, recovery, sleep
uniform vec3  u_met0, u_met1, u_met2;     // teal-hold, terracotta, warning red

float sphereHash(vec3 p){
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}

float sphereNoise(vec3 p){
  vec3 i=floor(p);
  vec3 f=fract(p);
  vec3 u=f*f*(3.0-2.0*f);
  float n000=sphereHash(i+vec3(0.0,0.0,0.0));
  float n100=sphereHash(i+vec3(1.0,0.0,0.0));
  float n010=sphereHash(i+vec3(0.0,1.0,0.0));
  float n110=sphereHash(i+vec3(1.0,1.0,0.0));
  float n001=sphereHash(i+vec3(0.0,0.0,1.0));
  float n101=sphereHash(i+vec3(1.0,0.0,1.0));
  float n011=sphereHash(i+vec3(0.0,1.0,1.0));
  float n111=sphereHash(i+vec3(1.0,1.0,1.0));
  float nx00=mix(n000,n100,u.x);
  float nx10=mix(n010,n110,u.x);
  float nx01=mix(n001,n101,u.x);
  float nx11=mix(n011,n111,u.x);
  float nxy0=mix(nx00,nx10,u.y);
  float nxy1=mix(nx01,nx11,u.y);
  return mix(nxy0,nxy1,u.z);
}

// 6 octaves with the same double axis-rotation between octaves as the Metal source
float sphereFbm(vec3 p){
  float v=0.0;
  float a=0.4;
  for(int i=0;i<6;i++){
    v+=a*sphereNoise(p);
    p=vec3(0.8*p.x-0.6*p.y, 0.6*p.x+0.8*p.y, p.z);
    p=vec3(p.x, 0.8*p.y-0.6*p.z, 0.6*p.y+0.8*p.z);
    p*=2.02;
    a*=0.5;
  }
  return v;
}

vec3 rotateY(vec3 v, float angle){
  float c=cos(angle);
  float s=sin(angle);
  return vec3(c*v.x+s*v.z, v.y, -s*v.x+c*v.z);
}

// FLOWING liquid-marble ramp: navy dominates low band, recovery mid, sleep teal
// held twice, terracotta only above ~0.82 (cream stop deliberately removed)
vec3 ramp5(float t, vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4){
  t=clamp(t,0.0,1.0);
  if(t<0.34) return mix(c0,c1,t/0.34);
  if(t<0.54) return mix(c1,c2,(t-0.34)/0.20);
  if(t<0.64) return mix(c2,c3,(t-0.54)/0.10);
  return mix(c3,c4,(t-0.64)/0.36);
}

vec3 sphereSatCon(vec3 c, float sat, float con){
  float l=dot(c, vec3(0.2126,0.7152,0.0722));
  c=mix(vec3(l),c,sat);
  c=(c-0.5)*con+0.5;
  return c;
}

void main(){
  float aspect=u_res.x/max(u_res.y,1.0);
  vec2 centered=(v_uv-0.5)*2.0;
  centered.x*=aspect;

  float radial=length(centered);
  float aa=max(2.0/u_res.y,0.002)*1.5;
  float ez=u_zoom*u_zoom*(3.0-2.0*u_zoom);   // eased dive progress (0 sphere -> 1 fullscreen)

  // DIVE = a magnification into the sphere's CENTRE. mag grows, so we sample an
  // ever-smaller central patch blown up to fill the screen: the SAME marble, just
  // zoomed in (no pattern morph, no 'new shader'). A sphere's centre is locally
  // flat and the curved rim simply flies off-screen, so nothing un-morphs on view.
  float mag=mix(1.0, 1.8, ez);
  vec2 c=centered/mag;

  // resting sphere mode stays cheap — skip pixels outside the ball
  if(u_zoom<0.001 && dot(c,c)>(u_radius+aa)*(u_radius+aa)){ gl_FragColor=vec4(0.0); return; }

  float inside=step(dot(c,c), u_radius*u_radius);
  float zc=sqrt(max(0.0,u_radius*u_radius-dot(c,c)));
  vec3 N=normalize(vec3(c,zc)+vec3(0.0,0.0,1e-5));

  // curved sphere inside the ball; flat continuation of the SAME field outside so
  // the screen fills seamlessly. The inside also relaxes to flat as we zoom, but
  // only the off-screen-bound periphery is affected — the magnified centre is
  // already flat (N ~= flatDir there), so the visible texture never morphs.
  vec3 flatDir=vec3(c/max(u_radius,1e-4), 1.0);
  vec3 curved=mix(flatDir, N, inside);
  vec3 dir=mix(curved, flatDir, smoothstep(0.0,0.35,ez)); // relax curvature early -> seamless
  vec3 fieldPos=rotateY(dir,u_yaw)*0.50;

  float er=clamp(length(c)/max(u_radius,1e-4),0.0,1.5); // 0 centre -> 1 limb
  vec3 V=vec3(0.0,0.0,1.0);
  float ft=u_flowPhase;

  vec3 q=vec3(
    sphereFbm(fieldPos*0.9+vec3(0.0,ft,0.0)),
    sphereFbm(fieldPos*0.9+vec3(5.2,-ft*0.8,2.0)),
    sphereFbm(fieldPos*0.9+vec3(2.7,ft*0.6,7.0))
  );
  vec3 rr=vec3(
    sphereFbm(fieldPos*1.1+2.0*q+vec3(1.7,9.2,0.0)+ft*0.5),
    sphereFbm(fieldPos*1.1+2.0*q+vec3(8.3,2.8,4.0)-ft*0.4),
    sphereFbm(fieldPos*1.1+2.0*q+vec3(3.1,5.5,9.0)+ft*0.3)
  );
  vec3 field=fieldPos*1.2+2.4*rr;
  float rawHeight=sphereFbm(field);

  // contrast-expand the height histogram around its ~0.40 mean
  float height=clamp((rawHeight-0.40)*2.6+0.44,0.0,1.0);
  float rrx=clamp((rr.x-0.40)*2.0+0.42,0.0,1.0);

  // ---- band flows with the marble -> colours roil = motion
  float band=smoothstep(0.12,0.95,height*0.95+0.30*rrx);
  vec3 col=ramp5(band,u_base0,u_base1,u_base2,u_met0,u_met1)*u_beat;

  // ---- per-state accent bleed: grow continents of ONE of our own signal
  // colours (recovery blue / sleep teal / movement orange) — same mechanic
  // as the green/red bleed, so the marble's own colours concentrate per state
  if(u_tintAmt>0.0){
    float amt=clamp(u_tintAmt*2.5,0.0,1.0);
    float accMask=smoothstep(1.0-amt*1.6,1.0-amt*1.1,band);
    vec3 accCol=u_tint*(0.45+1.05*band);
    col=mix(col,accCol,accMask);
  }

  // ---- additive micro-sparkle on the crests (#E6EBFF)
  float msp=pow(smoothstep(0.62,1.0,height+0.2*rr.y),4.5);
  col+=msp*vec3(0.9,0.92,1.0)*0.20;

  // ---- low-score red warning: flowing continents from the hot end of the field
  if(u_redness>0.0){
    float amt=clamp(u_redness*2.5,0.0,1.0);
    float redMask=smoothstep(1.0-amt*1.6,1.0-amt*1.1,band);
    vec3 redCol=u_met2*(0.45+1.05*band);
    col=mix(col,redCol,redMask);
  }

  // ---- peak-recovery green: in-range continents bleed in from the field
  if(u_green>0.0){
    float amt=clamp(u_green*2.5,0.0,1.0);
    float greenMask=smoothstep(1.0-amt*1.6,1.0-amt*1.1,band);
    vec3 greenCol=vec3(0.310,0.812,0.431)*(0.45+1.05*band);
    col=mix(col,greenCol,greenMask);
  }

  // ---- pill V11 lighting: sphere shading fades out FAST (before the circle edge
  // sweeps outward) so no lit rim/limb ring is ever visible at the boundary ----
  float sphereLight=(1.0-smoothstep(0.0,0.30,ez))*inside;
  vec3 Lw=normalize(vec3(u_lightDir,0.6));
  float ndl=dot(N,Lw);
  float flatDiffuse=mix(u_ambient,1.14,smoothstep(-0.62,1.0,Lw.z));
  float sphereDiffuse=mix(u_ambient,1.14,smoothstep(-0.62,1.0,ndl));
  col*=mix(flatDiffuse,sphereDiffuse,sphereLight);
  vec3 Hn=normalize(Lw+V);

  // relief specular following the liquid surface (surface property; both views)
  float e=0.02;
  float hx=sphereFbm(field+vec3(e,0.0,0.0))-rawHeight;
  float hy=sphereFbm(field+vec3(0.0,e,0.0))-rawHeight;
  vec3 reliefN=normalize(vec3(hx*7.0,hy*7.0,1.0));
  float specL=pow(clamp(dot(reliefN,Hn),0.0,1.0),40.0);
  col+=specL*u_specularI*vec3(1.0,0.98,0.95);

  // crescent rim + inner shade + limb darkening — sphere shell only, fade on dive
  vec2 ndir=normalize(centered+vec2(1e-5));
  vec2 Ldir=normalize(u_lightDir);
  float sideDot=dot(ndir,Ldir);
  float litMask=pow(clamp(sideDot,0.0,1.0),2.6);
  float rim=smoothstep(0.55,0.95,er)*litMask;
  col+=rim*u_rimI*vec3(1.0,0.99,0.96)*sphereLight;

  float shadowSide=pow(clamp(-sideDot,0.0,1.0),1.4);
  float innerShade=smoothstep(0.15,0.95,er)*shadowSide;
  col*=mix(1.0,0.70,innerShade*sphereLight);

  float vignette=smoothstep(1.06,0.40,er);
  col*=mix(1.0,mix(0.80,1.06,vignette),sphereLight);

  // ---- ONE soft-edged circle that expands to cover the whole screen by the first
  // HALF of the dive (so the boundary is gone well before the end — the rest is a
  // pure zoom into fullscreen marble). Lighting has already faded and the marble is
  // seamless, so the circle simply 'becomes' the screen — no ring forms around it. ----
  float coverR=sqrt(aspect*aspect+1.0)+0.25;         // reaches every corner
  float edgeR=mix(u_radius, coverR, smoothstep(0.0,0.5,ez));
  float feather=mix(aa, 0.16, smoothstep(0.0,0.18,ez)); // crisp sphere at rest, soft while growing
  float alpha=1.0-smoothstep(edgeR-feather, edgeR+feather, radial);

  // final grade (gentle; stops are pre-calibrated)
  col=sphereSatCon(col,u_saturation,u_contrast);

  // ---- tap ripple (NaN-safe: dd*dd, never pow(negative))
  float sinceTap=u_time-u_tapTime;
  if(sinceTap>0.0&&sinceTap<0.6){
    vec2 tapCentered=(u_tapUV-0.5)*2.0;
    tapCentered.x*=aspect;
    float dist=length(centered-tapCentered);
    float waveFront=sinceTap*2.2;
    float dd=(dist-waveFront)/0.28;
    float ring=exp(-dd*dd)*exp(-sinceTap*4.0);
    col+=ring*0.18*vec3(1.0);
  }

  // ---- loading: crossfade to neutral pulsing grey
  if(u_loading>0.0){
    float g=mix(0.30,0.62,height);
    float gp=0.86+0.14*sin(u_time*2.2);
    col=mix(col,vec3(g*gp),clamp(u_loading,0.0,1.0));
  }

  float luminance=dot(col,vec3(0.299,0.587,0.114));
  col=mix(col,vec3(luminance),u_grayscale);

  col=clamp(col,0.0,1.0);
  gl_FragColor=vec4(col*alpha,alpha); // premultiplied
}
`;a.s(["c",0,c,"p",0,b])},442537,a=>{var b=a.i(464861);let c=a=>(0,b._)(`/web_v2/science${a}`);a.s(["T",0,c,"l",0,a=>c(`/partners/${a}`)])},127759,a=>{var b=a.i(843476),c=a.i(271645);let d={futura:"/assets/use.typekit.net/b8067bbe16264cfd/ibm8mvt.css",dharma:"/assets/use.typekit.net/b9c64d8c7eed4187/xaw6xmn.css"},e={dharma:['400 1em "dharma-gothic-e"','italic 400 1em "dharma-gothic-e"','italic 300 1em "dharma-gothic-e"','400 1em "dharma-gothic-m"'],futura:['400 1em "futura-pt-condensed"','700 1em "futura-pt-condensed"']};a.s(["default",0,({kits:a})=>((0,c.useEffect)(()=>{"u">typeof document&&"fonts"in document&&a.forEach(a=>{let b=e[a];if(!b)return;let c=b.map(a=>a.match(/"([^"]+)"/)?.[1]).filter(a=>!!a),d=a=>{try{return document.fonts.check(a)}catch{return!1}},f=()=>{if("dharma"===a){(d('400 1em "dharma-gothic-m"')||d('400 1em "dharma-gothic-e"')||d('italic 400 1em "dharma-gothic-e"'))&&document.documentElement.classList.add("dharma-ready"),(d('italic 400 1em "dharma-gothic-e"')||d('400 1em "dharma-gothic-e"'))&&document.documentElement.classList.add("dharma-e-ready"),[...document.fonts].some(a=>"dharma-gothic-e"===a.family.replace(/"/g,"")&&"italic"===a.style&&"300"===a.weight&&"loaded"===a.status)&&document.documentElement.classList.add("dharma-e-light-ready");return}c.some(a=>d(`400 1em "${a}"`)||d(`italic 400 1em "${a}"`))&&document.documentElement.classList.add(`${a}-ready`)};Promise.allSettled(b.map(a=>document.fonts.load(a))).then(()=>document.fonts.ready).then(f).catch(f)})},[a]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("link",{rel:"preconnect",href:"https://use.typekit.net",crossOrigin:"anonymous"}),(0,b.jsx)("link",{rel:"preconnect",href:"https://p.typekit.net",crossOrigin:"anonymous"}),a.map(a=>(0,b.jsx)("link",{rel:"preload",as:"style",href:d[a]},`preload-${a}`)),a.map(a=>(0,b.jsx)("link",{rel:"stylesheet",href:d[a],precedence:"default"},a))]}))])},355523,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(121175);a.s(["f",0,({className:a,style:e={},play:f=!0,pauseOnHover:g=!1,pauseOnClick:h=!1,direction:i="left",speed:j=20,delay:k=0,loop:l=0,gradient:m=!0,gradientColor:n=[255,255,255],gradientWidth:o=200,onFinish:p,onCycleComplete:q,children:r})=>{let[s,t]=(0,c.useState)(0),[u,v]=(0,c.useState)(0),[w,x]=(0,c.useState)(!1),y=(0,c.useRef)(null),z=(0,c.useRef)(null);(0,c.useEffect)(()=>{if(!w)return;let a=()=>{z.current&&y.current&&(t(y.current.getBoundingClientRect().width),v(z.current.getBoundingClientRect().width))};return a(),window.addEventListener("resize",a),()=>{window.removeEventListener("resize",a)}},[w]),(0,c.useEffect)(()=>{x(!0)},[]);let A=`rgba(${n[0]}, ${n[1]}, ${n[2]}`,B=u<s?s/j:u/j;return w?(0,b.jsxs)("div",{ref:y,style:{...e,"--pause-on-hover":!f||g?"paused":"running","--pause-on-click":!f||g&&!h||h?"paused":"running"},className:[d.default.root,a,"marquee-container"].filter(Boolean).join(" "),children:[m&&(0,b.jsx)("div",{style:{"--gradient-color":`${A}, 1), ${A}, 0)`,"--gradient-width":"number"==typeof o?`${o}px`:o},className:`${d.default.overlay} overlay`}),(0,b.jsx)("div",{ref:z,style:{"--play":f?"running":"paused","--direction":"left"===i?"normal":"reverse","--duration":`${B}s`,"--delay":`${k}s`,"--iteration-count":l?`${l}`:"infinite"},className:`${d.default.marquee} marquee`,onAnimationIteration:q,onAnimationEnd:p,children:r}),(0,b.jsx)("div",{style:{"--play":f?"running":"paused","--direction":"left"===i?"normal":"reverse","--duration":`${B}s`,"--delay":`${k}s`,"--iteration-count":l?`${l}`:"infinite"},className:`${d.default.marquee} marquee`,"aria-hidden":"true",children:r})]}):null}])},139014,a=>{var b=a.i(271645);a.s(["f",0,function(a){(0,b.useEffect)(()=>{if(!a)return;let b=document.documentElement,{body:c}=document,d=b.style.overflow,e=c.style.overflow;return b.style.overflow="hidden",c.style.overflow="hidden",()=>{b.style.overflow=d,c.style.overflow=e}},[a])}])},342136,a=>{let b="!@#$%^&*+-=<>?/01";a.s(["k",0,b,"u",0,function(a,c,d){let e=c.length,f=null,g=h=>{f||(f=h);let i=Math.min((h-f)/d,1),j=Math.floor(i*e),k="";for(let a=0;a<e;a++)a<j?k+=c[a]:" "===c[a]?k+=" ":k+=b[Math.floor(Math.random()*b.length)];a.textContent=k,i<1?requestAnimationFrame(g):a.textContent=c};requestAnimationFrame(g)}])}]})(),887677,a=>{a.v({className:"PC_o7G_className",variable:"PC_o7G_variable"})},503865,a=>{a.v({centred:"GhQtxG_centred"})},484404,a=>{a.v({modalRoot:"S8DZMW_modalRoot",typeformContainer:"S8DZMW_typeformContainer"})},904951,a=>{a.v({frame:"IvDdHW_frame",rDot:"IvDdHW_rDot",rDotBottom:"IvDdHW_rDotBottom",rDotLeft:"IvDdHW_rDotLeft",rDotRight:"IvDdHW_rDotRight",rDotTop:"IvDdHW_rDotTop",rFrame:"IvDdHW_rFrame",rLabel:"IvDdHW_rLabel",rValue:"IvDdHW_rValue",readout:"IvDdHW_readout",surface:"IvDdHW_surface"})},134792,a=>{a.v({eyebrow:"Xebo-W_eyebrow",figure:"Xebo-W_figure",head:"Xebo-W_head",lead:"Xebo-W_lead",mobileNodeLabel:"Xebo-W_mobileNodeLabel Xebo-W_nodeLabel",nodeLabel:"Xebo-W_nodeLabel",plot:"Xebo-W_plot",plotMobile:"Xebo-W_plotMobile",section:"Xebo-W_section",title:"Xebo-W_title"})},660126,a=>{a.v({bridge:"k9JCIq_bridge",content:"k9JCIq_content",wash:"k9JCIq_wash"})},121175,a=>{a.v({marquee:"umC5fq_marquee",overlay:"umC5fq_overlay",root:"umC5fq_root",scroll:"umC5fq_scroll"})}]);

//# debugId=caab44dd-fc5a-a508-a070-669cad228552
//# sourceMappingURL=1w4u5ts3ur6or.js.map
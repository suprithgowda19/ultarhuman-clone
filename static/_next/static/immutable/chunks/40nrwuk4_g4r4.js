;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="7bae07df-eb72-4804-a654-66dd64e81f06")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,157800,a=>{"use strict";var b=a.i(843476),c=a.i(271645),d=a.i(732009),e=a.i(575056),f=a.i(498903),g=a.i(638408);let h=`
precision highp float;
attribute vec3 position;
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,i=Array.from({length:12},(a,b)=>`  if (idx < ${b}.5) return texture2D(uTex${b}, cropUv(clamp(uv, 0.0, 1.0), uCrop${b}));`).join("\n"),j=`
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform vec2 uCard;
uniform float uGap;
uniform float uRadius;
uniform float uPos;
uniform float uVel;
uniform float uTime;
uniform float uCount;
uniform float uCalm;
uniform vec4 uTune;
uniform float uFlow;
uniform vec4 uHover;
uniform float uZoom;
uniform float uGooCalm;
uniform vec3 uBevel;
${Array.from({length:12},(a,b)=>`uniform sampler2D uTex${b};
uniform vec4 uCrop${b};`).join("\n")}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float smin(float a, float b, float k) {
  if (k < 0.5) return min(a, b);
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
/* Card uv (0..1) to image uv through the image box on the card:
   crop = (x, y, w, h) as shares of the card. */
vec2 cropUv(vec2 uv, vec4 crop) {
  vec2 img = (uv - crop.xy) / crop.zw;
  return vec2(img.x, 1.0 - img.y);
}
vec4 cardTex(float idx, vec2 uv) {
${i}
  return vec4(0.949, 0.949, 0.949, 1.0);
}
vec3 cardColour(float idx, vec2 uv, float split) {
  if (split < 0.0005) return cardTex(idx, uv).rgb;
  return vec3(
    cardTex(idx, uv + vec2(split, 0.0)).r,
    cardTex(idx, uv).g,
    cardTex(idx, uv - vec2(split, 0.0)).b
  );
}

void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  vec2 c = uRes * 0.5;

  /* Edge weight: 0 through the calm middle (never narrower than the centre
     card, so on phones only the peeks turn liquid), 1 at the edges. */
  float d = (p.x - c.x) / c.x;
  float a = abs(d);
  float calm = min(max(uCalm, uCard.x * 0.5 / c.x), 0.97);
  float edgeW = smoothstep(calm, 1.0, a);
  float v = abs(uVel) * edgeW;

  /* Edge lens: towards the left and right edges the row magnifies, wider and
     taller, as if it bulges at the viewer; the middle stays flat. Card and
     photo both read from q, so a photo stays locked to its card. */
  float bend = edgeW * edgeW * abs(uVel);
  /* Sampling moves by the integral of edgeW, so magnification ramps smoothly
     up to 1 / (1 - lens) at the edge instead of bunching into a band. */
  float t = clamp((a - calm) / (1.0 - calm), 0.0, 1.0);
  float pull = (1.0 - calm) * (t * t * t - 0.5 * t * t * t * t);
  vec2 q = vec2(
    c.x + sign(d) * (a - uTune.x * abs(uVel) * pull) * c.x,
    c.y + (p.y - c.y) * (1.0 - uTune.y * bend)
  );

  float pitch = uCard.x + uGap;
  /* Liquid link: only in the outer band and only while the row moves, so a
     card crossing an edge stays joined to its neighbour for a moment, then
     separates once it is in view. */
  float gooCalm = min(max(uGooCalm, uCard.x * 0.5 / c.x), 0.97);
  float moving = clamp(abs(uVel) / 0.15, 0.0, 1.0);
  float band = smoothstep(gooCalm, 1.0, a);
  float k = uTune.z * uCard.x * band * moving;
  float bevelW = max(uBevel.y * uCard.x, 1.0);
  float bestRim = 0.0;
  /* The slot under this pixel and its two neighbours are all that can reach it. */
  float base = floor(uPos + (q.x - c.x) / pitch + 0.5);
  float dist = 1e5;
  float best = 1e5;
  float bestIdx = 0.0;
  vec2 bestUv = vec2(0.0);

  for (int j = 0; j < 3; j++) {
    float slot = base + float(j) - 1.0;
    float o = slot - uPos;
    float idx = mod(slot, uCount);
    vec2 box = uCard * 0.5;
    vec2 ls = q - vec2(c.x + o * pitch, c.y);
    float sd = sdRoundBox(ls, box, min(uRadius, min(box.x, box.y)));
    dist = j == 0 ? sd : smin(dist, sd, k);

    /* The photo flows a little inside the shape. */
    vec2 flow = vec2(0.0);
    if (v > 0.001) {
      flow = vec2(
        noise(ls * 0.011 + vec2(uTime * 1.3, o * 1.7)),
        noise(ls * 0.011 + vec2(4.3 - uTime * 1.1, o * 2.9))
      ) - 0.5;
    }
    /* Glass bevel: near the border the photo bends in towards the card's
       middle, as through a rounded glass edge. */
    float rimT = clamp(1.0 + sd / bevelW, 0.0, 1.0);
    float bevel = uBevel.x * band * rimT * rimT;
    /* Hover: the photo zooms inside a card that keeps its size. */
    float zoom = 1.0 + uZoom * (
      (abs(idx - uHover.x) < 0.5 ? uHover.y : 0.0) +
      (abs(idx - uHover.z) < 0.5 ? uHover.w : 0.0)
    );
    vec2 uv = (ls + flow * 2.0 * uFlow * v) * (1.0 - bevel) / (uCard * zoom) + 0.5;

    if (sd < best) {
      best = sd;
      bestIdx = idx;
      bestUv = uv;
      bestRim = rimT;
    }
  }

  float edge = clamp(bend * 3.0 + v * exp(-abs(dist) / 10.0), 0.0, 1.0);
  float split = uTune.w * v * edge / uCard.x;
  vec3 col = cardColour(bestIdx, bestUv, split);
  /* Glass sheen along the moving outline. */
  col += v * 0.12 * exp(-abs(dist) / 6.0);
  col += uBevel.z * band * pow(bestRim, 4.0);

  float alpha = 1.0 - smoothstep(-0.7, 0.7, dist);
  gl_FragColor = vec4(col * alpha, alpha);
}
`;function k({cards:a,ratio:e,motionRef:i,layoutRef:l,hoverRef:m,renderRef:n,link:o,onReady:p}){let q=(0,g.f)(a=>a.invalidate);(0,c.useEffect)(()=>(n.current=q,()=>{n.current=()=>void 0}),[q,n]);let r=(0,c.useMemo)(()=>{let b={uRes:{value:new d.Vector2(1,1)},uCard:{value:new d.Vector2(1,1)},uGap:{value:0},uRadius:{value:0},uPos:{value:0},uVel:{value:0},uTime:{value:0},uCount:{value:Math.min(a.length,12)},uCalm:{value:.78},uTune:{value:new d.Vector4(.26,.22,.22*!!o,2)},uFlow:{value:5},uHover:{value:new d.Vector4(-1,0,-1,0)},uZoom:{value:.04},uGooCalm:{value:.68},uBevel:{value:new d.Vector3(.26,.1,.14)}};for(let a=0;a<12;a+=1)b[`uTex${a}`]={value:null},b[`uCrop${a}`]={value:new d.Vector4(0,0,1,1)};return new d.RawShaderMaterial({vertexShader:h,fragmentShader:j,uniforms:b,depthTest:!1,depthWrite:!1,blending:d.NoBlending})},[a,o]);return(0,c.useEffect)(()=>{let b=new d.TextureLoader;b.setCrossOrigin("anonymous");let c=!1,f=new Map,g=a.slice(0,12);return g.forEach(({src:a})=>{f.has(a)||f.set(a,b.loadAsync(a).then(a=>(a.generateMipmaps=!1,a.minFilter=d.LinearFilter,a.magFilter=d.LinearFilter,a.wrapS=d.ClampToEdgeWrapping,a.wrapT=d.ClampToEdgeWrapping,a)))}),Promise.all(g.map(async({src:a,crop:b},d)=>{let g=await f.get(a);c||(r.uniforms[`uTex${d}`].value=g,r.uniforms[`uCrop${d}`].value.set(...b??function(a,b){let c=a.width/a.height;if(c>b){let a=c/b;return[(1-a)/2,0,a,1]}let d=b/c;return[0,(1-d)/2,1,d]}(g.image,e)))})).then(()=>{c||(q(),p())}).catch(()=>void 0),()=>{c=!0,f.forEach(a=>a.then(a=>a.dispose()).catch(()=>void 0))}},[a,e,r,p,q]),(0,c.useEffect)(()=>()=>r.dispose(),[r]),(0,f.f)(({size:a,clock:b})=>{let c=r.uniforms,d=i.current,e=l.current;c.uRes.value.set(a.width,a.height),c.uCard.value.set(e.cardW,e.cardH),c.uGap.value=e.gap,c.uRadius.value=e.radius,c.uPos.value=d.pos,c.uVel.value=d.vel,c.uTime.value=b.elapsedTime;let f=m.current;c.uHover.value.set(f.idx,f.amt,f.outIdx,f.outAmt)}),(0,b.jsx)("mesh",{frustumCulled:!1,material:r,children:(0,b.jsx)("planeGeometry",{args:[2,2]})})}a.s(["default",0,({live:a,...c})=>(0,b.jsx)(e.f,{frameloop:a?"always":"demand",gl:{alpha:!0,antialias:!1,powerPreference:"high-performance"},dpr:[1,2],linear:!0,flat:!0,style:{position:"absolute",inset:0,pointerEvents:"none"},children:(0,b.jsx)(k,{...c})})],157800)},284030,function(a){a.n(a.i(157800))}]);

//# debugId=7bae07df-eb72-4804-a654-66dd64e81f06
//# sourceMappingURL=0ovlvy6-6mgeq.js.map
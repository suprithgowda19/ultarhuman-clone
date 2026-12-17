;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="67f18f37-e612-b7e2-2672-3290ff3c21f4")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,682263,a=>{"use strict";let b={ms:950,warpPx:46,bandPx:26,cellPx:2,displacePx:12},c=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,d=`#version 300 es
precision highp float;
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uCss;
uniform float uPx;
uniform float uP;
uniform float uDir;
uniform float uT;
uniform vec4 uTune;
in vec2 vUv;
out vec4 o;

float h(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float n(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * n(p);
    p = p * 2.03 + 11.7;
    a *= 0.5;
  }
  return s;
}
float bayer8(ivec2 c) {
  int x = c.x & 7;
  int y = c.y & 7;
  int xy = x ^ y;
  int v = ((y & 1) << 5) | ((xy & 1) << 4) | ((y & 2) << 2) | ((xy & 2) << 1) | ((y & 4) >> 1) | ((xy & 4) >> 2);
  return (float(v) + 0.5) / 64.0;
}

void main() {
  vec2 px = vUv * uCss;
  float x = uDir > 0.0 ? px.x : uCss.x - px.x;
  float life = sin(3.14159265 * uP);
  float amp = uTune.x * pow(max(life, 0.0), 0.6);
  float reach = uTune.y + 8.0 + uTune.x * 0.35;
  float front = mix(-reach, uCss.x + reach, uP);
  float warp = (fbm(vec2(px.y / 140.0, uT * 0.8)) - 0.5) * 2.0 * amp
             + (fbm(vec2(px.y / 34.0, uT * 1.9 + 5.0)) - 0.5) * 2.0 * amp * 0.3;
  float d = front + warp - x;

  float env = exp(-abs(d) / (uTune.y * 1.6)) * life;
  vec2 disp = (vec2(fbm(px / vec2(90.0, 40.0) + uT), fbm(px / vec2(40.0, 90.0) - uT + 3.0)) - 0.5) * 2.0;
  vec2 uv = clamp(vUv + disp * env * uTune.w / uCss, 0.0, 1.0);

  float reveal = 1.0 - smoothstep(0.0, uTune.y, -d);
  float thr = bayer8(ivec2(floor(gl_FragCoord.xy / (uPx * uTune.z))));
  bool fresh = d > 0.0 || reveal * reveal > thr;
  o = fresh ? texture(uTo, uv) : texture(uFrom, uv);
}`,e=null,f=!1,g=!1,h=!1;function i(){if(g||h||"u"<typeof WebGL2RenderingContext)return!1;let a=navigator;return!a.connection?.saveData&&(a.deviceMemory??8)>2&&(a.hardwareConcurrency||8)>2}function j(a,b,c){let d=a.createShader(b);if(a.shaderSource(d,c),a.compileShader(d),!a.getShaderParameter(d,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(d)??"shader compile failed");return d}function k(){if(e)return e;if(!i())return null;try{let a=document.createElement("canvas"),b=a.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0});if(!b)throw Error("webgl2 unavailable");let f=b.createProgram();if(b.attachShader(f,j(b,b.VERTEX_SHADER,c)),b.attachShader(f,j(b,b.FRAGMENT_SHADER,d)),b.linkProgram(f),!b.getProgramParameter(f,b.LINK_STATUS))throw Error(b.getProgramInfoLog(f)??"link failed");b.useProgram(f),b.bindVertexArray(b.createVertexArray());let h={};for(let a of["uFrom","uTo","uCss","uPx","uP","uDir","uT","uTune"])h[a]=b.getUniformLocation(f,a);return b.uniform1i(h.uFrom,0),b.uniform1i(h.uTo,1),a.addEventListener("webglcontextlost",a=>{a.preventDefault(),g=!0,e=null}),e={canvas:a,gl:b,u:h}}catch(a){return g=!0,null}}function l(a,b,c){let d=a.createTexture();return a.activeTexture(a.TEXTURE0+b),a.bindTexture(a.TEXTURE_2D,d),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,c),a.generateMipmap(a.TEXTURE_2D),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),d}a.s(["WIPE",0,b,"WIPE_FRAG",0,d,"WIPE_VERT",0,c,"playWipe",0,function({host:a,from:c,to:d,dir:e,className:i,signal:j,ms:m=b.ms}){let n,o,p=f||j?.aborted?null:k();if(!p)return Promise.resolve("failed");let{canvas:q,gl:r,u:s}=p,t=a.clientWidth,u=a.clientHeight,v=Math.min(window.devicePixelRatio||1,2);q.width=Math.round(t*v),q.height=Math.round(u*v),q.className=i;try{n=l(r,0,c),o=l(r,1,d)}catch{return g=!0,Promise.resolve("failed")}r.viewport(0,0,q.width,q.height),r.uniform2f(s.uCss,t,u),r.uniform1f(s.uPx,q.width/t),r.uniform1f(s.uDir,e),r.uniform4f(s.uTune,b.warpPx,b.bandPx,b.cellPx,b.displacePx);let w=(a,b)=>{r.uniform1f(s.uP,a),r.uniform1f(s.uT,b),r.drawArrays(r.TRIANGLES,0,3)};return w(0,0),a.appendChild(q),f=!0,new Promise(a=>{let b=performance.now(),c=b,d=0,e=0,g=0,i=!1;function k(b){i||(i=!0,j?.removeEventListener("abort",l),cancelAnimationFrame(g),r.deleteTexture(n),r.deleteTexture(o),f=!1,"failed"===b&&q.remove(),a(b))}function l(){k("failed")}j?.addEventListener("abort",l,{once:!0});let p=a=>{let f=Math.min(1,(a-b)/m);if(w(.5*f+(1-Math.cos(Math.PI*f))/4,(a-b)/1e3),(d+=1)>1&&a-c>40&&(e+=1),c=a,10===d&&e>5){h=!0,k("failed");return}f<1?g=requestAnimationFrame(p):k("done")};g=requestAnimationFrame(p)})},"releaseWipe",0,function(a,b=120){let c=e?.canvas;c?.isConnected&&(c.classList.add(a),window.setTimeout(()=>{f||c.remove(),c.classList.remove(a)},b))},"warmWipe",0,function(){!e&&i()&&("function"==typeof window.requestIdleCallback?window.requestIdleCallback(()=>k(),{timeout:500}):setTimeout(k,100))},"wipeSupported",0,i])}]);

//# debugId=67f18f37-e612-b7e2-2672-3290ff3c21f4
//# sourceMappingURL=2d19tcx9mgg4n.js.map
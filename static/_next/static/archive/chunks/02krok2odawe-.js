;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="0b16c853-a69a-fb27-1942-3581c8b4ca4e")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,133352,a=>{"use strict";var b=a.i(843476),c=a.i(271645);let d={waveform:0,heartbeat:1,flow:2,swirl:3,ripple:4,pulse:5},e=`#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`,f=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D TEX; uniform vec2 R; uniform vec2 TS; uniform float T, SEED;
uniform vec2 MOUSE; uniform int MOTION; uniform float AMT, FREQ, ZOOM, DITHER, DSIZE, GRAIN;
const float TAU = 6.2831853;
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*n2(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s; }
float bayer4(vec2 p){ ivec2 q = ivec2(mod(p,4.)); int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return float(m[q.y*4+q.x])/16.; }
float ecg(float x){ x = fract(x);
  return .12*exp(-pow((x-.18)/.035,2.)) - .18*exp(-pow((x-.30)/.012,2.)) + exp(-pow((x-.33)/.012,2.))
       - .28*exp(-pow((x-.36)/.014,2.)) + .3*exp(-pow((x-.58)/.06,2.)); }
void main(){
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / R; uv.y = 1. - uv.y;
  // cover-fit, then crop in
  float ra = R.x / R.y, ta = TS.x / TS.y;
  vec2 sc = ra > ta ? vec2(1., ta / ra) : vec2(ra / ta, 1.);
  uv = (uv - .5) * sc / ZOOM + .5;
  /* T arrives already wrapped to one LOOP (8 units). Every motion below repeats
     on a period that divides 8 (waveform/ripple 1, heartbeat .5, swirl/pulse 2,
     flow 8), so the frame at the end of the loop equals the first: no seam, and
     the clock never grows large enough to lose float precision. */
  float t = T + SEED;
  float loopA = TAU * T / 8.;
  vec2 d; float r;
  if (MOTION == 0) {            // waveform
    uv.y += AMT * .085 * sin(TAU * (uv.x * 2.2 * FREQ - t)) * (.6 + .4 * sin(TAU * (uv.y + t)));
  } else if (MOTION == 1) {     // heartbeat
    d = uv - .5; r = length(d * vec2(1.5, 1.));
    float b = ecg(t * 2.);
    uv = .5 + d / (1. + .14 * AMT * b) + .03 * AMT * sin(TAU * (r * 3. * FREQ - t * 2.)) * d / (r + 1e-3);
  } else if (MOTION == 2) {     // flow
    // travel round a circle through the noise field: one lap per loop, so it closes
    vec2 o1 = vec2(cos(loopA), sin(loopA)) * 1.3, o2 = vec2(sin(loopA), cos(loopA)) * 1.3;
    uv += AMT * .12 * (vec2(fbm(uv * 2.4 * FREQ + o1 + SEED), fbm(uv * 2.4 * FREQ + o2 + 7.3 + SEED)) - .5);
  } else if (MOTION == 3) {     // swirl
    d = uv - vec2(.55, .5); r = length(d * vec2(1.5, 1.));
    float a = AMT * 1.1 * sin(TAU * t * .5) * exp(-r * 2.2 * FREQ);
    uv = vec2(.55, .5) + mat2(cos(a), -sin(a), sin(a), cos(a)) * d;
  } else if (MOTION == 4) {     // ripple
    vec2 mc = (MOUSE - .5) * sc / ZOOM + .5;   // fixed ripple centre, in the same cropped space
    d = uv - mc; r = length(d * vec2(1.5, 1.));
    uv += AMT * .045 * sin(TAU * (r * 5. * FREQ - t)) * d / (r + 1e-3);
  } else {                      // pulse: an ECG-shaped bump runs left → right
    float beat = ecg(uv.x * 1.4 * FREQ - t * .5);
    uv.y += AMT * .075 * beat * (.55 + .45 * sin(TAU * (uv.y * .8 + t * .25)));
    uv.x += AMT * .012 * beat;
  }
  vec3 c = texture(TEX, uv).rgb;
  /* high-res dither: a fine ordered pattern at native pixel density, added as a
     small luminance offset around the true colour (no posterising into flat
     bands), so it reads as a crisp print texture rather than low bit depth.
     The grain is static per pixel and only drifts slowly, never re-rolled each
     frame, so it doesn't fizz like video noise. */
  vec2 cell = floor(frag / max(1., DSIZE));
  float bd = bayer4(cell) - .5;
  c += bd * DITHER * .09;
  vec2 gp = frag + vec2(floor(T * 3.) * 37., 0.);
  c += (h21(gp) - .5) * GRAIN * .22;
  c = clamp(c, 0., 1.);
  o = vec4(c, 1.);
}`;a.s(["MOTIONS",0,["waveform","heartbeat","flow","swirl","ripple","pulse"],"default",0,function({src:a,params:g,seed:h=1,className:i}){let j=(0,c.useRef)(null),k=(0,c.useRef)(g);return k.current=g,(0,c.useEffect)(()=>{let b=j.current;if(!b)return;let c=b.getContext("webgl2",{antialias:!1});if(!c)return;let g=(a,b)=>{let d=c.createShader(a);return c.shaderSource(d,b),c.compileShader(d),d},i=c.createProgram();if(c.attachShader(i,g(c.VERTEX_SHADER,e)),c.attachShader(i,g(c.FRAGMENT_SHADER,f)),c.linkProgram(i),!c.getProgramParameter(i,c.LINK_STATUS))return;c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);let l=c.getAttribLocation(i,"p");c.enableVertexAttribArray(l),c.vertexAttribPointer(l,2,c.FLOAT,!1,0,0);let m={MOUSE:c.getUniformLocation(i,"MOUSE"),R:c.getUniformLocation(i,"R"),TS:c.getUniformLocation(i,"TS"),T:c.getUniformLocation(i,"T"),SEED:c.getUniformLocation(i,"SEED"),MOTION:c.getUniformLocation(i,"MOTION"),AMT:c.getUniformLocation(i,"AMT"),FREQ:c.getUniformLocation(i,"FREQ"),ZOOM:c.getUniformLocation(i,"ZOOM"),DITHER:c.getUniformLocation(i,"DITHER"),DSIZE:c.getUniformLocation(i,"DSIZE"),GRAIN:c.getUniformLocation(i,"GRAIN")},n=c.createTexture(),o=[1200,800],p=!1,q=new Image;q.crossOrigin="anonymous",q.decoding="async",q.onload=()=>{c.bindTexture(c.TEXTURE_2D,n),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,q),c.generateMipmap(c.TEXTURE_2D),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.MIRRORED_REPEAT),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.MIRRORED_REPEAT),o=[q.naturalWidth,q.naturalHeight],p=!0},q.src=a;let r=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=0,t=0,u=performance.now(),v=a=>{let e=k.current;t=((t+Math.min(.05,(a-u)/1e3)*(r?0:e.speed)*.33)%8+8)%8,u=a;let f=Math.min(3,window.devicePixelRatio||1),g=Math.round(b.clientWidth*f),j=Math.round(b.clientHeight*f);p&&g&&j&&((b.width!==g||b.height!==j)&&(b.width=g,b.height=j),c.viewport(0,0,g,j),c.useProgram(i),c.uniform2f(m.R,g,j),c.uniform2f(m.TS,o[0],o[1]),c.uniform1f(m.T,t),c.uniform2f(m.MOUSE,.35,.6),c.uniform1f(m.SEED,h),c.uniform1i(m.MOTION,d[e.motion]),c.uniform1f(m.AMT,e.amount),c.uniform1f(m.FREQ,e.freq),c.uniform1f(m.ZOOM,e.zoom),c.uniform1f(m.DITHER,e.dither),c.uniform1f(m.DSIZE,Math.max(1,e.ditherSize*f*.5)),c.uniform1f(m.GRAIN,e.grain),c.drawArrays(c.TRIANGLES,0,3)),s=requestAnimationFrame(v)};return s=requestAnimationFrame(v),()=>{cancelAnimationFrame(s),q.onload=null,c.deleteTexture(n),c.deleteProgram(i)}},[a,h]),(0,b.jsx)("canvas",{ref:j,className:i,"aria-hidden":"true"})}])},592291,function(a){a.n(a.i(133352))}]);

//# debugId=0b16c853-a69a-fb27-1942-3581c8b4ca4e
//# sourceMappingURL=04nlrp7otpr3x.js.map
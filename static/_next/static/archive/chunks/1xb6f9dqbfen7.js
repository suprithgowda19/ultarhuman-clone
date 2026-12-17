;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="10f731b4-057e-830f-78ed-fb3e6c2ddc8e")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,597620,a=>{"use strict";var b=a.i(843476),c=a.i(271645);let d=`
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`,e=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_dpr;
uniform float u_time;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = r * p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 css = gl_FragCoord.xy / u_dpr;
  vec2 size = u_res / u_dpr;
  float fromRight = size.x - css.x;

  vec2 uv = vec2(20.0 - fromRight / 180.0, css.y / 180.0);
  float t = u_time * 0.08;
  uv += vec2(t * 0.55, t * 0.22);

  vec2 q = vec2(
    fbm(uv + vec2(0.0, t)),
    fbm(uv + vec2(5.2, 1.3) - vec2(t * 0.8, 0.0))
  );
  vec2 r = vec2(
    fbm(uv + 2.2 * q + vec2(1.7, 9.2) + t * 0.9),
    fbm(uv + 2.2 * q + vec2(8.3, 2.8) - t * 0.6)
  );
  float f = fbm(uv + 2.4 * r);

  float ridge = pow(1.0 - abs(f * 2.0 - 1.0), 5.0);
  float smoke = smoothstep(0.4, 0.8, q.x) * smoothstep(0.3, 0.75, f);

  vec3 ink = vec3(0.010, 0.016, 0.110);
  vec3 cobalt = vec3(0.040, 0.090, 0.480);
  vec3 electric = vec3(0.250, 0.420, 1.0);
  vec3 sea = vec3(0.380, 0.500, 0.400);

  float x = 1.0 - fromRight / max(size.x, 1.0);
  float lit = 0.22 + 0.78 * x * x;

  vec3 col = mix(ink, cobalt, smoothstep(0.3, 0.9, f) * (0.4 + 0.6 * lit));
  col = mix(col, sea, smoke * 0.12 * (1.0 - x * 0.5));
  col = mix(col, electric, ridge * 0.35 * lit);

  gl_FragColor = vec4(col, 1.0);
}
`,f=({className:a})=>{let f=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let a=f.current;if(!a)return;let b=a.getContext("webgl",{alpha:!1,antialias:!1});if(!b)return;let c=(a,c)=>{let d=b.createShader(a);return d?(b.shaderSource(d,c),b.compileShader(d),d):null},g=c(b.VERTEX_SHADER,d),h=c(b.FRAGMENT_SHADER,e);if(!g||!h)return;let i=b.createProgram();if(!i||(b.attachShader(i,g),b.attachShader(i,h),b.linkProgram(i),!b.getProgramParameter(i,b.LINK_STATUS)))return;b.useProgram(i);let j=b.createBuffer();b.bindBuffer(b.ARRAY_BUFFER,j),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),b.STATIC_DRAW);let k=b.getAttribLocation(i,"p");b.enableVertexAttribArray(k),b.vertexAttribPointer(k,2,b.FLOAT,!1,0,0);let l=b.getUniformLocation(i,"u_res"),m=b.getUniformLocation(i,"u_time"),n=b.getUniformLocation(i,"u_dpr"),o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,p=0,q=!1,r=performance.now(),s=0,t=a=>{b.uniform1f(m,(a-r)/1e3),b.drawArrays(b.TRIANGLES,0,3)},u=()=>{let c=Math.min(window.devicePixelRatio||1,1.5),d=Math.max(1,Math.round(a.offsetWidth*c)),e=Math.max(1,Math.round(a.offsetHeight*c));(d!==a.width||e!==a.height||c!==s)&&(s=c,a.width=d,a.height=e,b.viewport(0,0,d,e),b.uniform2f(l,d,e),b.uniform1f(n,c),(o||!q)&&t(r))},v=a=>{t(a),p=requestAnimationFrame(v)},w=new ResizeObserver(u);w.observe(a),u();let x=new IntersectionObserver(([a])=>{q=!!a?.isIntersecting,cancelAnimationFrame(p),q&&!o&&(p=requestAnimationFrame(v))});return x.observe(a),t(r),()=>{cancelAnimationFrame(p),w.disconnect(),x.disconnect()}},[]),(0,b.jsx)("canvas",{ref:f,className:a,"aria-hidden":!0})};a.s(["MarbleShader",0,f,"default",0,f])},908655,function(a){a.n(a.i(597620))}]);

//# debugId=10f731b4-057e-830f-78ed-fb3e6c2ddc8e
//# sourceMappingURL=1ycludyk54tzt.js.map
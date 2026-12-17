;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="dac2bb8c-ed1d-4ba7-ee96-f5155a375df6")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,821407,a=>{"use strict";var b=a.i(843476),c=a.i(271645),d=a.i(732009);let e=`
precision highp float;

void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,f=`
precision highp float;

uniform float iTime;
uniform vec3  iResolution;
uniform float animationSpeed;

uniform bool enableTop;
uniform bool enableMiddle;
uniform bool enableBottom;

uniform int topLineCount;
uniform int middleLineCount;
uniform int bottomLineCount;

uniform float topLineDistance;
uniform float middleLineDistance;
uniform float bottomLineDistance;

uniform vec3 topWavePosition;
uniform vec3 middleWavePosition;
uniform vec3 bottomWavePosition;

uniform vec2 iMouse;
uniform bool interactive;
uniform float bendRadius;
uniform float bendStrength;
uniform float bendInfluence;

uniform bool parallax;
uniform float parallaxStrength;
uniform vec2 parallaxOffset;

uniform vec3 lineGradient[8];
uniform int lineGradientCount;

const vec3 BLACK = vec3(0.0);
const vec3 PINK  = vec3(233.0, 71.0, 245.0) / 255.0;
const vec3 BLUE  = vec3(47.0,  75.0, 162.0) / 255.0;

mat2 rotate(float r) {
  return mat2(cos(r), sin(r), -sin(r), cos(r));
}

vec3 background_color(vec2 uv) {
  vec3 col = vec3(0.0);

  float y = sin(uv.x - 0.2) * 0.3 - 0.1;
  float m = uv.y - y;

  col += mix(BLUE, BLACK, smoothstep(0.0, 1.0, abs(m)));
  col += mix(PINK, BLACK, smoothstep(0.0, 1.0, abs(m - 0.8)));
  return col * 0.5;
}

vec3 getLineColor(float t, vec3 baseColor) {
  if (lineGradientCount <= 0) {
    return baseColor;
  }

  vec3 gradientColor;

  if (lineGradientCount == 1) {
    gradientColor = lineGradient[0];
  } else {
    float clampedT = clamp(t, 0.0, 0.9999);
    float scaled = clampedT * float(lineGradientCount - 1);
    int idx = int(floor(scaled));
    float f = fract(scaled);
    int idx2 = min(idx + 1, lineGradientCount - 1);

    vec3 c1 = lineGradient[idx];
    vec3 c2 = lineGradient[idx2];

    gradientColor = mix(c1, c2, f);
  }

  return gradientColor * 0.5;
}

  float wave(vec2 uv, float offset, vec2 screenUv, vec2 mouseUv, bool shouldBend) {
  float time = iTime * animationSpeed;

  float x_offset   = offset;
  float x_movement = time * 0.1;
  float amp        = sin(offset + time * 0.2) * 0.3;
  float y          = sin(uv.x + x_offset + x_movement) * amp;

  if (shouldBend) {
    vec2 d = screenUv - mouseUv;
    float influence = exp(-dot(d, d) * bendRadius); // radial falloff around cursor
    float bendOffset = (mouseUv.y - screenUv.y) * influence * bendStrength * bendInfluence;
    y += bendOffset;
  }

  float m = uv.y - y;
  return 0.0175 / max(abs(m) + 0.01, 1e-3) + 0.01;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 baseUv = (2.0 * fragCoord - iResolution.xy) / iResolution.y;
  baseUv.y *= -1.0;

  if (parallax) {
    baseUv += parallaxOffset;
  }

  vec3 col = vec3(0.0);

  vec3 b = lineGradientCount > 0 ? vec3(0.0) : background_color(baseUv);

  vec2 mouseUv = vec2(0.0);
  if (interactive) {
    mouseUv = (2.0 * iMouse - iResolution.xy) / iResolution.y;
    mouseUv.y *= -1.0;
  }

  if (enableBottom) {
    for (int i = 0; i < bottomLineCount; ++i) {
      float fi = float(i);
      float t = fi / max(float(bottomLineCount - 1), 1.0);
      vec3 lineCol = getLineColor(t, b);

      float angle = bottomWavePosition.z * log(length(baseUv) + 1.0);
      vec2 ruv = baseUv * rotate(angle);
      col += lineCol * wave(
        ruv + vec2(bottomLineDistance * fi + bottomWavePosition.x, bottomWavePosition.y),
        1.5 + 0.2 * fi,
        baseUv,
        mouseUv,
        interactive
      ) * 0.2;
    }
  }

  if (enableMiddle) {
    for (int i = 0; i < middleLineCount; ++i) {
      float fi = float(i);
      float t = fi / max(float(middleLineCount - 1), 1.0);
      vec3 lineCol = getLineColor(t, b);

      float angle = middleWavePosition.z * log(length(baseUv) + 1.0);
      vec2 ruv = baseUv * rotate(angle);
      col += lineCol * wave(
        ruv + vec2(middleLineDistance * fi + middleWavePosition.x, middleWavePosition.y),
        2.0 + 0.15 * fi,
        baseUv,
        mouseUv,
        interactive
      );
    }
  }

  if (enableTop) {
    for (int i = 0; i < topLineCount; ++i) {
      float fi = float(i);
      float t = fi / max(float(topLineCount - 1), 1.0);
      vec3 lineCol = getLineColor(t, b);

      float angle = topWavePosition.z * log(length(baseUv) + 1.0);
      vec2 ruv = baseUv * rotate(angle);
      ruv.x *= -1.0;
      col += lineCol * wave(
        ruv + vec2(topLineDistance * fi + topWavePosition.x, topWavePosition.y),
        1.0 + 0.2 * fi,
        baseUv,
        mouseUv,
        interactive
      ) * 0.1;
    }
  }

  fragColor = vec4(col, 1.0);
}

void main() {
  vec4 color = vec4(0.0);
  mainImage(color, gl_FragCoord.xy);
  gl_FragColor = color;
}
`;a.s(["default",0,function({linesGradient:a,enabledWaves:g=["top","middle","bottom"],lineCount:h=[6],lineDistance:i=[5],topWavePosition:j,middleWavePosition:k,bottomWavePosition:l={x:2,y:-.7,rotate:-1},animationSpeed:m=1,interactive:n=!0,bendRadius:o=5,bendStrength:p=-.5,mouseDamping:q=.05,parallax:r=!0,parallaxStrength:s=.2,mixBlendMode:t="screen"}){let u=(0,c.useRef)(null),v=(0,c.useRef)(new d.Vector2(-1e3,-1e3)),w=(0,c.useRef)(new d.Vector2(-1e3,-1e3)),x=(0,c.useRef)(0),y=(0,c.useRef)(0),z=(0,c.useRef)(new d.Vector2(0,0)),A=(0,c.useRef)(new d.Vector2(0,0)),B=a=>"number"==typeof h?h:g.includes(a)?h[g.indexOf(a)]??6:0,C=a=>"number"==typeof i?i:g.includes(a)?i[g.indexOf(a)]??.1:.1,D=g.includes("top")?B("top"):0,E=g.includes("middle")?B("middle"):0,F=g.includes("bottom")?B("bottom"):0,G=g.includes("top")?.01*C("top"):.01,H=g.includes("middle")?.01*C("middle"):.01,I=g.includes("bottom")?.01*C("bottom"):.01;return(0,c.useEffect)(()=>{let b=u.current;if(!b)return;let c=!0,h=new d.Scene,i=new d.OrthographicCamera(-1,1,1,-1,0,1);i.position.z=1;let t=new d.WebGLRenderer({antialias:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.domElement.style.width="100%",t.domElement.style.height="100%",b.appendChild(t.domElement);let B={iTime:{value:0},iResolution:{value:new d.Vector3(1,1,1)},animationSpeed:{value:m},enableTop:{value:g.includes("top")},enableMiddle:{value:g.includes("middle")},enableBottom:{value:g.includes("bottom")},topLineCount:{value:D},middleLineCount:{value:E},bottomLineCount:{value:F},topLineDistance:{value:G},middleLineDistance:{value:H},bottomLineDistance:{value:I},topWavePosition:{value:new d.Vector3(j?.x??10,j?.y??.5,j?.rotate??-.4)},middleWavePosition:{value:new d.Vector3(k?.x??5,k?.y??0,k?.rotate??.2)},bottomWavePosition:{value:new d.Vector3(l?.x??2,l?.y??-.7,l?.rotate??.4)},iMouse:{value:new d.Vector2(-1e3,-1e3)},interactive:{value:n},bendRadius:{value:o},bendStrength:{value:p},bendInfluence:{value:0},parallax:{value:r},parallaxStrength:{value:s},parallaxOffset:{value:new d.Vector2(0,0)},lineGradient:{value:Array.from({length:8},()=>new d.Vector3(1,1,1))},lineGradientCount:{value:0}};if(a&&a.length>0){let b=a.slice(0,8);B.lineGradientCount.value=b.length,b.forEach((a,b)=>{let c,e,f,g,h=((c=a.trim()).startsWith("#")&&(c=c.slice(1)),e=255,f=255,g=255,3===c.length?(e=parseInt(c[0]+c[0],16),f=parseInt(c[1]+c[1],16),g=parseInt(c[2]+c[2],16)):6===c.length&&(e=parseInt(c.slice(0,2),16),f=parseInt(c.slice(2,4),16),g=parseInt(c.slice(4,6),16)),new d.Vector3(e/255,f/255,g/255));B.lineGradient.value[b].set(h.x,h.y,h.z)})}let C=new d.ShaderMaterial({uniforms:B,vertexShader:e,fragmentShader:f}),J=new d.PlaneGeometry(2,2),K=new d.Mesh(J,C);h.add(K);let L=new d.Clock,M=()=>{if(!c)return;let a=b.clientWidth||1,d=b.clientHeight||1;t.setSize(a,d,!1);let e=t.domElement.width,f=t.domElement.height;B.iResolution.value.set(e,f,1)};M();let N="u">typeof ResizeObserver?new ResizeObserver(()=>{c&&M()}):null;N&&N.observe(b);let O=a=>{let b=t.domElement.getBoundingClientRect(),c=a.clientX-b.left,d=a.clientY-b.top,e=t.getPixelRatio();if(v.current.set(c*e,(b.height-d)*e),x.current=1,r){let a=b.width/2,e=b.height/2,f=(c-a)/b.width,g=-(d-e)/b.height;z.current.set(f*s,g*s)}},P=()=>{x.current=0};n&&(t.domElement.addEventListener("pointermove",O),t.domElement.addEventListener("pointerleave",P));let Q=!0,R="u"<typeof document||!document.hidden,S=0,T=()=>{if(c){if(!Q||!R){S=0;return}B.iTime.value=L.getElapsedTime(),n&&(w.current.lerp(v.current,q),B.iMouse.value.copy(w.current),y.current+=(x.current-y.current)*q,B.bendInfluence.value=y.current),r&&(A.current.lerp(z.current,q),B.parallaxOffset.value.copy(A.current)),t.render(h,i),S=requestAnimationFrame(T)}},U="u">typeof IntersectionObserver?new IntersectionObserver(a=>{for(let b of a)Q=b.isIntersecting;Q&&R&&0===S&&T()},{threshold:0}):null;U&&U.observe(b);let V=()=>{R=!document.hidden,Q&&R&&0===S&&T()};return"u">typeof document&&document.addEventListener("visibilitychange",V),T(),()=>{c=!1,cancelAnimationFrame(S),N&&N.disconnect(),U&&U.disconnect(),"u">typeof document&&document.removeEventListener("visibilitychange",V),n&&(t.domElement.removeEventListener("pointermove",O),t.domElement.removeEventListener("pointerleave",P)),J.dispose(),C.dispose(),t.dispose(),t.forceContextLoss(),t.domElement.parentElement&&t.domElement.parentElement.removeChild(t.domElement)}},[a,g,h,i,j,k,l,m,n,o,p,q,r,s]),(0,b.jsx)("div",{ref:u,className:"floating-lines-container",style:{width:"100%",height:"100%",position:"relative",overflow:"hidden",mixBlendMode:t}})}])},414117,function(a){a.n(a.i(821407))}]);

//# debugId=dac2bb8c-ed1d-4ba7-ee96-f5155a375df6
//# sourceMappingURL=3jiihwd4u2bzu.js.map
;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="1e4c8ccf-37db-1bfc-0bf0-fd8ad8b4aa59")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,512537,a=>{"use strict";var b=a.i(843476),c=a.i(271645),d=a.i(732009),e=a.i(575056),f=a.i(498903),g=a.i(638408);let h={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var i=d;class j{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}let k=new i.OrthographicCamera(-1,1,1,-1,0,1);class l extends i.BufferGeometry{constructor(){super(),this.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2))}}let m=new l;class n{constructor(a){this._mesh=new i.Mesh(m,a)}dispose(){this._mesh.geometry.dispose()}render(a){a.render(this._mesh,k)}get material(){return this._mesh.material}set material(a){this._mesh.material=a}}class o extends j{constructor(a,b){super(),this.textureID=void 0!==b?b:"tDiffuse",a instanceof d.ShaderMaterial?(this.uniforms=a.uniforms,this.material=a):a&&(this.uniforms=d.UniformsUtils.clone(a.uniforms),this.material=new d.ShaderMaterial({name:void 0!==a.name?a.name:"unspecified",defines:Object.assign({},a.defines),uniforms:this.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader})),this.fsQuad=new n(this.material)}render(a,b,c){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=c.texture),this.fsQuad.material=this.material,this.renderToScreen?a.setRenderTarget(null):(a.setRenderTarget(b),this.clear&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil)),this.fsQuad.render(a)}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class p extends j{constructor(a,b){super(),this.scene=a,this.camera=b,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(a,b,c){let d,e,f=a.getContext(),g=a.state;g.buffers.color.setMask(!1),g.buffers.depth.setMask(!1),g.buffers.color.setLocked(!0),g.buffers.depth.setLocked(!0),this.inverse?(d=0,e=1):(d=1,e=0),g.buffers.stencil.setTest(!0),g.buffers.stencil.setOp(f.REPLACE,f.REPLACE,f.REPLACE),g.buffers.stencil.setFunc(f.ALWAYS,d,0xffffffff),g.buffers.stencil.setClear(e),g.buffers.stencil.setLocked(!0),a.setRenderTarget(c),this.clear&&a.clear(),a.render(this.scene,this.camera),a.setRenderTarget(b),this.clear&&a.clear(),a.render(this.scene,this.camera),g.buffers.color.setLocked(!1),g.buffers.depth.setLocked(!1),g.buffers.color.setMask(!0),g.buffers.depth.setMask(!0),g.buffers.stencil.setLocked(!1),g.buffers.stencil.setFunc(f.EQUAL,1,0xffffffff),g.buffers.stencil.setOp(f.KEEP,f.KEEP,f.KEEP),g.buffers.stencil.setLocked(!0)}}class q extends j{constructor(){super(),this.needsSwap=!1}render(a){a.state.buffers.stencil.setLocked(!1),a.state.buffers.stencil.setTest(!1)}}class r{constructor(a,b){if(this.renderer=a,this._pixelRatio=a.getPixelRatio(),void 0===b){let c=a.getSize(new d.Vector2);this._width=c.width,this._height=c.height,(b=new d.WebGLRenderTarget(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:d.HalfFloatType})).texture.name="EffectComposer.rt1"}else this._width=b.width,this._height=b.height;this.renderTarget1=b,this.renderTarget2=b.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new o(h),this.copyPass.material.blending=d.NoBlending,this.clock=new d.Clock}swapBuffers(){let a=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=a}addPass(a){this.passes.push(a),a.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(a,b){this.passes.splice(b,0,a),a.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(a){let b=this.passes.indexOf(a);-1!==b&&this.passes.splice(b,1)}isLastEnabledPass(a){for(let b=a+1;b<this.passes.length;b++)if(this.passes[b].enabled)return!1;return!0}render(a){void 0===a&&(a=this.clock.getDelta());let b=this.renderer.getRenderTarget(),c=!1;for(let b=0,d=this.passes.length;b<d;b++){let d=this.passes[b];if(!1!==d.enabled){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(b),d.render(this.renderer,this.writeBuffer,this.readBuffer,a,c),d.needsSwap){if(c){let b=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(b.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,a),c.setFunc(b.EQUAL,1,0xffffffff)}this.swapBuffers()}void 0!==p&&(d instanceof p?c=!0:d instanceof q&&(c=!1))}}this.renderer.setRenderTarget(b)}reset(a){if(void 0===a){let b=this.renderer.getSize(new d.Vector2);this._pixelRatio=this.renderer.getPixelRatio(),this._width=b.width,this._height=b.height,(a=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=a,this.renderTarget2=a.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(a,b){this._width=a,this._height=b;let c=this._width*this._pixelRatio,d=this._height*this._pixelRatio;this.renderTarget1.setSize(c,d),this.renderTarget2.setSize(c,d);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(c,d)}setPixelRatio(a){this._pixelRatio=a,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class s extends j{constructor(a,b,c=null,e=null,f=null){super(),this.scene=a,this.camera=b,this.overrideMaterial=c,this.clearColor=e,this.clearAlpha=f,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new d.Color}render(a,b,c){let d,e,f=a.autoClear;a.autoClear=!1,null!==this.overrideMaterial&&(e=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),null!==this.clearColor&&(a.getClearColor(this._oldClearColor),a.setClearColor(this.clearColor,a.getClearAlpha())),null!==this.clearAlpha&&(d=a.getClearAlpha(),a.setClearAlpha(this.clearAlpha)),!0==this.clearDepth&&a.clearDepth(),a.setRenderTarget(this.renderToScreen?null:c),!0===this.clear&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil),a.render(this.scene,this.camera),null!==this.clearColor&&a.setClearColor(this._oldClearColor),null!==this.clearAlpha&&a.setClearAlpha(d),null!==this.overrideMaterial&&(this.scene.overrideMaterial=e),a.autoClear=f}}let t=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,u=`
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform vec3 uC1; // deep
uniform vec3 uC2; // mid
uniform vec3 uC3; // bloom
uniform float uProgress;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
float vnoise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  float a=hash(i), b=hash(i+vec2(1.,0.)), c=hash(i+vec2(0.,1.)), d=hash(i+vec2(1.,1.));
  vec2 u=f*f*(3.-2.*f);
  return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
}
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*vnoise(p); p*=2.03; a*=.5; } return v; }

void main(){
  vec2 uv = vUv;
  vec2 auv = (uv - 0.5) * vec2(uAspect, 1.0);

  // angled base gradient (angle eases with scroll)
  float ang = radians(mix(18.0, -14.0, uProgress));
  vec2 dir = vec2(sin(ang), cos(ang));
  float g = clamp(dot(auv, dir) * 0.7 + 0.5, 0.0, 1.0);
  vec3 col = mix(uC1, uC2, smoothstep(0.12, 0.85, g));

  // slow warped glow pool (the painterly wash)
  float t = uTime * 0.05;
  vec2 q = auv * 1.6 + vec2(t*0.6, -t*0.4);
  float w = fbm(q + fbm(q + t*0.3));
  float pool = smoothstep(0.55, 0.95, w) * (0.4 - 0.2*uProgress);
  col = mix(col, uC3, pool * 0.3);

  // aurora band: a warped ribbon of teal/blue light drifting high in the
  // frame (shopify-editions atmosphere, our palette)
  float ay = auv.y - 0.34 + fbm(vec2(auv.x*1.2 + t*0.8, 2.7))*0.34 - 0.17;
  float band = exp(-ay*ay*26.0);
  vec3 aurora = mix(vec3(0.0, 0.757, 0.773), uC3, 0.45);
  col += aurora * band * (0.16 + 0.1*sin(uTime*0.18)) * (1.0 - 0.5*uProgress);

  // faint centre lift as the orb forms (kept quiet — the marble carries it)
  float d = length(auv);
  col += uC3 * (0.03 + 0.07*uProgress) * smoothstep(0.85, 0.0, d);

  // corner falloff
  col *= mix(1.0, 0.72, smoothstep(0.55, 1.25, d));
  gl_FragColor = vec4(col, 1.0);
}
`,v=`
precision highp float;
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uChromatic;
uniform float uGrain;
varying vec2 vUv;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }

void main(){
  vec2 uv = vUv;
  vec2 fromC = uv - 0.5;
  float d = length(fromC);

  // radial chromatic aberration (stronger at edges)
  vec2 off = fromC * uChromatic * d;
  float r = texture2D(tDiffuse, uv + off).r;
  vec2 ga = texture2D(tDiffuse, uv).ga;
  float b = texture2D(tDiffuse, uv - off).b;
  vec3 col = vec3(r, ga.x, b);

  // animated film grain
  float g = hash(uv * vec2(1920.0, 1080.0) + fract(uTime)*vec2(17.0, 31.0));
  col += (g - 0.5) * uGrain;

  // vignette
  col *= 1.0 - smoothstep(0.55, 1.05, d) * 0.35;

  gl_FragColor = vec4(col, 1.0);
}
`,w=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;var x=a.i(831969);let y=[.05,.09,.18],z=[.231,.51,.965],A=[0,.757,.773],B=[.851,.392,.204],C=[.898,.282,.302],D=(a,b,c)=>a+(b-a)*c,E=`
  precision highp float;
  attribute vec3 position;
  attribute vec2 uv;
  uniform mat4 projectionMatrix;
  uniform mat4 modelViewMatrix;
  varying vec2 v_uv;
  void main() {
    v_uv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,F=x.c.replace("void main","uniform float u_opacity;\nvoid orbMain")+`
void main(){ orbMain(); gl_FragColor *= u_opacity; }`,G=({stateRef:a,opacityRef:e,centerY:g=.55,size:h=2.56})=>{let i=(0,c.useRef)({...a.current}),j=(0,c.useRef)([...a.current.tint]),k=(0,c.useRef)(0),l=(0,c.useRef)(0),m=(0,c.useMemo)(()=>({u_res:{value:new d.Vector2(512,512)},u_time:{value:0},u_yaw:{value:0},u_lightDir:{value:new d.Vector2(-.7,.7)},u_tapUV:{value:new d.Vector2(.5,.5)},u_tapTime:{value:-1e3},u_flowPhase:{value:0},u_ambient:{value:.86},u_beat:{value:1},u_loading:{value:0},u_radius:{value:.9},u_saturation:{value:1},u_contrast:{value:1},u_specularI:{value:.2},u_rimI:{value:.58},u_grayscale:{value:0},u_redness:{value:0},u_green:{value:0},u_tint:{value:new d.Vector3(...a.current.tint)},u_tintAmt:{value:a.current.tintAmt},u_zoom:{value:0},u_fieldPerPixel:{value:1/512},u_base0:{value:new d.Vector3(...y)},u_base1:{value:new d.Vector3(...z)},u_base2:{value:new d.Vector3(...A)},u_met0:{value:new d.Vector3(...A)},u_met1:{value:new d.Vector3(...B)},u_met2:{value:new d.Vector3(...C)},u_opacity:{value:0}}),[]);return(0,f.f)((b,c)=>{var d;let f=Math.min(c,.1),g=a.current,h=Math.min(1,.9*f),n=i.current;n.heartRate=D(n.heartRate,g.heartRate,h),n.redness=D(n.redness,g.redness,h),n.green=D(n.green,g.green,h),n.grayscale=D(n.grayscale,g.grayscale,h),n.loading=D(n.loading,g.loading,h),n.tintAmt=D(n.tintAmt,g.tintAmt,h);for(let a=0;a<3;a++)j.current[a]=D(j.current[a],g.tint[a],h);k.current+=.42*f*.5*((d=n.heartRate)<40?1:Math.max(.7,Math.min(1+(Math.min(Math.max(d,40),180)/60-1)*.5,1.6))),l.current+=.06*f;let o=.42*b.clock.elapsedTime;m.u_time.value=o,m.u_yaw.value=l.current,m.u_flowPhase.value=k.current,m.u_beat.value=1+.03*Math.sin(1.2*o),m.u_loading.value=n.loading,m.u_grayscale.value=n.grayscale,m.u_redness.value=n.redness,m.u_green.value=n.green,m.u_tint.value.set(j.current[0],j.current[1],j.current[2]),m.u_tintAmt.value=n.tintAmt,m.u_opacity.value=e.current}),(0,b.jsxs)("mesh",{position:[0,g,.02],renderOrder:-1,frustumCulled:!1,children:[(0,b.jsx)("planeGeometry",{args:[h,h]}),(0,b.jsx)("rawShaderMaterial",{vertexShader:E,fragmentShader:F,uniforms:m,transparent:!0,depthTest:!1,depthWrite:!1,blending:d.CustomBlending,blendSrc:d.OneFactor,blendDst:d.OneMinusSrcAlphaFactor,blendEquation:d.AddEquation})]})},H=({progressRef:a,fadeRef:e,collapseRef:h,implodeRef:i,orbStateRef:j,orbOpacityRef:k,idleSinceRef:l})=>{let{gl:m,scene:n,camera:p,size:q}=(0,g.f)(),x=(0,c.useRef)(0),y=(0,c.useRef)(0),z=(0,c.useRef)(0),A=(0,c.useRef)(0),B=(0,c.useRef)(null),C=(0,c.useRef)({x:0,y:0,vx:0,force:0,lastX:0,lastY:0,lastT:0}),D=(0,c.useMemo)(()=>window.innerWidth<768?15e3:32e3,[]),E=(0,c.useMemo)(()=>(function(a){let b=new Float32Array(3*a),c=new Float32Array(3*a),d=new Float32Array(3*a),e=new Float32Array(a),f=Math.PI*(1+Math.sqrt(5)),g=(a,b)=>{let c=a*Math.PI*2*3+b;return{x:1.35*Math.cos(c),y:(a-.5)*4.8,z:1.35*Math.sin(c)}},h=Math.floor(.29*a),i=2*h,j=Math.max(1,Math.floor((a-i)/30));for(let k=0;k<a;k++){let l,m,n,o=Math.random()||1e-6,p=Math.random(),q=Math.random()||1e-6,r=Math.random();if(b[3*k]=Math.sqrt(-2*Math.log(o))*Math.cos(2*Math.PI*p)*2.5,b[3*k+1]=Math.sqrt(-2*Math.log(o))*Math.sin(2*Math.PI*p)*1.5,b[3*k+2]=Math.sqrt(-2*Math.log(q))*Math.cos(2*Math.PI*r)*1.1-.4,k<i){let a=k<h?0:1,b=g(((0===a?k:k-h)+.5)/h+(Math.random()-.5)*.0015,2.3*(0!==a)),c=Math.random()*Math.PI*2,d=.28*Math.sqrt(Math.random());l=b.x+Math.cos(c)*d,m=b.y+(Math.random()-.5)*.28,n=b.z+Math.sin(c)*d,e[k]=.3+.54*Math.random()}else{let a=k-i,b=(Math.min(29,Math.floor(a/j))+.5)/30,c=g(b,0),d=g(b,2.3),f=.1+.8*(a%j+.5)/j;l=c.x+(d.x-c.x)*f+(Math.random()-.5)*.055,m=c.y+(d.y-c.y)*f+(Math.random()-.5)*.055,n=c.z+(d.z-c.z)*f+(Math.random()-.5)*.055,e[k]=.93+.05*Math.random()}c[3*k]=l,c[3*k+1]=m,c[3*k+2]=n;let s=k+.5,t=Math.acos(1-2*s/a),u=f*s,v=.6*(1+(Math.random()-.5)*.05);d[3*k]=Math.sin(t)*Math.cos(u)*v,d[3*k+1]=Math.cos(t)*v,d[3*k+2]=Math.sin(t)*Math.sin(u)*v}return{cloud:b,helix:c,sphere:d,rand:e}})(D),[D]),F=(0,c.useMemo)(()=>new d.ShaderMaterial({vertexShader:t,fragmentShader:u,depthWrite:!1,depthTest:!1,uniforms:{uTime:{value:0},uAspect:{value:1},uC1:{value:new d.Color("#06132b")},uC2:{value:new d.Color("#0a2244")},uC3:{value:new d.Color("#1b4fd6")},uProgress:{value:0}}}),[]),H=(0,c.useMemo)(()=>{let a=new d.BoxGeometry(1,1,1),b=new d.InstancedBufferGeometry;b.index=a.index,b.attributes.position=a.attributes.position,b.attributes.normal=a.attributes.normal,b.attributes.uv=a.attributes.uv,b.instanceCount=D,b.setAttribute("aCloud",new d.InstancedBufferAttribute(E.cloud,3)),b.setAttribute("aShell",new d.InstancedBufferAttribute(E.helix,3)),b.setAttribute("aSphere",new d.InstancedBufferAttribute(E.sphere,3)),b.setAttribute("aRand",new d.InstancedBufferAttribute(E.rand,1));let c=new d.Color("#00C1C5"),e=new d.Color("#3B82F6"),f=new d.Color("#D96434"),g=new d.Color("#9dc0ff"),h=new d.Color(.85,.92,1),i=new Float32Array(3*D),j=new Float32Array(3*D),k=new d.Color;for(let a=0;a<D;a++){let b=E.rand[a],d=Math.min(1,Math.max(0,(b-.2)/.52));d=d*d*(3-2*d),k.copy(c).lerp(e,d),b>=.93&&k.lerp(f,.85),b>=.985&&k.copy(h),i[3*a]=k.r,i[3*a+1]=k.g,i[3*a+2]=k.b;let l=Math.min(1,Math.max(0,(b-.12)/.5));l=l*l*(3-2*l),k.copy(c.clone().lerp(e,.35)).lerp(e,l),b>=.93&&k.copy(g),b>=.985&&k.copy(h),j[3*a]=k.r,j[3*a+1]=k.g,j[3*a+2]=k.b}return b.setAttribute("aColor",new d.InstancedBufferAttribute(i,3)),b.setAttribute("aSphereCol",new d.InstancedBufferAttribute(j,3)),b.boundingSphere=new d.Sphere(new d.Vector3,8),b},[E,D]),I=(0,c.useMemo)(()=>({uProgress:{value:0},uTime:{value:0},uShimmerY:{value:-99},uShimmerAmp:{value:0},uGlowBoost:{value:0},uMouse:{value:new d.Vector3(99,99,0)},uMouseForce:{value:0},uRise:{value:0},uEndFade:{value:1},uSize:{value:.007},uCollapse:{value:0},uSphereY:{value:.55},uSphereScale:{value:1},uImplode:{value:0}}),[]),J=(0,c.useMemo)(()=>{if("u"<typeof document)return null;let a=new d.PMREMGenerator(m),b=document.createElement("canvas");b.width=256,b.height=128;let c=b.getContext("2d"),e=c.createLinearGradient(0,0,0,128);e.addColorStop(0,"#aec6ec"),e.addColorStop(.4,"#26385f"),e.addColorStop(.62,"#0b1832"),e.addColorStop(1,"#02040a"),c.fillStyle=e,c.fillRect(0,0,256,128),[[70,26,26,1],[186,40,20,.9],[128,74,16,.7]].forEach(([a,b,d,e])=>{let f=c.createRadialGradient(a,b,0,a,b,d);f.addColorStop(0,`rgba(255,255,255,${e})`),f.addColorStop(.5,`rgba(255,255,255,${.35*e})`),f.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=f,c.fillRect(0,0,256,128)});let f=new d.CanvasTexture(b);f.mapping=d.EquirectangularReflectionMapping;let g=a.fromEquirectangular(f);return f.dispose(),a.dispose(),g.texture},[m]),K=(0,c.useMemo)(()=>{let a=new d.MeshStandardMaterial({color:new d.Color("#ffffff"),metalness:.92,roughness:.32,transparent:!0,envMap:J,envMapIntensity:.9});return a.onBeforeCompile=a=>{Object.assign(a.uniforms,I),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
          attribute vec3 aCloud; attribute vec3 aShell; attribute float aRand;
          attribute vec3 aColor; attribute vec3 aSphere; attribute vec3 aSphereCol;
          uniform float uProgress; uniform float uTime; uniform vec3 uMouse;
          uniform float uMouseForce; uniform float uRise; uniform float uSize;
          uniform float uCollapse; uniform float uSphereY; uniform float uSphereScale; uniform float uImplode;
          uniform float uShimmerY; uniform float uShimmerAmp;
          #define SHIMMER_W 0.42
          varying float vAlpha; varying vec3 vCubeCol; varying float vForm; varying float vViewRel; varying float vCollapse; varying float vShimmer;
          mat3 rotAxis(vec3 ax, float a){
            float s = sin(a), c = cos(a), t = 1.0 - c;
            return mat3(
              t*ax.x*ax.x + c,       t*ax.x*ax.y - s*ax.z,  t*ax.x*ax.z + s*ax.y,
              t*ax.x*ax.y + s*ax.z,  t*ax.y*ax.y + c,       t*ax.y*ax.z - s*ax.x,
              t*ax.x*ax.z - s*ax.y,  t*ax.y*ax.z + s*ax.x,  t*ax.z*ax.z + c
            );
          }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          float _ang = aRand * 6.2831853 + uTime * (0.28 + 0.5 * aRand);
          vec3 _axis = normalize(vec3(sin(aRand*11.0), cos(aRand*7.0), sin(aRand*3.0)) + 1e-4);
          mat3 _R = rotAxis(_axis, _ang);
          objectNormal = _R * objectNormal;
          #ifdef USE_TANGENT
            objectTangent = _R * objectTangent;
          #endif`).replace("#include <begin_vertex>",`float stag = aRand * 0.22;
          float pp = smoothstep(stag, 0.78 + stag, uProgress); pp = pp*pp*(3.0-2.0*pp);
          float tt = uTime * 0.16;
          vec3 drift = vec3(
            sin(tt + aRand*17.0) + sin(tt*0.7 + aRand*31.0)*0.5,
            cos(tt*0.8 + aRand*23.0) + sin(tt*0.5 + aRand*13.0)*0.5,
            sin(tt*0.6 + aRand*41.0)
          ) * 0.12 * (1.0 - pp);
          vec3 shellP = aShell * (1.0 + sin(uTime*1.2)*0.012);
          float H = 4.8;
          shellP.y = mod(shellP.y + uRise + H*0.5, H) - H*0.5;
          float edgeFade = smoothstep(H*0.5, H*0.5 - 0.55, abs(shellP.y));
          vec3 morphPos = mix(aCloud + drift, shellP, pp);
          // DISPERSE: after the threshold the flakes drift apart individually and
          // fade out (see uEndFade) — the DNA loosens and dissolves rather than
          // shrinking; the orb then emerges from the centre.
          float col = clamp(uCollapse, 0.0, 1.0);
          col = pow(col, mix(0.7, 1.8, aRand)); // staggered so they scatter, not in unison
          col = col * col * (3.0 - 2.0 * col);
          vec3 rdir = normalize(vec3(sin(aRand*91.0), cos(aRand*57.0), sin(aRand*23.0)) + 1e-4);
          morphPos += rdir * col * 0.55; // slight outward disperse as they fade
          vec3 toM = morphPos - uMouse;
          float md = length(toM.xy);
          float push = exp(-md*md*2.4) * uMouseForce * mix(1.0, 0.1, pp) * (1.0 - col);
          morphPos += normalize(vec3(toM.xy, 0.15)) * push * (0.55 + 0.45*aRand);
          float sz = uSize; // every flake identical — none larger than another
          vec3 transformed = _R * (position * sz) + morphPos;
          vAlpha = mix(mix(1.0, edgeFade, pp), 1.0, col); // no edge treadmill once gathered
          vCubeCol = mix(aColor, aSphereCol, col); // shift to the blue sphere palette
          vForm = pp;
          vCollapse = col;
          /* Gaussian band on the particle's own height, so the lift travels
             with the shape rather than across the screen. Multiplied by pp so
             a half-assembled cloud never catches it. */
          float _sd = (morphPos.y - uShimmerY) / SHIMMER_W;
          vShimmer = exp(-_sd * _sd) * uShimmerAmp * pp;
          vec4 _mv = modelViewMatrix * vec4(transformed, 1.0);
          float _cz = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
          vViewRel = _mv.z - _cz; // >0 in front of centre, <0 behind (farther)`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
          varying float vAlpha; varying vec3 vCubeCol; varying float vForm; varying float vViewRel; varying float vCollapse; varying float vShimmer; uniform float uEndFade; uniform float uProgress; uniform float uGlowBoost;`).replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb *= vCubeCol;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          // glow, tinted by each flake's colour, once the helix is formed —
          // lifts the blue so the near flakes read clearly (not washed white).
          // As the marble gathers (vCollapse), the glow strengthens so the
          // sphere reads as a bright orb before it clarifies into the real one.
          gl_FragColor.rgb += vCubeCol * ((0.18 + uGlowBoost) * vForm + 0.42 * vCollapse);
          // the travelling signal: mostly the flake's own colour, so the band
          // reads as those particles brightening rather than as a white wipe,
          // with a little neutral on top so it registers on the dimmest ones
          gl_FragColor.rgb += (vCubeCol * 0.55 + vec3(0.16)) * vShimmer;
          // depth fade — flakes behind the centre sit back, slightly faded
          float _back = smoothstep(0.35, -0.95, vViewRel);
          float _depthFade = mix(1.0, 0.5, _back);
          float _fade = mix(1.0, uEndFade, smoothstep(0.75, 1.0, uProgress));
          gl_FragColor.a *= vAlpha * _fade * _depthFade;`)},a},[J,I]);(0,c.useEffect)(()=>{let a=4.4*Math.tan(45*Math.PI/360),b=b=>{let c=C.current,d=performance.now(),e=b.clientX/window.innerWidth*2-1,f=-(b.clientY/window.innerHeight*2-1),g=e*a*(window.innerWidth/Math.max(window.innerHeight,1)),h=f*a,i=Math.max(d-c.lastT,1)/1e3,j=Math.hypot(g-c.lastX,h-c.lastY)/i;c.force=Math.min(c.force+.008*j,.32),c.x=g,c.y=h,c.lastX=g,c.lastY=h,c.lastT=d};return window.addEventListener("pointermove",b,{passive:!0}),()=>window.removeEventListener("pointermove",b)},[]);let L=(0,c.useMemo)(()=>{let a=new r(m);a.addPass(new s(n,p));let b=new o({uniforms:{tDiffuse:{value:null},uTime:{value:0},uChromatic:{value:.002},uGrain:{value:.035}},vertexShader:w,fragmentShader:v});return a.addPass(b),a},[m,n,p]);return(0,c.useEffect)(()=>{L.setSize(q.width,q.height),L.setPixelRatio(Math.min(m.getPixelRatio(),1.75)),F.uniforms.uAspect.value=q.width/Math.max(q.height,1)},[L,q,m,F]),(0,f.f)((b,c)=>{let d=Math.min(c,.1);{let b=(a.current-x.current)*Math.min(1,2.2*d),c=.45*d;b>c?b=c:b<-c&&(b=-c),x.current+=b}let f=x.current;y.current+=d;let g=y.current,j=C.current;j.force*=Math.pow(.0015,d),I.uMouse.value.set(j.x,j.y,0),I.uMouseForce.value=j.force,F.uniforms.uTime.value=g,F.uniforms.uProgress.value=f,I.uTime.value=g,I.uProgress.value=f,I.uGlowBoost.value=.06*(q.width>0&&q.width<768);{let a=l?(performance.now()-l.current)/1e3:1/0,b=+(q.width>0&&q.width<768&&f>.995&&a>3.5);b&&A.current<.001&&(z.current=0),A.current+=(b-A.current)*Math.min(1,d*(b?2.4:9)),A.current>.001&&(z.current+=d,z.current>14&&(z.current-=14));let c=Math.min(z.current/3.6,1.2);I.uShimmerY.value=3.3-6.6*c,I.uShimmerAmp.value=A.current}I.uRise.value=0,I.uEndFade.value=e?e.current:1,I.uCollapse.value=h?h.current:0,I.uImplode.value=i?i.current:0;let k=p.position.z/4.4;I.uSphereScale.value=k,I.uSphereY.value=0,B.current&&(B.current.rotation.y=.16*Math.sin(.3*g)*f,B.current.rotation.z=-.12*f,B.current.rotation.x=.05*f),L.render()},1),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("mesh",{renderOrder:-2,frustumCulled:!1,material:F,children:(0,b.jsx)("planeGeometry",{args:[2,2]})}),(0,b.jsx)("ambientLight",{intensity:.32}),(0,b.jsx)("directionalLight",{position:[-4,5,6],intensity:1.35,color:"#e8f0ff"}),(0,b.jsx)("mesh",{ref:B,geometry:H,material:K,renderOrder:0,frustumCulled:!1}),j&&k?(0,b.jsx)(G,{stateRef:j,opacityRef:k,centerY:0,size:1.333*(p.position.z/4.4)}):null]})};a.s(["default",0,({progressRef:a,fadeRef:d,collapseRef:f,implodeRef:g,orbStateRef:h,orbOpacityRef:i,idleSinceRef:j})=>{let k=window.innerWidth<768?7.3:4.4,l=(0,c.useRef)(null),[m,n]=(0,c.useState)(!0),o=(0,c.useRef)(!0),p=(0,c.useRef)(!1),q=(0,c.useRef)(!0);return(0,c.useEffect)(()=>{let a=()=>{let a=o.current&&!p.current;a!==q.current&&(q.current=a,n(a))},b=()=>{p.current=document.hidden,a()};document.addEventListener("visibilitychange",b);let c=null,d=l.current?.parentElement;return d&&"u">typeof IntersectionObserver&&(c=new IntersectionObserver(([b])=>{o.current=!!b?.isIntersecting,a()},{rootMargin:"40% 0px",threshold:0})).observe(d),p.current=document.hidden,a(),()=>{document.removeEventListener("visibilitychange",b),c?.disconnect()}},[]),(0,b.jsx)(e.f,{ref:l,frameloop:m?"always":"never",gl:{antialias:!1,alpha:!1,powerPreference:"high-performance"},dpr:[1,1.5],camera:{position:[0,0,k],fov:45,near:.1,far:30},style:{position:"absolute",inset:0,pointerEvents:"none"},children:(0,b.jsx)(H,{idleSinceRef:j,progressRef:a,fadeRef:d,collapseRef:f,implodeRef:g,orbStateRef:h,orbOpacityRef:i})})}],512537)},311326,function(a){a.n(a.i(512537))}]);

//# debugId=1e4c8ccf-37db-1bfc-0bf0-fd8ad8b4aa59
//# sourceMappingURL=3vmzxto7yovtw.js.map
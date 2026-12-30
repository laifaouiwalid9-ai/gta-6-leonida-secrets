/* دخولية سينمائية: لقطات رسمية من اللعبة، تتحرك الكاميرا داخلها بخريطة عمق، والكلمات تقف وراء الشخصيات */
(function () {
const GL = __GLYPH__;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, io = k => (k = cl(k), k * k * (3 - 2 * k)), out = (k, p = 3) => 1 - Math.pow(1 - cl(k), p);
const VS = `#version 300 es
uniform float uUp; in vec2 a; out vec2 s; void main(){ s = a*.5+.5; s.y = uUp > .5 ? 1.-s.y : s.y; gl_Position = vec4(a,0.,1.); }`;
const LIB = `#version 300 es
precision highp float;
in vec2 s; out vec4 o; uniform float uT, uAsp;
float h1(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
/* شرر أو غبار أو فقاعات على طبقة واحدة */
float mote(vec2 p, float sc, float sp, float r, float seed){ p.x*=uAsp; p*=sc; p.y += uT*sp; p.x += sin(uT*.7+p.y*.8+seed)*.35; vec2 i=floor(p), f=fract(p)-.5; float h=h1(i+seed*17.); vec2 c=vec2(h-.5,h1(i+seed*9.+3.)-.5)*.6; float b=.55+.45*sin(uT*(3.+h*7.)+h*40.); return step(.62,h)*b*smoothstep(r,r*.15,length(f-c)); }
`;
/* مشهد: صورة وعمق وكلمة */
const FS = LIB + `
uniform sampler2D I, D, W; uniform vec4 uF; uniform vec3 uC; uniform float uZ; uniform vec2 uDof; uniform vec4 uW; uniform vec3 uWc; uniform float uWa, uWk; uniform vec4 uX; uniform vec4 uP; uniform float uE; uniform vec2 uR; uniform vec4 uQ;
vec2 L(vec2 q, float z){ q -= .5; q = mat2(uR.y,uR.x,-uR.x,uR.y)*(q*vec2(uAsp,1.)); q.x/=uAsp; return q/(1.+uC.z*(z*1.15+.22)) + .5 - (z-uZ)*uC.xy; }
vec2 im(vec2 q){ return (q-.5)*uF.xy+uF.zw; }
void main(){
  float qa = s.y-uQ.x*s.x, qb = 1.-uQ.y*(1.-s.x)-s.y; if((uQ.x>0.&&qa<0.)||(uQ.y>0.&&qb<0.)) discard;
  float z = 1., st = 1./18., d = 0.; vec2 q = s;
  for(int i=0;i<18;i++){ q = L(s,z); d = textureLod(D,im(q),0.).r; if(d >= z-.002) break; z -= st; }
  float a = z, b = min(1.,z+st); for(int i=0;i<4;i++){ float m=(a+b)*.5; q=L(s,m); if(textureLod(D,im(q),0.).r >= m-.002) a=m; else b=m; } z=max(a,0.); q=L(s,z);
  vec2 u = im(q); u += uX.y*.004*vec2(sin(q.y*26.+uT*2.3)+sin(q.x*17.-uT*1.7), cos(q.x*22.+uT*2.)) * (1.-z*.6);
  float bl = abs(z-uDof.x)*uDof.y; vec3 c = textureLod(I,u,max(0.,bl-1.)).rgb;
  if(bl > .35){ float r = bl*.0035; vec3 t=c; for(int i=0;i<8;i++){ float g=float(i)*2.399; vec2 v=vec2(cos(g),sin(g))*sqrt((float(i)+.5)/8.)*r; v.y*=uAsp; t+=textureLod(I,u+v*uF.xy,bl*.75).rgb; } c=t/9.; }
  float rm=max(0.,c.r-max(c.g,c.b)*1.05), bm=max(0.,c.b-max(c.r,c.g)*1.05); float p1=pow(.5+.5*sin(uT*18.85),3.), p2=pow(.5-.5*sin(uT*18.85),3.);
  c += uX.x*(vec3(1.,.12,.1)*rm*p1*4.5+vec3(.1,.25,1.)*bm*p2*5.5 + vec3(.32,.02,.05)*p1*(1.-s.x)*.55 + vec3(.02,.06,.4)*p2*s.x*.6);
  c *= 1.+uX.w*(ns(vec2(uT*7.,3.))-.5)*smoothstep(.25,.8,dot(c,vec3(.33)));
  if(uWa>0.){ vec2 w=(L(s,uW.w)-uW.xy); w.x*=uAsp; w/=uW.z*uWk*uAsp; vec2 t=vec2(w.x+.5, w.y*3.2+.5); if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.){ float m=textureLod(W,t,0.).a, g=textureLod(W,t,5.).a; float vis=smoothstep(uW.w+.05,uW.w-.03,z)*uWa; c *= 1.-.62*g*vis; c = mix(c, uWc*.5, g*vis*.30); vec3 gd = mix(vec3(1.06,.98,.78), vec3(.90,.62,.27), smoothstep(.22,.80,t.y)); gd = mix(gd, vec3(1.,.93,.72), smoothstep(.05,.0,abs(t.y-.56+t.x*.05))*.6); gd += vec3(.5,.42,.3)*smoothstep(.10,.0,abs(t.x+t.y*.3-fract(uT*.7)*1.8+.3)); c = mix(c, gd, m*vis); c += vec3(.9,.6,.25)*g*vis*.16; } }
  if(uP.w>0.){ float e = mote(s+uC.xy*.4,7.,uX.z,.10,1.)*step(z,.55)*.5 + mote(s-uC.xy*.6,4.5,uX.z*.8,.09,2.)*step(z,.85)*.8 + mote(s-uC.xy*1.6,2.4,uX.z*.6,.13,3.)*.6; c += uP.rgb*e*uP.w; }
  c *= uE; if(uQ.z>0.){ float l = max(uQ.x>0.?smoothstep(uQ.z,uQ.z*.55,qa):0., uQ.y>0.?smoothstep(uQ.z,uQ.z*.55,qb):0.); c = mix(c, vec3(1.,.80,.46)*(.75+.5*smoothstep(.25,.0,abs(s.x-fract(uT*.45)*1.6+.3))), l); }
  o = vec4(c, z);
}`;
/* البوستر الأخير: نار، ثم GTA VI، ثم جيسون ولوسيا */
const FP = LIB + `
uniform sampler2D I, D, W, V; uniform vec4 uF, uB, uG; uniform float uK, uH, uSw, uRise, uGy; uniform vec2 uM;
/* uB: title centre xy, half width, height/width | uG: pair centre x, bottom, width, h/w */
void main(){
  vec2 q=(s-.5)/(1.05+uK*.07)+.5 - uM*.35; float heat=smoothstep(.45,1.,s.y); q += vec2(ns(vec2(s.x*14.,s.y*18.-uT*3.4))-.5, ns(vec2(s.x*11.+9.,s.y*15.-uT*3.))-.5)*.012*heat;
  vec3 c = textureLod(I,(q-.5)*uF.xy+uF.zw,0.).rgb; float fl=.86+.28*ns(vec2(uT*6.5,1.)); vec2 fc=vec2(.5,.93); vec2 fv=(s-fc)*vec2(uAsp,1.); c*=mix(.9,1.35*fl,smoothstep(.75,.05,length(fv))); c+=vec3(1.,.42,.12)*exp(-length(fv)*3.4)*.5*fl;
  float sm=ns(vec2(s.x*2.4*uAsp+uT*.12,s.y*3.2+uT*.35))*ns(vec2(s.x*5.*uAsp-uT*.2,s.y*6.+uT*.6)); c=mix(c,vec3(.20,.10,.10),sm*.55*smoothstep(1.,.2,s.y));
  float e=mote(s+uM*.2,9.,1.1,.10,1.)*.8+mote(s-uM*.2,6.,1.5,.09,2.)*.9; c+=vec3(1.,.52,.18)*e;
  /* العنوان */
  vec2 t=(s-uB.xy-uM*-.25)/uH; t.x*=1.; t=vec2(t.x/(uB.z*2.)+.5, t.y/(uB.z*2.*uB.w*uAsp)+.5);
  { float ry=0., w=1.; vec2 q0=t, dq=(vec2(.5,.62)-t)/18.; float jt=h1(gl_FragCoord.xy*.71+uT)*.9; for(int i=0;i<16;i++){ vec4 a=textureLod(W,q0+dq*(float(i)+jt),3.); ry+=(a.r+a.g)*w; w*=.93; } c+=vec3(1.,.66,.34)*ry*.032*(.8+.4*fl); }
  if(t.x>-.06&&t.x<1.06&&t.y>-.1&&t.y<1.1){
    vec4 m=textureLod(W,t,0.); vec4 g=textureLod(W,t+vec2(.006,.012),4.); c*=1.-.62*max(g.r,g.g)*(1.-max(m.r,m.g));
    vec4 g2=textureLod(W,t,5.); c+=vec3(1.,.30,.42)*(g2.r+g2.g)*.20;
    float bv=textureLod(W,t+vec2(-.0022,-.0045),1.).r-textureLod(W,t+vec2(.0022,.0045),1.).r; vec3 wh=mix(vec3(1.,.97,.86),vec3(.95,.70,.36),smoothstep(.0,.55,fract(t.y*uGy)+.0)); wh=mix(wh,vec3(1.,.95,.80),smoothstep(.10,.0,abs(fract(t.y*uGy)-.5))*.55)-bv*vec3(.30,.34,.40); vec2 vv=vec2((t.x-uB.x*0.)*1.0,t.y); vec3 vi=textureLod(V,(vv-.5)/(1.12+uK*.1)+.5+vec2(uM.x*.8-.02,0.),0.).rgb; vi=pow(vi,vec3(.86))*vec3(1.12,1.0,1.08);
    c=mix(c,wh,m.r); c=mix(c,vi,m.g); c=mix(c,vec3(1.),m.b);
    float sw=smoothstep(.10,.0,abs(t.x+t.y*.35-uSw)); c+=vec3(1.,.9,.8)*sw*(m.r*.35+m.g*.9);
  }
  c+=vec3(1.,.55,.2)*mote(s-uM*.6,4.,1.7,.08,4.)*.9;
  /* الشخصيتان */
  vec2 p=vec2((s.x-uG.x+uM.x*.7)/uG.z+.5, 1.-(uG.y+uRise-s.y)/(uG.z*uG.w*uAsp));
  if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){ vec4 f=textureLod(D,p,0.); float a=smoothstep(.12,.88,f.a); float r1=textureLod(D,p+vec2(.004,-.004),2.5).a, r2=textureLod(D,p-vec2(.004,.004),2.5).a; float rim=a*(1.-min(r1,r2)); vec3 b=f.rgb*vec3(.95,.86,.86)+vec3(1.,.50,.18)*rim*1.25*fl; c=mix(c,b,a); }
  c+=vec3(1.,.62,.28)*mote(s-uM*1.4,2.1,1.9,.12,6.)*.75;
  o=vec4(c,.5);
}`;
/* الطباعة النهائية: انتقالات، وهج، عدسة، حبيبات، شريطان أسودان */
const FO = LIB + `
uniform sampler2D A, B; uniform int uMode; uniform float uK, uBar, uFl, uZb, uCa, uGn, uFade; uniform vec2 uSh, uBl; uniform vec3 uTint;
vec3 G(sampler2D S, vec2 u, vec2 dir, float zb){ vec3 c=vec3(0.); float j=h1(gl_FragCoord.xy*.37+uT)-.5; vec2 r=u-.5; float ca=uCa*dot(r,r)*4.+uCa*.25; int n=(length(dir)+abs(zb))>.004?14:1; for(int i=0;i<n;i++){ float f=n>1?(float(i)+.5+j)/float(n)-.5:0.; vec2 p=u+dir*f+r*zb*f; c+=vec3(texture(S,p+r*ca).r, texture(S,p).g, texture(S,p-r*ca).b); } return c/float(n); }
vec3 bloom(sampler2D S, vec2 u){ vec3 b=max(textureLod(S,u,4.).rgb-.70,0.)*.40+max(textureLod(S,u,6.).rgb-.55,0.)*.45; vec3 k=vec3(0.); for(int i=-6;i<=6;i++){ float x=float(i); k+=max(textureLod(S,u+vec2(x*.052,0.),4.).rgb-.80,0.)*exp(-abs(x)*.34); } return b+dot(k,vec3(.33))*vec3(.35,.62,1.)*.30; }
void main(){
  vec2 u=s+uSh; vec3 c;
  if(uMode==1){ float k=uK*uK*(3.-2.*uK), w=sin(3.14159*uK); vec2 d=uBl*w*.55; vec2 a=u+uBl*k, b=u+uBl*(k-1.); float in1=dot(a-.5,normalize(uBl)); c = in1<.5 ? G(A,clamp(a,.002,.998),d,0.) : G(B,clamp(b,.002,.998),d,0.); }
  else if(uMode==2){ float z=textureLod(A,u,1.).a; float n=ns(u*vec2(9.*uAsp,9.))*.16; float t=uK*1.35-.12; float m=smoothstep(t+.05,t-.05,1.-z+n-.08); vec3 x=G(A,u,vec2(0),uK*.12), y=G(B,u,vec2(0),(1.-uK)*.10); c=mix(x,y,m); float e=smoothstep(.10,.0,abs(1.-z+n-.08-t)); c+=uTint*e*1.5*sin(3.14159*uK); }
  else if(uMode==3){ float k=uK; vec2 a=(u-.5)/(1.+k*k*2.6)+.5, b=(u-.5)/(.62+.38*(1.-pow(1.-k,3.)))+.5; float m=smoothstep(.35,.62,k); c=mix(G(A,a,vec2(0),k*.55),G(B,clamp(b,.002,.998),vec2(0),(1.-k)*.5),m); }
  else c=G(A,u,vec2(0),uZb);
  c += (uMode>0&&uK>.5)? bloom(B,u) : bloom(A,u);
  c += uFl*vec3(1.,.93,.86); c = c*uFade;
  float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.04); c=mix(c*vec3(.93,1.0,1.07),c*vec3(1.06,1.0,.93),smoothstep(.12,.75,l)); c=c/(1.+max(0.,l-.60)*.62); c=mix(c,c*c*(3.-2.*c),.24);
  vec2 v=(s-.5)*vec2(min(uAsp,1.4),1.); c*=1.-smoothstep(.36,1.05,length(v)*1.18)*.72;
  c+=(h1(gl_FragCoord.xy+fract(uT)*vec2(91.7,53.3))-.5)*uGn;
  float ey=min(s.y,1.-s.y), bar=smoothstep(uBar,uBar+.0016,ey); c*=bar; c=mix(c,vec3(.93,.74,.44)*(.55+.6*smoothstep(.3,.0,abs(s.x-fract(uT*.16)*1.6+.3))),smoothstep(.0016,.0006,abs(ey-uBar+.0045))*step(uBar,.40)*uFade); o=vec4(c,1.);
}`;

/* t: وقت الدخول | كاميرا من وإلى: يمين، فوق، اندفاع | w: الكلمة وموضعها [هاتف، حاسوب] */
const MAIN = [
  { t: 0, c: [-.035, .02, .0], d: [.02, -.022, .16], z: .35, f: [.2, 2.2], g: [.1, 1.2], fx: [0, .12, .35, .35], p: [1, .7, .35, .5] },
  { t: 2, c: [-.03, -.05, .03], d: [.035, .035, .20], z: .4, f: [.9, 1], g: [.7, .6], fx: [0, 0, .3, .5], p: [1, .75, .6, .22], step: 1, lc: [-.018, -.012, -.02], ld: [.02, .012, .055] },
  { t: 4, c: [-.055, .0, .02], d: [.03, .006, .15], z: .45, f: [.7, 3.2], g: [.75, 1.4], fx: [0, 0, .5, 0], p: [1, .9, .7, .35], shake: 1, y: [.435, .40] },
  { t: 5, c: [.045, .012, .0], d: [-.02, -.01, .17], z: .4, f: [.4, 1], g: [.45, 2.4], fx: [0, 0, -.5, .25], p: [.75, 1, .8, .3], w: 0, y: [.435, .41], wp: [[.5, .74, .94, .985], [.175, .34, .33, .2]] },
  { t: 6, c: [-.03, .02, -.04], d: [.035, -.012, .20], z: .5, f: [.25, 4.5], g: [.92, 3], fx: [0, 0, .25, 0], p: [.6, .9, 1, .4], w: 1, wp: [[.5, .745, .92, 1.1], [.755, .30, .44, .2]] },
  { t: 7, c: [.05, -.006, .22], d: [-.03, .004, .02], z: .5, f: [.9, 1.5], g: [.9, 2.6], fx: [0, 0, .3, .5], p: [1, .7, .45, .3], w: 2, y: [.46, .5], wp: [[.5, .245, .80, 1.1], [.165, .27, .31, .2]] },
  { t: 8, c: [-.045, .035, .02], d: [.03, -.03, .2], z: .45, f: [.35, 1.6], g: [.8, 1.6], fx: [0, 1, .55, 0], p: [.6, .95, 1, .75], w: 3, wp: [[.48, .735, .92, 1.1], [.735, .31, .42, .6]] },
  { t: 9, c: [.05, .01, -.02], d: [-.045, -.012, .13], z: .62, f: [.98, 5], g: [.62, 3.4], fx: [1, 0, .3, 0], p: [.8, .85, 1, .25], y: [.5, .46] }
];
const FAST = [[[-.02, 0, .24], [.01, 0, .06]], [[.05, .02, .04], [-.02, -.01, .22]], [[-.01, .02, .0], [.01, -.01, .26]], [[.03, 0, .28], [0, 0, .05]], [[-.05, 0, .06], [.04, 0, .16]], [[.02, .01, .0], [-.01, 0, .2]], [[0, .03, .02], [0, -.02, .24]], [[.03, 0, .05], [-.03, 0, .32]]];
const FY = [[.43, .40], [.5, .47], [.5, .47], [.46, .43], [.45, .42], [.46, .44], [.5, .5], [.46, .43]];
const WCOL = [[.25, .85, .45], [.25, .75, 1], [1, .38, .55], [.1, .75, .85]];
const CUT = [[2, 0], [4, 1, [1, 0]], [5, 2, [.5, 1, .6]], [6, 3], [7, 1, [-1, 0]], [8, 2, [.2, .7, 1]], [9, 0]], HALF = .15;

window.LEOFILM = {
  END: 12.5,
  /* تحميل اللوحات وتقطيعها */
  async load(base, port) {
    const k = port ? 'p' : 'l', get = async (n, c, r) => { const q = await fetch(base + n + '.webp'); if (!q.ok) throw Error(q.status); const b = await q.blob(); let im; try { im = await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (e) { im = new Image(); im.src = URL.createObjectURL(b); await im.decode(); } if (!c) return im; const w = im.width / c, h = im.height / r, L = []; for (let i = 0; i < c * r; i++) { const x = i % c * w, y = (i / c | 0) * h, v = document.createElement('canvas'); v.width = w; v.height = h; v.getContext('2d').drawImage(im, x, y, w, h, 0, 0, w, h); L.push(v); } im.close && im.close(); return L; }, c = 2, r = 4;
    const [m, md, f, fd, bg, duo, vi, p, pd] = await Promise.all([port ? get('pm', 3, 1) : get(k + 'm', c, r), port ? get('pmd', 3, 1) : get(k + 'md', c, r), get(k + 'f', c, r), get(k + 'fd', c, r), get(k + 'b'), get('duo'), get('vi'), port ? get('ps', 2, 3) : [], port ? get('psd', 2, 3) : []]); return { port, m, md, f, fd, bg, duo, vi, p, pd };
  },
  make(el, A, words) {
    const cv = document.createElement('canvas'); el.append(cv); const g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!g) { cv.remove(); throw Error('webgl2'); }
    const sh = (t, c) => { const x = g.createShader(t); g.shaderSource(x, c); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x; };
    const prog = f => { const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, f)); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p)); const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = g.getActiveUniform(p, i); u[a.name] = g.getUniformLocation(p, a.name); } return { p, u }; };
    const S = prog(FS), P = prog(FP), O = prog(FO), bf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, bf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); const tex = (im, mip = 1) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, im); if (mip) g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); return { t, w: im.width, h: im.height }; };
    const all = []; const T = (im, m) => { const x = tex(im, m); all.push(x.t); if (im.getContext) im.width = im.height = 0; return x; };
    const word = w => { const c = document.createElement('canvas'); c.width = 1024; c.height = 320; const x = c.getContext('2d'); let f = 222; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; const F = () => { x.font = `700 ${f}px "Reem Kufi", Lalezar, "IBM Plex Sans Arabic", sans-serif`; }; F(); while (x.measureText(w).width > 950 && f > 60) { f -= 6; F(); } x.fillStyle = '#fff'; x.fillText(w, 512, 190); return T(c, 1); };
    /* قناع العنوان: أحمر GTA، أخضر VI، أزرق الحواف */
    const title = port => {
      const c = document.createElement('canvas'), x = c.getContext('2d'), W = 1400, cap = .861, wG = GL.G.w + GL.T.w + GL.A.w, wV = GL.V.w + GL.I.w; c.width = W; const sG = port ? W * .96 / wG : W * .96 / (wG + wV + .10), sV = port ? W * .96 / wV : sG, hG = sG * cap, hV = sV * cap; c.height = Math.ceil(port ? hG + hV + W * .075 : hG + W * .04); const ox = W * .02;
      const draw = (ch, X, Y, s, fill, line) => { x.beginPath(); GL[ch].d.forEach(a => { const p = (i, j) => [X + a[i] * s, Y - a[j] * s]; if (a[0] === 'M') x.moveTo(...p(1, 2)); else if (a[0] === 'L') x.lineTo(...p(1, 2)); else if (a[0] === 'Q') x.quadraticCurveTo(...p(1, 2), ...p(3, 4)); else if (a[0] === 'C') x.bezierCurveTo(...p(1, 2), ...p(3, 4), ...p(5, 6)); else x.closePath(); }); x.fillStyle = fill; x.fill('evenodd'); if (line) { x.strokeStyle = line; x.lineWidth = s * .017; x.lineJoin = 'round'; x.stroke(); } };
      x.fillStyle = '#000'; x.fillRect(0, 0, W, c.height); let X = ox; for (const ch of 'GTA') { draw(ch, X, hG + W * .02, sG, '#f00'); X += GL[ch].w * sG; } let Y = hG + W * .02; if (port) { X = ox; Y = hG + hV + W * .055; } else X += sG * .10; for (const ch of 'VI') { draw(ch, X, Y, sV, '#0f0', '#0ff'); X += GL[ch].w * sV; }
      const r = c.height / c.width; return { ...T(c, 1), r };
    };
    const m = A.m.map((v, i) => ({ i: T(v), d: T(A.md[i], 0) })), f = A.f.map((v, i) => ({ i: T(v), d: T(A.fd[i], 0) })), pn = A.p.map((v, i) => ({ i: T(v), d: T(A.pd[i], 0) })), bg = T(A.bg), duo = T(A.duo), vi = T(A.vi), W = words.map(word), tt = title(A.port), none = W[0];
    let q = 1, w = 2, h = 2, asp = 1, fb = [];
    function size() {
      const cw = el.clientWidth || innerWidth, ch = el.clientHeight || innerHeight, k = Math.min(Math.min(devicePixelRatio || 1, 1.7) * q, 1500 / Math.max(cw, ch) * (q > .9 ? 1.25 : 1)); w = Math.max(2, Math.round(cw * k)); h = Math.max(2, Math.round(ch * k)); cv.width = w; cv.height = h; asp = w / h; fb.forEach(b => { g.deleteTexture(b.t); g.deleteFramebuffer(b.f); });
      fb = [0, 1].map(() => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, Math.min(8, Math.floor(Math.log2(Math.max(w, h))) + 1), g.RGBA8, w, h); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); const f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); return { t, f }; });
    }
    size();
    const bind = (n, t) => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, t); };
    /* الصورة تملأ الشاشة دون أي تمديد: نقص فقط ما يزيد */
    const fit = (u, t, zoom = 1.02, fy = .5) => { const a = t.w / t.h; let x = 1, y = 1; if (a > asp) x = asp / a; else y = a / asp; const q = (1 - y / zoom) / 2; fy = .5 + cl(fy - .5, -q, q); g.uniform4f(u, x / zoom, y / zoom, .5, fy); };
    const into = k => { g.bindFramebuffer(g.FRAMEBUFFER, k === null ? null : fb[k].f); g.viewport(0, 0, w, h); }, done = k => { bind(0, fb[k].t); g.generateMipmap(g.TEXTURE_2D); };
    function shot(k, t, X, o) {
      const asp0 = asp; into(k); if (o.v) { g.viewport(...o.v); asp = o.v[2] / o.v[3]; } g.useProgram(S.p); const u = S.u; bind(0, X.i.t); bind(1, X.d.t); bind(2, (o.w || none).t); g.uniform1i(u.I, 0); g.uniform1i(u.D, 1); g.uniform1i(u.W, 2); g.uniform1f(u.uT, t); g.uniform1f(u.uAsp, asp); fit(u.uF, X.i, 1.02, o.fy || .5); g.uniform3f(u.uC, ...o.c); g.uniform1f(u.uZ, o.z); g.uniform2f(u.uDof, ...o.f); g.uniform4f(u.uX, ...(o.fx || [0, 0, 0, 0])); g.uniform4f(u.uP, ...(o.p || [0, 0, 0, 0])); g.uniform1f(u.uE, o.e === undefined ? 1 : o.e); g.uniform2f(u.uR, Math.sin(o.r || 0), Math.cos(o.r || 0));
      g.uniform1f(u.uWa, o.w ? o.wa : 0); g.uniform1f(u.uWk, o.wk || 1); { const q = o.wp || [.5, .5, 1, .5]; g.uniform4f(u.uW, q[0], q[1], q[2] * 1.32, q[3]); } g.uniform3f(u.uWc, ...(o.wc || [1, 1, 1])); g.uniform4f(u.uQ, ...(o.q || [0, 0, 0, 0])); g.drawArrays(g.TRIANGLES, 0, 3); asp = asp0; if (!o.v) done(k);
    }
    const lerp3 = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
    function main(k, i, t) {
      const s = MAIN[i], e = (i + 1 < MAIN.length ? MAIN[i + 1].t : 10), n = (t - s.t) / (e - s.t), x = cl(n, -.25, 1.25), y = i < 2 ? mix(x, io(x), .5) : mix(x, out(x, 2), .55), o = { c: lerp3(!A.port && s.lc || s.c, !A.port && s.ld || s.d, y), z: s.z, f: [mix(s.f[0], s.g[0], io(cl(n * 1.35 - .15))), mix(s.f[1], s.g[1], cl(n))], fx: s.fx, p: s.p, fy: (s.y || [.5, .5])[A.port ? 0 : 1] };
      if (s.shake) { o.c[0] += Math.sin(t * 31) * .0045; o.c[1] += Math.sin(t * 37 + 1) * .006; o.r = Math.sin(t * 23) * .0035; }
      if (s.step) { const b = (t - 2) * 2; o.e = t < 2 ? .22 : .30 + .24 * Math.min(3, Math.floor(b) + 1) + .16 * Math.exp(-((b % 1 + 1) % 1) * 6); }
      if (!i) o.e = .10 + .80 * io(t / 1.7) + .40 * Math.exp(-(t % 1) * 7) * (t < 2 ? 1 : 0);
      if (s.w !== undefined) { const v = t - s.t; o.w = W[s.w]; o.wp = s.wp[A.port ? 0 : 1]; o.wa = cl((v + .02) / .09); o.wk = 1 + .55 * Math.pow(1 - cl(v / .3), 3) - .05 * v; o.wc = WCOL[s.w]; }
      shot(k, t, m[i], o);
    }
    /* نسخة الهاتف: لقطات عمودية، ثم شرائح كاملة العرض مكدسة بخطوط نحاس مائلة */
    const PT = [0, 2, 4, 5, 9], PC = [[2, 2, [1, .7, .5]], [4, 3], [5, 1, [0, 1]], [9, 1, [0, -1]]], BP = .042, SL = .03;
    const wipe = k => { g.bindFramebuffer(g.FRAMEBUFFER, fb[k].f); g.clearColor(0, 0, 0, .5); g.clear(g.COLOR_BUFFER_BIT); };
    /* L: [الصورة، الوزن، الخيارات]. الأوزان تتغير مع الضربة، فالشريحة الجديدة أكبر */
    function stack(k, t, L) {
      const sum = L.reduce((a, x) => a + x[1], 0), H0 = 1 - 2 * BP; let y = BP; wipe(k);
      L.forEach(([X, wt, o], i) => { const a = y, b = y + H0 * wt / sum, up = i > 0, dn = i < L.length - 1, y0 = up ? a - SL / 2 : 0, y1 = dn ? b + SL / 2 : 1, hh = y1 - y0; y = b; shot(k, t, X, { ...o, v: [0, Math.round(y0 * h), w, Math.round(hh * h)], q: [up ? SL / hh : 0, dn ? SL / hh : 0, .0034 / hh, 0] }); });
      done(k);
    }
    const PW = [[.81, .5, .34, 1.1], [.76, .46, .42, 1.1], [.255, .36, .36, 1.1], [.76, .42, .38, 1.1]], PY = [.33, .44, .56, .46, .42, .40];
    function pmain(k, i, t) {
      const v = t - PT[i], n = cl(v / ((PT[i + 1] || 10) - PT[i]), -.2, 1.2), y = mix(n, io(n), .5);
      if (i === 0) return shot(k, t, m[0], { c: lerp3([.0, .035, .0], [.0, -.03, .13], y), z: .4, f: [mix(.15, .4, cl(n)), mix(1.8, .8, cl(n))], fx: [0, 0, .35, .35], p: [1, .7, .35, .55], e: .10 + .85 * io(t / 1.6) + .35 * Math.exp(-(t % 1) * 7) * (t < 2 ? 1 : 0) });
      if (i === 1) return shot(k, t, m[1], { c: lerp3([-.035, .02, .0], [.03, -.012, .12], y), z: .5, f: [mix(.9, .55, cl(n)), mix(1.6, .5, cl(n))], fx: [0, .12, .3, .25], p: [1, .72, .95, .3], e: .92 + .30 * Math.exp(-((t - 2) % .5) * 7) });
      if (i === 2) { const b = v < .05 ? .25 : v < .11 ? 1.15 : v < .16 ? .4 : 1 + .5 * Math.exp(-(v - .16) * 6); return shot(k, t, m[2], { c: lerp3([.0, .022, .0], [.0, -.012, .055], y), z: .5, f: [.7, mix(2.2, .4, cl(n * 1.6))], fx: [0, 0, .3, .3], p: [1, .8, 1, .35], e: b }); }
      if (i === 3) return stack(k, t, [0, 1, 2, 3].map(j => { const a = t - 5 - j, on = a >= 0, up = on ? out(a / .28, 3) : 0, dn = a > 1 ? out((a - 1) / .3, 3) : 0, x = cl(a / 2, 0, 2); return [pn[j], 1 + .95 * (up - (j < 3 ? dn : 0)), { fy: PY[j], c: lerp3([j % 2 ? -.04 : .04, .01, .02], [j % 2 ? .025 : -.025, -.01, .10], x), z: .5, f: [.55, on ? 1.4 : 3], fx: [0, j === 3 ? .8 : 0, .4, 0], p: j === 3 ? [.6, .95, 1, .6] : [1, .85, .6, .25], e: on ? 1 - .34 * (j < 3 ? dn : 0) + .95 * Math.exp(-a * 7) : .09, w: on ? W[j] : 0, wp: PW[j], wa: cl((a + .02) / .09), wk: 1 + .5 * Math.pow(1 - cl(a / .3), 3), wc: WCOL[j] }]; }));
      return stack(k, t, [0, 1].map(j => { const a = t - 9 - j * .5, on = a >= 0; return [pn[4 + j], 1, { fy: PY[4 + j], c: lerp3([j ? .04 : -.04, 0, .0], [j ? -.02 : .02, 0, .10], cl(a)), z: .5, f: [.75, 1.4], fx: [.28, 0, .2, 0], p: [1, .7, .95, .25], e: on ? 1 + .9 * Math.exp(-a * 7) : .10 }]; }));
    }
    function pfast(t) { const n = Math.min(7, Math.floor((t - 10) / .25)), R = [0, 2, 1], cur = [6, 1, 3].map(x => [x, -1]); for (let j = 0; j <= n; j++) cur[R[j % 3]] = [j, 10 + j * .25]; stack(0, t, cur.map(([x, a], i) => { const v = a < 0 ? 1 : t - a, F = FAST[x]; return [f[x], 1 + .5 * Math.exp(-v * 5) * (a < 0 ? 0 : 1), { fy: .36, c: lerp3(F[0], F[1], out(cl(v / .7), 2)).map((q, i) => i === 2 ? q * .6 : q), z: .5, f: [.6, 1], e: a < 0 ? .3 : .82 + 1.1 * Math.exp(-v * 9), fx: [x === 4 ? 1 : 0, 0, 0, 0] }]; })); }
    function post(t, o) { into(null); g.useProgram(O.p); const u = O.u; g.uniform1f(u.uUp, 1); bind(0, fb[0].t); bind(1, fb[1].t); g.uniform1i(u.A, 0); g.uniform1i(u.B, 1); g.uniform1f(u.uT, t); g.uniform1f(u.uAsp, asp); g.uniform1i(u.uMode, o.mode || 0); g.uniform1f(u.uK, o.k || 0); g.uniform1f(u.uBar, o.bar); g.uniform1f(u.uFl, o.fl || 0); g.uniform1f(u.uZb, o.zb || 0); g.uniform1f(u.uCa, o.ca === undefined ? .004 : o.ca); g.uniform1f(u.uGn, .034); g.uniform1f(u.uFade, o.fade === undefined ? 1 : o.fade); g.uniform2f(u.uSh, ...(o.sh || [0, 0])); g.uniform2f(u.uBl, ...(o.bl || [1, 0])); g.uniform3f(u.uTint, ...(o.tint || [1, 1, 1])); g.drawArrays(g.TRIANGLES, 0, 3); }
    let lt = 0;
    function render(t) {
      lt = t;
      const bar0 = A.port ? BP : .098, bar = t < 1.5 ? mix(.497, bar0, out(t / 1.5, 3)) : bar0;
      if (A.port && t < 12.5) {
        if (t >= 10) { const v = ((t - 10) % .25) / .25, x = t < 12 ? Math.exp(-v * 5) : 0, g0 = Math.min(1, (t - 10) / 2); pfast(Math.min(t, 11.999)); return post(t, t < 12 ? { bar, fl: x * (.10 + g0 * .12), zb: x * .10 + g0 * .03, ca: .006 + x * .02, sh: [Math.sin(t * 90) * .005 * g0, Math.cos(t * 77) * .003 * g0] } : { bar: mix(bar0, .5, out((t - 12) / .13, 2)), fade: cl(1 - (t - 12) / .16), zb: .3 }); }
        const c = PC.find(c => Math.abs(t - c[0]) < HALF), i = PT.reduce((a, x, j) => t >= x ? j : a, 0);
        if (c) { const j = PT.indexOf(c[0]), k = (t - c[0] + HALF) / (2 * HALF); pmain(0, j - 1, t); pmain(1, j, t); return post(t, { bar, mode: c[1], k, bl: c[1] === 1 ? c[2] : [1, 0], tint: c[1] === 2 ? c[2] : [1, 1, 1], ca: .003 + .02 * Math.sin(k * Math.PI) }); }
        pmain(0, i, t); const b = i > 2 ? Math.exp(-((t - PT[i]) % (i === 4 ? .5 : 1)) * 9) : 0; return post(t, { bar, fl: b * .16, zb: b * .05, ca: .003 + b * .012 });
      }
      if (t < 10) {
        const c = CUT.find(c => c[1] && Math.abs(t - c[0]) < HALF), i = Math.max(0, MAIN.findIndex((s, j) => t >= s.t && (j + 1 === MAIN.length || t < MAIN[j + 1].t)));
        if (c) { const j = MAIN.findIndex(s => s.t === c[0]), k = (t - c[0] + HALF) / (2 * HALF); main(0, j - 1, t); main(1, j, t); post(t, { bar, mode: c[1], k, bl: c[1] === 1 ? c[2] : [1, 0], tint: c[1] === 2 ? c[2] : 0 || [1, 1, 1], ca: .004 + .03 * Math.sin(k * Math.PI) }); return; }
        main(0, i, t); const v = t - MAIN[i].t, hit = i && !CUT.find(c => c[0] === MAIN[i].t)[1] ? Math.exp(-v * 9) : 0; post(t, { bar, fl: hit * .75, zb: hit * .16, ca: .004 + hit * .03 });
      } else if (t < 12.5) {
        const v = (t - 10) / .25, i = Math.min(7, Math.floor(v)), k = cl(v - i), F = FAST[i]; if (t >= 12) { shot(0, t, f[7], { c: lerp3(F[0], F[1], 1 + (t - 12) * 2), z: .5, fy: FY[7][A.port ? 0 : 1], f: [.6, 1] }); post(t, { bar: mix(bar0, .5, out((t - 12) / .13, 2)), fade: cl(1 - (t - 12) / .16), zb: .3 }); return; }
        shot(0, t, f[i], { c: lerp3(F[0], F[1], out(k, 2)), z: .5, fy: FY[i][A.port ? 0 : 1], f: [.6, 1], r: (i % 2 ? 1 : -1) * .02 * (1 - k), fx: [i === 4 ? 1 : 0, 0, 0, 0] }); const x = Math.exp(-k * 5), g0 = (t - 10) / 2; post(t, { bar, fl: x * (.18 + g0 * .22), zb: x * .22 + g0 * .05, ca: .008 + x * .03 + g0 * .012, sh: [Math.sin(t * 90) * .006 * g0, Math.cos(t * 77) * .005 * g0] });
      } else {
        const e = t - 12.5, a = out(e / .42, 4), sk = Math.exp(-e * 6), mx = Math.sin(e * .55) * .028, my = Math.cos(e * .4) * .008; into(0); g.useProgram(P.p); const u = P.u; bind(0, bg.t); bind(1, duo.t); bind(2, tt.t); bind(3, vi.t); g.uniform1i(u.I, 0); g.uniform1i(u.D, 1); g.uniform1i(u.W, 2); g.uniform1i(u.V, 3); g.uniform1f(u.uT, t); g.uniform1f(u.uAsp, asp); fit(u.uF, bg, 1.06);
        /* العنوان فوق، والشخصيتان في الأسفل */
        let tw, ty, pw, by; const pr = duo.h / duo.w; if (A.port) { tw = Math.min(.84, .60 / (tt.r * asp)); const th = tw * tt.r * asp; ty = .088 + th / 2; pw = Math.min(1.06, .47 / (pr * asp)); by = 1.0; } else { tw = Math.min(.66, .46 / (tt.r * asp)); const th = tw * tt.r * asp; ty = .128 + th / 2; pw = .64 / (pr * asp); by = 1.0; }
        g.uniform4f(u.uB, .5, ty, tw / 2, tt.r); g.uniform4f(u.uG, .5, by, pw, pr); g.uniform1f(u.uK, e / 5); g.uniform1f(u.uGy, A.port ? 2.05 : 1); g.uniform1f(u.uH, mix(2.3, 1 + e * .012, a)); g.uniform1f(u.uSw, -.3 + (e - 1) * 1.5); g.uniform1f(u.uRise, .22 * (1 - out((e - .05) / .7, 4)) - .0); g.uniform2f(u.uM, mx, my); g.drawArrays(g.TRIANGLES, 0, 3); done(0);
        post(t, { bar: bar0, fl: 1.25 * Math.exp(-e * 5), zb: .55 * Math.exp(-e * 7), ca: .004 + .05 * sk, sh: [Math.sin(e * 85) * .016 * sk, Math.cos(e * 71) * .018 * sk] });
      }
    }
    return { render, size() { size(); render(lt); }, warm() { [1, 2.5, 4.02, 5.5, 6.5, 9.2, 10.1, 13].forEach(render); }, slow() { if (q > .7) { q *= .72; size(); render(lt); } }, dispose() { all.forEach(t => g.deleteTexture(t)); fb.forEach(b => { g.deleteTexture(b.t); g.deleteFramebuffer(b.f); }); const x = g.getExtension('WEBGL_lose_context'); x && x.loseContext(); cv.remove(); } };
  }
};
})();

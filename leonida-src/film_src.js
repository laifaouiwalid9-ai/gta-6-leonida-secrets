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

window.LEOFILM = {
  /* تحميل اللوحات وتقطيعها */
  async load(base, port) {
    const k = port ? 'p' : 'l', get = async (n, c, r) => { const q = await fetch(base + n + '.webp'); if (!q.ok) throw Error(q.status); const b = await q.blob(); let im; try { im = await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (e) { im = new Image(); im.src = URL.createObjectURL(b); await im.decode(); } if (!c) return im; const w = im.width / c, h = im.height / r, L = []; for (let i = 0; i < c * r; i++) { const x = i % c * w, y = (i / c | 0) * h, v = document.createElement('canvas'); v.width = w; v.height = h; v.getContext('2d').drawImage(im, x, y, w, h, 0, 0, w, h); L.push(v); } im.close && im.close(); return L; }, c = 2, r = 4;
    const [bg, duo, vi] = await Promise.all([get(k + 'b'), get('duo'), get('vi')]); return { port, bg, duo, vi };
  },
  make(el, A) {
    const cv = document.createElement('canvas'); el.append(cv); const g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!g) { cv.remove(); throw Error('webgl2'); }
    const sh = (t, c) => { const x = g.createShader(t); g.shaderSource(x, c); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x; };
    const prog = f => { const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, f)); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p)); const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = g.getActiveUniform(p, i); u[a.name] = g.getUniformLocation(p, a.name); } return { p, u }; };
    const P = prog(FP), O = prog(FO), bf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, bf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); const tex = (im, mip = 1) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, im); if (mip) g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); return { t, w: im.width, h: im.height }; };
    const all = []; const T = (im, m) => { const x = tex(im, m); all.push(x.t); if (im.getContext) im.width = im.height = 0; return x; };
    /* قناع العنوان: أحمر GTA، أخضر VI، أزرق الحواف */
    const title = port => {
      const c = document.createElement('canvas'), x = c.getContext('2d'), W = 1400, cap = .861, wG = GL.G.w + GL.T.w + GL.A.w, wV = GL.V.w + GL.I.w; c.width = W; const sG = port ? W * .96 / wG : W * .96 / (wG + wV + .10), sV = port ? W * .96 / wV : sG, hG = sG * cap, hV = sV * cap; c.height = Math.ceil(port ? hG + hV + W * .075 : hG + W * .04); const ox = W * .02;
      const draw = (ch, X, Y, s, fill, line) => { x.beginPath(); GL[ch].d.forEach(a => { const p = (i, j) => [X + a[i] * s, Y - a[j] * s]; if (a[0] === 'M') x.moveTo(...p(1, 2)); else if (a[0] === 'L') x.lineTo(...p(1, 2)); else if (a[0] === 'Q') x.quadraticCurveTo(...p(1, 2), ...p(3, 4)); else if (a[0] === 'C') x.bezierCurveTo(...p(1, 2), ...p(3, 4), ...p(5, 6)); else x.closePath(); }); x.fillStyle = fill; x.fill('evenodd'); if (line) { x.strokeStyle = line; x.lineWidth = s * .017; x.lineJoin = 'round'; x.stroke(); } };
      x.fillStyle = '#000'; x.fillRect(0, 0, W, c.height); let X = ox; for (const ch of 'GTA') { draw(ch, X, hG + W * .02, sG, '#f00'); X += GL[ch].w * sG; } let Y = hG + W * .02; if (port) { X = ox; Y = hG + hV + W * .055; } else X += sG * .10; for (const ch of 'VI') { draw(ch, X, Y, sV, '#0f0', '#0ff'); X += GL[ch].w * sV; }
      const r = c.height / c.width; return { ...T(c, 1), r };
    };
    const bg = T(A.bg), duo = T(A.duo), vi = T(A.vi), tt = title(A.port);
    let q = 1, w = 2, h = 2, asp = 1, fb = [];
    function size() {
      const cw = el.clientWidth || innerWidth, ch = el.clientHeight || innerHeight, k = Math.min(Math.min(devicePixelRatio || 1, 1.25) * q, 1180 / Math.max(cw, ch)); w = Math.max(2, Math.round(cw * k)); h = Math.max(2, Math.round(ch * k)); cv.width = w; cv.height = h; asp = w / h; fb.forEach(b => { g.deleteTexture(b.t); g.deleteFramebuffer(b.f); });
      fb = [0, 1].map(() => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, Math.min(8, Math.floor(Math.log2(Math.max(w, h))) + 1), g.RGBA8, w, h); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); const f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); return { t, f }; });
    }
    size();
    const bind = (n, t) => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, t); };
    /* الصورة تملأ الشاشة دون أي تمديد: نقص فقط ما يزيد */
    const fit = (u, t, zoom = 1.02, fy = .5) => { const a = t.w / t.h; let x = 1, y = 1; if (a > asp) x = asp / a; else y = a / asp; const q = (1 - y / zoom) / 2; fy = .5 + cl(fy - .5, -q, q); g.uniform4f(u, x / zoom, y / zoom, .5, fy); };
    const into = k => { g.bindFramebuffer(g.FRAMEBUFFER, k === null ? null : fb[k].f); g.viewport(0, 0, w, h); }, done = k => { bind(0, fb[k].t); g.generateMipmap(g.TEXTURE_2D); };
    function post(t, o) { into(null); g.useProgram(O.p); const u = O.u; g.uniform1f(u.uUp, 1); bind(0, fb[0].t); bind(1, fb[1].t); g.uniform1i(u.A, 0); g.uniform1i(u.B, 1); g.uniform1f(u.uT, t); g.uniform1f(u.uAsp, asp); g.uniform1i(u.uMode, o.mode || 0); g.uniform1f(u.uK, o.k || 0); g.uniform1f(u.uBar, o.bar); g.uniform1f(u.uFl, (o.fl || 0) * .5); g.uniform1f(u.uZb, (o.zb || 0) * .5); g.uniform1f(u.uCa, o.ca === undefined ? .004 : o.ca); g.uniform1f(u.uGn, .034); g.uniform1f(u.uFade, o.fade === undefined ? 1 : o.fade); g.uniform2f(u.uSh, ...(o.sh || [0, 0]).map(v => v * .35)); g.uniform2f(u.uBl, ...(o.bl || [1, 0])); g.uniform3f(u.uTint, ...(o.tint || [1, 1, 1])); g.drawArrays(g.TRIANGLES, 0, 3); }
    let lt = 0;
    /* الثانية صفر هي نزول العنوان */
    function render(t) {
      lt = t; const bar0 = A.port ? .042 : .098;
      const e = Math.max(0, t), a = out(e / .42, 4), sk = Math.exp(-e * 6), mx = Math.sin(e * .55) * .028, my = Math.cos(e * .4) * .008; into(0); g.useProgram(P.p); const u = P.u; bind(0, bg.t); bind(1, duo.t); bind(2, tt.t); bind(3, vi.t); g.uniform1i(u.I, 0); g.uniform1i(u.D, 1); g.uniform1i(u.W, 2); g.uniform1i(u.V, 3); g.uniform1f(u.uT, t); g.uniform1f(u.uAsp, asp); fit(u.uF, bg, 1.06);
      /* العنوان فوق، والشخصيتان في الأسفل */
      let tw, ty, pw, by; const pr = duo.h / duo.w; if (A.port) { tw = Math.min(.84, .60 / (tt.r * asp)); const th = tw * tt.r * asp; ty = .088 + th / 2; pw = Math.min(1.06, .47 / (pr * asp)); by = 1.0; } else { tw = Math.min(.66, .46 / (tt.r * asp)); const th = tw * tt.r * asp; ty = .128 + th / 2; pw = .64 / (pr * asp); by = 1.0; }
      g.uniform4f(u.uB, .5, ty, tw / 2, tt.r); g.uniform4f(u.uG, .5, by, pw, pr); g.uniform1f(u.uK, e / 5); g.uniform1f(u.uGy, A.port ? 2.05 : 1); g.uniform1f(u.uH, mix(2.3, 1 + e * .012, a)); g.uniform1f(u.uSw, -.3 + (e - 1) * 1.5); g.uniform1f(u.uRise, .22 * (1 - out((e - .05) / .7, 4)) - .0); g.uniform2f(u.uM, mx, my); g.drawArrays(g.TRIANGLES, 0, 3); done(0);
      post(t, { bar: bar0, fl: 1.25 * Math.exp(-e * 5), zb: .55 * Math.exp(-e * 7), ca: .004 + .05 * sk, sh: [Math.sin(e * 85) * .016 * sk, Math.cos(e * 71) * .018 * sk] });
    }
    return { render, size() { size(); render(lt); }, warm() { render(1); }, slow() { if (q > .7) { q *= .72; size(); render(lt); } }, dispose() { all.forEach(t => g.deleteTexture(t)); fb.forEach(b => { g.deleteTexture(b.t); g.deleteFramebuffer(b.f); }); const x = g.getExtension('WEBGL_lose_context'); x && x.loseContext(); cv.remove(); } };
  }
};
})();

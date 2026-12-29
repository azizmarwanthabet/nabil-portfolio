// صفحة نبيل في الأعماق: الشعارات واللمبة والجملة خلفه (setName)
// Under the sea: the programs ride in the boat, leap off as you scroll, dive, and end up circling Nabil in the deep
{
  const D = $('deep'),
    SG = $('stage'),
    N = $('mn'),
    K = $('dg'),
    L = $('ap'),
    TS = $('dn'),
    SF = $('sf'),
    SP = $('sp'),
    TG = $('tg'),
    sc = SP.getContext('2d');
  const CA = `float ca(vec2 p,float t){vec2 q=mod(p*6.2832,6.2832)-250.,i=q;float c=1.;for(int n=0;n<4;n++){float s=t*(1.-3.5/float(n+1));i=q+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x));c+=1./length(vec2(q.x/(sin(i.x+s)/.005),q.y/(cos(i.y+s)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
 float ray(vec2 p,float t){float a=(p.x-.18)/(p.y+.55);return (.5+.5*sin(a*17.+t*.31))*(.5+.5*sin(a*29.-t*.23+1.7))*.75+(.5+.5*sin(a*7.+t*.17))*.35;}`;
  const mk = (cv, al, fs) => {
    const o = { alpha: al, premultipliedAlpha: true, antialias: false },
      g = cv.getContext('webgl2', o) || cv.getContext('webgl', o);
    if (!g) return null;
    const P = g.createProgram();
    for (const [t, s] of [
      [
        g.VERTEX_SHADER,
        'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}',
      ],
      [g.FRAGMENT_SHADER, 'precision highp float;varying vec2 v;' + CA + fs],
    ]) {
      const h = g.createShader(t);
      g.shaderSource(h, s);
      g.compileShader(h);
      g.attachShader(P, h);
    }
    g.bindAttribLocation(P, 0, 'a');
    g.linkProgram(P);
    if (!g.getProgramParameter(P, g.LINK_STATUS)) {
      console.warn(g.getProgramInfoLog(P));
      return null;
    }
    g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0);
    g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    const U = {},
      loc = (n) => (U[n] === undefined ? (U[n] = g.getUniformLocation(P, n)) : U[n]);
    return { g, u: loc, uc: loc };
  };
  // the water: depth, shafts of light, drifting specks and rising bubbles
  const W = mk(
    K,
    false,
    `uniform vec2 s;uniform float t,r;
 float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){vec2 p=vec2((v.x-.5)*s.x/s.y+.5,v.y);float y=v.y;vec3 q=mix(vec3(.225,.24,.275),vec3(.020,.022,.030),smoothstep(-.05,.95,y));
 q+=vec3(.55,.60,.68)*ray(p,t)*exp(-y*2.1)*.42;q+=vec3(.75,.80,.88)*ca(vec2(p.x*.8,y*1.9)*.55,t*.42)*exp(-y*6.)*.30;
 float d=length((p-vec2(.5,.42))*vec2(.85,1.05));q+=vec3(.36,.40,.47)*exp(-d*d*7.)*.62*r;
 for(int k=0;k<3;k++){float f=float(k),z=5.+f*5.;vec2 e=p*z+vec2(sin(t*.2+f)*.3,t*(.05+.03*f)*(k==0?6.:1.));vec2 c=floor(e);float n=h1(c+f*17.);if(n>.72){vec2 o=fract(e)-.5-(vec2(h1(c+3.),h1(c+7.))-.5)*.6;float R=(k==0?.035+.05*h1(c+9.):.028),l=length(o);
  q+=k==0?vec3(.62,.67,.75)*(smoothstep(.012,0.,abs(l-R))*.30+smoothstep(.02,0.,length(o+R*.4))*.35)*smoothstep(1.1,.2,y):vec3(.6,.65,.72)*smoothstep(R,0.,l)*.22*(.5+.5*sin(t+n*40.));}}
 q*=1.-.35*pow(abs(v.x-.5)*1.9,2.4);q+=(h1(gl_FragCoord.xy)-.5)*.014;gl_FragColor=vec4(q,1);}`,
  );
  // his face: first the waves draw it, then the lines settle into the photograph; a touch turns it back to water for a moment
  const F = mk(
    N,
    true,
    `uniform sampler2D i,o;uniform float t,r,lp;uniform vec2 s;uniform vec4 b;uniform vec3 k[4];
 vec4 tx(vec2 p,float o){return p.x<.002||p.x>.998||p.y<.002||p.y>.998?vec4(0.):texture2D(i,p,o);}
 void main(){vec2 P=v*s,q=P;float un=0.;vec2 rs=vec2(0.);
 for(int n=0;n<4;n++){float a=k[n].z;if(a>=0.){vec2 d=P-k[n].xy;float l=length(d)+.001,f=a*250.,z=exp(-pow((l-f)/44.,2.))*exp(-a*1.05);rs+=d/l*cos((l-f)*.115)*z*vec2(.8,1.1);un=max(un,z*.85+exp(-l*l/9800.)*exp(-a*1.5)*.9);}}
 float e=1.,m=1.,mm=1.-clamp(un,0.,1.);
 // the living surface: one wind sea read at four scales, each drifting its own way
 float wt=1.-mm,am=sqrt(wt);vec2 sl=vec2(0.);float ht=0.;if(wt>.001){vec2 W=vec2((v.x-.5)*s.x/s.y,v.y)*vec2(.62,1.55);W.y*=1.18-.28*v.y;
 vec3 a1=texture2D(o,W*.55+vec2(.013,-.021)*t).rgb-.5,a2=texture2D(o,W.yx*vec2(.60,1.25)+vec2(-.019,.012)*t+.37).rgb-.5,a3=texture2D(o,W*2.1+vec2(.031,-.036)*t+.71).rgb-.5,a4=texture2D(o,W*3.9+vec2(-.05,-.061)*t).rgb-.5;
 sl=(a1.rg*1.25+a2.gr*vec2(.45,.70)+a3.rg*.55+a4.rg*.17)*2.;ht=a1.b*1.1+a2.b*.5+a3.b*.3;sl+=rs;
 q+=sl*vec2(8.,13.5)*am*(s.y/780.)*mix(1.5,1.,e);}
 vec2 p=(q-b.xy)/b.zw;vec4 ph=vec4(0.);
 if(mm>.003&&p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){vec2 u=p;float br=sin(t*1.3);u.y+=.0022*br*smoothstep(1.,.86,u.y)*smoothstep(.62,.84,u.y);u.x+=(u.x-.54)*.004*br*smoothstep(.78,.95,u.y);
  float h=smoothstep(.20,.02,u.y)*mm;u+=h*vec2(.0055*sin(t*.9+u.x*13.)+.0025*sin(t*1.7+u.y*42.),.003*sin(t*1.1+u.x*19.));
  vec4 x=tx(u,-.5);if(x.a<.004&&mm>.999){gl_FragColor=vec4(0.);return;}vec3 c=x.a>0.?x.rgb/x.a:vec3(0.);float y=dot(c,vec3(.33)),n1=tx(u+vec2(-.012,-.016),1.7).a,n2=tx(u+vec2(.016,-.012),1.7).a,w=y>.045&&p.y<.95?ca(vec2(p.x*1.032,p.y)*.72,t*.5)*smoothstep(.045,.13,y):0.;
  c=mix(c,c*c*(3.-2.*c),.35)*vec3(1.02,1.05,1.11)*.78;c+=vec3(.70,.76,.86)*w*(.02+y*.22)*smoothstep(.95,.1,p.y);c+=vec3(.66,.72,.82)*((1.-n1)*.55+(1.-n2)*.35)*(.16+.42*y);
  float tp=smoothstep(.80,.02,p.y);c=mix(vec3(.03,.034,.045),c,mix(.16,1.,smoothstep(.12,1.,r)));c=mix(c,c*vec3(1.10,.98,.80),lp*tp);c+=vec3(1.,.74,.36)*lp*(tp*(y*(1.-y)*.34+.03)+(1.-n1)*.22*tp+(1.-n2)*.22*tp);
  ph=vec4(clamp(c,0.,1.),1.)*smoothstep(0.,.25,r)*x.a*smoothstep(1.,.84,p.y)*smoothstep(0.,.05,p.x)*smoothstep(1.,.95,p.x);}
 vec4 ln=vec4(0.);if(mm<.997){float fd=smoothstep(1.,.80,p.y);vec4 x=tx(p,.6)*fd,y=tx(p+vec2(.006,.010)*sl,2.6)*fd;float l=dot(x.rgb,vec3(.36))*e,lb=dot(y.rgb,vec3(.36))*e,A=x.a*e;
  // light on water: sky caught on the slopes that face up, darkness in the ones that face us, sun on the crests
  float up=clamp(.5-sl.y*.62,0.,1.),sk=up*up*(3.-2.*up);vec3 n=normalize(vec3(-sl*1.15,1.)),hv=normalize(vec3(-.34,.62,.90));float sp=pow(max(dot(n*vec3(1.,-1.,1.),hv),0.),70.),gl=pow(max(dot(n*vec3(1.,-1.,1.),hv),0.),14.);
  float dk=mix(.92,.34,v.y);vec3 deep=vec3(.066,.073,.090)*(1.1-.55*v.y),sky=vec3(.50,.54,.62)*dk;
  vec3 c=deep+sky*sk*mix(.62,.34+lb*1.05,e)+vec3(.11,.12,.14)*(ht*.5+.25)*dk;
  c+=vec3(.80,.85,.95)*l*(.50+.40*sk)*mix(1.,.86,e);c+=vec3(.95,.98,1.)*(sp*(.16+lb*.45)+gl*(.05+lb*.09))*mix(dk,1.,A);
  c*=1.-A*(1.-l)*.42;c=mix(vec3(.128,.137,.162),c,smoothstep(0.,.045,v.y));
  ln=vec4(clamp(c,0.,1.),1.)*r;ln*=mix(1.,smoothstep(0.,.35,wt)*A,smoothstep(.35,1.,m));}
 gl_FragColor=mix(ln,ph,mm);}`,
  );
  const TP = [];
  SG.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    const q = SG.getBoundingClientRect();
    if (e.clientY - q.top < 0) return;
    TP.unshift([e.clientX - q.left, e.clientY - q.top, performance.now() / 1000]);
    TP.length = Math.min(4, TP.length);
    kick();
  });

  let ready = false,
    els = [],
    on = false,
    id = 0,
    sx = 0,
    spin = 0,
    last = 0,
    drag = 0;
  const ss = (a, b, x) => ((x = Math.min(1, Math.max(0, (x - a) / (b - a)))), x * x * (3 - 2 * x)),
    js = (u, f) => {
      const s = document.createElement('script');
      s.src = u;
      s.onload = f;
      document.head.append(s);
    };
  let fr = 0,
    slow = 16,
    sn = 0,
    bfA = null,
    E = null,
    VE = 0,
    Pp = 0,
    PT = [];
  const mix = (a, b, u) => a + (b - a) * u,
    spr = (t) => (t <= 0 ? 0 : 1 - Math.exp(-5.2 * t) * Math.cos(9.5 * t)),
    RIM = [
      [1047, 729],
      [1130, 738],
      [1203, 744.5],
      [1292, 750],
      [1360, 751],
      [1402, 743.5],
      [1445, 731],
      [1487, 717],
    ],
    rim = (x) => {
      let i = 1;
      while (i < RIM.length - 1 && RIM[i][0] < x) i++;
      const [a, b] = [RIM[i - 1], RIM[i]];
      return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
    },
    burst = (x, y, dn, fl, am = 1) => {
      for (let k = 0; k < (ph1() ? 9 : 18) * am; k++) {
        const v = 0.4 + Math.random() * 0.9;
        PT.push([
          x + (Math.random() - 0.5) * 26,
          y,
          (Math.random() - 0.5) * 300,
          -(dn ? 430 : 560) * v * (am < 1 ? 0.62 : 1),
          (ph1() ? 0.7 : 1) * (0.8 + Math.random() * 2.3),
          1,
          0,
          fl,
        ]);
      }
      if (am == 1)
        for (let k = 0; k < 12; k++)
          PT.push([
            x + (Math.random() - 0.5) * 40,
            y + 14 + Math.random() * 40,
            (Math.random() - 0.5) * 50,
            -20 - Math.random() * 40,
            1.5 + Math.random() * 5,
            1,
            1,
          ]);
    };
  const ph1 = () => innerWidth < 760,
    kick = () => {
      if (!id && on) id = requestAnimationFrame(tick);
    };
  if (F)
    js('js/images/water.js', () =>
      js('js/images/man.js', () => {
        const m = new Image(),
          w = new Image();
        m.src = window.MAN;
        w.src = window.WATER;
        const bm = (i, o) => (window.createImageBitmap ? createImageBitmap(i, o).catch(() => i) : i);
        Promise.all([m.decode(), w.decode()])
          .then(() => Promise.all([bm(m, { premultiplyAlpha: 'premultiply' }), bm(w)]))
          .then(([mb, wb]) => {
            MI = m;
            const g = F.g;
            g.activeTexture(g.TEXTURE1);
            g.bindTexture(g.TEXTURE_2D, g.createTexture());
            g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, wb);
            g.generateMipmap(g.TEXTURE_2D);
            for (const [k, x] of [
              [g.TEXTURE_WRAP_S, g.REPEAT],
              [g.TEXTURE_WRAP_T, g.REPEAT],
              [g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR],
            ])
              g.texParameteri(g.TEXTURE_2D, k, x);
            g.uniform1i(F.u('o'), 1);
            g.uniform1i(F.u('i'), 0);
            g.activeTexture(g.TEXTURE0);
            g.bindTexture(g.TEXTURE_2D, g.createTexture());
            g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
            g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, mb);
            const two = window.WebGL2RenderingContext && g instanceof WebGL2RenderingContext;
            if (two) g.generateMipmap(g.TEXTURE_2D);
            for (const [k, x] of [
              [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
              [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
              [g.TEXTURE_MIN_FILTER, two ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR],
            ])
              g.texParameteri(g.TEXTURE_2D, k, x);
            ready = true;
            kick();
          })
          .catch(() => {});
      }),
    );
  const NM = ['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects', 'Lightroom Classic', 'InDesign'],
    GL = ['#31a8ff', '#ff9a00', '#9999ff', '#d291ff', '#31a8ff', '#ff3366'];
  js('js/images/apps.js', () => {
    L.innerHTML = window.APPS.map(
      (u, i) =>
        `<button type="button" class="ab" style="--c:${GL[i]}" aria-label="${NM[i]}"><i class="gw"></i><span class="bx3"><canvas width="128" height="128" class="sd" style="transform:translateZ(-1.500px)"></canvas><canvas width="128" height="128" class="sd" style="transform:translateZ(1.500px)"></canvas><canvas width="256" height="256" class="fr" style="transform:translateZ(4px)"></canvas><canvas width="256" height="256" class="fr bk"></canvas><canvas width="256" height="256" class="gy" style="transform:translateZ(4.300px)"></canvas><canvas width="256" height="256" class="gy gb"></canvas></span><b lang="en">${NM[i]}</b></button>`,
    ).join('');
    const face = (o, u) => {
      const m = new Image();
      m.src = u;
      m.decode()
        // أيقونة وحدة في كل وقت فراغ
        .then(() => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 1500 }) : setTimeout(r, 60))))
        .then(() => {
          const mk = () => {
              const c = document.createElement('canvas');
              c.width = c.height = 256;
              return c;
            },
            A = mk(),
            B = mk();
          A.getContext('2d').drawImage(m, 0, 0, 256, 256);
          const y = B.getContext('2d');
          y.drawImage(m, 0, 0, 256, 256);
          const d = y.getImageData(0, 0, 256, 256),
            q = d.data;
          for (let i = 0; i < q.length; i += 4) {
            const v = (q[i] * 0.3 + q[i + 1] * 0.5 + q[i + 2] * 0.2) * 0.86 + 20;
            q[i] = v * 0.98;
            q[i + 1] = v;
            q[i + 2] = v * 1.05;
          }
          y.putImageData(d, 0, 0);
          for (const c of o.cv) {
            const x = c.getContext('2d'),
              w = c.width,
              k = c.className;
            x.drawImage(k[0] == 'g' ? B : A, 0, 0, w, w);
            if (k == 'sd') {
              x.globalAlpha = 0.65;
              x.drawImage(B, 0, 0, w, w);
              x.globalAlpha = 1;
              x.globalCompositeOperation = 'source-atop';
              x.fillStyle = 'rgba(4,5,9,.46)';
              x.fillRect(0, 0, w, w);
            }
          }
        })
        .catch(() => {});
    };
    els = [...L.children].map((e) => ({
      pr: calm ? 1 : 0,
      lt: calm ? 1 : 0,
      lc: calm ? 1 : 0,
      cv: [...e.querySelectorAll('canvas')],
      gy: [...e.querySelectorAll('.gy')],
      st: {},
      e,
      b: e.querySelector('.bx3'),
      g: e.querySelector('.gw'),
      n: e.lastChild,
      h: -9,
      k: 0,
    }));
    els.forEach((o, i) => face(o, window.APPS[i]));
    els.forEach(
      (o) =>
        (o.e.onclick = () => {
          const n = performance.now() / 1000;
          if (n - o.h > 1.4) o.h = n;
          kick();
        }),
    );
    kick();
  });
  // Ideas: unlit bulbs rise from the bottom of the sea; one reaches his head and switches on
  const TH = $('th'),
    tc = TH.getContext('2d');
  let hero = null,
    lamp = 0,
    r0 = 0,
    ring = 0;
  const GLASS = new Path2D(
      'M0-50C-26-50-42-31-42-9C-42 9-31 18-24 30C-21 35-20 39-20 44H20C20 39 21 35 24 30C31 18 42 9 42-9C42-31 26-50 0-50Z',
    ),
    FIL = new Path2D('M-9 44V14L-17-4L-8 5L0-6L8 5L17-4L9 14V44');
  const bulb = (x, X, Y, z, l, a, rot = 0, ring = 1) => {
    if (a <= 0 || z <= 0) return;
    x.save();
    x.translate(X, Y);
    if (l > 0) {
      x.globalCompositeOperation = 'lighter';
      const R4 = z * (1.9 + 0.12 * Math.sin(l * 9)),
        q = x.createRadialGradient(0, -z * 0.08, z * 0.1, 0, -z * 0.08, R4);
      q.addColorStop(0, `rgba(255,226,140,${0.95 * l * a})`);
      q.addColorStop(0.22, `rgba(255,186,66,${0.5 * l * a})`);
      q.addColorStop(0.55, `rgba(255,150,40,${0.15 * l * a})`);
      q.addColorStop(1, 'rgba(255,140,30,0)');
      x.fillStyle = q;
      x.beginPath();
      x.arc(0, -z * 0.08, R4, 0, 7);
      x.fill();
      x.globalCompositeOperation = 'source-over';
    }
    x.globalAlpha = a;
    if (ring > 0) {
      const g = x.createRadialGradient(-z * 0.28, -z * 0.32, z * 0.1, 0, 0, z * 0.86);
      g.addColorStop(0, 'rgba(210,222,240,.05)');
      g.addColorStop(0.8, 'rgba(180,196,220,.10)');
      g.addColorStop(1, 'rgba(225,234,248,.38)');
      x.globalAlpha = a * ring;
      x.fillStyle = g;
      x.strokeStyle = 'rgba(232,239,250,.75)';
      x.lineWidth = Math.max(1, z * 0.028);
      x.beginPath();
      x.arc(0, 0, z * 0.86, 0, 7);
      x.fill();
      x.stroke();
      x.strokeStyle = 'rgba(255,255,255,.75)';
      x.lineCap = 'round';
      x.lineWidth = Math.max(1.2, z * 0.05);
      x.beginPath();
      x.arc(0, 0, z * 0.7, 3.7, 4.4);
      x.stroke();
      x.globalAlpha = a;
    }
    x.rotate(rot);
    const k = z / 100;
    x.scale(k, k);
    const g = x.createLinearGradient(0, -50, 0, 44);
    if (l > 0.02) {
      g.addColorStop(0, `rgb(255,${(232 + 12 * l) | 0},${(170 + 20 * l) | 0})`);
      g.addColorStop(1, `rgb(255,${(190 - 10 * l) | 0},${(90 - 20 * l) | 0})`);
    } else {
      g.addColorStop(0, 'rgba(226,234,246,.62)');
      g.addColorStop(1, 'rgba(150,162,184,.50)');
    }
    if (l > 0) {
      x.fillStyle = 'rgba(190,202,222,.5)';
      x.fill(GLASS);
      x.globalAlpha = a * Math.min(1, l * 1.2);
    }
    x.fillStyle = g;
    x.fill(GLASS);
    x.globalAlpha = a;
    x.strokeStyle = l > 0.4 ? '#fff3cf' : '#eef3fb';
    x.lineWidth = 4;
    x.stroke(GLASS);
    x.lineCap = x.lineJoin = 'round';
    x.lineWidth = l > 0.4 ? 5 : 3.5;
    x.strokeStyle = l > 0.4 ? '#fffef6' : 'rgba(28,32,42,.75)';
    x.stroke(FIL);
    x.fillStyle = 'rgba(255,255,255,.75)';
    x.beginPath();
    x.ellipse(-20, -24, 6, 12, 0.6, 0, 7);
    x.fill();
    x.fillStyle = '#2b2f39';
    x.strokeStyle = '#c9d1df';
    x.lineWidth = 2.5;
    for (const [y, w] of [
      [47, 19],
      [56, 18],
      [65, 16],
    ]) {
      x.beginPath();
      x.roundRect ? x.roundRect(-w, y, w * 2, 8, 4) : x.rect(-w, y, w * 2, 8);
      x.fill();
      x.stroke();
    }
    x.beginPath();
    x.arc(0, 74, 7, 0, 3.142);
    x.fill();
    x.stroke();
    x.restore();
  };
  // The lamp is a projector: whichever program comes to the front, its work plays on a screen of light
  const NM2 = [
      ['بوستر', 'Poster'],
      ['شعار', 'Logo'],
      ['فيديو', 'Video'],
      ['موشن', 'Motion'],
      ['صورة', 'Photo'],
      ['مجلة', 'Magazine'],
    ],
    MARK = new Path2D(
      'M77.4 108.1C78.4 107.1 79.4 106.0 79.6 105.6L80.1 104.9L80.1 88.7C80.1 75.4 80.0 72.3 79.9 72.0C79.5 71.4 79.3 71.8 79.1 73.6C78.9 74.5 78.7 75.9 78.5 76.7C78.3 77.4 78.1 78.8 78.0 79.7C77.9 80.6 77.7 81.6 77.6 82.1C77.4 82.5 77.2 83.8 77.1 85.0C76.9 86.1 76.7 87.3 76.6 87.6C76.4 88.0 76.2 89.2 76.1 90.3C75.9 91.5 75.7 92.8 75.6 93.2C75.4 93.6 75.2 94.8 75.1 95.9C75.0 96.9 74.7 98.2 74.6 98.7C74.5 99.2 74.3 100.4 74.2 101.3C74.1 102.3 73.8 103.6 73.6 104.3C73.4 105.0 73.1 106.4 73.0 107.5C72.8 109.9 72.8 110.0 74.5 110.0L75.6 110.0L77.4 108.1ZM47.2 108.2C47.6 108.0 48.2 107.0 49.1 105.4C49.3 105.0 49.7 104.3 50.1 103.7C50.4 103.1 51.0 102.0 51.4 101.3C51.7 100.6 52.2 99.9 52.4 99.6C52.6 99.3 53.1 98.6 53.4 97.9C54.2 96.4 55.1 94.9 55.5 94.3C56.4 93.0 56.4 91.5 55.4 89.8C55.2 89.4 55.0 88.8 54.9 88.5C54.9 88.2 54.7 87.7 54.5 87.4C54.3 87.1 54.1 86.4 53.9 85.9C53.8 85.4 53.5 84.7 53.3 84.4C53.2 84.2 53.0 83.7 52.9 83.3C52.8 83.0 52.6 82.4 52.4 82.1C52.2 81.7 52.0 81.2 51.9 80.8C51.8 80.5 51.6 79.9 51.4 79.6C51.2 79.2 51.0 78.7 50.9 78.3C50.9 78.0 50.6 77.4 50.4 77.1C50.2 76.7 50.0 76.2 49.9 75.8C49.9 75.5 49.7 75.0 49.5 74.7C49.3 74.4 49.1 73.8 49.0 73.4C48.9 72.9 48.7 72.4 48.5 72.2C48.4 71.9 48.1 71.3 48.0 70.8C47.8 69.8 46.9 68.9 46.5 69.2C46.4 69.4 46.4 108.1 46.6 108.3C46.7 108.6 46.8 108.6 47.2 108.2ZM71.8 108.3C71.8 108.2 71.9 107.7 72.0 107.1C72.1 106.4 72.3 105.5 72.5 104.8C72.7 104.2 72.9 103.0 72.9 102.1C73.0 101.1 73.2 100.0 73.4 99.3C73.6 98.6 73.9 97.2 74.0 96.2C74.1 95.1 74.3 93.9 74.4 93.4C74.6 93.0 74.8 91.9 74.9 91.1C74.9 90.3 75.2 88.8 75.4 87.9C75.6 87.0 75.9 85.7 75.9 85.0C76.0 84.3 76.2 83.0 76.4 82.0C76.6 81.0 76.9 79.6 77.0 78.8C77.1 77.9 77.3 76.9 77.4 76.4C77.6 76.0 77.8 74.7 77.9 73.6C78.1 72.5 78.3 71.2 78.5 70.6C78.7 70.0 78.8 69.1 78.9 68.4C79.0 67.8 79.2 66.3 79.4 65.1C79.7 64.0 79.8 62.9 79.8 62.8C79.6 62.4 79.2 62.4 79.1 62.8C79.0 63.0 78.8 63.4 78.6 63.6C78.4 63.9 77.7 65.0 77.1 66.2C76.5 67.3 75.9 68.4 75.8 68.7C75.6 68.9 75.4 69.3 75.2 69.7C75.1 70.0 74.8 70.5 74.6 70.7C74.4 71.0 74.1 71.5 73.9 72.0C73.0 73.6 72.5 74.6 72.0 75.4C71.7 75.9 71.3 76.6 71.1 77.1C70.8 77.5 70.4 78.4 70.0 79.0C69.6 79.6 69.2 80.4 69.0 80.8C68.8 81.1 68.4 81.9 68.0 82.6C67.6 83.2 67.2 84.0 67.1 84.3C67.0 84.6 66.7 85.1 66.4 85.4C65.7 86.3 65.4 87.5 65.7 88.3C65.9 88.6 66.0 89.3 66.1 89.8C66.2 90.3 66.4 91.1 66.5 91.5C66.7 91.9 66.9 92.8 67.0 93.4C67.1 94.0 67.3 94.8 67.5 95.2C67.7 95.5 67.9 96.3 68.0 96.8C68.1 97.4 68.3 98.3 68.5 98.7C68.7 99.1 68.9 100.0 69.0 100.7C69.1 101.4 69.4 102.2 69.5 102.6C69.7 102.9 70.0 103.8 70.1 104.6C70.2 105.3 70.5 106.3 70.7 106.8C70.9 107.3 71.1 107.9 71.2 108.1C71.3 108.5 71.6 108.6 71.8 108.3ZM69.8 107.6C69.9 107.4 69.8 106.9 69.6 106.3C69.4 105.8 69.1 104.9 69.0 104.2C68.9 103.6 68.6 102.8 68.5 102.4C68.3 102.1 68.0 101.2 67.9 100.5C67.8 99.8 67.6 99.0 67.4 98.7C67.3 98.4 67.1 97.6 66.9 96.9C66.8 96.1 66.6 95.3 66.4 95.0C66.3 94.8 66.1 94.1 66.0 93.5C65.9 92.9 65.7 92.1 65.5 91.7C65.3 91.3 65.1 90.4 65.0 89.8C64.7 88.1 64.0 86.7 62.3 84.7C61.6 83.8 59.8 81.7 58.5 80.1C57.2 78.5 55.1 76.0 53.9 74.6C52.7 73.1 51.4 71.6 51.0 71.1C50.5 70.6 50.1 70.0 50.0 69.8C49.8 69.5 49.0 69.1 48.9 69.2C48.7 69.4 49.2 71.4 49.7 72.3C49.9 72.8 50.2 73.3 50.2 73.5C50.2 73.6 50.3 74.0 50.5 74.4C50.7 74.7 50.9 75.3 51.0 75.7C51.1 76.1 51.3 76.7 51.5 77.0C51.7 77.3 51.9 77.9 52.1 78.4C52.2 78.9 52.4 79.5 52.6 79.6C52.7 79.8 52.9 80.3 53.1 80.8C53.2 81.3 53.4 82.0 53.6 82.3C53.8 82.7 54.0 83.2 54.1 83.5C54.2 83.8 54.4 84.4 54.6 84.8C54.8 85.1 55.0 85.7 55.1 86.0C55.2 86.3 55.4 86.9 55.6 87.3C55.8 87.7 56.0 88.3 56.1 88.7C56.2 89.0 56.4 89.5 56.6 89.8C56.8 90.2 57.0 90.7 57.1 91.0C57.2 91.6 58.3 93.2 60.2 95.9C60.6 96.4 61.8 98.1 62.9 99.5C63.9 100.9 65.2 102.7 65.8 103.4C66.3 104.1 66.9 104.9 67.0 105.2C67.7 106.2 69.4 108.2 69.6 108.1C69.7 108.1 69.8 107.9 69.8 107.6ZM65.0 85.2C65.3 85.1 65.7 84.7 65.9 84.1C66.5 83.0 67.0 82.0 67.4 81.4C67.6 81.1 67.9 80.7 68.0 80.3C68.2 80.0 68.6 79.3 68.9 78.8C69.5 77.6 70.2 76.3 70.9 75.1C71.1 74.6 71.4 74.1 71.5 74.1C71.6 74.0 71.7 73.7 71.8 73.4C72.0 73.0 72.2 72.6 72.3 72.4C72.5 72.2 72.8 71.7 73.0 71.3C73.5 70.2 74.3 68.8 74.7 68.4C75.1 67.9 75.1 67.4 74.7 67.1C74.4 66.8 50.2 66.7 49.7 67.0C49.1 67.3 49.3 67.6 50.4 68.8C50.9 69.4 51.8 70.5 52.3 71.1C52.8 71.7 53.7 72.7 54.2 73.4C55.2 74.4 55.8 75.1 57.5 77.2C58.2 78.0 59.8 79.9 62.6 83.4C63.6 84.6 64.4 85.5 64.4 85.5C64.5 85.5 64.7 85.4 65.0 85.2Z',
    );
  const GLO = [];
  let MI = null,
    PIX = null,
    scr = { n: -1, o: 0, t: 0, s: 1 };
  const pix = () => {
    if (PIX || !MI || !im.naturalWidth) return PIX;
    const mk = (w, h, f) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        f(c.getContext('2d'));
        return c;
      },
      W = im.naturalWidth,
      H = im.naturalHeight,
      sea = mk(640, 400, (x) => x.drawImage(im, W * 0.34, H * 0.27, W * 0.62, W * 0.62 * 0.625, 0, 0, 640, 400)),
      tint = (src, a, b, c, w = 640, h = 400) =>
        mk(w, h, (x) => {
          x.drawImage(src, 0, 0, w, h);
          const g = x.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, a);
          g.addColorStop(0.42, b);
          g.addColorStop(1, c);
          x.globalCompositeOperation = 'color';
          x.fillStyle = g;
          x.fillRect(0, 0, w, h);
          x.globalCompositeOperation = 'soft-light';
          x.globalAlpha = 0.75;
          x.fillRect(0, 0, w, h);
        }),
      man = mk(640, 400, (x) => {
        const g = x.createRadialGradient(330, 150, 30, 330, 190, 420);
        g.addColorStop(0, '#c9ccd4');
        g.addColorStop(1, '#4a4e59');
        x.fillStyle = g;
        x.fillRect(0, 0, 640, 400);
        x.drawImage(MI, 85, -6, 470, 455);
      });
    return (PIX = {
      sea,
      sun: tint(sea, '#ff8a3c', '#ff5f7a', '#2b3fae'),
      man,
      gold: tint(man, '#ff9d4a', '#f07f4f', '#23407a'),
      teal: tint(man, '#3fd0d8', '#6a7bff', '#2a1c6b'),
    });
  };
  // each scene is drawn in a frame of 160 by 100
  const scene = (x, n, t, P) => {
    const bz = (a, b, c, d, r) => {
        x.beginPath();
        x.roundRect ? x.roundRect(a, b, c, d, r) : x.rect(a, b, c, d);
        x.fill();
      },
      ph = (c, z = 1, X = 0, Y = 0) => x.drawImage(c, -80 * z + X, -50 * z + Y, 160 * z, 100 * z),
      cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    if (n == 0) {
      // grey photograph turned into a poster by a passing edge
      const e = ss(0.5, 1.9, t),
        X = -80 + 160 * e;
      ph(P.sea, 1.06);
      x.save();
      x.beginPath();
      x.rect(-80, -50, X + 80, 100);
      x.clip();
      ph(P.sun, 1.06);
      x.fillStyle = '#fff4d0';
      x.beginPath();
      x.arc(38, -24, 9, 0, 7);
      x.fill();
      x.restore();
      if (e > 0 && e < 1) {
        x.fillStyle = '#fff';
        x.fillRect(X - 0.6, -50, 1.2, 100);
        x.beginPath();
        x.arc(X, 0, 4.5, 0, 7);
        x.fill();
      }
      const k = ss(1.9, 2.4, t);
      x.globalAlpha *= k;
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.font = '900 21px Alx,sans-serif';
      x.fillText(tr('نبيل', 'NABIL'), -34, -15 + (1 - k) * 8);
      x.font = '600 7px Alx,sans-serif';
      x.fillText(tr(...SITE.say), -34, 0 + (1 - k) * 8);
    }
    if (n == 1) {
      // the mark: outline, anchor points, then colour
      x.fillStyle = '#17181d';
      x.fillRect(-80, -50, 160, 100);
      x.strokeStyle = 'rgba(255,255,255,.07)';
      x.lineWidth = 0.5;
      for (let i = -80; i <= 80; i += 10) {
        x.beginPath();
        x.moveTo(i, -50);
        x.lineTo(i, 50);
        x.stroke();
      }
      for (let i = -50; i <= 50; i += 10) {
        x.beginPath();
        x.moveTo(-80, i);
        x.lineTo(80, i);
        x.stroke();
      }
      const d = ss(0.2, 1.7, t),
        f = ss(1.7, 2.2, t);
      x.save();
      {
        const q = 1.513 * (1 + 0.08 * Math.sin(f * Math.PI));
        x.scale(q, q);
      }
      x.translate(-63.2, -86.2);
      if (f > 0) {
        const g = x.createLinearGradient(37, 53, 91, 119);
        g.addColorStop(0, '#ffcf5c');
        g.addColorStop(1, '#ff7a00');
        x.globalAlpha *= f;
        x.fillStyle = g;
        x.fill(MARK, 'evenodd');
        x.globalAlpha /= Math.max(f, 0.01);
      }
      x.strokeStyle = '#ffb340';
      x.lineWidth = 0.9;
      x.setLineDash([260 * d, 900]);
      x.globalAlpha *= 1 - f * 0.8;
      x.stroke(MARK);
      x.setLineDash([]);
      x.restore();
      if (f < 1) {
        x.fillStyle = '#fff';
        x.strokeStyle = '#ff9a00';
        x.lineWidth = 0.8;
        for (const [a, b, s] of [
          [-27.0, -37.5, 0.2],
          [27.0, -37.5, 0.5],
          [-27.0, 37.5, 0.9],
          [27.0, 37.5, 1.2],
        ]) {
          const k = ss(s, s + 0.25, t) * (1 - f);
          x.globalAlpha = k;
          x.fillRect(a - 2, b - 2, 4, 4);
          x.strokeRect(a - 2, b - 2, 4, 4);
        }
        x.strokeStyle = 'rgba(255,154,0,.7)';
        x.globalAlpha = ss(0.9, 1.3, t) * (1 - f);
        x.strokeRect(-27.0, -37.5, 54.0, 75.0);
      }
    }
    if (n == 2) {
      // a film with cuts, running over its timeline
      const s = (t * 0.75) % 3,
        i = s | 0,
        f = s - i;
      x.save();
      x.beginPath();
      x.rect(-80, -50, 160, 78);
      x.clip();
      if (i == 0) ph(P.sun, 1.12 + f * 0.16, 8 - f * 16, -10);
      else if (i == 1) ph(P.teal, 1.15 + f * 0.1, 0, 4 - f * 8);
      else ph(P.sun, 1.95 - f * 0.2, -18 + f * 10, -30);
      x.fillStyle = '#000';
      x.fillRect(-80, -50, 160, 6);
      x.fillRect(-80, 22, 160, 6);
      x.restore();
      x.fillStyle = '#14121f';
      x.fillRect(-80, 28, 160, 22);
      [
        ['#7c6cf0', 0],
        ['#b7a9ff', 1],
        ['#5a48d8', 2],
      ].forEach(([c, q]) => {
        x.fillStyle = c;
        bz(-76 + q * 51, 32, 49, 7, 1.5);
      });
      x.fillStyle = '#3ec7a0';
      for (let q = 0; q < 76; q++) {
        const v = 1 + 3 * Math.abs(Math.sin(q * 1.7) * Math.sin(q * 0.37));
        x.fillRect(-76 + q * 2, 45.5 - v / 2, 1, v);
      }
      const X = -76 + 152 * (s / 3);
      x.fillStyle = '#fff';
      x.fillRect(X - 0.4, 29, 0.9, 20);
      x.beginPath();
      x.moveTo(X - 3, 28);
      x.lineTo(X + 3, 28);
      x.lineTo(X, 33);
      x.fill();
    }
    if (n == 3) {
      // motion: letters land one after the other while shapes swing past
      const g = x.createLinearGradient(-80, -50, 80, 50);
      g.addColorStop(0, '#2a0a52');
      g.addColorStop(1, '#a02ad0');
      x.fillStyle = g;
      x.fillRect(-80, -50, 160, 100);
      for (let q = 0; q < 3; q++) {
        x.strokeStyle = ['#ff7be8', '#7bd0ff', '#ffd36b'][q];
        x.lineWidth = 2.4;
        x.beginPath();
        const a = t * (1.5 + q * 0.5) + q * 2;
        x.arc(0, 0, 33 + q * 6, a, a + 1.5 + Math.sin(t * 1.4 + q));
        x.stroke();
      }
      const L = ar() ? ['نبيل'] : ['N', 'A', 'B', 'I', 'L'],
        w = ar() ? 0 : 15;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = `900 ${ar() ? 34 : 23}px Alx,sans-serif`;
      L.forEach((c, q) => {
        const v = t - 0.25 - q * 0.12;
        if (v < 0) return;
        const k = 1 - Math.exp(-6 * v) * Math.cos(11 * v);
        x.save();
        x.translate((q - (L.length - 1) / 2) * w, (1 - k) * -46);
        x.scale(1 + (1 - k) * 0.25, k < 0.2 ? 0.2 : k);
        x.fillStyle = '#fff';
        x.fillText(c, 0, 0);
        x.restore();
      });
      x.textBaseline = 'alphabetic';
      const b = (t * 1.1) % 1,
        X = -70 + 140 * ((t * 0.22) % 1),
        Y = 40 - 26 * 4 * b * (1 - b);
      for (let q = 4; q >= 0; q--) {
        x.fillStyle = q ? `rgba(255,140,240,${0.28 - q * 0.05})` : '#ffe08a';
        x.beginPath();
        x.arc(X - q * 2.6, Y + q * (b - 0.5) * 7, 4.4 - q * 0.6, 0, 7);
        x.fill();
      }
    }
    if (n == 4) {
      // a dark portrait developed into a warm one, sliders moving
      const e = ss(0.4, 2.3, t);
      x.fillStyle = '#0c0d11';
      x.fillRect(-80, -50, 160, 100);
      x.save();
      x.beginPath();
      x.rect(-80, -50, 112, 100);
      x.clip();
      x.translate(-24, 0);
      ph(P.man, 1);
      x.globalAlpha *= e;
      ph(P.gold, 1);
      x.globalAlpha /= Math.max(e, 0.01);
      x.fillStyle = `rgba(4,6,12,${0.68 * (1 - e)})`;
      x.fillRect(-80, -50, 160, 100);
      x.restore();
      [
        ['#ffd36b', 0.78],
        ['#ff8a5c', 0.62],
        ['#7bd0ff', 0.36],
        ['#eef1f6', 0.7],
        ['#c79bff', 0.52],
      ].forEach(([c, v], q) => {
        const y = -34 + q * 17,
          k = ss(0.4 + q * 0.16, 1.5 + q * 0.16, t),
          X = 38 + 36 * (0.5 + (v - 0.5) * k);
        x.fillStyle = '#ffffff2e';
        bz(38, y - 1, 36, 2, 1);
        x.fillStyle = c;
        bz(38, y - 1, X - 38, 2, 1);
        x.beginPath();
        x.arc(X, y, 3.4, 0, 7);
        x.fill();
      });
    }
    if (n == 5) {
      // a magazine that turns its page
      const g = x.createLinearGradient(0, -50, 0, 50);
      g.addColorStop(0, '#5a0f2c');
      g.addColorStop(1, '#2a0615');
      x.fillStyle = g;
      x.fillRect(-80, -50, 160, 100);
      x.fillStyle = '#0005';
      bz(-59, -37, 122, 80, 2);
      x.fillStyle = '#fbfbfb';
      x.fillRect(-60, -40, 60, 80);
      x.fillStyle = '#f0f1f5';
      x.fillRect(0, -40, 60, 80);
      const tx = (a, b) => {
          x.fillStyle = '#16171c';
          x.fillRect(a, b, 34, 5);
          x.fillStyle = '#a3a6b2';
          for (let q = 0; q < 7; q++) x.fillRect(a, b + 10 + q * 5, q == 6 ? 26 : 48, 2);
        },
        pg = (c, a) => {
          x.drawImage(c, 150, 0, 300, 400, a, -40, 60, 80);
        };
      x.save();
      x.beginPath();
      x.rect(-60, -40, 60, 80);
      x.clip();
      x.drawImage(P.gold, 130, 0, 300, 400, -60, -40, 60, 80);
      x.restore();
      tx(6, -32);
      x.drawImage(P.sun, 6, 14, 48, 20);
      const v = (t - 0.9) / 1.3;
      if (v > 0) {
        const k = Math.cos(Math.min(1, v) * (2 - Math.min(1, v)) * Math.PI);
        if (k > 0) {
          x.save();
          x.transform(k, -0.1 * (1 - k), 0, 1, 0, 0);
          x.fillStyle = '#f0f1f5';
          x.fillRect(0, -40, 60, 80);
          tx(6, -32);
          x.restore();
        }
        x.save();
        x.beginPath();
        x.rect(0, -40, 60, 80);
        x.clip();
        if (k <= 0 || 1) {
          x.beginPath();
          x.rect(60 * Math.max(0, k), -40, 60, 80);
          x.clip();
          x.drawImage(P.teal, 170, 0, 300, 400, 0, -40, 60, 80);
          x.fillStyle = '#fff';
          x.textAlign = 'center';
          x.font = '900 13px Alx,sans-serif';
          x.fillText(tr('أفكار', 'IDEAS'), 30, 32);
        }
        x.restore();
        if (k < 0) {
          x.save();
          x.transform(-k, 0.1 * (1 + k), 0, 1, 0, 0);
          x.scale(-1, 1);
          x.drawImage(P.sun, 170, 0, 300, 400, 0, -40, 60, 80);
          x.restore();
        }
      }
      x.fillStyle = '#0002';
      x.fillRect(-2, -40, 4, 80);
    }
  };
  const glo = (n) =>
    GLO[n] ||
    (GLO[n] = (() => {
      const q = document.createElement('canvas');
      q.width = 280;
      q.height = 200;
      const y = q.getContext('2d'),
        c = GL[n];
      y.shadowColor = c;
      y.shadowBlur = 26;
      y.fillStyle = c;
      y.beginPath();
      y.roundRect ? y.roundRect(40, 40, 200, 120, 14) : y.rect(40, 40, 200, 120);
      y.fill();
      return q;
    })());
  let wk = 0;
  const warm = () => {
    const idle = window.requestIdleCallback
      ? (f) => requestIdleCallback(f, { timeout: 900 })
      : (f) => setTimeout(f, 60);
    if (COV.on || !pix()) {
      setTimeout(warm, COV.on ? 900 : 300);
      return;
    }
    const n = wk++;
    if (n > 5) return;
    glo(n);
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 100;
    const x = c.getContext('2d');
    x.translate(80, 50);
    scene(x, n, 3, PIX);
    idle(warm);
  };
  setTimeout(warm, 1200);
  const project = (x, t, dt, w, h, ph, HX, HY, Z, on, bf) => {
    const P = pix();
    if (!P || bf < 0) return;
    const S = scr;
    if (S.n != bf || !on) {
      S.o = Math.max(0, S.o - dt / 0.22);
      if (S.o <= 0 && on) {
        S.n = bf;
        S.t = t;
        S.s = -S.s;
      }
      if (S.n < 0 || (S.o <= 0 && S.n != bf)) return;
    } else {
      const v = (t - S.t) / 0.55,
        o = els[bf];
      if (!calm && o && o.x !== undefined) {
        if (v < 1) {
          fit2(T2, t2, w, h, Math.min(devicePixelRatio || 1, 1.5));
          T2.style.visibility = 'visible';
          dirty2 = true;
          thread(t2, o, Math.max(0, v), HX, HY, HY + Z * 0.6, w, ph);
        } else if (!(o.fx > S.t)) {
          o.fx = t;
          o.lt = 1;
        }
      }
      if (calm || (t - S.t > 0.95 && o.lc > 0.9)) S.o = Math.min(1, S.o + dt / 0.6);
    }
    if (calm) {
      S.n = bf;
      S.o = 1;
      S.t = t - 4.2;
    }
    if (S.o <= 0) return;
    const n = S.n,
      u = t - S.t - 1.0,
      c = GL[n],
      PW = ph
        ? Math.min(w - 60, (HY - Z * 1.05 - 70 - (R.lang == 'ar' ? 6 : 44)) * 1.6)
        : Math.min(w * 0.235, h * 0.5),
      PH = PW * 0.625,
      X = ph ? w / 2 : HX + S.s * Math.min(w * 0.355, w / 2 - PW / 2 - 28),
      Y = ph ? 70 + PH / 2 : Math.max(h * 0.3, 82 + PH / 2),
      op = 1 - Math.pow(1 - S.o, 3),
      wd = ss(0, 0.45, S.o),
      hi = Math.max(0.012, ss(0.3, 1, S.o)),
      bob = calm ? 0 : Math.sin(t * 1.3) * 2,
      hw = (PW / 2) * wd,
      hh = (PH / 2) * hi,
      Y2 = Y + bob;
    // the beam
    const A = ph ? [X - hw, Y2 + hh] : [X - S.s * hw, Y2 - hh],
      B = ph ? [X + hw, Y2 + hh] : [X - S.s * hw, Y2 + hh],
      sx = HX,
      sy = HY - Z * 0.1,
      mx = (A[0] + B[0]) / 2,
      my = (A[1] + B[1]) / 2;
    x.save();
    x.globalCompositeOperation = 'lighter';
    const g = x.createLinearGradient(sx, sy, mx, my);
    g.addColorStop(0, 'rgba(255,226,150,.62)');
    g.addColorStop(0.35, 'rgba(255,205,120,.26)');
    g.addColorStop(1, c + '38');
    x.globalAlpha = op * (0.9 + 0.1 * Math.sin(t * 17));
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(sx, sy);
    x.lineTo(...A);
    x.lineTo(...B);
    x.fill();
    x.beginPath();
    x.moveTo(sx, sy);
    x.lineTo(...A);
    x.lineTo(...B);
    x.clip();
    for (let q = 0; q < 16; q++) {
      const v = (q * 0.618 + t * (0.1 + 0.05 * (q % 3))) % 1,
        l = (q * 0.377) % 1,
        a = A[0] + (B[0] - A[0]) * l,
        b = A[1] + (B[1] - A[1]) * l;
      x.fillStyle = `rgba(255,240,200,${0.75 * Math.sin(v * Math.PI)})`;
      x.beginPath();
      x.arc(sx + (a - sx) * v, sy + (b - sy) * v, ph ? 1.1 : 1.6, 0, 7);
      x.fill();
    }
    x.restore();
    // the screen
    x.save();
    x.translate(X, Y2);
    x.globalAlpha = op;
    {
      const gl = glo(n);
      x.globalAlpha = op * ss(0.78, 1, S.o);
      x.drawImage(gl, -hw * 1.4, (-hh * 5) / 3, hw * 2.8, (hh * 10) / 3);
      x.globalAlpha = op;
    }
    x.fillStyle = '#0b0c10';
    const rr = (a, b, r) => {
      x.beginPath();
      x.roundRect ? x.roundRect(-a, -b, a * 2, b * 2, Math.min(r, b)) : x.rect(-a, -b, a * 2, b * 2);
    };
    rr(hw, hh, ph ? 12 : 16);
    x.fill();
    x.save();
    x.clip();
    const k = PW / 160;
    x.scale(k, k);
    x.save();
    scene(x, n, calm ? 3.2 : Math.max(0, u - 0.25), P);
    x.restore();
    x.restore();
    // brightness of a switched-on screen, a slow glint, a fine frame
    x.save();
    rr(hw, hh, ph ? 12 : 16);
    x.clip();
    const fl = Math.max(1 - ss(0.45, 1, S.o), 0);
    if (fl > 0) {
      x.fillStyle = `rgba(255,250,235,${fl})`;
      x.fillRect(-hw, -hh, hw * 2, hh * 2);
    }
    const gx = -PW + ((t * 0.32) % 1.6) * PW * 2,
      gg = x.createLinearGradient(gx, 0, gx + PW * 0.35, PW * 0.12);
    gg.addColorStop(0, 'rgba(255,255,255,0)');
    gg.addColorStop(0.5, 'rgba(255,255,255,.13)');
    gg.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gg;
    x.fillRect(-hw, -hh, hw * 2, hh * 2);
    x.restore();
    x.strokeStyle = c;
    x.lineWidth = ph ? 1.5 : 2;
    rr(hw, hh, ph ? 12 : 16);
    x.stroke();
    const lb = ss(0.8, 1, S.o);
    if (lb > 0) {
      const f = ph ? 12 : 14,
        s = tr(...NM2[n]);
      x.globalAlpha = lb * op;
      x.font = `700 ${f}px Alx,sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.direction = ar() ? 'rtl' : 'ltr';
      const W = x.measureText(s).width + f * 1.5,
        H = f * 1.8;
      x.fillStyle = c;
      x.beginPath();
      x.roundRect ? x.roundRect(-W / 2, hh - H / 2, W, H, H / 2) : x.rect(-W / 2, hh - H / 2, W, H);
      x.fill();
      x.fillStyle = '#0b0c10';
      x.fillText(s, 0, hh + 1);
    }
    x.restore();
  };
  const SPR = [0, 1].map((l) => {
      const c = document.createElement('canvas');
      c.width = c.height = 264;
      bulb(c.getContext('2d'), 132, 132, 62, l, 1, 0, 1);
      return c;
    }),
    dot = (x, X, Y, z, l, a, ro) => {
      if (a <= 0.01) return;
      const S = z * 4.26;
      x.save();
      x.translate(X, Y);
      x.rotate(ro);
      if (l < 0.98) {
        x.globalAlpha = a * 0.72 * (1 - l * 0.8);
        x.drawImage(SPR[0], -S / 2, -S / 2, S, S);
      }
      if (l > 0.02) {
        x.globalAlpha = a * l;
        x.drawImage(SPR[1], -S / 2, -S / 2, S, S);
      }
      x.restore();
    };
  LAB = { scene, pix, bulb, MARK, GLASS };
  const T2 = $('t2'),
    t2 = T2.getContext('2d');
  let LIT = calm ? 1 : 0,
    dirty2 = false;
  const fit2 = (c, x, w, h, dq) => {
    const a = Math.round(w * dq),
      b = Math.round(h * dq);
    if (c.width != a || c.height != b) {
      c.width = a;
      c.height = b;
    }
    x.setTransform(dq, 0, 0, dq, 0, 0);
    x.clearRect(0, 0, w, h);
  };
  const SPK = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 96;
    const y = c.getContext('2d'),
      g = y.createRadialGradient(48, 48, 0, 48, 48, 48);
    g.addColorStop(0, 'rgba(255,248,224,1)');
    g.addColorStop(0.18, 'rgba(255,214,120,.75)');
    g.addColorStop(1, 'rgba(255,160,50,0)');
    y.fillStyle = g;
    y.fillRect(0, 0, 96, 96);
    return c;
  })();
  const thread = (y, o, f, HX, HY, hy, w, ph) => {
    const sd = o.x < HX ? -1 : 1;
    y.globalCompositeOperation = 'lighter';
    const mx = HX + sd * Math.max(Math.abs(o.x - HX) * 1.12, w * (ph ? 0.4 : 0.13)),
      my = hy + (o.y - hy) * 0.18,
      at = (g) => {
        const e2 = g * g * (3 - 2 * g),
          i2 = 1 - e2;
        return [i2 * i2 * HX + 2 * i2 * e2 * mx + e2 * e2 * o.x, i2 * i2 * HY + 2 * i2 * e2 * my + e2 * e2 * o.y];
      };
    y.lineCap = 'round';
    const A9 = at(Math.max(0, f - 0.32)),
      p = at(f),
      g = y.createLinearGradient(A9[0], A9[1], p[0], p[1]);
    g.addColorStop(0, 'rgba(255,190,80,0)');
    g.addColorStop(1, 'rgba(255,214,130,1)');
    y.strokeStyle = g;
    y.beginPath();
    y.moveTo(A9[0], A9[1]);
    for (let q = 1; q <= 9; q++) {
      const b = at(Math.max(0, f - 0.32 * (1 - q / 9)));
      y.lineTo(b[0], b[1]);
    }
    for (const [wd, al] of ph
      ? [
          [8, 0.16],
          [2.4, 0.95],
        ]
      : [
          [11, 0.16],
          [3, 0.95],
        ]) {
      y.globalAlpha = al;
      y.lineWidth = wd;
      y.stroke();
    }
    y.globalAlpha = 1;
    const R5 = ph ? 20 : 30;
    y.drawImage(SPK, p[0] - R5, p[1] - R5, R5 * 2, R5 * 2);
    y.globalCompositeOperation = 'source-over';
  };
  const ideas = (t, dt, w, h, ph, dq, cx, hy, bf) => {
    const x = tc;
    fit2(TH, x, w, h, dq);
    if (dirty2) {
      fit2(T2, t2, w, h, Math.min(dq, 1.5));
      T2.style.visibility = 'hidden';
      dirty2 = false;
    }
    if (!ready) return;
    const vis = calm ? 1 : ss(0.55, 0.95, E);
    // others on their way up from the dark
    // far away they flicker; the nearer they drift to him, the steadier they burn
    if (vis > 0) {
      const N9 = ph ? 6 : 8;
      for (let i = 0; i < N9; i++) {
        const L2 = ph ? 15 : 17,
          u = calm ? (i * 0.37 + 0.2) % 1 : ((t + (i * L2) / N9) % L2) / L2,
          sd = i % 2 ? 1 : -1,
          j9 = (i * 0.618) % 1,
          e = u * u * (3 - 2 * u),
          X =
            cx +
            sd * w * ((ph ? 0.455 : 0.44 - 0.05 * j9) * (1 - e) + (ph ? 0.375 : 0.185 + 0.03 * j9) * e) +
            Math.sin(t * 0.7 + i * 2) * w * 0.01 * (1 - e),
          Y = h * ((ph ? 0.9 : 1.04) - u * (ph ? 0.52 : 0.72)),
          z = (ph ? 15 : 24) * (0.8 + 0.4 * ((i * 0.43) % 1)),
          near = ss(0.2, 0.68, u) * (calm ? 1 : LIT),
          q = Math.sin(t * 12.7 + i * 5) * Math.sin(t * 6.1 + i * 3.3) + 0.55 * Math.sin(t * 2.3 + i * 1.7),
          f = ss(-0.12, 0.22, q) * 0.85,
          l = mix(f, 0.78 + 0.05 * Math.sin(t * 1.6 + i), near),
          a = vis * ss(0, 0.035, u) * (1 - ss(0.84, 1, u));
        dot(x, X, Y, z, l, a, Math.sin(t * 0.6 + i) * 0.2 * (1 - e * 0.7));
      }
    }
    const Z = ph ? Math.min(44, h * 0.054) : h * 0.08,
      HX = cx + (ph ? w * 0.012 : 0),
      HY = hy - Z * 0.66;
    if (calm) {
      lamp = LIT = 1;
      project(x, t, dt, w, h, ph, HX, HY, Z, true, bf);
      bulb(x, HX, HY, Z, 1, 1, 0, 0);
      els.forEach((o) => (o.lt = 1));
      return;
    }
    if (!hero) {
      if (!els.length || !els.every((o) => o.u >= 1)) {
        ring = 0;
        return;
      }
      ring += dt;
      if (ring < 0.75) return;
      ring = 0;
      hero = { t, on: 0, p: 0 };
    }
    if (E < 0.42) {
      hero = null;
      lamp = LIT = 0;
      els.forEach((o) => (o.lt = 0));
      return;
    }
    // up from behind his head in half a second, a flicker, and the whole scene wakes
    const u = t - hero.t,
      up = 1 - Math.exp(-7.5 * u) * Math.cos(8.5 * u),
      on = u > 0.52,
      fl = u < 0.8 ? (Math.sin(u * 78) > -0.1 ? 1 : 0.15) : 1,
      cyc = on ? u - 0.52 : 9,
      pu = Math.max(
        Math.exp(-Math.pow((cyc - 0.12) * 3.2, 2)),
        scr.n >= 0
          ? Math.max(Math.exp(-Math.pow((t - scr.t - 0.05) * 5, 2)), Math.exp(-Math.pow((t - scr.t - 1.05) * 4, 2)))
          : 0,
      );
    lamp += ((on ? fl * (0.86 + 0.14 * Math.sin(t * 2.1) * 0.4 + 0.22 * pu) : 0) - lamp) * (1 - Math.exp(-dt * 26));
    LIT += ((on ? 1 : 0) - LIT) * (1 - Math.exp(-dt * (on ? 7 : 4)));
    const z = Z * (1 + 0.13 * pu),
      X = HX + Math.sin(t * 1.1) * Z * 0.03,
      Y = HY + (1 - up) * Z * 2.1 + Math.sin(t * 1.6) * Z * 0.035;
    if (u > 0.1 && !hero.on) {
      hero.on = 1;
      for (let q = 0; q < 16; q++)
        PT.push([
          HX + (Math.random() - 0.5) * Z * 2.4,
          hy - Math.random() * Z * 0.4,
          (Math.random() - 0.5) * 90,
          -60 - Math.random() * 70,
          1.2 + Math.random() * 3.4,
          1,
          1,
        ]);
    }
    if (lamp > 0.05) {
      x.save();
      x.translate(X, Y - z * 0.08);
      // soft shafts first, then the rays every child draws
      x.globalCompositeOperation = 'lighter';
      x.rotate(t * 0.05);
      for (let q = 0; q < 7; q++) {
        x.rotate(0.8976);
        const L3 = z * (3.1 + 0.5 * Math.sin(t * 0.9 + q * 2)),
          g = x.createLinearGradient(0, 0, 0, -L3);
        g.addColorStop(0, `rgba(255,205,110,${0.2 * lamp})`);
        g.addColorStop(1, 'rgba(255,180,70,0)');
        x.fillStyle = g;
        x.beginPath();
        x.moveTo(-z * 0.1, 0);
        x.lineTo(-z * 0.55, -L3);
        x.lineTo(z * 0.55, -L3);
        x.lineTo(z * 0.1, 0);
        x.fill();
      }
      x.restore();
      x.save();
      x.translate(X, Y - z * 0.08);
      x.rotate(t * 0.18);
      x.lineCap = 'round';
      x.strokeStyle = `rgba(255,214,110,${0.95 * Math.min(1, lamp)})`;
      x.lineWidth = Math.max(2, z * 0.065);
      const p = 1 + 0.05 * Math.sin(t * 5) + 0.16 * pu;
      for (let q = 0; q < 10; q++) {
        x.rotate(0.62832);
        x.beginPath();
        x.moveTo(0, -z * 0.74 * p);
        x.lineTo(0, -z * (q % 2 ? 0.92 : 1.04) * p);
        x.stroke();
      }
      x.restore();
    }
    project(x, t, dt, w, h, ph, X, Y, z, on && cyc > 0.4, bf);
    bulb(x, X, Y, z, Math.min(1, lamp), 1, Math.sin(t * 1.3) * 0.05 + (1 - up) * 0.3, 0);
  };
  // swipe or drag sideways to turn the ring
  let px = null;
  SG.addEventListener('pointerdown', (e) => {
    px = e.clientX;
  });
  addEventListener(
    'pointermove',
    (e) => {
      if (px === null) return;
      const d = e.clientX - px;
      px = e.clientX;
      spin -= d * 0.006;
      drag = -d * 0.006;
    },
    { passive: true },
  );
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => (px = null));
  const size = (c, g, w, h, d) => {
    const a = Math.round(w * d),
      b = Math.round(h * d);
    if (c.width != a || c.height != b) {
      c.width = a;
      c.height = b;
    }
    g.viewport(0, 0, a, b);
  };
  let nk = '',
    fok = 0;
  document.fonts?.load('900 40px Alx', 'عمق').then(() => {
    fok = 1;
    nk = '';
    kick();
  });
  const mc = document.createElement('canvas').getContext('2d'),
    TT = '\u0640';
  const setName = (w, h, ph, hy) => {
    const k = [w, h, R.lang, fok, hy | 0].join();
    if (k == nk) return;
    nk = k;
    const wd = (t, f) => {
        mc.font = `900 ${f}px Alx,sans-serif`;
        return mc.measureText(t).width;
      },
      row = (t, f, y, dx = 0) =>
        `<span class="rw" style="font-size:${f.toFixed(1)}px;top:${y.toFixed(1)}px;transform:translate(${dx.toFixed(1)}px,-50%)">${t}</span>`,
      // stretch a word so that its long join sits exactly behind his head
      pull = (a, b, f, W) => {
        const A = wd(a + TT, f),
          B = wd(TT + b, f),
          u = Math.max(1, (wd(a + TT.repeat(21) + b, f) - wd(a + TT + b, f)) / 20),
          n = Math.max(2, Math.round((W - 2 * Math.max(A, B)) / u) + 2);
        return [a + TT.repeat(n) + b, (A - B) / 2];
      },
      z = ph ? 0 : 0;
    let o = '';
    if (R.lang == 'ar') {
      if (ph) {
        /* level with his chin and neck, as on a wide screen */ let y = hy + h * 0.106;
        const y0 = y;
        for (const [a, b, sd, cap] of [
          ['أنا ف', 'ي', 0.229, 0.15],
          ['عم', 'ق', 0.25, 0.142],
          ['الأف', 'كار', 0.275, 0.15],
        ]) {
          // both ends keep to the margins, so every letter stays clear of his head and only the stretch runs behind it
          const f = Math.min(w * cap, h * 0.08, ((w * sd) / Math.max(wd(a + TT, 100), wd(TT + b, 100))) * 100),
            sp = a.includes(' ') ? Math.max(0, wd(' ', f) - f * 0.21) : 0,
            W = w - (sp ? 20 : 28) + sp,
            u = Math.max(0.5, (wd(a + TT.repeat(21) + b, f) - wd(a + TT + b, f)) / 20),
            n = Math.max(2, Math.round((W - wd(a + TT + b, f)) / u) + 1);
          y += h * (y == y0 ? 0.028 : o.includes('ع') ? 0.088 : 0.112);
          o += row((a + TT.repeat(n) + b).replace(' ', '<i style="display:inline-block;width:.21em"></i>'), f, y);
        }
      } else {
        const f = Math.min(w * 0.088, h * 0.17),
          PH = Math.min(w * 0.235, h * 0.5) * 0.625,
          y = Math.max(h * 0.3, 82 + PH / 2) + PH / 2 + 20 + f * 0.6,
          [t, d] = pull('أنا في عم', 'ق الأفكار', f, w * 0.93);
        o = row(t, f, y, d);
      }
    } else if (ph) {
      /* like the Arabic: one letter in each line is stretched and the stretch passes behind his head, so the line stays whole */
      const q = Math.min(3, Math.max(2, devicePixelRatio || 1)),
        y1 = hy + h * 0.222;
      let y = y1;
      o = '';
      for (const [a, m, z, fr, cp, L, R9] of [
        ['DE', 'E', 'P IN', 0.62, 0.066, 0.232, 0.232],
        ['THOU', 'G', 'HTS', 0.6, 0.06, 0.285, 0.262],
      ]) {
        const cap = Math.min(h * cp, w * cp * 2),
          F = cap / 0.7,
          c = document.createElement('canvas'),
          nl = wd(a, F) + wd(m, F) * fr,
          all = wd(a + m + z, F),
          nr = all - nl,
          k = Math.min(1, (w * L) / nl, (w * R9) / nr),
          W = w - 22,
          H = Math.ceil(F * 1.1),
          t = document.createElement('canvas'),
          g = t.getContext('2d'),
          x = c.getContext('2d');
        t.width = Math.ceil(all * q) + 4;
        t.height = c.height = Math.ceil(H * q);
        c.width = Math.round(W * q);
        g.scale(q, q);
        g.font = `900 ${F}px Alx,sans-serif`;
        g.direction = 'ltr';
        g.textAlign = 'left';
        g.textBaseline = 'alphabetic';
        const u = g.createLinearGradient(0, F * 0.2, 0, F * 0.95);
        u.addColorStop(0, '#fff');
        u.addColorStop(0.5, '#dfe3ea');
        u.addColorStop(1, '#a2aab9');
        g.fillStyle = u;
        g.fillText(a + m + z, 0, F * 0.9);
        const lw = nl * k,
          rw = nr * k;
        x.imageSmoothingQuality = 'high';
        x.drawImage(t, 0, 0, nl * q, t.height, 0, 0, lw * q, c.height);
        x.drawImage(
          t,
          Math.round(nl * q) - 1,
          0,
          1,
          t.height,
          Math.floor(lw * q) - 1,
          0,
          Math.ceil((W - lw - rw) * q) + 3,
          c.height,
        );
        x.drawImage(t, nl * q, 0, nr * q, t.height, (W - rw) * q, 0, rw * q, c.height);
        o += `<img alt="" src="${c.toDataURL()}" style="position:absolute;left:11px;top:${(y - F * 0.55).toFixed(1)}px;width:${W}px;height:${H}px;max-width:none">`;
        y += cap * 1.36;
      }
    } else {
      const g = h * 0.4,
        f = Math.min(h * 0.17, ((w / 2 - g / 2 - 24) / wd('THOUGHTS', 100)) * 100),
        PH = Math.min(w * 0.235, h * 0.5) * 0.625,
        L = wd('DEEP IN', f),
        B = wd('THOUGHTS', f);
      o = row(
        `DEEP IN<i style="display:inline-block;width:${g}px"></i>THOUGHTS`,
        f,
        Math.max(h * 0.3, 82 + PH / 2) + PH / 2 + 20 + f * 0.6,
        (B - L) / 2,
      );
    }
    TS.innerHTML = o;
    TS.setAttribute('aria-label', tr(...SITE.say));
  };
  const tick = (now) => {
    if (COV.on) {
      id = on ? requestAnimationFrame(tick) : 0;
      return;
    }
    const t = now / 1000,
      dt = Math.min(0.05, Math.max(0, t - last)),
      w = SG.clientWidth,
      h = SG.clientHeight,
      ph = w < h * 0.9,
      dp = devicePixelRatio || 1;
    if (last && t - last < 0.2) {
      slow += ((t - last) * 1000 - slow) * 0.05;
      if (++sn > 70 && slow > 23 && QL.v > 0.55 && !(hero && t - hero.t < 3) && !(scr.n >= 0 && t - scr.t < 2)) {
        QL.v *= 0.85;
        sn = 0;
        slow = 17;
      }
    }
    last = t;
    const r = D.getBoundingClientRect(),
      p = 0,
      en = calm ? 1 : Math.min(1, Math.max(0, (h - r.top) / h));
    if (calm || E === null) {
      E = en;
      Pp = p;
    } else {
      const g = 1 - Math.exp(-dt * 6.5);
      {
        const c = dt * 0.85,
          go = Math.max(-c, Math.min(c, (en - E) * g));
        VE += (go - VE) * (1 - Math.exp(-dt * 14));
        E = Math.max(0, Math.min(1, E + VE));
      }
      Pp += (p - Pp) * g;
      if (Math.abs(en - E) < 0.0004 && Math.abs(VE) < 0.0004) {
        E = en;
        VE = 0;
      }
    }
    r0 = en;
    const mr = calm ? 1 : ss(0.35, 0.97, E),
      dk = mr * (0.44 + 0.56 * LIT);
    fr++;
    if (W && r.top < h && r.bottom > 0 && (calm || fr % 2 == 0)) {
      size(K, W.g, w, h, Math.min(dp, 1.1, Math.sqrt(6e5 / w / h)) * QL.v);
      W.g.uniform2f(W.u('s'), w, h);
      W.g.uniform1f(W.u('t'), calm ? 4 : t);
      W.g.uniform1f(W.u('r'), mr * (0.3 + 0.85 * LIT));
      W.g.drawArrays(W.g.TRIANGLES, 0, 3);
    }
    if (r.top > -60 && r.top < h + 60 && (calm || fr % 2 == 0)) {
      const T = calm ? 0 : t,
        y = (x, o) => {
          const a =
            Math.sin(x * 0.0062 + T * 0.62 + o) * 0.55 +
            Math.sin(x * 0.0131 - T * 0.81 + o * 2.1) * 0.3 +
            Math.sin(x * 0.0237 + T * 1.12 + o * 0.7) * 0.17 +
            Math.sin(x * 0.052 - T * 1.55 + o) * 0.07;
          return 33 + o * 7 - (1 - Math.pow(1 - (a + 1.09) / 2.18, 1.6)) * 20;
        },
        n = Math.ceil(w / 9),
        L3 = [0, 1, 2].map((o) => {
          let d = '';
          for (let k = 0; k <= n; k++) d += (k ? 'L' : 'M') + k * 9 + ' ' + y(k * 9, o).toFixed(2);
          return d;
        });
      SF.setAttribute('viewBox', `0 0 ${w} 56`);
      [0, 1, 2].forEach((o) => SF.querySelector('.f' + o).setAttribute('d', L3[o] + `L${w + 9} 57H0Z`));
      SF.querySelector('.g0').setAttribute('d', L3[0]);
      SF.querySelector('.gg').setAttribute('x1', (-0.6 + ((T * 0.05) % 1)).toFixed(3));
      SF.querySelector('.gg').setAttribute('x2', (0.4 + ((T * 0.05) % 1)).toFixed(3));
    }
    const H0 = ph ? Math.min(h * (h < 700 ? 0.47 : 0.5), w * 1.02) : Math.min(h * 0.73, w * 0.6, (h * 0.803 - (h < 500 ? 52 : 72)) / 0.972), // اللمبة تبقى تحت شريط التنقل
      mw = H0 * 1.0323,
      z = calm ? 1 : 0.94 + 0.06 * mr,
      cx = w * 0.5,
      top = (ph ? h * 0.838 : h * 0.915) - H0,
      show = r.top < h && r.bottom > 0;
    if (F && ready && show && (calm || fr % 2 == 1 || TP.some((q) => t - q[2] < 4))) {
      const u = F.uc,
        G = F.g;
      size(N, G, w, h, Math.min(dp, 2, Math.max(1, Math.sqrt(2.0e6 / w / h))) * Math.max(0.7, QL.v));
      const K = [];
      for (let n = 0; n < 4; n++) {
        const q = TP[n],
          a = q ? t - q[2] : -1;
        K.push(q ? q[0] : 0, q ? q[1] : 0, a > 4 ? -1 : a);
      }
      G.uniform1f(u('t'), calm ? 4 : t);
      G.uniform1f(u('r'), Math.max(dk, ss(0.35, 0.6, E) * 0.26));
      G.uniform1f(u('lp'), lamp);
      G.uniform2f(u('s'), w, h);
      G.uniform4f(u('b'), cx - mw * 0.542, top, mw, H0);
      G.uniform3fv(u('k'), K);
      {
        const q = G.drawingBufferWidth / w;
        if (K.some((v, n) => n % 3 == 2 && v >= 0)) G.disable(G.SCISSOR_TEST);
        else {
          G.enable(G.SCISSOR_TEST);
          G.scissor(
            Math.max(0, ((cx - mw * 0.542 - 8) * q) | 0),
            Math.max(0, ((h - top - H0 - 8) * q) | 0),
            Math.ceil((mw + 16) * q),
            Math.ceil((H0 + 16) * q),
          );
        }
      }
      G.drawArrays(G.TRIANGLES, 0, 3);
    }
    setName(w, h, ph, top + H0 * 0.028);
    const nm = calm ? 1 : ss(0.4, 1, E);
    TG.style.opacity = (calm ? 1 : ss(0.7, 1, E) * LIT).toFixed(3);
    TG.style.translate = `0 ${((1 - (calm ? 1 : ss(0.65, 1, E))) * 18).toFixed(1)}px`;
    TS.style.opacity = (nm * (0.26 + 0.74 * LIT)).toFixed(3);
    TS.style.transform = `translate(0,${((1 - nm) * h * 0.16 - (calm ? 0 : Pp * h * 0.02)).toFixed(1)}px) scale(${(1.22 - 0.22 * nm + (calm ? 0 : Pp * 0.05)).toFixed(4)})`;
    if (px === null) {
      drag *= 0.94;
      spin += drag;
      if (!calm)
        spin +=
          dt *
          (LIT > 0.5 && bfA !== null
            ? 0.045 + 0.6 * Math.pow(Math.abs(Math.sin((bfA - Math.PI / 2) * 3)), 2)
            : 0.24 + 1.75 * (1 - LIT) * ss(0.8, 1, E));
    }
    const s = ph ? Math.min(w * 0.155, 70, h * 0.08) : Math.min(h * 0.104, 86),
      rx = ph ? w * 0.5 - s * 0.62 : Math.min(w * 0.35, h * 0.66),
      ry = ph ? h * 0.046 : h * 0.052,
      cy = ph ? h * (h < 720 ? 0.722 : 0.748) : h * (h < 520 ? 0.8 : 0.742);
    let bf = -1,
      bs = -2;
    const A = els.map((o, i) => {
      const a = (i * Math.PI) / 3 + spin + Math.PI / 2 + (calm ? 0 : Pp * 1.6),
        f = Math.sin(a);
      if (f > bs) {
        bs = f;
        bf = i;
        bfA = a;
      }
      return a;
    });
    const early = en > 0.015,
      wrote = !R.classList.contains('intro');
    const M = map && map(0, 0),
      bk = M ? M[2] / 1831 : 0,
      sa = sway ? 0.024 * Math.sin(t * 1.02 + 1.2) : 0,
      sy = sway ? 0.006 * Math.sin(t * 1.35) * 1289 : 0,
      cv = cov.getBoundingClientRect().top - r.top + Math.min(0, 0) - (SG.getBoundingClientRect().top - r.top);
    els.forEach((o, i) => {
      const a = A[i],
        f = Math.sin(a),
        q0 = (i * 5 + 2) % 6,
        u = calm
          ? ss(0.45, 0.55, Math.min(1, Math.max(0, (h - r.top) / h)))
          : Math.min(1, Math.max(0, (E - 0.05 - 0.04 * q0) / 0.7)),
        // seat in the boat
        X = 1118 + 25 + i * 58.8,
        rm = rim(X) + 5,
        st = born === null ? 1e9 : t - born - 1.1 - i * 0.8;
      // out of the sea and into the boat while the word is being written; at once if the visitor scrolls or the word is done
      if (
        o.pr < 1 &&
        map &&
        (st > 0 || (early && t > (o.wt ??= t + i * 0.07)) || (wrote && t > (o.wt ??= t + i * 0.15)))
      )
        o.pr = Math.min(1, o.pr + dt / (early ? 0.75 : 1.25));
      const pr = o.pr,
        pe = pr * pr * (3 - 2 * pr),
        hop =
          (1 - pe) * (1 - pe) * (1 - pe) * 150 + 3 * (1 - pe) * (1 - pe) * pe * -150 + 3 * (1 - pe) * pe * pe * -125,
        lx = X - 1250.6 - (1 - pe) * (46 - i * 6),
        ly = rm + hop - 25 - (u > 0 ? 0 : 1.2 * Math.sin(t * 1.5 - i * 0.7) * pe) - 788.9,
        co = Math.cos(sa),
        si = Math.sin(sa),
        bx = M ? M[0] + bk * (1250.6 + lx * co - ly * si) : cx,
        by = (M ? M[1] + bk * (788.9 + sy + lx * si + ly * co) : 0) + cv,
        bz = (50 * bk) / (s * 0.93),
        // his ring in the deep
        ox = cx + Math.cos(a) * rx,
        oy = cy + f * ry + (calm ? 0 : Math.sin(t * 1.1 + i) * s * 0.05),
        oz = 0.8 + 0.24 * f,
        ue = u * u * u * (u * (u * 6 - 15) + 10),
        um = mix(u, ue, 0.55),
        ux = ss(0, 1, u),
        ap = u,
        iv = 1 - um,
        jh = Math.min(h * 0.42, 330),
        x =
          iv * iv * iv * bx +
          3 * iv * iv * um * (bx + (ox - bx) * 0.1) +
          3 * iv * um * um * (ox + (bx - ox) * 0.18) +
          um * um * um * ox,
        y = iv * iv * iv * by + 3 * iv * iv * um * (by - jh) + 3 * iv * um * um * mix(by, oy, 0.42) + um * um * um * oy,
        lit = bf == i && f > 0.86 && u >= 1 && o.lc > 0.7;
      o.k += ((lit ? 1 : 0) - o.k) * (calm ? 1 : 1 - Math.exp(-dt * 6.5));
      if (!calm && o.py !== undefined && u > 0.05 && u < 1 && o.py < -14 != y < -14) burst(x, -14, y > o.py, -8);
      {
        const wy = (M ? M[1] + bk * (rm + 92) : 0) + cv;
        if (!calm && u <= 0 && o.wy === undefined && pr > 0.06 && pr < 0.9) {
          o.wy = 1;
          burst(bx, wy, false, wy + 6, 0.55);
        }
      }
      if (!calm && u > 0.1 && u < 1 && y > 0 && Math.random() < dt * 22)
        PT.push([
          x + (Math.random() - 0.5) * s * 0.6,
          y,
          (Math.random() - 0.5) * 20,
          -40 - Math.random() * 50,
          1.5 + Math.random() * 3.5,
          1,
          1,
        ]);
      o.py = y;
      o.x = x;
      o.y = y;
      o.u = u;
      o.lc += (o.lt - o.lc) * (1 - Math.exp(-dt * 9));
      if (calm) o.lc = 1;
      const pl = 1 - o.lc,
        dm = pl * ss(0.35, 0.85, u),
        fx = o.fx ? Math.exp(-Math.pow((t - o.fx) * 3.4, 2)) : 0;
      {
        const gq = pl < 0.012 ? 0 : pl > 0.99 ? 1 : +pl.toFixed(2);
        if (o.gq !== gq) {
          o.gq = gq;
          for (const m of o.gy) {
            m.style.opacity = gq;
            m.style.visibility = gq ? 'visible' : 'hidden';
          }
        }
      }
      const j = (t - o.h) / 1.3,
        q = j > 0 && j < 1 ? j * j * (3 - 2 * j) * 360 : 0,
        jp = j > 0 && j < 1 ? Math.sin(j * Math.PI) * s * 0.3 : 0,
        c = mix(bz, oz, ux) * (1 + 0.16 * o.k + 0.2 * (o.fx ? Math.exp(-Math.pow((t - o.fx - 0.05) * 5, 2)) : 0)),
        tm = u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0,
        rest = u <= 0,
        cut =
          rest && M && pr < 0.62
            ? `inset(-60% -60% ${(s - (M[1] + bk * (rm + 92) + cv - (y - s / 2))).toFixed(1)}px -60%)`
            : rest && M
              ? (() => {
                  const w1 = s / 2 - (x - bx),
                    yl = M[1] + bk * (rim(X - 30) + sy) + cv - (y - s / 2),
                    yr = M[1] + bk * (rim(X + 30) + sy) + cv - (y - s / 2),
                    k2 = 30 * bk,
                    sl = (yr - yl) / (2 * k2) + si;
                  return `polygon(-60% -60%,160% -60%,160% ${(yr + sl * (s * 1.1 - k2)).toFixed(1)}px,-60% ${(yl - sl * (s * 1.1 - k2)).toFixed(1)}px)`;
                })()
              : 'none';
      const put = (k, v) => {
        if (o.st[k] !== v) {
          o.st[k] = v;
          o.e.style[k] = v;
        }
      };
      put('width', s.toFixed(1) + 'px');
      put('height', s.toFixed(1) + 'px');
      put(
        'transform',
        `translate3d(${(x - s / 2).toFixed(2)}px,${(y - s / 2 - jp * (rest ? 0.6 : 1)).toFixed(2)}px,0)`,
      );
      put('clipPath', jp ? 'none' : cut);
      put('zIndex', String(u < 1 ? 12 : f > -0.12 ? 6 + Math.round(f * 3) : 1));
      put(
        'opacity',
        (M
          ? (pr > 0 ? Math.min(1, pr * 9) : 0) * mix(1, 0.62 + 0.38 * ss(-1, 0.2, f), ux) * (1 - 0.22 * dm)
          : 0
        ).toFixed(2),
      );
      put('pointerEvents', pr >= 1 ? 'auto' : 'none');
      o.b.style.transform = `scale(${c.toFixed(3)}) rotateZ(${(tm * (i % 2 ? 20 : -20) + (rest ? sa * 57.3 + (1 - pe) * (i % 2 ? 26 : -26) : 0)).toFixed(2)}deg) rotateX(${(4 * Math.sin(t * 0.8 + i) * ux - tm * 16).toFixed(2)}deg) rotateY(${(-Math.cos(a) * 34 * (1 - 0.8 * o.k) * ux + q + 360 * ue + (rest ? -360 * (1 - pe) : 0)).toFixed(2)}deg)`;
      o.g.style.opacity = ((0.12 + 0.5 * o.k) * ux * o.lc + tm * 0.35 * (1 - pl) + fx * 0.85).toFixed(3);
      o.n.style.opacity = ss(0.55, 0.95, o.k).toFixed(3);
      o.n.style.transform = `translate(-50%,${(s * 0.66).toFixed(1)}px)`;
    });
    LAND[0] = els[3] ? els[3].pr : 0;
    LAND[1] = els[5] ? els[5].pr : 0;
    if (!calm && E < 0.42 && (hero || LIT > 0)) {
      hero = null;
      lamp = LIT = 0;
      ring = 0;
      scr.n = -1;
      scr.o = 0;
      els.forEach((o) => (o.lt = 0));
    }
    if (show) ideas(t, dt, w, h, ph, Math.min(dp, 1.75), cx, top + H0 * 0.028, bf);
    // spray where they break the surface, bubbles on the way down
    if (PT.length) {
      SP.style.display = 'block';
      const H2 = Math.round(h * 1.5);
      const dq = Math.min(dp, 1.5),
        PW = Math.round(w * dq),
        PH = Math.round(H2 * dq);
      if (SP.width != PW || SP.height != PH) {
        SP.width = PW;
        SP.height = PH;
      }
      sc.setTransform(dq, 0, 0, dq, 0, 0);
      sc.clearRect(0, 0, w, H2);
      PT = PT.filter((q) => {
        q[0] += q[2] * dt;
        q[1] += q[3] * dt;
        if (q[6]) {
          q[5] -= dt * 0.55;
          q[2] *= 0.985;
        } else {
          q[3] += 1150 * dt;
          if (q[1] > q[7] && q[3] > 0) q[5] = 0;
        }
        if (q[5] <= 0) return false;
        const y = q[1] + h * 0.5;
        sc.globalAlpha = q[5] * (q[6] ? 0.6 : 0.9);
        sc.beginPath();
        sc.arc(q[0], y, q[4], 0, 7);
        if (q[6]) {
          sc.strokeStyle = '#dfe5ee';
          sc.lineWidth = 1.1;
          sc.stroke();
        } else {
          sc.fillStyle = '#eef1f6';
          sc.fill();
        }
        return true;
      });
      if (PT.length > 130) PT.splice(0, PT.length - 130);
    } else if (SP.style.display != 'none') SP.style.display = 'none';
    id = on && (!calm || t < 8) ? requestAnimationFrame(tick) : 0;
  };
  {
    const V = new Set(),
      o = new IntersectionObserver((x) => {
        for (const e of x) e.isIntersecting ? V.add(e.target) : V.delete(e.target);
        on = V.size > 0;
        kick();
      });
    COV.io(o, D, cov);
  }
  if (calm) {
    addEventListener('resize', kick);
    addEventListener('scroll', kick, { passive: true });
  }
}

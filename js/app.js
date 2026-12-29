{
  const c = document.querySelector('#bg'), btn = document.querySelector('#mo'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const gl = c.getContext('webgl', {antialias: false, alpha: false, powerPreference: 'low-power'});
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;uniform vec2 r,m;uniform float t;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float f(vec2 p){return n(p)*.62+n(p*2.03+7.1)*.27+n(p*4.1+3.7)*.11;}
    void main(){
      vec2 u=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);u+=m*.12;
      vec2 a=u*.72+vec2(t*.021,-t*.014);
      vec2 q=vec2(f(a+vec2(0.,t*.03)),f(a+vec2(5.2,1.3-t*.025)));
      vec2 w=u+1.35*(q-.5);
      float d=dot(w,vec2(.62,.78));
      float s=d*5.2+f(w*.9+q*1.2+t*.03)*7.5+t*.16;
      float c=.5+.5*sin(s),e=.5+.5*sin(s*2.1+q.x*6.+1.1);
      float l=pow(c,3.2)*(.34+.66*pow(e,1.6))+pow(c,22.)*.35;
      l*=.35+.75*smoothstep(.25,.7,f(u*.8+q+9.));
      l+=(h(gl_FragCoord.xy+fract(t))-.5)*.03;
      gl_FragColor=vec4(vec3(clamp(l+.015,0.,1.)),1.);
    }`;
  let play = !calm, seen = 0, clock = 31, last = 0, mx = 0, my = 0, tx = 0, ty = 0;
  if (gl) {
    const mk = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (gl.getProgramParameter(p, gl.LINK_STATUS)) {
      gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'p'), 2, gl.FLOAT, false, 0, 0);
      const U = k => gl.getUniformLocation(p, k), R = U('r'), T = U('t'), M = U('m');
      const draw = () => { gl.uniform2f(R, c.width, c.height); gl.uniform1f(T, clock); gl.uniform2f(M, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      const size = () => { const k = Math.min(1, 1100 / Math.max(innerWidth, innerHeight)); c.width = innerWidth * k; c.height = innerHeight * k; gl.viewport(0, 0, c.width, c.height); draw(); };
      const loop = t => {
        if (!play || document.hidden) { seen = 0; return; }
        if (t - last > 30) { clock += Math.min(.1, (t - last) / 1000); last = t; mx += (tx - mx) * .04; my += (ty - my) * .04; draw(); }
        requestAnimationFrame(loop);
      };
      const start = () => { if (play && !seen && !document.hidden) { seen = 1; last = performance.now(); requestAnimationFrame(loop); } };
      addEventListener('resize', size); document.addEventListener('visibilitychange', start);
      addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = .5 - e.clientY / innerHeight; }, {passive: true});
      const say = () => { btn.textContent = play ? 'Stop background' : 'Move background'; };
      btn.addEventListener('click', () => { play = !play; say(); start(); });
      say(); size(); start();
    } else { c.remove(); btn.remove(); }
  } else { c.remove(); btn.remove(); }

  const os = document.querySelector('.os'), wire = document.querySelector('.wires'), asks = [...document.querySelectorAll('.ask button')], mods = [...document.querySelectorAll('.mod li')], hub = document.querySelector('.hub'), why = document.querySelector('.why');
  const tell = {claude: 'Code goes to Claude, the main agent of the system.', gemma: 'Simple tasks stay on my laptop: free, fast, 5 of 5 in my browser test.', glm: 'Long documents go to GLM-5.3-Flash: 3 of 3 in my test, for a fraction of a cent.', qwen: 'A big open model wakes up on a rented GPU and shuts down when it is idle.', local: 'A rule in the router: private data goes only to my own hardware.'};
  let run = 0;
  const lines = () => {
    const o = os.getBoundingClientRect(), hb = hub.getBoundingClientRect(), pick = asks.find(a => a.getAttribute('aria-pressed') === 'true');
    const y = r => r.top + r.height / 2 - o.top, hy = y(hb), d = (x1, y1, x2, y2) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
    const a = asks.map(e => { const r = e.getBoundingClientRect(); return [d(r.right - o.left, y(r), hb.left - o.left, hy), e === pick]; });
    const b = mods.map(e => { const r = e.getBoundingClientRect(); return [d(hb.right - o.left, hy, r.left - o.left, y(r)), e.dataset.k === pick.dataset.m]; });
    wire.innerHTML = [...a, ...b].sort((p, q) => p[1] - q[1]).map(([p, on]) => `<path d="${p}"${on ? ' class="on"' : ''}/>`).join('') + '<circle r="7" cx="-99"/>';
    return [a.find(x => x[1])[0], b.find(x => x[1])[0]];
  };
  const choose = e => {
    asks.forEach(a => a.setAttribute('aria-pressed', a === e)); mods.forEach(m => m.classList.toggle('on', m.dataset.k === e.dataset.m));
    why.textContent = tell[e.dataset.m]; lines(); if (calm) return;
    const [p, q] = [...wire.querySelectorAll('.on')], dot = wire.querySelector('circle'), id = ++run, t0 = performance.now();
    const go = t => {
      if (id !== run) return;
      const k = (t - t0) / 520, w = k < 1 ? p : q, f = Math.min(1, k < 1 ? k : k - 1); if (k > 2) { dot.setAttribute('cx', -99); return; }
      const c = w.getPointAtLength(w.getTotalLength() * f); dot.setAttribute('cx', c.x); dot.setAttribute('cy', c.y); requestAnimationFrame(go);
    };
    requestAnimationFrame(go);
  };
  asks.forEach(a => a.addEventListener('click', () => choose(a)));
  new ResizeObserver(lines).observe(os); document.fonts.ready.then(lines);
}

{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  const bar = $('.detect'), next = $('.next'), st = $('.st'), items = $$('[data-c]');
  let hits = [], at = -1;
  const go = i => {
    hits.forEach(h => h.classList.remove('now'));
    at = i % hits.length;
    hits[at].classList.add('now');
    hits[at].scrollIntoView({block: 'center'});
    st.textContent = `Match ${at + 1} of ${hits.length}`;
  };
  $$('.cls button').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    $$('.cls button').forEach(x => x.setAttribute('aria-pressed', x === b && on));
    items.forEach(i => { i.classList.remove('hit', 'now'); i.removeAttribute('data-l'); });
    hits = on ? items.filter(i => i.dataset.c.split(' ').includes(b.dataset.k)) : [];
    hits.forEach(h => { h.classList.add('hit'); h.dataset.l = b.textContent; });
    at = -1;
    next.hidden = !on;
    bar.classList.toggle('on', on);
    st.textContent = on ? `${hits.length} matches` : '';
  }));
  next.addEventListener('click', () => go(at + 1));

  const flow = $('.flow'), msg = $('.say p');
  const said = {ok: 'Published to the channel.', edit: 'Back to the draft with your notes.', no: 'Rejected. Nothing goes live.'};
  $$('.say button').forEach(b => b.addEventListener('click', () => { flow.dataset.s = b.dataset.a; msg.textContent = said[b.dataset.a]; }));

  $('#print').addEventListener('click', () => print());

  if (matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
    const ret = $('.ret'), tag = $('b', ret), box = [0, 0, 0, 0];
    const names = [['.intro dl div', 'result'], ['.who', 'company'], ['.pic', 'proof'], ['.phone', 'rendered from code'], ['.facts>div', 'fact'], ['.mail', 'best way to reach me']];
    let el = null, run = false;
    const tick = () => {
      if (!el) { run = false; return; }
      const r = el.getBoundingClientRect(), to = [r.left - 10, r.top - 10, r.width + 20, r.height + 20];
      to.forEach((v, i) => box[i] += (v - box[i]) * .24);
      ret.style.transform = `translate(${box[0]}px,${box[1]}px)`;
      ret.style.width = box[2] + 'px';
      ret.style.height = box[3] + 'px';
      requestAnimationFrame(tick);
    };
    addEventListener('pointermove', e => {
      const t = e.target.closest ? names.map(([s, n]) => [e.target.closest(s), n]).find(x => x[0]) : null;
      if ((t && t[0]) === el) return;
      if (t) {
        if (!el) { const r = t[0].getBoundingClientRect(); box.splice(0, 4, r.left - 40, r.top - 40, r.width + 80, r.height + 80); }
        el = t[0]; tag.textContent = t[1]; ret.style.opacity = 1;
        if (!run) { run = true; tick(); }
      } else { el = null; ret.style.opacity = 0; }
    }, {passive: true});
  }

  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const seen = (el, f) => new IntersectionObserver(e => f(e[0].isIntersecting), {rootMargin: '60px'}).observe(el);

  const fig = $('.hero figure'), pic = $('img', fig), lens = $('.lens'), eye = $('.eye');
  const edges = () => {
    const w = 432, h = 592, a = document.createElement('canvas'); a.width = w; a.height = h;
    const x = a.getContext('2d', {willReadFrequently: true}); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(pic, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h), out = x.createImageData(w, h);
    for (let i = 0; i < g.length; i++) g[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    for (let y = 0; y < h; y++) for (let q = 0; q < w; q++) {
      const i = y * w + q; let m = 0;
      if (y && q && y < h - 1 && q < w - 1) {
        const gx = g[i - w + 1] + 2 * g[i + 1] + g[i + w + 1] - g[i - w - 1] - 2 * g[i - 1] - g[i + w - 1];
        const gy = g[i + w - 1] + 2 * g[i + w] + g[i + w + 1] - g[i - w - 1] - 2 * g[i - w] - g[i - w + 1];
        m = Math.min(1, Math.max(0, Math.hypot(gx, gy) / 95 - .12));
      }
      out.data.set([28 + 227 * m, 59 + 147 * m, 224 - 193 * m, 255], i * 4);
    }
    x.putImageData(out, 0, 0);
    lens.getContext('2d').drawImage(a, 0, 0, lens.width, lens.height);
    const L = {x: .14, y: .3}, T = {x: .14, y: .3}; let mine = 0, on = true;
    const put = () => {
      lens.style.clipPath = `inset(${L.y * 100}% ${(1 - L.x - .3) * 100}% ${(1 - L.y - .19) * 100}% ${L.x * 100}%)`;
      eye.style.left = L.x * 100 + '%'; eye.style.top = L.y * 100 + '%';
    };
    eye.style.opacity = 1; put();
    if (calm) return;
    $('.hero').addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = fig.getBoundingClientRect();
      T.x = Math.min(.72, Math.max(-.02, (e.clientX - r.left) / r.width - .15)); T.y = Math.min(.8, Math.max(.02, (e.clientY - r.top) / r.height - .095)); mine = performance.now();
    }, {passive: true});
    const step = t => {
      if (!on) return;
      if (t - mine > 2500 || !mine) { T.x = .35 + .3 * Math.sin(t / 2300); T.y = .36 + .22 * Math.sin(t / 3400 + 1); }
      L.x += (T.x - L.x) * .09; L.y += (T.y - L.y) * .09; put(); requestAnimationFrame(step);
    };
    seen(fig, v => { const was = on; on = v; if (v && !was) requestAnimationFrame(step); });
    requestAnimationFrame(step);
  };
  pic.complete ? edges() : pic.addEventListener('load', edges);

  const cv = $('#street'), k = cv.getContext('2d'), hold = $('#hold'), thr = $('#thr');
  let W = 0, H = 0, S = 1, X0 = 0, objs = [], play = !calm, vis = false, last = 0, busy = false;
  const rnd = (a, b) => a + Math.random() * (b - a), any = a => a[Math.floor(Math.random() * a.length)];
  const lane = i => H * [.27, .41, .59, .73][i], walk = i => H * [.1, .9][i];
  const seed = () => {
    objs = []; let id = 1; const n = Math.max(3, Math.round(W / 380));
    for (let l = 0; l < 4; l++) for (let i = 0; i < n; i++) {
      const bus = l === 3 && i === 0;
      objs.push({t: bus ? 'bus' : 'car', w: (bus ? 190 : 104) * S, h: (bus ? 54 : 48) * S, x: (i + .2 + Math.random() * .3) * (W + 260) / n, l, v: [-92, -70, 78, 60][l] * S, c: bus ? '#FFCE1F' : any(['#fff', '#E4002B', '#1C3BE0', '#aeb4c2', '#fff']), p: rnd(.62, .97), id: id++, f: rnd(0, 9)});
    }
    for (let i = 0; i < Math.max(5, W / 150); i++) {
      const b = i % 4 === 3;
      objs.push({t: b ? 'bike' : 'person', w: (b ? 66 : 34) * S, h: (b ? 28 : 34) * S, x: rnd(0, W), s: i % 2, o: rnd(-.03, .03), v: any([-1, 1]) * (b ? rnd(48, 60) : rnd(16, 28)) * S, c: any(['#E4002B', '#1C3BE0', '#101114', '#fff']), p: rnd(.42, .93), id: id++, f: rnd(0, 9)});
    }
  };
  const rr = (x, y, w, h, r, c) => { k.fillStyle = c; k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
  const dot = (x, y, r, c) => { k.fillStyle = c; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
  const shape = (o, y, t) => {
    k.save(); k.translate(o.x, y); if (o.v < 0) k.scale(-1, 1);
    const w = o.w, h = o.h;
    if (o.t === 'car' || o.t === 'bus') {
      rr(-w / 2 + 5, -h / 2 + 8, w, h, h * .24, 'rgba(0,0,0,.38)'); rr(-w / 2, -h / 2, w, h, h * .24, o.c);
      if (o.t === 'car') {
        rr(-w * .3, -h * .4, w * .54, h * .8, h * .18, '#1a2233'); rr(-w * .17, -h * .36, w * .27, h * .72, h * .1, o.c);
        rr(-w * .15, -h * .36, w * .23, h * .16, 3, 'rgba(255,255,255,.28)');
      } else { rr(w * .4, -h * .4, w * .07, h * .8, 4, '#1a2233'); for (let i = 0; i < 3; i++) rr(-w * .4 + i * w * .26, -h * .24, w * .18, h * .48, 5, 'rgba(0,0,0,.14)'); }
      rr(w / 2 - 6, -h * .4, 6, h * .22, 3, '#fff7c9'); rr(w / 2 - 6, h * .18, 6, h * .22, 3, '#fff7c9');
      rr(-w / 2, -h * .4, 4, h * .22, 2, '#ff5a4a'); rr(-w / 2, h * .18, 4, h * .22, 2, '#ff5a4a');
    } else {
      const u = 34 * S, q = Math.sin(t / 140 + o.f) * u * .13;
      if (o.t === 'bike') { rr(-w / 2, -2, w, 4, 2, '#101114'); rr(w * .24, -h * .42, 4, h * .84, 2, '#101114'); }
      else { rr(q - u * .02, -u * .27, u * .26, u * .17, 4, '#101114'); rr(-q - u * .02, u * .1, u * .26, u * .17, 4, '#101114'); }
      k.fillStyle = 'rgba(0,0,0,.22)'; k.beginPath(); k.ellipse(4, 6, u * .24, u * .42, 0, 0, 7); k.fill();
      k.fillStyle = o.c; k.beginPath(); k.ellipse(0, 0, u * .22, u * .4, 0, 0, 7); k.fill(); dot(2, 0, u * .19, '#5b3b28');
    }
    k.restore();
  };
  const draw = t => {
    k.fillStyle = '#d9dce3'; k.fillRect(0, 0, W, H);
    k.strokeStyle = '#c5c9d3'; k.lineWidth = 1; k.beginPath(); for (let x = 0; x < W; x += 46 * S) { k.moveTo(x, 0); k.lineTo(x, H); } k.stroke();
    k.fillStyle = '#2c303a'; k.fillRect(0, H * .19, W, H * .62); k.fillStyle = '#fff'; k.fillRect(0, H * .19, W, 5); k.fillRect(0, H * .81 - 5, W, 5);
    k.fillStyle = '#FFCE1F'; k.fillRect(0, H * .5 - 6, W, 4); k.fillRect(0, H * .5 + 2, W, 4);
    k.fillStyle = 'rgba(255,255,255,.75)'; for (let x = 20; x < W; x += 96 * S) { k.fillRect(x, H * .34, 48 * S, 4); k.fillRect(x, H * .66, 48 * S, 4); }
    for (let i = 0, x = 60; x < W; x += 230 * S, i++) { const y = i % 2 ? H * .975 : H * .025, r = 34 * S; dot(x + 6, y + 8, r, 'rgba(0,0,0,.18)'); dot(x, y, r, '#2f7d4a'); dot(x - r * .25, y - r * .25, r * .62, '#46a062'); }
    const lim = thr.value / 100, n = [0, 0, 0], Y = o => o.l === undefined ? walk(o.s) + o.o * H : lane(o.l);
    objs.forEach(o => shape(o, Y(o), t));
    k.font = `700 ${W < 700 ? 12 : 14}px Archivo,sans-serif`; k.textBaseline = 'middle';
    objs.forEach(o => {
      const c = Math.min(.99, o.p + Math.sin(t / 700 + o.f) * .045); if (c < lim || o.x < X0 + o.w / 2 || o.x > W + o.w / 2) return;
      const g = o.t === 'person' ? 1 : o.t === 'bike' ? 2 : 0, col = ['#FFCE1F', '#E4002B', '#1C3BE0'][g]; n[g]++;
      const j = Math.sin(t / 90 + o.f) * .8, x = o.x - o.w / 2 - 7 + j, y = Y(o) - o.h / 2 - 7, tx = `${o.t} ${c.toFixed(2)}`, tw = k.measureText(tx).width + 12;
      k.strokeStyle = col; k.lineWidth = 3; k.strokeRect(x, y, o.w + 14, o.h + 14);
      k.fillStyle = col; const up = y > 24 ? y - 21 : y + o.h + 14; k.fillRect(x - 1.5, up, tw, 21); k.fillStyle = g ? '#fff' : '#101114'; k.fillText(tx, x + 5, up + 11);
    });
    n.forEach((v, i) => { const e = $('#c' + i); if (e.textContent !== String(v)) e.textContent = v; });
  };
  const loop = t => {
    if (!play || !vis) { busy = false; return; }
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
    objs.forEach(o => { o.x += o.v * dt; const m = 130 + o.w; if (o.x > W + m) o.x = -m; if (o.x < -m) o.x = W + m; });
    draw(t); requestAnimationFrame(loop);
  };
  const start = () => { if (!busy && play && vis) { busy = true; last = performance.now(); requestAnimationFrame(loop); } };
  const size = () => {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), fresh = Math.abs(r.width - W) > 1;
    W = r.width; H = r.height; S = H < 400 ? .62 : 1; const pr = $('.panel').getBoundingClientRect(); X0 = pr.top < r.bottom - 5 ? pr.right - r.left : 0; cv.width = W * d; cv.height = H * d; k.setTransform(d, 0, 0, d, 0, 0); if (fresh) seed(); draw(performance.now());
  };
  new ResizeObserver(size).observe(cv); seen(cv, v => { vis = v; start(); });
  thr.addEventListener('input', () => { $('#thv').textContent = thr.value + '%'; if (!play) draw(performance.now()); });
  const say = () => { hold.textContent = play ? 'Pause video' : 'Play video'; };
  hold.removeAttribute('aria-pressed'); say();
  hold.addEventListener('click', () => { play = !play; say(); start(); });

  const film = $('video'); let own = false;
  if (!calm) new IntersectionObserver(e => { if (e[0].isIntersecting) { if (!own) film.play().catch(() => {}); } else if (!film.paused) { own = false; film.pause(); } }, {threshold: .5}).observe(film);
  film.addEventListener('pause', () => { const r = film.getBoundingClientRect(); own = r.top < innerHeight && r.bottom > 0 && !document.hidden; });
}

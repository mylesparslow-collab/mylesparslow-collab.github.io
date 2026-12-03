/* Off the Shelf: shelves of project cards with real physics, and three cats who clear them. */
(function () {
  'use strict';
  var M = window.Matter;
  if (!M) return;
  var D = JSON.parse(document.getElementById('q-data').textContent);
  var $ = function (s, p) { return (p || document).querySelector(s); };
  var $$ = function (s, p) { return Array.prototype.slice.call((p || document).querySelectorAll(s)); };
  var root = document.documentElement, room = $('#room'), wall = $('#wall');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var engine = M.Engine.create({ enableSleeping: true });
  var world = engine.world;
  var tiles = {}, order = [];
  $$('.t', wall).forEach(function (el) {
    var id = el.dataset.id;
    tiles[id] = { id: id, el: el, area: el.dataset.area, best: !!el.dataset.best, body: null, home: null, pinned: true, row: 0 };
    order.push(id);
  });
  var G = { W: 0, H: 0, tw: 0, th: 0, pad: 0, rows: 0, shelf: [], floor: 0 };
  var area = 'best', active = [], leaving = [], tweens = [], fixtures = [], planks = [];
  var cats = [], laser = false, ptr = { x: -1, y: -1, on: false };

  /* ---------------- layout ---------------- */
  function ids(key) { return order.filter(function (id) { return key === 'best' ? tiles[id].best : tiles[id].area === key; }); }

  function layout() {
    var W = wall.clientWidth, small = W < 700;
    var pad = small ? 14 : Math.max(26, Math.round(W * 0.03));
    var n = active.length, gap = small ? 10 : 16, head = small ? 34 : 44, floorH = small ? 120 : 132;
    var H0 = Math.max(330, window.innerHeight - wall.getBoundingClientRect().top - window.scrollY - floorH);
    var maxTw = small ? 150 : 236, minTw = small ? 84 : 104, tw, th, c, rows;
    var best = 0;
    for (var rr = 1; rr <= n; rr++) {
      var cc = Math.ceil(n / rr), w = Math.min(maxTw, Math.floor((W - 2 * pad + gap) / cc - gap), Math.floor((H0 / rr - 26 - head) / 0.62));
      if (w >= minTw && w > best) { best = w; rows = rr; }
    }
    if (!best) { best = minTw; }
    tw = best;
    c = Math.max(1, Math.floor((W - 2 * pad + gap) / (tw + gap)));
    rows = Math.ceil(n / c);
    c = Math.ceil(n / rows);
    th = Math.round(tw * 0.62) + 26;
    var rowH = Math.max(th + head, Math.floor(H0 / rows));
    rowH = Math.min(rowH, th + head + 110);
    var H = rows * rowH + floorH + 14;
    G = { W: W, H: H, tw: tw, th: th, pad: pad, rows: rows, shelf: [], floor: H - floorH + 62 };
    wall.style.height = H + 'px';
    wall.style.setProperty('--fs', clamp(tw / 11.5, 10.5, 15.5) + 'px');

    fixtures.forEach(function (b) { M.World.remove(world, b); }); fixtures = [];
    planks.forEach(function (p) { p.remove(); }); planks = [];
    function plank(x, y, w, cls) {
      var p = document.createElement('div'); p.className = 'plank' + (cls || '');
      p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.width = w + 'px';
      wall.insertBefore(p, wall.firstChild); planks.push(p);
    }
    for (var r = 0; r < rows; r++) {
      var y = r * rowH + head - 10 + th;
      G.shelf.push(y);
      fixtures.push(M.Bodies.rectangle(W / 2, y + 8, W - 2 * pad + 24, 16, { isStatic: true, friction: 0.7 }));
      plank(pad - 12, y, W - 2 * pad + 24);
    }
    fixtures.push(M.Bodies.rectangle(W / 2, G.floor + 100, W + 400, 200, { isStatic: true, friction: 0.8 }));
    plank(-20, G.floor, W + 40, ' plank--floor');
    fixtures.push(M.Bodies.rectangle(-40, H / 2 - 600, 80, H + 2400, { isStatic: true }));
    fixtures.push(M.Bodies.rectangle(W + 40, H / 2 - 600, 80, H + 2400, { isStatic: true }));
    M.World.add(world, fixtures);

    active.forEach(function (id, i) {
      var t = tiles[id], row = Math.floor(i / c), k = i % c;
      var inRow = Math.min(c, n - row * c), rowW = inRow * tw + (inRow - 1) * gap;
      t.row = row;
      t.home = { x: (W - rowW) / 2 + k * (tw + gap) + tw / 2, y: G.shelf[row] - th / 2, a: rnd(-0.035, 0.035) };
      t.el.style.width = tw + 'px'; t.el.style.height = th + 'px';
      if (t.body) M.World.remove(world, t.body);
      t.body = M.Bodies.rectangle(t.home.x, t.home.y, tw, th, { restitution: 0.22, friction: 0.55, frictionAir: 0.012, density: 0.002, chamfer: { radius: 8 } });
      M.Body.setAngle(t.body, t.home.a);
      M.Body.setStatic(t.body, true);
      M.World.add(world, t.body);
      t.pinned = true; t.el.classList.remove('is-loose');
      put(t);
    });
    cats.forEach(function (cat) {
      cat.s = Math.min(cat.s, rows); cat.y = surf(cat.s); cat.x = clamp(cat.x, pad + 40, W - pad - 40);
      cat.state = 'idle'; cat.t = rnd(0.6, 1.8); cat.w = cat.el.offsetWidth; cat.h = cat.el.offsetHeight;
    });
  }
  function surf(s) { return s >= G.rows ? G.floor : G.shelf[s]; }
  function put(t) {
    var p = t.body.position;
    t.el.style.transform = 'translate(' + (p.x - G.tw / 2).toFixed(1) + 'px,' + (p.y - G.th / 2).toFixed(1) + 'px) rotate(' + t.body.angle.toFixed(3) + 'rad)';
  }
  function unpin(t, vx, vy, av) {
    if (!t.pinned || !t.body) return false;
    M.Body.setStatic(t.body, false);
    M.Sleeping.set(t.body, false);
    M.Body.setVelocity(t.body, { x: vx || 0, y: vy || 0 });
    M.Body.setAngularVelocity(t.body, av || 0);
    t.pinned = false; t.el.classList.add('is-loose'); t.el.classList.remove('drop');
    return true;
  }
  function loose() { return active.filter(function (id) { return !tiles[id].pinned; }); }

  function tidy() {
    loose().forEach(function (id, i) {
      var t = tiles[id], p = t.body.position;
      M.Body.setStatic(t.body, true);
      tweens.push({ t: t, x0: p.x, y0: p.y, a0: t.body.angle % (Math.PI * 2), p: -i * 0.03 });
    });
  }
  function shake() {
    room.classList.remove('is-shake'); void room.offsetWidth; room.classList.add('is-shake');
    active.forEach(function (id) {
      var t = tiles[id];
      if (t.pinned) { if (Math.random() < 0.4) unpin(t, rnd(-5, 5), rnd(-7, -2), rnd(-0.2, 0.2)); }
      else { M.Sleeping.set(t.body, false); M.Body.setVelocity(t.body, { x: rnd(-9, 9), y: rnd(-13, -5) }); M.Body.setAngularVelocity(t.body, rnd(-0.3, 0.3)); }
    });
  }

  /* ---------------- switching shelves ---------------- */
  function setArea(key, first) {
    var A = D.areas.filter(function (a) { return a.key === key; })[0];
    if (!A) return;
    area = key;
    $$('.tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.area === key)); });
    room.style.setProperty('--c1', A.col[0]); room.style.setProperty('--c2', A.col[1]); room.style.setProperty('--c3', A.col[2]);
    root.style.setProperty('--pop', A.pop);
    bgTarget(A.col);
    tweens = [];
    var old = active.slice(), next = ids(key);
    /* the old cards are swept off: they fall straight through the floor */
    old.forEach(function (id) {
      var t = tiles[id];
      if (next.indexOf(id) > -1 && false) return;
      if (t.pinned) unpin(t, rnd(-7, 7), rnd(-9, -3), rnd(-0.25, 0.25));
      t.body.collisionFilter.mask = 0;
      leaving.push({ el: t.el, body: t.body, life: 0.9 });
      t.body = null;
    });
    var go = function () {
      leaving.forEach(function (l) { M.World.remove(world, l.body); if (next.indexOf(l.el.dataset.id) < 0) l.el.classList.remove('on'); });
      leaving = [];
      active = next;
      layout();
      active.forEach(function (id, i) {
        var el = tiles[id].el;
        el.classList.remove('drop'); void el.offsetWidth;
        el.style.setProperty('--d', (i * 0.028).toFixed(3) + 's');
        var im = el.querySelector('img'); if (im) im.loading = 'eager';
        el.classList.add('on', 'drop');
      });
      hideSay();
    };
    if (first || reduced || !old.length) go(); else setTimeout(go, 520);
    try { history.replaceState(null, '', key === 'best' ? location.pathname : '#' + key); } catch (e) {}
  }

  /* ---------------- pointer: pick up, throw, open ---------------- */
  var drag = null, moved = false;
  function local(e) { var r = wall.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  wall.addEventListener('pointerdown', function (e) {
    var el = e.target.closest && e.target.closest('.t');
    moved = false;
    if (!el || e.button || e.pointerType === 'touch') return;
    var t = tiles[el.dataset.id];
    if (!t || !t.body) return;
    drag = { t: t, p0: local(e), c: null, id: e.pointerId };
  });
  window.addEventListener('pointermove', function (e) {
    var p = local(e);
    ptr.x = p.x; ptr.y = p.y; ptr.on = p.y > -40 && p.y < G.H;
    if (laser) dot.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    if (!drag) return;
    if (!drag.c) {
      if (Math.hypot(p.x - drag.p0.x, p.y - drag.p0.y) < 7) return;
      moved = true;
      unpin(drag.t, 0, 0, 0);
      M.Sleeping.set(drag.t.body, false);
      var b = drag.t.body;
      drag.c = M.Constraint.create({ pointA: { x: p.x, y: p.y }, bodyB: b, pointB: { x: drag.p0.x - b.position.x, y: drag.p0.y - b.position.y }, stiffness: 0.16, damping: 0.12, length: 0 });
      M.World.add(world, drag.c);
      drag.t.el.classList.add('is-held');
    }
    drag.c.pointA.x = p.x; drag.c.pointA.y = p.y;
    M.Sleeping.set(drag.t.body, false);
  });
  window.addEventListener('pointerup', function () {
    if (!drag) return;
    if (drag.c) { M.World.remove(world, drag.c); drag.t.el.classList.remove('is-held'); }
    drag = null;
  });
  wall.addEventListener('dragstart', function (e) { e.preventDefault(); });
  wall.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('.t');
    if (!el) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (moved) { moved = false; return; }
    peek(el.dataset.id);
  });

  /* ---------------- the project card ---------------- */
  var dlg = $('#peek');
  function peek(id) {
    var c = D.cases[id];
    if (!c || !dlg.showModal) { location.href = id + '/'; return; }
    $('#peek-img').src = c.img || '';
    $('#peek-img').parentNode.hidden = !c.img;
    var w = $('#peek-w'); w.textContent = '';
    [c.area, c.tier].forEach(function (x) { if (x) { var s = document.createElement('span'); s.textContent = x; w.appendChild(s); } });
    $('#peek-t').textContent = c.t; $('#peek-s').textContent = c.s; $('#peek-l').textContent = c.l;
    var go = $('#peek-go');
    go.hidden = !c.go; if (c.go) { go.textContent = c.go[0]; go.href = c.go[1]; }
    $('#peek-more').href = id + '/';
    if (dlg.open) dlg.close();
    dlg.showModal();
  }
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------------- cats ---------------- */
  var catSVG = window.qCat;
  D.cats.forEach(function (c, i) {
    var el = document.createElement('div');
    el.className = 'cat'; el.innerHTML = catSVG(c.key); el.title = c.name;
    wall.appendChild(el);
    var cat = { key: c.key, name: c.name, says: c.says, picks: c.picks, n: 0, el: el, s: i, x: 0, y: 0, dir: i === 1 ? -1 : 1, state: 'idle', t: 0.9 + i * 0.9, first: true, w: 118, h: 92, lift: 0 };
    el.addEventListener('click', function (e) { e.stopPropagation(); pet(cat); });
    cats.push(cat);
  });
  var say = document.createElement('div'); say.className = 'say'; say.hidden = true; wall.appendChild(say);
  var sayCat = null, sayT = 0;
  function hideSay() { say.hidden = true; sayCat = null; }
  function pet(cat) {
    cat.state = 'purr'; cat.t = 3.2; cls(cat, 'purr');
    var id = cat.picks[cat.n++ % cat.picks.length], c = D.cases[id];
    say.textContent = '';
    var b = document.createElement('b'); b.textContent = 'Prrr.';
    var sp = document.createElement('span'); sp.textContent = cat.says + ' ' + c.t + '. ';
    var bt = document.createElement('button'); bt.type = 'button'; bt.textContent = 'Show me';
    bt.addEventListener('click', function (e) { e.stopPropagation(); peek(id); });
    say.appendChild(b); say.appendChild(sp); say.appendChild(bt);
    say.hidden = false; sayCat = cat; sayT = 6;
  }
  function cls(cat, c) { cat.el.className = 'cat' + (cat.dir < 0 ? ' left' : '') + (c ? ' ' + c : ''); }
  function jumpTo(cat, s, x) {
    cat.state = 'jump'; cat.p = 0; cat.x0 = cat.x; cat.y0 = cat.y; cat.s1 = s; cat.x1 = clamp(x, G.pad + 40, G.W - G.pad - 40); cat.y1 = surf(s);
    cat.dir = cat.x1 >= cat.x0 ? 1 : -1; cls(cat, 'jump');
  }
  function pinnedOn(s) { return active.map(function (id) { return tiles[id]; }).filter(function (t) { return t.pinned && t.row === s; }); }
  function think(cat) {
    var mine = cat.s < G.rows ? pinnedOn(cat.s) : [], r = Math.random();
    if (mine.length && (cat.first || r < 0.62)) {
      cat.first = false;
      var t = mine[Math.floor(Math.random() * mine.length)];
      cat.target = t; cat.side = cat.x < t.home.x ? 1 : -1;
      cat.tx = t.home.x - cat.side * (G.tw / 2 + cat.w * 0.2);
      cat.state = 'walk'; return;
    }
    cat.first = false;
    if (r < 0.86 || !mine.length) {
      var opts = [];
      for (var s = 0; s <= G.rows; s++) if (s !== cat.s && (s === G.rows ? r > 0.8 : pinnedOn(s).length)) opts.push(s);
      if (opts.length) { jumpTo(cat, opts[Math.floor(Math.random() * opts.length)], cat.x + rnd(-120, 120)); return; }
    }
    cat.target = null; cat.tx = rnd(G.pad + 50, G.W - G.pad - 50); cat.state = 'walk';
  }
  function stepCat(cat, dt, i) {
    var lo = G.pad + 40, hi = G.W - G.pad - 40;
    if (cat.state === 'jump') {
      cat.p += dt / 0.48;
      var p = Math.min(1, cat.p);
      cat.x = cat.x0 + (cat.x1 - cat.x0) * p;
      cat.y = cat.y0 + (cat.y1 - cat.y0) * p - Math.sin(Math.PI * p) * 80;
      if (p >= 1) { cat.s = cat.s1; cat.y = cat.y1; cat.state = 'idle'; cat.t = laser ? 0 : rnd(0.3, 1.1); cls(cat, ''); }
    } else if (cat.state === 'purr') {
      cat.t -= dt; if (cat.t <= 0) { cat.state = 'idle'; cat.t = 0.4; cls(cat, ''); }
    } else if (laser && ptr.on) {
      var want = G.rows;
      for (var s = 0; s < G.rows; s++) if (G.shelf[s] >= ptr.y - 14) { want = s; break; }
      var px = clamp(ptr.x + (i - 1) * 54, lo, hi);
      if (want !== cat.s) jumpTo(cat, want, cat.x + clamp(px - cat.x, -150, 150));
      else {
        var d = px - cat.x;
        if (Math.abs(d) > 10) {
          cat.dir = d > 0 ? 1 : -1; cat.x += cat.dir * Math.min(Math.abs(d), 330 * dt); cls(cat, 'run');
          pinnedOn(cat.s).forEach(function (t) { if (Math.abs(t.home.x - cat.x) < G.tw / 2 + 12) unpin(t, cat.dir * rnd(5, 10), rnd(-6, -2), cat.dir * rnd(0.05, 0.25)); });
        } else cls(cat, 'swat');
      }
      cat.state = cat.state === 'jump' ? 'jump' : 'idle'; cat.t = 0.5;
    } else if (cat.state === 'idle') {
      cat.t -= dt; if (cat.t <= 0) think(cat);
      else if (Math.random() < 0.006) { cat.el.classList.add('blink'); setTimeout(function () { cat.el.classList.remove('blink'); }, 140); }
    } else if (cat.state === 'walk') {
      var dx = clamp(cat.tx, lo, hi) - cat.x;
      if (Math.abs(dx) < 3) {
        if (cat.target && cat.target.pinned) { cat.state = 'swat'; cat.t = 0.36; cat.did = false; cat.dir = cat.side; cls(cat, 'swat'); }
        else { cat.state = 'idle'; cat.t = rnd(0.7, 2.4); cls(cat, ''); }
      } else { cat.dir = dx > 0 ? 1 : -1; cat.x += cat.dir * Math.min(Math.abs(dx), 96 * dt); cls(cat, 'walk'); }
    } else if (cat.state === 'swat') {
      cat.t -= dt;
      if (!cat.did && cat.t < 0.2) { cat.did = true; if (cat.target) unpin(cat.target, cat.side * rnd(4.5, 8), rnd(-6, -2.5), cat.side * rnd(0.04, 0.2)); }
      if (cat.t <= 0) { cat.state = 'idle'; cat.t = rnd(0.9, 2.6); cls(cat, ''); }
    }
    cat.el.style.transform = 'translate(' + (cat.x - cat.w / 2).toFixed(1) + 'px,' + (cat.y - cat.h + 3).toFixed(1) + 'px)';
    cat.el.style.zIndex = cat.state === 'jump' ? 6 : 4;
  }

  /* ---------------- the moving wall colour ---------------- */
  var bg = $('#bg'), gl = null, U = {}, colNow = null, colTo = null;
  function hex(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
  function bgTarget(cols) { colTo = cols.map(hex); if (!colNow) colNow = colTo.map(function (c) { return c.slice(); }); }
  (function () {
    try { gl = bg.getContext('webgl', { antialias: false, alpha: false }); } catch (e) {}
    if (!gl) { bg.hidden = true; return; }
    var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var fs = 'precision mediump float;uniform vec2 r;uniform float t;uniform vec3 a;uniform vec3 b;uniform vec3 c;' +
      'void main(){vec2 p=gl_FragCoord.xy/r.y;float tt=t*.11;vec2 q=p*1.55;' +
      'for(int i=1;i<5;i++){float f=float(i);q+=vec2(sin(q.y*1.05*f+tt*1.3+f*1.9),cos(q.x*.95*f-tt+f*2.7))*.62/f;}' +
      'float v=.5+.5*sin(q.x*1.25+q.y*.85+tt);float w=.5+.5*sin(q.y*1.7-q.x*.55-tt*1.4);' +
      'vec3 col=mix(a,b,smoothstep(.12,.88,v));col=mix(col,c,smoothstep(.5,.97,w)*.9);' +
      'float s=pow(.5+.5*sin((q.x-q.y)*5.5+tt*2.2),8.);col+=s*.09;col*=.94+.06*sin(q.x*3.);' +
      'gl_FragColor=vec4(col,1.);}';
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; bg.hidden = true; return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['r', 't', 'a', 'b', 'c'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
  })();
  function drawBg(time) {
    if (!gl || !colNow) return;
    var w = Math.max(2, Math.round(bg.clientWidth / 2)), h = Math.max(2, Math.round(bg.clientHeight / 2));
    if (bg.width !== w || bg.height !== h) { bg.width = w; bg.height = h; gl.viewport(0, 0, w, h); }
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) colNow[i][j] += (colTo[i][j] - colNow[i][j]) * 0.06;
    gl.uniform2f(U.r, w, h); gl.uniform1f(U.t, reduced ? 12 : time / 1000);
    gl.uniform3fv(U.a, colNow[0]); gl.uniform3fv(U.b, colNow[1]); gl.uniform3fv(U.c, colNow[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* ---------------- controls ---------------- */
  var dot = $('#dot'), floorn = $('#floorn');
  $$('.tab').forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.area !== area) setArea(b.dataset.area); }); });
  $('#tidy').addEventListener('click', tidy);
  $('#shake').addEventListener('click', shake);
  $('#laser').addEventListener('click', function () {
    laser = !laser; this.setAttribute('aria-pressed', String(laser)); root.classList.toggle('is-laser', laser);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && laser && !dlg.open) $('#laser').click(); });
  var rz;
  window.addEventListener('resize', function () {
    clearTimeout(rz); rz = setTimeout(function () { if (Math.abs(wall.clientWidth - G.W) > 4) { tweens = []; layout(); } }, 180);
  });

  /* ---------------- loop ---------------- */
  var last = 0, lastN = -1;
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    if (document.hidden) return;
    M.Engine.update(engine, 1000 / 60);
    var n = 0;
    for (var i = 0; i < active.length; i++) {
      var t = tiles[active[i]];
      if (t.pinned || !t.body) continue;
      n++;
      if (t.body.position.y > G.H + 500 || t.body.position.y < -3000) { M.Body.setPosition(t.body, { x: t.home.x, y: -200 }); M.Body.setVelocity(t.body, { x: 0, y: 0 }); }
      put(t);
    }
    for (i = leaving.length - 1; i >= 0; i--) {
      var l = leaving[i], p = l.body.position;
      l.el.style.transform = 'translate(' + (p.x - G.tw / 2).toFixed(1) + 'px,' + (p.y - G.th / 2).toFixed(1) + 'px) rotate(' + l.body.angle.toFixed(3) + 'rad)';
    }
    for (i = tweens.length - 1; i >= 0; i--) {
      var w = tweens[i]; w.p += dt / 0.55;
      var k = clamp(w.p, 0, 1), e = 1 - Math.pow(1 - k, 3), h = w.t.home;
      if (!w.t.body) { tweens.splice(i, 1); continue; }
      M.Body.setPosition(w.t.body, { x: w.x0 + (h.x - w.x0) * e, y: w.y0 + (h.y - w.y0) * e - Math.sin(Math.PI * k) * 40 });
      M.Body.setAngle(w.t.body, w.a0 + (h.a - w.a0) * e);
      put(w.t);
      if (k >= 1) { w.t.pinned = true; w.t.el.classList.remove('is-loose'); tweens.splice(i, 1); }
    }
    n -= tweens.length;
    if (n !== lastN) { lastN = n; floorn.textContent = n > 0 ? n + (n === 1 ? ' project' : ' projects') + ' knocked off' : ''; }
    for (i = 0; i < cats.length; i++) stepCat(cats[i], dt, i);
    if (sayCat) {
      sayT -= dt;
      var sy = sayCat.y - sayCat.h - say.offsetHeight - 12, below = sy < 4;
      say.classList.toggle('below', below);
      say.style.transform = 'translate(' + clamp(sayCat.x - 40, 8, G.W - 262).toFixed(0) + 'px,' + (below ? sayCat.y + 26 : sy).toFixed(0) + 'px)';
      if (sayT <= 0) hideSay();
    }
    drawBg(now);
  }

  var start = (location.hash || '').slice(1);
  setArea(D.areas.some(function (a) { return a.key === start; }) ? start : 'best', true);
  cats.forEach(function (cat, i) { cat.s = Math.min(i, G.rows); cat.y = surf(cat.s); cat.x = [G.pad + 70, G.W - G.pad - 70, G.W / 2][i]; });
  if (reduced) cats.forEach(function (cat) { cat.state = 'purr'; cat.t = 1e9; });
  requestAnimationFrame(frame);
})();

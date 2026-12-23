/* Dibujo de la isla de noche: aurora, montañas, pueblos, convoy y nieve. Lo usan index.html y briefing.html. */
window.Escena = (() => {
  const LUCES = ['#ff4d4d', '#ffc94d', '#4fd38a', '#6fb7ff'];
  const TRAMO = 900;                       // distancia que recorre el convoy por escena
  const PISO = 205;                        // alto de la franja de suelo, en unidades
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const box = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  const poly = (c, p, f) => { c.fillStyle = f; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); };
  const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

  function regalo(c, x, y, w, h, col, cinta) {
    box(c, x, y - h, w, h, col);
    box(c, x + w * .42, y - h, w * .16, h, cinta);
    c.strokeStyle = cinta; c.lineWidth = 1.8;
    c.beginPath(); c.ellipse(x + w * .36, y - h - 2, 3.4, 2, .5, 0, 7); c.stroke();
    c.beginPath(); c.ellipse(x + w * .64, y - h - 2, 3.4, 2, -.5, 0, 7); c.stroke();
  }
  const R = '#d32638', V = '#1f8a5f', O = '#ffc94d', N = '#f3f7fc';
  const PILA = [[8,0,17,15,R,O],[27,0,14,12,V,N],[43,0,19,17,O,R],[13,15,15,12,N,R],[29,12,13,13,R,N],[44,17,15,11,V,O],[21,27,16,11,O,V],[38,28,14,11,R,O]];

  function rueda(c, x, giro) {
    disc(c, x, -9, 9, '#10151c'); disc(c, x, -9, 4.4, '#8d9680');
    c.strokeStyle = '#10151c'; c.lineWidth = 1.4;
    for (let k = 0; k < 3; k++) { const a = giro + k * 1.047; c.beginPath(); c.moveTo(x - Math.cos(a) * 4, -9 - Math.sin(a) * 4); c.lineTo(x + Math.cos(a) * 4, -9 + Math.sin(a) * 4); c.stroke(); }
  }
  // HEMTT de perfil, mirando a la derecha. Ocupa 0..128 de ancho, apoyado en y=0.
  function hemtt(c, { carga = false, regalos = 0, giro = 0, lider = false } = {}) {
    const A = '#6d7a4c', B = '#525e38', D = '#39432a';
    box(c, 2, -21, 118, 7, '#232b20');
    if (carga) {
      const n = Math.floor(regalos), f = regalos - n;
      PILA.slice(0, Math.ceil(regalos)).forEach((g, i) => { const cae = i === n ? (1 - f) * (1 - f) * 70 : 0; regalo(c, g[0], -25 - g[1] - cae, g[2], g[3], g[4], g[5]); });
      box(c, 2, -28, 70, 8, A); box(c, 2, -28, 70, 2, '#8c9a66');
      for (const x of [2, 24, 47, 69]) box(c, x, -36, 3, 16, B);
    } else {
      c.fillStyle = A; c.beginPath(); c.moveTo(2, -22); c.lineTo(2, -56); c.quadraticCurveTo(3, -62, 10, -62); c.lineTo(64, -62); c.quadraticCurveTo(71, -62, 72, -56); c.lineTo(72, -22); c.fill();
      for (const x of [15, 29, 43, 57]) box(c, x, -61, 2, 37, B);
      box(c, 2, -30, 70, 9, B);
      box(c, 8, -64, 58, 3, N);
    }
    box(c, 75, -44, 14, 24, B); box(c, 77, -40, 10, 2, D); box(c, 77, -36, 10, 2, D); box(c, 77, -32, 10, 2, D);
    poly(c, [[91, -17], [91, -56], [112, -56], [122, -40], [124, -17]], A);
    poly(c, [[97, -51], [110, -51], [117, -39], [97, -39]], '#ffe2a0');
    box(c, 95, -35, 1.6, 15, D); box(c, 90, -58, 23, 3, N);
    box(c, 118, -23, 9, 7, '#232b20');
    disc(c, 123, -29, 2.6, '#fff3c9');
    if (lider) { const g = c.createRadialGradient(127, -33, 0, 127, -33, 16); g.addColorStop(0, 'rgba(255,70,70,.8)'); g.addColorStop(1, 'rgba(255,70,70,0)'); c.fillStyle = g; c.fillRect(110, -50, 34, 34); disc(c, 126, -34, 4.6, '#ff3b3b'); }
    for (const x of [16, 36, 90, 110]) rueda(c, x, giro);
  }
  function c130(c, t = 0) { // 0..210 de ancho, centrado en y=0
    const A = '#8794a8', B = '#69778e', D = '#48566e';
    poly(c, [[2, -44], [22, -44], [44, -10], [14, -8]], B);
    c.fillStyle = A; c.beginPath(); c.moveTo(6, -10); c.lineTo(50, -16); c.lineTo(168, -16); c.quadraticCurveTo(198, -14, 204, 4); c.quadraticCurveTo(200, 15, 178, 16); c.lineTo(66, 16); c.closePath(); c.fill();
    poly(c, [[176, -13], [190, -9], [196, -2], [178, -3]], '#1d2a44');
    poly(c, [[84, -17], [138, -17], [130, -10], [90, -10]], D);
    for (const x of [106, 128]) { box(c, x - 6, -9, 28, 8, B); c.fillStyle = 'rgba(230,238,250,.45)'; const h = quieto ? 17 : 10 + 8 * Math.abs(Math.sin(t * 30 + x)); c.fillRect(x + 22, -5 - h, 2, h * 2); }
    box(c, 96, 10, 34, 6, D);
    box(c, 74, 5, 4, 13, '#28344b'); box(c, 146, 5, 4, 14, '#28344b');
    disc(c, 4, -44, 2, '#ff5a5a');
  }
  function h1y(c, t = 0) { // 0..130
    const A = '#8794a8', D = '#48566e';
    c.fillStyle = A; c.beginPath(); c.moveTo(4, -14); c.lineTo(62, -16); c.quadraticCurveTo(100, -20, 116, -2); c.quadraticCurveTo(116, 10, 98, 11); c.lineTo(62, 11); c.quadraticCurveTo(52, 2, 4, -8); c.fill();
    poly(c, [[0, -30], [9, -30], [16, -12], [5, -10]], D);
    poly(c, [[92, -14], [104, -11], [114, -1], [94, -1]], '#1d2a44'); box(c, 66, -11, 21, 17, D);
    box(c, 62, -23, 26, 7, D); box(c, 74, -30, 3, 8, D);
    const w = quieto ? 62 : 40 + 24 * Math.abs(Math.sin(t * 22)); c.fillStyle = 'rgba(230,238,250,.6)'; c.fillRect(75 - w, -31, w * 2, 2);
    c.strokeStyle = D; c.lineWidth = 2; c.beginPath(); c.moveTo(56, 19); c.lineTo(106, 19); c.quadraticCurveTo(112, 19, 112, 15); c.moveTo(66, 11); c.lineTo(63, 19); c.moveTo(94, 11); c.lineTo(98, 19); c.stroke();
  }
  function casa(c, x, w, h, tono, marca, t) {
    const y = -46, techo = h * .5, P = [[x - 8, y - h], [x + w / 2, y - h - techo], [x + w + 8, y - h]];
    box(c, x, y - h, w, h, ['#34496f', '#3d4a68', '#2d4568'][tono]);
    poly(c, P, '#c3d2e8');
    poly(c, [[x + 5, y - h], [x + w / 2, y - h - techo + 9], [x + w - 5, y - h]], ['#293c5e', '#303c57', '#243a59'][tono]);
    const luz = marca > .5 ? '#ffd877' : '#1b2a48';
    box(c, x + w * .16, y - h * .72, w * .2, h * .3, luz); box(c, x + w * .64, y - h * .72, w * .2, h * .3, luz);
    box(c, x + w * .42, y - h * .55, w * .17, h * .55, marca > .5 ? '#a32030' : '#17243f');
    if (marca > .02) {
      const pts = []; for (let k = 0; k <= 5; k++) { pts.push([P[0][0] + (P[1][0] - P[0][0]) * k / 5, P[0][1] + (P[1][1] - P[0][1]) * k / 5]); }
      for (let k = 1; k <= 5; k++) pts.push([P[1][0] + (P[2][0] - P[1][0]) * k / 5, P[1][1] + (P[2][1] - P[1][1]) * k / 5]);
      pts.forEach((p, i) => { if (i / pts.length > marca) return; const col = LUCES[i % 4], on = quieto || Math.sin(t * 2.4 + i * 1.7) > -.55;
        c.globalAlpha = on ? .3 : .08; disc(c, p[0], p[1] + 4, 7.5, col); c.globalAlpha = on ? 1 : .5; disc(c, p[0], p[1] + 4, 2.7, col); c.globalAlpha = 1; });
      const ex = P[1][0], ey = P[1][1] - 9; c.globalAlpha = marca; c.fillStyle = '#ffd34d'; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 3.6 : 8.5, a = -Math.PI / 2 + k * Math.PI / 5; c.lineTo(ex + Math.cos(a) * r, ey + Math.sin(a) * r); } c.fill(); c.globalAlpha = 1;
      if (marca > .5) { disc(c, x + w * .505, y - h * .37, 4.2, '#2fa06f'); disc(c, x + w * .505, y - h * .37, 1.9, '#a32030'); }
    }
  }
  function pinguino(c, x, y, gorro) {
    c.fillStyle = '#121c30'; c.beginPath(); c.ellipse(x, y - 11, 6, 11, 0, 0, 7); c.fill();
    c.fillStyle = N; c.beginPath(); c.ellipse(x + 1.6, y - 9, 3.6, 8, 0, 0, 7); c.fill();
    disc(c, x + .6, y - 21, 4.6, '#121c30'); poly(c, [[x + 4, y - 22], [x + 9, y - 20.5], [x + 4, y - 19.6]], '#ffb03a');
    disc(c, x + 2, y - 22, .9, N); box(c, x - 4, y - 1, 9, 2, '#ffb03a');
    if (gorro) { poly(c, [[x - 4.6, y - 24], [x + 5, y - 24], [x - 6, y - 34]], R); box(c, x - 5.4, y - 25.4, 11, 2.6, N); disc(c, x - 6, y - 34, 2, N); }
  }
  const pico = (x, k) => { const i = Math.floor(x); const a = rnd(i * 3 + k), b = rnd((i + 1) * 3 + k); return a + (b - a) * (x - i); };

  function montar(cv, op = {}) {
    const c = cv.getContext('2d');
    let W, H, u, cam = op.escena || 0, meta = cam, t = 0, ant = 0, giro = 0, aire = 0, casas = {}, vivo = true;
    const total = op.total || 1, desde = op.desde ?? 3;
    const copos = Array.from({ length: 90 }, (_, i) => [rnd(i), rnd(i + 200), .5 + rnd(i + 400)]);
    function medir() {
      const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
      u = Math.min(1.25, Math.max(.52, W / 1300)); if (H < 560) u = Math.min(u, .55);
      op.alMedir?.(PISO * u); dibujar();
    }
    function dibujar() {
      const y0 = H - 34 * u, px = cam * TRAMO;
      let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1a3d'); g.addColorStop(.6, '#1b3566'); g.addColorStop(1, '#3a5f96'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 80; i++) { c.globalAlpha = .25 + .6 * rnd(i + 50); disc(c, ((rnd(i) * W * 1.2 - px * .02) % W + W) % W, rnd(i + 90) * H * .55, .5 + rnd(i + 7), '#fff'); }
      // aurora austral, verde y roja
      for (let b = 0; b < 2; b++) {
        const col = b ? '214,44,70' : '52,196,128', paso = Math.max(4, Math.ceil(W / 240));
        for (let x = 0; x < W; x += paso) {
          const s = (x + px * .06) / W * 5 + b * 1.9, y = H * (.2 + b * .05) + Math.sin(s + t * .12) * H * .07 + Math.sin(s * 2.3 - t * .09) * H * .025, h = H * (.24 + .1 * Math.sin(s * 3.1 + t * .2));
          const a = (.13 + .1 * Math.sin(s * 4.7 + t * .25)) * (.35 + .65 * x / W); g = c.createLinearGradient(0, y - h, 0, y + h * .35);
          g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.72, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x, y - h, paso, h * 1.35);
        }
      }
      // montañas: dos cordones
      [[.1, 190, 250, 60, '#1c3260', '#41619a'], [.25, 150, 165, 45, '#223c6d', '#6283b8']].forEach(([par, an, al, base, roca, nieve], k) => {
        const off = px * par, i0 = Math.floor(off / an) - 1, n = Math.ceil(W / u / an) + 3;
        for (let i = i0; i < i0 + n; i++) {
          const x = (i * an - off) * u, h = (al * (.55 + .45 * rnd(i * 5 + k * 31))) * u, yb = y0 - base * u, w = an * u * 1.05, pk = x + w * (.45 + .2 * rnd(i + 3));
          poly(c, [[x - w * .45, yb], [pk, yb - h], [x + w * 1.5, yb]], roca);
          const f = .34, L = [pk - (pk - x + w * .45) * f, yb - h * (1 - f)], Q = [pk + (x + w * 1.5 - pk) * f, yb - h * (1 - f)];
          poly(c, [[pk, yb - h], Q, [pk + (Q[0] - pk) * .55, yb - h * .78], [pk + (Q[0] - pk) * .2, yb - h * .6], [pk - (pk - L[0]) * .35, yb - h * .76], L], nieve);
        }
        box(c, 0, y0 - base * u - 1, W, 80 * u, roca);
      });
      c.save(); c.translate(0, y0); c.scale(u, u);
      const an = W / u;
      // suelo nevado
      c.fillStyle = '#8fabd2'; c.beginPath(); c.moveTo(0, 60); for (let x = 0; x <= an + 20; x += 20) c.lineTo(x, -56 - 16 * pico((x + px) / 170, 9)); c.lineTo(an + 20, 60); c.fill();
      box(c, 0, -46, an, 90, '#a9c1e2');
      // casas
      const e0 = Math.floor((px - 200) / TRAMO), e1 = Math.floor((px + an) / TRAMO);
      for (let e = e0; e <= e1; e++) for (let k = 0; k < 5; k++) {
        const id = e * 5 + k, x = e * TRAMO + 30 + k * 176 + rnd(id) * 46 - px, w = 70 + rnd(id + 40) * 36, h = 42 + rnd(id + 80) * 16;
        const obj = k === (an < 900 ? 2 : 3) && e >= desde && e <= total && (cam > e - .35) ? 1 : 0;
        casas[id] = quieto ? obj : (casas[id] || 0) + (obj - (casas[id] || 0)) * .05;
        casa(c, x, w, h, Math.floor(rnd(id + 9) * 3), casas[id], t);
      }
      // camino
      box(c, 0, -26, an, 40, '#5f769c'); box(c, 0, -26, an, 2, '#dbe7f6');
      for (let x = -(px % 80); x < an; x += 80) box(c, x, 6, 38, 2, '#8fa6c9');
      // haz de luces y convoy
      const largo = 4 * 128 + 3 * 22, cx = Math.min(an - largo - 24, an * .5 - largo * .35) , ini = Math.max(an < 620 ? an - largo - 14 : 20, cx);
      g = c.createLinearGradient(ini + largo, 0, ini + largo + 150, 0); g.addColorStop(0, 'rgba(255,236,170,.55)'); g.addColorStop(1, 'rgba(255,236,170,0)');
      poly(c, [[ini + largo - 4, -29], [ini + largo + 150, -44], [ini + largo + 150, 2], [ini + largo - 4, -26]], g);
      const llenos = op.llenos ?? Math.max(0, Math.min(PILA.length, cam - desde + 1));
      for (let k = 0; k < 4; k++) { c.save(); c.translate(ini + k * 150, (Math.abs(meta - cam) > .01 ? Math.sin(t * 22 + k * 2) * .7 : 0)); hemtt(c, { carga: k === 2, regalos: llenos, giro, lider: k === 3 }); c.restore(); }
      // borde del camino y pingüinos
      c.fillStyle = N; c.beginPath(); c.moveTo(0, 60); for (let x = 0; x <= an + 20; x += 20) c.lineTo(x, 16 - 6 * pico((x + px * 1.15) / 90, 4)); c.lineTo(an + 20, 60); c.fill();
      for (let e = e0; e <= e1 + 1; e++) { const x = e * TRAMO * 1.15 + 640 - px * 1.15; if (e % 2 === 0) { pinguino(c, x, 28, false); pinguino(c, x + 17, 30, true); pinguino(c, x + 33, 27, false); } }
      c.restore();
      if (aire > .01 && W > 860) { c.save(); c.translate(W * (1.25 - .55 * aire), H * .2 + Math.sin(t * .8) * 5); const s = u * 1.35; c.scale(s, s); c130(c, t); c.restore(); }
      for (const [a, b, s] of copos) { c.globalAlpha = .3 + s * .35; disc(c, ((a * W + Math.sin(t * .5 + a * 9) * 18 - px * u * .5 * s) % W + W) % W, (b * H + t * 26 * s) % H, s * 1.5, '#fff'); } c.globalAlpha = 1;
    }
    function cuadro(ms) {
      if (!vivo) return; const dt = Math.min(.05, (ms - ant) / 1000 || 0); ant = ms; t += dt;
      const d = meta - cam, v = Math.abs(d) < .0008 ? d : d * (1 - Math.exp(-dt * 2.6)); cam += v; giro += v * TRAMO / 9;
      aire += ((op.aire?.(meta) ? 1 : 0) - aire) * (1 - Math.exp(-dt * 2)); dibujar(); requestAnimationFrame(cuadro);
    }
    addEventListener('resize', medir);
    aire = op.aire?.(meta) ? 1 : 0; medir();
    if (!quieto) requestAnimationFrame(cuadro);
    return { ir(n, ya) { meta = n; if (quieto || ya) { cam = n; aire = op.aire?.(n) ? 1 : 0; dibujar(); } } };
  }
  // figuras sueltas: <canvas data-figura="hemtt|carga|c130|h1y">
  function figuras() {
    document.querySelectorAll('canvas[data-figura]').forEach(cv => {
      const [w, h, y] = { hemtt: [132, 70, 68], carga: [132, 76, 74], c130: [212, 74, 50], h1y: [146, 60, 36] }[cv.dataset.figura], s = 4;
      cv.width = w * s; cv.height = h * s; const c = cv.getContext('2d'); c.scale(s, s); c.translate(2, y);
      ({ hemtt: () => hemtt(c), carga: () => hemtt(c, { carga: true, regalos: 8 }), c130: () => c130(c, 1.23), h1y: () => h1y(c, .07) })[cv.dataset.figura]();
    });
  }
  return { montar, figuras, LUCES };
})();

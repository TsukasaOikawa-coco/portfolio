/* ヒーローのドット絵。
   小さなキャンバスに1マスずつ描き、CSSで拡大して「ドット」に見せている。
   家の部材（parts）を上から順にクレーンで下ろし、組み終わったら止まる。 */
{
  const cv = document.getElementById('scene'), ctx = cv.getContext('2d');
  const replay = document.getElementById('replay');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const SKY = ['#fffaeb', '#fff0c2', '#ffe295', '#ffd900', '#ffb83e', '#ffa110'];
  const HILLS = [['#ff8105', 25, 7, 31, 0], ['#fa520f', 17, 6, 23, 2], ['#d92b04', 9, 4, 17, 4]];
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const WOOD = '#fff0c2', SHADE = '#ffb83e', INK = '#1f1f1f';

  // 部材: [種類, x, y（地面からの高さ）, 幅, 高さ] / 斜め材は [種類, x1, y1, x2, y2]
  const parts = [
    ['base', 0, 0, 60, 3],
    ...[2, 16, 29, 42, 56].map(x => ['post', x, 3, 2, 12]),
    ['beam', 1, 15, 58, 2],
    ['line', 4, 3, 15, 14], ['line', 55, 3, 44, 14],
    ...[2, 16, 29, 42, 56].map(x => ['post', x, 17, 2, 10]),
    ['beam', 1, 27, 58, 2],
    ['line', 18, 17, 28, 26], ['line', 41, 17, 31, 26],
    ['post', 29, 29, 2, 13],
    ['line', -3, 27, 29, 42], ['line', 62, 27, 30, 42],
    ['line', 7, 29, 29, 39], ['line', 52, 29, 30, 39]
  ];
  const STEP = 260, FALL = 480, END = parts.length * STEP + FALL;
  const MAN = ['.HHHHH.', 'HHHHHHH', '.WWWWW.', '.WKWKW.', '.WWWWW.', 'BBBBBBB', 'W.BBB.W', '..BBB..', '..K.K..'];
  const MEN = [['#ffd900', '#7a1f0a'], ['#ffffff', '#1f1f1f'], ['#ffa110', '#1f1f1f']];
  let W, H, E, bg, start = 0, raf = 0;

  const dot = (c, x, y, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w, h); };
  const line = (x1, y1, x2, y2, f) => {
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
    for (let i = 0; i <= n; i++) f(Math.round(x1 + (x2 - x1) * i / n), Math.round(y1 + (y2 - y1) * i / n));
  };

  function drawBack() {
    const ground = H - E, top = Math.round(H * .3);
    // 空：色の境目を市松状に混ぜる
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const v = Math.max(0, (y - top) / (ground - 14 - top)) * (SKY.length - 1);
      const i = Math.min(SKY.length - 1, Math.floor(v) + (v % 1 > (BAYER[y % 4 * 4 + x % 4] + .5) / 16 ? 1 : 0));
      dot(SKY[i], x, y);
    }
    // 太陽
    const sx = Math.round(W * (W < 120 ? .2 : .4)), r = W < 120 ? 10 : 15, sy = ground - 24;
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y < r * r + r) dot('#fffaeb', sx + x, sy + y);
    // 丘
    for (const [c, base, amp, len, ph] of HILLS) for (let x = 0; x < W; x++) {
      const h = Math.round(base + amp * Math.sin(x / len + ph) + amp * .5 * Math.sin(x / len * 2.3 + ph));
      dot(c, x, ground - h, 1, h);
    }
    // 木立
    for (let x = 4; x < W; x += 7 + x * 13 % 9) {
      const h = 7 + x * 7 % 6;
      for (let i = 0; i < h; i++) { const w = (i % 3) + (i / 3 | 0); dot('#8f1f06', x - w, ground - h + i, w * 2 + 1, 1); }
    }
    dot(INK, 0, ground, W, E);
    for (let x = 0; x < W; x += 2) if (x * 7 % 5 < 2) dot(INK, x, ground - 1, 2, 1);
  }

  function drawPart(p, ox, gy, lift) {
    const [k, a, b, c, d] = p;
    if (k === 'line') return line(a, b, c, d, (x, y) => { dot(WOOD, ox + x, gy - y - 1 - lift); dot(SHADE, ox + x, gy - y - lift); });
    const y = gy - b - d - lift;
    dot(k === 'base' ? '#fffaeb' : WOOD, ox + a, y, c, d);
    if (k === 'post') dot(SHADE, ox + a + 1, y, 1, d); else dot(SHADE, ox + a, y + d - 1, c, 1);
  }

  function man(i, x, y, t) {
    const [hat, body] = MEN[i], hop = t < END && ((t / 160 | 0) + i) % 3 === 0 ? 1 : 0;
    MAN.forEach((r, j) => [...r].forEach((ch, k) => {
      if (ch !== '.') dot({ H: hat, W: '#fffaeb', K: INK, B: body }[ch], x + k, y - 9 + j - hop);
    }));
  }

  function draw(t) {
    ctx.drawImage(bg, 0, 0);
    const gy = H - E, ox = Math.round(W < 120 ? W / 2 - 34 : Math.min(W * .7 - 30, W - 80));
    const jib = gy - 52, mast = ox + 67;
    // クレーン
    for (let y = jib - 4; y < gy; y++) { dot(INK, mast, y); dot(INK, mast + 4, y); dot(INK, mast + (y % 8 < 4 ? y % 4 : 4 - y % 4), y); }
    dot(INK, ox - 2, jib, 78, 1); dot(INK, ox - 2, jib + 2, 78, 1);
    for (let x = ox - 2; x < ox + 76; x += 3) dot(INK, x, jib + 1);
    dot(INK, mast + 7, jib + 3, 5, 4); dot('#ffd900', mast, jib + 3, 5, 5);
    let hook = [ox + 30, jib + 8];
    parts.forEach((p, i) => {
      const u = (t - i * STEP) / FALL;
      if (u <= 0) return;
      const lift = u >= 1 ? 0 : Math.round((1 - u) * (1 - u) * 22);
      if (u < 1) {
        const mid = p[0] === 'line' ? (p[1] + p[3]) / 2 : p[1] + p[3] / 2;
        const high = p[0] === 'line' ? Math.max(p[2], p[4]) : p[2] + p[4];
        hook = [ox + Math.round(mid), Math.max(jib + 4, gy - high - lift - 1)];
      }
      if (gy - (p[0] === 'line' ? Math.max(p[2], p[4]) : p[2] + p[4]) - lift > jib + 3 || u >= 1) drawPart(p, ox, gy, lift);
    });
    dot(INK, hook[0], jib + 2, 1, hook[1] - jib - 2); dot(INK, hook[0] - 1, hook[1], 3, 1);
    // 作り手：床や梁ができると上がっていく
    const at = i => t > i * STEP + FALL;
    man(0, ox + 7, at(6) ? gy - 17 : gy - (at(0) ? 3 : 0), t);
    man(1, ox + 46, at(15) ? gy - 29 : gy - (at(0) ? 3 : 0), t);
    man(2, ox - 13, gy, t);
    dot(WOOD, ox - 30, gy - 2, 14, 2); dot(SHADE, ox - 30, gy - 1, 14, 1); dot(WOOD, ox - 28, gy - 4, 11, 1); dot(SHADE, ox - 28, gy - 3, 11, 1);
  }

  function loop(now) {
    const t = now - start;
    draw(Math.min(t, END));
    if (t < END) raf = requestAnimationFrame(loop);
    else { raf = 0; replay.hidden = still.matches; }
  }
  function play() {
    cancelAnimationFrame(raf);
    if (still.matches) return draw(END);
    replay.hidden = true; start = performance.now(); raf = requestAnimationFrame(loop);
  }
  function size() {
    const w = cv.clientWidth, h = cv.clientHeight, cell = w < 600 ? 4 : w < 1100 ? 6 : 8;
    const nw = Math.ceil(w / cell), nh = Math.ceil(h / cell);
    if (nw === W && nh === H) return;
    W = cv.width = nw; H = cv.height = nh; E = W < 120 ? 14 : 9; // E＝地面の厚み
    drawBack();
    bg = document.createElement('canvas'); bg.width = W; bg.height = H; bg.getContext('2d').drawImage(cv, 0, 0);
    if (!raf) draw(END);
  }
  size(); play();
  new ResizeObserver(size).observe(cv);
  replay.addEventListener('click', play);
}

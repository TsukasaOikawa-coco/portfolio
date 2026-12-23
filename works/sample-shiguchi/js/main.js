/* 家の形を選ぶ画面、作品写真のドット、アイコン、スマホのメニュー、相談欄 */
{
  const $ = id => document.getElementById(id);
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- ドットのアイコン：1文字＝1マス、「.」は透明 ---- */
  const C = { K: '#1f1f1f', I: '#fffaeb', C: '#fff0c2', Y: '#ffd900', G: '#ffb83e', O: '#ff8105', F: '#fa520f', R: '#d92b04', B: '#7a1f0a' };
  const px = rows => `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r, y) =>
    [...r].map((c, x) => C[c] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${C[c]}"/>` : '').join('')).join('')}</svg>`;
  const ICONS = {
    frame: ['..........KK..........', '........KK..KK........', '......KK......KK......', '....KK..........KK....', '..KKKKKKKKKKKKKKKKKK..', '....K.....KK.....K....', '....K....KKKK....K....', '....K...K.KK.K...K....', '....K..K..KK..K..K....', '....K.K...KK...K.K....', '....KK....KK....KK....', '..FFFFFFFFFFFFFFFFFF..'],
    model: ['IIII..................', 'IIIII.....RRRR........', 'IIIII...RRRRRRRR......', '.IIYY.RRRRRRRRRRRR....', '....YY................', '......YY..............', '.....I..YY......I.....', '.....I....YY....I.....', '.....I......YY..I.....', '.....I........YYI.....', '.....IIIIIIIIIIII.....', '..KKKKKKKKKKKKKKKKKK..'],
    joint: ['.......KKKKKKKK.......', '.......KKKKKKKK.......', '.......KKKKKKKK.......', '.......KKKKKKKK.......', '.........KKKK.........', '.........KKKK.........', '......................', 'IIIIIIIII....IIIIIIIII', 'IIIIIIIII....IIIIIIIII', 'IIIIIIIIIIIIIIIIIIIIII', 'CCCCCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCCCCC'],
    p1: ['YYYYYYYYYYYYYY', 'YYYYBBBBBBYYYY', 'YYYBBBBBBBBYYY', 'YYYBBIIIIBBYYY', 'YYYBIIIIIIBYYY', 'YYYIIKIIKIIYYY', 'YYYIIIIIIIIYYY', 'YYYYIIFFIIYYYY', 'YYYYYIIIIYYYYY', 'YYYKKKIIKKKYYY', 'YYKKKKKKKKKKYY', 'YYKKKKKKKKKKYY'],
    p2: ['GGGGGGGGGGGGGG', 'GGGGKKKKKKGGGG', 'GGGKKKKKKKKGGG', 'GGGKKKIIIIKGGG', 'GGGKKIIIIIKGGG', 'GGGKIKIIKIKGGG', 'GGGKIIIIIIKGGG', 'GGGKKIFFIKKGGG', 'GGGKKIIIIKKGGG', 'GGGRRRIIRRRGGG', 'GGRRRRRRRRRRGG', 'GGRRRRRRRRRRGG'],
    p3: ['OOOOOOOOOOOOOO', 'OOOOYYYYYYOOOO', 'OOOYYYYYYYYOOO', 'OOYYYYYYYYYYOO', 'OOOIIIIIIIIOOO', 'OOOIIKIIKIIOOO', 'OOOIIIIIIIIOOO', 'OOOOKKKKKKOOOO', 'OOOOOKKKKOOOOO', 'OOOCCCIICCCOOO', 'OOCCCKCCKCCCOO', 'OOCCCKCCKCCCOO']
  };
  document.querySelectorAll('[data-icon]').forEach(e => { e.innerHTML = px(ICONS[e.dataset.icon]); });

  /* ---- 家の形を選ぶ ---- */
  const CHOICES = [
    ['floors', '階数', [
      ['one', '平屋', '平屋は、上の階の重さがないぶん柱の位置を選びやすく、部屋をつなげやすい形です。同じ床面積なら、屋根と基礎は広くなります。'],
      ['two', '2階建て', '2階建ては、敷地に庭を残しやすい形です。1階は上の重さも揺れも受けるので、柱と壁の位置を上下でそろえます。']]],
    ['roof', '屋根', [
      ['gable', '切妻', '切妻は、雨を両側へ素直に流します。天井を張らず、小屋組みを見せることもできます。'],
      ['shed', '片流れ', '片流れは、高い側から光を入れられます。高い壁は風を強く受けるので、柱の太さと軒の出を確かめます。'],
      ['flat', '陸屋根', '陸屋根は、外観が低くまとまります。水がたまらない勾配と、防水を点検する方法を先に決めます。']]],
    ['window', '南の窓', [
      ['small', '小さめ', '窓が小さいと壁が多く残り、地震に抵抗する壁を置きやすくなります。光を入れたい場所を絞って開けます。'],
      ['large', '大きめ', '窓を大きくすると、庭とつながる明るい部屋になります。減った壁は別の場所で補い、軒で夏の日差しを遮ります。']]],
    ['view', '見え方', [['skin', '仕上がり', ''], ['bone', '骨組み', '']]]
  ];
  const pick = { floors: 'two', roof: 'gable', window: 'large', view: 'skin' };
  const cv = $('house'), g = cv.getContext('2d');
  const box = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };

  function drawHouse() {
    const { floors, roof, window: win, view } = pick, bone = view === 'bone';
    const W = 72, G = 59, n = floors === 'two' ? 2 : 1, fh = 13, w = n === 2 ? 38 : 56, x0 = Math.round((W - w) / 2), top = G - 2 - n * fh;
    const posts = n === 2 ? 5 : 7, at = i => Math.round(x0 + i * (w - 2) / (posts - 1));
    // 背景
    box('#ffd900', 0, 0, W, 66);
    for (let y = -7; y <= 7; y++) { const r = Math.round(Math.sqrt(56 - y * y)); box('#fffaeb', 13 - r, 13 + y, r * 2, 1); }
    for (let x = 0; x < W; x++) {
      const a = Math.round(14 + 5 * Math.sin(x / 15 + 1)), b = Math.round(7 + 3 * Math.sin(x / 9 + 4));
      box('#ffb83e', x, G - a, 1, a); box('#ff8105', x, G - b, 1, b);
    }
    box('#1f1f1f', 0, G, W, 7);
    // 屋根の下端から上端までの高さ
    const rise = x => roof === 'flat' ? 2 : roof === 'shed' ? 2 + (x - x0) / w * 9 : 1 + (w / 2 - Math.abs(x + .5 - x0 - w / 2)) * (n === 2 ? .55 : .42);
    const eave = roof === 'flat' ? 1 : 4;
    const wood = '#fff0c2', shade = '#d92b04';
    box('#fffaeb', x0 - 1, G - 2, w + 2, 2);
    if (!bone) {
      for (let x = x0; x < x0 + w; x++) box('#fffaeb', x, top - rise(x), 1, G - 2 - top + rise(x));
      for (let i = x0; i < x0 + w; i += 4) for (let f = 0; f < n; f++) box('#fff0c2', i, top + f * fh, 1, fh);
      for (let f = 0; f < n; f++) {
        const y = top + f * fh;
        // [左の柱, 右の柱, 高さ]：窓は柱と柱の間に置き、筋かいの入る両端の壁は空けない
        const holes = win === 'large' ? [[0, posts - 2, 9]] : n === 2 ? [[1, 2, 6], [2, 3, 6]] : [[1, 2, 6], [2, 3, 6], [4, 5, 6]];
        holes.forEach(([a, b, h]) => {
          const xx = at(a) + 3, ww = at(b) - 1 - xx;
          box('#1f1f1f', xx - 1, y + 3, ww + 2, h + 1); box('#ff8105', xx, y + 4, ww, h - 1); box('#ffb83e', xx, y + 4, ww, 2);
          for (let q = a + 1; q < b; q++) box('#1f1f1f', at(q), y + 4, 2, h - 1);
        });
      }
      if (roof === 'shed') box('#ff8105', x0 + w * .55, top - 3, w * .38, 2);
    } else {
      for (let f = 0; f < n; f++) {
        const y = top + f * fh;
        for (let i = 0; i < posts; i++) box(wood, at(i), y, 2, fh);
        // 筋かい：窓が大きいときは右端だけ、小さいときは両端に入れる
        const bays = win === 'large' ? [posts - 2] : [0, posts - 2];
        bays.forEach((b, k) => { const L = at(b) + 2, R = at(b + 1) - 1, m = R - L; for (let q = 0; q <= fh - 3; q++) box('#7a1f0a', (k % 2 ? L + m * q / (fh - 3) : R - m * q / (fh - 3)), y + 2 + q, 1, 1); });
        box(wood, x0 - 1, y, w + 2, 2); box(shade, x0 - 1, y + 2, w + 2, 1);
      }
      for (let i = 1; i < posts - 1; i++) { const h = Math.floor(rise(at(i))); if (roof !== 'flat') box(wood, at(i), top - h, 1, h); }
    }
    // 屋根
    for (let x = x0 - eave; x < x0 + w + eave; x++) {
      const y = top - Math.round(rise(x));
      box(bone ? wood : '#7a1f0a', x, y - 2, 1, 2); box(bone ? shade : '#d92b04', x, y, 1, 1);
    }
    // 庭の木
    for (const [tx, h] of [[2, 13], [70, 17]]) for (let i = 0; i < h; i++) { const q = (i % 3) + (i / 3 | 0); box('#7a1f0a', tx - q, G - h + i, q * 2 + 1, 1); }
  }
  $('controls').innerHTML = CHOICES.map(([k, name, opts]) => `<fieldset><legend>${name}</legend><div class="opts">${opts.map(([v, t]) =>
    `<label><input type="radio" name="${k}" id="${k}-${v}" value="${v}"${pick[k] === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>`).join('');
  function update() {
    drawHouse();
    const on = CHOICES.map(([k, , o]) => o.find(v => v[0] === pick[k]));
    const html = on.filter(o => o[2]).map(o => `<p>${o[2]}</p>`).join('');
    if ($('notes').innerHTML !== html) $('notes').innerHTML = html;
    cv.setAttribute('aria-label', `${on[0][1]}、${on[1][1]}屋根、南の窓は${on[2][1]}の家の${on[3][1]}の絵`.replace('屋根屋根', '屋根'));
  }
  $('controls').addEventListener('change', e => { pick[e.target.name] = e.target.value; update(); });
  update();

  /* ---- 作品写真：大きなドットから本物の写真へ ---- */
  if (!still.matches && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(list => list.forEach(async e => {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target);
      const img = e.target.querySelector('img'), c = document.createElement('canvas'), x = c.getContext('2d');
      try { await img.decode(); } catch { return; }
      const w = e.target.clientWidth, h = e.target.clientHeight, k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const sw = w / k, sh = h / k;
      const sizes = [64, 40, 24, 14, 7];
      const step = () => {
        const s = sizes.shift();
        if (!s) return c.remove();
        c.width = Math.ceil(w / s); c.height = Math.ceil(h / s);
        x.imageSmoothingQuality = 'high';
        x.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, c.width, c.height);
        setTimeout(step, 170);
      };
      step(); e.target.append(c);
    }), { threshold: .25 });
    document.querySelectorAll('.photo').forEach(p => seen.observe(p));
  }

  /* ---- メニュー ---- */
  const nav = $('nav'), tg = document.querySelector('.menu-toggle');
  const menu = on => { nav.classList.toggle('open', on); tg.setAttribute('aria-expanded', on); tg.textContent = on ? '閉じる' : 'メニュー'; };
  tg.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); tg.focus(); } });

  /* ---- 相談欄（サンプルなので送信しない） ---- */
  $('form').addEventListener('submit', e => { e.preventDefault(); $('form-msg').textContent = '制作サンプルのため、実際には送信していません。本番のサイトでは、ここに受付の案内が出ます。'; });
}

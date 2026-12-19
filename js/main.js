// スマートフォン用メニューの開閉
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('global-nav');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  nav.classList.toggle('is-open', open);
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

// メニュー内のリンクを押したら閉じる
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Escキーでも閉じる（キーボード操作の人のため）
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});

// ===== スクロールに合わせた動き =====
// 動きを減らす設定の人や、古いブラウザでは何もしない（最初から全部表示される）
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');

  // 制作の流れ：画面の真ん中に来た工程に合わせて、左の軸組図を描き進める
  const figure = document.querySelector('.flow-figure');
  const stepLabel = document.querySelector('.flow-figure-step');
  const steps = document.querySelectorAll('.flow-step');
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const stage = entry.target.dataset.stage;
      steps.forEach((s) => s.classList.toggle('is-active', s === entry.target));
      if (figure) figure.dataset.stage = stage;
      if (stepLabel) stepLabel.textContent = '0' + stage;
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => stepObserver.observe(s));
  if (steps[0]) steps[0].classList.add('is-active');

  // 制作実績の画像：カードが画面に入ったら一度だけ開く（画像そのものは隠れているので、カードを見張る）
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el.closest('.work') || el));
}

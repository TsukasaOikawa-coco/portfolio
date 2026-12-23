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

// スマートフォンの固定ボタン（電話・見学会を予約）：いちばん上の予約ボタンが見えている間は隠す（同じボタンが重なって、下の文字が隠れるのを防ぐ）
const fixedCta = document.querySelector('.sp-fixed-cta');
const heroBtns = document.querySelector('.hero-btns');
if (fixedCta && heroBtns && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    fixedCta.classList.toggle('is-hidden', entry.isIntersecting);
  }).observe(heroBtns);
}

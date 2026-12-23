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

// Tabキーでメニューの外へ進んだら閉じる（開いたメニューの裏に、今いる場所が隠れるのを防ぐ）
nav.addEventListener('focusout', (e) => {
  if (e.relatedTarget && e.relatedTarget !== toggle && !nav.contains(e.relatedTarget)) setMenu(false);
});

// メニューを開いたまま画面を横に広げて、パソコン用の並びに変わったら、開いた状態を戻す
window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
  if (e.matches) setMenu(false);
});

// スマートフォンの固定ボタン（電話・見学会を予約）：同じボタンが画面の中に見えている間（いちばん上と、お問い合わせ欄）は隠す
const fixedCta = document.querySelector('.sp-fixed-cta');
const sameBtns = document.querySelectorAll('.hero-btns, .contact-ways');
if (fixedCta && sameBtns.length && 'IntersectionObserver' in window) {
  const visible = new Set();
  const ctaObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    fixedCta.classList.toggle('is-hidden', visible.size > 0);
  });
  sameBtns.forEach((el) => ctaObserver.observe(el));
}

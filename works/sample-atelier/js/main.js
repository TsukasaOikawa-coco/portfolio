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

// スマートフォンの「設計の相談をする」固定ボタン：いちばん上の写真と言葉、お問い合わせ欄、フッターが見えている間は隠す
const spCta = document.querySelector('.sp-cta');
if (spCta && 'IntersectionObserver' in window) {
  const visible = new Set();
  const ctaObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    spCta.classList.toggle('is-hidden', visible.size > 0);
  });
  document.querySelectorAll('.hero, #contact, .site-footer').forEach((el) => ctaObserver.observe(el));
}

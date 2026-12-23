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

// ===== スクロールに合わせた動き =====
// 動きを減らす設定の人や、古いブラウザでは何もしない（最初から全部表示される）
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');

  // 制作実績の画像：カードが画面に入ったら一度だけ開く（画像そのものは隠れているので、カードを見張る）
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el.closest('.work') || el));

  // 書き換え例（添削の線と枠）と、プロフィールの柱断面図も、画面に入ったら一度だけ動かす
  document.querySelectorAll('.rewrite, .profile-figure').forEach((el) => revealObserver.observe(el));
}

// ===== スマートフォンの「無料で相談する」固定ボタン =====
// ページの中の相談ボタン（ヒーロー・各セクションの後）・お問い合わせ欄・フッターが見えている間は、
// 同じボタンが2つ並ばないように隠す（動きの演出ではないので、常に動かす）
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
  document.querySelectorAll('.hero-actions, .cta-inline .btn, .case-open, #contact, .site-footer').forEach((el) => ctaObserver.observe(el));
}

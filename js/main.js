// スマートフォン用メニューの開閉
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('global-nav');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'メニューを開く' : 'メニューを閉じる');
  nav.classList.toggle('is-open', !open);
});

// メニュー内のリンクを押したら閉じる
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
    nav.classList.remove('is-open');
  });
});

// スクロールに合わせてふわっと表示
const targets = document.querySelectorAll(
  '.section-head, .section-lead, .strength, .plan, .work, .flow-step, .profile-body, .contact-inner'
);
targets.forEach((el) => el.classList.add('js-fade'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
targets.forEach((el) => observer.observe(el));

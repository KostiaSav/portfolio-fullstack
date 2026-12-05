// Mobile header menu (burger)

const burger = document.querySelector('[data-header-burger]');
const menu = document.querySelector('[data-header-menu]');
const mobileQuery = window.matchMedia('(max-width: 768px)');

const setOpen = (open) => {
  if (!burger || !menu) return;
  menu.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.documentElement.classList.toggle('is-locked', open);
};

if (burger && menu) {
  burger.addEventListener('click', () => {
    setOpen(burger.getAttribute('aria-expanded') !== 'true');
  });

  // close after choosing a link
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      burger.focus();
    }
  });

  // reset when switching to desktop
  mobileQuery.addEventListener('change', (e) => {
    if (!e.matches) setOpen(false);
  });
}

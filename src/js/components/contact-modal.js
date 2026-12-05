// Contact modal with social links.
// Any element with [data-contact-open] opens it; links to "#contact" also work.

const modal = document.querySelector('[data-contact-modal]');

if (modal) {
  const open = () => {
    if (modal.open) return;
    modal.showModal();
    document.documentElement.classList.add('is-locked');
  };

  const close = () => modal.close();

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-contact-open], a[href$="#contact"]');
    if (!trigger) return;
    e.preventDefault();
    open();
  });

  modal.querySelectorAll('[data-contact-close]').forEach((btn) => {
    btn.addEventListener('click', close);
  });

  // click on the backdrop closes the modal
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  // fires for Esc, close button and backdrop
  modal.addEventListener('close', () => {
    document.documentElement.classList.remove('is-locked');
    if (window.location.hash === '#contact') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  });

  // open right away when the page is loaded with #contact (e.g. index.html#contact)
  if (window.location.hash === '#contact') open();
}

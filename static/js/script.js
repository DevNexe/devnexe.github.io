const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.mobile-navigation');
const closeMenuButton = document.querySelector('.nav-close');

const setMenuOpen = (isOpen) => {
  menuButton?.setAttribute('aria-expanded', String(isOpen));
  menuButton?.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  nav?.classList.toggle('is-open', isOpen);
  document.body.classList.toggle('navigation-open', isOpen);
};

menuButton?.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

closeMenuButton?.addEventListener('click', () => setMenuOpen(false));

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  setMenuOpen(false);
}));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});

window.matchMedia('(min-width: 601px)').addEventListener('change', (event) => {
  if (event.matches) setMenuOpen(false);
});

document.querySelectorAll('.copy-button').forEach((button) => {
  button.addEventListener('click', async () => {
    const panel = button.closest('.code-window, .code-win');
    const text = button.dataset.copy || panel?.querySelector('code')?.innerText || '';
    try {
      await navigator.clipboard.writeText(text.replace(/^\s*\d+\s/gm, '').trim());
      button.textContent = 'Copied';
      window.setTimeout(() => { button.textContent = 'Copy'; }, 1400);
    } catch {
      button.textContent = 'Select & copy';
      window.setTimeout(() => { button.textContent = 'Copy'; }, 1400);
    }
  });
});

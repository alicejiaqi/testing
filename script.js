const button = document.querySelector('.menu-button');
const nav = document.querySelector('.nav nav');
button?.addEventListener('click', () => {
  const isOpen = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isOpen));
  nav.style.display = isOpen ? '' : 'flex';
  if (!isOpen) nav.style.cssText = 'display:flex;position:absolute;top:70px;left:0;right:0;padding:24px;background:#f4f1ea;flex-direction:column;align-items:flex-start;border-bottom:1px solid rgba(24,35,28,.22)';
});

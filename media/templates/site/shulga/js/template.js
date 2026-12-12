const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
const toggle = (open) => {
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
};
burger.addEventListener('click', () => toggle(!nav.classList.contains('is-open')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) { toggle(false); burger.focus(); }
});

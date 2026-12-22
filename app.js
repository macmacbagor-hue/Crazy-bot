const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.billing-option').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.billing-option').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const period = button.dataset.period;
    document.querySelectorAll('.price-value').forEach(price => {
      price.textContent = price.dataset[period];
    });
    document.querySelectorAll('.price-period').forEach(label => {
      label.textContent = period === 'yearly' ? ' / year' : ' / month';
    });
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

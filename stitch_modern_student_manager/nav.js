document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('[data-nav-page]');

  navLinks.forEach(link => {
    const targetPage = link.getAttribute('href').split('/').pop();
    if (!targetPage) return;
    if (currentPage === targetPage || (currentPage === '' && targetPage === 'index.html')) {
      link.classList.add('text-primary', 'font-semibold');
      link.setAttribute('aria-current', 'page');
    }
  });
});

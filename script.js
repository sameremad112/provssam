(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  document.querySelectorAll('[data-placeholder-link]').forEach(link => {
    link.addEventListener('click', event => {
      if (link.getAttribute('href') === '#') {
        event.preventDefault();
        alert('Add your personal ' + link.dataset.placeholderLink + ' URL in index.html before using this link.');
      }
    });
  });
  const emailLink = document.querySelector('[data-placeholder-email]');
  emailLink?.addEventListener('click', event => {
    if (emailLink.textContent.includes('[')) {
      event.preventDefault();
      alert('Replace the placeholder email address in index.html with your own email.');
    }
  });
})();
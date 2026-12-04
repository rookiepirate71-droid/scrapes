(() => {
  function setup(container) {
    if (container.dataset.navLogoSplit) return;
    container.dataset.navLogoSplit = '1';

    const logoLink = container.querySelector('a[href="/"]');
    if (!logoLink || !logoLink.querySelector('img')) return;

    // Redirect logo click to contentful.com (same tab)
    logoLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'https://contentful.com';
    });

    // Inject "Docs" title link
    if (!container.querySelector('.fern-docs-title')) {
      const docsLink = document.createElement('a');
      docsLink.href = '/developers/docs/';
      docsLink.className = 'fern-docs-title';
      docsLink.textContent = 'Docs';
      logoLink.insertAdjacentElement('afterend', docsLink);
    }
  }

  function trySetup() {
    const container = document.querySelector('.fern-header-logo-container');
    if (container) setup(container);
  }

  // Keep observing indefinitely — Fern re-renders the header on every SPA navigation,
  // so we must re-inject each time a new container element appears.
  trySetup();
  const observer = new MutationObserver(trySetup);
  observer.observe(document.body || document.documentElement, {
    childList: true, subtree: true,
  });
})();

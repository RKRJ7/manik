// Bundled workshops keep their internal controls and links within Manik.
(() => {
  function targetsLocalPage(href) {
    try {
      const target = new URL(href, document.baseURI);
      return target.origin === location.origin && ['http:', 'https:'].includes(target.protocol);
    } catch {
      return false;
    }
  }

  function leavesWorkshop(anchor) {
    const href = anchor.getAttribute('href');
    if (!href) return false;
    if (anchor.hasAttribute('download') && /^(blob|data):/i.test(href)) return false;
    return !targetsLocalPage(href);
  }

  function removeExternalLink(anchor) {
    if (leavesWorkshop(anchor)) {
      anchor.style.setProperty('display','none','important');
      anchor.removeAttribute('href');
    }
  }

  function keepNavigationLocal(event) {
    const anchor = event.target.closest?.('a[href], area[href]');
    if (anchor && leavesWorkshop(anchor)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  document.addEventListener('click', keepNavigationLocal, true);
  document.addEventListener('auxclick', keepNavigationLocal, true);
  document.addEventListener('submit', event => {
    const form = event.target;
    const action = event.submitter?.getAttribute('formaction') || form.getAttribute('action');
    if (action && !targetsLocalPage(action)) event.preventDefault();
  }, true);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes' && record.target.matches('a[href], area[href]')) {
        removeExternalLink(record.target);
      }
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches('a[href], area[href]')) removeExternalLink(node);
        node.querySelectorAll('a[href], area[href]').forEach(removeExternalLink);
      }
    }
  }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
})();

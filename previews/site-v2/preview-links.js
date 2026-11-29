/* Shared renderers resolve assets against <base>. Keep archive navigation in the preview. */
(() => {
  const here = new URL(location.href);
  const checkout = new URL(document.baseURI);
  const routes = new Set(['index', 'campaign', 'intel', 'pilot', 'pilots', 'mech', 'mechbay', 'loadout', 'solstice-rain', 'vargskel-brothers'].map(page => `${page}.html`));

  function rewrite(link) {
    const raw = link.getAttribute('href');
    if (!raw) return;
    if (raw.startsWith('#')) {
      link.href = new URL(raw, here).href;
      return;
    }
    const url = new URL(link.href);
    const route = url.pathname.slice(checkout.pathname.length);
    if (url.origin === checkout.origin && url.pathname.startsWith(checkout.pathname) && routes.has(route)) {
      if (route === 'pilots.html' || route === 'mechbay.html') {
        link.href = new URL(`previews/hangar-v2/?${route === 'pilots.html' ? 'pilot=daemon' : 'mech=averna'}`, checkout).href;
      } else {
        link.href = new URL(`previews/site-v2/${route}${url.search}${url.hash}`, checkout).href;
      }
    }
  }

  function enhance(root) {
    if (root.matches('a[href]')) rewrite(root);
    root.querySelectorAll('a[href]').forEach(rewrite);
  }
  enhance(document.body);
  const page = location.pathname.split('/').pop();
  const active = page === 'intel.html' ? 'INTEL' : ['campaign.html', 'solstice-rain.html'].includes(page) ? 'CAMPAIGN' : ['pilot.html', 'pilots.html'].includes(page) ? 'BARRACKS' : ['mech.html', 'mechbay.html', 'loadout.html'].includes(page) ? 'MECHBAY' : ['', 'index.html'].includes(page) ? 'OVERVIEW' : '';
  document.querySelectorAll('.brandrow .nav a').forEach(link => {
    if (link.textContent.trim() === active) link.setAttribute('aria-current', 'page');
  });
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) enhance(node);
    }
  }).observe(document.body, { childList: true, subtree: true });

})();

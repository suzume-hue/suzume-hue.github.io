(function () {
  var root = document.documentElement, me = document.currentScript, host = null;
  try { if (window.parent !== window && window.parent.hello) host = window.parent.hello; } catch (e) {}
  if (!host) {
    if (window.top === window) location.replace(new URL('.', me.src).href + me.dataset.to);
    return;
  }
  root.classList.add('is-inside');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var url = new URL(a.href, location.href);
    if (url.pathname === location.pathname && url.hash) return;
    if (url.protocol === 'mailto:') return;
    if (host.go(url)) return e.preventDefault();
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !e.defaultPrevented) host.escape(); });
  window.addEventListener('storage', function (e) {
    if (e.key !== 'scheme-hello' || !e.newValue) return;
    root.setAttribute('data-swapping', '');
    root.setAttribute('data-scheme', e.newValue);
    setTimeout(function () { root.removeAttribute('data-swapping'); }, 60);
    document.dispatchEvent(new CustomEvent('schemechange'));
  });
})();

(function () {
  var parts = [].slice.call(document.querySelectorAll('#contents, .chapter')), bar = document.querySelector('.book-bar');
  var start = document.querySelector('.start'), KEY = 'private-worlds-at', at = -1, waiting = false;
  var BAR = 60;
  function name(i) {
    var n = parts[i].querySelector('.num'), t = parts[i].querySelector('h2').textContent;
    return (n && n.textContent !== '❦' ? n.textContent + '  ' : '') + t;
  }
  function saved() { try { return parseFloat(localStorage.getItem(KEY)) || 0; } catch (e) { return 0; } }
  function top(i) { return parts[i].getBoundingClientRect().top + window.scrollY; }
  function offer() {
    var s = saved(), k = Math.floor(s), on = s >= 2 && k < parts.length;
    start.textContent = on ? 'Continue reading' : 'Start reading';
    start.setAttribute('href', '#' + parts[on ? k : 2].id);
    start.dataset.from = on ? s : '';
    document.querySelectorAll('.contents a').forEach(function (a) {
      if (on && a.getAttribute('href') === '#' + parts[k].id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function look() {
    waiting = false;
    var line = window.innerHeight * .35, k = 0;
    parts.forEach(function (p, i) { if (p.getBoundingClientRect().top <= line) k = i; });
    if (k) {
      var into = Math.max(0, Math.min(.999, (window.scrollY + BAR - top(k)) / parts[k].offsetHeight));
      try { localStorage.setItem(KEY, (k + into).toFixed(3)); } catch (e) {}
    }
    if (k === at) return;
    at = k;
    document.body.classList.toggle('at-contents', !k);
    if (k) bar.querySelector('p').textContent = name(k); else offer();
    bar.querySelector('[data-by="1"]').disabled = k === parts.length - 1;
  }
  function go(i, from) {
    i = Math.max(0, Math.min(parts.length - 1, i));
    window.scrollTo(0, i ? top(i) - (from ? BAR - from * parts[i].offsetHeight : 48) : 0);
    parts[i].querySelector('h1, h2').focus({ preventScroll: true });
    look();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('main a[href^="#"], .book-bar button');
    if (!a) return;
    e.preventDefault();
    look();
    if (a.dataset.by) return go(at + +a.dataset.by);
    if (a.dataset.from) return go(Math.floor(a.dataset.from), a.dataset.from % 1);
    var id = a.dataset.open || a.getAttribute('href').slice(1);
    go(parts.findIndex(function (p) { return p.id === id; }));
  });
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || !at) return;
    if (e.key === 'ArrowRight') go(at + 1);
    if (e.key === 'ArrowLeft') go(at - 1);
  });
  function soon() { if (!waiting) { waiting = true; setTimeout(look, 80); } }
  window.addEventListener('scroll', soon, { passive: true });
  window.addEventListener('resize', soon);
  look();
})();

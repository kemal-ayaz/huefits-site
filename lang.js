// Shows one language at a time: Turkish for visitors from Türkiye (Turkish browser or
// Türkiye time zone), English for everyone else. Order: #tr / #en in the link, then the
// visitor's own choice, then the guess. Without JavaScript both languages stay visible.
(function () {
  var root = document.documentElement;
  var titleEn = document.title;

  function fromHash() {
    var h = location.hash.slice(1);
    return h === 'tr' || h === 'en' ? h : null;
  }
  function saved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }
  function guess() {
    if (/^tr\b/i.test(navigator.language || '')) return 'tr';
    try {
      if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Europe/Istanbul') return 'tr';
    } catch (e) {}
    return 'en';
  }
  function show(lang) {
    root.lang = lang;
    root.setAttribute('data-lang', lang);
    document.title = lang === 'tr' ? root.getAttribute('data-title-tr') || titleEn : titleEn;
  }

  show(fromHash() || saved() || guess());

  addEventListener('hashchange', function () {
    var lang = fromHash();
    if (lang) show(lang);
  });
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[data-set-lang]');
    if (!link) return;
    e.preventDefault();
    var lang = link.getAttribute('data-set-lang');
    try { localStorage.setItem('lang', lang); } catch (err) {}
    // Drop an old #tr / #en so a reload keeps the new choice.
    history.replaceState(null, '', location.pathname + location.search);
    show(lang);
  });
})();

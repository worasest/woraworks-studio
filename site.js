(function () {
  const STORAGE_KEY = 'ww_studio_lang';

  function resolveInitialLang() {
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param === 'th' || param === 'en') {
        localStorage.setItem(STORAGE_KEY, param);
        return param;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'th' || saved === 'en') return saved;
    } catch (e) {}
    return 'th';
  }

  function applyLang(lang) {
    const safeLang = lang === 'en' ? 'en' : 'th';
    document.documentElement.lang = safeLang;
    document.documentElement.dataset.lang = safeLang;

    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (e) {}

    // Update page <title> if bilingual title attributes exist
    const titleEl = document.querySelector('title[data-th][data-en]');
    if (titleEl) {
      document.title = titleEl.getAttribute('data-' + safeLang) || document.title;
    }

    // Update all inline bilingual text nodes
    document.querySelectorAll('[data-th][data-en]').forEach(function (el) {
      if (el.tagName === 'TITLE') return;
      const val = el.getAttribute('data-' + safeLang);
      if (val !== null) el.textContent = val;
    });

    // Update bilingual input / textarea placeholders
    document.querySelectorAll('[data-placeholder-th][data-placeholder-en]').forEach(function (el) {
      const val = el.getAttribute('data-placeholder-' + safeLang);
      if (val !== null) el.setAttribute('placeholder', val);
    });

    // Update segmented TH | EN switch buttons
    document.querySelectorAll('.lang-pill[data-set-lang]').forEach(function (btn) {
      const isActive = btn.getAttribute('data-set-lang') === safeLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Keep URL ?lang= synchronized only if already present in query string
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', safeLang);
        window.history.replaceState({}, '', url.toString());
      }
    } catch (e) {}
  }

  window.WoraWorksI18n = {
    getLang: function () {
      return document.documentElement.dataset.lang === 'en' ? 'en' : 'th';
    },
    setLang: applyLang
  };

  function init() {
    applyLang(resolveInitialLang());

    document.querySelectorAll('.lang-pill[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-set-lang'));
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

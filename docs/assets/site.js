(function () {
  'use strict';

  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));
  if (!buttons.length) return;

  function normalize(value) {
    return value === 'en' ? 'en' : 'es';
  }

  function apply(lang, persist) {
    var next = normalize(lang);
    root.setAttribute('data-lang', next);
    root.setAttribute('lang', next);

    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-set-lang') === next ? 'true' : 'false');
    });

    if (persist) {
      try { localStorage.setItem('open_extensions_lang', next); } catch (error) { /* storage blocked */ }
    }
  }

  var query = new URLSearchParams(window.location.search).get('lang');
  var saved = '';
  try { saved = localStorage.getItem('open_extensions_lang') || ''; } catch (error) { /* storage blocked */ }

  apply(query || saved || 'es', false);

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      apply(button.getAttribute('data-set-lang'), true);
    });
  });
})();
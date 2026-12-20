/* Growth kit — shared by every extension in the family.
 *
 * Local state only: no network calls, no analytics, no new permissions.
 * - Onboarding page: shown once by the background on install.
 * - Review prompt: after a value moment (export, diagnosis) or the 3rd session.
 *   Never at install. Shown once; "Don't show again" is permanent.
 * - More tools / support: rendered inside help or settings containers marked
 *   with [data-ext-growth-tools].
 * - What's new: the background opens it only for major/minor updates.
 *
 * Config is injected at build time: it replaces the __GROWTH_CONFIG__ token.
 */
(function (global) {
  'use strict';

  var CONFIG = {
  "prefix": "xf",
  "version": "",
  "landing": "https://sergioxp.github.io/extensions/",
  "privacy": "https://sergioxp.github.io/extensions/privacy/x-focus.html",
  "issues": "https://github.com/SergioXp/extensions/issues",
  "email": "sergiogonzalezhidalgo@gmail.com",
  "stores": {
    "chrome": "https://sergioxp.github.io/extensions/extensions/x-focus.html",
    "edge": "https://sergioxp.github.io/extensions/extensions/x-focus.html",
    "firefox": "https://addons.mozilla.org/es-ES/firefox/addon/x-focus-hide-sidebars/"
  },
  "highlight": null,
  "tools": []
};

  var api = null;
  try { api = global.chrome || global.browser || null; } catch (error) { api = null; }
  var KEY = CONFIG.prefix + '_growth_v1';
  var DEFAULT_STATE = {
    sessions: 0,
    pendingValue: '',
    reviewShown: false,
    reviewDismissed: false,
    reviewDone: false,
    onboardingSeen: false,
    lastSeenVersion: '',
    whatsNewSeen: ''
  };

  var TXT = {
    es: {
      moreTitle: 'Más herramientas',
      moreLead: 'Otras extensiones del mismo autor. Gratis, sin backend, sin cuentas y sin telemetría.',
      highlightBadge: 'Recomendada',
      openLanding: 'Ver todas las herramientas ↗',
      chromeStore: 'Chrome Web Store ↗',
      firefoxStore: 'Firefox (AMO) ↗',
      detail: 'Más información ↗',
      supportTitle: 'Soporte',
      issues: 'Abrir un issue en GitHub ↗',
      email: 'Escribir a soporte ↗',
      privacy: 'Privacidad ↗',
      onboarding: 'Primeros pasos ↗',
      whatsNew: 'Novedades ↗',
      reviewTitle: '¿Te ahorra tiempo?',
      reviewBody: 'Puedes dejar una reseña en la tienda de tu navegador. Es opcional y no cambia ninguna función. No hay incentivos.',
      reviewYes: 'Dejar una reseña ↗',
      reviewLater: 'Ahora no',
      reviewNever: 'No volver a mostrar',
      close: 'Cerrar',
      langButton: 'EN'
    },
    en: {
      moreTitle: 'More tools',
      moreLead: 'Other extensions by the same author. Free, no backend, no accounts and no telemetry.',
      highlightBadge: 'Recommended',
      openLanding: 'See all tools ↗',
      chromeStore: 'Chrome Web Store ↗',
      firefoxStore: 'Firefox (AMO) ↗',
      detail: 'Learn more ↗',
      supportTitle: 'Support',
      issues: 'Open an issue on GitHub ↗',
      email: 'Email support ↗',
      privacy: 'Privacy ↗',
      onboarding: 'First steps ↗',
      whatsNew: "What's new ↗",
      reviewTitle: 'Does it save you time?',
      reviewBody: 'You can leave a review in your browser store. It is optional and changes no feature. There are no incentives.',
      reviewYes: 'Leave a review ↗',
      reviewLater: 'Not now',
      reviewNever: "Don't show again",
      close: 'Close',
      langButton: 'ES'
    }
  };

  function uiLang() {
    var raw = '';
    try {
      if (api && api.i18n && api.i18n.getUILanguage) raw = api.i18n.getUILanguage();
    } catch (error) { raw = ''; }
    if (!raw) raw = (global.navigator && global.navigator.language) || 'en';
    return String(raw).toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  function tr(key) {
    var lang = uiLang();
    return (TXT[lang] && TXT[lang][key]) || TXT.en[key] || key;
  }

  function platform() {
    var ua = (global.navigator && global.navigator.userAgent) || '';
    if (/Edg\//.test(ua)) return 'edge';
    if (/Firefox\//.test(ua)) return 'firefox';
    return 'chrome';
  }

  function storeUrl() {
    var stores = CONFIG.stores || {};
    var current = platform();
    return stores[current] || stores.chrome || CONFIG.landing;
  }

  function manifestVersion() {
    try {
      if (api && api.runtime && api.runtime.getManifest) return api.runtime.getManifest().version || '';
    } catch (error) { /* preview */ }
    return CONFIG.version || '';
  }

  function extUrl(page) {
    try {
      if (api && api.runtime && api.runtime.getURL) return api.runtime.getURL(page);
    } catch (error) { /* preview */ }
    return page;
  }

  function readFallback() {
    try {
      if (global.localStorage) {
        var raw = global.localStorage.getItem(KEY);
        if (raw) return JSON.parse(raw);
      }
    } catch (error) { /* storage blocked */ }
    return null;
  }

  function writeFallback(state) {
    try {
      if (global.localStorage) global.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (error) { /* storage blocked */ }
  }

  function readState() {
    return new Promise(function (resolve) {
      var fallback = readFallback();
      if (!api || !api.storage || !api.storage.local) {
        resolve(Object.assign({}, DEFAULT_STATE, fallback || {}));
        return;
      }
      var done = false;
      function finish(result) {
        if (done) return;
        done = true;
        var value = result && result[KEY];
        resolve(Object.assign({}, DEFAULT_STATE, value || fallback || {}));
      }
      try {
        var maybe = api.storage.local.get([KEY], function (result) { finish(result); });
        if (maybe && typeof maybe.then === 'function') {
          maybe.then(finish, function () { finish(null); });
        }
      } catch (error) {
        finish(null);
      }
    });
  }

  function writeState(state) {
    writeFallback(state);
    return new Promise(function (resolve) {
      if (!api || !api.storage || !api.storage.local) {
        resolve(state);
        return;
      }
      var payload = {};
      payload[KEY] = state;
      try {
        var maybe = api.storage.local.set(payload, function () { resolve(state); });
        if (maybe && typeof maybe.then === 'function') maybe.then(function () { resolve(state); }, function () { resolve(state); });
      } catch (error) {
        resolve(state);
      }
    });
  }

  function ensureStyle() {
    if (!global.document || global.document.getElementById('ext-growth-style')) return;
    var style = global.document.createElement('style');
    style.id = 'ext-growth-style';
    style.textContent =
      '.eg-tools{font:12px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:inherit;margin:8px 0 0}' +
      '.eg-tools h4{margin:0 0 4px;font-size:12.5px;font-weight:700}' +
      '.eg-tools p{margin:0 0 8px;opacity:.78}' +
      '.eg-card{border:1px solid rgba(120,140,160,.35);border-radius:10px;padding:10px;margin:0 0 8px}' +
      '.eg-badge{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#0b6bcb;margin-bottom:3px}' +
      '@media (prefers-color-scheme:dark){.eg-badge{color:#6cb6f5}}' +
      '.eg-card strong{display:block;font-size:12.5px}' +
      '.eg-card span.eg-desc{display:block;opacity:.8;margin:2px 0 6px}' +
      '.eg-links{display:flex;flex-wrap:wrap;gap:6px 12px}' +
      '.eg-links a,.eg-tools a{color:#0b6bcb;font-weight:600;text-decoration:none}' +
      '.eg-links a:hover,.eg-tools a:hover{text-decoration:underline}' +
      '@media (prefers-color-scheme:dark){.eg-links a,.eg-tools a{color:#6cb6f5}}' +
      '.eg-list{list-style:none;padding:0;margin:0 0 8px;display:flex;flex-wrap:wrap;gap:4px 12px}' +
      '.eg-support{border-top:1px solid rgba(120,140,160,.28);padding-top:8px;margin-top:8px}' +
      '.eg-modal-host{all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none}' +
      '.eg-modal{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);width:min(380px,calc(100vw - 28px));pointer-events:auto;' +
      'font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#10243d;background:#fff;border-radius:14px;' +
      'box-shadow:0 18px 50px rgba(0,0,0,.28);border:1px solid rgba(16,36,61,.12);padding:16px 16px 12px}' +
      '@media (prefers-color-scheme:dark){.eg-modal{color:#edf5fc;background:#122130;border-color:#263b4f}}' +
      '.eg-modal h3{margin:0 0 5px;font-size:14px;font-weight:700}' +
      '.eg-modal p{margin:0 0 12px;opacity:.82;font-size:12.5px}' +
      '.eg-modal-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.eg-modal a.eg-primary,.eg-modal button.eg-primary{background:#0b6bcb;color:#fff;border:0;border-radius:8px;padding:8px 12px;font:600 12.5px/1 inherit;text-decoration:none;cursor:pointer}' +
      '.eg-modal button.eg-ghost{background:transparent;border:1px solid rgba(120,140,160,.45);color:inherit;border-radius:8px;padding:8px 10px;font:600 12px/1 inherit;cursor:pointer}' +
      '.eg-modal button.eg-link{background:transparent;border:0;color:inherit;opacity:.72;font:600 11.5px/1 inherit;cursor:pointer;padding:6px 0;text-decoration:underline}' +
      '.eg-modal .eg-close{position:absolute;top:8px;right:10px;background:transparent;border:0;color:inherit;opacity:.6;font-size:18px;line-height:1;cursor:pointer}';
    (global.document.head || global.document.documentElement).appendChild(style);
  }

  async function markOnboardingSeen() {
    var state = await readState();
    state.onboardingSeen = true;
    state.lastSeenVersion = manifestVersion();
    await writeState(state);
    return state;
  }

  function showReview() {
    if (!global.document) return;
    ensureStyle();
    var old = global.document.getElementById('ext-growth-review');
    if (old) old.remove();

    var host = global.document.createElement('div');
    host.id = 'ext-growth-review';
    host.className = 'eg-modal-host';
    var shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var sheet = global.document.createElement('style');
    sheet.textContent =
      ':host{all:initial}' +
      '.eg-modal{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);width:min(380px,calc(100vw - 28px));pointer-events:auto;' +
      'font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#10243d;background:#fff;border-radius:14px;' +
      'box-shadow:0 18px 50px rgba(0,0,0,.28);border:1px solid rgba(16,36,61,.12);padding:16px 16px 12px}' +
      '@media (prefers-color-scheme:dark){.eg-modal{color:#edf5fc;background:#122130;border-color:#263b4f}}' +
      '.eg-modal h3{margin:0 0 5px;font-size:14px;font-weight:700}' +
      '.eg-modal p{margin:0 0 12px;opacity:.82;font-size:12.5px}' +
      '.eg-modal-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      'a.eg-primary{background:#0b6bcb;color:#fff;border:0;border-radius:8px;padding:8px 12px;font:600 12.5px/1 inherit;text-decoration:none;cursor:pointer}' +
      'button.eg-ghost{background:transparent;border:1px solid rgba(120,140,160,.45);color:inherit;border-radius:8px;padding:8px 10px;font:600 12px/1 inherit;cursor:pointer}' +
      'button.eg-link{background:transparent;border:0;color:inherit;opacity:.72;font:600 11.5px/1 inherit;cursor:pointer;padding:6px 0;text-decoration:underline}' +
      '.eg-close{position:absolute;top:8px;right:10px;background:transparent;border:0;color:inherit;opacity:.6;font-size:18px;line-height:1;cursor:pointer}';
    shadow.appendChild(sheet);

    var box = global.document.createElement('div');
    box.className = 'eg-modal';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'false');
    box.setAttribute('aria-label', tr('reviewTitle'));

    var close = global.document.createElement('button');
    close.type = 'button';
    close.className = 'eg-close';
    close.setAttribute('aria-label', tr('close'));
    close.textContent = '×';
    close.addEventListener('click', function () {
      host.remove();
      readState().then(function (state) {
        if (!state.reviewDone) { state.reviewShown = true; return writeState(state); }
        return null;
      });
    });

    var title = global.document.createElement('h3');
    title.textContent = tr('reviewTitle');
    var body = global.document.createElement('p');
    body.textContent = tr('reviewBody');

    var actions = global.document.createElement('div');
    actions.className = 'eg-modal-actions';

    var yes = global.document.createElement('a');
    yes.className = 'eg-primary';
    yes.href = storeUrl();
    yes.target = '_blank';
    yes.rel = 'noopener';
    yes.textContent = tr('reviewYes');
    yes.addEventListener('click', function () {
      readState().then(function (state) {
        state.reviewDone = true;
        state.reviewShown = true;
        state.reviewDismissed = true;
        return writeState(state);
      }).then(function () { host.remove(); });
    });

    var later = global.document.createElement('button');
    later.type = 'button';
    later.className = 'eg-ghost';
    later.textContent = tr('reviewLater');
    later.addEventListener('click', function () { host.remove(); });

    var never = global.document.createElement('button');
    never.type = 'button';
    never.className = 'eg-link';
    never.textContent = tr('reviewNever');
    never.addEventListener('click', function () {
      readState().then(function (state) {
        state.reviewShown = true;
        state.reviewDismissed = true;
        return writeState(state);
      }).then(function () { host.remove(); });
    });

    actions.append(yes, later, never);
    box.append(close, title, body, actions);
    shadow.appendChild(box);
    (global.document.body || global.document.documentElement).appendChild(host);
  }

  async function maybeReview(state) {
    if (!state) state = await readState();
    if (state.reviewShown || state.reviewDismissed || state.reviewDone) return false;
    var eligible = Number(state.sessions || 0) >= 3 || Boolean(state.pendingValue);
    if (!eligible) return false;
    state.reviewShown = true;
    state.pendingValue = '';
    await writeState(state);
    showReview();
    return true;
  }

  async function trackSession() {
    var state = await readState();
    state.sessions = Number(state.sessions || 0) + 1;
    await writeState(state);
    maybeReview(state);
    return state.sessions;
  }

  async function value(kind) {
    var state = await readState();
    state.pendingValue = kind || 'value';
    await writeState(state);
    maybeReview(state);
    return state.pendingValue;
  }

  function link(text, href) {
    var a = global.document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = text;
    return a;
  }

  function mountTools(el) {
    if (!el || !global.document || el.getAttribute('data-ext-growth-ready') === 'true') return;
    el.setAttribute('data-ext-growth-ready', 'true');
    ensureStyle();
    var wrap = global.document.createElement('div');
    wrap.className = 'eg-tools';

    var title = global.document.createElement('h4');
    title.textContent = tr('moreTitle');
    var lead = global.document.createElement('p');
    lead.textContent = tr('moreLead');
    wrap.append(title, lead);

    var highlight = CONFIG.highlight;
    if (highlight) {
      var card = global.document.createElement('div');
      card.className = 'eg-card';
      var badge = global.document.createElement('span');
      badge.className = 'eg-badge';
      badge.textContent = tr('highlightBadge');
      var name = global.document.createElement('strong');
      name.textContent = highlight.name;
      var desc = global.document.createElement('span');
      desc.className = 'eg-desc';
      desc.textContent = highlight.desc;
      var links = global.document.createElement('div');
      links.className = 'eg-links';
      if (highlight.chrome) links.appendChild(link(tr('chromeStore'), highlight.chrome));
      if (highlight.firefox) links.appendChild(link(tr('firefoxStore'), highlight.firefox));
      if (highlight.landing) links.appendChild(link(tr('detail'), highlight.landing));
      card.append(badge, name, desc, links);
      wrap.appendChild(card);
    }

    var tools = CONFIG.tools || [];
    if (tools.length) {
      var list = global.document.createElement('ul');
      list.className = 'eg-list';
      tools.forEach(function (tool) {
        var item = global.document.createElement('li');
        item.appendChild(link(tool.name + ' ↗', tool.url));
        list.appendChild(item);
      });
      wrap.appendChild(list);
    }

    var landing = global.document.createElement('div');
    landing.className = 'eg-links';
    landing.appendChild(link(tr('openLanding'), CONFIG.landing));
    wrap.appendChild(landing);

    var support = global.document.createElement('div');
    support.className = 'eg-support';
    var supportTitle = global.document.createElement('h4');
    supportTitle.textContent = tr('supportTitle');
    var supportLinks = global.document.createElement('div');
    supportLinks.className = 'eg-links';
    if (CONFIG.issues) supportLinks.appendChild(link(tr('issues'), CONFIG.issues));
    if (CONFIG.email) supportLinks.appendChild(link(tr('email'), 'mailto:' + CONFIG.email));
    if (CONFIG.privacy) supportLinks.appendChild(link(tr('privacy'), CONFIG.privacy));
    supportLinks.appendChild(link(tr('onboarding'), extUrl('onboarding.html')));
    supportLinks.appendChild(link(tr('whatsNew'), extUrl('whats-new.html')));
    support.append(supportTitle, supportLinks);
    wrap.appendChild(support);

    el.appendChild(wrap);
  }

  function applyPageLang(force) {
    if (!global.document) return;
    var lang = force || uiLang();
    global.document.documentElement.lang = lang;
    global.document.querySelectorAll('[data-g-lang]').forEach(function (node) {
      node.hidden = node.getAttribute('data-g-lang') !== lang;
    });
    global.document.querySelectorAll('[data-g-lang-toggle]').forEach(function (node) {
      node.textContent = lang === 'es' ? 'EN' : 'ES';
      node.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
    });
    global.document.querySelectorAll('[data-g-lang-current]').forEach(function (node) {
      node.hidden = node.getAttribute('data-g-lang-current') !== lang;
    });
  }

  function wireLang() {
    var buttons = global.document.querySelectorAll('[data-g-lang-toggle]');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        applyPageLang(uiLang() === 'es' ? 'en' : 'es');
      });
    });
  }

  function boot() {
    if (!global.document || !global.document.body) return;
    ensureStyle();
    var page = global.document.body.getAttribute('data-growth-page');
    if (page === 'onboarding') {
      applyPageLang();
      wireLang();
      markOnboardingSeen();
    } else if (page === 'whats-new') {
      applyPageLang();
      wireLang();
    }
    global.document.querySelectorAll('[data-ext-growth-tools]').forEach(mountTools);
  }

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
      boot();
    }
  }

  global.ExtGrowth = {
    config: CONFIG,
    platform: platform,
    storeUrl: storeUrl,
    trackSession: trackSession,
    value: value,
    maybeReview: maybeReview,
    mountTools: mountTools,
    markOnboardingSeen: markOnboardingSeen,
    showReview: showReview,
    readState: readState
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

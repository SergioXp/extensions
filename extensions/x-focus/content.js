(() => {
  'use strict';

  const KEY = 'xf-state-v1';
  const root = document.documentElement;
  const state = { left: false, right: false, width: 100 }; // false = oculto; original = 600 px de X
  let host = null;
  let leftButton = null;
  let rightButton = null;
  let widthButton = null;
  let menu = null;
  let range = null;
  let rangeRow = null;
  let rangeValue = null;
  let hint = null;
  let optionButtons = [];
  let menuOpen = false;
  let scheduled = false;

  // Ocultar desde el primer frame. El estado guardado, si existe, se aplica después.
  root.classList.add('xf-hide-left', 'xf-hide-right');

  const storage = (() => {
    try {
      return (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local)
        ? chrome.storage.local
        : null;
    } catch (_) {
      return null;
    }
  })();

  function normalizeWidth(value) {
    if (value === 'original') return 'original';
    // 'auto' era el valor de la versión anterior: ahora el centro arranca al 100%.
    if (value === 'auto' || value === undefined || value === null) return 100;
    const number = Number(value);
    if (!Number.isFinite(number)) return 100;
    return Math.min(100, Math.max(50, Math.round(number / 5) * 5));
  }

  function sideText(side, visible) {
    if (side === 'left') {
      return visible
        ? { icon: '<', label: 'Ocultar barra lateral izquierda' }
        : { icon: '>', label: 'Mostrar barra lateral izquierda' };
    }
    return visible
      ? { icon: '>', label: 'Ocultar barra lateral derecha' }
      : { icon: '<', label: 'Mostrar barra lateral derecha' };
  }

  function updateButtons() {
    if (!leftButton || !rightButton) return;

    const left = sideText('left', state.left);
    const right = sideText('right', state.right);

    leftButton.textContent = left.icon;
    leftButton.title = left.label;
    leftButton.setAttribute('aria-label', left.label);
    leftButton.setAttribute('aria-expanded', String(state.left));

    rightButton.textContent = right.icon;
    rightButton.title = right.label;
    rightButton.setAttribute('aria-label', right.label);
    rightButton.setAttribute('aria-expanded', String(state.right));
  }

  function updateWidthUI() {
    if (!range || !rangeRow || !rangeValue || !hint) return;

    const active = state.width === 'original' ? 'original' : String(state.width);
    for (const button of optionButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.width === active));
    }

    const custom = state.width !== 'original';
    rangeRow.hidden = !custom;
    range.value = String(custom ? state.width : 75);
    rangeValue.textContent = custom ? `${state.width}%` : 'Original';

    if (!custom) {
      hint.textContent = 'Original: 600 px de X. Elige 75% o 100% para ajustar.';
    } else if (state.left && state.right) {
      hint.textContent = 'Oculta al menos un lateral para aplicar este ancho.';
    } else {
      hint.textContent = 'Se aplica sobre el espacio libre que dejan los laterales.';
    }
  }

  function updateCenterWidth() {
    if (!root.classList.contains('xf-wide')) {
      root.style.removeProperty('--xf-center-width');
      return;
    }

    const main = document.querySelector('main[role="main"]');
    if (!main) return;

    // El lateral derecho visible sigue ocupando su sitio: el porcentaje se calcula
    // sobre el ancho que queda para la columna, no sobre el viewport completo.
    const sidebar = document.querySelector('[data-testid="sidebarColumn"]');
    const sidebarWidth = state.right && sidebar ? sidebar.getBoundingClientRect().width : 0;
    const available = Math.max(0, main.getBoundingClientRect().width - sidebarWidth);
    const width = Math.round(available * state.width / 100);
    root.style.setProperty('--xf-center-width', `${width}px`);
  }

  function positionButtons() {
    if (!leftButton || !rightButton) return;

    const header = document.querySelector('header[role="banner"]');
    const sidebar = document.querySelector('[data-testid="sidebarColumn"]');
    const headerWidth = state.left && header ? header.getBoundingClientRect().width : 0;
    const sidebarBox = state.right && sidebar ? sidebar.getBoundingClientRect() : null;

    // Con el lateral abierto, el tirador se pega a su borde interior.
    leftButton.style.left = headerWidth > 0
      ? `${Math.max(0, headerWidth - 11)}px`
      : '0';
    rightButton.style.right = sidebarBox
      ? `${Math.max(0, window.innerWidth - sidebarBox.left - 11)}px`
      : '16px';
  }

  function apply() {
    const wide = (!state.left || !state.right) && state.width !== 'original';

    root.classList.toggle('xf-hide-left', !state.left);
    root.classList.toggle('xf-hide-right', !state.right);
    root.classList.toggle('xf-wide', wide);

    updateCenterWidth();
    updateButtons();
    updateWidthUI();
    requestAnimationFrame(positionButtons);
  }

  function save() {
    if (!storage) return;
    storage.set({
      [KEY]: {
        left: state.left,
        right: state.right,
        width: state.width
      }
    });
  }

  function toggle(side) {
    state[side] = !state[side];
    apply();
    save();
    if (globalThis.ExtGrowth) globalThis.ExtGrowth.value('layout');
  }

  function setWidth(value) {
    state.width = normalizeWidth(value);
    apply();
    save();
    if (globalThis.ExtGrowth) globalThis.ExtGrowth.value('width');
  }

  function setMenu(open) {
    if (!menu || !widthButton) return;
    menuOpen = open;
    menu.hidden = !open;
    widthButton.setAttribute('aria-expanded', String(open));
  }

  function makeSideButton(side) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `xf-button xf-${side}`;
    button.dataset.side = side;
    button.addEventListener('click', () => toggle(side));
    return button;
  }

  function makeWidthButton() {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'xf-width-button';
    button.textContent = 'Ancho';
    button.title = 'Elegir el ancho de la columna';
    button.setAttribute('aria-label', 'Elegir el ancho de la columna');
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => setMenu(!menuOpen));
    return button;
  }

  function makeMenu() {
    const panel = document.createElement('div');
    panel.className = 'xf-menu';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Ancho de la columna');

    const title = document.createElement('div');
    title.className = 'xf-menu-title';
    title.textContent = 'Ancho de la columna';

    const options = document.createElement('div');
    options.className = 'xf-options';

    optionButtons = [
      { value: 'original', label: 'Original' },
      { value: '75', label: '75%' },
      { value: '100', label: '100%' }
    ].map(({ value, label }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'xf-option';
      button.dataset.width = value;
      button.textContent = label;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        setWidth(value);
        setMenu(false);
      });
      options.appendChild(button);
      return button;
    });

    rangeRow = document.createElement('div');
    rangeRow.className = 'xf-range-row';

    range = document.createElement('input');
    range.type = 'range';
    range.min = '50';
    range.max = '100';
    range.step = '5';
    range.value = '100';
    range.setAttribute('aria-label', 'Porcentaje del ancho de la columna');
    range.addEventListener('input', () => setWidth(Number(range.value)));

    rangeValue = document.createElement('span');
    rangeValue.className = 'xf-range-value';

    rangeRow.append(range, rangeValue);

    hint = document.createElement('p');
    hint.className = 'xf-hint';

    const isEs = String(navigator.language || '').toLowerCase().startsWith('es');
    const links = document.createElement('div');
    links.className = 'xf-links';

    const hubLink = document.createElement('a');
    hubLink.className = 'xf-link';
    hubLink.href = 'https://sergioxp.github.io/extensions/';
    hubLink.target = '_blank';
    hubLink.rel = 'noopener';
    hubLink.textContent = isEs ? 'Más extensiones ↗' : 'More tools ↗';

    const supportLink = document.createElement('a');
    supportLink.className = 'xf-link';
    supportLink.href = 'https://ko-fi.com/sergioxp';
    supportLink.target = '_blank';
    supportLink.rel = 'noopener';
    supportLink.textContent = isEs ? '☕ Apoyar el proyecto' : '☕ Support the project';

    links.append(hubLink, supportLink);
    panel.append(title, options, rangeRow, hint, links);
    return panel;
  }

  function styleText() {
    return `
      :host {
        all: initial;
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        pointer-events: none;
      }
      .xf-button,
      .xf-width-button,
      .xf-option,
      .xf-menu {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .xf-button {
        position: fixed;
        top: 50%;
        width: 22px;
        height: 56px;
        padding: 0;
        transform: translateY(-50%);
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(15, 20, 25, 0.78);
        color: #e7e9ea;
        font-size: 18px;
        font-weight: 700;
        line-height: 1;
        cursor: pointer;
        pointer-events: auto;
        opacity: 0.55;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.28);
        transition: opacity 120ms ease, background 120ms ease, color 120ms ease;
      }
      .xf-button:hover,
      .xf-button:focus-visible {
        opacity: 1;
        background: #1d9bf0;
        color: #fff;
      }
      .xf-button:focus-visible,
      .xf-width-button:focus-visible,
      .xf-option:focus-visible {
        outline: 2px solid #1d9bf0;
        outline-offset: 2px;
      }
      .xf-left {
        left: 0;
        border-left: 0;
        border-radius: 0 8px 8px 0;
      }
      .xf-right {
        right: 16px;
        border-right: 0;
        border-radius: 8px 0 0 8px;
      }
      .xf-width-button {
        position: fixed;
        left: 50%;
        bottom: 14px;
        height: 28px;
        padding: 0 12px;
        transform: translateX(-50%);
        border: 1px solid rgba(255, 255, 255, 0.18);
        border-radius: 999px;
        background: rgba(15, 20, 25, 0.78);
        color: #e7e9ea;
        font-size: 11px;
        font-weight: 600;
        line-height: 1;
        cursor: pointer;
        pointer-events: auto;
        opacity: 0.45;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.28);
        transition: opacity 120ms ease, background 120ms ease, color 120ms ease;
      }
      .xf-width-button:hover,
      .xf-width-button:focus-visible {
        opacity: 1;
        background: #1d9bf0;
        color: #fff;
      }
      .xf-menu {
        position: fixed;
        left: 50%;
        bottom: 52px;
        width: 236px;
        padding: 12px;
        transform: translateX(-50%);
        border: 1px solid #38444d;
        border-radius: 14px;
        background: rgba(15, 20, 25, 0.98);
        color: #e7e9ea;
        box-shadow: 0 12px 34px rgba(0, 0, 0, 0.45);
        pointer-events: auto;
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
      }
      .xf-menu[hidden] {
        display: none !important;
      }
      .xf-menu-title {
        margin-bottom: 10px;
        color: #8b98a5;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.12em;
        line-height: 1.2;
        text-transform: uppercase;
      }
      .xf-options {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
      }
      .xf-option {
        padding: 8px 4px;
        border: 1px solid #38444d;
        border-radius: 8px;
        background: transparent;
        color: #e7e9ea;
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        cursor: pointer;
      }
      .xf-option:hover {
        border-color: #1d9bf0;
        color: #fff;
      }
      .xf-option[aria-pressed="true"] {
        border-color: #1d9bf0;
        background: #1d9bf0;
        color: #fff;
      }
      .xf-range-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 12px;
      }
      .xf-range-row[hidden] {
        display: none !important;
      }
      .xf-range-row input {
        width: 100%;
        accent-color: #1d9bf0;
        cursor: pointer;
      }
      .xf-range-value {
        min-width: 40px;
        color: #e7e9ea;
        font-size: 12px;
        font-weight: 600;
        text-align: right;
      }
      .xf-hint {
        margin: 9px 0 0;
        color: #8b98a5;
        font-size: 10px;
        font-weight: 400;
        line-height: 1.4;
      }
      .xf-links {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 10px;
        padding-top: 8px;
        border-top: 1px solid rgba(255, 255, 255, 0.12);
      }
      .xf-link {
        color: #8b98a5;
        font-size: 10px;
        font-weight: 500;
        line-height: 1.3;
        text-decoration: none;
      }
      .xf-link:hover { color: #e7e9ea; text-decoration: underline; }
      @media (max-width: 700px) {
        .xf-button {
          width: 20px;
          height: 48px;
          font-size: 16px;
        }
        .xf-menu {
          width: calc(100vw - 24px);
          max-width: 236px;
        }
      }
    `;
  }

  function mount() {
    if (host && host.isConnected) return;

    host = document.createElement('div');
    host.id = 'xf-controls';
    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = styleText();

    leftButton = makeSideButton('left');
    rightButton = makeSideButton('right');
    widthButton = makeWidthButton();
    menu = makeMenu();

    shadow.append(style, leftButton, rightButton, widthButton, menu);
    (document.body || root).appendChild(host);
    updateButtons();
    updateWidthUI();
    updateCenterWidth();
    positionButtons();
  }

  function hasTimeline() {
    return Boolean(document.querySelector('[data-testid="primaryColumn"]'));
  }

  function syncLayout() {
    const ready = hasTimeline();
    root.classList.toggle('xf-ready', ready);

    if (ready) mount();
    if (host) host.style.display = ready ? '' : 'none';
    updateCenterWidth();
    positionButtons();
  }

  function scheduleSync() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      syncLayout();
    });
  }

  function load() {
    if (!storage) return;

    storage.get(KEY, (value) => {
      if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.lastError) return;

      const saved = value && value[KEY];
      if (!saved) return;
      if (typeof saved.left === 'boolean') state.left = saved.left;
      if (typeof saved.right === 'boolean') state.right = saved.right;
      if (saved.width !== undefined) state.width = normalizeWidth(saved.width);
      apply();
    });

    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local' || !changes[KEY]) return;
        const next = changes[KEY].newValue;
        if (!next) return;
        state.left = Boolean(next.left);
        state.right = Boolean(next.right);
        state.width = normalizeWidth(next.width);
        apply();
      });
    }
  }

  function start() {
    apply();
    syncLayout();
    load();
    if (globalThis.ExtGrowth) globalThis.ExtGrowth.trackSession();

    const observer = new MutationObserver(scheduleSync);
    observer.observe(root, { childList: true, subtree: true });

    window.addEventListener('resize', apply, { passive: true });

    document.addEventListener('pointerdown', (event) => {
      if (!menuOpen) return;
      if (event.composedPath().includes(host)) return;
      setMenu(false);
    }, true);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuOpen) setMenu(false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();

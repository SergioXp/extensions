'use strict';

/* Growth: onboarding once on install; what's new only on major/minor version updates. */
(function () {
  var api = globalThis.chrome || globalThis.browser;
  if (!api || !api.runtime || !api.runtime.onInstalled) return;
  var KEY = 'xf_growth_v1';
  function readState() {
    return new Promise(function (resolve) {
      try {
        var maybe = api.storage.local.get([KEY], function (res) { resolve((res && res[KEY]) || {}); });
        if (maybe && typeof maybe.then === 'function') {
          maybe.then(function (res) { resolve((res && res[KEY]) || {}); }, function () { resolve({}); });
        }
      } catch (e) { resolve({}); }
    });
  }
  function writeState(state) {
    var payload = {};
    payload[KEY] = state;
    try {
      var maybe = api.storage.local.set(payload);
      if (maybe && typeof maybe.then === 'function') maybe.catch(function () {});
    } catch (e) { /* storage blocked */ }
  }
  function majorMinor(v) { var p = String(v || '').split('.'); return p[0] + '.' + (p[1] || '0'); }
  api.runtime.onInstalled.addListener(function (details) {
    if (!details) return;
    var current = api.runtime.getManifest().version;
    readState().then(function (state) {
      if (details.reason === 'install') {
        if (!state.onboardingSeen) {
          state.onboardingSeen = true;
          state.onboardingVersion = current;
          writeState(state);
          try { api.tabs.create({ url: api.runtime.getURL('onboarding.html') }); } catch (e) { /* no tabs */ }
        }
        state.lastSeenVersion = current;
        writeState(state);
      } else if (details.reason === 'update') {
        var prev = details.previousVersion || state.lastSeenVersion || '';
        if (prev && majorMinor(prev) !== majorMinor(current) && state.whatsNewSeen !== current) {
          state.whatsNewSeen = current;
          writeState(state);
          try { api.tabs.create({ url: api.runtime.getURL('whats-new.html') }); } catch (e) { /* no tabs */ }
        }
        state.lastSeenVersion = current;
        writeState(state);
      }
    });
  });
})();

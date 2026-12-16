(() => {
  'use strict';

  const STORAGE_KEY = '__yupi_x_helper_config__';
  const EVENT_CONFIG_UPDATE = 'yupi-x-helper:config-update';
  const EVENT_STATUS_REQ = 'yupi-x-helper:status-request';
  const EVENT_STATUS_RES = 'yupi-x-helper:status-response';

  const CONFIG_VERSION = 2;
  const DEFAULT_CONFIG = {
    configVersion: CONFIG_VERSION,
    enabled: true,
    mode: 'coexist',
    exactCount: false,
  };

  // Cross-browser WebExtension API wrapper (Chrome / Edge / Brave / Arc / Firefox / Safari)
  const useBrowserPromiseApi =
    typeof globalThis.browser !== 'undefined' &&
    Boolean(globalThis.browser.runtime && globalThis.browser.storage);
  const extApi = useBrowserPromiseApi ? globalThis.browser : globalThis.chrome;

  function storageGetAll() {
    if (useBrowserPromiseApi) {
      return extApi.storage.local.get(null).catch(() => ({}));
    }
    return new Promise((resolve) => {
      try {
        extApi.storage.local.get(null, (items) => resolve(items || {}));
      } catch {
        resolve({});
      }
    });
  }

  function storageSet(data) {
    if (useBrowserPromiseApi) {
      return extApi.storage.local.set(data).catch(() => {});
    }
    return new Promise((resolve) => {
      try {
        extApi.storage.local.set(data, () => resolve());
      } catch {
        resolve();
      }
    });
  }

  function normalizeConfig(raw) {
    const obj = raw && typeof raw === 'object' ? raw : {};
    const isOutdated = Number(obj.configVersion) < CONFIG_VERSION;
    return {
      configVersion: CONFIG_VERSION,
      enabled: typeof obj.enabled === 'boolean' ? obj.enabled : DEFAULT_CONFIG.enabled,
      mode: isOutdated
        ? DEFAULT_CONFIG.mode
        : obj.mode === 'native'
          ? 'native'
          : 'coexist',
      exactCount: typeof obj.exactCount === 'boolean' ? obj.exactCount : DEFAULT_CONFIG.exactCount,
    };
  }

  function mirrorToLocalStorage(cfg) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch {
      // ignore restricted storage errors
    }
  }

  function dispatchConfigToMain(cfg) {
    window.dispatchEvent(
      new CustomEvent(EVENT_CONFIG_UPDATE, {
        detail: JSON.stringify(cfg),
      })
    );
  }

  // Sync extension storage -> localStorage on startup (and migrate v1 config cleanly)
  storageGetAll().then((stored) => {
    const needsMigration = !stored || Number(stored.configVersion) < CONFIG_VERSION;
    const cfg = normalizeConfig(stored);
    mirrorToLocalStorage(cfg);
    dispatchConfigToMain(cfg);
    if (needsMigration) {
      storageSet(cfg);
    }
  });

  // React to setting changes made in popup across all open X tabs
  if (extApi && extApi.storage && extApi.storage.onChanged) {
    extApi.storage.onChanged.addListener((_changes, areaName) => {
      if (areaName !== 'local') return;
      storageGetAll().then((stored) => {
        const cfg = normalizeConfig(stored);
        mirrorToLocalStorage(cfg);
        dispatchConfigToMain(cfg);
      });
    });
  }

  // Handle popup status query (works with both Promise-based Firefox/Safari and Chrome callback)
  if (extApi && extApi.runtime && extApi.runtime.onMessage) {
    extApi.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (!msg || typeof msg !== 'object' || msg.type !== 'GET_STATUS') {
        return false;
      }

      const fetchStatus = () =>
        new Promise((resolve) => {
          let settled = false;
          const onStatus = (event) => {
            if (settled) return;
            settled = true;
            window.removeEventListener(EVENT_STATUS_RES, onStatus);
            let parsed = event.detail;
            if (typeof parsed === 'string') {
              try {
                parsed = JSON.parse(parsed);
              } catch {
                parsed = null;
              }
            }
            resolve({ ok: Boolean(parsed), data: parsed });
          };

          window.addEventListener(EVENT_STATUS_RES, onStatus);
          window.dispatchEvent(new CustomEvent(EVENT_STATUS_REQ));

          setTimeout(() => {
            if (!settled) {
              settled = true;
              window.removeEventListener(EVENT_STATUS_RES, onStatus);
              resolve({ ok: false });
            }
          }, 600);
        });

      if (useBrowserPromiseApi) {
        return fetchStatus();
      }

      fetchStatus().then(sendResponse);
      return true;
    });
  }
})();

(() => {
  'use strict';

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

  const versionText = `v${(extApi?.runtime?.getManifest?.()?.version || '1.1.0')}`;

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

  function queryActiveTabs() {
    const query = { active: true, currentWindow: true };
    if (useBrowserPromiseApi) {
      return extApi.tabs.query(query).catch(() => []);
    }
    return new Promise((resolve) => {
      try {
        extApi.tabs.query(query, (tabs) => resolve(tabs || []));
      } catch {
        resolve([]);
      }
    });
  }

  function sendTabMessage(tabId, message) {
    if (useBrowserPromiseApi) {
      return extApi.tabs.sendMessage(tabId, message).catch(() => null);
    }
    return new Promise((resolve) => {
      try {
        extApi.tabs.sendMessage(tabId, message, (resp) => {
          if (extApi.runtime && extApi.runtime.lastError) {
            resolve(null);
            return;
          }
          resolve(resp || null);
        });
      } catch {
        resolve(null);
      }
    });
  }

  function reloadTab(tabId) {
    if (useBrowserPromiseApi) {
      return extApi.tabs.reload(tabId).catch(() => {});
    }
    return new Promise((resolve) => {
      try {
        extApi.tabs.reload(tabId, {}, () => resolve());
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

  const enabledToggle = document.getElementById('enabledToggle');
  const exactCountToggle = document.getElementById('exactCountToggle');
  const optionsGroup = document.getElementById('optionsGroup');
  const modeRadios = Array.from(document.querySelectorAll('input[name="mode"]'));
  const modeOptions = Array.from(document.querySelectorAll('.mode-option'));
  const statusBadge = document.getElementById('statusBadge');
  const reloadBanner = document.getElementById('reloadBanner');
  const reloadText = document.getElementById('reloadText');
  const reloadBtn = document.getElementById('reloadBtn');
  const liveMeta = document.getElementById('liveMeta');

  let currentConfig = { ...DEFAULT_CONFIG };
  let activeXTabId = null;
  let tabPageState = null;

  function isXUrl(url) {
    if (!url) return false;
    return /^https:\/\/(mobile\.)?(x|twitter)\.com\//i.test(url);
  }

  function renderForm(cfg) {
    enabledToggle.checked = cfg.enabled;
    exactCountToggle.checked = cfg.exactCount;
    optionsGroup.classList.toggle('disabled', !cfg.enabled);

    modeRadios.forEach((radio) => {
      radio.checked = radio.value === cfg.mode;
    });
    modeOptions.forEach((opt) => {
      opt.classList.toggle('selected', opt.dataset.mode === cfg.mode);
    });
  }

  function updateReloadBanner() {
    if (!activeXTabId || !tabPageState) {
      reloadBanner.classList.add('hidden');
      return;
    }

    const wantNativeSwitch = currentConfig.enabled && currentConfig.mode === 'native';
    const hasNativeSwitch = Boolean(tabPageState.initialNativeSwitchApplied);

    if (wantNativeSwitch !== hasNativeSwitch) {
      reloadText.textContent = wantNativeSwitch
        ? '刷新当前 X 页面即可切换至经典原生模式'
        : '刷新当前 X 页面即可恢复底部 Grok 按钮';
      reloadBanner.classList.remove('hidden');
    } else {
      reloadBanner.classList.add('hidden');
    }
  }

  function renderStatus() {
    if (!activeXTabId) {
      statusBadge.textContent = '未在 X 页面';
      statusBadge.className = 'status-badge status-idle';
      liveMeta.textContent = `打开 x.com 即可自动生效 · ${versionText}`;
      updateReloadBanner();
      return;
    }

    if (!tabPageState) {
      statusBadge.textContent = '需刷新页面';
      statusBadge.className = 'status-badge status-warn';
      liveMeta.textContent = `首次安装后刷新一次 X 页面即可激活 · ${versionText}`;
      reloadText.textContent = '当前标签页早于插件加载，刷新一次即可生效';
      reloadBanner.classList.remove('hidden');
      return;
    }

    const stats = tabPageState.stats || {};
    const total = (stats.nativeCount || 0) + (stats.injectedCount || 0);

    if (!currentConfig.enabled) {
      statusBadge.textContent = '已暂停';
      statusBadge.className = 'status-badge status-idle';
      liveMeta.textContent = `时间线曝光量恢复已暂停 · ${versionText}`;
    } else if (stats.activeEngine === 'native') {
      statusBadge.textContent = '经典原生';
      statusBadge.className = 'status-badge status-active';
      liveMeta.textContent =
        total > 0
          ? `当前视口已原生恢复 ${total} 条推文曝光量 · ${versionText}`
          : `已启用经典原生曝光量组件 · ${versionText}`;
    } else if (stats.activeEngine === 'coexist') {
      statusBadge.textContent = '共存运行中';
      statusBadge.className = 'status-badge status-active';
      liveMeta.textContent =
        total > 0
          ? `已保留底部 Grok 并展示 ${total} 条曝光量 · ${versionText}`
          : `已启用保留底部 Grok 共存模式 · ${versionText}`;
    } else {
      statusBadge.textContent = '兼容运行中';
      statusBadge.className = 'status-badge status-active';
      liveMeta.textContent =
        total > 0
          ? `本地兼容引擎已展示 ${total} 条推文曝光量 · ${versionText}`
          : `本地兼容引擎就绪 · ${versionText}`;
    }

    updateReloadBanner();
  }

  async function queryActiveTabStatus() {
    const tabs = await queryActiveTabs();
    const tab = tabs && tabs[0];
    if (!tab || !isXUrl(tab.url)) {
      activeXTabId = null;
      tabPageState = null;
      renderStatus();
      return;
    }

    activeXTabId = tab.id;
    const resp = await sendTabMessage(tab.id, { type: 'GET_STATUS' });
    tabPageState = resp && resp.ok ? resp.data : null;
    renderStatus();
  }

  async function saveConfig(partial) {
    currentConfig = normalizeConfig({ ...currentConfig, ...partial, configVersion: CONFIG_VERSION });
    renderForm(currentConfig);
    await storageSet(currentConfig);
    setTimeout(() => {
      queryActiveTabStatus();
    }, 120);
  }

  // Event bindings
  enabledToggle.addEventListener('change', () => {
    saveConfig({ enabled: enabledToggle.checked });
  });

  exactCountToggle.addEventListener('change', () => {
    saveConfig({ exactCount: exactCountToggle.checked });
  });

  modeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (radio.checked) {
        saveConfig({ mode: radio.value });
      }
    });
  });

  reloadBtn.addEventListener('click', async () => {
    if (!activeXTabId) return;
    await reloadTab(activeXTabId);
    window.close();
  });

  // Init
  storageGetAll().then(async (stored) => {
    const needsMigration = !stored || Number(stored.configVersion) < CONFIG_VERSION;
    currentConfig = normalizeConfig(stored);
    if (needsMigration) {
      await storageSet(currentConfig);
    }
    renderForm(currentConfig);
    queryActiveTabStatus();
  });
})();

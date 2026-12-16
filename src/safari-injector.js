(() => {
  'use strict';

  // Safari compatibility loader: injects content-main.js into the page's MAIN world at document_start
  const extApi =
    typeof globalThis.browser !== 'undefined' && globalThis.browser.runtime
      ? globalThis.browser
      : globalThis.chrome;

  if (!extApi || !extApi.runtime || !extApi.runtime.getURL) return;

  const script = document.createElement('script');
  script.src = extApi.runtime.getURL('src/content-main.js');
  script.async = false;
  script.onload = () => script.remove();
  script.onerror = () => script.remove();
  (document.head || document.documentElement).appendChild(script);
})();

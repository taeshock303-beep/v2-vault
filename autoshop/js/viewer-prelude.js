(function () {
  if (globalThis.__cefViewerPrelude) return;
  globalThis.__cefViewerPrelude = true;

  globalThis.global = globalThis.global || globalThis;
  if (!globalThis.global.server) globalThis.global.server = 'DEVELOP';
  globalThis.isRussia = true;

  globalThis.mp = globalThis.mp || {};
  globalThis.mp.isFake = true;

  const CDN_RE = /https?:\/\/cdn\.majestic-files\.(?:net|com)/;

  function blocked(url) {
    return /sentry-majestic\.com|sentry\.io/i.test(String(url || ''));
  }

  function proxyCdnUrl(url) {
    if (typeof url !== 'string') return url;
    return url
      .replace(/https:\/\/cdn\.majestic-files\.net/g, `${location.origin}/cdn/cdn.majestic-files.net`)
      .replace(/https:\/\/cdn\.majestic-files\.com/g, `${location.origin}/cdn/cdn.majestic-files.com`);
  }

  function rewriteMediaUrl(value) {
    if (!value || !CDN_RE.test(value)) return value;
    return proxyCdnUrl(value);
  }

  function rewriteElement(el) {
    if (!el || el.nodeType !== 1) return;
    for (const attr of ['src', 'srcset', 'href', 'poster']) {
      const value = el.getAttribute(attr);
      if (!value || !CDN_RE.test(value)) continue;
      const next = attr === 'srcset'
        ? value.split(',').map((part) => {
          const chunks = part.trim().split(/\s+/);
          chunks[0] = proxyCdnUrl(chunks[0]);
          return chunks.join(' ');
        }).join(', ')
        : proxyCdnUrl(value);
      if (next !== value) el.setAttribute(attr, next);
    }
    const style = el.getAttribute('style');
    if (style && CDN_RE.test(style)) {
      el.setAttribute('style', proxyCdnUrl(style));
    }
  }

  function scanTree(root) {
    if (!root || root.nodeType !== 1) return;
    rewriteElement(root);
    root.querySelectorAll?.('[src],[srcset],[href],[poster],[style]').forEach(rewriteElement);
  }

  const domObserver = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'childList') {
        for (const node of record.addedNodes) scanTree(node);
      } else if (record.type === 'attributes') {
        rewriteElement(record.target);
      }
    }
  });

  domObserver.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['src', 'srcset', 'href', 'poster', 'style'],
  });

  const originalFetch = globalThis.fetch?.bind(globalThis);
  if (originalFetch) {
    globalThis.fetch = function patchedFetch(input, init) {
      const url = typeof input === 'string' ? input : input?.url || '';
      if (blocked(url)) {
        return Promise.resolve(new Response('{}', {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }));
      }
      if (typeof input === 'string') return originalFetch(proxyCdnUrl(input), init);
      if (input instanceof Request) return originalFetch(new Request(proxyCdnUrl(input.url), input), init);
      return originalFetch(input, init);
    };
  }

  const xhrOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function patchedOpen(method, url, ...rest) {
    this.__cefBlocked = blocked(url);
    if (this.__cefBlocked) return xhrOpen.call(this, method, 'data:,', ...rest);
    return xhrOpen.call(this, method, proxyCdnUrl(String(url)), ...rest);
  };

  const xhrSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function patchedSend(...args) {
    if (this.__cefBlocked) {
      Object.defineProperty(this, 'status', { value: 200 });
      Object.defineProperty(this, 'readyState', { value: 4 });
      Object.defineProperty(this, 'responseText', { value: '{}' });
      this.dispatchEvent(new Event('load'));
      return;
    }
    return xhrSend.apply(this, args);
  };

  globalThis.__cefProxyCdnUrl = proxyCdnUrl;
  globalThis.__cefRewriteMediaUrl = rewriteMediaUrl;
})();

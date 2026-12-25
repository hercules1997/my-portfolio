(() => {
  'use strict';
  const measurementId = 'G-D3YRV4PL3B';
  const preferenceKey = 'upshercode.analytics.v1';
  const banner = document.querySelector('#analytics-consent');
  if (!banner) return;
  let enabled = false;
  let loaded = false;
  function preference() {
    try { return localStorage.getItem(preferenceKey); } catch { return null; }
  }
  function remember(value) {
    try { localStorage.setItem(preferenceKey, value); } catch { /* Preference applies for this page when storage is unavailable. */ }
  }
  function start() {
    if (enabled) return;
    enabled = true;
    window['ga-disable-' + measurementId] = false;
    if (loaded) {
      window.gtag('consent', 'update', {analytics_storage: 'granted'});
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'});
    window.gtag('consent', 'update', {analytics_storage: 'granted'});
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {allow_google_signals: false, allow_ad_personalization_signals: false});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(script);
  }
  function stop() {
    enabled = false;
    window['ga-disable-' + measurementId] = true;
    if (loaded) window.gtag('consent', 'update', {analytics_storage: 'denied'});
    document.cookie.split(';').forEach(cookie => {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) return;
      ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(domain => {
        document.cookie = name + '=; Max-Age=0; path=/' + domain + '; SameSite=Lax';
      });
    });
  }
  function track(name, params) {
    if (enabled && typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  banner.querySelector('[data-consent="accept"]').addEventListener('click', () => { remember('accepted'); start(); banner.hidden = true; });
  banner.querySelector('[data-consent="decline"]').addEventListener('click', () => { remember('declined'); stop(); banner.hidden = true; });
  document.querySelector('#analytics-preferences').addEventListener('click', () => { banner.hidden = false; banner.querySelector('[data-consent="accept"]').focus(); });
  const saved = preference();
  if (saved === 'accepted') start();
  else if (saved === 'declined') stop();
  else banner.hidden = false;
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const link = target.closest('a[href]');
    if (link) {
      const url = new URL(link.href, location.href);
      const channel = /^(wa\.me|api\.whatsapp\.com)$/.test(url.hostname) ? 'whatsapp' : /(^|\.)github\.com$/.test(url.hostname) ? 'github' : /(^|\.)linkedin\.com$/.test(url.hostname) ? 'linkedin' : null;
      if (channel) {
        const placement = link.closest('header') ? 'header' : link.closest('.hero') ? 'hero' : link.closest('#services') ? 'services' : link.closest('#contact') ? 'contact' : link.closest('footer') ? 'footer' : 'projects';
        track(channel + '_click', {placement});
      }
    }
    const preview = target.closest('.preview-button');
    if (preview) {
      const card = preview.closest('.case');
      track('project_view', {project_name: card?.classList.contains('case-fm') ? 'fm_pneus' : 'transvarzea'});
    }
    const filter = target.closest('[data-filter]');
    if (filter) track('project_filter', {category: filter.dataset.filter});
  });
  document.querySelector('.other-projects')?.addEventListener('toggle', event => { if(event.target.open) track('project_gallery_open'); });
})();

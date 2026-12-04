/*
 * apps-nav.js - cross-links between Hamdi's app landing pages.
 * Single source of truth, served at https://h4md1.fr/apps-nav.js.
 * Each landing page adds, just before </body>:
 *   <div id="h4md1-apps"></div><script src="https://h4md1.fr/apps-nav.js" defer></script>
 * To add or rename an app, edit APPS below: every page picks it up.
 * No dependency, no tracker. Styles live in a Shadow DOM so they cannot leak
 * into (or be broken by) the host page; font and colour are inherited from it.
 */
(function () {
  'use strict';
  var ORIGIN = 'https://h4md1.fr';
  var APPS = [
    { slug: 'QuickToss', name: 'QuickToss', text: 'Clear out a cluttered folder' },
    { slug: 'watchme', name: 'WatchMe', text: 'Get told when a process finishes' },
    { slug: 'StudioVisualIdentity', name: 'StudioVisualIdentity', text: 'Visual identities for vertical shorts' },
    { slug: 'chrome-extension-infinite-scroll', name: 'SuperScroll', text: 'Smart auto-scrolling for any website' },
    { slug: 'ressource-utility', name: 'Ressource Utility', text: 'Is your Mac’s activity normal?' },
    { slug: 'chrome-extension-annotation-app', name: 'Annotation App', text: 'Notes pinned to any web page' },
    { slug: 'draft-to-html-previewer', name: 'Draft.js Previewer', text: 'Preview Draft.js JSON as HTML' },
    { slug: 'visual-image-tool', name: 'Visual Image Tool', text: 'Pick image focal points and crops' },
    { slug: 'ostal', name: 'Ostal', text: 'Local Matter smart home for Mac' }
  ];

  var CSS =
    ':host{display:block;font:inherit;color:inherit;line-height:1.4}' +
    '*,*::before,*::after{box-sizing:border-box}' +
    '.w{max-width:64rem;margin:0 auto;padding:2rem 1rem}' +
    'nav{border-top:1px solid rgba(128,128,128,.4);padding-top:1.25rem}' +
    '.t{margin:0 0 .75rem;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;opacity:.75}' +
    'ul{list-style:none;margin:0;padding:0;display:grid;gap:.5rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr))}' +
    'a{display:block;height:100%;padding:.6rem .8rem;border:1px solid rgba(128,128,128,.4);border-radius:.5rem;' +
    'color:inherit;text-decoration:none}' +
    'a:hover{border-color:currentColor}' +
    'a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.n{display:block;font-weight:700}' +
    '.d{display:block;font-size:.875rem;opacity:.75}' +
    '.all{margin:.9rem 0 0;font-size:.875rem}' +
    '.all a{display:inline;height:auto;padding:0;border:0;text-decoration:underline;text-underline-offset:.2em}';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function rgba(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c);
    if (!m) return null;
    var p = m[1].split(/[ ,\/]+/).map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum(c) {
    var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  // Some pages colour only an inner wrapper, so the inherited text colour can be
  // unreadable on the page background (e.g. black on dark). Fall back to black or
  // white only in that case; otherwise keep the page's own colour.
  function fixColor(host) {
    host.style.color = '';
    var bg = { r: 255, g: 255, b: 255, a: 1 };
    for (var n = host; n; n = n.parentElement) {
      var c = rgba(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0.5) { bg = c; break; }
    }
    var fg = rgba(getComputedStyle(host).color);
    if (!fg) return;
    var a = lum(bg), b = lum(fg);
    var ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    if (ratio < 4.5) host.style.color = a < 0.4 ? '#f2f2f2' : '#111';
  }

  function init() {
    var host = document.getElementById('h4md1-apps');
    if (!host) {
      host = document.createElement('div');
      host.id = 'h4md1-apps';
      document.body.appendChild(host);
    }
    if (host.shadowRoot || !host.attachShadow) return;

    var first = location.pathname.split('/')[1];
    var root = host.attachShadow({ mode: 'open' });
    var style = el('style');
    style.textContent = CSS;

    // Re-check once styles that load late (e.g. a CDN stylesheet) have applied.
    fixColor(host);
    window.addEventListener('load', function () { fixColor(host); setTimeout(function () { fixColor(host); }, 1000); });
    var nav = el('nav');
    nav.setAttribute('aria-label', 'Other apps by Hamdi');
    nav.appendChild(el('p', 't', 'Other apps by Hamdi'));
    var ul = el('ul');
    APPS.forEach(function (app) {
      if (app.slug.toLowerCase() === (first || '').toLowerCase()) return;
      var li = el('li');
      var a = el('a');
      a.href = ORIGIN + '/' + app.slug + '/';
      a.appendChild(el('span', 'n', app.name));
      a.appendChild(el('span', 'd', app.text));
      li.appendChild(a);
      ul.appendChild(li);
    });
    nav.appendChild(ul);
    var all = el('p', 'all');
    var home = el('a', '', 'All projects on h4md1.fr');
    home.href = ORIGIN + '/';
    all.appendChild(home);
    nav.appendChild(all);

    var wrap = el('div', 'w');
    wrap.appendChild(nav);
    root.appendChild(style);
    root.appendChild(wrap);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

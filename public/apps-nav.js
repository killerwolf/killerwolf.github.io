/*
 * apps-nav.js - cross-links between Hamdi's app landing pages.
 * Single source of truth, served at https://h4md1.fr/apps-nav.js.
 * Each landing page adds, just before </body>:
 *   <div id="h4md1-apps"></div><script src="https://h4md1.fr/apps-nav.js" defer></script>
 * To add or rename an app, edit APPS below: every page picks it up.
 * No dependency. Also loads ga-consent.js (Google Analytics, opt-in banner only). Styles live in a Shadow DOM so they cannot leak
 * into (or be broken by) the host page; font and colour are inherited from it.
 */
(function () {
  'use strict';
  // Analytics with consent banner, shared by every landing page that loads this nav.
  var ga = document.createElement('script');
  ga.src = 'https://h4md1.fr/ga-consent.js';
  ga.defer = true;
  document.head.appendChild(ga);
  var ORIGIN = 'https://h4md1.fr';
  var ICONS = 'https://h4md1.fr/';
  // Simplified marks from Simple Icons (CC0), 24x24, drawn in currentColor.
  var LOGOS = {
    apple: ['M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701'],
    chrome: ['M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z'],
    js: ['M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z'],
    // Generic glyphs (stroked, not brand marks): globe and terminal.
    globe: ['S', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z'],
    term: ['S', 'M3 5h18v14H3zM7 9.5l3 2.5-3 2.5M12.5 15h4.5']
  };
  var TYPES = {
    mac: { label: 'macOS app', logos: ['apple'] },
    chrome: { label: 'Chrome extension', logos: ['chrome'] },
    js: { label: 'JavaScript library', logos: ['js'] },
    web: { label: 'Web app', logos: ['globe'] },
    agent: { label: 'Toolkit for AI agents', logos: ['term'] }
  };
  var OSTAL_ICON = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'100 100 824 824\'%3E%3Crect x=\'100\' y=\'100\' width=\'824\' height=\'824\' rx=\'185\' fill=\'%2310232d\'/%3E%3Cpath d=\'M332 760V470A180 180 0 0 1 692 470V760\' fill=\'none\' stroke=\'%23f3efe6\' stroke-width=\'64\' stroke-linecap=\'round\'/%3E%3Ccircle cx=\'512\' cy=\'668\' r=\'58\' fill=\'%23f5b33f\'/%3E%3C/svg%3E';
  // icon: file served under h4md1.fr/<slug>/ (checked 200), or null for an initial badge.
  var APPS = [
    { slug: 'QuickToss', name: 'QuickToss', text: 'Clear out a cluttered folder', type: 'mac', icon: 'icon-256.png', color: '#2f7d6d' },
    { slug: 'watchme', name: 'WatchMe', text: 'Get told when a process finishes', type: 'mac', icon: 'icon-256.png', color: '#4a5568' },
    { slug: 'StudioVisualIdentity', name: 'Studio Visual Identity', text: 'Visual identities for vertical shorts', type: 'agent', icon: null, color: '#7a4fd8' },
    { slug: 'chrome-extension-infinite-scroll', name: 'SuperScroll', text: 'Smart auto-scrolling for any website', type: 'chrome', icon: 'icon.png', color: '#2f5cf5' },
    { slug: 'ressource-utility', name: 'Ressource Utility', text: 'Is your Mac’s activity normal?', type: 'mac', icon: 'icon-256.png', color: '#c2410c' },
    { slug: 'chrome-extension-annotation-app', name: 'Annotation App', text: 'Notes pinned to any web page', type: 'chrome', icon: 'icon.png', light: true, color: '#b7791f' },
    { slug: 'draft-to-html-previewer', name: 'Draft.js Previewer', text: 'Preview Draft.js JSON as HTML', type: 'web', icon: 'favicon.svg', color: '#0e7490' },
    { slug: 'visual-image-tool', name: 'Visual Image Tool', text: 'Pick image focal points and crops', type: 'js', icon: 'android-chrome-192x192.png', color: '#a16207' },
    { slug: 'ostal', name: 'Ostal', text: 'Local Matter smart home for Mac', type: 'mac', icon: OSTAL_ICON, color: '#10232d' }
  ];

  var CSS =
    ':host{display:block;font:inherit;color:inherit;line-height:1.35}' +
    '*,*::before,*::after{box-sizing:border-box}' +
    '.w{max-width:64rem;margin:0 auto;padding:2rem 1rem}' +
    'nav{border-top:1px solid rgba(128,128,128,.4);padding-top:1.25rem}' +
    '.t{margin:0 0 .75rem;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;opacity:.75}' +
    'ul{list-style:none;margin:0;padding:0;display:grid;gap:.5rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr))}' +
    'a.c{display:grid;grid-template-columns:2rem 1fr;column-gap:.65rem;row-gap:.35rem;align-items:center;height:100%;padding:.6rem .7rem;' +
    'border:1px solid rgba(128,128,128,.4);border-radius:.5rem;color:inherit;text-decoration:none}' +
    'a.c:hover{border-color:currentColor}' +
    'a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.m{display:flex;flex-direction:column;gap:.15rem;min-width:0}.i{width:2rem;height:2rem;border-radius:.45rem;object-fit:cover;display:flex;align-items:center;justify-content:center;' +
    'font-weight:700;font-size:1rem;color:#fff}' +
    '.l{background:#f1f1f1;padding:.15rem}.n{font-weight:700;overflow-wrap:break-word}' +
    '.k{display:flex;align-items:center;gap:.35rem;font-size:.75rem;opacity:.8;min-width:0}' +
    '.k svg{width:1rem;height:1rem;flex:none;fill:currentColor}' +
    '.k svg.s{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '.d{grid-column:1/3;font-size:.875rem;opacity:.75}' +
    '.all{margin:.9rem 0 0;font-size:.875rem}' +
    '.all a{color:inherit;text-decoration:underline;text-underline-offset:.2em}' +
    '@media(max-width:520px){' +
    '.w{padding:1.5rem .75rem}ul{grid-template-columns:1fr 1fr;gap:.4rem}' +
    'a.c{grid-template-columns:1.75rem 1fr;column-gap:.5rem;padding:.5rem .55rem}' +
    '.i{width:1.75rem;height:1.75rem;font-size:.9rem}.n{font-size:.875rem}' +
    '.d{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}';

  var SVG = 'http://www.w3.org/2000/svg';
  function logo(key) {
    var d = LOGOS[key];
    var svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var p = document.createElementNS(SVG, 'path');
    if (d[0] === 'S') { svg.setAttribute('class', 's'); p.setAttribute('d', d[1]); }
    else p.setAttribute('d', d[0]);
    svg.appendChild(p);
    return svg;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function badge(app) {
    var b = el('span', 'i', app.name.charAt(0).toUpperCase());
    b.style.background = app.color;
    b.setAttribute('aria-hidden', 'true');
    return b;
  }

  function icon(app) {
    if (!app.icon) return badge(app);
    var img = el('img', app.light ? 'i l' : 'i');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = app.icon.indexOf('data:') === 0 ? app.icon : ICONS + app.slug + '/' + app.icon;
    img.addEventListener('error', function () { if (img.parentNode) img.parentNode.replaceChild(badge(app), img); });
    return img;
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
      var t = TYPES[app.type];
      var li = el('li');
      var a = el('a', 'c');
      a.href = ORIGIN + '/' + app.slug + '/';
      a.appendChild(icon(app));
      var m = el('span', 'm');
      m.appendChild(el('span', 'n', app.name));
      var k = el('span', 'k');
      t.logos.forEach(function (key) { k.appendChild(logo(key)); });
      k.appendChild(el('span', '', t.label));
      m.appendChild(k);
      a.appendChild(m);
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

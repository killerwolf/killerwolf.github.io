/*
 * ga-consent.js - Google Analytics (GA4) with an opt-in banner for the app landing pages.
 * Single source of truth, served at https://h4md1.fr/ga-consent.js and loaded by apps-nav.js,
 * so every page that already has the apps nav gets analytics without being edited.
 * RGPD/CNIL: GA is a non-essential cookie, so the tag is only injected after an explicit "accept".
 * The choice uses the same localStorage key as the main site (same origin h4md1.fr), so a visitor
 * who answered once is never asked again on another page.
 */
(function () {
  'use strict';
  if (window.__h4md1Consent) return;
  window.__h4md1Consent = true;

  var GA_ID = 'G-JKP7MNFKKH';
  var KEY = 'h4md1-consent';
  var fr = /^fr/i.test(document.documentElement.lang || navigator.language || '');
  var t = fr
    ? { title: 'Cookies, en bref', copy: 'Cette page utilise Google Analytics pour savoir ce qui sert vraiment aux visiteurs. Pas de ciblage publicitaire, aucune donnée revendue.', link: 'Politique de confidentialité', href: 'https://h4md1.fr/fr/privacy/', accept: 'Accepter', decline: 'Refuser' }
    : { title: 'Cookies, briefly', copy: 'This page uses Google Analytics to see what actually helps visitors. No ad targeting, no selling data.', link: 'Privacy policy', href: 'https://h4md1.fr/privacy/', accept: 'Accept analytics', decline: 'Decline' };

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode */ } }

  function load() {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }

  var choice = get();
  if (choice === 'granted') return load();
  if (choice === 'denied') return;

  function banner() {
    var host = document.createElement('div');
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    root.innerHTML =
      '<style>' +
      '.c{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:440px;margin-left:auto;' +
      'background:#f7f4ec;color:#10231d;border:2px solid #10231d;border-radius:10px;padding:14px 16px;' +
      'font:14px/1.45 system-ui,-apple-system,sans-serif;box-shadow:4px 4px 0 #10231d}' +
      'h2{margin:0 0 6px;font-size:15px}p{margin:0 0 10px}a{color:#2f5cf5}' +
      '.b{display:flex;gap:8px}button{cursor:pointer;font:inherit;padding:6px 12px;border-radius:6px;' +
      'border:2px solid #10231d;background:#fff;color:#10231d}button.a{background:#10231d;color:#f7f4ec}' +
      '</style>' +
      '<div class="c" role="dialog" aria-label="' + t.title + '"><h2>' + t.title + '</h2>' +
      '<p>' + t.copy + ' <a href="' + t.href + '" target="_blank" rel="noopener">' + t.link + '</a>.</p>' +
      '<div class="b"><button class="a" data-a>' + t.accept + '</button><button data-d>' + t.decline + '</button></div></div>';
    root.querySelector('[data-a]').addEventListener('click', function () { set('granted'); host.remove(); load(); });
    root.querySelector('[data-d]').addEventListener('click', function () { set('denied'); host.remove(); });
    document.body.appendChild(host);
  }

  if (document.body) banner();
  else document.addEventListener('DOMContentLoaded', banner);
})();

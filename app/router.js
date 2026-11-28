// Hash router: one route per page, no framework. Routes are plain
// hash fragments (#/, #/ekonomi, ...) so every page is a link and the
// browser back button works. Unknown routes fall back to the dashboard.

import { renderDashboard, renderEkonomi, renderPenduduk, renderSosial, renderProvinsi, renderMetodologi } from './views.js';
import { renderBandingkan, renderKalkulator } from './tools.js';

const ROUTES = {
  '/': renderDashboard,
  '/ekonomi': renderEkonomi,
  '/penduduk': renderPenduduk,
  '/sosial': renderSosial,
  '/provinsi': renderProvinsi,
  '/bandingkan': renderBandingkan,
  '/kalkulator': renderKalkulator,
  '/metodologi': renderMetodologi,
};

const TITLES = {
  '/': 'Dasbor',
  '/ekonomi': 'Ekonomi',
  '/penduduk': 'Penduduk',
  '/sosial': 'Sosial',
  '/provinsi': 'Provinsi',
  '/bandingkan': 'Bandingkan Provinsi',
  '/kalkulator': 'Kalkulator Inflasi',
  '/metodologi': 'Metodologi',
};

export function currentRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[raw] ? raw : '/';
}

export function navigate() {
  const route = currentRoute();
  const view = document.getElementById('view');
  view.innerHTML = ROUTES[route]();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${route}`);
  });
  document.title = `StatNusa — ${TITLES[route]} · Statistik Indonesia`;
  window.scrollTo(0, 0);
  if (typeof window.__statnusaAfterRender === 'function') {
    window.__statnusaAfterRender(route);
  }
}

export function initRouter() {
  window.addEventListener('hashchange', navigate);
  navigate();
}

// Angka Indonesia — the router. Hash routes, one page each; every page is
// rendered from data.js, so a link always lands on a real, filled page.
//
//   #/                dashboard
//   #/population      population and island groups
//   #/economy         GDP, growth and the indicator switcher
//   #/prices          inflation
//   #/employment      unemployment and poverty
//   #/trade           exports, imports and the trade balance
//   #/provinces       the 38-province explorer (search, filter, sort)
//   #/sources         methodology and every dataset's source
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  dashboard,
  populationPage,
  economyPage,
  pricesPage,
  employmentPage,
  tradePage,
  provincesPage,
  sourcesPage,
  afterRender,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

const ROUTES = {
  home: { render: dashboard, nav: 'home', title: 'Angka Indonesia — National Statistics of Indonesia' },
  population: { render: populationPage, nav: 'population', title: 'Population | Angka Indonesia' },
  economy: { render: economyPage, nav: 'economy', title: 'Economy | Angka Indonesia' },
  prices: { render: pricesPage, nav: 'prices', title: 'Prices & Inflation | Angka Indonesia' },
  employment: { render: employmentPage, nav: 'employment', title: 'Employment | Angka Indonesia' },
  trade: { render: tradePage, nav: 'trade', title: 'Trade | Angka Indonesia' },
  provinces: { render: provincesPage, nav: 'provinces', title: 'Provinces | Angka Indonesia' },
  sources: { render: sourcesPage, nav: 'sources', title: 'Methodology & Sources | Angka Indonesia' },
};

function render() {
  window.__shotReady = false;
  const route = (location.hash.replace(/^#\/?/, '') || 'home').split('/')[0];
  const page = ROUTES[route] || ROUTES.home;
  document.title = page.title;
  app.innerHTML = page.render();
  afterRender(page.nav);
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === page.nav));
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

// Router for Indonesia in Numbers.
// Hash routes: #/ (overview), #/population, #/economy, #/work,
// #/education, #/regions, #/compare. No framework, no network.

import { VIEWS, mount } from './views.js';

const ROUTES = {
  '': 'overview',
  '/': 'overview',
  '/population': 'population',
  '/economy': 'economy',
  '/work': 'work',
  '/education': 'education',
  '/regions': 'regions',
  '/compare': 'compare',
};

const TITLES = {
  overview: 'Indonesia in Numbers',
  population: 'Population & demographics',
  economy: 'Economy',
  work: 'Work & income',
  education: 'Education & health',
  regions: 'Regions & provinces',
  compare: 'Compare',
};

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1);
  return ROUTES[path] || 'overview';
}

// Re-render on hash change; also mark the active nav link for the
// screen reader (aria-current) as well as the visual highlight.
function render() {
  const route = currentRoute();
  const view = VIEWS[route];
  app.innerHTML = view();
  document.title = `${TITLES[route]} · Indonesia in Numbers`;
  nav.querySelectorAll('a').forEach((a) => {
    const active = a.dataset.route === route;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  mount(route);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();

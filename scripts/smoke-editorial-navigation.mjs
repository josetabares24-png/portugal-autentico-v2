import fs from 'node:fs/promises';
import path from 'node:path';
import { parseHTML } from 'linkedom';
import { blogPosts } from '../src/data/blog-posts.ts';
import { blogEditorialSelection } from '../src/data/blog-editorial-selection.ts';
import { editorialNavigation, lisboaNavigation } from '../src/data/editorial-navigation.ts';

const origin = process.env.SMOKE_BASE_URL;
if (!origin) throw new Error('Set SMOKE_BASE_URL to the build or Preview being checked.');
const checks = [];
const check = (name, pass) => checks.push({ name, pass: Boolean(pass) });
const cache = new Map();
async function page(href) {
  const url = new URL(href, origin);
  const key = url.pathname + url.search;
  if (!cache.has(key)) cache.set(key, (async () => {
    const response = await fetch(new URL(key, origin), { redirect: 'manual' });
    return { status: response.status, document: parseHTML(await response.text()).document };
  })());
  return { ...await cache.get(key), url };
}

const selected = Object.values(blogEditorialSelection).flat();
for (const id of selected) check(`selection exists in article catalog: ${id}`, blogPosts.some((post) => post.id === id));
const targets = [...new Set([
  ...selected.map((id) => `/blog/${id}`), ...lisboaNavigation.map((link) => link.href),
  ...editorialNavigation.map((link) => link.href), '/calculadora-presupuesto-lisboa', '/free-tours-lisboa', '/comprar-entradas',
])];
for (const href of targets) {
  const { status, document, url } = await page(href);
  check(`direct 200 destination: ${href}`, status === 200);
  if (url.hash) check(`destination anchor exists: ${href}`, document.getElementById(url.hash.slice(1)));
  if (href.startsWith('/blog/')) {
    check(`selected article canonical: ${href}`, document.querySelector('link[rel=canonical]')?.getAttribute('href') === `https://estabaenlisboa.com${url.pathname}`);
    check(`selected article indexable: ${href}`, document.querySelector('meta[name=robots]')?.getAttribute('content') === 'index, follow');
  }
}
const { document: cover } = await page('/blog');
check('cover has one H1 and retains its SEO promise', cover.querySelectorAll('h1').length === 1 && cover.querySelector('h1').textContent.trim() === 'Guías de Lisboa y Portugal');
for (const id of ['lisboa', 'planea-tu-viaje', 'moverse', 'barrios', 'comer', 'historias', 'escapadas', 'catalogo']) check(`cover section target exists: ${id}`, cover.getElementById(id));
const archive = [cover];
const nav = cover.querySelector('nav[aria-label="Navegación principal"]');
check('primary navigation exists', nav);
const destinations = {
  Blog: '/blog',
  Entradas: '/comprar-entradas',
  'Free tours': '/free-tours-lisboa',
  Excursiones: '/blog/excursiones-desde-lisboa',
  Itinerarios: '/itinerarios',
  Alojamiento: '/blog/donde-alojarse-en-lisboa',
};
for (const [label, href] of Object.entries(destinations)) {
  const links = [...nav.querySelectorAll('a')].filter((link) => link.textContent.trim() === label);
  check(`${label} in both navigation layouts`, links.length === 2 && links.every((link) => link.getAttribute('href') === href));
}
for (const [label, href] of Object.entries({ Historias: '/blog#historias', Planifica: '/planifica-tu-viaje', 'Free tours': '/free-tours-lisboa' })) {
  check(`editorial destination: ${label}`, editorialNavigation.some((link) => link.label === label && link.href === href));
}
for (const [href, robots] of [['/planifica-tu-viaje', 'noindex, follow'], ['/comprar-entradas', 'index, follow']]) {
  const { document } = await page(href);
  check(`indexing policy: ${href}`, document.querySelector('meta[name=robots]')?.getAttribute('content') === robots);
}
const { document: trips } = await page('/portugal');
check('Escapadas opens with a destination photograph', trips.querySelector('main img')?.getAttribute('alt') === 'Palacio da Pena en Sintra, Portugal');
check('Escapadas has no author portrait in main or social cover', ![...trips.querySelectorAll('main img, meta[property="og:image"], meta[name="twitter:image"]')].some((image) => /jose-tabares-oporto/.test(image.getAttribute('src') || image.getAttribute('content') || '')));
const { document: home } = await page('/');
check('new Home has exactly one descriptive H1', home.querySelectorAll('h1').length === 1 && home.querySelector('h1')?.textContent.trim() === 'Todo para planear tu viaje a Lisboa');
check('home retains its canonical', home.querySelector('link[rel=canonical]')?.getAttribute('href') === 'https://estabaenlisboa.com');
const guideNav = home.querySelector('nav[aria-label="Explorar Lisboa por tema"]');
const activityBlock = home.querySelector('section[aria-labelledby="home-experiences-heading"]');
const homeBlocks = [...home.querySelector('main')?.children || []];
check('new Home places practical guides before reservations', Boolean(guideNav && activityBlock) && homeBlocks.indexOf(guideNav) >= 0 && homeBlocks.indexOf(guideNav) < homeBlocks.indexOf(activityBlock));
const homePortals = [
  ...home.querySelectorAll('nav[aria-label="Explorar Lisboa por tema"] a'),
  ...home.querySelectorAll('nav[aria-label="Más consejos útiles"] a'),
];
check('new Home retains at least eight distinct practical guide destinations', homePortals.length >= 8 && new Set(homePortals.map((link) => link.getAttribute('href'))).size === homePortals.length);
check('new Home offers an accessible search form', Boolean(home.querySelector('form[role=search] input[type=search]') && home.querySelector('form[role=search] button[type=submit]')));
for (const link of homePortals) {
  const href = link.getAttribute('href');
  const destination = await page(href);
  check('home guide opens directly: ' + href, destination.status === 200);
}
check('home retains a visible author destination', home.querySelector('main a[href="/sobre-nosotros"]'));
check('home has a seasonal selection using existing guides', home.querySelectorAll('nav[aria-label="Guías de temporada"] a[href^="/blog/"]').length >= 2);
check('home preserves internal free tour access', home.querySelector('main a[href="/free-tours-lisboa"]'));
for (const script of home.querySelectorAll('script[type="application/ld+json"]')) {
  let valid = true;
  try { JSON.parse(script.textContent); } catch { valid = false; }
  check('home schema parses', valid);
}
for (const control of nav?.querySelectorAll('[aria-controls]') || []) check(`navigation control has target: ${control.getAttribute('aria-controls')}`, cover.getElementById(control.getAttribute('aria-controls')));
for (const script of cover.querySelectorAll('script[type="application/ld+json"]')) {
  let valid = true;
  try { JSON.parse(script.textContent); } catch { valid = false; }
  check('cover schema parses', valid);
}
const totalPages = Math.max(1, Math.ceil((blogPosts.length - 4) / 9));
check('pagination remains linked', [...Array(totalPages - 1)].every((_, i) => cover.querySelector(`a[href="/blog?page=${i + 2}"]`)));
for (let number = 2; number <= totalPages; number++) {
  const { status, document } = await page(`/blog?page=${number}`);
  archive.push(document);
  check(`archive page ${number} returns 200`, status === 200);
  check(`archive page ${number} canonical includes query`, document.querySelector('link[rel=canonical]')?.getAttribute('href') === `https://estabaenlisboa.com/blog?page=${number}`);
  check(`archive page ${number} title includes page`, document.querySelector('title')?.textContent.includes(`Página ${number}`));
  check(`archive page ${number} omits cover, keeps one H1`, !document.getElementById('barrios') && document.querySelectorAll('h1').length === 1);
}
for (const id of selected) {
  check(`selected article has crawlable link: ${id}`, archive.some((doc) => doc.querySelector(`main a[href="/blog/${id}"]`)));
}
const report = { origin, selectedArticles: selected.length, fetchedPages: cache.size, checks, failures: checks.filter((item) => !item.pass) };
if (process.env.SMOKE_EVIDENCE_DIR) {
  await fs.mkdir(process.env.SMOKE_EVIDENCE_DIR, { recursive: true });
  await fs.writeFile(path.join(process.env.SMOKE_EVIDENCE_DIR, 'editorial-navigation-report.json'), JSON.stringify(report, null, 2));
}
console.log(JSON.stringify({ checks: checks.length, failures: report.failures, selectedArticles: selected.length, fetchedPages: cache.size }));
process.exitCode = report.failures.length ? 1 : 0;

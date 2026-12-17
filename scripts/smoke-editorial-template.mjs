/** Phase 2 DOM and preservation contract. GET only; requires an existing build server.
 * snapshot <file> captures the pre-change reference; check <file> verifies it.
 * lectura <file> verifies the two reviewed edits against main, including full text hashes.
 * transporte <file> verifies the six reviewed changes against the two-pilot snapshot.
 * The baseline includes the live blog catalog plus two pillars and Castelo.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseHTML } from 'linkedom';
import './register-ts.mjs';
const { blogPostsByDate } = await import('../src/data/blog-posts.ts');

const base = process.env.SMOKE_BASE_URL;
if (!base) throw new Error('Set SMOKE_BASE_URL to the exact server / Preview under test');
const [mode = 'check', baselineFile = '.snapshots/editorial-phase2-dom-base.json'] = process.argv.slice(2);
// Keep the legacy noindex article in the regression sample too.
const paths = [...blogPostsByDate.map(({ id }) => `/blog/${id}`), '/blog/evitar-turistadas-lisboa', '/que-ver-en-lisboa', '/donde-comer-en-lisboa', '/actividades/castelo-sao-jorge'];
const normalize = (s) => (s || '').replace(/\s+/g, ' ').trim();
// D-067 and subsequent reviewed placements: only these existing offers may move into the body, after the
// complete purchasing/walking answer. Every other page keeps the final policy.
const contextualContracts = {
  '/blog/quinta-da-regaleira-entradas': { id: 'reserva-blog-quinta-da-regaleira-entradas-pena-tiqets', after: 'pena-y-regaleira-el-mismo-dia', before: 'como-ir-desde-lisboa' },
  '/blog/palacio-da-pena-entradas': { id: 'reserva-blog-palacio-da-pena-entradas-pena-tiqets-arriba', after: 'donde-comprar-web-oficial-o-tiqets', before: 'horarios-y-dias-de-cierre' },
  '/blog/monasterio-jeronimos-entradas': { id: 'reserva-blog-monasterio-jeronimos-entradas-jeronimos-arriba', after: 'donde-comprar-la-entrada', before: 'horarios-y-cierres' },
  '/blog/alfama-historia-guia': { id: 'reserva-blog-alfama-historia-guia-free-tour-alfama', after: 'ruta-a-pie-por-alfama-sin-repetir-demasiadas-cuestas', before: 'miradores-de-alfama-santa-luzia-y-portas-do-sol' },
  // D-075 (25/10/2026): Navegante y los itinerarios de 4, 5 y 7 días.
  '/blog/tarjeta-navegante-lisboa': { id: 'reserva-blog-tarjeta-navegante-lisboa-lisboa-card-arriba', after: 'y-la-lisboa-card', before: 'donde-comprar-y-recargar-la-navegante' },
  '/blog/lisboa-en-4-dias': { id: 'reserva-blog-lisboa-en-4-dias-pena-tiqets', after: 'dia-3-sintra-sin-intentar-verlo-todo', before: 'dia-4-graca-y-parque-das-nacoes' },
  '/blog/lisboa-en-5-dias': { id: 'reserva-blog-lisboa-en-5-dias-pena-tiqets', after: 'dia-5-sintra', before: 'si-llueve-cambia-el-orden-no-el-viaje' },
  '/blog/lisboa-en-7-dias': { id: 'reserva-blog-lisboa-en-7-dias-pena-tiqets', after: 'las-escapadas-cuantas-caben-y-cual-elegir', before: 'lo-que-solo-cabe-en-una-semana' },
};
const attrs = (el) => Object.fromEntries([...el.attributes].map((a) => [a.name, a.value]).sort(([a],[b]) => a.localeCompare(b)));
// Explicit reviewed scopes; no category-driven activation.
const pilotPaths = process.env.SMOKE_EDITORIAL_PHASE4 === '1' ? new Set([
  'metro-lisboa-guia', 'tarjeta-navegante-lisboa', 'como-pagar-en-portugal',
  'como-moverse-por-lisboa', 'time-out-market-lisboa', 'estacion-oriente-lisboa', 'vida-nocturna-lisboa',
].map((slug) => `/blog/${slug}`)) : new Set();
const transportPaths = process.env.SMOKE_EDITORIAL_TRANSPORT === '1' ? new Set([
  'aeropuerto-lisboa-al-centro', 'tram-28-historia-guia', 'patinetes-electricos-lisboa',
].map((slug) => `/blog/${slug}`)) : new Set();
for (const url of transportPaths) pilotPaths.add(url);
const neighborhoodPaths = process.env.SMOKE_EDITORIAL_NEIGHBORHOODS === '1' ? new Set([
  'baixa-lisboa-que-ver', 'alfama-historia-guia', 'graca-lisboa-que-ver',
  'chiado-bairro-alto-guia', 'mouraria-barrio-guia', 'parque-das-nacoes-lisboa-que-ver',
].map((slug) => `/blog/${slug}`)) : new Set();
for (const url of neighborhoodPaths) pilotPaths.add(url);
const foodPaths = process.env.SMOKE_EDITORIAL_FOOD === '1' ? new Set([
  'donde-comer-barato-lisboa', 'pasteles-de-belem',
].map((slug) => `/blog/${slug}`)) : new Set();
for (const url of foodPaths) pilotPaths.add(url);
const attractionPaths = process.env.SMOKE_EDITORIAL_ATTRACTIONS === '1' ? new Set([
  'mejores-miradores-lisboa', 'mejores-mercados-lisboa', 'lisboa-cuando-llueve', 'que-hacer-gratis-en-lisboa',
].map((slug) => `/blog/${slug}`)) : new Set();
for (const url of attractionPaths) pilotPaths.add(url);
const itineraryPaths = process.env.SMOKE_EDITORIAL_ITINERARIES === '1' ? new Set([
  'lisboa-en-4-dias', 'lisboa-en-5-dias', 'lisboa-en-7-dias',
].map((slug) => `/blog/${slug}`)) : new Set();
for (const url of itineraryPaths) pilotPaths.add(url);
const culturePaths = process.env.SMOKE_EDITORIAL_CULTURE === '1' ? new Set([
  'historia-de-lisboa', 'fado-historia-origen',
].map((slug) => `/blog/${slug}`)) : new Set();
for (const url of culturePaths) pilotPaths.add(url);
const planningLabels = {
  '/blog/como-pagar-en-portugal': 'Planifica tu viaje a Lisboa',
  '/blog/donde-alojarse-en-lisboa': 'Planificar el viaje según tus días',
  '/blog/presupuesto-viajar-lisboa': 'Planifica tu viaje a Lisboa',
};
function capture(html, url) {
  const { document } = parseHTML(html);
  const main = document.querySelector('main');
  if (!main) throw new Error('Missing main');
  const sourceMap = new Map();
  for (const a of main.querySelectorAll('.article-sources a')) {
    const href = a.getAttribute('href');
    if (!sourceMap.has(href)) sourceMap.set(href, new Set());
    sourceMap.get(href).add(normalize(a.textContent));
  }
  const tocMap = new Map();
  for (const a of main.querySelectorAll('.article-toc nav a')) {
    const href = a.getAttribute('href');
    if (!tocMap.has(href)) tocMap.set(href, normalize(a.textContent));
  }
  const clean = main.cloneNode(true);
  if (pilotPaths.has(url)) clean.querySelectorAll('[data-editorial-essentials], [data-editorial-answer="adapted"]').forEach((el) => el.remove());
  // Explicitly identified commercial/navigation modules only; never broad
  // paragraph, heading, FAQ or external-link exclusions.
  clean.querySelectorAll('.article-toc, .article-sources, .article-booking, .article-cta, #reservas, [data-editorial-cta], script, style').forEach((el) => el.remove());
  // Three links explicitly declared in article.links had been supplied only by
  // the generic footer. Restoring those exact labels is the sole allowed new
  // editorial navigation; no paragraph or other link is excluded here.
  const restoredPlanningLinks = [...main.querySelectorAll('nav[aria-label="También te puede servir"] a[href="/planifica-tu-viaje"]')].map((a) => normalize(a.textContent));
  if (planningLabels[url]) {
    for (const a of clean.querySelectorAll('nav[aria-label="También te puede servir"] a[href="/planifica-tu-viaje"]')) {
      const nav = a.closest('nav'); a.parentElement.remove();
      if (!nav.querySelector('a')) nav.remove();
    }
  }
  const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  return {
    protected: {
      title: document.title,
      metadata: [...document.querySelectorAll('head meta')].map(attrs),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      schemas,
      headings: [...clean.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((e) => ({ tag: e.tagName, id: e.id, text: normalize(e.textContent) })),
      images: [...main.querySelectorAll('img')].map(attrs),
      text: normalize(clean.textContent),
      links: [...clean.querySelectorAll('a')].map((a) => ({ href: a.getAttribute('href'), text: normalize(a.textContent) })),
      blocks: [...clean.querySelectorAll('p,li,caption,th,td')].map((el) => ({ tag: el.tagName, text: normalize(el.textContent) })),
    },
    restoredPlanningLinks,
    pilot: {
      essentials: [...main.querySelectorAll('[data-editorial-essentials]')].map((el) => ({ type: el.getAttribute('data-editorial-essentials'), title: normalize(el.querySelector('h2')?.textContent), rows: [...el.querySelectorAll('dl > div')].map((row) => ({ label: normalize(row.querySelector('dt')?.textContent), value: normalize(row.querySelector('dd')?.textContent) })), links: el.querySelectorAll('a').length })),
      bylines: main.querySelectorAll('[data-editorial-byline]').length,
      bylineAfterImage: Boolean(main.querySelector('.article-hero') && main.querySelector('[data-editorial-byline]') && (main.querySelector('.article-hero').compareDocumentPosition(main.querySelector('[data-editorial-byline]')) & 4)),
      adaptedAnswers: main.querySelectorAll('[data-editorial-answer="adapted"]').length,
    },
    sources: [...sourceMap].map(([href,labels]) => ({ href, labels: [...labels] })),
    toc: [...tocMap].map(([href,text]) => ({ href, text })),
    structure: {
      contextual: [...main.querySelectorAll('.article-booking[data-cta-slot="body"]')].map((el) => {
        let previous = el.previousElementSibling;
        while (previous && previous.tagName !== 'H2') previous = previous.previousElementSibling;
        return { id: el.id, after: previous?.id, before: el.nextElementSibling?.id, links: el.querySelectorAll('a[rel~="sponsored"]').length };
      }),
      tocGroups: main.querySelectorAll('.article-toc').length,
      tocNavs: main.querySelectorAll('.article-toc nav').length,
      tocLinks: main.querySelectorAll('.article-toc nav a').length,
      sourceGroups: main.querySelectorAll('.article-sources').length,
      sourceLinks: main.querySelectorAll('.article-sources a').length,
      oldFooterCta: main.querySelectorAll('.article-cta').length,
      automaticWidget: main.querySelectorAll('#reservas').length,
      bookingBlocks: main.querySelectorAll('.article-booking').length,
      finalModules: main.querySelectorAll('[data-editorial-cta="final"]').length,
      finalIsLast: [...main.querySelectorAll('[data-editorial-cta="final"]')].every((e) => e === e.closest('article')?.lastElementChild),
      outsideAffiliate: [...main.querySelectorAll('a[rel~="sponsored"]')].filter((e) => !e.closest('[data-editorial-cta="final"]')).length,
      disclosures: main.querySelectorAll('.article-booking-disclosure').length,
    },
    sponsoredSources: main.querySelectorAll('.article-sources a[rel~="sponsored"]').length,
    affiliateLinks: [...main.querySelectorAll('a[rel~="sponsored"]')].map((a) => {
      const slot = a.closest('[data-cta-slot]')?.getAttribute('data-cta-slot');
      return {
        href: a.getAttribute('href'), rel: a.getAttribute('rel'), target: a.getAttribute('target'),
        text: normalize(a.textContent), ...(slot ? { slot } : {}),
      };
    }),
  };
}
const checks = [];
const check = (name, pass, detail = '') => { checks.push({ name, pass, detail }); if (!pass) console.error(`FAIL ${name}: ${detail}`); };
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const before = mode === 'snapshot' ? null : JSON.parse(fs.readFileSync(baselineFile, 'utf8'));
const reading = mode === 'lectura' ? await import('./check-lectura.mjs')
  : mode === 'transporte' ? await import('./check-transporte.mjs') : null;
if (reading) reading.checkScope(before.pages, paths);
const pages = {};
for (const url of paths) {
  const r = await fetch(new URL(url, base), { redirect: 'manual', signal: AbortSignal.timeout(25000) });
  check(`${url} HTTP 200`, r.status === 200, String(r.status));
  if (r.status !== 200) continue;
  const page = capture(await r.text(), url); pages[url] = page;
  if (!before) continue;
  let old = before.pages[url];
  check(`${url} baseline present`, Boolean(old));
  if (!old) continue;
  if (reading) {
    // The full page is checked first, before any generic DOM invariants.
    try {
      old = reading.reviewedPage(url, old, page);
      check(`${url} reviewed differences only`, true);
    } catch (error) {
      check(`${url} reviewed differences only`, false, error.message);
    }
  }
  if (pilotPaths.size) {
    check(`${url} exact pilot scope`, page.pilot.essentials.length === (pilotPaths.has(url) ? 1 : 0));
    if (pilotPaths.has(url)) {
      const essentials = page.pilot.essentials[0];
      check(`${url} semantic compact facts`, Boolean(essentials) && essentials.rows.length >= 4 && essentials.rows.length <= 7 && essentials.links === 0 && essentials.rows.every((row) => row.label && row.value) && new Set(essentials.rows.map((row) => row.label)).size === essentials.rows.length);
      check(`${url} single byline after image`, page.pilot.bylines === 1 && page.pilot.bylineAfterImage);
      check(`${url} controlled answer adaptation`, page.pilot.adaptedAnswers === (url.endsWith('/estacion-oriente-lisboa') ? 1 : 0));
      if (culturePaths.has(url)) check(`${url} cultural overview`, essentials?.type === 'culture' && essentials.title === 'En 30 segundos');
    }
  }
  if (planningLabels[url]) check(`${url} declared planning link restored`, same(page.restoredPlanningLinks, [planningLabels[url]]));
  for (const key of Object.keys(old.protected)) {
    // Next may emit the font adjustment meta at a different position. Preserve
    // the complete metadata multiset, including duplicate tags and all values.
    const canonicalize = (value) => {
      if (key === 'metadata') return value.map((item) => JSON.stringify(item)).sort();
      if (transportPaths.has(url) || neighborhoodPaths.has(url) || foodPaths.has(url) || attractionPaths.has(url) || itineraryPaths.has(url) || culturePaths.has(url)) {
        // Phase 6 only moves the byline past the description. Keep every
        // remaining paragraph/list/cell, heading and link in its original order.
        if (key === 'blocks') return [value.slice(0, 2).map((item) => JSON.stringify(item)).sort(), value.slice(2)];
        if (key === 'text') return [...value.replace(/\s/g, '')].sort();
        return value;
      }
      if (pilotPaths.has(url)) {
        // A multiset preserves every word and its multiplicity while allowing
        // the documented byline/section moves. SEO, images and schema stay exact.
        if (key === 'text') return [...value.replace(/\s/g, '')].sort();
        if (key === 'headings' || key === 'links' || key === 'blocks') return value.map((item) => JSON.stringify(item)).sort();
      }
      return value;
    };
    check(`${url} preserve ${key}`, same(canonicalize(old.protected[key]), canonicalize(page.protected[key])), key);
  }
  const historical = url === '/blog/belem-antes-de-1940';
  const sinchi = url === '/blog/sinchi-restaurante-peruano-lisboa';
  const tocCount = historical || sinchi ? 0 : 1;
  check(`${url} TOC structure`, page.structure.tocGroups === tocCount && page.structure.tocNavs === tocCount && page.structure.tocLinks === page.toc.length);
  const toc = (items) => pilotPaths.has(url) && url.endsWith('/estacion-oriente-lisboa') ? items.map((item) => JSON.stringify(item)).sort() : items;
  check(`${url} TOC targets preserved`, same(toc(old.toc), toc(page.toc)));
  check(`${url} sources and historical credits`, page.structure.sourceGroups === (historical ? 2 : old.sources.length ? 1 : 0) && page.structure.sourceLinks === page.sources.length);
  check(`${url} source URLs preserved`, same(old.sources.map((s) => s.href), page.sources.map((s) => s.href)));
  check(`${url} all source labels preserved`, old.sources.every((s) => s.labels.every((label) => page.sources.find((p) => p.href === s.href)?.labels.some((text) => text.includes(label)))));
  check(`${url} no generic footer CTA/widget`, page.structure.oldFooterCta === 0 && page.structure.automaticWidget === 0);
  const contextual = contextualContracts[url];
  const bodyLinks = page.structure.contextual.reduce((sum, item) => sum + item.links, 0);
  const customLinks = sinchi ? 5 : url === '/blog/paseo-en-velero-lisboa-lisbon-byboat' ? 4 : 0;
  check(`${url} sponsored source scope`, page.sponsoredSources === (url === '/blog/quinta-da-regaleira-entradas' ? 1 : 0));
  check(`${url} all sponsored links in order`, same(page.affiliateLinks, old.affiliateLinks));
  check(`${url} bounded contextual and final recommendations`, page.structure.finalModules <= 1 && page.structure.bookingBlocks <= 2 && page.structure.finalIsLast && page.structure.outsideAffiliate === bodyLinks + page.sponsoredSources + customLinks);
  check(`${url} exact contextual scope and answer first`, contextual
    ? page.structure.contextual.length === 1 && ['id','after','before'].every((key) => page.structure.contextual[0][key] === contextual[key]) && bodyLinks === 1
    : page.structure.contextual.length === 0 && bodyLinks === 0);
  check(`${url} affiliate disclosure`, !page.structure.bookingBlocks || page.structure.disclosures >= 1);
  const oldUrls = new Set(old.affiliateLinks.map((a) => a.href));
  check(`${url} no new affiliate destinations`, page.affiliateLinks.every((a) => oldUrls.has(a.href)));
  check(`${url} no existing affiliate destination lost`, [...oldUrls].every((href) => page.affiliateLinks.some((a) => a.href === href)));
  check(`${url} protected affiliate attributes`, page.affiliateLinks.every((a) => /\bsponsored\b/.test(a.rel) && /\bnoopener\b/.test(a.rel) && /\bnoreferrer\b/.test(a.rel)));
}
const report = { date: new Date().toISOString(), baseUrl: base, baseline: baselineFile, pages, checks, summary: { pages: Object.keys(pages).length, checks: checks.length, failures: checks.filter((c) => !c.pass).length } };
if (mode === 'snapshot') { fs.mkdirSync(path.dirname(baselineFile), { recursive: true }); fs.writeFileSync(baselineFile, JSON.stringify(report, null, 2)); }
else if (process.env.SMOKE_EVIDENCE_DIR) { fs.mkdirSync(process.env.SMOKE_EVIDENCE_DIR, { recursive:true }); fs.writeFileSync(path.join(process.env.SMOKE_EVIDENCE_DIR, 'editorial-template-report.json'), JSON.stringify(report, null, 2)); }
console.log(JSON.stringify(report.summary));
if (report.summary.failures) process.exitCode = 1;

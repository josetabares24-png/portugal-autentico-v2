/**
 * Compara dos snapshots DOM (misma configuración de afiliación).
 * Solo para la revisión 2307525 → piloto de dos artículos. Mantiene el
 * comparador general estricto: no omite campos ni actualiza sus referencias.
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

import './register-ts.mjs';
const { editorialPhotoReview } = await import('../src/lib/editorial-photo-policy.ts');

const cultural = '/blog/arquitectura-manuelina-lisboa';
const practical = '/blog/tarjeta-navegante-lisboa';
const sailing = '/blog/paseo-en-velero-lisboa-lisbon-byboat';
const social = Object.keys(editorialPhotoReview)
  .filter(slug => editorialPhotoReview[slug].image === null).map(slug => '/blog/' + slug);
// Huellas de los textos y bloques revisados. Una edición adicional de
// cualquier párrafo, fila o pie obliga a volver a revisar la diferencia.
const digest = ({ text, blocks }) => createHash('sha256').update(JSON.stringify([text, blocks])).digest('hex');
const revisions = {
  [practical]: [
    '6a54e2fb520c54fa684afe340426d52d70b823f766b2933c947bcee614086cac',
    '09b2849b66b70bb0dd433b3d6ba3ada7b868297f8b7566d4ef43e67e7c477baa',
  ],
  [cultural]: [
    '6617a249a04e96712873f01b4b826b2dff3b7dc3ad4b4500f2864aa79881d0cd',
    'dccba2ff8edb407edea55758d9727a8cca3f386a8d1c4606bdf5b13ad88e6ee3',
  ],
};
const amounts = text => [...new Set(text.match(/\b\d+(?:,\d+)? €/g))].sort();
const sortedTags = tags => tags.map(tag => JSON.stringify(tag)).sort();
export function checkScope(before, paths) {
  assert.equal(social.length, 10);
  assert.equal(Object.keys(before).length, 81);
  assert.deepEqual([...paths].sort(), Object.keys(before).sort());
  for (const path of [...social, cultural, practical, sailing]) assert(before[path], path);
}

export function reviewedPage(path, original, page) {
  const expected = structuredClone(original);
  const a = expected.protected;
  const b = page.protected;
  if (revisions[path]) {
    assert.deepEqual([digest(a), digest(b)], revisions[path], path + ' · cambio de texto sin revisar');
    if (path === practical) {
      assert.deepEqual(a.blocks.map(row => row.tag), b.blocks.map(row => row.tag));
      assert.deepEqual(amounts(a.text), amounts(b.text));
      assert.equal(b.blocks.filter(row => row.tag === 'TD').length, 24);
      const rows = expected.pilot.essentials[0].rows;
      rows[0].value = 'Una Navegante ocasional por persona (0,50 €).';
      rows[2].value = '24 h Carris/Metro por 7,25 €. Compensa desde el quinto cobro de zapping.';
    } else {
      for (const word of ['siglo XV', 'XVI', '1495', '1521', '1501', 'Renacimiento', 'Tomar', 'Batalha', 'Setúbal', 'Sintra']) {
        assert(b.text.includes(word), word);
      }
      a.images[0].alt = 'Dos pisos de arcos de piedra labrada alrededor del patio del monasterio de los Jerónimos';
      expected.sources.splice(2, 0, {
        href: 'https://www.patrimoniocultural.gov.pt/pat_mun/torre-de-belem/',
        labels: ['Património Cultural — Torre de Belém'],
      });
      expected.structure.sourceLinks++;
    }
    a.text = b.text;
    a.blocks = b.blocks;
  }
  if (social.includes(path)) {
    const card = a.metadata.find(tag => tag.name === 'twitter:card');
    assert.equal(card.content, 'summary');
    card.content = 'summary_large_image';
    const image = 'https://estabaenlisboa.com/og-default.jpg';
    a.metadata.push(
      { content: image, property: 'og:image' },
      { content: '1200', property: 'og:image:width' },
      { content: '630', property: 'og:image:height' },
      { content: 'Estaba en Lisboa', property: 'og:image:alt' },
      { content: image, name: 'twitter:image' },
    );
  }
  if (path === sailing) {
    const meta = property => a.metadata.find(tag => tag.property === property).content;
    a.schemas.push({
      '@context': 'https://schema.org', '@type': 'BlogPosting',
      headline: a.headings[0].text, description: meta('og:description'),
      mainEntityOfPage: a.canonical, url: a.canonical, image: meta('og:image'),
      inLanguage: 'es', datePublished: '2026-10-27', dateModified: '2026-10-31',
      author: { '@type': 'Person', name: 'José Tabares', url: 'https://estabaenlisboa.com/sobre-nosotros' },
      publisher: { '@type': 'Organization', name: 'Estaba en Lisboa' },
    });
  }
  assert.deepEqual(sortedTags(b.metadata), sortedTags(a.metadata), path + ' · metadatos');
  a.metadata = b.metadata;
  assert.deepEqual(page, expected, path + ' · diferencia fuera del alcance');
  return expected;
}

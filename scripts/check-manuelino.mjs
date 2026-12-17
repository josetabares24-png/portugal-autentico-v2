/**
 * Compara dos informes de smoke:editorial-template (snapshot o check).
 * Ejecutar con la misma configuración de afiliación en las dos compilaciones.
 * No modifica los informes ni sustituye las pruebas generales del blog.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const [beforeFile, afterFile] = process.argv.slice(2);
assert(beforeFile && afterFile, 'Uso: node scripts/check-manuelino.mjs base.json propuesta.json');
const read = file => JSON.parse(readFileSync(file, 'utf8')).pages;
const before = read(beforeFile);
const after = read(afterFile);
const pilot = '/blog/arquitectura-manuelina-lisboa';
assert(before[pilot] && after[pilot], 'Falta el artículo piloto');
assert.deepEqual(Object.keys(after).sort(), Object.keys(before).sort());
for (const path of Object.keys(before)) {
  if (path !== pilot) assert.deepEqual(after[path], before[path], path);
}

const a = before[pilot];
const b = after[pilot];
const tower = 'https://www.patrimoniocultural.gov.pt/pat_mun/torre-de-belem/';
assert.deepEqual(b.sources.filter(s => s.href !== tower), a.sources);
assert.equal(b.sources.length, a.sources.length + 1);
assert.deepEqual(b.toc, a.toc);
assert.deepEqual(b.affiliateLinks, a.affiliateLinks);
assert.deepEqual(b.structure, { ...a.structure, sourceLinks: a.structure.sourceLinks + 1 });
for (const key of ['title', 'metadata', 'canonical', 'schemas', 'headings', 'links']) {
  assert.deepEqual(b.protected[key], a.protected[key], key);
}
const images = structuredClone(a.protected.images);
images[0].alt = 'Dos pisos de arcos de piedra labrada alrededor del patio del monasterio de los Jerónimos';
assert.deepEqual(b.protected.images, images);
assert.match(b.protected.text, /El manuelino es la variante portuguesa del gótico tardío/);
assert.doesNotMatch(b.protected.text, /Si llegaste aquí buscando/);
console.log('Piloto verificado. Otras páginas idénticas en los informes:', Object.keys(before).length - 1);

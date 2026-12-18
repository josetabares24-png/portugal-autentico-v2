import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bookingSearch } from '../src/lib/booking-search.ts';
import { HUB_PRODUCTS, resolveBookingLink } from '../src/data/bookings.ts';

const first = query => bookingSearch(query, HUB_PRODUCTS)[0]?.href;

test('all catalogued products have an exact internal booking destination', () => {
  for (const product of HUB_PRODUCTS) {
    assert.ok(resolveBookingLink(product, 'activities'));
    assert.equal(first('entradas ' + product.name), '/comprar-entradas#' + product.id);
  }
});

test('queries land on the requested ticket, tour or area without opening a partner', () => {
  for (const [query, href] of Object.entries({
    'comprar entradas Oceanario': '/comprar-entradas#oceanario',
    'entradas jerónimos': '/comprar-entradas#jeronimos',
    'entradas Torre y Jerónimos': '/comprar-entradas#jeronimos-torre-belem',
    'reservar free tour': '/free-tours-lisboa#disponibilidad',
    'free tour alfama': '/free-tours-lisboa#ruta-alfama',
    'Free tour Belém': '/free-tours-lisboa#ruta-belem',
    'hotel en baixa': '/blog/donde-alojarse-en-lisboa#reserva-blog-donde-alojarse-en-lisboa-alojamiento',
    'entradas al castillo': '/comprar-entradas#castelo-sao-jorge',
    'paseo en barco': '/comprar-entradas#crucero-tajo',
    'tour gastronómico': '/comprar-entradas#tour-gastronomico',
    'excursión a sintra': '/comprar-entradas#sintra-completa',
    'reservar fado': '/comprar-entradas#fado',
    'entradas a la Sé': '/comprar-entradas#se',
    'entradas del Benfica': '/comprar-entradas#benfica',
    'oceanário': '/actividades/oceanario-lisboa',
    'precio del Oceanário': '/actividades/oceanario-lisboa',
    'Cómo ir a Sintra': '/blog/sintra-desde-lisboa',
  })) assert.equal(first(query), href, query);
});

test('no product for vague or informational queries', () => {
  for (const query of ['entradas de metro', 'tarjeta navegante', 'reservar cena',
    'merece la pena la Lisboa Card', 'tram 28', 'comer en Lisboa', 'Lisboa en 3 días']) {
    assert.equal(first(query), undefined, query);
  }
});

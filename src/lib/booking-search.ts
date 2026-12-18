export type SearchDestination = { label: string; href: string };
export type SearchProduct = { id: string; name: string; searchTerms: readonly string[] };

export function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

// Use exact words for purchase intent. A guide request ("cómo llegar",
// "merece la pena", "precio") must still be able to outrank the catalogue.
const intent = /^(?:comprar|reservar|reserva|reservas|entradas?|tickets?)$/;
const filler = new Set(['a','al','en','de','del','el','la','los','las','un','una','por','para','que','quiero','como','puedo','donde','y','da','do','dos','lisboa','visitar']);
const broadTerms = new Set([
  'belem', 'sintra', 'museo', 'palacio', 'transporte', 'ninos', 'familia', 'parque', 'tour',
  'comer', 'restaurante', 'historia', 'gratis', 'ver', 'tranvia', 'metro', 'monumento',
  'monumentos', 'cena', 'lluvia', 'vistas', 'alfama', 'mirador', 'centro', 'tejo', 'futbol',
  'comida', 'noche', 'tarjeta', 'tarjetas', 'tren', 'pase', 'paseo', 'hora',
]);
const tourAreas: Record<string, string> = {
  centro: 'imprescindible', alfama: 'alfama', belem: 'belem', misterios: 'misterios', nocturno: 'nocturna',
};

export function bookingSearch(input: string, products: readonly SearchProduct[]): SearchDestination[] {
  const query = normalizeSearch(input);
  if (/^(?:precio|horario|como llegar|como ir|cuanto cuesta|a que hora)\b.*\b(oceanario|acuario)\b/.test(query)) {
    return [{ label: 'Oceanário de Lisboa', href: '/actividades/oceanario-lisboa' }];
  }
  const words = query.split(' ').filter(word => !filler.has(word));
  const purchasing = words.some(word => intent.test(word));
  const subject = words.filter(word => !intent.test(word));
  if (!subject.length) return purchasing ? [{ label: 'Entradas y actividades', href: '/comprar-entradas' }] : [];

  if (/\b(?:free ?tours?|tours? gratis|tours? gratuitos?)\b/.test(query)) {
    const area = subject.find(word => Object.hasOwn(tourAreas, word));
    if (area) {
      const label = area === 'belem' ? 'Belém' : area[0].toUpperCase() + area.slice(1);
      return [{ label: 'Free tours · ' + label, href: '/free-tours-lisboa#ruta-' + tourAreas[area] }];
    }
    return [{ label: 'Free tours por fecha', href: '/free-tours-lisboa#disponibilidad' }];
  }
  if (/\b(hotel(?:es)?|alojamientos?|apartamentos?|hostal(?:es)?)\b/.test(query)) {
    const compare = purchasing || /\b(baixa|chiado|alfama|graca|avenida|principe real|saldanha|parque das nacoes|intendente|belem)\b/.test(query);
    return compare
      ? [{ label: 'Ver alojamientos por barrio', href: '/blog/donde-alojarse-en-lisboa#reserva-blog-donde-alojarse-en-lisboa-alojamiento' }]
      : [{ label: 'Alojamiento en Lisboa', href: '/blog/donde-alojarse-en-lisboa' }];
  }
  if (purchasing && subject.length === 1 && subject[0] === 'belem') {
    return [{ label: 'Entradas de Belém', href: '/comprar-entradas#belem' }];
  }
  if (/^(?:como ir a |como llegar a |entradas? |comprar entradas? )sintra$/.test(query)) {
    return [{ label: 'Sintra por libre o en excursión', href: '/blog/sintra-desde-lisboa' }];
  }
  if (/^(?:el )?(?:oceanario|acuario)(?: de lisboa)?$/.test(query)) {
    return [{ label: 'Oceanário de Lisboa', href: '/actividades/oceanario-lisboa' }];
  }
  if (/^(?:tour|excursion) sintra$/.test(subject.join(' '))) {
    return [{ label: 'Excursión a Sintra desde Lisboa', href: '/comprar-entradas#sintra-completa' }];
  }
  if (!purchasing && !/\b(barco|crucero|benfica|alvalade|zoo|zoologico|maat|biester|monserrate|queluz|quake|gastronomico)\b/.test(query)) return [];

  // A single broad keyword cannot identify a purchasable product.
  if (subject.every(word => broadTerms.has(word))) return [];
  return products.flatMap(product => {
    const name = normalizeSearch(product.name).split(' ');
    const terms = new Set([...name, ...normalizeSearch(product.searchTerms.join(' ')).split(' ')]);
    if (!subject.every(word => terms.has(word))) return [];
    // On ties keep the catalogue's editorial order (single admission
    // before a bundle, São Jorge before the Moorish castle in Sintra).
    const exact = subject.filter(word => name.includes(word)).length;
    return [{ label: product.name, href: '/comprar-entradas#' + product.id, score: exact }];
  }).sort((a,b) => b.score - a.score).slice(0, 3);
}

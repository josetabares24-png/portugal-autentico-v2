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
  centro: 'imprescindible', baixa: 'imprescindible', chiado: 'imprescindible', rossio: 'imprescindible',
  alfama: 'alfama', belem: 'belem', misterios: 'misterios', leyendas: 'misterios',
  nocturno: 'nocturna', noche: 'nocturna',
};

// When, in what language or with whom: they qualify the request but do not
// name what to book. "Entradas para el Oceanário mañana" asks for the
// Oceanário; the day is chosen later, on the ticket page.
const context = new Set([
  'hoy', 'manana', 'pasado', 'ahora', 'esta', 'este', 'tarde', 'finde', 'fin', 'semana', 'proximo', 'proxima',
  'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo',
  'con', 'sin', 'los', 'mi', 'mis', 'me', 'nos', 'nosotros', 'pareja', 'amigos', 'grupo', 'hay', 'ir',
  'espanol', 'castellano', 'idioma', 'billete', 'billetes', 'boleto', 'boletos',
]);
// Who is coming. Dropped when something else names the visit ("Oceanário con
// niños"); kept when it is all there is ("entradas con niños").
const audience = new Set(['ninos', 'nino', 'nina', 'ninas', 'hijos', 'familia', 'bebe', 'bebes', 'adolescentes']);
const tourWords = new Set(['tour', 'tours', 'free', 'visita', 'visitas', 'guiada', 'guiadas', 'guiado', 'guiados',
  'guia', 'guias', 'recorrido', 'recorridos', 'pie', 'walking', 'gratis', 'gratuito', 'gratuitos']);
const tourRequest = /\b(?:free ?tours?|tours?|visitas? guiadas?|recorridos?|walking)\b/;

export function bookingSearch(input: string, products: readonly SearchProduct[]): SearchDestination[] {
  const query = normalizeSearch(input);
  if (/^(?:precio|horario|como llegar|como ir|cuanto cuesta|a que hora)\b.*\b(oceanario|acuario)\b/.test(query)) {
    return [{ label: 'Oceanário de Lisboa', href: '/actividades/oceanario-lisboa' }];
  }
  const words = query.split(' ').filter(word => !filler.has(word) && !context.has(word));
  const purchasing = words.some(word => intent.test(word));
  let subject = words.filter(word => !intent.test(word));
  const named = subject.filter(word => !audience.has(word));
  if (named.length) subject = named;
  if (!subject.length) return purchasing ? [{ label: 'Entradas y actividades', href: '/comprar-entradas' }] : [];
  if (purchasing && !named.length) {
    // "Entradas con niños": the family guide first, then the two tickets
    // whose catalogue entry is about children.
    return [
      { label: 'Lisboa con niños', href: '/blog/lisboa-con-ninos' },
      ...products.filter(product => product.searchTerms.includes('ninos'))
        .map(product => ({ label: product.name, href: '/comprar-entradas#' + product.id })),
    ].slice(0, 3);
  }

  // Walking tours: GuruWalk's are in Spanish and bookable by date. A tour
  // with its own product ("tour gastronómico", "tour Sintra") falls through.
  if (tourRequest.test(query)) {
    const rest = subject.filter(word => !tourWords.has(word));
    if (rest.every(word => Object.hasOwn(tourAreas, word))) {
      const area = rest[0];
      if (area) {
        const label = { belem: 'Belém', noche: 'Nocturno', leyendas: 'Misterios' }[area] ?? area[0].toUpperCase() + area.slice(1);
        return [{ label: 'Free tours · ' + label, href: '/free-tours-lisboa#ruta-' + tourAreas[area] }];
      }
      return [{ label: 'Free tours por fecha', href: '/free-tours-lisboa#disponibilidad' }];
    }
  }
  if (/\b(hotel(?:es)?|alojamientos?|apartamentos?|hostal(?:es)?|dormir)\b/.test(query)) {
    if (/\b(nochevieja|fin de ano|fuegos)\b/.test(query)) {
      return [{ label: 'Dónde dormir en Nochevieja', href: '/blog/nochevieja-lisboa#reserva-blog-nochevieja-lisboa-alojamiento' }];
    }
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

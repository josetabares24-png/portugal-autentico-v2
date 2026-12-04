/*
 * Datos del mapa «Belém, 1909 y hoy».
 *
 * Las dos capas son recortes del mismo rectángulo en Web Mercator (EPSG:3857),
 * zoom 19 (0,23 m por píxel a esta latitud), descargadas una sola vez el
 * 4/12/2026 y servidas desde /public:
 *  - plano de 1909: servicio de teselas de la Câmara Municipal de Lisboa
 *    «CartografiaHistoricaSilvaPinto1911» (levantamiento de 1904–1911);
 *  - hoy: teselas de OpenStreetMap (© colaboradores de OpenStreetMap, ODbL).
 * Comparando el monasterio, las vías y la dársena, las dos capas coinciden con
 * un margen de unos 10–15 m en este tramo. No sirve para señalar portales.
 *
 * «derribos-1939.png» se calculó automáticamente: edificios oscuros del plano
 * de 1909 que hoy no son edificio en OpenStreetMap, limitado al núcleo antiguo
 * y sin manchas pequeñas (texto, árboles). Es una aproximación, no un catastro.
 */

export const MAP = {
  north: 38.6982,
  south: 38.695,
  west: -9.2063,
  east: -9.201,
  width: 1976,
  height: 1529,
  zoom: 19,
  /** Píxel global (zoom 19) de la esquina superior izquierda del recorte. */
  originX: 63676507,
  originY: 51439698,
} as const;

/** Posición en píxeles del recorte (0..width, 0..height). */
export function toPixel(lat: number, lon: number) {
  const n = 2 ** MAP.zoom * 256;
  const x = ((lon + 180) / 360) * n - MAP.originX;
  const y = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n - MAP.originY;
  return { x, y };
}

export type Stop = {
  id: string;
  title: string;
  lat: number;
  lon: number;
  /** confirmed: lugar que existe hoy. approx: lectura del plano de 1909. */
  precision: 'confirmed' | 'approx';
  text: string;
};

export const STOPS: readonly Stop[] = [
  {
    id: 'pasteis',
    title: 'Pastéis de Belém y Travessa da Praça',
    lat: 38.6974,
    lon: -9.20336,
    precision: 'confirmed',
    text: 'Cruza la Rua de Belém desde la pastelería. A tu derecha empezaban las manzanas que se derribaron, hoy aparcamiento y césped. Baja por la Travessa da Praça: en 1939, Eduardo Portugal la fotografió desde aquí mirando al sur, con el mercado al fondo.',
  },
  {
    id: 'mercado',
    title: 'El antiguo mercado',
    lat: 38.69664,
    lon: -9.20341,
    precision: 'approx',
    text: 'Junto al cruce con la Rua Vieira Portuense y el parque infantil del Jardim Vasco da Gama. Bajo el suelo quedan los cimientos que aparecieron en 2013; no se ven.',
  },
  {
    id: 'vieira',
    title: 'Rua Vieira Portuense',
    lat: 38.69669,
    lon: -9.20183,
    precision: 'confirmed',
    text: 'Las casas del lado norte, hacia el este, se salvaron. Vuelve hacia el oeste por la misma calle: ese tramo era la antigua Rua da Cadeia y tenía manzanas a los dos lados.',
  },
  {
    id: 'fuente',
    title: 'Largo dos Jerónimos',
    lat: 38.69771,
    lon: -9.20411,
    precision: 'approx',
    text: 'Aquí, en el antiguo Largo Frei Heitor Pinto, estaba la fuente de los delfines desde 1848. Hoy es la zona de la rotonda junto al monasterio.',
  },
  {
    id: 'imperio',
    title: 'Praça do Império',
    lat: 38.69594,
    lon: -9.20602,
    precision: 'confirmed',
    text: 'En 1909, entre el monasterio y el río había un jardín y terreno abierto. La plaza de 1940 fue la única pieza de la Exposición pensada para durar.',
  },
];

/** Ejes aproximados de calles derribadas, leídos en el plano de 1909. */
export const LOST_STREETS: readonly { name: string; points: readonly (readonly [number, number])[] }[] = [
  { name: 'Rua da Cadeia', points: [[38.69705, -9.2052], [38.69699, -9.20437], [38.69695, -9.20369]] },
  { name: 'Rua Paulo da Gama', points: [[38.69669, -9.20518], [38.69666, -9.20381]] },
];

/** Contorno del mercado en el plano de 1909 (píxeles del recorte). */
export const MARKET_BOX = { x: 976, y: 619, w: 218, h: 248 } as const;

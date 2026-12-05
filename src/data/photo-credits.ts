/*
 * Fotos de terceros con licencia libre que usa el sitio.
 *
 * No son de José y nunca se presentan como suyas: cada una lleva el crédito
 * corto encima de la imagen y la atribución completa (autor, licencia y
 * enlace al archivo original) en la nota de créditos de la página donde
 * aparece. Si se añade una foto aquí, se añade también en
 * `public/images/commons/CREDITOS.md`.
 */

export interface PhotoCredit {
  /** Lo que muestra la foto, comprobado en su ficha de Wikimedia Commons. */
  subject: string;
  author: string;
  license: 'CC BY 2.0' | 'CC BY 3.0' | 'CC BY 4.0' | 'CC BY-SA 2.0' | 'CC BY-SA 3.0' | 'CC BY-SA 4.0' | 'CC0' | 'Dominio público';
  licenseUrl?: string;
  /** Ficha del archivo original en Wikimedia Commons. */
  sourceUrl: string;
  /**
   * `true` solo si el archivo se sirve tal cual. Por defecto se entiende que
   * se redujo y se pasó a WebP, como dice `public/images/commons/CREDITOS.md`.
   */
  unmodified?: boolean;
}

export const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  '/images/commons/rossio-andenes-ingolfbln-wikimedia.webp': {
    subject: 'Andenes de la estación de Rossio, Lisboa, con un tren de la línea de Sintra (2012)',
    author: 'IngolfBLN',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Lisboa_-_Esta%C3%A7%C3%A3o_do_Rossio_(8226898473).jpg',
  },
  '/images/commons/aeropuerto-lisboa-terminal-1-wikimedia.webp': {
    subject: 'Entrada de la Terminal 1 del aeropuerto de Lisboa (2014)',
    author: 'Mister No',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aeroporto_Lisboa_-_panoramio.jpg',
  },
  '/images/commons/castelo-mouros-wikimedia.webp': {
    subject: 'Muralla del Castelo dos Mouros, Sintra',
    author: 'Diego Delso',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Castelo_dos_Mouros,_Sintra,_Portugal,_2019-05-25,_DD_85.jpg',
  },
  '/images/commons/palacio-nacional-sintra-wikimedia.webp': {
    subject: 'Fachada del Palacio Nacional de Sintra',
    author: 'Jakub Hałun',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_Nacional_de_Sintra,_Sintra,_Portugal,_20250606_1415_0223.jpg',
  },
  '/images/commons/palacio-ajuda-wikimedia.webp': {
    subject: 'Comedor de gala del Palacio Nacional da Ajuda',
    author: 'Brisid H.',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Grand_Dining_Room_at_Ajuda_National_Palace_in_Belem,_Lisbon,_Portugal.png',
  },
  '/images/commons/tesouro-real-wikimedia.webp': {
    subject: 'Corona real de 1817 en el Museo del Tesoro Real',
    author: 'Jules Verne Times Two',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Royal_Crown_made_in_Brazil_by_Ant%C3%B3nio_Gomes_da_Silva_in_1817,_Royal_Treasure_Museum,_Lisbon,_Portugal_julesvernex2.jpg',
  },
  '/images/commons/jeronimos-torre-belem-wikimedia.webp': {
    subject: 'Monasterio de los Jerónimos visto desde el Padrão dos Descobrimentos',
    author: 'Jakub Hałun',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:View_of_Mosteiro_dos_Jer%C3%B3nimos_from_Monument_of_the_Discoveries,_Bel%C3%A9m,_Lisbon,_20250604_1111_9124.jpg',
  },
  '/images/commons/torre-belem-werner-wikimedia.webp': {
    subject: 'Torre de Belém vista de lado, sobre el Tajo',
    author: 'Berthold Werner',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lisbon_Torre_de_Bel%C3%A9m_BW_2018-10-03_16-35-08.jpg',
  },
  '/images/commons/claustro-jeronimos-halun-wikimedia.webp': {
    subject: 'Claustro del Monasterio de los Jerónimos, con sus dos pisos y el jardín',
    author: 'Jakub Hałun',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cloister_of_the_Jer%C3%B3nimos_Monastery_in_Bel%C3%A9m,_Lisbon,_20250604_1309_9188.jpg',
  },
  '/images/commons/torre-belem-puente-lisbon-photoshoots-wikimedia.webp': {
    subject: 'Torre de Belém con el Puente 25 de Abril y un velero al fondo',
    author: 'Lisbon Photoshoots',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bel%C3%A9m_Tower_and_the_25_de_Abril_Bridge_in_the_background.jpg',
  },
  '/images/commons/sintra-palacio-pena-wikimedia.webp': {
    subject: 'Palacio da Pena, Sintra',
    author: 'CEphoto, Uwe Aranas',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sintra_Portugal_Pal%C3%A1cio_da_Pena-01.jpg',
  },
  '/images/commons/bolo-rei-natal-wikimedia.webp': {
    subject: 'Bolo-rei, dulce de Navidad portugués',
    author: 'José Conçalves',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bolo_Rei_-_Natal.JPG',
  },
  '/images/commons/filhos-wikimedia.webp': {
    subject: 'Filhós, dulce frito portugués',
    author: 'Catmatias',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Filh%C3%B3s.jpg',
  },
  '/images/commons/rabanadas-natal-wikimedia.webp': {
    subject: 'Rabanadas, dulce de Navidad portugués',
    author: 'Francisco Antunes',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rabanadas,_Christmas_cakes_(2135990222).jpg',
  },
  '/images/commons/presepio-estrela-reis-magos-wikimedia.webp': {
    subject: 'Belén de la Basílica da Estrela: los Reyes Magos con Jerusalén al fondo',
    author: 'GualdimG',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pres%C3%A9pio_da_Bas%C3%ADlica_da_Estrela_Jerusalem_e_os_Reis_Magos.jpg',
  },
  '/images/commons/presepio-estrela-cenas-populares-wikimedia.webp': {
    subject: 'Belén de la Basílica da Estrela: escenas populares',
    author: 'GualdimG',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pres%C3%A9pio_da_Bas%C3%ADlica_da_Estrela_Cenas_populares_III.jpg',
  },
  '/images/commons/catalogo-entradas/regaleira.webp': {
    subject: 'Fachada del palacio de la Quinta da Regaleira',
    author: 'Hugo Ferreira',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Quinta_da_Regaleira_-_Pal%C3%A1cio_Exterior_%281%29.jpg',
  },
  '/images/commons/catalogo-entradas/carrozas.webp': {
    subject: 'Carruaje de correos expuesto en el Museo Nacional de Carrozas',
    author: 'Pedro Ribeiro Simões',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mail_Coach_%2819th_Century%29_%2824730811748%29.jpg',
  },
  '/images/commons/catalogo-entradas/zoo.webp': {
    subject: 'Delfines en el Jardín Zoológico de Lisboa',
    author: 'gcardinal',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dolphin_show_in_Lisbon_Zoo_01.jpg',
  },
  '/images/commons/catalogo-entradas/benfica.webp': {
    subject: 'Vista aérea del Estádio da Luz, sede del Benfica',
    author: 'Gubi104',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Estadio_da_luz.jpg',
  },
  '/images/commons/catalogo-entradas/biester.webp': {
    subject: 'Exterior del Palacio Biester entre árboles en Sintra',
    author: 'GualdimG',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_Biester%2C_Casa_Biester%2C_Sintra_03.jpg',
  },
  '/images/commons/catalogo-entradas/sporting.webp': {
    subject: 'Vista panorámica del Estádio José Alvalade',
    author: 'Footballnerd2007',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Estadio_Jose_Alvalade_Pano_2025.jpg',
  },
  '/images/commons/catalogo-entradas/maat.webp': {
    subject: 'Fachada del MAAT frente al Tajo y el Puente 25 de Abril',
    author: 'Jppico',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MAAT_facade_and_25_de_Abril_Bridge%2C_Lisbon%2C_2026_-_IMG_3152.jpg',
  },
  '/images/commons/catalogo-entradas/monserrate.webp': {
    subject: 'Palacio de Monserrate visto desde su jardín',
    author: 'HenGomes',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_de_Monserrate.jpg',
  },
  '/images/commons/catalogo-entradas/story.webp': {
    subject: 'Vista de la Praça do Comércio, donde está el Lisboa Story Centre',
    author: 'AntoineJoub',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lisboa_Story_Centre%2C_Pra%C3%A7a_do_Com%C3%A9rcio_78%2C_1100-148_Lisboa%2C_Portugal.jpg',
  },
  '/images/commons/catalogo-entradas/se.webp': {
    subject: 'Fachada occidental de la Catedral de Lisboa',
    author: 'Kent Wang',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:West_facade_of_S%C3%A9_de_Lisboa_02.jpg',
  },
  '/images/commons/catalogo-entradas/quake.webp': {
    subject: 'Exterior del centro Quake en Belém',
    author: 'GualdimG',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Quake_Centro_do_Terramoto_de_Lisboa_03.jpg',
  },
  '/images/commons/catalogo-entradas/padrao.webp': {
    subject: 'Figuras esculpidas en el Padrão dos Descobrimentos',
    author: 'Bolshakova Anna',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Padr%C3%A3o_dos_Descobrimentos%2C_Lisboa%2C_Portugal.jpg',
  },
  '/images/commons/catalogo-entradas/carmo.webp': {
    subject: 'Nave sin cubierta de la iglesia del Convento do Carmo',
    author: 'Kent Wang',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nave_of_Igreja_do_Convento_do_Carmo_%28Lisbon%29_81.jpg',
  },
  '/images/commons/catalogo-entradas/queluz.webp': {
    subject: 'Palacio Nacional de Queluz visto desde sus jardines',
    author: 'Hernandez Piras',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_Nacional_de_Queluz%2C_em_Sintra%2C_Portugal.jpg',
  },
};

export function getPhotoCredit(image?: string): PhotoCredit | undefined {
  return image ? PHOTO_CREDITS[image] : undefined;
}

/** Cambio hecho al archivo original, para mostrarlo junto al crédito. */
export function photoAdaptation(credit: PhotoCredit, lang: 'es' | 'en' | 'pt-BR' = 'es'): string | undefined {
  if (credit.unmodified) return undefined;
  if (lang === 'pt-BR') return 'reduzida e convertida para WebP';
  return lang === 'en' ? 'resized and converted to WebP' : 'reducida y convertida a WebP';
}

/** «Foto: Autor / Wikimedia Commons, CC BY-SA 4.0 (reducida y convertida a WebP)». */
export function formatPhotoCreditShort(credit: PhotoCredit): string {
  const adaptation = photoAdaptation(credit);
  return `Foto: ${credit.author} / Wikimedia Commons, ${credit.license}${adaptation ? ` (${adaptation})` : ''}`;
}

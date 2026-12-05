import type { Article, SectionPhoto } from '@/components/blog/article-types';
import type { EditorialPilot } from '@/data/editorial-pilot';

/**
 * Borradores editoriales que se revisan en /borradores/<slug> (solo Preview,
 * noindex, fuera del sitemap). Usan el mismo tipo `Article` que el blog para
 * que publicar sea mover el objeto a `articles` en /blog/[slug] y añadirlo a
 * `blogPosts`, sin reescribir nada.
 *
 * `pendiente` es lo que hay que comprobar en persona antes de publicar. No se
 * muestra en el artículo, solo en la caja de revisión del borrador.
 */
export type EditorialDraft = {
  article: Article;
  essentials: EditorialPilot;
  /** Fotos dentro del texto, por id del subtítulo (mismo formato que `sectionPhotos` del blog). */
  fotos?: Record<string, SectionPhoto>;
  pendiente: string[];
};

const VERIFICADO = 'Verificado el 5 de diciembre de 2026';

export const EDITORIAL_DRAFTS: Record<string, EditorialDraft> = {
  'donde-aparcar-en-lisboa': {
    article: {
      titulo: 'Dónde aparcar en Lisboa: parkings baratos junto al metro, zonas EMEL y precios',
      descripcion: 'Dónde dejar el coche en Lisboa: aparcamientos municipales junto al metro desde 2,60 € al día, aparcamientos del centro abiertos 24 horas, cuánto cuesta la calle con las tarifas de EMEL de 2026 y en qué barrios no se puede entrar.',
      subtitulo: 'Con los precios que publica EMEL, la empresa municipal, y lo que cambia si vienes desde España.',
      seoTitle: 'Dónde aparcar en Lisboa: parkings baratos y tarifas 2026',
      metaDescription: 'Aparcamientos de EMEL junto al metro desde 2,60 € al día, los del centro por 13 a 25 €, la calle con las tarifas de 2026 y los barrios cerrados al coche.',
      imagen: '',
      categoria: 'Transporte',
      fecha: '5 Dic 2026',
      fechaActualizacion: VERIFICADO,
      dateModified: '2026-12-05',
      minutos: 9,
      links: [
        { href: '/blog/metro-lisboa-guia', label: 'Guía del Metro de Lisboa' },
        { href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa' },
        { href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal: tren, bus o coche' },
        { href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
        { href: '/blog/presupuesto-viajar-lisboa', label: 'Presupuesto para viajar a Lisboa' },
      ],
      fuentes: [
        { label: 'EMEL: tarifas de la calle, billete diario y medios de pago', href: 'https://www.emel.pt/pt/onde-estacionar/via-publica/tarifarios/' },
        { label: 'EMEL: aparcamiento Campo Grande', href: 'https://www.emel.pt/pt/parques/campo-grande/' },
        { label: 'EMEL: aparcamiento Universidade', href: 'https://www.emel.pt/pt/parques/universidade/' },
        { label: 'EMEL: aparcamiento Calçada do Combro', href: 'https://www.emel.pt/pt/parques/calcada-do-combro/' },
        { label: 'EMEL: aparcamiento Chão do Loureiro', href: 'https://www.emel.pt/pt/parques/chao-do-loureiro/' },
        { label: 'EMEL: aparcamiento Campo das Cebolas', href: 'https://www.emel.pt/pt/parques/campo-das-cebolas/' },
        { label: 'EMEL: Parques Navegante', href: 'https://www.emel.pt/pt/onde-estacionar/parques/parques-navegante/' },
        { label: 'EMEL: barrios históricos de acceso restringido', href: 'https://www.emel.pt/pt/onde-estacionar/zonas-de-acesso-condicionado/bairros-historicos/' },
        { label: 'Reglamento de aparcamiento de Lisboa, Boletín Municipal de 30/12/2020 (ZAAC y autorizaciones, PDF)', href: 'https://www.emel.pt/fotos/legislacao/bm_5%C2%BAsupl_regulamento_emel_e_anexos_30_12_2020_5860625706018458d6913f.pdf' },
        { label: 'EMEL: preguntas frecuentes y teléfono de atención (PDF)', href: 'https://emel.pt/fotos/editor2/perguntas_frequentes_10122024.pdf' },
        { label: 'Renascença/Lusa (22/7/2026): aprobada la subida de tarifas de EMEL', href: 'https://rr.pt/noticia/pais/2026/07/22/aprovado-aumento-do-preco-do-estacionamento-em-lisboa-psd-e-ps-trocam-acusacoes/479257/' },
        { label: 'SAPO 24: tarifas nuevas por color y barrios de cada zona', href: 'https://24noticias.sapo.pt/atualidade/artigos/estacionamento-em-lisboa-pode-ficar-mais-caro-nao-acontece-desde-2011' },
        { label: '4gnews: tiempo máximo de aparcamiento por color', href: 'https://4gnews.pt/parquimetros-o-mapa-de-cores-e-precos-em-lisboa/' },
        { label: 'RFM: multa por no pagar (art. 71 del Código da Estrada) y parquímetros averiados', href: 'https://rfm.pt/atualidade/24292/parquimetro-avariado-podes-ser-multado-se-deixares-o-carro-sem-pagar' },
        { label: 'Portal da Queixa (junio de 2026): bloqueo de EMEL por error de matrícula, 117 €', href: 'https://portaldaqueixa.com/brands/emel/complaints/emel-cobranca-de-coima-e-taxa-devido-a-erro-na-selecao-de-matricula-156810526' },
        { label: 'RTP: zona de emisiones reducidas de Lisboa, zonas 1 y 2', href: 'https://www.rtp.pt/noticias/pais/policia-municipal-de-lisboa-nao-fiscalizou-zona-de-emissoes-reduzidas-em-cinco-anos_a1671379' },
        { label: 'Time Out Lisboa: los dos ascensores gratuitos entre la Baixa y el Castelo', href: 'https://www.timeout.pt/lisboa/pt/noticias/o-elevador-gratuito-entre-a-baixa-e-o-castelo-ja-reabriu-061520' },
        { label: 'Lisboa para Pessoas: ascensor gratuito entre Campo das Cebolas y la Sé', href: 'https://lisboaparapessoas.pt/en/?p=8104' },
        { label: 'Visit Lisboa: EMEL y el aparcamiento de Chão do Loureiro', href: 'https://www.visitlisboa.com/pt-pt/locais/emel' },
        { label: 'Diário de Notícias (18/12/2025): aparcamiento gratis y lanzaderas en Navidad', href: 'https://www.dn.pt/local-geral/estacionamentos-gratuitos-e-chiado-sem-carros-ao-fim-de-semana-na-poca-festiva' },
        { label: 'Postal do Algarve, con datos del ACP: los puentes del Tajo solo cobran de sur a norte', href: 'https://postal.pt/auto/esta-e-a-portagem-mais-cara-de-portugal-e-o-preco-para-os-veiculos-de-classe-1-e-ligeiramente-superior-a-2e/' },
      ],
      contenido: [
        { tipo: 'parrafo', texto: 'Si vienes a Lisboa en coche, lo más barato es dejarlo en un aparcamiento municipal junto al metro y no volver a tocarlo hasta que te vayas. Campo Grande y Universidade, en el norte de la ciudad, cobran como máximo 2,60 € al día de lunes a viernes. Si prefieres tener el coche cerca del alojamiento, los aparcamientos de EMEL en el centro abren las 24 horas y cuestan entre 13,05 y 25 € al día. Y a Alfama, el Castelo, el Bairro Alto y la Bica no puedes entrar en coche sin autorización.' },

        { tipo: 'subtitulo', texto: 'Aparcamientos junto al metro: la opción más barata' },
        { tipo: 'parrafo', texto: 'EMEL, la empresa municipal de aparcamiento, tiene dos aparcamientos al aire libre en la zona universitaria con un máximo de 2,60 € al día: Campo Grande, frente al edificio Caleidoscópio, y Universidade, en la mediana de la avenida Professor Gama Pinto. Desde los dos vas al centro en metro.' },
        { tipo: 'tabla', texto: 'Aparcamientos de EMEL junto al metro. Tarifas publicadas por EMEL, consultadas el 5 de diciembre de 2026.', columnas: ['Aparcamiento', 'Metro', 'Cuándo se paga', 'Máximo diario'], filas: [
          ['Campo Grande', 'Campo Grande (líneas Amarilla y Verde)', 'De lunes a viernes, de 7:00 a 24:00. Sábado y domingo, gratis', '2,60 €'],
          ['Universidade', 'Cidade Universitária (línea Amarilla)', 'De lunes a viernes, de 7:00 a 24:00, y el sábado de 8:00 a 14:00. Domingo, gratis', '2,60 €'],
        ] },
        { tipo: 'parrafo', texto: 'La primera hora cuesta 1,10 € y a las cuatro horas ya has llegado a los 2,60 €. A partir de ahí, el resto del día no pagas más.' },
        { tipo: 'aviso', texto: 'Son aparcamientos de superficie y EMEL no aclara en su web si se puede dejar el coche varias noches seguidas. Antes de irte, lee la señalización de la entrada.' },
        { tipo: 'enlace', texto: 'Las cuatro líneas, los horarios y cómo hacer transbordo.', href: '/blog/metro-lisboa-guia', label: 'Guía del Metro de Lisboa' },

        { tipo: 'subtitulo', texto: 'Aparcamientos en el centro, abiertos las 24 horas' },
        { tipo: 'parrafo', texto: 'Si llegas con niños, con mucho equipaje o con alguien que camina con dificultad, compensa pagar más y tener el coche cerca. EMEL tiene tres aparcamientos cubiertos en el centro histórico, abiertos día y noche todos los días.' },
        { tipo: 'tabla', texto: 'Aparcamientos de EMEL en el centro. Tarifas publicadas por EMEL, consultadas el 5 de diciembre de 2026.', columnas: ['Aparcamiento', 'Para ir a', '1 hora', 'Máximo diario'], filas: [
          ['Calçada do Combro', 'Bairro Alto, Chiado y Bica', '1,45 €', '13,05 €'],
          ['Chão do Loureiro', 'Baixa, Mouraria y el Castelo', '1,45 €', '20 €'],
          ['Campo das Cebolas', 'Alfama, la Sé y la Baixa junto al río', '1,50 €', '25 €'],
        ] },
        { tipo: 'parrafo', texto: 'Dos de ellos te ahorran cuestas. En el edificio de Chão do Loureiro, el del aparcamiento y el supermercado, hay un ascensor público y gratuito que sube a la Costa do Castelo. Desde Campo das Cebolas, otro ascensor gratuito, el de la Sé, te deja junto a la catedral.' },

        { tipo: 'subtitulo', texto: 'Cuánto cuesta dejar el coche 24, 48 o 72 horas' },
        { tipo: 'parrafo', texto: 'EMEL publica un máximo diario, no una tarifa por 24 horas seguidas, y no explica si el día cuenta desde que entras o de medianoche a medianoche. Importa: si entras a las seis de la tarde y sales al día siguiente a las diez, son 16 horas, pero tocan dos días del calendario. Si vas a dejar el coche varios días, pregúntalo antes en el aparcamiento o en el teléfono de EMEL (211 163 060, de lunes a viernes de 8:00 a 20:00 y sábados de 9:00 a 15:00).' },
        { tipo: 'tabla', texto: 'Estimación con el máximo diario publicado, si cada máximo cubre 24 horas. Si EMEL lo cuenta por día del calendario, puede salir un día más.', columnas: ['Aparcamiento', '24 horas', '48 horas', '72 horas'], filas: [
          ['Campo das Cebolas', '25 €', '50 €', '75 €'],
          ['Chão do Loureiro', '20 €', '40 €', '60 €'],
          ['Calçada do Combro', '13,05 €', '26,10 €', '39,15 €'],
          ['Campo Grande, de lunes a viernes', '2,60 €', '5,20 €', '7,80 €'],
        ] },
        { tipo: 'parrafo', texto: 'En tres días entre semana, entre Campo das Cebolas y Campo Grande hay unos 67 € de diferencia. Con eso pagas de sobra el metro de dos personas: con la tarjeta Navegante y saldo zapping, cada viaje cuesta 1,72 €.' },
        { tipo: 'enlace', texto: 'Qué tarjeta comprar y cuándo compensa el billete de 24 horas.', href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa' },

        { tipo: 'subtitulo', texto: 'Aparcar en la calle: colores, precios y límites' },
        { tipo: 'parrafo', texto: 'En la calle, el color de la zona marca el precio por hora y el tiempo máximo que puedes quedarte. En julio de 2026 la Câmara aprobó la primera subida en unos 15 años y EMEL la aplica desde el 4 de agosto poco a poco, así que algún parquímetro o app puede mostrar todavía la tarifa antigua.' },
        { tipo: 'tabla', texto: 'Tarifas de EMEL en la calle desde agosto de 2026', columnas: ['Zona', 'Precio por hora', 'Antes', 'Tiempo máximo'], filas: [
          ['Verde', '0,85 €', '0,80 €', '4 horas'],
          ['Amarilla', '1,25 €', '1,20 €', '4 horas'],
          ['Roja', '1,70 €', '1,60 €', '2 horas'],
          ['Marrón', '2,10 €', '2,00 €', '2 horas'],
        ] },
        { tipo: 'parrafo', texto: 'Las zonas roja y marrón son las del centro y las de más demanda: la Baixa, el Chiado, Cais do Sodré, el Príncipe Real, la Avenida da Liberdade, las Avenidas Novas o la Almirante Reis. En Campo de Ourique, Arroios, Estrela o Parque das Nações la tarifa es más baja.' },
        { tipo: 'parrafo', texto: 'En algunas calles hay billete diario: 2,15 € en zona verde y 3,15 € en zona amarilla, válido de lunes a viernes de 9:00 a 19:00. Solo vale donde lo indica una señal vertical, y como no existe en las zonas roja y marrón, en el centro no lo vas a encontrar.' },
        { tipo: 'parrafo', texto: 'El horario de pago cambia de una calle a otra y lo indica el parquímetro. Lee también la señal: hay plazas que, fuera de ese horario, quedan para residentes.' },
        { tipo: 'subseccion', texto: 'Cómo pagar' },
        { tipo: 'parrafo', texto: 'En el parquímetro, en efectivo o con MB Way, o con una app: ePark, la de EMEL, Via Verde Estacionar, Telpark, EasyPark o paySimplex. Si ya usas Telpark o EasyPark en España, te sirven aquí. Revisa la matrícula antes de confirmar: en 2026 hay conductores que pagaron con un número equivocado y les bloquearon la rueda igualmente.' },
        { tipo: 'subseccion', texto: 'Qué pasa si no pagas' },
        { tipo: 'parrafo', texto: 'Aparcar sin pagar o pasarte del tiempo se multa con entre 30 y 150 €. Si además te bloquean la rueda, para liberarla pagas la multa y la tasa de bloqueo: varios conductores cuentan en el Portal da Queixa que en 2026 pagaron 117 € (30 € de multa y 87 € de tasa). Un parquímetro averiado no te da permiso para aparcar gratis: paga con la app o busca otra máquina.' },

        { tipo: 'subtitulo', texto: 'Dónde se puede aparcar gratis' },
        { tipo: 'parrafo', texto: 'En el centro, entre semana y en horario de pago, no cuentes con encontrar sitio gratis. Fuera de las zonas de EMEL no se paga, pero quedan lejos y EMEL sigue ampliando el mapa. Antes de dejar el coche, míralo en la web de EMEL o en ePark: que no veas un parquímetro no significa que sea gratis.' },
        { tipo: 'lista', items: [
          'Campo Grande, el fin de semana: no se paga ni el sábado ni el domingo.',
          'Universidade, el domingo y el sábado a partir de las 14:00.',
          'Parques Navegante (Ameixoeira, Avenida de Pádua, Colégio Militar y Condes de Carnide): gratis de 7:30 a 21:00, pero solo con un pase de transporte registrado en el aparcamiento.',
        ] },
        { tipo: 'parrafo', texto: 'Los Parques Navegante son para quien vive aquí y tiene pase mensual: hay que registrarse en cada aparcamiento con la tarjeta Navegante y el pase cargado. La Navegante ocasional que compran los turistas, con zapping o con el billete de 24 horas, no lleva pase, así que no te sirve.' },
        { tipo: 'aviso', texto: 'En la Navidad de 2025, la Câmara dejó gratis Campo Grande, Universidade, Alcântara y Avenida de Pádua algunos fines de semana de diciembre, con lanzadera o transporte gratis hasta la Baixa. Si viajas en diciembre, mira si este año lo repite.' },

        { tipo: 'subtitulo', texto: 'Barrios donde no puedes entrar en coche' },
        { tipo: 'parrafo', texto: 'Alfama, el Castelo, el Bairro Alto y Santa Catarina con la Bica son zonas de acceso restringido. Las entradas tienen bolardos que EMEL controla a distancia las 24 horas, y solo pasan residentes, comercios y vehículos autorizados. Si el GPS te manda por ahí, busca otra ruta.' },
        { tipo: 'parrafo', texto: 'Si tu alojamiento está dentro de una de estas zonas, pregúntale antes de llegar cómo hacerlo con las maletas. El reglamento permite autorizar entradas puntuales, pero se tramitan con EMEL y no se improvisan delante del bolardo.' },
        { tipo: 'parrafo', texto: 'Aparte de esto, la Baixa y la Avenida da Liberdade son zona de bajas emisiones: los días laborables, de 7:00 a 21:00, no pueden circular coches matriculados antes del año 2000. En una zona más amplia alrededor, el límite es 1996.' },
        { tipo: 'enlace', texto: 'Cómo es Alfama y cómo recorrerla a pie.', href: '/blog/alfama-historia-guia', label: 'Alfama: historia y qué ver' },

        { tipo: 'subtitulo', texto: 'Si vienes en coche desde España' },
        { tipo: 'lista', items: [
          'Tus apps de aparcamiento te sirven: EMEL acepta pagos con Telpark y EasyPark.',
          'Los dos puentes sobre el Tajo, el 25 de Abril y el Vasco da Gama, solo cobran peaje en dirección a Lisboa.',
          'Si cruzas por el Vasco da Gama, llegas junto a Oriente, que tiene metro (línea Roja). Allí hay aparcamientos privados: compara el precio por varios días antes de entrar.',
          'Si alquilas coche para recorrer Portugal, recógelo el día que salgas de Lisboa: dentro de la ciudad no lo vas a necesitar.',
          'Pregunta al alojamiento si tiene garaje, cuánto cobra y si tu coche cabe por la entrada.',
        ] },
        { tipo: 'enlace', texto: 'Tren, autobús o coche: cuándo compensa cada uno fuera de Lisboa.', href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal' },

        { tipo: 'subtitulo', texto: 'Qué elegir según tu viaje' },
        { tipo: 'lista', items: [
          'Pasas el día en Lisboa y duermes fuera: Campo Grande o Universidade, y metro.',
          'Te quedas tres días o más y no vas a usar el coche: Campo Grande o Universidade si son días laborables; si no, compara con los precios por varios días de los aparcamientos privados.',
          'Llegas de noche, con niños o con mucho equipaje: un aparcamiento de EMEL en el centro o el garaje del alojamiento.',
          'Duermes en Alfama, el Castelo, el Bairro Alto o la Bica: Campo das Cebolas, Chão do Loureiro o Calçada do Combro, y el último tramo a pie.',
        ] },
        { tipo: 'enlace', texto: 'Si todavía no has reservado, elige la zona pensando también en el coche.', href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
        { tipo: 'enlace', texto: 'Suma el aparcamiento al resto de gastos del viaje.', href: '/calculadora-presupuesto-lisboa', label: 'Calculadora de presupuesto' },
        { tipo: 'nota', texto: 'Tarifas y horarios de EMEL consultados el 5 de diciembre de 2026. Las tarifas nuevas se están aplicando poco a poco: si el parquímetro marca otra cosa, vale lo que marque.' },
      ],
    },
    essentials: {
      type: 'transport',
      sourceBlocks: [],
      rows: [
        { label: 'Lo más barato', value: 'Campo Grande o Universidade (EMEL), junto al metro: 2,60 € al día como máximo entre semana.' },
        { label: 'En el centro', value: 'Calçada do Combro, Chão do Loureiro y Campo das Cebolas: abiertos 24 horas, de 13,05 a 25 € al día.' },
        { label: 'En la calle', value: 'De 0,85 a 2,10 € la hora según el color de la zona, con 2 o 4 horas como máximo.' },
        { label: 'Cómo pagar', value: 'Parquímetro o app: ePark, Telpark, EasyPark, Via Verde Estacionar o paySimplex.' },
        { label: 'Sin coche', value: 'Alfama, Castelo, Bairro Alto y Bica: solo residentes y vehículos autorizados.' },
        { label: 'Multa', value: 'De 30 a 150 € por no pagar; si te bloquean la rueda, se suma la tasa.' },
      ],
    },
    pendiente: [
      'Fotografiar un parquímetro de cada color con la tarifa nueva y una señal de «Bilhete Diário».',
      'Preguntar a EMEL (211 163 060 o en caja) si el máximo diario se cuenta por 24 horas o por día del calendario, y si se puede dejar el coche varias noches en Campo Grande y Universidade.',
      'Altura máxima de entrada (gálibo) y medios de pago de Calçada do Combro, Chão do Loureiro y Campo das Cebolas; comprobar si aceptan tarjetas extranjeras en la caja.',
      'Horario y estado de los ascensores del Castelo (Chão do Loureiro) y de la Sé (Campo das Cebolas); fotos del acceso desde cada aparcamiento.',
      'Minutos a pie de Campo Grande y Universidade a su estación de metro.',
      'Confirmar si la Câmara repite en diciembre de 2026 la campaña de aparcamiento gratis de Navidad; si no, quitar la nota.',
      'Colégio Militar: la ficha de EMEL estaba en mantenimiento el 5/12; no se usa su tarifa hasta poder comprobarla.',
      'Aparcamientos privados de Oriente y del centro: precios por varios días comprobados (sin enlace de afiliado hasta que José lo apruebe).',
      'Fotos propias para portada y secciones: no hay ninguna foto real de aparcamientos de Lisboa en el repositorio.',
    ],
  },

  'donde-dejar-maletas-lisboa': {
    article: {
      titulo: 'Dónde dejar las maletas en Lisboa: estaciones, aeropuerto y consignas',
      descripcion: 'Dónde guardar el equipaje en Lisboa antes del check-in o después del check-out: taquillas de tren en Rossio, Cais do Sodré, Oriente y Sete Rios, las del aeropuerto con sus precios, consignas en tiendas y servicios que recogen las maletas.',
      subtitulo: 'Qué abre de noche, cuánto tiempo puedes dejarlas y qué cabe en cada taquilla.',
      seoTitle: 'Dónde dejar las maletas en Lisboa: estaciones y aeropuerto',
      metaDescription: 'Taquillas en Rossio, Cais do Sodré, Oriente y Sete Rios (máximo 24 horas), las del aeropuerto, abiertas día y noche desde 3,60 €, y qué hacer si vuelas tarde.',
      imagen: '/images/commons/rossio-andenes-ingolfbln-wikimedia.webp',
      imageAlt: 'Andenes de la estación de Rossio, en Lisboa, con un tren de la línea de Sintra y viajeros caminando por el andén',
      categoria: 'Transporte',
      fecha: '5 Dic 2026',
      fechaActualizacion: VERIFICADO,
      dateModified: '2026-12-05',
      minutos: 7,
      links: [
        { href: '/blog/aeropuerto-lisboa-al-centro', label: 'Del aeropuerto de Lisboa al centro' },
        { href: '/blog/estacion-oriente-lisboa', label: 'Estación de Oriente' },
        { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
        { href: '/blog/que-ver-cascais-desde-lisboa', label: 'Cascais desde Lisboa' },
        { href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
      ],
      fuentes: [
        { label: 'CP: estaciones con taquillas de equipaje', href: 'https://www.cp.pt/info/en/w/luggage-storage' },
        { label: 'Portugal Luggage: estaciones y medidas de las taquillas', href: 'https://www.portugalluggage.com/sobre' },
        { label: 'Portugal Luggage: dónde están en cada estación de Lisboa', href: 'https://www.portugalluggage.com/lisboa' },
        { label: 'Aeropuerto de Lisboa (ANA): taquillas, medidas y precios', href: 'https://www.aeroportolisboa.pt/pt/lis/servicos-e-compras/servicos-essenciais/cacifos' },
        { label: 'Aeropuerto de Lisboa (ANA): reglamento de las taquillas 2026 (PDF)', href: 'https://www.aeroportolisboa.pt/sites/default/files/2026-06/LIS_RegUtiLockers_2026_PT.pdf' },
        { label: 'LUGGit (julio de 2026): comparativa de consignas en Lisboa', href: 'https://luggit.app/es/blog/luggage-storage-in-lisbon/' },
        { label: 'LUGGit (agosto de 2026): taquillas de la estación de Oriente', href: 'https://luggit.app/pt/blog/luggage-storage-lisbon-oriente-station' },
        { label: 'LUGGit (noviembre de 2026): Rossio y City Lockers', href: 'https://luggit.app/pt/blog/luggage-storage-lisbon-rossio-station' },
        { label: 'Stasher: consignas en Lisboa y precios', href: 'https://stasher.com/es/consignas-equipaje/lisboa' },
        { label: 'Bounce: puntos de consigna cerca de Rossio', href: 'https://bounce.com/a/lisbon/lisbon-rossio-station' },
        { label: 'LisbonLisboaPortugal: la terminal de autobuses de Sete Rios', href: 'https://lisbonlisboaportugal.com/lisbon-transport/Sete-Rois-Bus-Station.html' },
      ],
      contenido: [
        { tipo: 'parrafo', texto: 'Para dejar las maletas en Lisboa tienes tres tipos de sitio. Las taquillas de las estaciones de tren de Rossio, Cais do Sodré, Oriente y Sete Rios, que solo abren mientras abre la estación y guardan como máximo 24 horas. Las del aeropuerto, abiertas día y noche, desde 3,60 € las tres primeras horas. Y las consignas en tiendas y hoteles que se reservan por app. Antes de pagar nada, pregunta en el alojamiento si te las guarda.' },

        { tipo: 'subtitulo', texto: 'Qué opción te conviene' },
        { tipo: 'tabla', texto: 'Dónde dejar las maletas según tu plan', columnas: ['Tu plan', 'Dónde', 'Por qué'], filas: [
          ['Llegas por la mañana y entras al alojamiento por la tarde', 'En el alojamiento o en la estación más cercana', 'No cruzas la ciudad dos veces con las maletas'],
          ['Último día y vuelo por la noche', 'Taquillas del aeropuerto', 'Abren las 24 horas y es donde vas a terminar el día'],
          ['Día en Sintra con las maletas a cuestas', 'Rossio', 'De ahí salen los trenes a Sintra'],
          ['Día en Belém o Cascais con las maletas', 'Cais do Sodré', 'De ahí salen los trenes a Belém y a Cascais'],
          ['Llegas en tren de largo recorrido o en autobús internacional', 'Oriente', 'Tiene taquillas y la línea Roja del metro va directa al aeropuerto'],
          ['Llegas en autobús de Rede Expressos', 'Sete Rios', 'Las taquillas están en la estación de tren, al lado de la terminal de autobuses'],
          ['Cambias de alojamiento o te vas en crucero', 'Un servicio de recogida y entrega', 'Las maletas van solas al siguiente sitio'],
        ] },

        { tipo: 'subtitulo', texto: 'Taquillas en las estaciones de tren' },
        { tipo: 'parrafo', texto: 'CP, la compañía de trenes, tiene taquillas automáticas en cuatro estaciones de Lisboa: Rossio, Cais do Sodré, Oriente y Sete Rios, y otra en Cascais. Las gestiona Portugal Luggage. Puedes dejar la maleta como máximo 24 horas, y solo abren mientras está abierta la estación, así que no sirven para recogerlas de madrugada.' },
        { tipo: 'tabla', texto: 'Dónde están las taquillas dentro de cada estación, según Portugal Luggage', columnas: ['Estación', 'Dónde están', 'Te viene bien si…'], filas: [
          ['Rossio', 'En la planta de los andenes, junto a las taquillas de billetes y al lado del hostel', 'Vas a Sintra o te mueves por la Baixa y el Chiado'],
          ['Cais do Sodré', 'En el pasillo que sale a la calle por el lado del río', 'Vas a Belém o Cascais, o cruzas en barco a Cacilhas'],
          ['Oriente', 'En una sala de consigna en la planta -1, junto a la comisaría de la PSP', 'Llegas o te vas en tren de largo recorrido o en autobús, o vas al aeropuerto'],
          ['Sete Rios', 'Cerca de la taquilla de billetes y en la planta -1, junto al Lidl', 'Viajas con Rede Expressos, cuya terminal está al lado'],
        ] },
        { tipo: 'parrafo', texto: 'Portugal Luggage no publica precios en su web, y los que circulan por internet no coinciden: entre 3 y 9 € al día, según quién lo cuente y el tamaño. Pagas lo que marque la máquina.' },
        { tipo: 'subseccion', texto: 'Qué cabe en cada tamaño' },
        { tipo: 'tabla', texto: 'Medidas interiores de las taquillas de Lisboa publicadas por Portugal Luggage (ancho × alto × fondo)', columnas: ['Tamaño', 'Medidas', 'Qué cabe, por medidas'], filas: [
          ['Pequeña', '34 × 43,3 × 79,8 cm', 'Una maleta de cabina de 55 × 40 × 20 cm, tumbada hacia el fondo'],
          ['Mediana', '34 × 58,8 × 79,8 cm', 'Una maleta grande de facturar de unos 75 cm, tumbada y justa'],
          ['Grande', '51,2 × 89,7 × 79,8 cm', 'Dos maletas de cabina, una al lado de la otra'],
        ] },
        { tipo: 'parrafo', texto: 'Las ruedas y las asas también ocupan: si tu maleta va justa en las medidas, cuenta con la talla siguiente.' },
        { tipo: 'aviso', texto: 'Portugal Luggage también menciona una taquilla en Santa Apolónia, pero CP no incluye esa estación en su lista. Si llegas allí, no cuentes con ella sin comprobarlo.' },

        { tipo: 'subtitulo', texto: 'Taquillas del aeropuerto' },
        { tipo: 'parrafo', texto: 'Están fuera del edificio de la Terminal 1, en la planta de Salidas, antes del control de seguridad. Hay 234, abren las 24 horas y puedes dejar la maleta hasta 72 horas. Al cerrar pagas el mínimo de tres horas, y lo que pase de ahí lo pagas al recogerla.' },
        { tipo: 'tabla', texto: 'Lo que pagas en total por taquilla: el mínimo de 3 horas más el suplemento que publica ANA', columnas: ['Tamaño (cm)', 'Hasta 3 h', 'Hasta 24 h', 'Hasta 48 h', 'Hasta 72 h'], filas: [
          ['S · 36 × 48 × 88', '3,60 €', '12 €', '18 €', '46,80 €'],
          ['M · 36 × 65 × 88', '6 €', '16,80 €', '25,20 €', '51,60 €'],
          ['L · 36 × 99 × 88', '9,60 €', '26,40 €', '40,80 €', '67,20 €'],
          ['XL · 72 × 99 × 88', '14,40 €', '38,40 €', '55,20 €', '81,60 €'],
        ] },
        { tipo: 'parrafo', texto: 'Dos cosas que no se ven en la tabla. En las taquillas S y M, guardar la maleta 72 horas cuesta más del doble que guardarla 48. Y si abres la taquilla antes de tiempo para sacar algo, el alquiler se termina y vuelves a pagar desde el principio.' },
        { tipo: 'parrafo', texto: 'Se paga con tarjeta, Apple Pay o Google Pay. No se puede dejar comida perecedera ni objetos de valor, y ANA no responde de robos ni daños. Pasadas las 72 horas se cobra un suplemento de 25,20 € al día.' },
        { tipo: 'parrafo', texto: 'Si tu vuelo sale de la Terminal 2, las taquillas te quedan en la Terminal 1: recoge las maletas y coge el autobús gratuito entre terminales, que pasa cada 12 minutos.' },
        { tipo: 'subseccion', texto: 'Si tu vuelo sale por la noche' },
        { tipo: 'parrafo', texto: 'Tienes dos formas de hacerlo. La primera: al dejar el alojamiento, vas en metro al aeropuerto, guardas las maletas y vuelves al centro. Son dos viajes de metro más, 1,72 € cada uno con zapping, y por la noche ya no tienes que pasar a recogerlas. La segunda: si tu alojamiento queda lejos de la línea Roja, déjalas en la estación de tren más cercana y recógelas de camino al aeropuerto antes de que cierre.' },
        { tipo: 'enlace', texto: 'Metro, taxi o Uber entre el aeropuerto y el centro, con los transbordos.', href: '/blog/aeropuerto-lisboa-al-centro', label: 'Del aeropuerto de Lisboa al centro' },

        { tipo: 'subtitulo', texto: 'Otras taquillas cerca de Rossio' },
        { tipo: 'parrafo', texto: 'En la estación de metro de Rossio y en el aparcamiento subterráneo de la Praça da Figueira (planta -1, abierto las 24 horas) hay taquillas de City Lockers que no hace falta reservar. Los precios que se publican vienen de webs de consigna: según la comparativa de LUGGit de noviembre de 2026, la pequeña cuesta 6 € hasta 12 horas y 7,50 € hasta 24, la mediana 9 € y la grande 11,50 € al día.' },
        { tipo: 'parrafo', texto: 'Las del metro tienen una ventaja si después vas al aeropuerto: estás en una estación de la línea Verde, y de ahí al aeropuerto solo hay un cambio, a la Roja en Alameda.' },

        { tipo: 'subtitulo', texto: 'Consignas en tiendas y hoteles' },
        { tipo: 'parrafo', texto: 'Stasher, Bounce, Radical Storage, Nannybag o LuggageHero tienen cientos de puntos en Lisboa: tiendas, cafés y hoteles que te guardan la maleta si reservas por la app. Anuncian precios desde 1,49 o 1,95 € por maleta y día, pero alguna suma una tarifa por maleta al reservar. Antes de elegir, mira tres cosas: el precio final por todas tus maletas, a qué hora cierra ese punto y las opiniones más recientes.' },

        { tipo: 'subtitulo', texto: 'Servicios que recogen y entregan las maletas' },
        { tipo: 'parrafo', texto: 'La otra forma es que alguien recoja las maletas donde estés y te las lleve después al aeropuerto, a otro alojamiento o a la terminal de cruceros. En Lisboa lo hace, por ejemplo, LUGGit: un conductor se las lleva precintadas y las sigues en la app. Anuncia precios desde 2 € por maleta, pero el total depende del recorrido, de las horas y de cuántas lleves, así que míralo antes de pagar. Incluye un seguro de 500 € por maleta.' },
        { tipo: 'parrafo', texto: 'Compensa sobre todo cuando tu última parada no es donde dejaste las maletas: un vuelo de noche después de pasar el día en Belém, o un cambio de hotel a media estancia.' },

        { tipo: 'subtitulo', texto: 'Antes de cerrar la taquilla' },
        { tipo: 'lista', items: [
          'Saca el pasaporte o el DNI, la medicación y el cargador del móvil.',
          'Haz una foto del número de taquilla y del código o el recibo.',
          'Si vas a volver tarde a una estación, mira a qué hora cierra.',
          'En el aeropuerto, no abras la taquilla para sacar algo: el alquiler se termina.',
        ] },
        { tipo: 'enlace', texto: 'Si el día de Sintra coincide con el de las maletas, sales de Rossio.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
        { tipo: 'enlace', texto: 'Cómo orientarte en una estación con metro, trenes y autobuses.', href: '/blog/estacion-oriente-lisboa', label: 'Estación de Oriente' },
        { tipo: 'aviso', texto: 'Datos de CP, ANA y Portugal Luggage consultados el 5 de diciembre de 2026. Los precios de las taquillas de tren y de City Lockers no son oficiales.' },
      ],
    },
    fotos: {
      'taquillas-del-aeropuerto': {
        src: '/images/commons/aeropuerto-lisboa-terminal-1-wikimedia.webp',
        alt: 'Fachada de la Terminal 1 del aeropuerto de Lisboa al atardecer, con viajeros cruzando con maletas de ruedas',
      },
    },
    essentials: {
      type: 'practical',
      sourceBlocks: [],
      rows: [
        { label: 'Estaciones de tren', value: 'Rossio, Cais do Sodré, Oriente y Sete Rios. Máximo 24 horas, con el horario de la estación.' },
        { label: 'Aeropuerto', value: 'Fuera de la Terminal 1, en Salidas. Abierto 24 horas, hasta 72 horas, desde 3,60 €.' },
        { label: 'Vuelo de noche', value: 'Deja las maletas en el aeropuerto por la mañana o junto al metro que te lleva allí.' },
        { label: 'Gratis', value: 'Pregunta primero en el alojamiento.' },
        { label: 'No las dejes', value: 'Con el pasaporte o el DNI, la medicación o el cargador dentro.' },
      ],
    },
    pendiente: [
      'Fotografiar la tabla de precios de Portugal Luggage en Rossio, Cais do Sodré, Oriente y Sete Rios, y anotar los medios de pago (¿solo monedas?).',
      'Horario de apertura y cierre de cada una de esas cuatro estaciones.',
      'Comprobar si hay taquillas en Santa Apolónia y en la terminal de autobuses de Sete Rios (Rede Expressos).',
      'City Lockers en el metro de Rossio y en la Praça da Figueira: precio, pago, horario y plazo máximo, con foto.',
      'Taquillas del aeropuerto: foto de la zona y de la tabla de precios, y si suelen estar llenas a mediodía.',
      'Minutos a pie desde cada taquilla al andén o a la salida del metro.',
      'LUGGit: no poner enlace de afiliado, descuento ni código hasta que la colaboración esté confirmada por escrito. Si se confirma, un único bloque en «Servicios que recogen y entregan las maletas», con el aviso de afiliado.',
      'Fotos: la portada (andenes de Rossio, 2012) y la del aeropuerto (Terminal 1, 2014) son de Wikimedia Commons. Faltan fotos propias de las taquillas y de sus tablas de precios, que no existen en Commons.',
    ],
  },
};

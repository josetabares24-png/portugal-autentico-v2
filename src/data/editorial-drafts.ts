import type { Article, SectionPhoto } from '@/components/blog/article-types';
import type { EditorialPilot } from '@/data/editorial-pilot';

/**
 * Borradores editoriales que se revisan en /borradores/<slug> (solo Preview,
 * noindex, fuera del sitemap). Usan el mismo tipo `Article` que el blog para
 * que publicar sea mover el objeto a `articles` en /blog/[slug] y añadirlo a
 * `blogPosts`, sin reescribir nada.
 *
 * Lo que falta comprobar en persona vive en el registro editorial interno
 * (brain/content/2026-12-05-REGISTRO-VERIFICACION-PARKING-MALETAS.md), no aquí.
 *
 * Voz: BLOG-HUMANO-AUTOPROMPT. La única frase en primera persona es una que
 * José dio (VOZ-JOSE, 9/10/2026): «Yo me muevo en metro con la Navegante».
 */
export type EditorialDraft = {
  article: Article;
  essentials: EditorialPilot;
  /** Fotos dentro del texto, por id del subtítulo (mismo formato que `sectionPhotos` del blog). */
  fotos?: Record<string, SectionPhoto>;
};

const VERIFICADO = 'Verificado el 5 de diciembre de 2026';

export const EDITORIAL_DRAFTS: Record<string, EditorialDraft> = {
  'donde-aparcar-en-lisboa': {
    article: {
      titulo: 'Dónde aparcar en Lisboa: parkings baratos y zonas gratuitas',
      descripcion: 'Dónde dejar el coche en Lisboa: aparcamientos municipales junto al metro con máximo diario de 2,60 €, los del centro abiertos día y noche, lo que cuesta la calle con las tarifas de EMEL de 2026 y los barrios donde no se entra en coche.',
      subtitulo: 'Junto al metro, en el centro o en la calle, con las tarifas de EMEL de 2026 y lo que cambia si vienes desde España.',
      seoTitle: 'Dónde aparcar en Lisboa: parkings baratos y tarifas 2026',
      metaDescription: 'Parkings baratos en Lisboa desde 2,60 € de máximo diario, opciones 24 horas, zonas gratuitas, tarifas de EMEL y dónde aparcar en Belém.',
      imagen: '/images/lisboa-originales/baixa-coches-senal-aparcamiento.webp',
      imageAlt: 'Una calle de la Baixa con coches circulando y, a la izquierda, el cartel azul de un aparcamiento',
      categoria: 'Transporte',
      fecha: '6 Dic 2026',
      fechaActualizacion: VERIFICADO,
      dateModified: '2026-12-06',
      minutos: 7,
      links: [
        { href: '/blog/metro-lisboa-guia', label: 'Guía del Metro de Lisboa' },
        { href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa' },
        { href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal: tren, bus o coche' },
        { href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
        { href: '/blog/presupuesto-viajar-lisboa', label: 'Presupuesto para viajar a Lisboa' },
      ],
      fuentes: [
        { label: 'Metro de Lisboa: tarifas de 2026', href: 'https://www.metrolisboa.pt/2025/12/19/novas-tarifas-2026/' },
        { label: 'EMEL: tarifas de la calle, billete diario y medios de pago', href: 'https://www.emel.pt/pt/onde-estacionar/via-publica/tarifarios/' },
        { label: 'EMEL: aparcamiento Campo Grande', href: 'https://www.emel.pt/pt/parques/campo-grande/' },
        { label: 'EMEL: aparcamiento Universidade', href: 'https://www.emel.pt/pt/parques/universidade/' },
        { label: 'EMEL: aparcamiento Calçada do Combro', href: 'https://www.emel.pt/pt/parques/calcada-do-combro/' },
        { label: 'EMEL: aparcamiento Chão do Loureiro', href: 'https://www.emel.pt/pt/parques/chao-do-loureiro/' },
        { label: 'EMEL: aparcamiento Campo das Cebolas', href: 'https://www.emel.pt/pt/parques/campo-das-cebolas/' },
        { label: 'Telpark: aparcamiento de la estación de Oriente (plazas, horario, precio, altura máxima y pago)', href: 'https://www.telpark.com/en/cities/lisbon/estacao-ferroviaria-gare-oriente-car-park' },
        { label: 'EMEL: aparcamiento de Belém (horario, plazas y tarifas)', href: 'https://www.emel.pt/pt/parques/belem/' },
        { label: 'EMEL (enero de 2025): zona roja junto a la Torre de Belém', href: 'https://www.emel.pt/pt/noticias/alteracao-tarifario-junto-a-torre-de-belem-20012025/' },
        { label: 'EMEL: Parques Navegante', href: 'https://www.emel.pt/pt/onde-estacionar/parques/parques-navegante/' },
        { label: 'EMEL: barrios históricos de acceso restringido', href: 'https://www.emel.pt/pt/onde-estacionar/zonas-de-acesso-condicionado/bairros-historicos/' },
        { label: 'Reglamento de aparcamiento de Lisboa, Boletín Municipal de 30/12/2020 (ZAAC y autorizaciones, PDF)', href: 'https://www.emel.pt/fotos/legislacao/bm_5%C2%BAsupl_regulamento_emel_e_anexos_30_12_2020_5860625706018458d6913f.pdf' },
        { label: 'EMEL: preguntas frecuentes y teléfono de atención (PDF)', href: 'https://emel.pt/fotos/editor2/perguntas_frequentes_10122024.pdf' },
        { label: 'Renascença/Lusa (22/7/2026): aprobada la subida de tarifas de EMEL', href: 'https://rr.pt/noticia/pais/2026/07/22/aprovado-aumento-do-preco-do-estacionamento-em-lisboa-psd-e-ps-trocam-acusacoes/479257/' },
        { label: 'SAPO 24: tarifas nuevas por color y barrios de cada zona', href: 'https://24noticias.sapo.pt/atualidade/artigos/estacionamento-em-lisboa-pode-ficar-mais-caro-nao-acontece-desde-2011' },
        { label: '4gnews: tiempo máximo de aparcamiento por color', href: 'https://4gnews.pt/parquimetros-o-mapa-de-cores-e-precos-em-lisboa/' },
        { label: 'Código da Estrada: artículo 71, multas', href: 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-150903555' },
        { label: 'EMEL: tasas oficiales de bloqueo y retirada', href: 'https://www.emel.pt/pt/faq/index.php?id=12' },
        { label: 'Câmara de Lisboa: zona de emisiones reducidas y excepciones', href: 'https://servicos.lisboa.pt/pedidos/detalhe/zona-de-emissoes-reduzidas-zer' },
        { label: 'Time Out Lisboa: los dos ascensores gratuitos entre la Baixa y el Castelo', href: 'https://www.timeout.pt/lisboa/pt/noticias/o-elevador-gratuito-entre-a-baixa-e-o-castelo-ja-reabriu-061520' },
        { label: 'Lisboa para Pessoas: ascensor gratuito entre Campo das Cebolas y la Sé', href: 'https://lisboaparapessoas.pt/en/?p=8104' },
        { label: 'Visit Lisboa: EMEL y el aparcamiento de Chão do Loureiro', href: 'https://www.visitlisboa.com/pt-pt/locais/emel' },
        { label: 'Diário de Notícias (18/12/2025): aparcamiento gratis y lanzaderas en Navidad', href: 'https://www.dn.pt/local-geral/estacionamentos-gratuitos-e-chiado-sem-carros-ao-fim-de-semana-na-poca-festiva' },
        { label: 'EMEL (diciembre de 2025): «Deixe o carro para trás e festeje o Natal», parques y lanzaderas', href: 'https://www.emel.pt/pt/noticias/deixe-o-carro-para-tras-e-festeje-o-natal-com-estacionamento-e-transporte-gratuitos/' },
        { label: 'Echo Boomer (28/11/2026): aparcamiento gratis en los siete Parques Navegante la noche del 29 de noviembre', href: 'https://echoboomer.pt/?p=324373' },
        { label: 'Postal do Algarve, con datos del ACP: los puentes del Tajo solo cobran de sur a norte', href: 'https://postal.pt/auto/esta-e-a-portagem-mais-cara-de-portugal-e-o-preco-para-os-veiculos-de-classe-1-e-ligeiramente-superior-a-2e/' },
      ],
      contenido: [
        { tipo: 'parrafo', texto: 'Depende de cuánto tiempo vayas a dejar el coche. Para varios días, lo más barato que abre día y noche es el aparcamiento cubierto de la estación de Oriente: 7 € al día como máximo, con el metro al lado. Para un día entre semana, Campo Grande: 2,60 €, y la línea Verde te deja en la Baixa sin transbordos. Si quieres el coche cerca del alojamiento, los tres aparcamientos de EMEL del centro abren día y noche y cuestan de 13,05 a 25 € al día. Lo que peor sale es la calle del centro: cara y con 2 horas como máximo.' },

        { tipo: 'subtitulo', texto: 'Dónde aparcar barato cerca del metro' },
        { tipo: 'parrafo', texto: 'EMEL, la empresa municipal de aparcamiento, tiene dos aparcamientos al aire libre en la zona universitaria: Campo Grande, con 196 plazas frente al edificio Caleidoscópio, y Universidade, en la mediana de la avenida Professor Gama Pinto. La primera hora cuesta 1,10 €. A las cuatro horas alcanzas el máximo diario publicado: 2,60 €.' },
        { tipo: 'tabla', texto: 'Aparcamientos de EMEL junto al metro', columnas: ['Aparcamiento', 'Metro', 'Cuándo se paga', 'Máximo diario'], filas: [
          ['Campo Grande', 'Campo Grande (líneas Amarilla y Verde)', 'De lunes a viernes, de 7:00 a 24:00. Sábado y domingo, gratis', '2,60 €'],
          ['Universidade', 'Cidade Universitária (línea Amarilla)', 'De lunes a viernes, de 7:00 a 24:00, y el sábado de 8:00 a 14:00. Domingo, gratis', '2,60 €'],
        ] },
        { tipo: 'parrafo', texto: 'Yo me muevo en metro con la Navegante. Desde Campo Grande, la línea Verde va directa a Rossio, Baixa-Chiado y Cais do Sodré, sin transbordos.' },
        { tipo: 'aviso', texto: 'EMEL no aclara si en estos dos aparcamientos, que son al aire libre, se puede dejar el coche varias noches seguidas. Lee el cartel de la entrada antes de irte.' },
        { tipo: 'parrafo', texto: 'Para varios días, la mejor opción junto al metro es el aparcamiento cubierto de la estación de Oriente, que gestiona Telpark y abre las 24 horas. Según su ficha, la primera hora cuesta 1,40 € y el día, como máximo, 7 €. Tiene 750 plazas y una altura máxima de 1,90 m, así que una furgoneta alta o una autocaravana no cabe. La ficha solo menciona pago en efectivo o con Via Verde: lleva efectivo. Teléfono: 925 003 158.' },
        { tipo: 'parrafo', texto: 'Desde Oriente, la línea Roja va directa al aeropuerto, y al centro se llega con un cambio a la Verde en Alameda.' },
        { tipo: 'parrafo', texto: 'Campo Grande y Universidade son al aire libre y solo cobran en su horario. Los cubiertos, como el de Oriente o los del centro, abren día y noche y cobran por día.' },
        { tipo: 'enlace', texto: 'Las cuatro líneas, los horarios y cómo hacer transbordo.', href: '/blog/metro-lisboa-guia', label: 'Guía del Metro de Lisboa' },

        { tipo: 'subtitulo', texto: 'En el centro, abiertos día y noche' },
        { tipo: 'parrafo', texto: 'Si prefieres el coche cerca, EMEL tiene tres aparcamientos cubiertos en el centro histórico, y no cierran nunca.' },
        { tipo: 'tabla', texto: 'Aparcamientos de EMEL en el centro', columnas: ['Aparcamiento', 'Para ir a', 'Plazas', '1 hora', 'Máximo diario'], filas: [
          ['Calçada do Combro', 'Bairro Alto, Chiado y Bica', '240', '1,45 €', '13,05 €'],
          ['Chão do Loureiro', 'Baixa, Mouraria y el Castelo', '192', '1,45 €', '20 €'],
          ['Campo das Cebolas', 'Alfama, la Sé y la Baixa junto al río', '205', '1,50 €', '25 €'],
        ] },
        { tipo: 'parrafo', texto: 'Dos de ellos te ahorran cuestas. El edificio de Chão do Loureiro, donde está el aparcamiento, tiene también un supermercado y un ascensor público y gratuito que sube a la Costa do Castelo. Y desde Campo das Cebolas sale el ascensor de la Sé, también gratis, que te deja junto a la catedral.' },
        { tipo: 'parrafo', texto: 'Los tres tienen plazas con cargador para coche eléctrico: 6 en Calçada do Combro, 8 en Chão do Loureiro y 10 en Campo das Cebolas. EMEL no publica la altura máxima de ninguno: si vas en furgoneta, pregúntalo antes en el 211 163 060.' },

        { tipo: 'subtitulo', texto: 'Para visitar Belém' },
        { tipo: 'parrafo', texto: 'EMEL tiene un aparcamiento al aire libre en la Rua de Belém, delante de los Pastéis de Belém: 76 plazas, abierto de 8:00 a 2:00. Las dos primeras horas cuestan 1 € cada una; después sube rápido: 3,80 € por tres horas, 5,60 € por cuatro y hasta 30,80 € al día. Sirve para una mañana, no para dejar el coche todo el día.' },
        { tipo: 'parrafo', texto: 'Junto a la Torre de Belém la calle es zona roja desde enero de 2025: se paga de lunes a viernes de 9:00 a 19:00 y los sábados de 9:00 a 13:00, con dos horas como máximo. Si ya tienes el coche aparcado en otra parte, no lo muevas: el tren de la línea de Cascais sale de Cais do Sodré y para en Belém.' },

        { tipo: 'subtitulo', texto: 'Dónde aparcar en Lisboa varios días' },
        { tipo: 'parrafo', texto: 'EMEL y Telpark publican un máximo diario, pero no dicen si ese día son 24 horas seguidas o va de medianoche a medianoche. Si entras a las seis de la tarde y sales a las diez del día siguiente, son 16 horas, pero dos fechas. La tabla supone 24 horas seguidas; si cuentan por fecha, puede salirte un día más. Para salir de dudas, pregúntalo en la caja al entrar o llama a EMEL (211 163 060, de lunes a viernes de 8:00 a 20:00 y los sábados de 9:00 a 15:00).' },
        { tipo: 'tabla', texto: 'Lo que cuesta dejar el coche varios días, con el máximo diario publicado y suponiendo que cubre 24 horas', columnas: ['Aparcamiento', '1 día', '2 días', '3 días'], filas: [
          ['Oriente (Telpark)', '7 €', '14 €', '21 €'],
          ['Calçada do Combro', '13,05 €', '26,10 €', '39,15 €'],
          ['Chão do Loureiro', '20 €', '40 €', '60 €'],
          ['Campo das Cebolas', '25 €', '50 €', '75 €'],
        ] },
        { tipo: 'parrafo', texto: 'Si el máximo diario cubre 24 horas consecutivas, tres días serían 21 € en Oriente y 75 € en Campo das Cebolas. Con esa diferencia estimada de 54 €, dos personas pagan de sobra el metro: con zapping cada viaje cuesta 1,72 €, y el billete de 24 horas de metro y autobús, 7,25 € por persona. Campo Grande sería aún más barato (2,60 € el día laborable), pero EMEL no aclara si se puede dejar el coche de noche.' },
        { tipo: 'enlace', texto: 'Qué tarjeta comprar y cuándo compensa el billete de 24 horas.', href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa' },

        { tipo: 'subtitulo', texto: 'Aparcar en la calle' },
        { tipo: 'parrafo', texto: 'El color de la zona marca cuánto pagas por hora y cuánto tiempo puedes quedarte. En julio de 2026 la Câmara aprobó la primera subida en unos 15 años, y EMEL la va aplicando desde el 4 de agosto: todavía puedes encontrar algún parquímetro con la tarifa antigua.' },
        { tipo: 'tabla', texto: 'Tarifas de EMEL en la calle desde agosto de 2026', columnas: ['Zona', 'Precio por hora', 'Antes', 'Tiempo máximo'], filas: [
          ['Verde', '0,85 €', '0,80 €', '4 horas'],
          ['Amarilla', '1,25 €', '1,20 €', '4 horas'],
          ['Roja', '1,70 €', '1,60 €', '2 horas'],
          ['Marrón', '2,10 €', '2,00 €', '2 horas'],
        ] },
        { tipo: 'parrafo', texto: 'Roja y marrón son las zonas del centro con más demanda: la Baixa, el Chiado, Cais do Sodré, el Príncipe Real, la Avenida da Liberdade, las Avenidas Novas o la Almirante Reis. En Campo de Ourique, Arroios, Estrela o el Parque das Nações la hora sale más barata.' },
        { tipo: 'parrafo', texto: 'Algunas calles de zona verde y amarilla tienen billete diario: 2,15 € y 3,15 €, de lunes a viernes de 9:00 a 19:00, y solo donde lo indica una señal. En roja y marrón no existe.' },
        { tipo: 'parrafo', texto: 'El horario de pago cambia de una calle a otra y viene en el parquímetro. Mira también la señal: hay plazas que, fuera de ese horario, son solo para residentes.' },
        { tipo: 'subseccion', texto: 'Cómo pagar' },
        { tipo: 'parrafo', texto: 'En el parquímetro, en efectivo o con MB Way, o con una app: ePark, que es la de EMEL, Via Verde Estacionar, Telpark, EasyPark o paySimplex. Telpark y EasyPark son las mismas que se usan en España, así que si ya tienes una, te sirve aquí. Revisa la matrícula antes de confirmar: en 2026 hay conductores que pagaron con un número mal puesto y les bloquearon la rueda igual.' },
        { tipo: 'subseccion', texto: 'Qué pasa si no pagas' },
        { tipo: 'parrafo', texto: 'Aparcar sin pagar o superar el tiempo permitido puede costarte una multa de 30 a 150 €, según el artículo 71 del Código da Estrada. Si te bloquean un turismo, EMEL publica una tasa de 87 € desde el 1 de marzo de 2026. Si el parquímetro no funciona, busca otra máquina o usa una aplicación autorizada.' },

        { tipo: 'subtitulo', texto: 'Dónde se puede aparcar gratis' },
        { tipo: 'parrafo', texto: 'En el centro, entre semana y en horario de pago, no cuentes con ello. Fuera de las zonas reguladas por EMEL puede haber aparcamiento gratuito, pero también otras restricciones o aparcamientos de pago. Que no veas un parquímetro no quiere decir que sea gratis: compruébalo en ePark o en la web de EMEL.' },
        { tipo: 'lista', items: [
          'Campo Grande, el sábado y el domingo.',
          'Universidade, el domingo y el sábado desde las 14:00.',
          'Los Parques Navegante son gratis de 7:30 a 21:00, pero no para quien viene de visita. EMEL tiene siete: en cuatro (Ameixoeira, Avenida de Pádua, Colégio Militar y Condes de Carnide) hace falta un pase de transporte registrado en el aparcamiento, y la Navegante ocasional, con zapping o con el billete de 24 horas, no lo lleva; los otros tres (Azinhaga da Cidade, Telheiras Nascente y Telheiras Poente) son solo para vecinos del Lumiar y Santa Clara.',
        ] },
        { tipo: 'aviso', texto: 'En Navidad, la Câmara suele dejar gratis algunos aparcamientos de EMEL con lanzadera hasta la Baixa: en 2025 fueron Campo Grande, Universidade, Alcântara y Avenida de Pádua, seis días de diciembre anunciados el día 18. En 2026, a 5 de diciembre, lo único anunciado que hemos encontrado es aparcamiento gratis la noche del 29 de noviembre en los siete Parques Navegante, por el encendido de las luces. Si viajas en diciembre, mira la web de EMEL unos días antes.' },

        { tipo: 'subtitulo', texto: 'Barrios donde no se entra en coche' },
        { tipo: 'parrafo', texto: 'Alfama, el Castelo, el Bairro Alto y Santa Catarina con la Bica tienen el acceso restringido. En las entradas hay bolardos que EMEL controla a distancia las 24 horas, y solo pasan residentes, comercios y vehículos autorizados. Si el GPS te mete por ahí, busca otra ruta.' },
        { tipo: 'parrafo', texto: 'Si duermes dentro de una de estas zonas, escribe al alojamiento antes de llegar y pregúntale cómo hacerlo con las maletas. El reglamento permite autorizar entradas puntuales, pero se tramitan antes con EMEL: delante del bolardo ya es tarde. Como regla general, la permanencia se limita a 4 horas diarias, con las excepciones previstas en el reglamento. Los aparcamientos más cercanos son Campo das Cebolas para Alfama, Chão do Loureiro para el Castelo y Calçada do Combro para el Bairro Alto y la Bica. El último tramo, a pie.' },
        { tipo: 'parrafo', texto: 'La Baixa y la Avenida da Liberdade son, además, zona de bajas emisiones: los días laborables, de 7:00 a 21:00, se restringe la circulación de vehículos anteriores al año 2000; en la zona exterior, a los anteriores a 1996. Hay excepciones previstas por el Ayuntamiento.' },
        { tipo: 'enlace', texto: 'Cómo es Alfama y cómo recorrerla a pie.', href: '/blog/alfama-historia-guia', label: 'Alfama: historia y qué ver' },

        { tipo: 'subtitulo', texto: 'Si vienes en coche desde España' },
        { tipo: 'lista', items: [
          'Los dos puentes sobre el Tajo, el 25 de Abril y el Vasco da Gama, solo cobran peaje en dirección a Lisboa.',
          'Entrando por el Vasco da Gama llegas al lado de Oriente, cuyo aparcamiento cubierto abre las 24 horas y cobra como máximo 7 € al día.',
          'Si viajas en autocaravana: el reglamento de EMEL la excluye de las plazas de pago de la calle (artículo 7) y en el aparcamiento de Oriente no cabe, porque la altura máxima es de 1,90 m.',
          'Si alquilas coche para recorrer Portugal, recógelo el día que salgas de Lisboa. Dentro de la ciudad no lo vas a necesitar.',
          'Pregunta al alojamiento si tiene garaje, cuánto cobra y si tu coche cabe por la entrada.',
        ] },
        { tipo: 'enlace', texto: 'Tren, autobús o coche: cuándo compensa cada uno fuera de Lisboa.', href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal' },
        { tipo: 'enlace', texto: 'Si todavía no has reservado, elige la zona pensando también en el coche.', href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
        { tipo: 'nota', texto: 'Tarifas de EMEL consultadas el 5 y 6 de diciembre de 2026. La actualización de tarifas de calle es progresiva: comprueba el precio vigente en el parquímetro o la app.' },
      ],
    },
    fotos: {
      'si-vienes-en-coche-desde-espana': {
        src: '/images/reserva/img_1424.jpg',
        alt: 'El Parque das Nações y el Tajo desde el teleférico, con el puente Vasco da Gama al fondo, a la derecha',
        position: '100% 50%',
      },
    },
    essentials: {
      type: 'transport',
      sourceBlocks: [],
      rows: [
        { label: 'Junto al metro', value: 'Campo Grande y Universidade: 2,60 € al día entre semana. Para varios días, Oriente (Telpark): 7 € al día como máximo, abierto 24 horas.' },
        { label: 'En el centro', value: 'Calçada do Combro, Chão do Loureiro y Campo das Cebolas: abiertos día y noche, con máximos diarios de 13,05 a 25 €.' },
        { label: 'En la calle', value: 'De 0,85 a 2,10 € la hora según el color de la zona, con 2 o 4 horas como máximo.' },
        { label: 'Cómo pagar', value: 'Parquímetro o app: ePark, Telpark, EasyPark, Via Verde Estacionar o paySimplex.' },
        { label: 'Bajas emisiones', value: 'Baixa y Avenida da Liberdade: restricciones para vehículos anteriores a 2000, laborables de 7:00 a 21:00, con excepciones.' },
        { label: 'Multa', value: 'De 30 a 150 € por no pagar; si te bloquean la rueda, se suma la tasa.' },
      ],
    },
  },

  'donde-dejar-maletas-lisboa': {
    article: {
      titulo: 'Dónde dejar las maletas en Lisboa',
      descripcion: 'Dónde guardar el equipaje en Lisboa antes del check-in o después del check-out: taquillas de tren en Rossio, Cais do Sodré, Oriente y Sete Rios, las del aeropuerto con sus precios, consignas en tiendas y servicios que recogen las maletas.',
      subtitulo: 'Taquillas de tren, del aeropuerto y consignas: qué abre de noche, cuánto tiempo puedes dejarlas y qué cabe en cada una.',
      seoTitle: 'Dónde dejar las maletas en Lisboa: consignas y precios',
      metaDescription: 'Consignas en Rossio, Oriente y el aeropuerto de Lisboa. Compara precios, horarios y tamaños de taquillas, y opciones para guardar maletas varios días.',
      imagen: '/images/commons/rossio-andenes-ingolfbln-wikimedia.webp',
      imageAlt: 'Andenes de la estación de Rossio, en Lisboa, con un tren de la línea de Sintra y viajeros caminando por el andén',
      categoria: 'Transporte',
      fecha: '6 Dic 2026',
      fechaActualizacion: VERIFICADO,
      dateModified: '2026-12-06',
      minutos: 6,
      links: [
        { href: '/blog/aeropuerto-lisboa-al-centro', label: 'Del aeropuerto de Lisboa al centro' },
        { href: '/blog/estacion-oriente-lisboa', label: 'Estación de Oriente' },
        { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
        { href: '/blog/que-ver-cascais-desde-lisboa', label: 'Cascais desde Lisboa' },
        { href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
      ],
      fuentes: [
        { label: 'ANA: autobús entre terminales', href: 'https://www.aeroportolisboa.pt/pt/lis/acesso-e-estacionamento/chegar-e-sair-do-aeroporto/terminal-2' },
        { label: 'Metro de Lisboa: tarifas de 2026', href: 'https://www.metrolisboa.pt/2025/12/19/novas-tarifas-2026/' },
        { label: 'CP: estaciones con taquillas de equipaje', href: 'https://www.cp.pt/info/en/w/luggage-storage' },
        { label: 'Portugal Luggage: estaciones y medidas de las taquillas', href: 'https://www.portugalluggage.com/sobre' },
        { label: 'Portugal Luggage: dónde están en cada estación de Lisboa', href: 'https://www.portugalluggage.com/lisboa' },
        { label: 'Aeropuerto de Lisboa (ANA): taquillas, medidas y precios', href: 'https://www.aeroportolisboa.pt/pt/lis/servicos-e-compras/servicos-essenciais/cacifos' },
        { label: 'Aeropuerto de Lisboa (ANA): reglamento de las taquillas 2026 (PDF)', href: 'https://www.aeroportolisboa.pt/sites/default/files/2026-06/LIS_RegUtiLockers_2026_PT.pdf' },
        { label: 'LUGGit (julio de 2026): comparativa de consignas en Lisboa', href: 'https://luggit.app/es/blog/luggage-storage-in-lisbon/' },
        { label: 'Stasher: consignas en Lisboa y precios', href: 'https://stasher.com/es/consignas-equipaje/lisboa' },
        { label: 'Bounce: puntos de consigna cerca de Rossio', href: 'https://bounce.com/a/lisbon/lisbon-rossio-station' },
        { label: 'City Lockers: taquillas del metro de Rossio (horario, medidas, pago y contacto)', href: 'https://citylockers.pt/es/locations/rossio-metro-station' },
        { label: 'City Lockers: Praça da Figueira (ubicación y horario)', href: 'https://citylockers.pt/es/locations/figueira-square-rossio' },
        { label: 'City Lockers: Santa Apolónia (horario)', href: 'https://citylockers.pt/es/locations/santa-apolonia-train-station' },
        { label: 'City Lockers: tarifa oficial de Lisboa (PDF)', href: 'https://cdn.prod.website-files.com/6a25a9d1f12a3e844158124c/6a94d6ef2ec0b77e481f5a16_City%20Lockers%20-%20Price%20List%20-%20Lisbon%20Lockers.pdf' },
        { label: 'Portugal Luggage: tabla de precios 2026 (imagen, consultada el 5/12/2026)', href: 'https://www.portugalluggage.com/pre%C3%A7os' },
        { label: 'ANA: deliberación final del tarifario de taquillas (abril de 2026)', href: 'https://www.lisbonairport.pt/sites/default/files/2026-04/Delibera%C3%A7%C3%A3o%20Final%20-%20Outras%20Taxas%20de%20Natureza%20Comercial%20(OTNC)%20-%20Tarif%C3%A1rio%20Cacifos%20ANA.pdf' },
        { label: 'LisbonLisboaPortugal: la terminal de autobuses de Sete Rios', href: 'https://lisbonlisboaportugal.com/lisbon-transport/Sete-Rois-Bus-Station.html' },
      ],
      contenido: [
        { tipo: 'parrafo', texto: 'Puedes dejar las maletas en las estaciones de Rossio, Oriente, Cais do Sodré y Sete Rios, en consignas privadas del centro o en el aeropuerto. Si tu vuelo sale por la noche, pregunta primero si el alojamiento te guarda el equipaje. Cerca de Rossio hay taquillas abiertas las 24 horas en Praça da Figueira. Las del aeropuerto están fuera de la Terminal 1 y también abren día y noche.' },

        { tipo: 'subtitulo', texto: 'Dónde dejarlas según tu plan' },
        { tipo: 'tabla', texto: 'Dónde dejar las maletas según tu plan', columnas: ['Tu plan', 'Dónde', 'Por qué'], filas: [
          ['Llegas por la mañana y entras al alojamiento por la tarde', 'En el alojamiento o en la estación más cercana', 'No cruzas la ciudad dos veces con las maletas'],
          ['Último día y vuelo por la noche', 'Alojamiento o consigna en el centro; aeropuerto si ya estás allí', 'Evitas viajes innecesarios y puedes recoger de camino al vuelo'],
          ['Día en Sintra con las maletas a cuestas', 'Rossio', 'De ahí salen los trenes a Sintra'],
          ['Día en Belém o Cascais con las maletas', 'Cais do Sodré', 'De ahí salen los trenes a Belém y a Cascais'],
          ['Llegas en tren de largo recorrido o en autobús internacional', 'Oriente', 'Tiene taquillas y la línea Roja del metro va directa al aeropuerto'],
          ['Llegas en autobús de Rede Expressos', 'Sete Rios', 'Las taquillas están en la estación de tren, al lado de la terminal de autobuses'],
          ['Dejas Lisboa unos días y vuelves a por las maletas', 'Aeropuerto (hasta 72 horas) o City Lockers (hasta 7 días)', 'Las de CP no pasan de 24 horas'],
          ['Cambias de alojamiento o te vas en crucero', 'Un servicio de recogida y entrega', 'Las maletas van solas al siguiente sitio'],
        ] },

        { tipo: 'subtitulo', texto: 'Taquillas en las estaciones de tren' },
        { tipo: 'parrafo', texto: 'CP indica que hay taquillas en Rossio, Cais do Sodré, Oriente y Sete Rios, además de Cascais. Las gestiona Portugal Luggage. El máximo indicado por CP es de 24 horas y el acceso depende del horario de cada estación. Comprueba la hora de cierre antes de dejar el equipaje.' },
        { tipo: 'tabla', texto: 'Dónde están las taquillas dentro de cada estación, según Portugal Luggage', columnas: ['Estación', 'Dónde están', 'Te viene bien si…'], filas: [
          ['Rossio', 'En la planta de los andenes, junto a las taquillas de billetes y al lado del hostel', 'Vas a Sintra o te mueves por la Baixa y el Chiado'],
          ['Cais do Sodré', 'En el pasillo que sale a la calle por el lado del río', 'Vas a Belém o Cascais, o cruzas en barco a Cacilhas'],
          ['Oriente', 'En una sala de consigna en la planta -1, junto a la comisaría de la PSP', 'Llegas o te vas en tren de largo recorrido o en autobús, o vas al aeropuerto'],
          ['Sete Rios', 'Cerca de la taquilla de billetes y en la planta -1, junto al Lidl', 'Viajas con Rede Expressos, cuya terminal está al lado'],
          ['Santa Apolónia', 'En el vestíbulo principal y en el centro comercial, según Portugal Luggage (CP no la incluye en su lista)', 'Llegas en tren de largo recorrido o te alojas en Alfama'],
        ] },
        { tipo: 'parrafo', texto: 'La tabla de Portugal Luggage separa el primer pago del suplemento. Estos importes son los totales calculados interpretando el suplemento como el correspondiente al tramo final, sin acumular los anteriores. Confirma el importe que muestra la máquina antes de cerrar.' },
        { tipo: 'tabla', texto: 'Lo que pagas en total por taquilla en las estaciones de tren, según la tabla de precios de Portugal Luggage', columnas: ['Tiempo', 'Pequeña', 'Mediana', 'Grande'], filas: [
          ['Hasta 1 hora', '2 €', '2,50 €', '4 €'],
          ['Hasta 3 horas', '4 €', '5 €', '8 €'],
          ['Hasta 6 horas', '6 €', '7,50 €', '12 €'],
          ['Hasta 24 horas', '9,50 €', '11,50 €', '16,50 €'],
        ] },
        { tipo: 'parrafo', texto: 'En la máquina, la grande se llama X-Grande. Portugal Luggage no dice cómo se paga, así que lleva monedas y tarjeta. Su tabla tiene también un precio por cada día más allá de las 24 horas (9,50, 11,50 y 16,50 €), pero CP fija un máximo de 24 horas: si necesitas más, llama antes a Portugal Luggage.' },
        { tipo: 'parrafo', texto: 'No confundas la estación de tren de Rossio, la de la fachada con dos arcos en forma de herradura, con la estación de metro de Rossio, que está bajo la plaza. Las taquillas de CP están en la de tren, en la planta de los andenes; las de City Lockers, dentro de la de metro.' },
        { tipo: 'subseccion', texto: 'Qué cabe en cada tamaño' },
        { tipo: 'tabla', texto: 'Medidas interiores de las taquillas de Lisboa publicadas por Portugal Luggage (ancho × alto × fondo)', columnas: ['Tamaño', 'Medidas', 'Qué cabe, por medidas'], filas: [
          ['Pequeña', '34 × 43,3 × 79,8 cm', 'Una maleta de cabina de 55 × 40 × 20 cm, tumbada hacia el fondo'],
          ['Mediana', '34 × 58,8 × 79,8 cm', 'Una maleta grande de facturar de unos 75 cm, tumbada y justa'],
          ['Grande', '51,2 × 89,7 × 79,8 cm', 'Dos maletas de cabina, una al lado de la otra'],
        ] },
        { tipo: 'parrafo', texto: 'Las ruedas y las asas también ocupan: con una maleta que va justa, coge la talla siguiente.' },
        { tipo: 'parrafo', texto: 'Si pierdes el código de una taquilla de estación, llama a Portugal Luggage, la empresa que las gestiona: +351 917 234 729.' },

        { tipo: 'subtitulo', texto: 'Taquillas del aeropuerto' },
        { tipo: 'parrafo', texto: 'Están fuera del edificio de la Terminal 1, en la planta de Salidas, antes del control de seguridad. Son 234, abren las 24 horas y aguantan hasta 72 horas.' },
        { tipo: 'tabla', texto: 'Lo que pagas en total por taquilla: el mínimo de 3 horas más el suplemento que publica ANA', columnas: ['Tamaño (cm)', 'Hasta 3 h', 'Hasta 24 h', 'Hasta 48 h', 'Hasta 72 h'], filas: [
          ['S · 36 × 48 × 88', '3,60 €', '12 €', '18 €', '46,80 €'],
          ['M · 36 × 65 × 88', '6 €', '16,80 €', '25,20 €', '51,60 €'],
          ['L · 36 × 99 × 88', '9,60 €', '26,40 €', '40,80 €', '67,20 €'],
          ['XL · 72 × 99 × 88', '14,40 €', '38,40 €', '55,20 €', '81,60 €'],
        ] },
        { tipo: 'parrafo', texto: 'Al cerrar pagas el mínimo de 3 horas y, al abrir, un único suplemento según el tiempo que haya pasado: los tramos no se suman entre sí. Por eso en las S y M, 72 horas cuestan más del doble que 48. Y si abres antes de tiempo para sacar algo, el alquiler se acaba y vuelves a pagar desde cero.' },
        { tipo: 'parrafo', texto: 'Se paga con tarjeta, Apple Pay, Google Pay o mediante la aplicación accesible por QR. No dejes objetos de valor ni alimentos perecederos. Consulta las exclusiones de responsabilidad en el reglamento de ANA. El límite es de 72 horas; superarlo genera un cargo adicional diario de 25,20 €.' },
        { tipo: 'parrafo', texto: 'Si pierdes el código de la taquilla del aeropuerto, llama al +351 964 660 007 y acredita que el equipaje es tuyo. Hay también taquillas Surf de 36 × 200 × 88 cm, con las mismas tarifas que las XL.' },
        { tipo: 'parrafo', texto: 'Si vuelas desde la Terminal 2, recoge las maletas en la T1 y cuenta con el traslado. ANA anuncia un autobús gratuito cada 12 minutos, de 3:30 a 00:30. Comprueba el horario si viajas de madrugada.' },
        { tipo: 'subtitulo', texto: 'Si tu vuelo sale por la noche' },
        { tipo: 'parrafo', texto: 'Si vas a pasar el último día en el centro, suele resultar más práctico dejar las maletas allí y recogerlas antes de ir al aeropuerto. Praça da Figueira abre las 24 horas. Si ya estás en el aeropuerto, puedes usar sus taquillas y volver al centro, pero el trayecto de ida y vuelta adicional cuesta 3,44 € por persona con zapping, además del tiempo. Calcula margen suficiente para recoger el equipaje y llegar a facturación o al control de seguridad.' },
        { tipo: 'enlace', texto: 'Metro, taxi o Uber entre el aeropuerto y el centro, con los transbordos.', href: '/blog/aeropuerto-lisboa-al-centro', label: 'Del aeropuerto de Lisboa al centro' },

        { tipo: 'subtitulo', texto: 'Taquillas de City Lockers, también para varios días' },
        { tipo: 'parrafo', texto: 'City Lockers es una empresa privada de taquillas que no hace falta reservar. Tiene taquillas en la estación de metro de Rossio (de 6:30 a 1:00, como el metro), en el aparcamiento subterráneo de la Praça da Figueira (planta -1, entrando por las escaleras del centro de la plaza; abierto las 24 horas), en Martim Moniz, en Santa Apolónia (de 8:00 a 21:00), junto al ascensor da Bica, en el Chiado, en la Rua da Conceição y en Santos.' },
        { tipo: 'parrafo', texto: 'Se paga con tarjeta, monedas o billetes, y puedes dejar las maletas hasta 7 días; para más, hay que escribirles. Es la opción para dejarlas en el centro mientras pasas unos días fuera de Lisboa.' },
        { tipo: 'tabla', texto: 'Precios de City Lockers en Lisboa, de su tarifa oficial. No se suman: pagas el tramo en el que acabes', columnas: ['Tiempo', 'Pequeña (36 × 48 × 78 cm)', 'Mediana (36 × 65 × 78 cm)', 'Grande (36 × 99 × 78 cm)'], filas: [
          ['Hasta 2 horas', '2 €', '2,50 €', '3 €'],
          ['Hasta 12 horas', '6 €', '7 €', '9 €'],
          ['Hasta 24 horas', '7,50 €', '9 €', '11,50 €'],
          ['Cada día, para varios días', '6 €', '7,50 €', '11 €'],
        ] },
        { tipo: 'parrafo', texto: 'Comprueba el primer pago y el importe restante en la pantalla de la taquilla. Si tu maleta no cabe, City Lockers tiene una consigna con personal en la estación de metro de Baixa-Chiado que admite equipaje de cualquier tamaño.' },
        { tipo: 'parrafo', texto: 'Las del metro de Rossio están en la línea Verde. Para ir después al aeropuerto hay un solo cambio, a la Roja en Alameda. Si pierdes el código, City Lockers atiende por teléfono o WhatsApp en el +351 914 101 466.' },

        { tipo: 'subtitulo', texto: 'Cuánto cuesta guardar dos maletas de cabina 8 horas' },
        { tipo: 'parrafo', texto: 'Tomamos dos maletas de cabina de 55 × 40 × 20 cm, incluidas ruedas y asas, durante 8 horas. Una taquilla grande o dos pequeñas son opciones razonables por dimensiones. En el aeropuerto, una M también podría admitirlas colocadas una detrás de otra (80 cm de fondo); comprueba la abertura y el espacio útil antes de pagar. No se garantiza el encaje sin una prueba física.' },
        { tipo: 'tabla', texto: 'Dos maletas de cabina durante 8 horas, con las tarifas oficiales de cada empresa', columnas: ['Dónde', 'Qué taquilla', 'Precio'], filas: [
          ['City Lockers (metro de Rossio o Praça da Figueira)', 'Una grande', '9 €'],
          ['City Lockers', 'Dos pequeñas', '12 €'],
          ['Estación de tren de Rossio (CP)', 'Una grande', '16,50 €'],
          ['Estación de tren de Rossio (CP)', 'Dos pequeñas', '19 €'],
          ['Aeropuerto, Terminal 1', 'Una M (si caben)', '16,80 €'],
          ['Aeropuerto, Terminal 1', 'Dos S', '24 €'],
          ['Aeropuerto, Terminal 1', 'Una L', '26,40 €'],
        ] },
        { tipo: 'parrafo', texto: 'Entre las taquillas de esta tabla, la más económica es una grande de City Lockers: 9 €, casi la mitad que en la estación de tren o que una M del aeropuerto. Los importes del tren salen de la tabla de Portugal Luggage; si la máquina marca otra cosa, vale lo que marque.' },

        { tipo: 'subtitulo', texto: 'Consignas en tiendas y hoteles' },
        { tipo: 'parrafo', texto: 'Stasher, Bounce, Radical Storage, Nannybag y LuggageHero te guardan las maletas en tiendas, cafés y hoteles si reservas por la app. Cobran por maleta: en su web, Stasher anuncia desde 1,49 € por maleta y día, y Bounce, cerca de Rossio, 3,50 €. Para dos maletas, los importes de partida serían 2,98 € y 7 €, respectivamente, antes de posibles tasas o suplementos. Compara el precio final, la hora a la que cierra el punto y las condiciones de cancelación.' },

        { tipo: 'subtitulo', texto: 'Servicios que recogen y entregan las maletas' },
        { tipo: 'parrafo', texto: 'Servicios como LUGGit recogen el equipaje en una dirección y lo entregan en otra. Solicita un presupuesto para tu recorrido y comprueba la cobertura y las condiciones de entrega antes de reservar.' },
        { tipo: 'parrafo', texto: 'Compensa sobre todo cuando no acabas el día donde dejaste las maletas: un vuelo de noche después de pasar el día en Belém, o un cambio de hotel a mitad del viaje.' },

        { tipo: 'subtitulo', texto: 'Antes de cerrar la taquilla' },
        { tipo: 'lista', items: [
          'Saca el pasaporte o el DNI, la medicación y el cargador del móvil.',
          'Haz una foto del número de taquilla y del código o el recibo, y apunta el teléfono de la empresa.',
          'Si vas a volver tarde a una estación, mira a qué hora cierra.',
        ] },
        { tipo: 'enlace', texto: 'El tren a Sintra sale de Rossio, que tiene taquillas en la planta de los andenes.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
        { tipo: 'nota', texto: 'Fuentes de los operadores consultadas el 5 de diciembre de 2026; revisión editorial el 6 de diciembre.' },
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
        { label: 'Taquillas económicas', value: 'Una grande de City Lockers cuesta 9 € hasta 12 horas y puede admitir dos maletas de cabina. Las consignas en comercios pueden salir más baratas; compara el total.' },
        { label: 'Abiertas de noche', value: 'Las del aeropuerto, en Salidas de la Terminal 1, y las de City Lockers en el aparcamiento de la Praça da Figueira. Las de tren cierran con la estación.' },
        { label: 'Más de 24 horas', value: 'Aeropuerto, hasta 72 horas; City Lockers, hasta 7 días.' },
        { label: 'Cómo pagar', value: 'City Lockers: tarjeta, monedas o billetes. Aeropuerto: tarjeta o móvil. Tren: Portugal Luggage no lo publica; lleva monedas por si acaso.' },
        { label: 'Si vuelas desde la T2', value: 'Las taquillas están en la T1; el autobús gratuito a la T2 pasa cada 12 minutos, de 3:30 a 00:30 según ANA.' },
        { label: 'No las dejes', value: 'Con el pasaporte o el DNI, la medicación o el cargador dentro.' },
      ],
    },
  },
};

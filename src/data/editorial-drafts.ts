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
 *
 * Voz: BLOG-HUMANO-AUTOPROMPT. La única frase en primera persona es una que
 * José dio (VOZ-JOSE, 9/10/2026): «Yo me muevo en metro con la Navegante».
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
      titulo: 'Dónde aparcar en Lisboa sin dejarte 25 € al día',
      descripcion: 'Dónde dejar el coche en Lisboa: aparcamientos municipales junto al metro por 2,60 € al día, los del centro abiertos día y noche, lo que cuesta la calle con las tarifas de EMEL de 2026 y los barrios donde no se entra en coche.',
      subtitulo: 'Junto al metro, en el centro o en la calle, con las tarifas de EMEL de 2026 y lo que cambia si vienes desde España.',
      seoTitle: 'Dónde aparcar en Lisboa: parkings baratos y tarifas 2026',
      metaDescription: 'Aparcamientos de EMEL junto al metro desde 2,60 € al día, los del centro por 13 a 25 €, la calle con las tarifas de 2026 y los barrios cerrados al coche.',
      imagen: '/images/lisboa-originales/baixa-coches-senal-aparcamiento.webp',
      imageAlt: 'Una calle de la Baixa con coches circulando y, a la izquierda, el cartel azul de un aparcamiento',
      categoria: 'Transporte',
      fecha: '5 Dic 2026',
      fechaActualizacion: VERIFICADO,
      dateModified: '2026-12-05',
      minutos: 7,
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
        { label: 'Telpark: aparcamiento de la estación de Oriente (plazas, horario, precio, altura máxima)', href: 'https://www.telpark.com/en/cities/lisbon/estacao-ferroviaria-gare-oriente-car-park' },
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
        { label: 'EMEL (diciembre de 2025): «Deixe o carro para trás e festeje o Natal», parques y lanzaderas', href: 'https://www.emel.pt/pt/noticias/deixe-o-carro-para-tras-e-festeje-o-natal-com-estacionamento-e-transporte-gratuitos/' },
        { label: 'Echo Boomer (28/11/2026): aparcamiento gratis en los siete Parques Navegante la noche del 29 de noviembre', href: 'https://echoboomer.pt/?p=324373' },
        { label: 'Postal do Algarve, con datos del ACP: los puentes del Tajo solo cobran de sur a norte', href: 'https://postal.pt/auto/esta-e-a-portagem-mais-cara-de-portugal-e-o-preco-para-os-veiculos-de-classe-1-e-ligeiramente-superior-a-2e/' },
      ],
      contenido: [
        { tipo: 'parrafo', texto: 'Un martes entero en el aparcamiento de Campo Grande, junto al metro, cuesta 2,60 €. En el de Campo das Cebolas, al pie de Alfama, 25 €. Lo más barato, con diferencia, es dejar el coche lejos del centro y no volver a cogerlo hasta que te vayas. Pagar más compensa si llegas con niños, con mucho equipaje o de noche. Lo que peor sale es buscar sitio en la calle del centro: es caro y tiene límite de horas. Y a Alfama, el Castelo, el Bairro Alto y la Bica no se puede entrar sin autorización.' },

        { tipo: 'subtitulo', texto: 'Junto al metro, desde 2,60 € al día' },
        { tipo: 'parrafo', texto: 'EMEL, la empresa municipal de aparcamiento, tiene dos aparcamientos al aire libre en la zona universitaria: Campo Grande, con 196 plazas frente al edificio Caleidoscópio, y Universidade, en la mediana de la avenida Professor Gama Pinto. La primera hora cuesta 1,10 €. A las cuatro horas llegas a 2,60 € y ya no pagas más en todo el día.' },
        { tipo: 'tabla', texto: 'Aparcamientos de EMEL junto al metro', columnas: ['Aparcamiento', 'Metro', 'Cuándo se paga', 'Máximo diario'], filas: [
          ['Campo Grande', 'Campo Grande (líneas Amarilla y Verde)', 'De lunes a viernes, de 7:00 a 24:00. Sábado y domingo, gratis', '2,60 €'],
          ['Universidade', 'Cidade Universitária (línea Amarilla)', 'De lunes a viernes, de 7:00 a 24:00, y el sábado de 8:00 a 14:00. Domingo, gratis', '2,60 €'],
        ] },
        { tipo: 'parrafo', texto: 'Yo me muevo en metro con la Navegante. Desde Campo Grande, la línea Verde va directa a Rossio, Baixa-Chiado y Cais do Sodré, sin transbordos.' },
        { tipo: 'aviso', texto: 'EMEL no aclara si en estos dos aparcamientos, que son al aire libre, se puede dejar el coche varias noches seguidas. Lee el cartel de la entrada antes de irte.' },
        { tipo: 'parrafo', texto: 'Para varios días seguidos hay otra opción junto al metro que sí abre día y noche: el aparcamiento cubierto de la estación de Oriente, que gestiona Telpark. Según su web, la primera hora cuesta 1,40 € y el día, como máximo, 7 €. Tiene 750 plazas y una altura máxima de 1,90 m, así que una furgoneta alta o una autocaravana no cabe. Se paga en efectivo o con Via Verde.' },
        { tipo: 'parrafo', texto: 'Desde Oriente, la línea Roja va directa al aeropuerto, y al centro se llega con un cambio a la Verde en Alameda.' },
        { tipo: 'enlace', texto: 'Las cuatro líneas, los horarios y cómo hacer transbordo.', href: '/blog/metro-lisboa-guia', label: 'Guía del Metro de Lisboa' },

        { tipo: 'subtitulo', texto: 'En el centro, abiertos día y noche' },
        { tipo: 'parrafo', texto: 'Si prefieres el coche cerca, EMEL tiene tres aparcamientos cubiertos en el centro histórico, y no cierran nunca.' },
        { tipo: 'tabla', texto: 'Aparcamientos de EMEL en el centro', columnas: ['Aparcamiento', 'Para ir a', 'Plazas', '1 hora', 'Máximo diario'], filas: [
          ['Calçada do Combro', 'Bairro Alto, Chiado y Bica', '240', '1,45 €', '13,05 €'],
          ['Chão do Loureiro', 'Baixa, Mouraria y el Castelo', '192', '1,45 €', '20 €'],
          ['Campo das Cebolas', 'Alfama, la Sé y la Baixa junto al río', '205', '1,50 €', '25 €'],
        ] },
        { tipo: 'parrafo', texto: 'Dos de ellos te ahorran cuestas. El edificio de Chão do Loureiro, donde está el aparcamiento, tiene también un supermercado y un ascensor público y gratuito que sube a la Costa do Castelo. Y desde Campo das Cebolas sale el ascensor de la Sé, también gratis, que te deja junto a la catedral.' },
        { tipo: 'parrafo', texto: 'Los tres tienen plazas con cargador para coche eléctrico (6 en Calçada do Combro, 8 en Chão do Loureiro y 10 en Campo das Cebolas). EMEL no publica la altura máxima de ninguno: si vas en furgoneta, pregúntalo antes.' },

        { tipo: 'subtitulo', texto: 'Cuánto cuesta dejarlo 24, 48 o 72 horas' },
        { tipo: 'parrafo', texto: 'EMEL publica un máximo diario y no dice si ese día son 24 horas seguidas o de medianoche a medianoche. La diferencia se nota: si entras a las seis de la tarde y sales a las diez del día siguiente, son 16 horas, pero dos días del calendario. Antes de dejarlo varios días, pregúntalo en la caja o llama a EMEL (211 163 060, de lunes a viernes de 8:00 a 20:00 y los sábados de 9:00 a 15:00).' },
        { tipo: 'tabla', texto: 'Estimación con el máximo diario publicado, suponiendo que cubre 24 horas. Si EMEL lo cuenta por día del calendario, puede salir un día más.', columnas: ['Aparcamiento', '24 horas', '48 horas', '72 horas'], filas: [
          ['Campo das Cebolas', '25 €', '50 €', '75 €'],
          ['Chão do Loureiro', '20 €', '40 €', '60 €'],
          ['Calçada do Combro', '13,05 €', '26,10 €', '39,15 €'],
          ['Campo Grande, de lunes a viernes', '2,60 €', '5,20 €', '7,80 €'],
          ['Oriente (Telpark), cualquier día', '7 €', '14 €', '21 €'],
        ] },
        { tipo: 'parrafo', texto: 'En tres días laborables, Campo Grande sale unos 67 € más barato que Campo das Cebolas. Con eso pagas de sobra el metro de dos personas: con la Navegante y saldo zapping, cada viaje cuesta 1,72 €.' },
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
        { tipo: 'parrafo', texto: 'La multa por no pagar o por pasarte de tiempo va de 30 a 150 €. Si además te bloquean la rueda, pagas la multa y la tasa del bloqueo: en el Portal da Queixa, varios conductores cuentan que en 2026 les costó 117 € (30 de multa y 87 de tasa). Un parquímetro roto tampoco te deja aparcar gratis: paga con la app o busca otra máquina.' },

        { tipo: 'subtitulo', texto: 'Dónde se puede aparcar gratis' },
        { tipo: 'parrafo', texto: 'En el centro, entre semana y en horario de pago, no cuentes con ello. Fuera de las zonas de EMEL no se paga, pero quedan lejos y EMEL sigue ampliando el mapa. Que no veas un parquímetro no quiere decir que sea gratis: compruébalo en ePark o en la web de EMEL.' },
        { tipo: 'lista', items: [
          'Campo Grande, el sábado y el domingo.',
          'Universidade, el domingo y el sábado desde las 14:00.',
          'Los Parques Navegante son gratis de 7:30 a 21:00, pero no para quien viene de visita. EMEL tiene siete: en cuatro (Ameixoeira, Avenida de Pádua, Colégio Militar y Condes de Carnide) hace falta un pase de transporte registrado en el aparcamiento, y la Navegante ocasional, con zapping o con el billete de 24 horas, no lo lleva; los otros tres (Azinhaga da Cidade, Telheiras Nascente y Telheiras Poente) son solo para vecinos del Lumiar y Santa Clara.',
        ] },
        { tipo: 'aviso', texto: 'En Navidad, la Câmara suele dejar gratis algunos aparcamientos de EMEL con lanzadera hasta la Baixa: en 2025 fueron Campo Grande, Universidade, Alcântara y Avenida de Pádua, seis días de diciembre anunciados el día 18. En 2026, a 5 de diciembre, lo único anunciado que hemos encontrado es aparcamiento gratis la noche del 29 de noviembre en los siete Parques Navegante, por el encendido de las luces. Si viajas en diciembre, mira la web de EMEL unos días antes.' },

        { tipo: 'subtitulo', texto: 'Barrios donde no se entra en coche' },
        { tipo: 'parrafo', texto: 'Alfama, el Castelo, el Bairro Alto y Santa Catarina con la Bica tienen el acceso restringido. En las entradas hay bolardos que EMEL controla a distancia las 24 horas, y solo pasan residentes, comercios y vehículos autorizados. Si el GPS te mete por ahí, busca otra ruta.' },
        { tipo: 'parrafo', texto: 'Si duermes dentro de una de estas zonas, escribe al alojamiento antes de llegar y pregúntale cómo hacerlo con las maletas. El reglamento permite autorizar entradas puntuales, pero se tramitan antes con EMEL: delante del bolardo ya es tarde. Los aparcamientos más cercanos son Campo das Cebolas para Alfama, Chão do Loureiro para el Castelo y Calçada do Combro para el Bairro Alto y la Bica. El último tramo, a pie.' },
        { tipo: 'parrafo', texto: 'La Baixa y la Avenida da Liberdade son, además, zona de bajas emisiones: los días laborables, de 7:00 a 21:00, no pueden circular coches matriculados antes del año 2000. En una zona más amplia alrededor, el límite es 1996.' },
        { tipo: 'enlace', texto: 'Cómo es Alfama y cómo recorrerla a pie.', href: '/blog/alfama-historia-guia', label: 'Alfama: historia y qué ver' },

        { tipo: 'subtitulo', texto: 'Si vienes en coche desde España' },
        { tipo: 'lista', items: [
          'Los dos puentes sobre el Tajo, el 25 de Abril y el Vasco da Gama, solo cobran peaje en dirección a Lisboa.',
          'Entrando por el Vasco da Gama llegas al lado de Oriente, cuyo aparcamiento cubierto cobra como máximo 7 € al día y abre las 24 horas. Si vas en autocaravana, no cabe: la altura máxima es 1,90 m.',
          'Si alquilas coche para recorrer Portugal, recógelo el día que salgas de Lisboa. Dentro de la ciudad no lo vas a necesitar.',
          'Pregunta al alojamiento si tiene garaje, cuánto cobra y si tu coche cabe por la entrada.',
        ] },
        { tipo: 'enlace', texto: 'Tren, autobús o coche: cuándo compensa cada uno fuera de Lisboa.', href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal' },
        { tipo: 'enlace', texto: 'Si todavía no has reservado, elige la zona pensando también en el coche.', href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
        { tipo: 'nota', texto: 'Tarifas y horarios de EMEL consultados el 5 de diciembre de 2026. Las tarifas nuevas se están aplicando poco a poco: si el parquímetro marca otra cosa, vale lo que marque.' },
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
        { label: 'Junto al metro', value: 'Campo Grande o Universidade: 2,60 € al día entre semana. Para varios días, Oriente (Telpark): 7 € al día, abierto 24 horas.' },
        { label: 'En el centro', value: 'Calçada do Combro, Chão do Loureiro y Campo das Cebolas: abiertos día y noche, de 13,05 a 25 € al día.' },
        { label: 'En la calle', value: 'De 0,85 a 2,10 € la hora según el color de la zona, con 2 o 4 horas como máximo.' },
        { label: 'Cómo pagar', value: 'Parquímetro o app: ePark, Telpark, EasyPark, Via Verde Estacionar o paySimplex.' },
        { label: 'Bajas emisiones', value: 'Baixa y Avenida da Liberdade: sin coches matriculados antes del 2000 los días laborables, de 7:00 a 21:00.' },
        { label: 'Multa', value: 'De 30 a 150 € por no pagar; si te bloquean la rueda, se suma la tasa.' },
      ],
    },
    pendiente: [
      'Toque personal: si has aparcado alguna vez en Lisboa (o te han bloqueado la rueda, o has visto los bolardos de Alfama), dime una frase tuya y la pongo. Hoy la única frase en primera persona es «Yo me muevo en metro con la Navegante».',
      'Fotografiar un parquímetro de cada color con la tarifa nueva y una señal de «Bilhete Diário».',
      'Preguntar a EMEL (211 163 060 o en caja) si el máximo diario se cuenta por 24 horas o por día del calendario, y si se puede dejar el coche varias noches en Campo Grande y Universidade.',
      'Altura máxima de entrada (gálibo) y medios de pago de Calçada do Combro, Chão do Loureiro y Campo das Cebolas; comprobar si aceptan tarjetas extranjeras en la caja.',
      'Horario y estado de los ascensores del Castelo (Chão do Loureiro) y de la Sé (Campo das Cebolas); fotos del acceso desde cada aparcamiento.',
      'Minutos a pie de Campo Grande y Universidade a su estación de metro.',
      'Navidad 2026: a 5/12 solo se anunció la noche del 29/11 en los Parques Navegante. En 2025 la campaña de diciembre se anunció el día 18: revisar a mediados de mes y actualizar el aviso.',
      'Colégio Militar: la ficha de EMEL estaba en mantenimiento el 5/12; no se usa su tarifa hasta poder comprobarla.',
      'Telpark Oriente: 7 €/día y 1,90 m de altura según su web (consultada el 5/12). Confirmar en la entrada y si el máximo diario es por 24 horas. Sin enlace de afiliado hasta que José lo apruebe.',
      'Fotos: solo las que no salen en otras páginas del sitio. Portada: la Baixa (tuya, matrículas difuminadas en una copia). «Si vienes en coche desde España»: Parque das Nações desde el teleférico (reserva/img_1424.jpg, sin usar en ninguna página; parece tuya, confírmalo).',
      'Fotos que faltan (Commons, hay que adjuntarlas): «Parking Calçada do Combro.jpg» (Panek, 2025), «Lisbon, the Largo Chão do Loureiro.JPG» (Dguendel, 2017, con el ascensor del Castelo), «Bollard and traffic signal to control vehicle access into central city in Lisbon, Portugal (55066887567).jpg» (bolardo de acceso), «Lisbon Lisboa Metro Campo Grande Exterior.jpg» (Jcornelius, 2007). Y tuya: un parquímetro con la tarifa nueva.',
    ],
  },

  'donde-dejar-maletas-lisboa': {
    article: {
      titulo: 'Dónde dejar las maletas en Lisboa',
      descripcion: 'Dónde guardar el equipaje en Lisboa antes del check-in o después del check-out: taquillas de tren en Rossio, Cais do Sodré, Oriente y Sete Rios, las del aeropuerto con sus precios, consignas en tiendas y servicios que recogen las maletas.',
      subtitulo: 'Taquillas de tren, del aeropuerto y consignas: qué abre de noche, cuánto tiempo puedes dejarlas y qué cabe en cada una.',
      seoTitle: 'Dónde dejar las maletas en Lisboa: estaciones y aeropuerto',
      metaDescription: 'Taquillas en Rossio, Cais do Sodré, Oriente y Sete Rios (máximo 24 horas), las del aeropuerto, abiertas día y noche desde 3,60 €, y qué hacer si vuelas tarde.',
      imagen: '/images/commons/rossio-andenes-ingolfbln-wikimedia.webp',
      imageAlt: 'Andenes de la estación de Rossio, en Lisboa, con un tren de la línea de Sintra y viajeros caminando por el andén',
      categoria: 'Transporte',
      fecha: '5 Dic 2026',
      fechaActualizacion: VERIFICADO,
      dateModified: '2026-12-05',
      minutos: 6,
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
        { label: 'Stasher (agosto de 2026): precios de las taquillas de CP y de City Lockers en Rossio y Oriente', href: 'https://stasher.com/pt/deposito-bagagem/portugal/lisbon' },
        { label: 'LuggageHero: dónde hay taquillas de City Lockers en Lisboa', href: 'https://luggagehero.com/find-luggage-storage-lisbon/' },
        { label: 'LisbonLisboaPortugal: la terminal de autobuses de Sete Rios', href: 'https://lisbonlisboaportugal.com/lisbon-transport/Sete-Rois-Bus-Station.html' },
      ],
      contenido: [
        { tipo: 'parrafo', texto: 'Pongamos que dejas el alojamiento a las once y tu vuelo sale a las nueve de la noche. Para esas horas, lo más cómodo suele ser el aeropuerto: las taquillas están fuera de la Terminal 1, abren día y noche y las tres primeras horas cuestan desde 3,60 €. Las de las estaciones de tren (Rossio, Cais do Sodré, Oriente y Sete Rios) cierran cuando cierra la estación y guardan como máximo 24 horas. Antes de pagar nada, pregunta en el alojamiento si te las guarda.' },

        { tipo: 'subtitulo', texto: 'Dónde dejarlas según tu plan' },
        { tipo: 'tabla', texto: 'Dónde dejar las maletas según tu plan', columnas: ['Tu plan', 'Dónde', 'Por qué'], filas: [
          ['Llegas por la mañana y entras al alojamiento por la tarde', 'En el alojamiento o en la estación más cercana', 'No cruzas la ciudad dos veces con las maletas'],
          ['Último día y vuelo por la noche', 'Taquillas del aeropuerto', 'Abren las 24 horas y es donde vas a terminar el día'],
          ['Día en Sintra con las maletas a cuestas', 'Rossio', 'De ahí salen los trenes a Sintra'],
          ['Día en Belém o Cascais con las maletas', 'Cais do Sodré', 'De ahí salen los trenes a Belém y a Cascais'],
          ['Llegas en tren de largo recorrido o en autobús internacional', 'Oriente', 'Tiene taquillas y la línea Roja del metro va directa al aeropuerto'],
          ['Llegas en autobús de Rede Expressos', 'Sete Rios', 'Las taquillas están en la estación de tren, al lado de la terminal de autobuses'],
          ['Dejas Lisboa unos días y vuelves a por las maletas', 'Aeropuerto (hasta 72 horas) o City Lockers del metro de Rossio (hasta 7 días)', 'Las de CP no pasan de 24 horas'],
          ['Cambias de alojamiento o te vas en crucero', 'Un servicio de recogida y entrega', 'Las maletas van solas al siguiente sitio'],
        ] },

        { tipo: 'subtitulo', texto: 'Taquillas en las estaciones de tren' },
        { tipo: 'parrafo', texto: 'CP tiene taquillas automáticas en cuatro estaciones de Lisboa (Rossio, Cais do Sodré, Oriente y Sete Rios) y en la de Cascais. Las lleva una empresa, Portugal Luggage. Guardan como máximo 24 horas y solo abren mientras está abierta la estación: de madrugada no puedes sacar nada.' },
        { tipo: 'tabla', texto: 'Dónde están las taquillas dentro de cada estación, según Portugal Luggage', columnas: ['Estación', 'Dónde están', 'Te viene bien si…'], filas: [
          ['Rossio', 'En la planta de los andenes, junto a las taquillas de billetes y al lado del hostel', 'Vas a Sintra o te mueves por la Baixa y el Chiado'],
          ['Cais do Sodré', 'En el pasillo que sale a la calle por el lado del río', 'Vas a Belém o Cascais, o cruzas en barco a Cacilhas'],
          ['Oriente', 'En una sala de consigna en la planta -1, junto a la comisaría de la PSP', 'Llegas o te vas en tren de largo recorrido o en autobús, o vas al aeropuerto'],
          ['Sete Rios', 'Cerca de la taquilla de billetes y en la planta -1, junto al Lidl', 'Viajas con Rede Expressos, cuya terminal está al lado'],
        ] },
        { tipo: 'parrafo', texto: 'Portugal Luggage no publica precios. Stasher y LUGGit, dos webs de consigna, los sitúan entre 3 y 5 € por 24 horas según el tamaño, y LUGGit añade que se pagan con monedas: lleva suelto. En todo caso, vale lo que marque la máquina.' },
        { tipo: 'subseccion', texto: 'Qué cabe en cada tamaño' },
        { tipo: 'tabla', texto: 'Medidas interiores de las taquillas de Lisboa publicadas por Portugal Luggage (ancho × alto × fondo)', columnas: ['Tamaño', 'Medidas', 'Qué cabe, por medidas'], filas: [
          ['Pequeña', '34 × 43,3 × 79,8 cm', 'Una maleta de cabina de 55 × 40 × 20 cm, tumbada hacia el fondo'],
          ['Mediana', '34 × 58,8 × 79,8 cm', 'Una maleta grande de facturar de unos 75 cm, tumbada y justa'],
          ['Grande', '51,2 × 89,7 × 79,8 cm', 'Dos maletas de cabina, una al lado de la otra'],
        ] },
        { tipo: 'parrafo', texto: 'Las ruedas y las asas también ocupan: con una maleta que va justa, coge la talla siguiente.' },
        { tipo: 'aviso', texto: 'CP no incluye Santa Apolónia en su lista de estaciones con taquillas, aunque Portugal Luggage la menciona. Lo que sí hay allí, según LuggageHero y LUGGit, son taquillas de City Lockers. Si llegas a Santa Apolónia, compruébalo antes de contar con ellas.' },

        { tipo: 'subtitulo', texto: 'Taquillas del aeropuerto' },
        { tipo: 'parrafo', texto: 'Están fuera del edificio de la Terminal 1, en la planta de Salidas, antes del control de seguridad. Son 234, abren las 24 horas y aguantan hasta 72 horas. Al cerrar pagas el mínimo de tres horas, y el resto, al recoger.' },
        { tipo: 'tabla', texto: 'Lo que pagas en total por taquilla: el mínimo de 3 horas más el suplemento que publica ANA', columnas: ['Tamaño (cm)', 'Hasta 3 h', 'Hasta 24 h', 'Hasta 48 h', 'Hasta 72 h'], filas: [
          ['S · 36 × 48 × 88', '3,60 €', '12 €', '18 €', '46,80 €'],
          ['M · 36 × 65 × 88', '6 €', '16,80 €', '25,20 €', '51,60 €'],
          ['L · 36 × 99 × 88', '9,60 €', '26,40 €', '40,80 €', '67,20 €'],
          ['XL · 72 × 99 × 88', '14,40 €', '38,40 €', '55,20 €', '81,60 €'],
        ] },
        { tipo: 'parrafo', texto: 'En las S y M, 72 horas cuestan más del doble que 48. Y si abres la taquilla antes de tiempo para sacar algo, el alquiler se acaba y vuelves a pagar desde cero.' },
        { tipo: 'parrafo', texto: 'Se paga con tarjeta, Apple Pay o Google Pay. No se puede dejar comida que se estropee ni objetos de valor, y ANA no responde de robos ni daños. Pasadas las 72 horas, cobra 25,20 € más por día.' },
        { tipo: 'parrafo', texto: 'Si tu vuelo sale de la Terminal 2, recoge las maletas en la Terminal 1 y coge el autobús gratuito entre terminales, que pasa cada 12 minutos.' },
        { tipo: 'subtitulo', texto: 'Si tu vuelo sale por la noche' },
        { tipo: 'parrafo', texto: 'Lo más sencillo es ir en metro al aeropuerto al dejar el alojamiento, guardar las maletas y volver al centro a pasar el día. Son dos viajes más, a 1,72 € cada uno con zapping, y por la noche no tienes que pasar a recogerlas. Si tu alojamiento queda lejos de la línea Roja, puede compensar dejarlas en la estación de tren más cercana y recogerlas de camino, antes de que cierre.' },
        { tipo: 'enlace', texto: 'Metro, taxi o Uber entre el aeropuerto y el centro, con los transbordos.', href: '/blog/aeropuerto-lisboa-al-centro', label: 'Del aeropuerto de Lisboa al centro' },

        { tipo: 'subtitulo', texto: 'Taquillas de City Lockers, también para varios días' },
        { tipo: 'parrafo', texto: 'City Lockers es una empresa privada de taquillas sin reserva. Las tiene en la estación de metro de Rossio y en los aparcamientos de la Praça da Figueira y de Martim Moniz, y también en Cais do Sodré, Oriente, Santa Apolónia y Sete Rios. La diferencia con las de CP es el plazo: según Stasher, las del metro de Rossio abren de 6:30 a 1:00 y guardan hasta 7 días.' },
        { tipo: 'parrafo', texto: 'Sus precios solo los publican webs de consigna, y coinciden más o menos: entre 7,50 y 11,50 € por 24 horas según el tamaño, y la pequeña, 6 € hasta 12 horas (LUGGit, noviembre de 2026). Stasher da de 6,50 a 10,50 € para las de Oriente, abiertas de 8:00 a 21:00.' },
        { tipo: 'parrafo', texto: 'Las del metro de Rossio están en la línea Verde. Para ir después al aeropuerto hay un solo cambio, a la Roja en Alameda.' },

        { tipo: 'subtitulo', texto: 'Consignas en tiendas y hoteles' },
        { tipo: 'parrafo', texto: 'Stasher, Bounce, Radical Storage, Nannybag o LuggageHero tienen cientos de puntos en Lisboa: tiendas, cafés y hoteles que te guardan la maleta si reservas por la app. Anuncian desde 1,49 o 1,95 € por maleta y día, pero alguna añade una tarifa al reservar. Compara el precio final por todas tus maletas, la hora a la que cierra el punto y las opiniones recientes.' },

        { tipo: 'subtitulo', texto: 'Servicios que recogen y entregan las maletas' },
        { tipo: 'parrafo', texto: 'También puedes hacer que alguien recoja las maletas donde estés y las lleve al aeropuerto, a otro alojamiento o a la terminal de cruceros. En Lisboa lo hace, por ejemplo, LUGGit: un conductor se las lleva precintadas y las sigues en la app. Anuncia precios desde 2 € por maleta, pero el total depende del recorrido, de las horas y de cuántas lleves. Incluye un seguro de 500 € por maleta.' },
        { tipo: 'parrafo', texto: 'Compensa sobre todo cuando no acabas el día donde dejaste las maletas: un vuelo de noche después de pasar el día en Belém, o un cambio de hotel a mitad del viaje.' },

        { tipo: 'subtitulo', texto: 'Antes de cerrar la taquilla' },
        { tipo: 'lista', items: [
          'Saca el pasaporte o el DNI, la medicación y el cargador del móvil.',
          'Haz una foto del número de taquilla y del código o el recibo.',
          'Si vas a volver tarde a una estación, mira a qué hora cierra.',
        ] },
        { tipo: 'enlace', texto: 'El tren a Sintra sale de Rossio, que tiene taquillas en la planta de los andenes.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
        { tipo: 'nota', texto: 'Datos de CP, ANA y Portugal Luggage consultados el 5 de diciembre de 2026.' },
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
        { label: 'Abiertas de noche', value: 'Solo las del aeropuerto, en Salidas de la Terminal 1. Las de tren cierran con la estación.' },
        { label: 'Más de 24 horas', value: 'Aeropuerto, hasta 72 horas; City Lockers del metro de Rossio, hasta 7 días, según Stasher.' },
        { label: 'Cómo pagar', value: 'Monedas en las de tren, según LUGGit; tarjeta, Apple Pay o Google Pay en el aeropuerto.' },
        { label: 'Si vuelas desde la T2', value: 'Las taquillas están en la Terminal 1; el autobús entre terminales es gratis y pasa cada 12 minutos.' },
        { label: 'No las dejes', value: 'Con el pasaporte o el DNI, la medicación o el cargador dentro.' },
      ],
    },
    pendiente: [
      'Toque personal: si alguna vez has dejado maletas en Lisboa, o sabes qué hacen los alojamientos que conoces, dime una frase tuya y la pongo. Hoy el artículo no tiene ninguna frase en primera persona.',
      'Fotografiar la tabla de precios de Portugal Luggage en Rossio, Cais do Sodré, Oriente y Sete Rios, y anotar los medios de pago (¿solo monedas?).',
      'Horario de apertura y cierre de cada una de esas cuatro estaciones.',
      'Comprobar si hay taquillas en Santa Apolónia y en la terminal de autobuses de Sete Rios (Rede Expressos).',
      'City Lockers: precio, pago, horario y plazo máximo en el metro de Rossio, Praça da Figueira y Santa Apolónia, con foto. Hoy salen de Stasher, LUGGit y LuggageHero; ninguna fuente es de City Lockers.',
      'Taquillas del aeropuerto: foto de la zona y de la tabla de precios, y si suelen estar llenas a mediodía.',
      'Minutos a pie desde cada taquilla al andén o a la salida del metro.',
      'LUGGit: no poner enlace de afiliado, descuento ni código hasta que la colaboración esté confirmada por escrito. Si se confirma, un único bloque en «Servicios que recogen y entregan las maletas», con el aviso de afiliado.',
      'Fotos: solo las que no salen en otras páginas: portada (andenes de Rossio, 2012) y Terminal 1 (2014), de Commons. Faltan (Commons, hay que adjuntarlas): «Lisboa metro Aeroporto.jpg» (Andrzej Otrębski, 2022) para «Si tu vuelo sale por la noche», «Cais do Sodré train station 02.jpg» (Simon Burchell, 2023) para las taquillas de estación y «Parking na Praça da Figueira, Lisboa.jpg» para City Lockers. Y tuyas: las taquillas y sus tablas de precios.',
    ],
  },
};

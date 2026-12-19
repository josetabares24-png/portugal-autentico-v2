import type { FreeTourCategoryId } from '@/data/affiliate-links';
import type { Stay22BarrioId } from '@/data/stay22';

/**
 * Bloques de reserva dentro de los artículos del blog.
 *
 * El blog trae ~85 % de las impresiones orgánicas (GSC hasta 2026-09-22) y,
 * hasta este cambio, no tenía ni un enlace de reserva: todos los clics de
 * afiliado medidos salían de /free-tours-lisboa, /comprar-entradas y fichas
 * de actividad. Este registro conecta los artículos con lo que ya existe en
 * `bookings.ts` y `affiliate-links.ts`, sin crear productos nuevos.
 *
 * Fase 2 editorial (18/10/2026): respuesta completa antes de monetización.
 * ArticleBookingRecommendations agrupa como máximo dos ofertas distintas
 * en un módulo final, después del cuerpo y FAQ; la segunda es desplegable.
 * Las posiciones históricas siguientes solo conservan atribución/compatibilidad;
 * ya no autorizan una reserva temprana. D-039 queda superada en esta rama
 * por la instrucción editorial expresa de José.
 *
 * Antecedentes conservados (NO son la política de colocación actual):
 *
 *   - El bloque vende EXACTAMENTE lo que trata la sección en la que aparece.
 *     Si no hay producto exacto, el artículo se queda sin bloque.
 *   - Lista explícita por artículo, nunca detección por palabras.
 *   - Como mucho dos bloques por artículo, colocados al final de la sección
 *     que los justifica, no en la cabecera ni repartidos «por si acaso».
 *   - Excepción `position: 'after-summary'` (aprobada por José el 9/10/2026,
 *     auditoría máxima, acción 1): en las páginas donde la siguiente decisión
 *     del lector ES comprar, un bloque va arriba. Antes el primer botón
 *     quedaba a 8-11 pantallas de móvil.
 *   - Revisión «lado humano» (9/10/2026): como mucho UN bloque arriba por
 *     artículo, y nunca antes del contenido. ArticleBody lo pinta al cerrar
 *     la primera sección con texto propio (no debajo de «Lo esencial», que
 *     ya no sale si el artículo no tiene resumen propio). El resto de bloques
 *     va al final de la sección que los justifica. La nota de afiliado sale
 *     una vez por artículo, en el primer bloque.
 *   - El texto de entrada (`intro`) sale de lo que el propio artículo ya
 *     dice. Sin precios, valoraciones, «mejor precio», urgencia inventada ni
 *     experiencia personal no documentada.
 *   - Experimentos protegidos fuera: `donde-tomar-cafe-lisboa` (E-006) y
 *     `donde-comer-barato-lisboa` (E-007). NO añadirlos aquí.
 *
 * `beforeHeading` es el id (slugify) del subtítulo o subsección ANTES del cual
 * se pinta el bloque, es decir, al cierre de la sección anterior. Si el id no
 * existe —porque se reescribió el encabezado—, el bloque cae al final del
 * cuerpo en lugar de desaparecer o romper la página.
 */

export type BlogBookingOffer =
  | { type: 'product'; productId: string }
  | { type: 'free-tour'; categoryId: FreeTourCategoryId }
  /** Alojamiento por barrio vía Stay22: un bloque con un botón por barrio. */
  | { type: 'stay22-barrios'; barrios: Stay22BarrioId[] };

/** Dónde va el bloque cuando no depende de un encabezado concreto. */
export type BookingBlockPosition = 'after-summary';

export interface BlogBookingPlacement {
  offer: BlogBookingOffer;
  beforeHeading?: string;
  /** `after-summary`: el bloque de arriba, al cerrar la primera sección con texto. Uno por artículo. */
  position?: BookingBlockPosition;
  /** Una o dos frases con el porqué, en la voz del artículo. */
  intro: string;
  ctaLabel?: string;
  /**
   * Solo free tours: el bloque añade el buscador de horas de GuruWalk para
   * una fecha (mismos tours y enlaces que /free-tours-lisboa). D-097.
   */
  liveDates?: boolean;
  /**
   * Solo productos de GetYourGuide: id de actividad (`t…` sin la t) para
   * pintar su widget oficial en el bloque, con consentimiento. Publicado en
   * «Excursiones desde Lisboa» a petición de José (D-103).
   */
  gygWidgetTourId?: string;
  /**
   * Solo productos de Tiqets: pinta su widget oficial de disponibilidad
   * (día y hora) encima del botón, con consentimiento. El id del producto
   * sale del propio enlace (`-p<id>/`), así que el widget no puede vender
   * otra entrada distinta de la del botón. Propuesta D-105: piloto en las
   * dos guías donde el texto ya pide elegir día y hora.
   */
  tiqetsWidget?: boolean;
}

export const BLOG_BOOKING_PLACEMENTS: Record<string, BlogBookingPlacement[]> = {
  // ── Prioridad por impresiones. Fuente: GSC 28 días hasta 2026-10-07
  // (datos facilitados por José); el comentario de cada artículo conserva la
  // cifra del snapshot 2026-09-22 cuando no hay dato más reciente.
  // monasterio-jeronimos-entradas · artículo nuevo (9/10/2026), sin datos aún.
  // palacio-da-pena-entradas · artículo nuevo (9/10/2026), sin datos aún.
  // La entrada con hora es la siguiente decisión del lector: va arriba. La
  // excursión es la alternativa para quien no quiere organizar tren, autobús
  // y hora, y va al final de la sección «Si prefieres una excursión».
  'palacio-da-pena-entradas': [
    {
      offer: { type: 'product', productId: 'pena-tiqets' },
      position: 'after-summary',
      // «La hora que eliges…»: el widget de Tiqets enseña esas horas (D-105).
      tiqetsWidget: true,
      intro:
        'La hora que eliges es la de entrada al palacio. Cuenta también la subida desde la puerta del parque. La entrada de Tiqets incluye el palacio y el parque y no admite cambios ni devoluciones. Si vas con menores de 18 a partir de enero, compra en la web oficial: allí sus entradas son gratis.',
    },
    {
      offer: { type: 'product', productId: 'sintra-completa' },
      beforeHeading: 'que-dia-ir-mira-el-tiempo',
      // Misma actividad que el enlace (t440176): widget oficial de GYG (D-103).
      gygWidgetTourId: '440176',
      intro:
        'Si prefieres no cuadrar tren, autobús y hora de entrada, hay excursiones de día completo desde Lisboa. Mira en la ficha si incluyen la entrada a la Pena y cuánto tiempo dejan allí.',
    },
  ],
  // quinta-da-regaleira-entradas · artículo nuevo (25/10/2026), sin datos.
  // No se vende la entrada de la Regaleira: su web oficial dice que su
  // taquilla es la única autorizada. Se ofrece la otra mitad del día (Pena,
  // Tiqets), que el artículo explica en «Pena y Regaleira el mismo día».
  'quinta-da-regaleira-entradas': [
    {
      ctaLabel: 'Ver horarios del Palacio da Pena',
      offer: { type: 'product', productId: 'pena-tiqets' },
      beforeHeading: 'como-ir-desde-lisboa',
      intro:
        'Si haces Pena y Regaleira el mismo día, la entrada que marca el horario es la de la Pena. Esta es la del palacio y el parque con hora fija, en español. En Tiqets no se devuelve ni se cambia de fecha. Si quieres poder moverla, o si vas con menores de 18 a partir de enero (allí no pagan), cómprala en la web de Parques de Sintra.',
    },
  ],
  // obidos-vila-natal · artículo nuevo (9/10/2026), sin datos aún.
  'obidos-vila-natal': [
    {
      offer: { type: 'product', productId: 'obidos-fatima-excursion' },
      // Alternativa al autobús. Subido el 9/10/2026: antes cerraba «Cómo ir
      // desde Lisboa» (pantalla 8-9); ahora va justo antes. No va arriba del
      // todo porque la excursión no incluye la Vila Natal.
      beforeHeading: 'como-ir-desde-lisboa-autobus-rapida-verde-desde-campo-grande',
      // Misma actividad que el enlace (t67767): widget oficial de GYG (D-103).
      gygWidgetTourId: '67767',
      intro:
        'Si no quieres cuadrar el autobús (en esta guía tienes cómo ir por tu cuenta), hay excursiones guiadas de un día que paran en Óbidos. Esta termina allí después de Fátima, Batalha y Nazaré, con poco tiempo en el pueblo y sin la entrada a la Vila Natal: compruébalo en la ficha antes de reservar.',
    },
  ],
  // nochevieja-lisboa · artículo nuevo (9/10/2026), sin datos aún. El
  // Oceanário va sin `beforeHeading`: se pinta al final, tras «Año Nuevo».
  'nochevieja-lisboa': [
    // 25/10/2026: el alojamiento sustituye al Oceanário (máximo dos ofertas
    // por artículo). La sección «Dónde dormir si vienes por la Nochevieja»
    // explica por qué conviene dormir a un paseo de la plaza (metro
    // Terreiro do Paço cerrado desde las 17:00 y VTC fuera del perímetro en
    // 2025). El Oceanário del 1 de enero sigue en el texto y en su ficha.
    {
      offer: { type: 'stay22-barrios', barrios: ['baixa', 'chiado', 'alfama'] },
      beforeHeading: 'cenar-en-nochevieja',
      intro:
        'Para volver andando desde la Praça do Comércio, empieza por la Baixa. Si prefieres el Chiado o Alfama, mira la cuesta que te queda hasta el hotel. Elige un barrio e indica las noches de tu viaje.',
    },
    // Sin salida fechada verificada de Bloo t438806: no se ofrece esta reserva.
  ],
  // lisboa-en-enero · artículo nuevo (25/10/2026), sin datos aún. Va sin
  // `beforeHeading`: con la política final (D-045/D-067) se pinta al final.
  // El Oceanário es el plan bajo techo que abre todos los días, también el
  // 1 de enero.
  'lisboa-en-enero': [
    {
      offer: { type: 'product', productId: 'oceanario' },
      intro:
        'El 1 de enero el Oceanário abre a las 11:00. Si vas después de comer, compara las franjas de la tarde antes de elegir hora. El recorrido es bajo techo.',
    },
  ],
  // lisboa-en-navidad · artículo nuevo (9/10/2026), sin datos aún.
  'lisboa-en-navidad': [
    {
      offer: { type: 'free-tour', categoryId: 'imprescindible' },
      position: 'after-summary',
      liveDates: true,
      intro:
        'Para ver las luces después del paseo, busca un recorrido de tarde que termine cerca del Rossio. Comprueba la hora y el punto final de cada ruta. Al acabar, tú decides la propina.',
    },
    {
      offer: { type: 'product', productId: 'oceanario' },
      beforeHeading: 'nochevieja-en-la-praca-do-comercio',
      intro:
        'El 25 de diciembre y el 1 de enero el Oceanário abre de 11:00 a 20:00. Si quieres dedicarle dos horas, elige una entrada hasta las 18:00.',
    },
  ],
  'monasterio-jeronimos-entradas': [
    {
      offer: { type: 'product', productId: 'jeronimos' },
      position: 'after-summary',
      // «Para el claustro, elige día y hora»: el widget lo deja hacer aquí (D-105).
      tiqetsWidget: true,
      intro:
        'Para entrar en la iglesia no necesitas este billete. Para el claustro, elige día y hora. La entrada de Tiqets no se puede cambiar ni devolver.',
    },
    {
      offer: { type: 'product', productId: 'jeronimos-torre-belem' },
      beforeHeading: 'que-ves-con-cada-entrada',
      intro:
        'Si quieres entrar también en la Torre, puedes comprar las dos visitas juntas. Compara el importe final con las dos entradas sueltas y deja margen para caminar entre los monumentos.',
    },
  ],
  // tarjeta-navegante-lisboa · 1.060 impresiones / 23 clics (28 d a 07/10)
  'tarjeta-navegante-lisboa': [
    {
      // Un solo bloque de Lisboa Card (antes había dos).
      offer: { type: 'product', productId: 'lisboa-card' },
      position: 'after-summary',
      intro:
        'Para metro, autobús y tranvía te basta la Navegante. Si también vas a entrar en varios monumentos, compara lo que suman las entradas con la tarjeta de 24, 48 o 72 horas. Tendrás que recogerla en Lisboa.',
    },
    {
      // 25/10/2026 (D-075): la Lisboa Card pasa al cuerpo, al cerrar
      // «¿Y la Lisboa Card?» (contextual-booking-placements.ts), y al final
      // queda la entrada a la Pena para quien usa el tren a Sintra.
      offer: { type: 'product', productId: 'pena-tiqets' },
      intro:
        'Si usas el tren para ir a Sintra, la entrada a la Pena va con fecha y hora. No se devuelve ni se cambia de fecha: cómprala cuando sepas a qué hora llegas arriba con el 434.',
    },
  ],
  // time-out-market-lisboa · 616 impresiones (28 d a 07/10)
  // Coincidencia más débil que el resto: el mercado no se reserva. Se ofrece
  // el tour gastronómico como alternativa explícita, no como «entrada».
  'time-out-market-lisboa': [
    {
      offer: { type: 'product', productId: 'tour-gastronomico' },
      // Subido el 9/10/2026 (antes antes de «Alternativas antes de decidir»,
      // pantalla 7-8). No va arriba del todo porque no es la respuesta a la
      // búsqueda: el mercado no se reserva.
      beforeHeading: 'menu-y-puestos-que-comida-hay-y-cuanto-puedes-gastar',
      // Misma actividad que el enlace (t603): widget oficial de GYG (D-103).
      gygWidgetTourId: '603',
      intro:
        'Si más que un food hall buscas probar cocina portuguesa con alguien que te explique qué pides, un tour gastronómico es otra forma de hacerlo. No es lo mismo que comer en el mercado: revisa en la ficha qué incluye.',
    },
  ],
  // gastronomia-portuguesa-guia · 18/12/2026 (D-098): artículo rescatado de
  // «rastreada sin indexar». El tour es exactamente lo que trata la guía
  // (probar platos portugueses con alguien que los explique). Módulo final.
  'gastronomia-portuguesa-guia': [
    {
      offer: { type: 'product', productId: 'tour-gastronomico' },
      // Misma actividad que el enlace (t603): widget oficial de GYG (D-103).
      gygWidgetTourId: '603',
      intro:
        'Si prefieres probar varios de estos platos en una tarde y que alguien te explique qué es cada uno, un tour gastronómico lo resuelve. No sustituye a la tasca del mediodía: es otra forma de empezar.',
    },
  ],
  // 18/12/2026 (D-099): guías reescritas en la tanda 2. Las dos hablan de
  // los Jerónimos y la Torre con precios; el producto es exactamente ese.
  // Módulo final, como en el resto de artículos.
  'monumentos-de-lisboa': [
    {
      offer: { type: 'product', productId: 'jeronimos-torre-belem' },
      intro:
        'Si vas a entrar en los Jerónimos y en la Torre el mismo día, puedes comprar las dos entradas juntas. Compara antes el precio con el de las dos sueltas y recuerda que los lunes cierran.',
    },
  ],
  'descubrimientos-portugueses-lisboa': [
    {
      offer: { type: 'product', productId: 'jeronimos-torre-belem' },
      intro:
        'Si después de leer esto vas a Belém y quieres entrar en el claustro de los Jerónimos y en la Torre, aquí tienes las dos entradas juntas. Compara el precio con el de las dos sueltas antes de elegir.',
    },
  ],
  // como-moverse-por-lisboa · 788 impresiones
  'como-moverse-por-lisboa': [
    {
      offer: { type: 'product', productId: 'lisboa-card' },
      // Subido el 9/10/2026: antes iba antes de «Taxi, Uber y Bolt», en la
      // pantalla 11-12 del móvil. Ahora cierra el resumen inicial.
      position: 'after-summary',
      intro:
        'Si en los mismos días vas a usar mucho el transporte y entrar en varios monumentos, la Lisboa Card junta las dos cosas. Solo compensa si la aprovechas: haz la cuenta antes de comprarla.',
    },
  ],
  // estacion-oriente-lisboa · 494 impresiones
  'estacion-oriente-lisboa': [
    {
      offer: { type: 'product', productId: 'oceanario' },
      position: 'after-summary',
      intro:
        'Si bajas en Oriente para pasar el día en Parque das Nações, el Oceanário es lo que más tiempo pide. El precio cambia según la franja horaria, así que compáralas antes de comprar.',
    },
    {
      offer: { type: 'product', productId: 'oceanario' },
      beforeHeading: 'merece-la-pena-aunque-no-tomes-un-tren',
      intro:
        'Si la estación es la puerta de entrada a un día en Parque das Nações, el Oceanário es la visita que más tiempo pide. La entrada se puede dejar resuelta antes de ir.',
    },
  ],
  // arquitectura-manuelina-lisboa · 242 impresiones (2.095 en GSC a 18/12/2026,
  // posición 8,2). 18/12/2026 (D-100): se añade el combinado Jerónimos + Torre
  // como módulo final; la guía termina en la ruta por Belém y dice que para ver
  // los arcos hay que entrar en el claustro.
  'arquitectura-manuelina-lisboa': [
    {
      offer: { type: 'free-tour', categoryId: 'belem' },
      beforeHeading: 'otros-lugares-de-portugal-donde-aparece-el-manuelino',
      intro:
        'Si prefieres que alguien te señale estos detalles sobre el terreno, hay free tours por Belém centrados en los Jerónimos, la Torre y la historia marítima.',
    },
    {
      offer: { type: 'product', productId: 'jeronimos-torre-belem' },
      intro:
        'Si quieres ver de cerca el claustro y subir a la Torre el mismo día, aquí tienes las dos entradas juntas. La iglesia de los Jerónimos es gratis; lo que se paga es el claustro. Compara el precio con el de las dos sueltas antes de elegir.',
    },
  ],
  // tram-28-historia-guia · 183 impresiones
  'tram-28-historia-guia': [
    {
      offer: { type: 'product', productId: 'lisboa-card' },
      beforeHeading: 'como-evitar-colas-y-esperas-innecesarias',
      intro:
        'Si además del tranvía vas a moverte mucho en transporte y a entrar en monumentos, revisa la Lisboa Card, que incluye transporte público. Para un solo viaje en el 28 no tiene sentido.',
    },
  ],
  // barrios-imprescindibles · 161 impresiones
  'barrios-imprescindibles': [
    {
      offer: { type: 'free-tour', categoryId: 'imprescindible' },
      beforeHeading: 'alfama-el-barrio-que-sobrevivio-al-terremoto',
      liveDates: true,
      intro:
        'Para una primera visita, un free tour por Baixa, Chiado y Rossio te ayuda a situarte en el centro antes de recorrerlo por tu cuenta.',
    },
    {
      offer: { type: 'free-tour', categoryId: 'alfama' },
      beforeHeading: 'bairro-alto-donde-lisboa-sale-de-fiesta',
      intro: 'Si quieres recorrer Alfama con alguien que conozca sus calles, también hay free tours centrados en el barrio.',
    },
  ],
  // chiado-bairro-alto-guia · 104 impresiones
  'chiado-bairro-alto-guia': [
    {
      offer: { type: 'free-tour', categoryId: 'imprescindible' },
      beforeHeading: 'bairro-alto-que-cambia-al-subir',
      liveDates: true,
      intro:
        'Si es tu primera vez en Lisboa, un free tour por Baixa, Chiado y Rossio te explica esta zona antes de que la recorras a tu aire.',
    },
  ],

  // ── Artículos con producto exacto en bookings.ts ────────────────────────
  'sintra-desde-lisboa': [
    {
      offer: { type: 'product', productId: 'sintra-palacio-pena' },
      position: 'after-summary',
      intro:
        'Como el interior de Pena se visita con fecha y hora, conviene llevar la entrada comprada antes de coger el tren y elegir una hora con margen.',
    },
    {
      offer: { type: 'product', productId: 'sintra-completa' },
      beforeHeading: 'que-comprobar-la-noche-anterior',
      // Misma actividad que el enlace (t440176): widget oficial de GYG (D-103).
      gygWidgetTourId: '440176',
      intro: 'Si prefieres salir de Lisboa con el transporte organizado, compara el punto de encuentro y las entradas incluidas con lo que pagarías por libre.',
    },
  ],
  'excursiones-desde-lisboa': [
    {
      offer: { type: 'product', productId: 'sintra-completa' },
      beforeHeading: '2-cascais-medio-dia-que-sabe-a-mas',
      // Misma actividad que el enlace (t440176): widget oficial de GYG (D-103).
      gygWidgetTourId: '440176',
      intro: 'Si solo tienes un día, mira cuánto tiempo deja la excursión en cada parada y qué monumentos se pagan aparte.',
    },
  ],
  'lisboa-card-vale-la-pena': [
    {
      offer: { type: 'product', productId: 'lisboa-card' },
      position: 'after-summary',
      intro:
        'Elige cuántas horas vas a usarla y mira dónde te viene bien recoger la tarjeta física. Si vas a empezar por Belém, comprueba también las reservas de los monumentos.',
    },
    {
      offer: { type: 'product', productId: 'lisboa-card' },
      beforeHeading: 'reservas-cupos-y-tarjeta-fisica',
      intro: 'Si al hacer la cuenta te sale a favor, puedes comprarla antes del viaje. Revisa las condiciones antes de pagar.',
    },
  ],
  'donde-escuchar-fado-autentico': [
    {
      offer: { type: 'product', productId: 'fado' },
      beforeHeading: 'como-comportarse-durante-el-fado',
      // Misma actividad que el enlace (t887435): widget oficial de GYG (D-103).
      gygWidgetTourId: '887435',
      intro: 'Si ya tienes mesa para cenar, mira a qué hora empieza la sesión y cuánto dura. Comprueba qué incluye la entrada antes de contar con la cena.',
    },
  ],
  'alfama-historia-guia': [
    {
      offer: { type: 'free-tour', categoryId: 'alfama' },
      beforeHeading: 'miradores-de-alfama-santa-luzia-y-portas-do-sol',
      intro: 'Si prefieres hacer esta ruta con un guía local, hay free tours por Alfama. Ten en cuenta las cuestas.',
    },
    {
      offer: { type: 'product', productId: 'castelo-sao-jorge' },
      beforeHeading: 'como-llegar-a-alfama',
      intro: 'Si decides entrar en el castillo, aquí tienes la taquilla oficial.',
    },
  ],
  'parque-das-nacoes-lisboa-que-ver': [
    {
      offer: { type: 'product', productId: 'oceanario' },
      beforeHeading: 'paseo-junto-al-tajo',
      intro: 'Es la visita que más tiempo necesita del barrio. Si ya sabes que vas a entrar, puedes llevar la entrada resuelta.',
    },
  ],
  'lisboa-cuando-llueve': [
    {
      offer: { type: 'product', productId: 'oceanario' },
      beforeHeading: 'museos-elige-uno-por-zona',
      intro: 'Si la lluvia te cambia el plan, el Oceanário es de los más fáciles de reorganizar. La entrada se puede comprar antes de salir.',
    },
  ],
  'lisboa-con-ninos': [
    {
      offer: { type: 'product', productId: 'oceanario' },
      beforeHeading: 'parque-das-nacoes-y-el-paseo-junto-al-rio',
      intro: 'Al elegir la hora, compara el total para toda la familia. En la web del Oceanário la entrada de adulto baja a partir de las 16:00. Comprueba cuánto cuesta para vuestra fecha en Tiqets.',
    },
  ],
  // Itinerarios del blog y Belém · bloques nuevos (9/10/2026), sin datos aún.
  // Un bloque por artículo; dos en el de 7 días, que es largo.
  // 25/10/2026 (D-075): uno en el cuerpo (Pena, al cerrar Sintra) y uno al final.
  'lisboa-en-4-dias': [
    {
      offer: { type: 'product', productId: 'jeronimos' },
      // Al cerrar el día 2 (Belém).
      beforeHeading: 'dia-3-sintra-sin-intentar-verlo-todo',
      intro:
        'El claustro de los Jerónimos es la entrada del día 2 que más cola tiene. Puedes llevarla comprada con hora, pero no se devuelve ni se cambia de fecha: cómprala cuando tengas el día decidido.',
    },
    {
      // 25/10/2026 (D-075): en el cuerpo, al cerrar el día 3 (Sintra).
      offer: { type: 'product', productId: 'pena-tiqets' },
      beforeHeading: 'dia-4-graca-y-parque-das-nacoes',
      intro:
        'Si una de tus dos visitas en Sintra es la Pena, su entrada va con fecha y hora. No se devuelve ni se cambia de fecha: cómprala cuando tengas el día decidido.',
    },
  ],
  'lisboa-en-5-dias': [
    {
      offer: { type: 'product', productId: 'jeronimos-torre-belem' },
      // Al cerrar el día 2 (Belém).
      beforeHeading: 'dia-3-graca-mouraria-y-miradores',
      intro:
        'Si el día 2 entras en los Jerónimos y en la Torre, puedes comprar las dos entradas juntas. Compara antes el precio con el de las dos sueltas y mira en la ficha las condiciones de cambio.',
    },
    {
      // 25/10/2026 (D-075): en el cuerpo, al cerrar el día 5 (Sintra).
      offer: { type: 'product', productId: 'pena-tiqets' },
      beforeHeading: 'si-llueve-cambia-el-orden-no-el-viaje',
      intro:
        'Si una de tus dos visitas en Sintra es la Pena, su entrada va con fecha y hora. No se devuelve ni se cambia de fecha: cómprala cuando tengas el día decidido.',
    },
  ],
  'lisboa-en-7-dias': [
    // 25/10/2026 (D-075): Pena en el cuerpo, al cerrar «Las escapadas: cuántas
    // caben y cuál elegir»; al final, alojamiento por barrio (la última sección es
    // «Alojamiento, transporte y presupuesto»). Sale el combinado Jerónimos +
    // Torre, que ya no cabe: un bloque en el cuerpo y uno al final (D-067).
    {
      offer: { type: 'product', productId: 'pena-tiqets' },
      beforeHeading: 'lo-que-solo-cabe-en-una-semana',
      intro:
        'Si de las escapadas eliges Sintra, la entrada que más se agota es la de la Pena. Aquí va con hora fija y parque incluido. No se devuelve ni se cambia de fecha: si quieres poder moverla por el tiempo, cómprala en la web oficial.',
    },
    {
      offer: {
        type: 'stay22-barrios',
        barrios: ['baixa', 'chiado', 'alfama', 'graca', 'avenida', 'saldanha', 'principe-real', 'parque-nacoes'],
      },
      intro:
        'Para una semana, compara el precio de las siete noches en la Baixa y en Saldanha. Mira qué estación te queda cerca para los días de excursión.',
    },
  ],
  // donde-alojarse-en-lisboa · Stay22 (9/10/2026). Un solo bloque con un
  // botón por barrio, en el orden del artículo, al cerrar «Cómo elegir zona».
  // Son búsquedas por barrio, no hoteles: José no ha dormido en ellos.
  'donde-alojarse-en-lisboa': [
    {
      offer: {
        type: 'stay22-barrios',
        barrios: ['baixa', 'chiado', 'alfama', 'graca', 'avenida', 'principe-real', 'saldanha', 'parque-nacoes', 'intendente', 'belem'],
      },
      beforeHeading: 'baixa-practica-para-una-primera-visita',
      intro:
        'Elige un barrio y pon las fechas de tu viaje. Si vienes con maletas, mira el trayecto a pie desde el metro. En Alfama o Graça, dos calles pueden suponer una buena cuesta.',
    },
  ],
  'belem-barrio-guia': [
    {
      offer: { type: 'product', productId: 'jeronimos-torre-belem' },
      // Después de Jerónimos y Torre, antes de los Pastéis.
      beforeHeading: 'pasteis-de-belem-la-fila-que-vale-la-pena',
      intro:
        'Si vas a entrar en los Jerónimos y en la Torre el mismo día, puedes comprar las dos entradas juntas. Compara antes el precio con el de las dos sueltas y mira en la ficha las condiciones de cambio.',
    },
  ],
};

/**
 * Identificador de contenido para medir cada bloque por página. Los bloques
 * de arriba llevan `-arriba` para distinguirlos del bloque del mismo
 * producto que queda más abajo en el artículo.
 */
export function bookingBlockContentId(
  surface: string,
  slug: string,
  offer: BlogBookingOffer,
  position?: BookingBlockPosition,
): string {
  const target =
    offer.type === 'product'
      ? offer.productId
      : offer.type === 'free-tour'
        ? `free-tour-${offer.categoryId}`
        : 'alojamiento';
  return `${surface}-${slug}-${target}${position === 'after-summary' ? '-arriba' : ''}`;
}

/** Compatibilidad: identificador de los bloques del blog. */
export function blogBookingContentId(slug: string, offer: BlogBookingOffer, position?: BookingBlockPosition): string {
  return bookingBlockContentId('blog', slug, offer, position);
}

import clsx from 'clsx';
import styles from './lectura.module.css';
import { languageAlternates } from '@/lib/language-alternates';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArticleBody } from '@/components/blog/ArticleBody';
import { ArticleEditorialLinks } from '@/components/blog/ArticleEditorialLinks';
import { ArticleFooter } from '@/components/blog/ArticleFooter';
import { ArticleHero } from '@/components/blog/ArticleHero';
import { ArticleRelated } from '@/components/blog/ArticleRelated';
import { ArticleSources } from '@/components/blog/ArticleSources';
import { ArticleToc } from '@/components/blog/ArticleToc';
import type { Article, ArticleExtras, ArticleFaq, SectionPhoto } from '@/components/blog/article-types';
import { slugify } from '@/components/blog/article-utils';
import { blogPosts } from '@/data/blog-posts';
import { EDITORIAL_DRAFTS } from '@/data/editorial-drafts';
import { BLOG_BOOKING_PLACEMENTS } from '@/data/blog-booking-placements';
import Stay22Script from '@/components/afiliados/Stay22Script';
import { resolveBookingBlocks, type ResolvedBookingBlock } from '@/lib/booking-blocks';
import { BLOG_RELATED_POST_IDS } from '@/data/blog-related';
import { blogImageMap } from '@/lib/media';
import { editorialPhoto } from '@/lib/editorial-photo-policy';
import { articleHasNewsletter } from '@/lib/newsletter';
import { EDITORIAL_PILOT } from '@/data/editorial-pilot';
import { EDITORIAL_TRANSPORT } from '@/data/editorial-transport';
import { EDITORIAL_NEIGHBORHOODS } from '@/data/editorial-neighborhoods';
import { EDITORIAL_FOOD } from '@/data/editorial-food';
import { EDITORIAL_ATTRACTIONS } from '@/data/editorial-attractions';
import { EDITORIAL_ITINERARIES } from '@/data/editorial-itineraries';
import { EDITORIAL_CULTURE } from '@/data/editorial-culture';

const articles: Record<string, Article> = {
  'pesebres-lisboa': {
    titulo: 'Pesebres en Lisboa: la Basílica da Estrela, la Sé y el Museu de Arte Antiga',
    descripcion: 'Dónde ver pesebres en Lisboa: el de Machado de Castro en la Basílica da Estrela, con 500 piezas de corcho y terracota, el que firmó en 1766 en la Sé y la sala del nacimiento portugués del Museu Nacional de Arte Antiga.',
    subtitulo: 'Se ven todo el año, no solo en diciembre, y dos de ellos están en la línea del tranvía 28.',
    seoTitle: 'Pesebres en Lisboa: Basílica da Estrela, la Sé y el MNAA',
    metaDescription: 'Dónde ver pesebres en Lisboa todo el año: el de la Basílica da Estrela, con 500 piezas, el de la Sé firmado en 1766 y la sala del Museu de Arte Antiga.',
    imagen: '/images/commons/presepio-estrela-reis-magos-wikimedia.webp',
    imageAlt: 'Figuras del pesebre de la Basílica da Estrela: los Reyes Magos de camino, con Jerusalén al fondo',
    categoria: 'Cultura',
    fecha: '1 Dic 2026',
    fechaActualizacion: 'Verificado el 1 de diciembre de 2026',
    dateModified: '2026-12-01',
    minutos: 6,
    links: [
      { href: '/blog/lisboa-en-navidad', label: 'Lisboa en Navidad 2026' },
      { href: '/blog/dulces-navidad-portugal', label: 'Dulces de Navidad en Portugal' },
      { href: '/blog/tram-28-historia-guia', label: 'El tranvía 28: ruta y cómo usarlo' },
      { href: '/blog/lisboa-card-vale-la-pena', label: 'Lisboa Card 2026: qué incluye y cuándo compensa' },
      { href: '/blog/lisboa-cuando-llueve', label: 'Qué hacer en Lisboa cuando llueve' },
    ],
    fuentes: [
      { label: 'Visit Lisboa: Basílica da Estrela (pesebre de Machado de Castro, 500 piezas de corcho y terracota)', href: 'https://www.visitlisboa.com/pt-pt/locais/basilica-da-estrela' },
      { label: 'SIPA, inventario del patrimonio: Sé de Lisboa (capilla de Santo Ildefonso y pesebre firmado en 1766)', href: 'http://www.monumentos.gov.pt/site/app_pagesuser/SIPA.aspx?id=2196' },
      { label: 'Infopédia: Sé Catedral de Lisboa', href: 'https://www.infopedia.pt/artigos/$se-catedral-de-lisboa' },
      { label: 'Visit Lisboa: Museu Nacional de Arte Antiga (horario, cierres y Lisboa Card)', href: 'https://www.visitlisboa.com/pt-pt/locais/museu-nacional-de-arte-antiga' },
      { label: 'Observador (9/12/2015): el MNAA abre una sala sobre la historia del nacimiento portugués', href: 'https://observador.pt/2015/12/09/museu-arte-antiga-inaugura-sala-historia-dos-presepios-portugueses/' },
      { label: 'Público (13/12/2015): la historia del presépio portugués contada con sus piezas', href: 'https://www.publico.pt/2015/12/13/culturaipsilon/noticia/conhecer-a-historia-do-presepio-portugues-atraves-dos-presepios-1717144' },
      { label: 'Observador (14/10/2026): el MNAA reabre el 21 de noviembre tras las obras', href: 'https://observador.pt/2026/10/14/museu-de-arte-antiga-reabre-a-21-de-novembro-com-atividades-e-entrada-gratuita/' },
      { label: 'Time Out Lisboa: qué parte del MNAA reabre', href: 'https://www.timeout.pt/lisboa/pt/noticias/museu-nacional-de-arte-antiga-reabre-parcialmente-a-21-de-novembro-101326' },
      { label: 'Dica de Portugal (2026): visita a la Basílica da Estrela y precio del pesebre', href: 'https://dicadeportugal.com/pontos-turisticos/basilica-da-estrela-em-lisboa/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Si solo tienes tiempo para ver un belén en Lisboa, ve a la Basílica da Estrela y pregunta por el presépio. En la sacristía te esperan unas 500 piezas de corcho y terracota de Joaquim Machado de Castro. El mismo escultor firmó en 1766 el de la Sé. Para ver cómo cambiaron los nacimientos portugueses con los siglos, el Museu Nacional de Arte Antiga les dedica una sala entera. El museo ha reabierto solo en parte tras las obras.' },

      { tipo: 'subtitulo', texto: 'El pesebre de la Basílica da Estrela' },
      { tipo: 'parrafo', texto: 'Machado de Castro es también el autor de la estatua ecuestre de D. José I que preside la Praça do Comércio, así que es fácil que ya hayas visto algo suyo sin saberlo. En la Estrela cambió de escala: cientos de figuras pequeñas de terracota sobre un paisaje de corcho.' },
      { tipo: 'parrafo', texto: 'No es solo la Sagrada Familia. Hay pastores y Reyes Magos, una Jerusalén al fondo, ángeles en el cielo, escenas de calle con gente corriente y hasta la matanza de los inocentes.' },
      { tipo: 'parrafo', texto: 'El pesebre no está en la nave, sino en una sala de la sacristía. La iglesia es de entrada libre y el pesebre se paga aparte: no hay tarifa oficial publicada y las guías de 2026 hablan de unos 2 €. Los horarios de esa sala no coinciden de una fuente a otra y no se visita durante las misas, así que mejor no dejarlo para última hora. Si la encuentras cerrada, pregunta en la basílica cuándo abre.' },
      { tipo: 'parrafo', texto: 'La basílica tiene parada propia del tranvía 28 y, enfrente, el Jardim da Estrela.' },

      { tipo: 'subtitulo', texto: 'El pesebre de la Sé, firmado en 1766' },
      { tipo: 'parrafo', texto: 'En la catedral hay otro pesebre de Machado de Castro, más pequeño y más fácil de pasar por alto. Está en la antigua capilla de Santo Ildefonso, dentro de una vitrina, y en el friso lleva la firma y la fecha: «Joach Machado Castro inven. et fecit 1766», según la ficha del inventario de patrimonio (SIPA). Que esté firmado y fechado es lo que lo hace especial: de muchos pesebres barrocos portugueses no se sabe con seguridad quién los hizo.' },
      { tipo: 'parrafo', texto: 'La visita turística de la Sé es de pago y se interrumpe durante las celebraciones. Antes de ir, mira en la web de la catedral el precio, el horario y si la capilla entra en el recorrido. El tranvía 28 para delante de la puerta.' },

      { tipo: 'subtitulo', texto: 'La sala del nacimiento portugués del Museu de Arte Antiga' },
      { tipo: 'parrafo', texto: 'En diciembre de 2015 el Museu Nacional de Arte Antiga (MNAA) abrió una sala dedicada a la historia del nacimiento portugués: 25 obras de barro pintado, desde el siglo XVI hasta principios del XIX. Lo más antiguo son unos fragmentos de un nacimiento del convento de Santa Catarina da Carnota, en Alenquer, de 1570.' },
      { tipo: 'parrafo', texto: 'La sala discute una idea muy extendida: que cualquier nacimiento barroco portugués es de Machado de Castro. Pone nombre a otros barristas de la época, como António Ferreira o José Joaquim de Barros, conocido como Barros Laborão.' },
      { tipo: 'nota', texto: 'El museo ha estado en obras y reabrió solo en parte el 21 de noviembre de 2026, con 16 salas renovadas; la galería de pintura europea sigue cerrada. No hay confirmación publicada de que la sala de los nacimientos esté entre las abiertas: compruébalo en la web del museo antes de ir.' },
      { tipo: 'parrafo', texto: 'El horario habitual del MNAA es de martes a domingo de 10:00 a 18:00. La última entrada es a las 17:30. Cierra los lunes, el 25 de diciembre y el 1 de enero. Con la Lisboa Card, la entrada es gratuita.' },
      { tipo: 'enlace', texto: 'Si vas a entrar en varios museos, mira si te compensa la tarjeta.', href: '/blog/lisboa-card-vale-la-pena', label: 'Lisboa Card 2026: qué incluye y cuándo compensa' },

      { tipo: 'subtitulo', texto: 'Cómo verlos en una mañana' },
      { tipo: 'parrafo', texto: 'La Estrela y la Sé están en la línea del tranvía 28, así que puedes ir de uno a otro sin cambiar de transporte. El MNAA queda en Janelas Verdes, mucho más cerca de la Estrela que de la Sé, así que tiene más sentido juntarlo con la Estrela.' },
      { tipo: 'enlace', texto: 'Recorrido, paradas y cómo subir al 28 sin pasarte la mañana en la cola.', href: '/blog/tram-28-historia-guia', label: 'El tranvía 28: ruta y cómo usarlo' },
      { tipo: 'enlace', texto: 'Luces, mercados y qué abre cada día de diciembre.', href: '/blog/lisboa-en-navidad', label: 'Lisboa en Navidad 2026' },
    ],
  },
  'dulces-navidad-portugal': {
    titulo: 'Dulces de Navidad en Portugal: bolo-rei, rabanadas, filhós y la cena del 24',
    descripcion: 'Qué se come en Navidad en Portugal: la consoada del 24 con bacalao, las rabanadas, que son las torrijas de aquí, filhós, sonhos y azevias, el bolo-rei y dónde probarlos en Lisboa.',
    subtitulo: 'Con una tabla para saber qué es cada dulce y a qué se parece en España.',
    seoTitle: 'Dulces de Navidad en Portugal: bolo-rei, rabanadas y filhós',
    metaDescription: 'Qué se come en Navidad en Portugal: bacalao en la cena del 24, rabanadas (las torrijas de aquí), filhós, sonhos, bolo-rei y dónde probarlos en Lisboa.',
    imagen: '/images/commons/bolo-rei-natal-wikimedia.webp',
    imageAlt: 'Bolo-rei, la corona de Navidad portuguesa con fruta escarchada y frutos secos',
    categoria: 'Gastronomía',
    fecha: '1 Dic 2026',
    fechaActualizacion: 'Verificado el 1 de diciembre de 2026',
    dateModified: '2026-12-01',
    minutos: 6,
    links: [
      { href: '/blog/lisboa-en-navidad', label: 'Lisboa en Navidad 2026' },
      { href: '/blog/pesebres-lisboa', label: 'Pesebres en Lisboa' },
      { href: '/blog/bacalhau-plato-portugal', label: 'El bacalhau, el alma de la cocina portuguesa' },
      { href: '/blog/gastronomia-portuguesa-guia', label: 'Gastronomía portuguesa: qué comer y dónde' },
      { href: '/blog/pasteles-de-belem', label: 'Pastéis de Belém' },
    ],
    fuentes: [
      { label: 'Visit Portugal: la cena de Nochebuena y la misa del gallo', href: 'https://www.visitportugal.com/en/content/christmas-eve-supper-and-midnight-mass' },
      { label: 'idealista: comida tradicional portuguesa de Navidad por regiones', href: 'https://www.idealista.pt/es/news/node/62204' },
      { label: 'idealista: platos típicos de Navidad en cada región', href: 'https://www.idealista.pt/news/node/67169' },
      { label: 'Observador: el origen del bolo-rei', href: 'https://observador.pt/programas/a-historia-das-historias/a-origem-do-bolo-rei-desde-o-rei-sol-luis-xiv/' },
      { label: 'SAPO Viagens: el bolo-rei, que también se llamó bolo-Arriaga', href: 'https://viagens.sapo.pt/saborear/gastronomia/artigos/sabia-que-o-bolo-rei-nao-e-portugues-e-que-se-chamou-bolo-arriaga-descubra-os-segredos-deste-bolo-tradicional-da-epoca-natalicia' },
      { label: 'Confeitaria Nacional: historia del bolo-rei', href: 'https://confeitarianacional.com/sobre-nos/' },
      { label: 'ADBP: Rossio Christmas Market 2026', href: 'https://www.adbaixapombalina.pt/rossio-christmas-market.html' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'En Portugal la comida grande de Navidad es la cena del 24, la consoada, y casi siempre hay bacalao. Los dulces llegan después y se quedan en la mesa hasta Reyes: rabanadas, filhós, sonhos, arroz doce y, en el centro, el bolo-rei. Si vienes de España, la sorpresa son las rabanadas: son torrijas, pero aquí son de Navidad y no de Semana Santa.' },

      { tipo: 'subtitulo', texto: 'La cena del 24: bacalao con todo' },
      { tipo: 'parrafo', texto: 'La consoada es una cena de familia y sin complicaciones: bacalao cocido con patatas, couves (berza) y huevo cocido, y en la mesa aceite y ajo para aliñar. En el Centro lo llaman bacalhau com todos y a veces le añaden garbanzos; en Trás-os-Montes, en lugar de bacalao puede haber pulpo cocido.' },
      { tipo: 'parrafo', texto: 'Lo que sobra no se tira. El 25 a mediodía, en muchas casas, se saltea con ajo y aceite y se convierte en roupa velha, «ropa vieja». La otra opción para ese día es el pavo, habitual en Lisboa, o el cabrito asado, más típico del interior.' },
      { tipo: 'enlace', texto: 'Por qué el bacalao seco pesa tanto en la cocina portuguesa.', href: '/blog/bacalhau-plato-portugal', label: 'El bacalhau, el alma de la cocina portuguesa' },

      { tipo: 'subtitulo', texto: 'Los dulces de Navidad, uno a uno' },
      { tipo: 'tabla', texto: 'Dulces de Navidad portugueses y lo más parecido en España', columnas: ['Dulce', 'Qué es', 'Lo más parecido en España'], filas: [
        ['Rabanadas', 'Rebanadas de pan empapadas en leche o en vino, pasadas por huevo, fritas y cubiertas de azúcar y canela o de almíbar', 'Torrijas'],
        ['Filhós', 'Masa de harina y huevo, frita y espolvoreada con azúcar y canela', 'Hojuelas o buñuelos, según la región'],
        ['Sonhos', 'Bolitas de masa frita, huecas por dentro, con azúcar y canela o almíbar', 'Buñuelos de viento'],
        ['Coscorões', 'Masa fina y crujiente, frita, con azúcar y canela', 'Orejas de carnaval'],
        ['Azevias', 'Empanadillas fritas con relleno dulce de garbanzo o de boniato', 'Empanadillas dulces'],
        ['Arroz doce', 'Arroz con leche, con limón y canela por encima', 'Arroz con leche'],
        ['Aletria', 'Fideos finos cocidos en leche con huevo, limón y canela', 'Arroz con leche, pero con fideos'],
        ['Bolo-rei', 'Corona de masa dulce con fruta escarchada y frutos secos por encima', 'Roscón de Reyes, sin relleno de nata'],
        ['Bolo-rainha', 'La misma corona, sin fruta escarchada y con más frutos secos', 'No tiene equivalente directo'],
      ] },
      { tipo: 'parrafo', texto: 'Las rabanadas, las filhós y los sonhos son sobre todo de casa: con almíbar o con azúcar y canela, más gruesas o más finas según quién las haga. En algunas zonas del norte y del centro las filhós se estiran sobre la rodilla, y por eso las llaman filhós de joelho. En el Alentejo hay una variante de las azevias que llaman empanadilhas.' },

      { tipo: 'subtitulo', texto: 'El bolo-rei, de Francia a la mesa portuguesa' },
      { tipo: 'parrafo', texto: 'Es una corona de masa dulce con fruta escarchada y frutos secos por encima. La Confeitaria Nacional, en la Praça da Figueira, dice que fue ella quien trajo la receta de Francia, en 1875, y desde Lisboa se extendió al resto del país.' },
      { tipo: 'parrafo', texto: 'Durante años llevó dentro una fava, una haba seca, y un pequeño regalo, el brinde. A quien le salía la fava le tocaba pagar el bolo-rei del año siguiente. Hoy ya no se meten dentro, por seguridad alimentaria.' },
      { tipo: 'parrafo', texto: 'Con la República, en 1910, la palabra «rei» dejó de sentar bien y hubo pastelerías que lo vendieron como bolo nacional o bolo de Arriaga, por Manuel de Arriaga, el primer presidente.' },
      { tipo: 'parrafo', texto: 'El bolo-rainha es la misma corona sin fruta escarchada y con más frutos secos. Si la fruta confitada no te gusta, es el que tienes que pedir.' },
      { tipo: 'parrafo', texto: 'El bolo-rei hay que probarlo, aunque a mí personalmente no me encanta. Para mí, el dulce más rico que hay sigue siendo el pastel de nata, y ese se come todo el año.' },
      { tipo: 'enlace', texto: 'Dónde probar los pastéis de nata y qué los hace distintos.', href: '/blog/pasteles-de-belem', label: 'Pastéis de Belém' },

      { tipo: 'subtitulo', texto: 'Dónde probarlos en Lisboa' },
      { tipo: 'parrafo', texto: 'El bolo-rei lo tienen casi todas las pastelarias de Lisboa desde noviembre hasta Reyes, y también los supermercados. En muchas pastelarias lo venden por porciones, así que no hace falta comprar uno entero para probarlo. En diciembre también es fácil encontrar rabanadas y sonhos.' },
      { tipo: 'parrafo', texto: 'Si quieres el de la casa que dice haberlo traído, la Confeitaria Nacional está en la Praça da Figueira, al lado del Rossio, donde está el mercado de Navidad hasta el 21 de diciembre.' },
      { tipo: 'parrafo', texto: 'Para el bacalao de la consoada, ten en cuenta que el 24 por la noche es una cena de familia y no todos los restaurantes abren: míralo antes de dar por hecho que encontrarás mesa.' },
      { tipo: 'enlace', texto: 'Qué abre el 24, el 25 y el 31 de diciembre, y las fechas de luces y mercados.', href: '/blog/lisboa-en-navidad', label: 'Lisboa en Navidad 2026' },
      { tipo: 'enlace', texto: 'El resto de la cocina portuguesa, plato a plato.', href: '/blog/gastronomia-portuguesa-guia', label: 'Gastronomía portuguesa: qué comer y dónde' },
    ],
  },
  'portugal-en-7-dias': {
    titulo: 'Portugal en 7 días: una ruta realista por Lisboa, Sintra y Oporto',
    descripcion: 'Itinerario de Portugal en 7 días para una primera visita: Lisboa, Sintra y Oporto con dos bases, un solo traslado grande y alternativas para Coimbra o el Duero.',
    subtitulo: '7 días · 2 bases · 1 gran traslado. Lisboa → Sintra → Oporto, con margen para disfrutar el viaje en vez de pasar la semana haciendo y deshaciendo maletas.',
    seoTitle: 'Portugal en 7 días: ruta por Lisboa, Sintra y Oporto',
    metaDescription: 'Portugal en 7 días: ruta realista por Lisboa, Sintra y Oporto. Qué hacer cada día, dónde dormir, cómo moverte y qué quitar para no ir corriendo.',
    imagen: '/images/commons/sintra-palacio-pena-wikimedia.webp',
    imageAlt: 'Palácio da Pena en Sintra, una de las paradas de la ruta de siete días por Portugal',
    categoria: 'Portugal',
    fecha: '14 Oct 2026',
    fechaActualizacion: 'Actualizado en octubre de 2026',
    dateModified: '2026-10-14',
    minutos: 15,
    resumen: [
      'Para una primera semana, haría dos bases: Lisboa y Oporto. Sintra funciona como excursión desde Lisboa y evita una tercera mudanza.',
      'La ruta más limpia es entrar por Lisboa y salir por Oporto, o al revés, para no perder el último día regresando al punto de partida.',
      'Coimbra y el valle del Duero pueden entrar, pero no los metería a los dos a la fuerza si solo tienes siete días completos.',
    ],
    links: [
      { href: '/portugal', label: 'Guía de Portugal: rutas y consejos' },
      { href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal' },
      { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/estacion-oriente-lisboa', label: 'Estación de Oriente: trenes y conexiones' },
      { href: '/blog/lisboa-vs-porto', label: 'Lisboa vs Oporto' },
    ],
    fuentes: [
      { label: 'Visit Portugal: cómo llegar y moverse por Portugal', href: 'https://www.visitportugal.com/es/sobre-portugal/como-chegar' },
      { label: 'CP: Bilhete Promo en Alfa Pendular e Intercidades', href: 'https://www.cp.pt/info/w/bilhete-promo' },
      { label: 'CP: Alfa Pendular', href: 'https://www.cp.pt/info/alfa-pendular' },
      { label: 'Parques de Sintra: billetes del Palácio da Pena', href: 'https://www.parquesdesintra.pt/pt/planear-a-visita/bilhetes-palacio-da-pena/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Si tienes siete días para conocer Portugal por primera vez, el error más fácil es mirar el mapa y pensar que cabe todo. Lisboa, Sintra, Óbidos, Coimbra, Oporto, Braga, Guimarães y el Duero aparecen relativamente cerca, pero una semana así termina siendo una colección de estaciones, check-ins y maletas.' },
      { tipo: 'parrafo', texto: 'Yo haría algo más simple: Lisboa como primera base, Sintra como excursión y Oporto como segunda base. Con eso conoces dos ciudades muy distintas, haces una de las excursiones más importantes del país y solo necesitas un traslado largo entre hoteles.' },

      { tipo: 'subtitulo', texto: 'Portugal en 7 días: la ruta que recomiendo' },
      { tipo: 'tabla', texto: 'Ruta de una semana por Portugal', columnas: ['Día', 'Base', 'Plan', 'Movimiento'], filas: [
        ['1', 'Lisboa', 'Llegada + Baixa, Chiado y primer mirador', 'A pie + Metro si hace falta'],
        ['2', 'Lisboa', 'Alfama, Castelo y Graça', 'Principalmente a pie'],
        ['3', 'Lisboa', 'Belém + ribera + tarde libre', 'Tranvía, tren o bus según la zona'],
        ['4', 'Lisboa', 'Sintra: Pena + centro + una segunda visita bien elegida', 'Tren urbano desde Lisboa'],
        ['5', 'Oporto', 'Tren Lisboa → Oporto + Ribeira al llegar', 'Alfa Pendular o Intercidades'],
        ['6', 'Oporto', 'Centro, Clérigos, Bolhão, São Bento y Gaia', 'A pie + Metro si hace falta'],
        ['7', 'Oporto', 'Oporto con calma o Duero si tu vuelo sale tarde/al día siguiente', 'Según el plan elegido'],
      ] },
      { tipo: 'nota', texto: 'Esta ruta supone siete días de viaje y seis noches. Si tus vuelos te dejan solo cinco días útiles, elimina antes una excursión que recortar Lisboa y Oporto hasta convertirlas en escalas.' },

      { tipo: 'subtitulo', texto: 'La mejor jugada: entrar por Lisboa y salir por Oporto' },
      { tipo: 'parrafo', texto: 'Si el precio del vuelo lo permite, buscaría un billete multidestino: llegada a Lisboa y regreso desde Oporto, o al revés. Así el trayecto entre ambas ciudades forma parte natural del viaje y no tienes que gastar medio día regresando al aeropuerto inicial.' },
      { tipo: 'parrafo', texto: 'Si tus vuelos son ida y vuelta por Lisboa, la ruta sigue funcionando, pero dejaría margen suficiente el último día para volver desde Oporto. No compraría un tren que llegue a Lisboa pegado a la salida del vuelo: una incidencia ferroviaria puede convertir el ahorro en un problema.' },

      { tipo: 'subtitulo', texto: 'Día 1: llegar a Lisboa sin querer verlo todo' },
      { tipo: 'parrafo', texto: 'El primer día lo usaría para orientarte. Si llegas antes de media tarde, Baixa, Chiado y uno de los miradores te dan una primera lectura de la ciudad sin obligarte a cruzarla varias veces. Si llegas tarde, cena cerca del alojamiento y guarda energía.' },
      { tipo: 'parrafo', texto: 'Lisboa tiene desnivel y adoquines; eso cambia mucho la sensación de las distancias. El primer día no es el momento de encadenar Belém, Alfama y Bairro Alto solo porque Google Maps diga que todo está relativamente cerca.' },
      { tipo: 'enlace', texto: 'Si todavía no sabes qué transporte usar según la zona, aquí está la guía que compara Metro, tranvía, bus y tren.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa en 2026' },

      { tipo: 'subtitulo', texto: 'Día 2: Alfama, Castelo y Graça' },
      { tipo: 'parrafo', texto: 'Dedicaría el segundo día a la parte histórica y más inclinada de Lisboa. Alfama funciona mucho mejor cuando la recorres con tiempo que cuando intentas tachar cinco miradores seguidos. Empieza abajo o arriba según dónde duermas y construye el recorrido para no subir la misma cuesta dos veces.' },
      { tipo: 'lista', items: [
        'Alfama y sus calles interiores.',
        'Sé de Lisboa y entorno de Portas do Sol.',
        'Castelo de São Jorge si te interesa entrar; si no, aprovecha ese tiempo en el barrio.',
        'Graça y un mirador para terminar la tarde.',
      ] },

      { tipo: 'subtitulo', texto: 'Día 3: Belém y una tarde menos programada' },
      { tipo: 'parrafo', texto: 'Belém merece un bloque propio porque está apartado del casco histórico. Jerónimos, la ribera, Torre de Belém y los pasteles pueden ocupar buena parte del día si entras a monumentos y hay colas.' },
      { tipo: 'parrafo', texto: 'No llenaría además la noche de reservas. Una tarde con margen para volver al centro, sentarte a comer o repetir una zona que te gustó es precisamente lo que evita que el viaje se sienta como un itinerario escolar.' },

      { tipo: 'subtitulo', texto: 'Día 4: Sintra sin intentar visitar cuatro palacios' },
      { tipo: 'parrafo', texto: 'Sintra es la excursión que sí mantendría en una primera semana. Puedes llegar en tren desde Lisboa y dormir otra vez en la misma habitación, así que ganas un destino importante sin añadir equipaje ni otro check-in.' },
      { tipo: 'parrafo', texto: 'La hora del Palácio da Pena condiciona el día. Parques de Sintra trabaja con entrada fechada y con hora para el interior del palacio, así que organizaría la excursión alrededor de esa reserva. Después elegiría solo una segunda visita fuerte o el centro histórico.' },
      { tipo: 'tip', texto: 'Pena + Quinta da Regaleira ya pueden llenar un día. Añadir además Castelo dos Mouros, Palácio Nacional y Cabo da Roca porque “están cerca” es exactamente el tipo de plan que evitaría.' },
      { tipo: 'enlace', texto: 'Tengo una guía aparte con el tren, la reserva de Pena y cómo ordenar el día para no correr.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa: cómo organizar un día' },

      { tipo: 'subtitulo', texto: 'Día 5: Lisboa a Oporto en tren' },
      { tipo: 'parrafo', texto: 'Aquí haría el único traslado grande entre alojamientos. CP opera Alfa Pendular e Intercidades entre los grandes ejes del país, y para una ruta Lisboa–Oporto el tren evita alquilar coche, conducir varias horas y buscar aparcamiento en dos ciudades donde no lo necesitas para visitar el centro.' },
      { tipo: 'parrafo', texto: 'Comprueba siempre la estación exacta. En Lisboa pueden aparecer Oriente y Santa Apolónia según el servicio; en el área de Oporto, Campanhã es la gran estación ferroviaria y desde allí continúas hacia el centro según tu alojamiento.' },
      { tipo: 'parrafo', texto: 'CP mantiene Bilhetes Promo para Alfa Pendular e Intercidades con compra anticipada. En octubre de 2026 la oferta regular anuncia descuentos de hasta el 65 % para plazas promocionales compradas con al menos cinco días de antelación, sujetas a disponibilidad. No construiría el presupuesto suponiendo que ese descuento estará disponible en tu tren.' },
      { tipo: 'enlace', texto: 'Si quieres comparar tren, bus y coche antes de decidir, esta guía explica cuándo elegir cada opción en Portugal.', href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal en 2026' },

      { tipo: 'subtitulo', texto: '¿Parar en Coimbra el día 5?' },
      { tipo: 'parrafo', texto: 'Se puede, pero no lo convertiría en obligación. Coimbra está en el eje entre Lisboa y Oporto y es una ciudad con suficiente peso para merecer una visita. El problema no es la distancia: es que una parada intermedia añade gestión de equipaje, tiempos de conexión y otra jornada estructurada alrededor del reloj.' },
      { tipo: 'parrafo', texto: 'Si Coimbra te interesa especialmente, sí la incluiría y aceptaría que el día 5 sea de traslado y ciudad. Si lo que quieres es una primera semana equilibrada, iría directo a Oporto y guardaría Coimbra para una ruta de 10 días.' },

      { tipo: 'subtitulo', texto: 'Día 6: Oporto sin cruzar el Duero cinco veces' },
      { tipo: 'parrafo', texto: 'Oporto invita a caminar, pero también tiene desnivel. Organizaría el día por zonas: Bolhão y Santa Catarina, São Bento y Clérigos, bajada hacia Ribeira y, cuando tenga sentido, cruzar a Gaia. El objetivo es evitar subir y bajar entre los mismos puntos únicamente porque una lista de imprescindibles los ordenó así.' },
      { tipo: 'parrafo', texto: 'No necesitas llenar cada hora con bodegas. Si quieres visitar una, reserva una que de verdad te interese y deja tiempo para caminar por la ribera. Oporto funciona mejor con espacio entre visitas.' },

      { tipo: 'subtitulo', texto: 'Día 7: Oporto tranquilo o valle del Duero' },
      { tipo: 'parrafo', texto: 'Aquí depende de tu vuelo y de lo que te motive. Si sales ese mismo día, me quedaría en Oporto. Si duermes una noche más o vuelas muy tarde, puedes valorar una salida hacia el Duero, pero sabiendo que ya convierte el último día en otra excursión con horarios.' },
      { tipo: 'parrafo', texto: 'Muchos itinerarios de siete días presentan el Duero como obligatorio. Yo no. Si te interesa especialmente el vino y el paisaje, mételo. Si tu prioridad son las ciudades y viajar sin correr, quédate en Oporto y úsalo como motivo para volver.' },

      { tipo: 'subtitulo', texto: 'La alternativa si tus vuelos son ida y vuelta por Lisboa' },
      { tipo: 'tabla', texto: 'Versión circular de la ruta', columnas: ['Día', 'Plan'], filas: [
        ['1–3', 'Lisboa'],
        ['4', 'Sintra y regreso a Lisboa'],
        ['5', 'Tren temprano a Oporto'],
        ['6', 'Oporto'],
        ['7', 'Regreso a Lisboa con margen amplio antes del vuelo o noche final en Lisboa'],
      ] },
      { tipo: 'parrafo', texto: 'Pierdes algo de tiempo frente al billete multidestino, pero sigue siendo mucho más limpio que añadir Coimbra, Braga y Óbidos solo para decir que los viste.' },

      { tipo: 'subtitulo', texto: 'Dónde dormir para perder menos tiempo' },
      { tipo: 'lista', items: [
        'Lisboa: prioriza una zona conectada a Metro o a un eje útil para tu ruta, no solo el precio del hotel.',
        'Oporto: si vas a caminar el centro, no necesitas dormir junto a Campanhã; mira cómo llegarás desde la estación y al aeropuerto.',
        'Sintra: en esta propuesta no cambiaría de hotel; vuelves a Lisboa el mismo día.',
      ] },

      { tipo: 'subtitulo', texto: 'Cuánto reservar con antelación' },
      { tipo: 'lista', items: [
        'Palácio da Pena: reserva con hora si vas a entrar al interior.',
        'Tren Lisboa–Oporto: compara horarios cuando tengas vuelos y hoteles definidos; los descuentos promocionales de CP dependen de antelación y plazas.',
        'Alojamiento: cuanto más rígidas sean tus fechas, menos dejaría Lisboa y Oporto para última hora.',
        'Bodega o experiencia concreta en Oporto: reserva solo lo que realmente quieras hacer; no llenes el viaje de horarios cerrados.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué no metería en esta semana' },
      { tipo: 'parrafo', texto: 'No intentaría sumar Algarve, Braga, Guimarães, Óbidos, Nazaré y Évora a esta misma ruta. Todos pueden merecer el viaje; el problema es el tiempo. Portugal no se disfruta mejor por haber dormido cada noche en un sitio distinto.' },
      { tipo: 'parrafo', texto: 'Si tienes diez días, el escenario cambia y ahí sí podemos abrir la ruta con Coimbra, Duero, Alentejo o una tercera base. Con siete, prefiero que recuerdes Lisboa y Oporto antes que recordar siete estaciones.' },

      { tipo: 'subtitulo', texto: 'Mi recomendación final para una primera vez' },
      { tipo: 'parrafo', texto: 'Entraría por Lisboa, dormiría cuatro noches allí contando la excursión a Sintra, viajaría a Oporto el quinto día y pasaría las dos últimas noches en Oporto. Si puedo salir del país desde Oporto, mejor. Esa es la versión que menos energía desperdicia y la que deja margen para que el viaje se sienta como un viaje, no como una lista.' },
      { tipo: 'enlace', texto: 'Desde la portada de Portugal puedes seguir con transporte, pagos y escapadas según vayas cerrando la ruta.', href: '/portugal', label: 'Volver a la guía de Portugal' },
    ],
  },
  'como-moverse-por-portugal': {
    titulo: 'Cómo moverse por Portugal en 2026: tren, bus o coche',
    descripcion: 'Cómo moverte por Portugal en 2026: trenes CP, autobuses, coche, peajes y qué opción elegir para Lisboa, Oporto, Coimbra, Algarve y otras rutas.',
    subtitulo: 'Portugal parece pequeño en el mapa, pero elegir mal el transporte puede hacerte perder horas. Esta guía separa los trayectos donde el tren funciona muy bien de los que salen mejor en bus o coche.',
    seoTitle: 'Cómo moverse por Portugal en 2026: tren, bus o coche',
    metaDescription: 'Cómo moverse por Portugal en 2026: trenes CP, autobuses, coche, peajes y qué opción elegir para Lisboa, Oporto, Coimbra, Algarve y otras rutas.',
    imagen: '/images/lisboa-originales/estacion-oriente-lisboa/estacion-oriente-lisboa-tren-cubierta-calatrava.jpg',
    imageAlt: 'Andenes y cubierta de la estación de Oriente, uno de los grandes nudos ferroviarios de Portugal',
    categoria: 'Portugal',
    fecha: '14 Oct 2026',
    fechaActualizacion: 'Actualizado en octubre de 2026',
    dateModified: '2026-10-14',
    minutos: 12,
    resumen: [
      'Para unir Lisboa, Coimbra y Oporto, el tren suele ser la opción más cómoda para un primer viaje.',
      'El autobús gana valor cuando buscas precio o vas a localidades donde el ferrocarril no llega de forma directa.',
      'El coche empieza a compensar cuando la ruta tiene varias paradas, zonas rurales, playas o pueblos fuera de los grandes ejes.',
    ],
    links: [
      { href: '/blog/portugal-en-7-dias', label: 'Portugal en 7 días: ruta completa' },
      { href: '/portugal', label: 'Guía de Portugal: rutas y consejos' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/estacion-oriente-lisboa', label: 'Cómo usar la estación de Oriente' },
      { href: '/blog/como-pagar-en-portugal', label: 'Cómo pagar en Portugal' },
      { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
      { href: '/blog/que-ver-cascais-desde-lisboa', label: 'Cascais desde Lisboa' },
    ],
    fuentes: [
      { label: 'Visit Portugal: cómo llegar y moverse por Portugal', href: 'https://www.visitportugal.com/es/sobre-portugal/como-chegar' },
      { label: 'CP: Alfa Pendular', href: 'https://www.cp.pt/info/alfa-pendular' },
      { label: 'CP: Intercidades', href: 'https://www.cp.pt/info/intercidades' },
      { label: 'CP: Bilhete Promo', href: 'https://www.cp.pt/info/w/bilhete-promo' },
      { label: 'Portugal Tolls: peajes y medios de pago', href: 'https://www.portugaltolls.com/pt-pt' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Si vienes a Portugal por primera vez, mi consejo es no alquilar coche automáticamente ni asumir que todo se resuelve en tren. La red funciona muy bien en algunos corredores y bastante peor para ciertos pueblos, playas o rutas con varias paradas. La decisión correcta depende más del recorrido que del país en general.' },

      { tipo: 'subtitulo', texto: 'La respuesta corta: qué transporte elegir en Portugal' },
      { tipo: 'tabla', texto: 'Comparativa rápida de transportes para viajar por Portugal', columnas: ['Opción', 'Cuándo la elegiría', 'Lo que debes tener en cuenta'], filas: [
        ['Tren', 'Lisboa–Coimbra–Oporto, Lisboa–Faro y ciudades conectadas por los grandes ejes', 'Muy cómodo entre centros urbanos; los mejores precios de larga distancia dependen de antelación y disponibilidad.'],
        ['Autobús', 'Pueblos sin tren directo, viajes baratos y rutas donde la estación ferroviaria queda mal situada', 'Compara horarios: frecuencia y punto de salida cambian mucho según el destino.'],
        ['Coche', 'Alentejo, costa, interior, playas y rutas con varias paradas', 'Aparcamiento, combustible y peajes pueden cambiar por completo el coste real.'],
        ['Avión', 'Madeira, Azores o conexiones donde el tiempo pesa más que el coste', 'No lo usaría entre Lisboa y Oporto salvo una necesidad concreta: aeropuerto y controles eliminan buena parte de la ventaja.'],
      ] },

      { tipo: 'subtitulo', texto: 'Viajar en tren por Portugal' },
      { tipo: 'parrafo', texto: 'CP, Comboios de Portugal, opera los servicios ferroviarios del país. Para un viajero hay tres nombres que conviene reconocer: Alfa Pendular, Intercidades y los servicios regionales o urbanos. Visit Portugal identifica al Alfa Pendular como el enlace ferroviario más rápido entre Lisboa, el norte y el Algarve, con paradas en ciudades como Coimbra y Aveiro; Intercidades cubre varios de los grandes ejes nacionales.' },
      { tipo: 'parrafo', texto: 'En una ruta clásica Lisboa–Coimbra–Oporto, yo miraría primero el tren. Sales de una estación conectada al transporte urbano, llegas a otra ciudad sin conducir y evitas sumar aparcamiento, peajes y devolución de coche. Para Lisboa–Faro también existen servicios de larga distancia, aunque la mejor opción cambia si después quieres recorrer muchas playas del Algarve.' },
      { tipo: 'parrafo', texto: 'Hay una diferencia importante entre comprar el tren cuando ya estás allí y planificarlo. CP mantiene Bilhetes Promo para Alfa Pendular e Intercidades: en octubre de 2026 informa de descuentos de hasta el 65 % para determinados lugares promocionales comprados con al menos 5 días de antelación, dentro de una ventana de hasta 60 días. Son plazas limitadas, así que no usaría ese porcentaje como precio garantizado.' },

      { tipo: 'subtitulo', texto: 'Cuándo elegir autobús' },
      { tipo: 'parrafo', texto: 'El autobús deja de ser una opción secundaria en cuanto sales de los grandes ejes ferroviarios. Visit Portugal señala servicios regulares que conectan ciudades, pueblos y localidades del país y remite, entre otros, a Rede Expressos y FlixBus para consultar rutas y precios.' },
      { tipo: 'parrafo', texto: 'Para destinos como Óbidos o Nazaré desde Lisboa, el bus puede resultar mucho más práctico que intentar construir el viaje alrededor del tren. También merece la pena comparar autobús y tren cuando el precio importa más que unos minutos de diferencia.' },
      { tipo: 'parrafo', texto: 'No compraría un billete por la marca sin mirar el punto exacto de salida y llegada. Dos servicios que parecen equivalentes pueden dejarte en lugares bastante distintos, y ese último tramo puede ser la diferencia entre una ruta cómoda y empezar el día buscando otro transporte.' },

      { tipo: 'subtitulo', texto: 'Cuándo alquilar coche en Portugal' },
      { tipo: 'parrafo', texto: 'El coche tiene sentido cuando quieres que el trayecto sea parte del viaje. Si vas a enlazar pueblos del Alentejo, playas, zonas rurales o varias paradas pequeñas en un mismo día, la libertad puede compensar claramente. Para hacer únicamente Lisboa, Coimbra y Oporto, en cambio, yo no lo alquilaría por sistema.' },
      { tipo: 'parrafo', texto: 'Antes de reservar, suma el coste completo: alquiler, combustible, aparcamiento y peajes. Portugal combina autopistas con distintos sistemas de cobro y Portugal Tolls mantiene la información oficial para vehículos con matrícula extranjera y los medios de pago disponibles en las vías con peaje electrónico. Si alquilas el coche dentro de Portugal, pregunta a la compañía cómo se gestionan los peajes antes de salir del mostrador.' },

      { tipo: 'subtitulo', texto: 'Qué elegir en las rutas más habituales' },
      { tipo: 'lista', items: [
        'Lisboa → Oporto: empezaría comparando Alfa Pendular e Intercidades; para la mayoría de primeros viajes, el tren es mi opción base.',
        'Lisboa → Coimbra: el tren encaja muy bien si la ciudad forma parte de una ruta hacia el norte.',
        'Lisboa → Sintra: tren suburbano; no necesitas alquilar coche solo por esta excursión.',
        'Lisboa → Cascais: tren desde Cais do Sodré para una visita normal; luego puedes resolver la costa con transporte local, bici, taxi o VTC según el plan.',
        'Lisboa → Évora: compara tren y autobús por horario; el coche gana si Évora es solo una parada dentro de una ruta por el Alentejo.',
        'Lisboa → Óbidos o Nazaré: mira primero las conexiones de autobús; suelen encajar mejor en una excursión que el ferrocarril.',
        'Lisboa → Algarve: tren o bus si vas a una base concreta; coche si tu prioridad es recorrer varias playas y pueblos.',
        'Portugal continental → Madeira o Azores: aquí ya hablamos de avión; son archipiélagos y no forman parte de la red ferroviaria continental.',
      ] },

      { tipo: 'subtitulo', texto: 'Lisboa, Oriente y Santa Apolónia: no reserves sin mirar la estación' },
      { tipo: 'parrafo', texto: 'Uno de los errores más fáciles es buscar “tren Lisboa Oporto” y fijarse solo en la hora. Lisboa tiene más de una estación relevante para larga distancia. Oriente es un gran nudo de tren, Metro y autobuses; Santa Apolónia también aparece en numerosas conexiones. Revisa siempre desde qué estación sale tu servicio y cuál te conviene según el alojamiento.' },
      { tipo: 'enlace', texto: 'Si tu tren sale o llega por Oriente, tengo una guía aparte para entender la estación sin perder tiempo cambiando entre Metro, tren y autobús.', href: '/blog/estacion-oriente-lisboa', label: 'Ver la guía de la estación de Oriente' },

      { tipo: 'subtitulo', texto: 'Cómo comprar más barato sin complicarte el viaje' },
      { tipo: 'lista', items: [
        'Mira primero el recorrido completo y después el precio: ahorrar unos euros no compensa si añades dos transbordos absurdos.',
        'En Alfa Pendular e Intercidades, comprueba los Bilhetes Promo de CP con antelación; la disponibilidad es limitada.',
        'Compara tren y autobús en rutas interurbanas, sobre todo si viajas solo y llevas poco equipaje.',
        'Si alquilas coche, calcula aparcamiento y peajes antes de decidir que es la opción barata.',
        'No alquiles coche para los días completos en el centro de Lisboa solo porque lo necesitarás más adelante: muchas veces sale mejor recogerlo al abandonar la ciudad.',
      ] },

      { tipo: 'subtitulo', texto: 'Los errores que intentaría evitar' },
      { tipo: 'lista', items: [
        'Montar una ruta Lisboa–Oporto–Algarve en pocos días solo porque Portugal se ve pequeño en el mapa.',
        'Comprar el tren sin comprobar la estación exacta de salida.',
        'Asumir que todos los pueblos turísticos tienen una conexión ferroviaria cómoda.',
        'Entrar en una autopista de peaje con un coche extranjero sin haber entendido antes el sistema de pago.',
        'Quedarte únicamente con el precio del billete y olvidar el tiempo y coste para llegar a la terminal.',
      ] },

      { tipo: 'subtitulo', texto: 'Cómo organizaría un primer viaje por Portugal' },
      { tipo: 'parrafo', texto: 'Si tienes una semana y es tu primera vez, prefiero construir la ruta alrededor de pocas bases y buenos enlaces antes que coleccionar ciudades. Lisboa puede cubrir varios días y además darte acceso a Sintra y Cascais. Desde ahí, Coimbra y Oporto encajan de forma natural hacia el norte. El Algarve, el Alentejo o las islas merecen entrar cuando el número de días permite hacerlo sin convertir el viaje en una mudanza diaria.' },
      { tipo: 'parrafo', texto: 'Si todavía no tienes clara la ruta, empezaría por decidir cuántos días vas a dedicar a Lisboa y si después quieres seguir hacia el norte, el Algarve o hacer solo escapadas de un día. Esa decisión cambia bastante qué transporte compensa.' },
      { tipo: 'enlace', texto: 'En la guía de Portugal tienes juntas las rutas, escapadas y consejos prácticos para seguir organizando el viaje.', href: '/portugal', label: 'Ver la guía de Portugal' },
    ],
  },
  'casa-cristiano-ronaldo-portugal-quinta-da-marinha': {
    titulo: 'La zona de Portugal donde Cristiano Ronaldo tiene una mansión: así es Quinta da Marinha',
    descripcion: 'Quinta da Marinha, en Cascais, es la zona donde medios portugueses sitúan una de las mansiones de Cristiano Ronaldo. Te cuento dónde queda, por qué es una de las áreas más exclusivas de Portugal y qué puedes conocer alrededor.',
    subtitulo: 'Cristiano Ronaldo es el gancho, pero lo interesante está alrededor: costa atlántica, campos de golf, naturaleza y una parte de Cascais que muchos visitantes ni siquiera ubican en el mapa.',
    seoTitle: 'Casa de Cristiano Ronaldo en Portugal: Quinta da Marinha',
    metaDescription: 'La mansión de Cristiano Ronaldo en Portugal está vinculada a Quinta da Marinha, Cascais. Dónde queda, cómo es la zona y qué puedes visitar cerca.',
    imagen: '/images/actividades/cascais-centro-historico.webp',
    imageAlt: 'Costa y centro de Cascais, municipio donde se encuentra Quinta da Marinha',
    categoria: 'Portugal',
    fecha: '14 Oct 2026',
    fechaActualizacion: 'Actualizado en octubre de 2026',
    dateModified: '2026-10-14',
    minutos: 7,
    resumen: [
      'Medios portugueses sitúan la mansión de Cristiano Ronaldo en Quinta da Marinha, una zona de Cascais junto al Atlántico.',
      'Quinta da Marinha no es una atracción dedicada a Ronaldo: es una zona residencial y turística con hoteles, golf y espacios junto a la costa.',
      'Si vas desde Lisboa, tiene más sentido combinar la curiosidad con un día completo por Cascais y la costa que desplazarte únicamente por la casa.',
    ],
    links: [
      { href: '/portugal', label: 'Viajar por Portugal: rutas y consejos' },
      { href: '/blog/que-ver-cascais-desde-lisboa', label: 'Cascais desde Lisboa: qué ver y cómo organizar el día' },
      { href: '/blog/playas-cerca-lisboa', label: 'Playas cerca de Lisboa: cuál elegir' },
      { href: '/blog/excursiones-desde-lisboa', label: 'Excursiones desde Lisboa' },
    ],
    fuentes: [
      { label: 'A Bola: Ronaldo disfruta de la mansión de Cascais (14 julio 2026)', href: 'https://www.abola.pt/noticias/cristiano-ronaldo-descontrai-na-pista-de-bowling-da-mansao-de-cascais-2026071419552939962' },
      { label: 'Idealista: mansión de Ronaldo en Cascais terminada (7 enero 2026)', href: 'https://www.idealista.pt/news/imobiliario/habitacao/2026/01/07/73335-mansao-de-ronaldo-em-cascais-esta-pronta-custou-mais-que-o-previsto' },
      { label: 'Visit Cascais: Quinta da Marinha', href: 'https://www.visitcascais.com/pt/partners/kimpton-quinta-da-marinha' },
      { label: 'Visit Cascais: Quinta da Marinha Golf Course', href: 'https://www.visitcascais.com/pt/partners/quinta-da-marinha-golf-course' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Cristiano Ronaldo podía tener una casa prácticamente en cualquier parte de Portugal. Una de las propiedades que más atención ha generado en los últimos años está en Cascais, concretamente en Quinta da Marinha. Y aunque el nombre del futbolista es lo que hace que mucha gente busque esta zona, a mí me parece más interesante entender por qué alguien con tantas opciones termina mirando hacia esta parte de la costa portuguesa.' },

      { tipo: 'subtitulo', texto: '¿Dónde está la casa de Cristiano Ronaldo en Portugal?' },
      { tipo: 'parrafo', texto: 'Medios portugueses como A Bola e Idealista sitúan la propiedad en Quinta da Marinha, dentro del municipio de Cascais. En enero de 2026 se informó de que las obras estaban terminadas después de varios años de construcción, y en julio A Bola publicó que Ronaldo y su familia estaban pasando unos días allí.' },
      { tipo: 'parrafo', texto: 'No voy a publicar una dirección privada ni indicaciones para acercarse a una vivienda particular. Para un viajero, lo útil es saber dónde está Quinta da Marinha y qué tiene alrededor, porque esa parte sí se puede conocer sin convertir la visita en una búsqueda de la casa de nadie.' },

      { tipo: 'subtitulo', texto: 'Qué es Quinta da Marinha' },
      { tipo: 'parrafo', texto: 'Quinta da Marinha está en Cascais, en una franja verde cercana al Atlántico. La zona combina viviendas de alto nivel, hoteles, golf, clubes deportivos y naturaleza. Visit Cascais presenta el área precisamente alrededor de esa mezcla de océano, bosque, deporte y alojamiento de gama alta.' },
      { tipo: 'parrafo', texto: 'No tiene el ambiente del centro histórico de Cascais. Aquí hay más espacio, menos calles comerciales y una sensación mucho más residencial. Si llegas esperando una plaza llena de cafés y fachadas portuguesas, esta no es esa parte de Cascais.' },

      { tipo: 'subtitulo', texto: 'Por qué esta zona se asocia al lujo en Portugal' },
      { tipo: 'parrafo', texto: 'Quinta da Marinha lleva años vinculada al mercado residencial de alta gama de Cascais. Hay campos de golf con vistas al Atlántico y a la Serra de Sintra, hoteles de cinco estrellas y urbanizaciones rodeadas de zonas verdes. Esa combinación de costa, privacidad relativa y proximidad a Lisboa ayuda a entender por qué la zona aparece con frecuencia cuando se habla de vivienda de lujo en Portugal.' },
      { tipo: 'parrafo', texto: 'Sobre la casa de Ronaldo circulan cifras muy distintas. Idealista informó en enero de 2026 de un coste aproximado de 35 millones de euros y A Bola volvió a citar esa cifra en julio. Prefiero tratarla como una estimación publicada, no como un precio oficial confirmado por el propio futbolista.' },

      { tipo: 'subtitulo', texto: '¿Se puede visitar Quinta da Marinha?' },
      { tipo: 'parrafo', texto: 'Sí puedes pasar por la zona y utilizar negocios, hoteles o instalaciones abiertas al público, pero Quinta da Marinha no funciona como una atracción turística dedicada a Cristiano Ronaldo. No existe una visita oficial a su vivienda ni tendría sentido organizar el día alrededor de una propiedad privada.' },
      { tipo: 'parrafo', texto: 'Si te genera curiosidad, úsala como una excusa para conocer otra cara de Cascais: la parte atlántica, los pinares, los campos de golf y la carretera que continúa hacia Guincho. Ahí el paseo empieza a tener mucho más sentido.' },

      { tipo: 'subtitulo', texto: 'Qué ver cerca de Quinta da Marinha' },
      { tipo: 'lista', items: [
        'Centro de Cascais: para caminar, comer y ver la parte más urbana e histórica de la visita.',
        'Boca do Inferno: uno de los puntos costeros más conocidos de Cascais y una parada lógica antes de continuar hacia el oeste.',
        'Praia do Guincho: una playa abierta al Atlántico, muy distinta de las pequeñas playas del centro de Cascais.',
        'Parque Natural de Sintra-Cascais: el paisaje alrededor explica mejor esta zona que cualquier recorrido buscando mansiones.',
        'La costa entre Cascais y Guincho: si el tiempo acompaña, es la parte del día que yo priorizaría.',
      ] },
      { tipo: 'enlace', texto: 'Si quieres convertir esta curiosidad en un día que realmente merezca la pena, aquí tienes cómo organizar Cascais desde Lisboa.', href: '/blog/que-ver-cascais-desde-lisboa', label: 'Ver mi guía de Cascais desde Lisboa' },

      { tipo: 'subtitulo', texto: 'Cómo llegar desde Lisboa' },
      { tipo: 'parrafo', texto: 'Para una visita turística normal, lo más sencillo es llegar primero a Cascais en tren desde Cais do Sodré y organizar desde allí el resto del día. Quinta da Marinha queda fuera del centro y para continuar hacia esa zona o Guincho tendrás que combinar con transporte local, taxi, VTC, bicicleta o una ruta preparada de antemano.' },
      { tipo: 'parrafo', texto: 'Yo no plantearía el viaje como “Lisboa → casa de Cristiano → Lisboa”. Haría Lisboa → Cascais → costa → Guincho, y Quinta da Marinha quedaría dentro de ese recorrido si de verdad te interesa conocer la zona.' },

      { tipo: 'subtitulo', texto: '¿Merece la pena ir solo por Cristiano Ronaldo?' },
      { tipo: 'parrafo', texto: 'Para mí, no. Si tu única razón para desplazarte hasta esta parte de Cascais es intentar ver una casa privada desde fuera, hay planes mucho mejores para ese tiempo. Pero si ya vas a Cascais o a Guincho, saber que esta es la zona elegida para una de las propiedades de Cristiano Ronaldo añade una curiosidad y ayuda a entender el perfil que ha adquirido esta parte de Portugal.' },
      { tipo: 'parrafo', texto: 'Y justamente por eso quería contarlo: Portugal no es solo Lisboa, Oporto y monumentos. También hay lugares que la gente termina descubriendo porque una persona conocida los pone en el mapa. Quinta da Marinha es uno de esos casos.' },

      { tipo: 'enlace', texto: 'Si estás ampliando el viaje más allá de Lisboa, puedes seguir por estas escapadas que sí están pensadas para encajar en una ruta real.', href: '/blog/excursiones-desde-lisboa', label: 'Ver excursiones desde Lisboa' },
    ],
  },
  'restaurantes-romanticos-lisboa': {
    titulo: 'Restaurantes románticos en Lisboa: 6 opciones según el tipo de cita',
    descripcion: 'Una mesa dentro de las murallas del castillo, una cena en las alturas junto al Tajo o un bife en São Bento. Seis restaurantes para elegir según el plan de esa noche.',
    seoTitle: 'Restaurantes románticos en Lisboa: 6 opciones',
    metaDescription: 'Restaurantes románticos en Lisboa para una cena especial: vistas, ambiente íntimo, cocina portuguesa y experiencias de alta gama según tu tipo de cita.',
    imagen: '/images/fado-tasca-noche.jpg',
    imageAlt: 'Mesa preparada para una cena nocturna en Lisboa',
    categoria: 'Gastronomía',
    fecha: '15 Ene 2026',
    fechaActualizacion: 'Actualizado el 18 de diciembre de 2026',
    dateModified: '2026-12-18',
    minutos: 9,
    links: [
      { href: '/blog/lisboa-en-pareja', label: 'Planes para hacer en pareja en Lisboa' },
      { href: '/blog/vida-nocturna-lisboa', label: 'Vida nocturna en Lisboa' },
      { href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
      { href: '/blog/mejores-miradores-lisboa', label: 'Miradores para antes de cenar' },
      { href: '/donde-comer-en-lisboa', label: 'Guía completa para comer en Lisboa' },
    ],
    fuentes: [
      { label: 'Guía MICHELIN: Fifty Seconds', href: 'https://guide.michelin.com/pt/pt_PT/lisboa-region/lisboa/restaurant/fifty-seconds' },
      { label: 'Guía MICHELIN: Suba', href: 'https://guide.michelin.com/br/pt_BR/lisboa-region/lisboa/restaurant/suba' },
      { label: 'Guía MICHELIN: Henrique Sá Pessoa', href: 'https://guide.michelin.com/pt/pt_PT/lisboa-region/lisboa/restaurant/henrique-sa-pessoa' },
      { label: 'Visit Lisboa: 1147 Lisboa', href: 'https://www.visitlisboa.com/pt-pt/locais/1147-lisboa' },
      { label: 'Visit Lisboa: Café São Bento', href: 'https://www.visitlisboa.com/en/places/cafe-sao-bento' },
      { label: 'Visit Lisboa: Páteo Alfacinha', href: 'https://www.visitlisboa.com/en/places/pateo-alfacinha-restaurantes' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Para cenar con vistas al Tajo, la primera decisión es en qué parte de Lisboa quieres acabar la noche. Desde el castillo puedes bajar a pie hacia Alfama. Si eliges Fifty Seconds, estarás junto al río en el Parque das Nações, al otro lado de la ciudad.' },

      { tipo: 'subtitulo', texto: 'Fifty Seconds: para una cena panorámica de alta gama' },
      { tipo: 'parrafo', texto: 'Fifty Seconds está en la Torre Vasco da Gama, en Parque das Nações. La Guía MICHELIN lo clasifica expresamente como una opción romántica y destaca la experiencia de comer a gran altura con vistas sobre Lisboa. Es una elección para quien quiere que el restaurante sea el plan principal de la noche, no simplemente el lugar donde cenar entre dos actividades.' },
      { tipo: 'parrafo', texto: 'Por ubicación, tiene sentido combinarlo con un paseo por Parque das Nações antes de la reserva. Si te alojas en el centro histórico, calcula el desplazamiento de vuelta en vez de asumir que podrás terminar la noche caminando.' },

      { tipo: 'subtitulo', texto: 'Suba: palacio histórico y terraza sobre la ciudad' },
      { tipo: 'parrafo', texto: 'Suba está vinculado al Verride Palácio de Santa Catarina, en una zona muy cómoda para continuar la noche por Chiado, Bica o Cais do Sodré. MICHELIN lo presenta como romántico y destaca la terraza panorámica del edificio. Aquí la ventaja no es solo la vista: puedes construir una noche completa alrededor del barrio sin cruzar Lisboa después de cenar.' },

      { tipo: 'subtitulo', texto: 'Henrique Sá Pessoa: para una experiencia gastronómica centrada en la mesa' },
      { tipo: 'parrafo', texto: 'El restaurante Henrique Sá Pessoa, en Páteo Bagatela, aparece en la selección MICHELIN como romántico y ofrece una propuesta más enfocada en cocina de autor. Lo elegiría cuando la comida en sí es el centro de la cita y no necesitas estar junto a un mirador o una zona de bares para que la noche funcione.' },

      { tipo: 'subtitulo', texto: '1147 Lisboa: cenar dentro del Castelo con vistas' },
      { tipo: 'parrafo', texto: 'El 1147 Lisboa ocupa la antigua Casa do Leão, dentro de las murallas del Castelo de São Jorge. Desde allí se ven los tejados de Lisboa y el Tajo. Si subes desde Alfama a última hora de la tarde, puedes quedarte a cenar allí antes de volver al centro.' },
      { tipo: 'parrafo', texto: 'Antes de reservar, pregunta al restaurante por dónde se entra a la hora de la cena y si hace falta una entrada para el castillo.' },

      { tipo: 'subtitulo', texto: 'Café São Bento: una cena clásica e íntima' },
      { tipo: 'parrafo', texto: 'Cerca de la Assembleia da República, el Café São Bento tiene una sala clásica y recogida para cenar y conversar con calma. Aquí el plato por el que se conoce la casa es el bife.' },

      { tipo: 'subtitulo', texto: 'Páteo Alfacinha: para vistas al Tajo con un ambiente más portugués' },
      { tipo: 'parrafo', texto: 'En el Páteo Alfacinha, en Ajuda, pregunta si la terraza está abierta el día de tu reserva. Desde allí se ven el Tajo y el puente 25 de Abril. Los espacios disponibles cambian con la temporada. Si vienes de la Baixa o del Chiado, cuenta con el desplazamiento de ida y vuelta.' },

      { tipo: 'subtitulo', texto: 'Cómo elegir sin equivocarte de restaurante' },
      { tipo: 'lista', items: [
        'Si quieres vistas: compara Fifty Seconds, Suba o 1147 Lisboa según la zona de tu día.',
        'Si la comida es el plan principal: una propuesta gastronómica como Henrique Sá Pessoa tiene más sentido que perseguir únicamente una terraza.',
        'Si buscas algo clásico e íntimo: Café São Bento encaja mejor con una noche tranquila.',
        'Si quieres ambiente portugués y vistas al río: Páteo Alfacinha puede encajar mejor que una cena en pleno centro.',
        'Comprueba menú, horario, política de reservas y ubicación directamente en el restaurante antes de pagar o desplazarte.',
      ] },

      { tipo: 'subtitulo', texto: '¿Hace falta reservar?' },
      { tipo: 'parrafo', texto: 'Para una fecha concreta —cumpleaños, aniversario, viernes o sábado— reservar es una decisión sensata, especialmente en restaurantes pequeños o experiencias de alta gama. Pero no presentaría la reserva como obligatoria para todo Lisboa: depende del local, la hora y el día. Mira la disponibilidad real del restaurante que elijas.' },

      { tipo: 'subtitulo', texto: 'Una noche romántica no tiene que empezar en el restaurante' },
      { tipo: 'parrafo', texto: 'Puedes hacer que el restaurante sea solo una parte del plan: mirador al atardecer, paseo corto, cena y después una copa o regreso tranquilo. La clave es que todo quede relativamente cerca. Cruzar la ciudad tres veces por perseguir lugares “románticos” suele quitarle más a la noche de lo que añade.' },
      { tipo: 'enlace', texto: 'Si quieres completar la cena con un paseo o una vista antes, aquí tienes una guía para hacerlo sin encadenar cuestas innecesarias.', href: '/blog/mejores-miradores-lisboa', label: 'Mejores miradores de Lisboa' },
      { tipo: 'enlace', texto: 'Y si quieres construir un día completo alrededor de la pareja, no solo una cena, usa esta guía.', href: '/blog/lisboa-en-pareja', label: 'Lisboa en pareja' },
    ],
  },

  'sintra-desde-lisboa': {
    titulo: 'Sintra desde Lisboa: cómo ir y organizar un día sin correr',
    descripcion: 'Cómo ir de Lisboa a Sintra en tren, organizar Pena y el centro histórico, moverse dentro de Sintra y evitar una jornada imposible de cuatro palacios.',
    seoTitle: 'Sintra desde Lisboa: cómo ir y qué ver en un día',
    metaDescription: 'Cómo ir a Sintra desde Lisboa: tren desde Rossio, acceso a Pena, bus 434, reserva horaria y una ruta realista para un día.',
    imagen: '/images/estacion-sintra.jpg',
    imageAlt: 'Estación de Sintra, punto de llegada habitual desde Lisboa para visitar la villa',
    categoria: 'Guías',
    fecha: '22 Ene 2026',
    fechaActualizacion: 'Actualizado en septiembre de 2026',
    dateModified: '2026-09-21',
    minutos: 11,
    links: [
      { href: '/portugal', label: 'Más guías para viajar por Portugal' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: '/blog/palacio-da-pena-entradas', label: 'Palacio da Pena: entradas y horarios' },
      { href: '/blog/lisboa-en-4-dias', label: 'Cómo encajar Sintra en Lisboa en 4 días' },
      { href: '/blog/lisboa-en-5-dias', label: 'Lisboa en 5 días con Sintra' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/que-ver-cascais-desde-lisboa', label: 'Cascais desde Lisboa' },
    ],
    fuentes: [
      { label: 'CP: descubrir Sintra en tren', href: 'https://www.cp.pt/info/w/discover-sintra' },
      { label: 'CP: Comboios Urbanos de Lisboa', href: 'https://cp.pt/info/lisbon' },
      { label: 'Parques de Sintra: entrada y reserva del Palácio da Pena', href: 'https://www.parquesdesintra.pt/pt/planear-a-visita/bilhetes-palacio-da-pena/' },
      { label: 'Parques de Sintra: acceso y transporte al Palácio da Pena', href: 'https://bilheteira.parquesdesintra.pt/info/parque-e-palacio-da-pena/1201/pt' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Sintra funciona mejor como excursión de un día independiente que como una parada añadida a Lisboa. El tren resuelve la llegada, pero dentro de Sintra las distancias, las pendientes y los accesos a los monumentos obligan a elegir. El error más común es comprar entradas para demasiados sitios y pasar el día mirando el reloj.' },
      { tipo: 'subtitulo', texto: 'Cómo ir de Lisboa a Sintra en tren' },
      { tipo: 'parrafo', texto: 'CP conecta Lisboa con Sintra dentro de su red de trenes urbanos. Para quien se aloja en el centro, Rossio es una de las salidas más prácticas y CP la presenta como punto de partida para visitar Sintra. Antes de salir, revisa el horario del día en CP porque obras, huelgas o ajustes de servicio pueden alterar la operación normal. El billete sencillo Rossio–Sintra cuesta 2,55 € (5,10 € ida y vuelta); con saldo zapping en la tarjeta Navegante, 2,05 € por trayecto.' },
      { tipo: 'parrafo', texto: 'Al llegar a la estación de Sintra ya estás cerca de la villa, pero no de todos los monumentos. Pena está en la sierra y requiere otro desplazamiento; por eso conviene organizar primero la hora de entrada que tengas reservada y construir el resto alrededor.' },

      { tipo: 'subtitulo', texto: 'Palácio da Pena: la hora del billete manda' },
      { tipo: 'parrafo', texto: 'La entrada al interior del Palácio da Pena requiere fecha y hora reservadas. La hora del billete corresponde a la entrada al interior del palacio, no a la entrada al parque. Parques de Sintra recomienda prever alrededor de 30 minutos entre la entrada principal del parque y el palacio.' },
      { tipo: 'parrafo', texto: 'Si llegas tarde a la hora reservada, las condiciones oficiales indican que no podrás entrar al interior y el billete no se reembolsa por ese retraso. Por eso no colocaría Pena inmediatamente después de un tren con margen mínimo.' },
      { tipo: 'enlace', texto: 'Precios de cada tipo de entrada, horarios y en qué se diferencia comprar en la web oficial o en Tiqets.', href: '/blog/palacio-da-pena-entradas', label: 'Palacio da Pena: entradas y horarios' },
      { tipo: 'tip', texto: 'Dos cosas que me han funcionado: compra la entrada de la Pena con tiempo, para elegir hora y no hacer cola, y si el día sale muy frío y con niebla en la sierra, deja la Pena para otro día, porque arriba no se aprecia igual. Yo he ido en tren y autobús.' },

      { tipo: 'subtitulo', texto: 'Cómo subir a Pena desde Sintra' },
      { tipo: 'parrafo', texto: 'Parques de Sintra señala el autobús 434 desde la estación ferroviaria como una de las opciones de transporte público hacia Pena. También existen recorridos peatonales, pero la subida exige tiempo y desnivel. El acceso en vehículo particular a las vías que llevan al monumento está restringido, así que no planifiques el día como si fueras a aparcar junto al palacio.' },

      { tipo: 'subtitulo', texto: 'Una ruta realista para un día' },
      { tipo: 'lista', items: [
        'Llega a Sintra con margen y orienta primero el día según la hora reservada para Pena.',
        'Visita Pena sin colocar otra entrada cronometrada inmediatamente después.',
        'Reserva tiempo para el centro histórico y una pausa para comer.',
        'Elige una segunda gran visita solo si el horario encaja de verdad.',
        'Vuelve a Lisboa sin depender del último tren disponible.',
      ] },
      { tipo: 'parrafo', texto: 'Si tienes que elegir, prefiero dos visitas bien hechas a cuatro entradas encadenadas. Quinta da Regaleira, Castelo dos Mouros, Palácio Nacional de Sintra y otros lugares pueden justificar una segunda visita o sustituir a Pena según tus intereses; no necesitas verlos todos el mismo día.' },
      { tipo: 'enlace', texto: 'Si la segunda visita es la Regaleira: precios de 2026, franjas y por qué comprar en su web oficial.', href: '/blog/quinta-da-regaleira-entradas', label: 'Quinta da Regaleira: entradas y horarios' },

      { tipo: 'subtitulo', texto: '¿Conviene combinar Sintra y Cascais el mismo día?' },
      { tipo: 'parrafo', texto: 'Para una primera visita no lo recomiendo como plan base. Es posible conectar ambos destinos, pero añadir Cascais reduce el margen en Sintra y convierte cualquier retraso en un problema. Si tienes cuatro o cinco días en Lisboa, dedica jornadas separadas cuando ambos lugares sean prioritarios.' },
      { tipo: 'enlace', texto: 'Si también quieres conocer la costa, compara antes qué ofrece Cascais y decide si merece otro día.', href: '/blog/que-ver-cascais-desde-lisboa', label: 'Qué ver en Cascais desde Lisboa' },

      { tipo: 'subtitulo', texto: 'Qué comprobar la noche anterior' },
      { tipo: 'lista', items: [
        'Horario de tu tren en CP.',
        'Hora exacta de entrada al interior de Pena.',
        'Estado del transporte local y tiempo estimado hasta el monumento.',
        'Previsión meteorológica: la sierra puede tener condiciones distintas de Lisboa.',
        'Batería y billetes accesibles en el móvil, además de un pequeño margen entre trayectos.',
      ] },
    ],
  },

  'aeropuerto-lisboa-al-centro': {
    titulo: 'Cómo ir del aeropuerto de Lisboa al centro: Metro, taxi y apps',
    subtitulo: 'Para Rossio y la Baixa, cambia de línea en Alameda. Para Oriente o Saldanha, sigue en la Roja desde el aeropuerto, sin hacer transbordo.',
    descripcion: 'Opciones para ir del aeropuerto de Lisboa al centro según destino, equipaje y hora: Metro, autobús, taxi y Uber/Bolt con información oficial actualizada.',
    seoTitle: 'Aeropuerto de Lisboa al centro: Metro, taxi y Uber',
    metaDescription: 'Del aeropuerto de Lisboa a Rossio y Baixa-Chiado, cambia de la línea Roja a la Verde en Alameda. Compara metro, bus 208, taxi y Uber según la hora y el equipaje.',
    imagen: '/images/funicular-bica-turistas.jpg',
    imageAlt: 'Transporte urbano en Lisboa, parte de la red utilizada para desplazarse por la ciudad',
    categoria: 'Transporte',
    fecha: '19 Jun 2026',
    fechaActualizacion: 'Actualizado el 17 de diciembre de 2026',
    dateModified: '2026-12-17',
    minutos: 8,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: '/blog/metro-lisboa-guia', label: 'Guía del Metro de Lisboa' },
      { href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante y billetes' },
      { href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
    ],
    fuentes: [
      { label: 'Aeropuerto de Lisboa: transporte público y taxis', href: 'https://www.lisbonairport.pt/en/lis/access-parking/getting-to-and-from-the-airport/public-transportation' },
      { label: 'Metro de Lisboa: horarios y frecuencias', href: 'https://www.metrolisboa.pt/viajar/horarios-e-frequencias/' },
      { label: 'Metro de Lisboa: comprar billetes', href: 'https://www.metrolisboa.pt/comprar/' },
      { label: 'Metro de Lisboa: mapa oficial de la red', href: 'https://www.metrolisboa.pt/viajar/mapas-e-diagramas/' },
      { label: 'CARRIS: autobús nocturno 208, recorrido y horario', href: 'https://www.carris.pt/viaje/carreiras/208/' },
      { label: 'Aeropuerto de Lisboa: conexión con la Terminal 2', href: 'https://www.lisbonairport.pt/en/lis/access-parking/getting-to-and-from-the-airport/terminal-2' },
      { label: 'Carris · tarifa del billete Carris/Metro', href: 'https://www.carris.pt/descubra/novo-tarifario-2026/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'En Aeroporto, toma la línea Roja en dirección São Sebastião. Para llegar a Rossio, Baixa-Chiado o Cais do Sodré, baja en Alameda y sigue las señales verdes hacia Cais do Sodré. Con billete sencillo y tarjeta Navegante nueva pagarás 2,40 € en total.' },

      { tipo: 'subtitulo', texto: 'Metro, taxi o Uber/Bolt: qué comparar antes de salir' },
      { tipo: 'tabla', texto: 'Opciones desde el aeropuerto. Tarifas del Metro consultadas el 15 de octubre de 2026; los coches no tienen un precio único para todos los destinos.', columnas: ['Opción', 'Coste de referencia', 'Cuándo encaja'], filas: [
        ['Metro', '1,90 € por persona + 0,50 € de tarjeta si no la tienes; contactless 1,92 €', 'Poco equipaje y alojamiento cerca de una estación. Revisa el transbordo y la caminata final.'],
        ['Taxi oficial', 'Taxímetro y suplementos aplicables; pide recibo', 'Equipaje, niños o un destino alejado del Metro. Compara el coste del grupo.'],
        ['Uber / Bolt', 'Importe que muestre la app para ese viaje', 'Trayecto puerta a puerta. Confirma la recogida en P2, nivel 2.'],
      ] },

      { tipo: 'subtitulo', texto: 'Metro: la opción más fácil de calcular' },
      { tipo: 'parrafo', texto: 'Los 20 minutos que indica el aeropuerto corresponden al trayecto de Aeroporto a Saldanha. Para calcular a qué hora llegarás al hotel, suma el transbordo si lo hay y la caminata desde la estación. Con varias maletas, compara también el taxi y Uber o Bolt hasta la puerta.' },
      { tipo: 'parrafo', texto: 'El horario habitual del metro es de 06:30 a 01:00. Si aterrizas cerca del cierre, cuenta el tiempo que tardarás en salir y recoger el equipaje. Aunque llegues a entrar en la Roja, podrías perder el último enlace con la Verde.' },
      { tipo: 'subtitulo', texto: 'Cómo llegar a Rossio, Baixa-Chiado, Cais do Sodré y Oriente' },
      { tipo: 'lista', items: [
        'Rossio: Línea Roja desde Aeroporto hasta Alameda; cambia a la Verde en dirección Cais do Sodré y baja en Rossio.',
        'Baixa-Chiado: el mismo transbordo en Alameda a la Verde, en dirección Cais do Sodré, hasta Baixa-Chiado.',
        'Cais do Sodré: Roja hasta Alameda y Verde hasta su terminal Cais do Sodré; allí puedes enlazar con el tren de Cascais.',
        'Oriente: Línea Roja directa desde Aeroporto en dirección São Sebastião; no necesitas transbordo.',
        'Saldanha: Línea Roja directa. Los 20 minutos que indica el aeropuerto se refieren a este tramo, no al traslado completo a cualquier hotel.',
      ] },
      { tipo: 'parrafo', texto: 'Para Alfama o Graça, calcula también la caminata con equipaje desde la estación hasta la dirección exacta: la pendiente puede pesar más que un transbordo. Belém queda fuera de la red de Metro; necesitarás otra conexión. Si eliges ir en tren desde Cais do Sodré, comprueba que el servicio pare en Belém y que tu billete cubra también CP.' },
      { tipo: 'enlace', texto: 'Aquí tienes las cuatro líneas, tarifas y conexiones explicadas con más detalle.', href: '/blog/metro-lisboa-guia', label: 'Metro de Lisboa 2026' },

      { tipo: 'subtitulo', texto: 'Qué tarjeta necesitas para el Metro' },
      { tipo: 'parrafo', texto: 'Puedes comprar una Navegante ocasional en la estación o pagar con tarjeta bancaria sin contacto en el torno. Si vas a seguir en autobús o tranvía, decide antes de entrar al metro qué billete te conviene.' },
      { tipo: 'parrafo', texto: 'Si solo necesitas este traslado, el billete Carris/Metro más una tarjeta nueva suma 2,40 € por persona. El transbordo entre líneas, sin salir de la zona de pago, forma parte del viaje. La tarjeta bancaria contactless cuesta 1,92 € para un viaje en Metro y no equivale a un pase para todos los transportes. Cada persona necesita su propio medio de validación; conserva el mismo para entrar y salir.' },
      { tipo: 'enlace', texto: 'La diferencia entre Navegante, zapping, 24 horas y contactless está aquí.', href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa' },

      { tipo: 'subtitulo', texto: 'Autobús urbano: revisa el equipaje' },
      { tipo: 'parrafo', texto: 'El aeropuerto también tiene servicios de autobús. La información oficial advierte que en los buses urbanos el equipaje admitido está limitado a 50 × 40 × 20 cm. Si llevas una maleta grande, comprueba esa condición antes de plantearlo como alternativa al Metro.' },
      { tipo: 'subtitulo', texto: 'Si aterrizas de noche, cuando el Metro ya ha cerrado' },
      { tipo: 'parrafo', texto: 'De madrugada, busca el autobús 208 en la parada Aeroporto, en dirección Cais do Sodré. Pasa por Martim Moniz, Praça da Figueira y Praça do Comércio. La cabecera está en Oriente. Consulta la hora de paso por el aeropuerto, que es una parada intermedia. Si llevas una maleta grande, compara taxi y Uber o Bolt.' },
      { tipo: 'enlace', texto: 'Revisa el sentido, la parada Aeroporto y los avisos para la fecha de tu llegada.', href: 'https://www.carris.pt/viaje/carreiras/208/', label: 'Consultar recorrido y horario oficial del 208' },

      { tipo: 'subtitulo', texto: 'Taxi: útil cuando el equipaje manda' },
      { tipo: 'parrafo', texto: 'Hay taxis oficiales en el aeropuerto. Usa la parada habilitada, comprueba que el taxímetro esté en funcionamiento y pide recibo. El propio aeropuerto recuerda que cualquier transporte contratado en el lugar debe hacerse por canales autorizados, no con personas que se acerquen dentro de la terminal ofreciendo el servicio.' },

      { tipo: 'subtitulo', texto: 'Uber y Bolt: dónde se recogen' },
      { tipo: 'parrafo', texto: 'El aeropuerto mantiene una zona específica de recogida para plataformas como Uber y Bolt en P2, nivel 2. Confirma la ubicación que muestre la aplicación cuando aterrices, porque las áreas operativas de un aeropuerto pueden cambiar.' },

      { tipo: 'subtitulo', texto: 'Para la vuelta: comprueba si tu vuelo sale de la Terminal 2' },
      { tipo: 'parrafo', texto: 'La Terminal 2 se utiliza para salidas. Si vuelves al aeropuerto en Metro y tu vuelo sale de allí, tendrás que enlazar desde la Terminal 1 con el shuttle gratuito. ANA publica una frecuencia de 12 minutos y unos 3 minutos de recorrido, entre las 03:30 y las 00:30 del día siguiente. Suma la espera y el cambio de terminal al margen que necesites para facturar y pasar seguridad; confirma tu terminal en el billete.' },
      { tipo: 'nota', texto: 'Tarifas, red del Metro, línea 208 y conexión entre terminales comprobadas en sus fuentes oficiales el 15 de octubre de 2026. Revisa incidencias y horarios para el día del viaje.' },

      { tipo: 'subtitulo', texto: 'Qué elegir según tu situación' },
      { tipo: 'lista', items: [
        'Poco equipaje y alojamiento cerca del Metro: empieza comparando la Línea Roja y el transbordo necesario.',
        'Varias maletas, niños o movilidad reducida: compara taxi o TVDE con el trayecto puerta a puerta.',
        'Llegada muy tarde: comprueba primero si el Metro sigue operativo.',
        'Alojamiento en Alfama o Graça: mira la pendiente y el acceso final, no solo la estación más cercana.',
        'Alojamiento en Oriente o Saldanha: la Línea Roja resulta especialmente directa.',
      ] },
      { tipo: 'enlace', texto: 'La zona donde duermes cambia mucho el traslado. Compárala antes de reservar.', href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
      { tipo: 'enlace', texto: 'Si llegas antes de poder entrar en el alojamiento, busca una consigna cerca de la estación donde te bajas.', href: '/blog/donde-dejar-maletas-lisboa', label: 'Dónde dejar las maletas en Lisboa' },
    ],
  },

  'mejores-miradores-lisboa': {
    titulo: 'Los mejores miradores de Lisboa: cuáles elegir y cómo combinarlos',
    descripcion: 'Guía para elegir miradores de Lisboa según zona, vistas y recorrido: Senhora do Monte, Graça, Santa Luzia, Portas do Sol, São Pedro de Alcântara y Santa Catarina.',
    seoTitle: 'Mejores miradores de Lisboa: cuáles elegir',
    metaDescription: 'Los mejores miradores de Lisboa y cómo combinarlos: Graça, Senhora do Monte, Santa Luzia, Portas do Sol, São Pedro de Alcântara y Santa Catarina.',
    imagen: '/images/miradouro-atardecer.jpg',
    imageAlt: 'Vista panorámica de Lisboa desde uno de sus miradores',
    categoria: 'Guías',
    fecha: '10 Feb 2026',
    fechaActualizacion: 'Actualizado en septiembre de 2026',
    dateModified: '2026-09-21',
    minutos: 10,
    links: [
      { href: '/actividades/miradouro-santa-luzia', label: 'Ficha: Santa Luzia' },
      { href: '/actividades/miradouro-portas-do-sol', label: 'Ficha: Portas do Sol' },
      { href: '/actividades/miradouro-senhora-do-monte', label: 'Ficha: Senhora do Monte' },
      { href: '/blog/graca-lisboa-que-ver', label: 'Ruta por Graça' },
      { href: '/blog/alfama-historia-guia', label: 'Guía de Alfama' },
      { href: '/blog/donde-fotografiar-lisboa', label: 'Dónde fotografiar Lisboa' },
      { href: '/blog/que-hacer-gratis-en-lisboa', label: 'Planes gratis en Lisboa' },
      { href: '/que-ver-en-lisboa', label: 'Qué ver en Lisboa en una primera visita' },
    ],
    fuentes: [
      { label: 'Visit Lisboa: Miradouro de Santa Luzia', href: 'https://www.visitlisboa.com/pt-pt/locais/miradouro-de-santa-luzia' },
      { label: 'Visit Lisboa: Miradouro da Senhora do Monte', href: 'https://www.visitlisboa.com/pt-pt/locais/miradouro-da-senhora-do-monte' },
      { label: 'Câmara de Lisboa: Miradouro da Graça', href: 'https://www.lisboa.pt/pontos-de-interesse/detalhe/miradouro-sophia-de-mello-breyner-andresen-miradouro-da-graca-1' },
      { label: 'Visit Lisboa: Miradouro de São Pedro de Alcântara', href: 'https://www.visitlisboa.com/pt-pt/locais/miradouro-de-s-pedro-de-alcantara' },
      { label: 'Visit Lisboa: Miradouro de Santa Catarina', href: 'https://www.visitlisboa.com/pt-pt/locais/miradouro-de-santa-catarina' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Lisboa tiene tantos puntos de vista que intentar verlos todos suele producir el efecto contrario: más cuestas y menos tiempo mirando la ciudad. Para una primera visita elegiría miradores que encajen con los barrios que ya vas a recorrer.' },

      { tipo: 'subtitulo', texto: 'Senhora do Monte: la panorámica más abierta de esta ruta' },
      { tipo: 'parrafo', texto: 'Senhora do Monte está en Graça y ofrece una vista amplia hacia el castillo, la Baixa, el Tajo y otras zonas de la ciudad. Está por encima de buena parte del recorrido histórico, así que tiene sentido subir en transporte y empezar a bajar desde allí.' },
      { tipo: 'parrafo', texto: 'Es mi mirador favorito, sobre todo al atardecer.' },

      { tipo: 'subtitulo', texto: 'Miradouro da Graça: vista y una pausa más cómoda' },
      { tipo: 'parrafo', texto: 'El Miradouro da Graça, oficialmente Sophia de Mello Breyner Andresen, está junto a la iglesia y antiguo convento. La Câmara de Lisboa indica que permanece abierto 24 horas. La sombra y los bancos lo convierten en una parada más fácil para descansar que otros puntos donde apenas hay espacio.' },
      { tipo: 'enlace', texto: 'Ambos miradores encajan en la misma ruta por la colina.', href: '/blog/graca-lisboa-que-ver', label: 'Cómo recorrer Graça' },

      { tipo: 'subtitulo', texto: 'Santa Luzia: Alfama, azulejos y el Tajo' },
      { tipo: 'parrafo', texto: 'Santa Luzia está en el borde de Alfama y combina la vista con paneles de azulejos, jardín y la silueta de varias iglesias del barrio. Es una parada natural si ya vas a caminar por Alfama; no hace falta subir expresamente desde la otra punta de la ciudad.' },

      { tipo: 'subtitulo', texto: 'Portas do Sol: la postal clásica de Alfama' },
      { tipo: 'parrafo', texto: 'Portas do Sol está muy cerca de Santa Luzia, así que tratarlos como dos excursiones separadas no tiene sentido. Pasa por ambos en la misma caminata y dedica más tiempo al que tenga mejor ambiente o luz cuando llegues.' },

      { tipo: 'subtitulo', texto: 'São Pedro de Alcântara: la ciudad desde el lado opuesto' },
      { tipo: 'parrafo', texto: 'Desde São Pedro de Alcântara se mira hacia la Baixa y la colina del Castelo de São Jorge. Está junto a la parte alta del Elevador da Glória y encaja bien con Chiado, Príncipe Real o Bairro Alto.' },

      { tipo: 'subtitulo', texto: 'Santa Catarina: Tajo, puente y ambiente al final del día' },
      { tipo: 'parrafo', texto: 'Si al final de la tarde estás en Bica o en Cais do Sodré, puedes ver la puesta de sol desde Santa Catarina sin cruzar la ciudad hasta Graça. Al mirador lo oirás llamar también Adamastor. Desde allí se ven el estuario del Tajo y el puente 25 de Abril.' },

      { tipo: 'subtitulo', texto: 'Cómo combinar los miradores sin repetir cuestas' },
      { tipo: 'lista', items: [
        'Ruta este: Senhora do Monte → Graça → Santa Luzia → Portas do Sol → Alfama.',
        'Ruta oeste: São Pedro de Alcântara → Chiado/Bairro Alto → Santa Catarina.',
        'No intentes hacer ambas rutas seguidas si ese mismo día ya recorres muchos barrios.',
        'Si el clima está cubierto o llueve, mueve los miradores a otra franja en lugar de forzar la visita.',
      ] },
      { tipo: 'enlace', texto: 'Si la prioridad es la fotografía, la luz y la orientación de cada zona cambian la elección.', href: '/blog/donde-fotografiar-lisboa', label: 'Dónde fotografiar Lisboa' },

      { tipo: 'subtitulo', texto: '¿Hay que pagar para tener buenas vistas?' },
      { tipo: 'parrafo', texto: 'No. Los miradores de esta selección son espacios públicos o se pueden disfrutar como parte del paseo por el barrio. Lisboa también tiene vistas desde monumentos y atracciones de pago, pero no necesitas comprarlas para construir una buena ruta panorámica.' },
    ],
  },

  'lisboa-en-5-dias': {
    titulo: 'Lisboa en 5 días: itinerario completo con Sintra y barrios',
    descripcion: 'Itinerario de cinco días por Lisboa con centro histórico, Belém, barrios, Parque das Nações y Sintra, organizado por zonas para reducir desplazamientos.',
    seoTitle: 'Lisboa en 5 días: itinerario completo sin correr',
    metaDescription: 'Qué ver en Lisboa en 5 días: Baixa, Alfama, Belém, Graça, Parque das Nações y Sintra en una ruta organizada por zonas.',
    imagen: '/images/lisboa-originales/alfama-lisboa-tejados-rio-tejo.jpg',
    imageAlt: 'Vista de Alfama y el río Tajo en Lisboa',
    categoria: 'Guías',
    fecha: '21 Sep 2026',
    dateModified: '2026-09-21',
    minutos: 12,
    links: [
      { href: '/blog/lisboa-en-4-dias', label: 'Lisboa en 4 días' },
      { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
      { href: '/blog/parque-das-nacoes-lisboa-que-ver', label: 'Qué ver en Parque das Nações' },
      { href: '/blog/graca-lisboa-que-ver', label: 'Qué ver en Graça' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Cinco días permiten conocer Lisboa con bastante más calma que una escapada de fin de semana. El error es usar el día extra para añadir monumentos sin orden. Funciona mejor reservar una jornada para Sintra y repartir Lisboa por zonas compactas.' },
      { tipo: 'subtitulo', texto: 'Día 1: Baixa, Chiado y Alfama' },
      { tipo: 'parrafo', texto: 'Empieza por Rossio y Baixa, baja hasta Praça do Comércio y después sube hacia Chiado y Alfama. Así haces el centro histórico como un recorrido continuo y no cruzas varias veces la misma zona.' },
      { tipo: 'enlace', texto: 'La Baixa tiene una ruta propia si quieres preparar este tramo con más detalle.', href: '/blog/baixa-lisboa-que-ver', label: 'Qué ver en la Baixa' },
      { tipo: 'subtitulo', texto: 'Día 2: Belém y el Tajo' },
      { tipo: 'parrafo', texto: 'Agrupa Jerónimos, Pastéis de Belém, el paseo ribereño y los monumentos de la zona en la misma jornada. No mezcles Belém con Alfama solo para llenar huecos: el transporte termina comiéndose el tiempo que querías ganar.' },
      { tipo: 'subtitulo', texto: 'Día 3: Graça, Mouraria y miradores' },
      { tipo: 'parrafo', texto: 'Con cinco días ya puedes dedicar tiempo a una Lisboa más residencial. Sube a Graça en transporte si quieres ahorrar piernas y baja después hacia Mouraria, evitando repetir la misma cuesta.' },
      { tipo: 'enlace', texto: 'La guía de Graça ordena los dos miradores principales y la bajada hacia el centro.', href: '/blog/graca-lisboa-que-ver', label: 'Recorrer Graça' },
      { tipo: 'subtitulo', texto: 'Día 4: Parque das Nações' },
      { tipo: 'parrafo', texto: 'Reserva una mañana o una jornada relajada para la Lisboa contemporánea. Estación de Oriente, paseo junto al Tajo y Oceanário pueden formar un bloque; la telecabina es opcional, no una obligación.' },
      { tipo: 'enlace', texto: 'Si quieres decidir cuánto tiempo dedicar a esta zona, revisa la guía específica.', href: '/blog/parque-das-nacoes-lisboa-que-ver', label: 'Parque das Nações' },
      { tipo: 'subtitulo', texto: 'Día 5: Sintra' },
      { tipo: 'parrafo', texto: 'Usa el quinto día para Sintra y evita convertirlo en una carrera entre cuatro palacios. Dos visitas importantes y algo de tiempo en el centro suelen formar una jornada mucho más realista.' },
      { tipo: 'enlace', texto: 'Aquí tienes el transporte y el orden de visita explicado con más detalle.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
      { tipo: 'subtitulo', texto: 'Si llueve, cambia el orden, no el viaje' },
      { tipo: 'parrafo', texto: 'Con cinco días puedes mover una jornada de miradores y adelantar una visita cubierta. Esa flexibilidad es una de las grandes ventajas de tener más tiempo.' },
      { tipo: 'enlace', texto: 'Si aparece lluvia en la previsión, usa estas alternativas para reorganizar el día.', href: '/blog/lisboa-cuando-llueve', label: 'Qué hacer en Lisboa cuando llueve' },
    ],
  },

  'lisboa-cuando-llueve': {
    titulo: 'Qué hacer en Lisboa cuando llueve: planes cubiertos y ruta útil',
    descripcion: 'Ideas para reorganizar un día de lluvia en Lisboa con Oceanário, museos, mercados, cafés y zonas cubiertas sin perder horas cruzando la ciudad.',
    seoTitle: 'Qué hacer en Lisboa cuando llueve: planes a cubierto',
    metaDescription: 'Qué hacer en Lisboa con lluvia: Oceanário, museos, mercados, cafés y una estrategia para reorganizar el itinerario sin desperdiciar el día.',
    imagen: '/images/lisboa-originales/estacion-oriente-lisboa/estacion-oriente-lisboa-tren-cubierta-calatrava.jpg',
    imageAlt: 'Cubierta de la estación de Oriente en Lisboa',
    categoria: 'Guías',
    fecha: '21 Sep 2026',
    dateModified: '2026-09-21',
    minutos: 8,
    links: [
      { href: '/blog/parque-das-nacoes-lisboa-que-ver', label: 'Parque das Nações' },
      { href: '/actividades/oceanario-lisboa', label: 'Oceanário de Lisboa' },
      { href: '/blog/mejores-mercados-lisboa', label: 'Mercados de Lisboa' },
      { href: '/blog/donde-tomar-cafe-lisboa', label: 'Dónde tomar café en Lisboa' },
    ],
    fuentes: [
      { label: 'Oceanário de Lisboa: información práctica', href: 'https://oceanario.pt/planear-visita/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'La lluvia cambia Lisboa más por el suelo y las cuestas que por la falta de planes. La calçada puede resbalar, los miradores pierden sentido bajo un aguacero y algunos trayectos a pie se vuelven incómodos. La solución no es cancelar el día: es cambiar el orden.' },
      { tipo: 'subtitulo', texto: 'Oceanário y Parque das Nações' },
      { tipo: 'parrafo', texto: 'El Oceanário es uno de los planes cubiertos más fáciles de convertir en actividad principal. Está en Parque das Nações, junto a la estación Oriente de la Línea Roja, y su visita media ocupa alrededor de una hora y media o dos horas según la información oficial.' },
      { tipo: 'enlace', texto: 'Puedes combinarlo con la estación de Oriente y un paseo corto si la lluvia da tregua.', href: '/blog/parque-das-nacoes-lisboa-que-ver', label: 'Qué ver en Parque das Nações' },
      { tipo: 'subtitulo', texto: 'Museos: elige uno por zona' },
      { tipo: 'parrafo', texto: 'Un día de lluvia no necesita convertirse en una maratón de museos. Elige uno que esté cerca de la zona donde ya ibas a estar y reserva el resto del tiempo para comer, tomar café o esperar una ventana sin lluvia.' },
      { tipo: 'subtitulo', texto: 'Mercados y comida sin depender del clima' },
      { tipo: 'parrafo', texto: 'Los mercados cubiertos permiten mantener un plan gastronómico sin pasar la tarde corriendo entre paraguas. Time Out Market es la opción más conocida, pero no es la única; compara según la zona y el tipo de ambiente que busques.' },
      { tipo: 'enlace', texto: 'Aquí tienes una comparación de mercados para decidir cuál encaja mejor.', href: '/blog/mejores-mercados-lisboa', label: 'Mercados de Lisboa' },
      { tipo: 'subtitulo', texto: 'Cafés y pastelerías: usa la lluvia como pausa' },
      { tipo: 'parrafo', texto: 'Si el radar marca una hora de lluvia fuerte y después mejora, no llenes ese hueco con otro traslado. Haz una pausa larga en una pastelería o café y retoma la ruta cuando baje la intensidad.' },
      { tipo: 'subtitulo', texto: 'Una estrategia simple para reorganizar el día' },
      { tipo: 'lista', items: ['Mantén una actividad cubierta principal.', 'Agrupa el resto en la misma zona.', 'Evita miradores durante lluvia intensa.', 'Deja barrios empinados para una ventana más seca.', 'Lleva calzado con buena suela: la piedra mojada puede resbalar.'] },
      { tipo: 'parrafo', texto: 'Si tienes cuatro o cinco días, mueve la jornada de miradores en lugar de forzarla. Con poco tiempo, intercala una visita cubierta con un tramo corto a pie cuando mejore.' },
    ],
  },

  'parque-das-nacoes-lisboa-que-ver': {
    titulo: 'Parque das Nações en Lisboa: qué ver y cuánto tiempo dedicar',
    descripcion: 'Guía del Parque das Nações con estación de Oriente, Oceanário, paseo junto al Tajo y telecabina, además de una ruta según el tiempo disponible.',
    seoTitle: 'Parque das Nações Lisboa: qué ver y ruta',
    metaDescription: 'Qué ver en Parque das Nações: Oceanário, estación de Oriente, paseo junto al Tajo y telecabina. Ruta de 2 horas, media jornada o día completo.',
    imagen: '/images/reserva/img_1415.jpg',
    imageAlt: 'Paseo del Parque das Nações junto al Tajo y telecabinas de Lisboa',
    categoria: 'Guías',
    fecha: '21 Sep 2026',
    dateModified: '2026-09-21',
    minutos: 9,
    links: [
      { href: '/blog/estacion-oriente-lisboa', label: 'Estación de Oriente' },
      { href: '/actividades/oceanario-lisboa', label: 'Oceanário de Lisboa' },
      { href: '/blog/metro-lisboa-guia', label: 'Metro de Lisboa' },
      { href: '/blog/lisboa-en-5-dias', label: 'Lisboa en 5 días' },
    ],
    fuentes: [
      { label: 'Oceanário de Lisboa: planear visita', href: 'https://oceanario.pt/planear-visita/' },
      { label: 'Visit Lisboa: Telecabine Lisboa', href: 'https://www.visitlisboa.com/pt-pt/locais/telecabine-lisboa' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Parque das Nações muestra una Lisboa muy distinta de Alfama o Baixa: más plana, abierta al río y marcada por la transformación de la zona para la Expo 98. No la pondría por delante del centro histórico en una primera visita muy corta, pero encaja muy bien cuando tienes cuatro o cinco días.' },
      { tipo: 'subtitulo', texto: 'Empieza por la estación de Oriente' },
      { tipo: 'parrafo', texto: 'Oriente es el gran intercambiador de la zona y también una parada arquitectónica. Desde aquí puedes caminar hacia el frente ribereño sin necesidad de tomar otro transporte.' },
      { tipo: 'enlace', texto: 'Si te interesa la arquitectura de Santiago Calatrava y las conexiones de transporte, tenemos una guía propia.', href: '/blog/estacion-oriente-lisboa', label: 'Estación de Oriente' },
      { tipo: 'subtitulo', texto: 'Oceanário: la visita que más tiempo necesita' },
      { tipo: 'parrafo', texto: 'El Oceanário está en la Doca dos Olivais. La información oficial estima una visita media de 1 h 30 a 2 h. Si lo incluyes, conviértelo en la actividad central de la zona y organiza el paseo alrededor de ella.' },
      { tipo: 'subtitulo', texto: 'Paseo junto al Tajo' },
      { tipo: 'parrafo', texto: 'El frente ribereño es plano y funciona bien para caminar sin un itinerario rígido. Es una de las zonas más sencillas de Lisboa para familias, carritos o quien quiera descansar de las cuestas del centro histórico.' },
      { tipo: 'subtitulo', texto: 'Telecabina: opcional, no imprescindible' },
      { tipo: 'parrafo', texto: 'La telecabina recorre unos 1.230 metros junto al Tajo en 8 a 12 minutos. Si quieres ver el Parque das Nações desde arriba y también pasear junto al agua, haz un trayecto en la cabina y vuelve andando por la orilla.' },
      { tipo: 'subtitulo', texto: 'Cuánto tiempo dedicar' },
      { tipo: 'lista', items: ['2 horas: Oriente + paseo ribereño.', 'Media jornada: añade Oceanário o telecabina.', 'Día completo: Oceanário + paseo largo + comida y una segunda actividad.'] },
      { tipo: 'enlace', texto: 'La Línea Roja es la forma más directa de llegar desde muchas zonas de la ciudad.', href: '/blog/metro-lisboa-guia', label: 'Metro de Lisboa: guía 2026' },
    ],
  },

  'metro-lisboa-guia': {
    titulo: 'Metro de Lisboa 2026: mapa, horarios, billetes y líneas',
    subtitulo: 'En el plano, la estación de Rossio está en la línea Verde. Si vas a coger el tren a Sintra, fíjate también en Restauradores, en la Azul. Las dos quedan cerca de la estación de tren.',
    descripcion: 'Guía práctica del Metro de Lisboa con líneas, horario normal, precios 2026, Navegante, contactless y conexiones útiles para aeropuerto, centro y Oriente.',
    seoTitle: 'Metro Lisboa 2026: horario 06:30–01:00, mapa y precios',
    metaDescription: 'Abre a las 06:30 y cierra a la 01:00 todos los días. Plano oficial de las 4 líneas, billete 1,90 €, zapping 1,72 €, contactless y Línea Roja al aeropuerto.',
    imagen: '/images/lisboa-originales/estacion-olaias-lisboa/estacion-olaias-lisboa-hero-techo-colores.jpg',
    imageAlt: 'Interior colorido de la estación de Metro de Olaias en Lisboa',
    categoria: 'Transporte',
    fecha: '21 Sep 2026',
    fechaActualizacion: 'Actualizado el 17 de diciembre de 2026',
    dateModified: '2026-12-17',
    minutos: 9,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/aeropuerto-lisboa-al-centro', label: 'Aeropuerto al centro' },
      { href: '/blog/estacion-oriente-lisboa', label: 'Estación de Oriente' },
    ],
    fuentes: [
      { label: 'Metro de Lisboa: horarios y frecuencias', href: 'https://www.metrolisboa.pt/viajar/horarios-e-frequencias/' },
      { label: 'Metro de Lisboa: mapas y diagramas', href: 'https://www.metrolisboa.pt/viajar/mapas-e-diagramas/' },
      { label: 'Metro de Lisboa: comprar billetes', href: 'https://www.metrolisboa.pt/comprar/' },
      { label: 'Carris · tarifas de 2026', href: 'https://www.carris.pt/descubra/novo-tarifario-2026/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'El Metro de Lisboa abre normalmente de 06:30 a 01:00 todos los días. El billete Carris/Metro cuesta 1,90 € en 2026 y la tarjeta Navegante ocasional, 0,50 € si todavía no la tienes. En el plano de las cuatro líneas, busca Aeroporto en la Roja y Rossio y Cais do Sodré en la Verde.' },
      { tipo: 'subtitulo', texto: 'Mapa del Metro de Lisboa: plano oficial actualizado' },
      { tipo: 'imagen', imagen: '/images/metro-lisboa/diagrama-rede-oficial-2026.webp', caption: 'Diagrama oficial de la red del Metro de Lisboa, publicado en noviembre de 2026 por Metropolitano de Lisboa.', href: 'https://www.metrolisboa.pt/viajar/mapas-e-diagramas/', label: 'Ver y descargar el mapa en la web oficial' },
      { tipo: 'enlace', texto: 'La web del Metro ofrece el diagrama de líneas, el mapa sobre la ciudad y el plano de accesibilidad. Desde allí puedes descargar el documento vigente.', href: 'https://www.metrolisboa.pt/viajar/mapas-e-diagramas/', label: 'Abrir el mapa oficial del Metro de Lisboa' },
      { tipo: 'parrafo', texto: 'Para saber dónde cambiar de línea, usa el diagrama. Para elegir la salida más cercana al hotel, abre el mapa sobre la ciudad. Si llevas carrito o usas silla de ruedas, consulta el plano de accesibilidad y comprueba si funcionan los ascensores de las dos estaciones.' },
      { tipo: 'subtitulo', texto: '¿A qué hora abre y cierra el Metro de Lisboa?' },
      { tipo: 'parrafo', texto: 'En condiciones normales, el Metro abre a las 06:30 y funciona hasta la 01:00 todos los días, incluidos fines de semana y festivos. Puede haber prolongaciones especiales o alteraciones por obras y eventos, así que comprueba el estado de las líneas si tienes un trayecto importante.' },
      { tipo: 'lista', items: [
        'Último acceso: Metro de Lisboa garantiza el viaje hasta cualquier estación de la línea si entras antes de la 01:00.',
        'Por la noche pasan menos trenes: a partir de las 22:30, la frecuencia media publicada ronda los 9-10 minutos según la línea.',
        'Algunos accesos secundarios cierran a las 21:30, aunque la estación siga abierta. Si una boca está cerrada, busca la entrada principal.',
      ] },
      { tipo: 'nota', texto: 'Horario, frecuencias y diagrama según la web oficial de Metro de Lisboa, consultada el 24 de noviembre de 2026.' },
      { tipo: 'subtitulo', texto: 'Las cuatro líneas' },
      { tipo: 'lista', items: ['Azul: útil para Marquês de Pombal, Avenida y Baixa-Chiado.', 'Amarilla: conecta zonas del norte con Marquês y Rato.', 'Verde: pasa por Rossio, Baixa-Chiado, Cais do Sodré y otros puntos centrales.', 'Roja: conecta Aeroporto, Oriente, Olaias, Alameda y Saldanha.'] },
      { tipo: 'parrafo', texto: '¿Cómo se lee el plano? Para ir de Aeroporto a Rossio, sigue la Roja en dirección São Sebastião. En Alameda, cambia a la Verde en dirección Cais do Sodré. Los nombres que tienes que buscar en el andén son los de las cabeceras, aunque te bajes antes.' },
      { tipo: 'subtitulo', texto: 'Precios 2026' },
      { tipo: 'lista', items: ['Billete Carris/Metro: 1,90 €.', 'Zapping en Metro: 1,72 € por viaje.', 'Billete 24 h Carris/Metro: 7,25 €.', 'Pago con tarjeta bancaria contactless en Metro: 1,92 € por viaje.', 'Tarjeta Navegante ocasional: 0,50 €.'] },
      { tipo: 'enlace', texto: 'Para un viaje con transbordo hay una diferencia entre cambiar de línea dentro del metro y salir a coger un tranvía. Aquí tienes las cuentas para cada caso.', href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa' },
      { tipo: 'subtitulo', texto: 'Aeropuerto y Oriente' },
      { tipo: 'parrafo', texto: 'Aeroporto y Oriente están en la Línea Roja. Es una conexión especialmente útil si llegas en avión, vas al Parque das Nações o necesitas enlazar con trenes y autobuses en Oriente.' },
      { tipo: 'enlace', texto: 'Si llegas con maletas, compara Metro con taxi y apps antes de decidir.', href: '/blog/aeropuerto-lisboa-al-centro', label: 'Del aeropuerto al centro' },
      { tipo: 'enlace', texto: 'Oriente es también la estación del Oceanário, a unos minutos a pie. Precio según la hora, horario y qué incluye la entrada.', href: '/actividades/oceanario-lisboa', label: 'Entradas del Oceanário de Lisboa' },
      { tipo: 'subtitulo', texto: 'Errores fáciles de evitar' },
      { tipo: 'lista', items: ['No validar correctamente el título al entrar.', 'Usar una sola Navegante para varias personas en el mismo viaje.', 'Depender del Metro para barrios donde caminar o usar bus tiene más sentido.', 'Guardar un mapa viejo y no revisar cierres o cambios.', 'Confundir el pago contactless del Metro con un pase válido en todos los operadores.'] },
    ],
  },

  'lisboa-en-4-dias': {
    titulo: 'Lisboa en 4 días: itinerario para ver la ciudad y Sintra sin correr',
    descripcion: 'Itinerario de cuatro días por Lisboa con centro histórico, Belém, Sintra y una jornada más local, organizado para evitar trayectos innecesarios.',
    seoTitle: 'Lisboa en 4 días: itinerario completo sin correr',
    metaDescription: 'Qué ver en Lisboa en 4 días: ruta por Baixa, Alfama, Belém, Sintra, Graça y Parque das Nações con tiempos realistas y enlaces útiles.',
    imagen: '/images/lisboa-originales/alfama-lisboa-tejados-rio-tejo.jpg',
    imageAlt: 'Tejados de Alfama y el río Tajo vistos desde un mirador de Lisboa',
    categoria: 'Guías',
    fecha: '21 Sep 2026',
    dateModified: '2026-09-21',
    minutos: 11,
    links: [
      { href: '/itinerarios/lisboa-1-dia-lo-esencial', label: 'Lisboa en 1 día' },
      { href: '/itinerarios/lisboa-2-dias-completo', label: 'Lisboa en 2 días' },
      { href: '/itinerarios/lisboa-3-dias-premium', label: 'Lisboa en 3 días' },
      { href: '/blog/sintra-desde-lisboa', label: 'Cómo visitar Sintra desde Lisboa' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Cuatro días son suficientes para conocer lo esencial de Lisboa, dedicar una jornada a Sintra y todavía reservar tiempo para una zona menos obvia. La clave no es meter más monumentos: es agrupar cada día por zonas para no cruzar la ciudad varias veces.' },
      { tipo: 'subtitulo', texto: 'Día 1: Baixa, Chiado y Alfama' },
      { tipo: 'parrafo', texto: 'Empieza por la parte más fácil de caminar: Rossio, Baixa y Praça do Comércio. Después sube hacia Chiado y termina en Alfama, dejando los miradores para la tarde. Es un primer día clásico, pero funciona porque concentra buena parte de la Lisboa histórica en un recorrido continuo.' },
      { tipo: 'lista', items: ['Rossio y Praça da Figueira.', 'Rua Augusta y Praça do Comércio.', 'Chiado y Largo do Carmo.', 'Alfama, Santa Luzia y Portas do Sol.', 'Atardecer en un mirador si todavía tienes energía.'] },
      { tipo: 'enlace', texto: 'Si quieres una ruta más detallada para este primer día, usa nuestro itinerario ya organizado.', href: '/itinerarios/lisboa-1-dia-lo-esencial', label: 'Abrir Lisboa en 1 día' },

      { tipo: 'subtitulo', texto: 'Día 2: Belém y el oeste de Lisboa' },
      { tipo: 'parrafo', texto: 'Dedica la segunda jornada a Belém. Jerónimos, el paseo junto al Tajo, los Pastéis de Belém y los monumentos de la zona caben mejor juntos que mezclados con Alfama o Graça. Si terminas temprano, continúa hacia Alcântara o vuelve al centro sin añadir otra gran subida.' },
      { tipo: 'lista', items: ['Monasterio de los Jerónimos.', 'Pastéis de Belém.', 'Praça do Império y paseo junto al río.', 'Torre de Belém y Padrão dos Descobrimentos según tus prioridades.', 'Alcântara como extensión opcional.'] },

      { tipo: 'subtitulo', texto: 'Día 3: Sintra sin intentar verlo todo' },
      { tipo: 'parrafo', texto: 'Sintra merece un día separado. Intentar sumar Cascais el mismo día suele convertir la excursión en una cadena de transportes. Elige dos grandes visitas y deja margen para moverte entre ellas.' },
      { tipo: 'enlace', texto: 'Antes de reservar, revisa la guía específica con transporte, orden de visitas y tiempos.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },

      { tipo: 'subtitulo', texto: 'Día 4: Graça y Parque das Nações' },
      { tipo: 'parrafo', texto: 'El cuarto día sirve para salir del circuito más repetido. Empieza en Parque das Nações si quieres arquitectura contemporánea, paseo junto al Tajo y Oceanário; después vuelve por la Línea Roja y termina en Graça para ver la ciudad desde arriba.' },
      { tipo: 'lista', items: ['Estación de Oriente y Parque das Nações.', 'Paseo ribereño u Oceanário si te interesa.', 'Metro hasta Alameda y conexión hacia Graça.', 'Miradouro da Graça.', 'Senhora do Monte para terminar con una vista amplia.'] },
      { tipo: 'enlace', texto: 'Para preparar el tramo de Graça, aquí tienes una guía específica del barrio.', href: '/blog/graca-lisboa-que-ver', label: 'Qué ver en Graça' },

      { tipo: 'subtitulo', texto: 'Cómo adaptar la ruta si llueve o vas más lento' },
      { tipo: 'parrafo', texto: 'No cierres los cuatro días como si fueran una reserva. Si llueve, cambia un mirador por museo o mercado; si el primer día te deja cansado, mueve Graça al siguiente. Tener cuatro días es precisamente lo que permite ajustar el ritmo sin perder lo esencial.' },
      { tipo: 'enlace', texto: 'La movilidad puede cambiar por completo el orden de la ruta. Revisa antes billetes, Metro y tranvías.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
    ],
  },

  'tarjeta-navegante-lisboa': {
    titulo: 'Tarjeta Navegante en Lisboa: cuál comprar y cuánto cuesta en 2026',
    descripcion: 'Qué tarjeta o billete comprar en Lisboa según tu viaje: Navegante ocasional con zapping, billete de 24 horas, contactless o Lisboa Card, con las tarifas oficiales de 2026 y las cuentas hechas.',
    subtitulo: 'Los 0,50 € de la Navegante ocasional cubren solo la tarjeta. Para viajes sueltos, carga saldo zapping. El billete de 24 horas Carris/Metro sale más barato a partir de cinco cobros de zapping en esas dos redes.',
    seoTitle: 'Tarjeta Navegante Lisboa: 0,50 €, zapping y qué incluye',
    metaDescription: 'La Navegante ocasional cuesta 0,50 € y no trae viajes: se carga con zapping (1,72 € por trayecto) o 24 h (7,25 €). Dónde comprarla y cuándo compensa.',
    imagen: '/images/lisboa-originales/electrico-15e-caf-lisboa.jpg',
    imageAlt: 'Tranvía 15E de Lisboa utilizado por viajeros con títulos Navegante y Carris',
    categoria: 'Transporte',
    fecha: '21 Sep 2026',
    fechaActualizacion: 'Actualizado el 17 de diciembre de 2026',
    dateModified: '2026-12-17',
    minutos: 12,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/metro-lisboa-guia', label: 'Horario y líneas del Metro de Lisboa' },
      { href: '/blog/aeropuerto-lisboa-al-centro', label: 'Del aeropuerto de Lisboa al centro' },
      { href: '/blog/lisboa-card-vale-la-pena', label: 'Cuándo compensa la Lisboa Card' },
      { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
      { href: '/blog/que-ver-cascais-desde-lisboa', label: 'Cascais desde Lisboa' },
    ],
    fuentes: [
      { label: 'Metro de Lisboa: tarjeta Navegante ocasional', href: 'https://www.metrolisboa.pt/comprar/cartao-navegante-ocasional/' },
      { label: 'Metro de Lisboa: tarifas ocasionales, zapping y tarjeta bancaria', href: 'https://www.metrolisboa.pt/comprar/' },
      { label: 'Carris: tarifas 2026 (incluye precios a bordo)', href: 'https://www.carris.pt/descubra/novo-tarifario-2026/' },
      { label: 'Carris: viajes ocasionales y condiciones de la tarjeta', href: 'https://carris.pt/compre/viagens-ocasionais/' },
      { label: 'CP: tarjeta Navegante ocasional en los trenes urbanos', href: 'https://www.cp.pt/info/w/cartao-recarregavel-navegante-ocasional' },
      { label: 'CP: precios de los trenes urbanos de Lisboa 2026 (PDF)', href: 'https://cp.pt/info/documents/d/cp/precos-comboios-urbanos-lisboa' },
      { label: 'Visit Lisboa Shop: Lisboa Card, precios y condiciones', href: 'https://shop.visitlisboa.com/pt/products/lisboa-card' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Si en Cais do Sodré pasas del metro al 15E para ir a Belém, hay una opción más barata. El billete Carris/Metro cubre los dos por 1,90 € si validas en menos de una hora. Con zapping pagas 3,44 €.' },

      { tipo: 'parrafo', texto: 'Yo me muevo en metro con la Navegante. Si vas a subir al tranvía, lleva la tarjeta cargada. El mismo viaje que con zapping cuesta 1,72 € te sale a 3,30 € si pagas a bordo.' },

      { tipo: 'subtitulo', texto: 'Qué comprar según tu viaje' },
      { tipo: 'lista', items: [
        'Un día con mucho transporte. El billete de 24 horas Carris/Metro (7,25 €) compensa a partir de cuatro billetes sencillos o cinco cobros de zapping.',
        'De 3 a 7 días, sobre todo a pie. Para viajes sueltos en metro, autobús o tranvía, carga 10 o 15 € de zapping y recarga cuando haga falta. Hasta cuatro cobros al día sale más barato que el billete de 24 horas.',
        'Llegada al aeropuerto: compra la Navegante en las máquinas de la estación de Metro Aeroporto (línea roja) y carga zapping. El viaje en metro al centro cuesta 1,72 €.',
        'Día en Sintra o Cascais: zapping también vale en el tren de CP (2,05 € cada trayecto). Si ese día vas a moverte mucho también por Lisboa, mira el de 24 horas Carris/Metro/CP (11,40 €).',
        'Muchos museos en 1-3 días: haz la cuenta con la Lisboa Card (31 € las 24 horas), que incluye el transporte y la entrada a monumentos como los Jerónimos o la Torre de Belém.',
        'Un trayecto suelto en Metro y nada más: paga con tu tarjeta bancaria contactless en el torniquete (1,92 €). Te ahorras comprar la Navegante.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué es la Navegante ocasional (y qué no es)' },
      { tipo: 'parrafo', texto: 'Es una tarjeta de cartón con chip. Cuesta 0,50 € y no incluye ningún viaje: es el soporte donde cargas el billete o el saldo. Sirve en Metro, en los autobuses y tranvías de Carris, en los trenes urbanos de CP y en los barcos, según lo que cargues. Se puede recargar durante un año desde la compra.' },
      { tipo: 'parrafo', texto: 'La otra Navegante, la personalizada, lleva tu foto y sirve para los pases mensuales (40 € el metropolitano, 30 € el municipal). Está pensada para quien vive aquí. Si vienes de viaje, no la necesitas.' },
      { tipo: 'aviso', texto: 'Una tarjeta por persona. La Navegante ocasional es individual: aunque le cargues varios viajes, no puedes pasar el torniquete y dársela a la persona que va detrás. Si viajáis dos, comprad dos tarjetas.' },

      { tipo: 'subtitulo', texto: 'Precios 2026: billete sencillo, zapping, 24 horas y Lisboa Card' },
      { tipo: 'tabla', texto: 'Tarifas oficiales de Metro de Lisboa, Carris, CP y Turismo de Lisboa, comprobadas el 9 de octubre de 2026.', columnas: ['Opción', 'Precio', 'Qué cubre', 'Le conviene a'], filas: [
        ['Billete Carris/Metro', '1,90 €', '60 minutos de viajes ilimitados en Carris y Metro desde la primera validación. No permite dos entradas seguidas al Metro.', 'Quien hace un trayecto con transbordo, por ejemplo Metro y luego tranvía'],
        ['Zapping', '1,72 € en Metro o Carris · 2,05 € en CP', 'Al cambiar de operador se descuenta otro viaje del saldo.', 'De 1 a 4 cobros al día en Metro o Carris'],
        ['24 horas Carris / Metro', '7,25 €', 'Metro, autobuses, tranvías y elevadores de Carris durante 24 horas', 'Desde 4 billetes sencillos o 5 cobros de zapping'],
        ['24 horas Carris / Metro / Transtejo', '10,35 €', 'Carris, Metro y barco entre Cais do Sodré y Cacilhas', 'El día que cruzas a Almada'],
        ['24 horas Carris / Metro / CP', '11,40 €', 'Carris, Metro y trenes urbanos de CP, incluidos Sintra y Cascais. Sin barco', 'Día de Sintra o Cascais con mucho movimiento también en Lisboa'],
        ['Contactless (tarjeta bancaria)', '1,92 € por viaje en Metro', 'Un viaje de Metro, pagando en el torniquete', 'Un trayecto suelto sin comprar tarjeta'],
        ['Pago a bordo', '2,30 € autobús · 3,30 € tranvía', 'Un viaje, comprado al conductor', 'Si subes sin un billete o saldo suficiente'],
        ['Lisboa Card', '31 € (24 h) · 51 € (48 h) · 62 € (72 h)', 'Transporte público, incluidos los trenes de CP a Sintra y Cascais, y entrada a más de 50 museos y monumentos', 'Quien va a encadenar muchos monumentos en pocos días'],
      ] },

      { tipo: 'subtitulo', texto: 'Las cuentas: cuándo compensa el billete de 24 horas' },
      { tipo: 'parrafo', texto: 'Cuatro viajes de metro con zapping a 1,72 € suman 6,88 €. El quinto sube la cuenta a 8,60 €. Ahí ya sale mejor el billete de 24 horas Carris/Metro (7,25 €). Si compras billetes sencillos, basta con cuatro para pasarte de ese precio (4 × 1,90 € = 7,60 €).' },
      { tipo: 'parrafo', texto: 'Cuenta los cobros. En la red regular de Carris puedes pasar del autobús al tranvía en una hora con un solo cobro de zapping. Valida en los dos. Si cambias de operador, por ejemplo del Metro a Carris, te descuentan otro viaje. En ese caso, el billete sencillo cubre ambas entradas si validas la segunda dentro de los 60 minutos desde la primera.' },
      { tipo: 'parrafo', texto: 'Las 24 horas cuentan desde la primera validación, no por día natural. Si lo activas a las 15:00, te sirve hasta las 15:00 del día siguiente, así que también cubre los trayectos de la mañana siguiente.' },

      { tipo: 'subtitulo', texto: 'Sintra, Cascais y el barco a Cacilhas' },
      { tipo: 'parrafo', texto: 'Los trenes a Sintra (desde Rossio) y a Cascais (desde Cais do Sodré) son de CP, y la Navegante también funciona en ellos. Con zapping, cada trayecto en tren cuesta 2,05 €. Si no cargas zapping, el ida y vuelta Lisboa-Sintra o Lisboa-Cascais cuesta 5,10 €.' },
      { tipo: 'parrafo', texto: 'El billete de 24 horas Carris/Metro/CP (11,40 €) cuesta 4,15 € más que el de Carris/Metro. Esa diferencia es casi lo que pagarías por los dos trenes con zapping (4,10 €). Con solo dos viajes de tren, la ventaja del combinado es llevarlo todo en una tarjeta. Si prefieres combinar el billete de 24 horas con zapping, necesitas dos tarjetas. Si vas a Sintra por la mañana y vuelves a cenar, zapping suele salir mejor.' },
      { tipo: 'parrafo', texto: 'En Sintra, el autobús 434 que sube a la Pena no entra en ninguno de estos billetes. CP vende un billete combinado “Train & Bus” por 14 € al día, que incluye la línea de Sintra y los autobuses 434 y 435. Para Cacilhas, al otro lado del río, tienes el de 24 horas con Transtejo (10,35 €) o zapping.' },
      { tipo: 'enlace', texto: 'Cómo encajar el tren, el 434 y la hora de entrada a la Pena en un solo día.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },

      { tipo: 'subtitulo', texto: '¿Y pagar directamente con tarjeta bancaria?' },
      { tipo: 'parrafo', texto: 'En el Metro puedes pasar el torniquete con tu tarjeta bancaria o el móvil, si tienen contactless. Cada viaje cuesta 1,92 €, apenas unos céntimos más que el billete sencillo, y te ahorras comprar la Navegante. Sale peor que el zapping (1,72 €) y, como pasa con la Navegante, cada tarjeta o móvil vale para una sola persona.' },
      { tipo: 'parrafo', texto: 'Para un trayecto suelto en Metro, contactless. Si vas a coger también tranvías y autobuses o vas a estar varios días, la Navegante con zapping sigue siendo más barata.' },

      { tipo: 'subtitulo', texto: '¿Y la Lisboa Card?' },
      { tipo: 'parrafo', texto: 'La Lisboa Card no es una Navegante: es la tarjeta turística de Turismo de Lisboa. Incluye el transporte público (Metro, Carris y los trenes de CP a Sintra y Cascais) y la entrada a más de 50 museos y monumentos. Cuesta 31 € las 24 horas, 51 € las 48 y 62 € las 72. Para niños de 4 a 15 años, 21, 28 y 35 €.' },
      { tipo: 'parrafo', texto: 'Un ejemplo con precios oficiales: los Jerónimos (18 €), la Torre de Belém (15 €) y un día de transporte (7,25 €) suman 40,25 €. La de 24 horas cuesta 31 €. Si ese día solo vas a pasear y ver un museo, no compensa: con zapping te mueves por unos 7 €.' },
      { tipo: 'parrafo', texto: 'Dos detalles antes de comprarla. Para los Jerónimos y la Torre de Belém tienes que reservar hora con el número de tu tarjeta, y no puedes hacerlo hasta que hayas cambiado el bono por la tarjeta física. Si vas a activarla un lunes, comprueba antes qué monumentos y museos abren ese día.' },
      { tipo: 'enlace', texto: 'En la Torre de Belém la Lisboa Card entra gratis, pero hay que reservar franja con el número de la tarjeta. Precio, horario y cómo reservar.', href: '/actividades/torre-de-belem', label: 'Entradas de la Torre de Belém' },

      { tipo: 'subtitulo', texto: 'Dónde comprar y recargar la Navegante' },
      { tipo: 'lista', items: [
        'En las máquinas automáticas de las estaciones de Metro, incluida la del aeropuerto, y en los puestos de venta del Metro.',
        'En las taquillas y máquinas de las estaciones de CP, como Rossio o Cais do Sodré.',
        'Compras la tarjeta y cargas el título en la misma operación.',
        'El zapping se carga desde 3 € y el saldo máximo es de 40 €. En la misma máquina puedes ver cuánto saldo te queda.',
        'Guarda el recibo de la recarga. Si la tarjeta deja de funcionar, te lo piden para pasar el saldo a una nueva.',
      ] },
      { tipo: 'tip', texto: 'Si llegas en avión, compra la tarjeta en la estación de Metro del aeropuerto y carga ya zapping para varios días: con 15 € por persona tienes para unos ocho trayectos y no vuelves a la máquina hasta mitad del viaje.' },

      { tipo: 'subtitulo', texto: 'Errores que cuestan dinero' },
      { tipo: 'lista', items: [
        'Cargar zapping y pretender añadir después un billete de 24 horas. La tarjeta solo admite un tipo de título a la vez: hasta que gastes el saldo zapping, la máquina no te deja cargar el de 24 horas. Solución: carga zapping en cantidades pequeñas o compra una segunda tarjeta (0,50 €) para el día de 24 horas.',
        'Compartir una tarjeta entre dos. No funciona: es individual.',
        'Pagar el tranvía a bordo. 3,30 € frente a 1,72 € con zapping. En el 28 o el 15E, sube con la tarjeta cargada.',
        'Olvidarse de validar en el tranvía o el autobús. Hay que acercar la tarjeta al lector en cada viaje, también con el billete de 24 horas: las condiciones de CP lo dicen expresamente para CP, Carris y Metro.',
        'Comprar algo con la tarjeta en mitad del viaje. CP avisa de que, mientras dura un viaje validado, cargar un título nuevo en la misma tarjeta puede anular la validación.',
        'Tirar la tarjeta al irte. Vale un año: si vuelves a Lisboa o se la das a alguien que viene, sigue funcionando.',
      ] },

      { tipo: 'subtitulo', texto: 'Pases mensuales Navegante' },
      { tipo: 'parrafo', texto: 'El Navegante Metropolitano cuesta 40 € al mes y vale en todo el área metropolitana; el Municipal, 30 € y solo dentro de un municipio. Van en la tarjeta personalizada y son por mes natural. Solo compensan si te quedas varias semanas y coges transporte casi a diario.' },
      { tipo: 'enlace', texto: 'Si quieres ver cómo encaja Navegante con Metro, tranvías, buses y trenes, aquí está la guía general.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
    ],
  },

  'palacio-da-pena-entradas': {
    titulo: 'Palacio da Pena: entradas, horarios y cómo ir desde Lisboa',
    descripcion: 'Qué incluye cada entrada al Palacio da Pena, los precios oficiales de 2027 y lo que cambia el 1 de enero, cómo funciona la hora fija, dónde comprar y cómo subir desde Lisboa en tren desde Rossio y autobús 434.',
    seoTitle: 'Palacio da Pena 2027: entradas, menores gratis y cómo ir',
    metaDescription: 'Adulto 20 €, con hora fija y sin margen si llegas tarde. Desde el 1 de enero de 2027, los menores de 18 no pagan. Qué incluye cada billete y cómo subir.',
    imagen: '/images/commons/sintra-palacio-pena-wikimedia.webp',
    imageAlt: 'Palácio da Pena en Sintra, edificio de colores sobre la sierra',
    categoria: 'Guías',
    fecha: '9 Oct 2026',
    fechaActualizacion: 'Verificado el 18 de diciembre de 2026',
    dateModified: '2026-12-18',
    minutos: 9,
    links: [
      { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa en un día' },
      { href: '/blog/quinta-da-regaleira-entradas', label: 'Quinta da Regaleira: entradas y horarios' },
      { href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante y zapping' },
      { href: '/blog/lisboa-card-vale-la-pena', label: 'Cuándo compensa la Lisboa Card' },
      { href: '/blog/excursiones-desde-lisboa', label: 'Excursiones desde Lisboa' },
      { href: '/blog/lisboa-cuando-llueve', label: 'Planes para un día de lluvia' },
    ],
    fuentes: [
      { label: 'Parques de Sintra: Parque y Palacio Nacional da Pena (horarios, precios y cómo llegar)', href: 'https://www.parquesdesintra.pt/pt/parques-monumentos/parque-e-palacio-nacional-da-pena/' },
      { label: 'Parques de Sintra: horarios y precios de 2027', href: 'https://www.parquesdesintra.pt/pt/planear-a-visita/horarios-e-precos/' },
      { label: 'Parques de Sintra: horarios y precios de 2026', href: 'https://www.parquesdesintra.pt/pt/planear-a-visita/horarios-e-precos-2026/' },
      { label: 'Parques de Sintra: entradas gratis para menores de 18 desde 2027', href: 'https://www.parquesdesintra.pt/pt/planear-a-visita/bilhetes-menores-18-anos/' },
      { label: 'Parques de Sintra: condiciones de la entrada con hora', href: 'https://www.parquesdesintra.pt/pt/planear-a-visita/bilhetes-palacio-da-pena/' },
      { label: 'Parques de Sintra: Visita total y sus horarios', href: 'https://www.parquesdesintra.pt/pt/parques-monumentos/parque-e-palacio-nacional-da-pena/visita-total/' },
      { label: 'Parques de Sintra: preguntas frecuentes (cambios, cierres, residentes, transfer)', href: 'https://www.parquesdesintra.pt/pt/planear-a-visita/faqs/' },
      { label: 'CP: precios de los trenes urbanos de Lisboa 2026 (PDF)', href: 'https://cp.pt/info/documents/d/cp/precos-comboios-urbanos-lisboa' },
      { label: 'CP: horarios de la Línea de Sintra', href: 'https://www.cp.pt/info/en/w/trains-timetables-pdf' },
      { label: 'Sintra434: billete diario de los autobuses 434 y 435', href: 'https://www.sintra434.com/pt/route/sintra-todos-os-palacios-e-castelos-hop-on-hop-off' },
      { label: 'Lisboa Card: descuentos (Pena, 10 %)', href: 'https://www.lisboacard.com/pt/desconto-do-cartao-lisboa/' },
      { label: 'IPMA: previsión por localidad', href: 'https://www.ipma.pt/pt/otempo/prev.localidade.hora/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'La entrada básica al Palacio da Pena cuesta 20 € e incluye el palacio y todo el parque, pero el interior se visita a una hora fija y sin tolerancia de retraso. Desde el 1 de enero de 2027, los menores de 18 años no pagan. El parque abre de 9:00 a 19:00 y el palacio, de 9:30 a 18:30. Yo subo en tren desde Rossio y, en Sintra, en el autobús 434, y llevo la entrada comprada de antes.' },
      { tipo: 'lista', items: [
        'Visita essencial (palacio y parque): 20 € adultos y 18 € mayores de 65. Menores de 18, gratis desde el 1 de enero de 2027 (hasta el 31 de diciembre, de 6 a 17 años pagan 18 €).',
        'La hora del billete es la de entrada al palacio, no al parque. Calcula unos 30 minutos desde la puerta; si llegas tarde, no entras ni te devuelven el dinero.',
        'Sin coche: tren de la Línea de Sintra desde Rossio (unos 40 minutos) y autobús 434 desde la estación de Sintra.',
        'Parque: de 9:00 a 19:00 (última entrada, 18:00). Palacio: de 9:30 a 18:30 (último billete, 17:30; última entrada, 18:00).',
        'Cierra el 24, el 25 y el 31 de diciembre y el 1 de enero.',
        'Comprada en la web oficial, puedes cambiar el día y la hora hasta las 18:00 del día anterior. La de Tiqets no se devuelve ni se cambia.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué entrada elegir' },
      { tipo: 'parrafo', texto: 'Parques de Sintra vende cuatro formas de visitar la Pena. Estas son sus tarifas oficiales para 2027:' },
      { tipo: 'tabla', texto: 'Tarifas de 2027 de Parques de Sintra, consultadas el 18 de diciembre de 2026. Los menores de 6 años no pagan en ninguna. Como los menores de 18 entran gratis, la essencial y la de parque ya no tienen billete familia.', columnas: ['Entrada', 'Qué incluye', 'Adulto (18-64)', '6-17 años', 'Mayores de 65', 'Familia (2+2)'], filas: [
        ['Visita essencial', 'Palacio Nuevo con hora, más el parque y el Chalet de la Condesa d\'Edla', '20 €', 'Gratis', '18 €', '—'],
        ['Visita total', 'Lo anterior más los Aposentos Privados, en grupo de hasta 20 personas con un asistente', '45 €', '20 €', '35 €', '115 €'],
        ['Visita guiada al palacio', 'Con un mediador cultural, 90 minutos', '75 €', '20 €', '67,5 €', '170 €'],
        ['Solo parque', 'Parque y Chalet, sin entrar en el palacio', '15 €', 'Gratis', '12 €', '—'],
      ] },
      { tipo: 'parrafo', texto: 'Hasta el 31 de diciembre de 2026 valen los precios de 2026. En la essencial, los jóvenes de 6 a 17 años pagan 18 € y hay billete familia de 65 €. El de parque cuesta 12 € (10 € jóvenes y mayores de 65). La total y la guiada no cambian.' },
      { tipo: 'parrafo', texto: 'Las entradas gratis de los menores también hay que sacarlas. En la web oficial solo se pueden pedir junto con un billete de adulto, hasta cinco por adulto. En la taquilla no hace falta ir con un adulto. Lleva algún documento con su edad, porque te lo pueden pedir.' },
      { tipo: 'parrafo', texto: 'Hay dos suplementos opcionales: el transfer de ida y vuelta entre la puerta del parque y el palacio (4,50 €, a partir de 6 años) y un circuito hop on hop off por el parque (4,50 €). Al comprar online también puedes añadir el transporte: viajes sin límite durante 24 horas en los autobuses 434 y 435. Compara su precio con el billete diario de los autobuses antes de añadirlo. La Visita total tiene pocas horas al día: cuando lo consulté, a las 11:15, 14:15, 15:00, 15:45, 16:15 y 17:00.' },
      { tipo: 'parrafo', texto: 'Para una primera visita, la essencial ya incluye el palacio y todo el parque; la total añade los Aposentos Privados. Si te basta con los jardines y ver el palacio por fuera, el billete de parque cuesta 15 € desde enero de 2027 (12 € hasta el 31 de diciembre).' },

      { tipo: 'subtitulo', texto: 'Cómo funciona la hora de entrada' },
      { tipo: 'lista', items: [
        'La hora del billete es la de entrada al interior del palacio, no la de la puerta del parque.',
        'Del parque al palacio se sube a pie o en el transfer. Parques de Sintra pide calcular unos 30 minutos.',
        'Si llegas antes de tu hora, no te dejan pasar: aprovecha para ver el parque.',
        'Si llegas tarde, no entras y el billete no se devuelve.',
        'El billete vale para una sola entrada al recinto.',
      ] },
      { tipo: 'parrafo', texto: 'Parques de Sintra dice que ahora mismo la tarde es cuando el palacio recibe menos visitantes, y sugiere ver el parque por la mañana y el palacio después.' },

      { tipo: 'subtitulo', texto: 'Dónde comprar: web oficial o Tiqets' },
      { tipo: 'parrafo', texto: 'Yo la compro con antelación: así eliges la hora que te conviene y no haces cola en la taquilla. Puedes comprarla en dos sitios, y la diferencia que importa está en los cambios.' },
      { tipo: 'tabla', texto: 'Condiciones consultadas el 9 de octubre de 2026 en la web de Parques de Sintra y en la ficha de Tiqets.', columnas: ['', 'Web oficial (Parques de Sintra)', 'Tiqets'], filas: [
        ['Precio de la Visita essencial', '20 €', 'El que marque su ficha; el 9 de octubre de 2026, 22,40 €'],
        ['Cambiar día u hora', 'Sí, online, hasta las 18:00 del día anterior. Si la compraste en 2026, solo puedes moverla hasta el 31 de marzo de 2027', 'No'],
        ['Menores de 18, desde el 1 de enero de 2027', 'Gratis, junto con un billete de adulto', 'Mira en la ficha si hay entrada gratis o a qué precio'],
        ['Devolución', 'Solo si se cancela el evento o el monumento cierra de forma extraordinaria', 'No es reembolsable'],
        ['Si llegas tarde a tu hora', 'No entras y no se devuelve', 'No entras y no se devuelve'],
      ] },
      { tipo: 'parrafo', texto: 'Si tu día en Sintra es fijo, cualquiera de las dos sirve. Si viajas en una época de tiempo inestable y quieres poder pasar la Pena al día más despejado, cómprala en la web oficial: la de Tiqets no se puede cambiar de fecha. Lo que compres en la taquilla tampoco se puede cambiar. Y si vas con menores a partir de enero, en la web oficial sus entradas son gratis.' },
      { tipo: 'parrafo', texto: 'Con la Lisboa Card no entras gratis: da un 10 % de descuento en la Pena. Los residentes en Portugal entran gratis los domingos y festivos nacionales, sacando el billete en la taquilla con el Cartão de Cidadão o un certificado de residencia.' },
      { tipo: 'enlace', texto: 'Si dudas entre comprar las entradas sueltas o la Lisboa Card, aquí están las cuentas.', href: '/blog/lisboa-card-vale-la-pena', label: '¿Vale la pena la Lisboa Card?' },

      { tipo: 'subtitulo', texto: 'Horarios y días de cierre' },
      { tipo: 'tabla', texto: 'Horario publicado por Parques de Sintra para 2027 (igual que el de 2026), consultado el 18 de diciembre de 2026.', columnas: ['', 'Abre', 'Cierra', 'Última entrada'], filas: [
        ['Parque', '9:00', '19:00', '18:00'],
        ['Palacio', '9:30', '18:30', '18:00 (último billete, 17:30)'],
        ['Chalet de la Condesa d\'Edla', '9:00', '17:30', '17:00'],
      ] },
      { tipo: 'parrafo', texto: 'Cierra el 24 y el 25 de diciembre, y el 31 de diciembre y el 1 de enero. También puede cerrar de forma puntual por actos de Estado, por riesgo de incendio en la sierra o por condiciones meteorológicas extremas, así que el día antes mira si hay algún aviso en la web de Parques de Sintra.' },

      { tipo: 'subtitulo', texto: 'Cómo ir desde Lisboa: tren desde Rossio y autobús 434' },
      { tipo: 'parrafo', texto: 'Así voy yo: tren de Rossio a Sintra y, desde la estación, el autobús 434 hasta la Pena. Es también el transporte público que indica Parques de Sintra.' },
      { tipo: 'subseccion', texto: 'El tren de Rossio a Sintra' },
      { tipo: 'parrafo', texto: 'Los trenes de la Línea de Sintra de CP salen de Rossio (también de Oriente y Entrecampos) y tardan unos 40 minutos. El billete de ida y vuelta Lisboa–Sintra cuesta 5,10 €; con saldo zapping en la tarjeta Navegante, cada trayecto cuesta 2,05 €. Mira el horario del día en la web de CP antes de salir.' },
      { tipo: 'enlace', texto: 'Cómo se carga el zapping y qué tarjeta necesitas.', href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa' },
      { tipo: 'subseccion', texto: 'El autobús 434 hasta la Pena' },
      { tipo: 'parrafo', texto: 'El 434 hace un circuito desde la estación de Sintra por el centro, el Castelo dos Mouros y el Palacio da Pena. Según su operador, Sintra434, pasa de media cada 10 minutos entre las 8:50 y las 18:40, y el último sale de la Pena hacia las 19:00. El billete diario de los autobuses 434 y 435 (el 435 va a Regaleira y Monserrate) cuesta 13,50 €, con un 8 % de descuento si lo compras online. Vale 24 horas desde que lo validas, no se devuelve y no incluye ninguna entrada. La Lisboa Card no sirve en estos autobuses.' },
      { tipo: 'parrafo', texto: 'CP vende además el billete Train & Bus: 14 € por un día de Línea de Sintra y autobuses 434 y 435. Si vas y vuelves en tren y subes en el 434, sale más barato que pagar por separado el tren (5,10 €) y el autobús (13,50 €).' },
      { tipo: 'subseccion', texto: 'A pie o en coche' },
      { tipo: 'parrafo', texto: 'Parques de Sintra publica tres rutas a pie, todas en subida: Vila Sassetti, desde el centro histórico (1,85 km, unos 45 minutos); Santa Maria, desde São Pedro de Sintra (1,77 km, 1 hora), y Seteais, desde el palacio de Seteais (2,41 km, 1 h 30 min). En coche particular no se puede subir a la Pena, y por el centro histórico solo pueden circular los residentes.' },

      { tipo: 'subtitulo', texto: 'Si prefieres una excursión organizada' },
      { tipo: 'parrafo', texto: 'Si no quieres cuadrar tren, autobús y hora de entrada, hay excursiones de día completo desde Lisboa con el transporte incluido. Antes de reservar, mira en la ficha si incluyen la entrada a la Pena (y a qué parte) y cuánto tiempo dejan allí.' },
      { tipo: 'enlace', texto: 'En la ficha de Sintra tienes el día resumido: qué ver, cuánto tiempo pide y el error más común con la hora de la Pena.', href: '/blog/sintra-desde-lisboa', label: 'Ficha de Sintra: Pena y Regaleira' },

      { tipo: 'subtitulo', texto: 'Qué día ir: mira el tiempo' },
      { tipo: 'parrafo', texto: 'Si el día amanece frío y con niebla en la sierra, yo no iría a la Pena ese día. Con niebla no se aprecian igual el palacio ni las vistas, que son buena parte de la visita. Mira la previsión y, si puedes, deja la Pena para el día más despejado.' },
      { tipo: 'parrafo', texto: 'La propia Parques de Sintra describe el conjunto como "frecuentemente bajo el velo de la niebla característica de la sierra de Sintra". Consulta la previsión del IPMA para Sintra, no la de Lisboa. Y recuerda que, para poder mover la visita, la entrada tiene que permitirlo: la de la web oficial sí; la de Tiqets y la de taquilla, no.' },
      { tipo: 'enlace', texto: 'Para organizar el resto del día en Sintra (qué combinar con la Pena y en qué orden), tienes la guía completa.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa en un día' },
    ],
  },

  'lisboa-en-navidad': {
    titulo: 'Lisboa en Navidad 2026: luces, mercados y qué abre cada día',
    descripcion: 'El mercado del Rossio acaba el 21 de diciembre. Las luces de la Baixa siguen hasta el 6 de enero y Wonderland, hasta el día 3.',
    seoTitle: 'Navidad en Lisboa 2026: luces hasta el 6 de enero',
    metaDescription: 'Luces en la Baixa del 29 de noviembre al 6 de enero. Fechas del mercado del Rossio y de Wonderland, y qué abre el 24, el 25 y el 31 de diciembre.',
    imagen: '/images/lisboa-originales/rua-augusta-arco-lisboa.webp',
    imageAlt: 'Rua Augusta con el Arco al fondo, el tramo central del paseo de las luces de Navidad en la Baixa',
    categoria: 'Planificación',
    fecha: '9 Oct 2026',
    fechaActualizacion: 'Actualizado el 18 de diciembre de 2026',
    dateModified: '2026-12-18',
    minutos: 9,
    links: [
      { href: '/blog/festivales-eventos-lisboa-2026', label: 'Festivales y eventos en Lisboa 2026' },
      { href: '/blog/mejor-epoca-visitar-lisboa', label: 'Mejor época para visitar Lisboa' },
      { href: '/blog/lisboa-cuando-llueve', label: 'Qué hacer en Lisboa cuando llueve' },
      { href: '/blog/mejores-mercados-lisboa', label: 'Mercados de Lisboa' },
      { href: '/blog/lisboa-con-ninos', label: 'Lisboa con niños' },
      { href: '/blog/excursiones-desde-lisboa', label: 'Excursiones desde Lisboa' },
      { href: '/blog/obidos-vila-natal', label: 'Óbidos Vila Natal 2026' },
      { href: '/blog/nochevieja-lisboa', label: 'Nochevieja en Lisboa 2026' },
      { href: '/blog/dulces-navidad-portugal', label: 'Dulces de Navidad en Portugal' },
      { href: '/blog/pesebres-lisboa', label: 'Pesebres en Lisboa' },
    ],
    fuentes: [
      { label: 'Câmara Municipal de Lisboa (12/11/2026): «Cidade celebra chegada do Natal no Terreiro do Paço»', href: 'https://www.lisboa.pt/cidade-informa/noticias/detalhe/cidade-celebra-chegada-do-natal-no-terreiro-do-paco' },
      { label: 'Visit Lisboa: Christmas Lights 2026 (29 de noviembre al 6 de enero)', href: 'https://www.visitlisboa.com/pt-pt/eventos/iluminaces-de-natal-2' },
      { label: 'Câmara Municipal de Lisboa: encendido y horario de las luces de Navidad 2025', href: 'https://informacao.lisboa.pt/noticias/detalhe/lisboa-celebra-o-inicio-do-natal' },
      { label: 'NiT (3/10/2026): luces de 2026 en montaje, sin fecha de encendido', href: 'https://www.nit.pt/fora-de-casa/na-cidade/ainda-estamos-em-outubro-mas-ja-estao-a-ser-instaladas-as-luzes-de-natal-em-lisboa' },
      { label: 'Time Out Lisboa: montaje y gestión de las luces de 2026', href: 'https://www.timeout.pt/lisboa/pt/noticias/iluminacoes-de-natal-ja-comecaram-a-ser-montadas-em-lisboa-100226' },
      { label: 'ADBP: Rossio Christmas Market 2026 (fechas, horarios y tren de Navidad)', href: 'https://www.adbaixapombalina.pt/rossio-christmas-market.html' },
      { label: 'NiT (9/10/2026): fechas anunciadas del mercado del Rossio 2026', href: 'https://www.nit.pt/fora-de-casa/na-cidade/ja-sabemos-quando-o-comboio-regressa-ao-mercado-de-natal-do-rossio' },
      { label: 'Visit Lisboa: Wonderland Lisboa 2026 (27 de noviembre al 3 de enero)', href: 'https://www.visitlisboa.com/pt-pt/eventos/wonderland-lisboa_' },
      { label: 'Blueticket: horarios de Wonderland Lisboa 2026', href: 'https://wonderland.bymeoblueticket.pt/pt/tour/148/wonderland-lisboa' },
            { label: 'Campo Pequeno: Mercado de Natal de Avenidas Novas 2026', href: 'https://www.sagrescampopequeno.pt/pt/mercado-de-natal-avenidas-novas-2026' },
      { label: 'Município de Óbidos: Óbidos Vila Natal 2026/27', href: 'https://agenda.obidos.pt/evento/obidos-vila-natal/' },
      { label: 'Óbidos Vila Natal: horarios y precios 2026', href: 'https://obidosvilanatal.pt/horarios-e-precos/' },
      { label: 'Rodoviária do Oeste: Rápida Verde (PDF)', href: 'https://rodoviariadooeste.pt/wp-content/uploads/rapida_linha_verde.pdf' },
      { label: 'Castelo de São Jorge: horarios y cierres', href: 'https://castelodesaojorge.pt/como-visitar/horarios/' },
      { label: 'Observador/Lusa: cierres del 24 y el 31 de diciembre de 2025', href: 'https://observador.pt/2025/12/23/museus-e-monumentos-publicos-encerrados-nos-dias-24-e-31/' },
      { label: 'Oceanário de Lisboa: horario y días especiales', href: 'https://oceanario.pt/planear-visita/' },
      { label: 'Metro de Lisboa: Nochebuena y Nochevieja 2025', href: 'https://www.metrolisboa.pt/institucional/2025/12/22/metro-de-lisboa-funciona-ate-as-01h00-na-noite-de-natal-e-na-passagem-de-ano/' },
      { label: 'Metro de Lisboa: cierres de estaciones en Nochevieja 2025', href: 'https://www.metrolisboa.pt/institucional/2025/12/30/metro-de-lisboa-funciona-ate-as-01h00-na-passagem-de-ano/' },
      { label: 'Visit Lisboa: Nochevieja 2026/27 en el Terreiro do Paço', href: 'https://www.visitlisboa.com/pt-pt/eventos/new-year-s-eve-lisboa-1' },
      { label: 'Câmara Municipal de Lisboa: «Lisboa entra em 2026»', href: 'https://informacao.lisboa.pt/noticias/detalhe/lisboa-entra-em-2026' },
      { label: 'IPMA: normal climatológica 1991-2020, Lisboa (PDF)', href: 'https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GEOFISICO.pdf' },
      { label: 'Confeitaria Nacional: historia del bolo-rei', href: 'https://confeitarianacional.com/sobre-nos/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Si llegas en Nochebuena, ve primero al Parque Eduardo VII. El 24 de diciembre Wonderland cierra a las 16:00. Después puedes bajar hacia el Rossio y recorrer la Rua Augusta hasta el árbol de la Praça do Comércio. Para el día de Navidad, cambia el orden de los planes. Wonderland abre a las 16:00.' },
      { tipo: 'lista', items: [
        'Mercado del Rossio, del 15 de noviembre al 21 de diciembre de 2026. Entrada libre.',
        'Luces de Navidad, del 29 de noviembre de 2026 al 6 de enero de 2027. El árbol está en la Praça do Comércio.',
        'Wonderland Lisboa, del 27 de noviembre de 2026 al 3 de enero de 2027. La entrada al recinto es gratuita.',
        'El 25 de diciembre y el 1 de enero cierran el Castelo de São Jorge, los Jerónimos y la Torre de Belém. El Oceanário abre, con horario especial.',
        'El 31 de diciembre hay música desde las 21:30 en la Praça do Comércio y fuegos sobre el Tajo a medianoche. La entrada es libre.',
        'Diciembre: unos 15 °C de máxima, 9 °C de mínima y una media de 10 días de lluvia.',
      ] },

      { tipo: 'subtitulo', texto: 'Una tarde de diciembre: Rossio, luces y Praça do Comércio' },
      { tipo: 'parrafo', texto: 'Lo que más me gusta es bajar desde el Rossio hasta el Tajo al anochecer. Es un paseo llano de menos de un kilómetro, gratis y sin reserva. Si vienes después del 21 de diciembre, puedes hacer el mismo recorrido sin el mercado.' },
      { tipo: 'lista', items: [
        'Hasta el 21 de diciembre, empieza por el mercado del Rossio. Abre de domingo a jueves de 10:00 a 22:00 y los viernes, sábados y vísperas de festivo hasta las 23:00.',
        'Desde el Rossio, baja por la Rua Augusta al anochecer. Verás el arco al fondo de la calle iluminada.',
        'Termina en la Praça do Comércio, pasando bajo el Arco da Rua Augusta. Ahí está el árbol de Navidad de la ciudad, que se estrena con las luces.',
      ] },
      { tipo: 'parrafo', texto: 'Si llueve se puede hacer igual, pero con calzado que agarre: el empedrado mojado resbala. Si quieres empezar por Wonderland, baja en Parque o Marquês de Pombal. Desde el Parque Eduardo VII puedes ir andando al Rossio por la Avenida da Liberdade.' },
      { tipo: 'enlace', texto: 'Si te gustan los pesebres, en la Basílica da Estrela y en la Sé hay dos de Machado de Castro que se ven todo el año.', href: '/blog/pesebres-lisboa', label: 'Pesebres en Lisboa' },

      { tipo: 'subtitulo', texto: 'Las luces de Navidad' },
      { tipo: 'parrafo', texto: 'El 29 de noviembre, a las 18:30, la Câmara de Lisboa programó el encendido del árbol en la Praça do Comércio. Carlos Moedas y un grupo de niños daban paso a la Orquestra Tejo y a Ana Moura. El programa incluía fuegos artificiales y ocho minutos de figuras en el cielo con unos 300 drones. La Associação Turismo de Lisboa gestiona la instalación de las luces, que se mantienen hasta el 6 de enero.' },
      { tipo: 'parrafo', texto: 'Las 18:30 eran la hora del estreno. Para el resto de las noches de 2026 no hemos podido confirmar el horario. En 2025, según la Câmara, se encendían a las 17:30 y se apagaban a medianoche de domingo a jueves, a la 01:00 los viernes y sábados, y a las 02:00 el día de Navidad y en Nochevieja. Estuvieron en 46 calles, plazas y avenidas.' },

      { tipo: 'subtitulo', texto: 'Mercados de Navidad' },
      { tipo: 'tabla', texto: 'Fechas de 2025 y de 2026.', columnas: ['Mercado', 'Dónde', '2025', '2026'], filas: [
        ['Rossio Christmas Market', 'Praça Dom Pedro IV (Rossio)', 'Del 14 de noviembre al 21 de diciembre. Gratis', 'Del 15 de noviembre al 21 de diciembre. Gratis'],
        ['Wonderland Lisboa', 'Parque Eduardo VII', 'Del 28 de noviembre al 4 de enero. Entrada libre al recinto', 'Del 27 de noviembre al 3 de enero de 2027. Entrada libre al recinto'],
        ['Mercado de Natal do Campo Pequeno', 'Campo Pequeno', 'Del 28 de noviembre al 1 de diciembre y del 5 al 8 de diciembre', '28 nov–1 dic, 5–8 dic y 11–13 dic. Entrada: 2 €'],
      ] },
      { tipo: 'parrafo', texto: 'El del Rossio es mi favorito y el más céntrico: casetas de madera con artesanía y comida, la Casa de Papá Noel y un tren eléctrico gratuito que recorre la Baixa. Lo organiza la Associação de Dinamização da Baixa Pombalina. En 2026, según la ADBP, el tren funciona de 15:00 a 22:00, y hasta las 23:00 los viernes, sábados y vísperas de festivo, entre el 15 de noviembre y el 21 de diciembre.' },
      { tipo: 'parrafo', texto: 'Campo Pequeno abre del 5 al 8 y del 11 al 13 de diciembre, de 11:00 a 21:00. El segundo bloque pendiente se centra en vino, queso y otros productos de la mesa navideña.' },
      { tipo: 'parrafo', texto: 'En los mercados, lo clásico es la ginjinha, las castañas asadas, el vino caliente y el bolo-rei. Hay que probarlos, aunque a mí personalmente no me encantan.' },
      { tipo: 'enlace', texto: 'Para los mercados que abren todo el año, tienes la guía de mercados.', href: '/blog/mejores-mercados-lisboa', label: 'Mercados de Lisboa' },
      { tipo: 'enlace', texto: 'Rabanadas, filhós, bolo-rei y lo que se cena el 24.', href: '/blog/dulces-navidad-portugal', label: 'Dulces de Navidad en Portugal' },

      { tipo: 'subtitulo', texto: 'Wonderland Lisboa' },
      { tipo: 'parrafo', texto: 'Otro de mis planes de diciembre es pasar la tarde en el Parque Eduardo VII. En Wonderland hay una noria, una pista de hielo y puestos de artesanía y comida. Puedes entrar a dar una vuelta sin comprar billete. La noria y otras atracciones se pagan aparte.' },
      { tipo: 'parrafo', texto: 'La edición de este invierno va del 27 de noviembre de 2026 al 3 de enero de 2027. Si encuentras un calendario que termina el 4 de enero, fíjate en el año. Es el de la temporada anterior, que empezó el 28 de noviembre de 2025.' },
      { tipo: 'parrafo', texto: 'El 24 y el 31 de diciembre el recinto abre de 10:00 a 16:00. El 25 de diciembre y el 1 de enero abre de 16:00 a medianoche. Si quieres subir a la noria, mira también las horas disponibles en la taquilla para ese día.' },
      { tipo: 'enlace', texto: 'Si vas con niños, tienes más planes en la guía de Lisboa con niños.', href: '/blog/lisboa-con-ninos', label: 'Lisboa con niños' },

      { tipo: 'subtitulo', texto: 'Excursión: Óbidos Vila Natal' },
      { tipo: 'parrafo', texto: 'Óbidos, un pueblo amurallado al norte de Lisboa, monta en Navidad un recinto con atracciones y actividades para familias en la Cerca do Castelo. Según el Ayuntamiento de Óbidos, la edición de 2026 va del 27 de noviembre de 2026 al 3 de enero de 2027.' },
      { tipo: 'parrafo', texto: 'Entrar al pueblo es gratis; el recinto de la Vila Natal es de pago, por sesiones y con aforo limitado. En 2026 la entrada general cuesta 12 €; la de niños de 3 a 11 años, 8 €, y la de estudiantes y mayores de 65, 11 €. Abre de 10:00 a 18:00 de lunes a jueves hasta el 17 de diciembre (hasta las 20:00 del 21 al 30) y de 10:00 a 21:00 los viernes, fines de semana y festivos; el 24 y el 31, de 10:00 a 17:00, y cierra el 25 y el 1.' },
      { tipo: 'parrafo', texto: 'Por tu cuenta, el autobús Rápida Verde de Rodoviária do Oeste une Óbidos con Campo Grande, en Lisboa, en 1 hora; el billete sencillo cuesta 9,45 €. El tren no compensa este invierno: desde marzo de 2026 CP cubre el tramo entre Mira Sintra-Meleças y Caldas da Rainha, que incluye Óbidos, con un autobús de sustitución bastante más lento.' },
      { tipo: 'enlace', texto: 'Horarios del autobús, precios de 2026 y qué ver en el pueblo.', href: '/blog/obidos-vila-natal', label: 'Óbidos Vila Natal 2026' },
      { tipo: 'enlace', texto: 'Más ideas para salir de Lisboa un día.', href: '/blog/excursiones-desde-lisboa', label: 'Excursiones desde Lisboa' },

      { tipo: 'subtitulo', texto: 'Qué comer: bolo-rei y otros dulces de Navidad' },
      { tipo: 'lista', items: [
        'Bolo-rei: corona de masa con frutos secos y fruta escarchada. La Confeitaria Nacional, en la Praça da Figueira, dice que fue ella quien trajo la receta de Francia, en 1875.',
        'Bolo-rainha: la versión sin fruta escarchada, solo con frutos secos.',
        'Rabanadas: pan empapado en leche y huevo, frito y pasado por azúcar y canela. Se parecen mucho a las torrijas.',
        'Bacalhau da consoada: la cena familiar del 24 se basa en bacalao cocido con patata, col y huevo.',
      ] },
      { tipo: 'enlace', texto: 'Qué más pedir en la mesa portuguesa.', href: '/blog/gastronomia-portuguesa-guia', label: 'Gastronomía portuguesa' },

      { tipo: 'subtitulo', texto: 'Qué abre el 24, el 25, el 31 y el 1 de enero' },
      { tipo: 'tabla', texto: 'Las horas del Oceanário son las de estas fiestas. Los datos de 2025 sirven solo como referencia. Si vas a un monumento el 24 o el 31, confirma primero que abra ese día.', columnas: ['Sitio', '24 dic', '25 dic', '31 dic', '1 ene'], filas: [
        ['Castelo de São Jorge', 'Cerrado', 'Cerrado', 'Cerrado', 'Cerrado'],
        ['Jerónimos y Torre de Belém', 'En 2025, cerrados', 'Cerrados', 'En 2025, cerrados', 'Cerrados'],
        ['Oceanário (2026)', '09:30-19:00 (última entrada 18:00)', '11:00-20:00 (última entrada 19:00)', '09:30-19:00 (última entrada 18:00)', '11:00-20:00 (última entrada 19:00)'],
        ['Wonderland (2026)', '10:00-16:00', '16:00-00:00', '10:00-16:00', '16:00-00:00'],
        ['Óbidos Vila Natal (2026)', '10:00-17:00', 'Cerrado', '10:00-17:00', 'Cerrado'],
        ['Metro (2025)', 'Hasta la 01:00', 'Desde las 6:30', 'Hasta la 01:00', 'Desde las 6:30'],
      ] },
      { tipo: 'parrafo', texto: 'En 2025 el Gobierno dio tolerância de ponto (un día libre para los funcionarios) el 24 y el 31, y por eso los museos y monumentos de Museus e Monumentos de Portugal, entre ellos los Jerónimos y la Torre de Belém, cerraron también esos días. Para 2026, confirma la apertura de cada monumento antes de reservar. Los horarios especiales del Oceanário sí están publicados.' },
      { tipo: 'enlace', texto: 'El 25 de diciembre, con el castillo y los Jerónimos cerrados, el Oceanário abre de 11:00 a 20:00. Precio según la hora y cómo comprar la entrada.', href: '/actividades/oceanario-lisboa', label: 'Entradas del Oceanário de Lisboa' },
      { tipo: 'parrafo', texto: 'Si quieres cenar fuera el 24 o el 25, confirma antes que el restaurante abre y reserva: en Portugal la noche del 24 es de cena familiar en casa.' },
      { tipo: 'enlace', texto: 'Esos días el metro es lo más fiable para moverte.', href: '/blog/metro-lisboa-guia', label: 'Metro de Lisboa' },

      { tipo: 'subtitulo', texto: 'Nochevieja en la Praça do Comércio' },
      { tipo: 'parrafo', texto: 'El 31 de diciembre de 2026 la fiesta de la Praça do Comércio empieza a las 21:30. La entrada es libre y a medianoche hay fuegos artificiales sobre el Tajo. Para hacerte una idea de cuánta gente cabe allí, el Ayuntamiento calculó que en la edición de 2025 se reunieron unas 135.000 personas.' },
      { tipo: 'parrafo', texto: 'Metro en 2025: funcionó hasta la 01:00, pero la estación Terreiro do Paço cerró a las 17:00 del día 31, y en Restauradores se cerró a las 22:00 el acceso a la estación de tren. Cuenta con llegar andando desde Baixa-Chiado o Rossio y queda con los tuyos en un punto fijo.' },
      { tipo: 'enlace', texto: 'Otros sitios para ver los fuegos, trenes de madrugada y la norma del alcohol, en la guía de Nochevieja.', href: '/blog/nochevieja-lisboa', label: 'Nochevieja en Lisboa 2026' },
      { tipo: 'enlace', texto: 'Si después quieres seguir la noche, aquí tienes las zonas de copas.', href: '/blog/vida-nocturna-lisboa', label: 'Vida nocturna en Lisboa' },

      { tipo: 'subtitulo', texto: 'Tiempo en diciembre y qué llevar' },
      { tipo: 'parrafo', texto: 'Según la normal climatológica del IPMA (1991-2020, Lisboa), en diciembre la máxima media es de 15,4 °C, la mínima de 9,4 °C y llueve de media 10 días, con 108,5 mm en el mes. Lleva calzado con suela que agarre, chubasquero o paraguas plegable y algo de abrigo para la noche.' },
      { tipo: 'enlace', texto: 'Para los días que no para de llover.', href: '/blog/lisboa-cuando-llueve', label: 'Qué hacer en Lisboa cuando llueve' },
      { tipo: 'enlace', texto: 'Si te quedas hasta después de Reyes: el tiempo, qué cierra y qué hacer en enero.', href: '/blog/lisboa-en-enero', label: 'Lisboa en enero' },
    ],
  },

  'obidos-vila-natal': {
    titulo: "Óbidos en Navidad 2026: Vila Natal, fechas y cómo ir desde Lisboa",
    descripcion: "Fechas, horarios y precios oficiales de Óbidos Vila Natal 2026, el autobús Rápida Verde desde Campo Grande, por qué este invierno no compensa el tren y qué ver en el pueblo.",
    seoTitle: "Óbidos en Navidad 2026: Vila Natal, precios y cómo ir",
    metaDescription: "La Navidad de Óbidos, del 27 de noviembre al 3 de enero: entrada general 12 €, infantil 8 €, y cómo ir desde Lisboa.",
    imagen: "/images/obidos-calle-casas-encaladas.webp",
    imageAlt: "Calle empedrada de Óbidos con casas encaladas y zócalos azules",
    categoria: "Guías",
    fecha: "9 Oct 2026",
    fechaActualizacion: "Verificado el 24 de noviembre de 2026",
    dateModified: "2026-11-24",
    minutos: 9,
    links: [
      { href: "/blog/lisboa-en-navidad", label: "Lisboa en Navidad 2026" },
      { href: "/blog/excursiones-desde-lisboa", label: "Excursiones desde Lisboa" },
      { href: "/blog/metro-lisboa-guia", label: "Metro de Lisboa: cómo llegar a Campo Grande" },
      { href: "/blog/lisboa-con-ninos", label: "Lisboa con niños" },
      { href: "/blog/nochevieja-lisboa", label: "Nochevieja en Lisboa 2026" },
    ],
    fuentes: [
      { label: "Município de Óbidos: Óbidos Vila Natal 2026/27 (fechas y lugar)", href: "https://agenda.obidos.pt/evento/obidos-vila-natal/" },
      { label: "Óbidos Vila Natal: horarios y precios de 2026", href: "https://obidosvilanatal.pt/es/horarios-y-precios" },
      { label: "BOL: entradas de Óbidos Vila Natal 2026", href: "https://www.bol.pt/Comprar/Bilhetes/186350-obidos_vila_natal_2026-cerca_do_castelo_de_obidos/" },
      { label: "Óbidos Vila Natal: preguntas frecuentes (qué incluye, sesiones, cambios, accesibilidad)", href: "https://obidosvilanatal.pt/perguntas-frequentes/" },
      { label: "Óbidos Vila Natal: información útil (aparcamientos, cajeros, accesos)", href: "https://obidosvilanatal.pt/informacoes-uteis/" },
      { label: "Taquilla online oficial de Óbidos (BOL)", href: "https://obidos.bol.pt/" },
      { label: "Rodoviária do Oeste: Rápida Verde, horario desde el 6/10/2026 y precios (PDF)", href: "https://rodoviariadooeste.pt/wp-content/uploads/rapida_linha_verde.pdf" },
      { label: "CP: horario regional de la Línea del Oeste desde el 19/7/2026 (PDF)", href: "https://www.cp.pt/info/documents/d/cp/comboios-regionais-lisboa-figueira-da-foz-oeste" },
      { label: "CP: autobús de sustitución entre Caldas da Rainha y Mira Sintra-Meleças (PDF)", href: "https://www.cp.pt/info/documents/d/cp/locais-paragem-oeste" },
      { label: "ON FM (14/8/2026): previsión de reapertura de la Línea del Oeste", href: "https://onfm.pt/2026/08/14/comboios-da-linha-do-oeste-regressam-em-2027/" },
      { label: "24notícias: obras y regreso de los trenes al Oeste", href: "https://24noticias.sapo.pt/atualidade/artigos/comboios-voltam-ao-oeste-em-janeiro-apos-arranjos-de-40-milhoes" },
      { label: "DGADR: Ginja de Óbidos e Alcobaça IGP", href: "https://tradicional.dgadr.gov.pt/pt/cat/frutos-frescos/563-ginja-de-obidos-e-alcobaca-igp" },
      { label: "GOV.UK: registro de Ginja de Óbidos e Alcobaça como IGP (29/6/2016)", href: "https://www.gov.uk/protected-food-drink-names/ginja-de-bidos-e-alcobaca" },
      { label: "Oppidum: historia de la ginja en vasito de chocolate (versión del productor)", href: "https://ginjadeobidos.com/ginja-com-chocolate-050/" },
      { label: "TVI (11/12/2015): Óbidos entra en la red de Ciudades de la Literatura de la UNESCO", href: "https://tvi.iol.pt/noticias/sociedade/11-12-2015/obidos-entra-nas-cidades-da-literatura-da-unesco" },
      { label: "Câmara Municipal de Óbidos: Livraria de Santiago", href: "https://www.cm-obidos.pt/viver/cultura-e-patrimonio/eventos-culturais/obidos-vila-literaria-folio-latitudes/rede-literaria-de-obidos/poi/livraria-de-santiago" },
      { label: "Foto de portada: «Óbidos -1», de Art Prof (Flickr), licencia CC BY 2.0, vía Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:%C3%93bidos_-1_(52113575953).jpg" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Óbidos Vila Natal es el recinto de Navidad que el Ayuntamiento de Óbidos monta cada año dentro de la Cerca do Castelo, en lo alto del pueblo amurallado. La edición de 2026 va del 27 de noviembre de 2026 al 3 de enero de 2027, y este año gira en torno a Pinocho y las marionetas. Los precios y el horario de 2026 ya están publicados: abajo los tienes tal como los da la organización. Yo todavía no he estado en Óbidos: esta guía no sale de mi experiencia, sino de lo que publican el Ayuntamiento, la propia Vila Natal, Rodoviária do Oeste y CP." },
      { tipo: 'lista', items: [
        "Fechas 2026: del 27 de noviembre de 2026 al 3 de enero de 2027, según la agenda del Ayuntamiento de Óbidos.",
        "Precio 2026: 12 € la entrada general, 8 € de 3 a 11 años y 11 € estudiantes y mayores de 65. La familia de 2 adultos y 2 niños, 36 €.",
        "Entradas: el 24 de noviembre de 2026, en la web oficial y en BOL, la general cuesta 12 €, la de niños de 3 a 11 años 8 € y la de estudiantes o mayores de 65, 11 €. Ya no aparece un vale de preventa a 6 € en esas tarifas. Si ya tienes un bono de preventa, la organización explica cómo canjearlo en obidos.bol.pt, eligiendo día y hora.",
        "Sin coche: autobús Rápida Verde desde Campo Grande. Tarda 1 hora, el billete sencillo cuesta 9,45 € y el último de vuelta sale de Óbidos a las 21:45.",
        "Entrar al pueblo es gratis. Solo se paga el recinto navideño, que está arriba, junto al castillo.",
        "La entrada es para un día y una hora de entrada concretos; una vez dentro, no hay límite de tiempo.",
        "El tren no compensa este invierno: el tramo hasta Óbidos se hace en autobús de sustitución de CP y tarda más del doble.",
        "Cierra el 25 de diciembre y el 1 de enero. El 24 y el 31 abre de 10:00 a 17:00.",
      ] },

      { tipo: "subtitulo", texto: "Fechas y horario" },
      { tipo: "parrafo", texto: "Del 27 de noviembre de 2026 al 3 de enero de 2027. Este es el horario de 2026 que publica la web oficial de Óbidos Vila Natal:" },
      { tipo: 'tabla', texto: "Horario de Óbidos Vila Natal 2026, según su web oficial (consultada el 25 de octubre de 2026).", columnas: ["Día", "Horario 2026"], filas: [
        ["Lunes a jueves, del 30 de noviembre al 17 de diciembre", "10:00-18:00"],
        ["Lunes a jueves, del 21 al 30 de diciembre", "10:00-20:00"],
        ["Viernes, sábados, domingos y festivos (1 y 8 de diciembre incluidos)", "10:00-21:00"],
        ["24 y 31 de diciembre", "10:00-17:00"],
        ["25 de diciembre y 1 de enero", "Cerrado"],
      ] },
      { tipo: "parrafo", texto: "Las puertas cierran una hora antes que el recinto. Un martes de principios de diciembre cierra a las 18:00, así que si llegas a las 17:30 ya no entras." },
      { tipo: "parrafo", texto: "Si compras en el pueblo, hay dos taquillas. La de la Porta da Vila abre una hora antes que el recinto y cierra dos horas antes del cierre. La que está junto a la entrada abre media hora antes y cierra hora y media antes del cierre." },

      { tipo: "subtitulo", texto: "Entradas y precios" },
      { tipo: "parrafo", texto: "Precios oficiales de 2026. Subieron respecto a 2025, cuando la general costaba 10 €:" },
      { tipo: 'tabla', texto: "Tabla de precios oficial de Óbidos Vila Natal 2026 (consultada el 25 de octubre de 2026). Los menores de 3 años no pagan.", columnas: ["Entrada", "Precio 2026", "Para quién"], filas: [
        ["General", "12 €", "Mayores de 12 años"],
        ["Niño", "8 €", "De 3 a 11 años"],
        ["Estudiante", "11 €", "De 12 a 25 años, con justificante de estudiante"],
        ["Sénior", "11 €", "Mayores de 65, con justificante"],
        ["Familia", "36 € / 42 € / 48 €", "2 adultos con 2, 3 o 4 niños"],
        ["Discapacidad", "6 € la general", "Grado igual o superior al 60 %, para la persona y su acompañante. Si es un niño: 50 % sobre la entrada de niño y sobre la del acompañante"],
        ["Compra", "obidos.bol.pt", "Por sesión, online o en las taquillas del recinto. Si ya tienes un bono de preventa, se canjea allí por una entrada con día y hora"],
      ] },
      { tipo: "parrafo", texto: "Según la web oficial, la entrada de 2026 incluye la Casa de Papá Noel, la rampa de hielo (el «Mergulho do Pinocchio»), los teatros de marionetas, los talleres, el pintacaras, la oficina de correos, las zonas de juego y el mercado de Navidad. La pista de patinaje, el carrusel, el trenecito y la noria pequeña se pagan aparte, cada uno en su taquilla." },
      { tipo: 'lista', items: [
        "Si ya compraste un vale de preventa, la web oficial dice que lo canjeas en obidos.bol.pt: eliges día y hora y usas la opción de cambio de bonos (Troca de Vouchers). Sin ese canje, el vale no sirve como entrada.",
        "El 24 de noviembre de 2026 ese vale a 6 € ya no aparece en la lista oficial de precios ni en la ficha de entradas de BOL.",
      ] },
      { tipo: 'lista', items: [
        "La entrada vale para un día y una hora de entrada. Dentro puedes quedarte el tiempo que quieras.",
        "Puedes salir y volver a entrar el mismo día, avisando al personal de seguridad en la salida.",
        "Los cambios de fecha y las devoluciones se piden por correo a ajuda@bol.pt, según las preguntas frecuentes de la organización.",
        "La organización avisa de que el aforo es limitado y de que las entradas se pueden agotar: cómpralas online en la taquilla oficial (obidos.bol.pt).",
        "Es al aire libre. Con mal tiempo pueden cerrar algunas atracciones.",
      ] },
      { tipo: "parrafo", texto: "El programa está pensado para niños: casi todo gira en torno a Papá Noel, el hielo y los talleres. Si vas sin niños, el recinto puede quedarse corto, y te puede bastar con pasear por el pueblo, que es gratis." },

      { tipo: "subtitulo", texto: "Cómo ir desde Lisboa: autobús Rápida Verde desde Campo Grande" },
      { tipo: "parrafo", texto: "Es la forma más directa de llegar sin coche, y la web de la Vila Natal remite a Rodoviária do Oeste para el autobús. Sale de Campo Grande, donde para el metro de las líneas Amarilla y Verde, y tarda 1 hora hasta Óbidos." },
      { tipo: "parrafo", texto: "El billete sencillo Lisboa–Óbidos cuesta 9,45 € (4,75 € de 4 a 12 años, 7,55 € mayores de 65 y 8,05 € jóvenes). Los menores de 4 años no pagan. Se compra a bordo, en las taquillas de Rodoviária do Oeste o en la app MOOV-U. En la tabla de precios no hay billete de ida y vuelta: son dos sencillos." },
      { tipo: 'tabla', texto: "Horario de la Rápida Verde en vigor desde el 6 de octubre de 2026 (Rodoviária do Oeste).", columnas: ["", "Lisboa → Óbidos", "Óbidos → Lisboa"], filas: [
        ["Laborables", "De 07:00 a 00:30, cada 30-60 minutos", "De 05:30 a 21:45"],
        ["Sábados, domingos y festivos", "07:30, 09:30, 10:30, 11:30, 12:30, 14:30, 15:30, 16:30, 17:00, 17:30, 18:30, 19:30, 20:30, 21:30, 23:00 y 00:30", "06:15, 07:15, 08:15, 09:15, 10:15, 12:15, 13:15, 14:15, 15:15, 16:15, 17:15, 17:45, 18:15, 19:15, 20:15 y 21:45"],
      ] },
      { tipo: 'lista', items: [
        "El último autobús de vuelta sale de Óbidos a las 21:45 y llega a Campo Grande a las 22:45, entre semana y en fin de semana. El recinto está en la parte más alta del pueblo: no lo apures.",
        "Algunos autobuses de la tarde que salen de Lisboa solo llegan a Bombarral y no paran en Óbidos. Mira la columna de Óbidos en el horario.",
        "Rodoviária do Oeste avisa de que el horario puede cambiar en vacaciones y épocas festivas. Revísalo la semana de tu viaje, sobre todo si vas el 24, el 31 o un festivo (1 y 8 de diciembre).",
      ] },
      { tipo: "parrafo", texto: "Un ejemplo para un sábado: autobús de las 9:30 en Campo Grande, llegada a Óbidos a las 10:30, paseo por el pueblo, entrada a la Vila Natal a primera hora de la tarde y vuelta en el de las 19:15 o el de las 20:15." },
      { tipo: "enlace", texto: "Para llegar a Campo Grande y pagar los viajes en Lisboa.", href: "/blog/metro-lisboa-guia", label: "Metro de Lisboa" },

      { tipo: "subtitulo", texto: "¿Y en tren?" },
      { tipo: "parrafo", texto: "Este invierno no lo recomiendo. Por los daños de la borrasca Kristin, desde el 16 de marzo de 2026 no hay trenes entre Mira Sintra-Meleças y Caldas da Rainha. CP cubre ese tramo, que incluye Óbidos, con un autobús de sustitución." },
      { tipo: 'lista', items: [
        "Según el horario de CP en vigor desde el 19 de julio de 2026, ese autobús tarda unas 2 horas y 10 minutos de Meleças a Óbidos. A eso hay que sumarle el tren desde Lisboa hasta Meleças.",
        "En Óbidos, el autobús de CP para en la Rua da Praça, frente a la Caixa Geral de Depósitos, junto a la puerta principal del pueblo.",
        "Infraestruturas de Portugal prevé reabrir el tramo Torres Vedras–Caldas da Rainha a finales de 2026 y el de Meleças–Torres Vedras a principios de 2027, según la prensa regional. Hasta entonces, la Rápida Verde es más rápida y no tiene transbordos.",
      ] },

      { tipo: "subtitulo", texto: "En coche" },
      { tipo: "parrafo", texto: "La organización indica la autopista A8: si vienes de Lisboa, salida 15 (Óbidos). Junto al pueblo hay cinco aparcamientos, tres de pago y dos gratuitos, con capacidad para más de 4.000 coches." },

      { tipo: "subtitulo", texto: "Qué ver en el pueblo antes o después" },
      { tipo: "parrafo", texto: "La Vila Natal ocupa la Cerca do Castelo, en la parte alta. Para llegar hay que cruzar el pueblo entero, y eso ya es media visita. Lo que puedes hacer sin pagar:" },
      { tipo: 'lista', items: [
        "La Rua Direita, la calle principal, que sube desde la Porta da Vila hasta el castillo. Es estrecha y empedrada, y en días de evento es por donde pasa todo el mundo.",
        "La Igreja de Santa Maria, en la plaza del mismo nombre, en el centro del pueblo.",
        "La Livraria de Santiago, una librería dentro de la antigua iglesia de Santiago, junto a la entrada del castillo. Óbidos es Ciudad Creativa de la Literatura de la UNESCO desde 2015.",
        "La muralla. Se puede recorrer por arriba sin pagar, pero en buena parte del recorrido no hay barandilla y el paso es estrecho. Con niños pequeños, con lluvia o si te dan miedo las alturas, mejor no.",
      ] },
      { tipo: "parrafo", texto: "Sobre la accesibilidad, la propia organización avisa: calles empedradas, cuestas y escalones. El recinto tiene una entrada para movilidad reducida y un baño adaptado, pero muchas atracciones no están preparadas. Con carrito de bebé se puede, pero cuesta." },

      { tipo: "subtitulo", texto: "La ginja de Óbidos" },
      { tipo: "parrafo", texto: "La ginja es un licor de guinda, una cereza ácida. La fruta tiene protección europea: «Ginja de Óbidos e Alcobaça» es Indicación Geográfica Protegida desde 2016, y la variedad es la Galega, cultivada entre la Serra dos Candeeiros y el mar. Lo que protege la IGP es la fruta, no el licor." },
      { tipo: "parrafo", texto: "Lo típico en Óbidos es tomarla en un vasito de chocolate que te comes después. Según cuenta el productor Oppidum, la idea salió de su fundador, Dário Pimpão, que compró una caja de vasitos de chocolate y propuso servir así la ginja en una tienda de vinos del pueblo. Según el mismo productor, la costumbre se extendió desde allí al resto del país." },
      { tipo: "parrafo", texto: "Lleva algo de efectivo: la organización recuerda que hay pocos cajeros y que se saturan en los días de evento. Y si conduces o vas con niños, recuerda que es alcohol." },

      { tipo: "subtitulo", texto: "Consejos para que el día salga bien" },
      { tipo: 'lista', items: [
        "Si puedes, ve entre semana: la Rápida Verde tiene más salidas desde Lisboa de lunes a viernes.",
        "Compra la entrada antes y elige una hora con margen desde el autobús: de la puerta del pueblo al castillo es todo cuesta arriba.",
        "Abrigo y calzado que agarre. Es al aire libre, en diciembre, y el empedrado mojado resbala.",
        "Dentro del recinto hay zona de comidas con mesas, y la organización permite llevar tu propia comida.",
        "Los perros pueden entrar con correa y bozal, según las normas del evento.",
        "No vayas el 25 de diciembre ni el 1 de enero: el recinto cierra esos días.",
      ] },
      { tipo: "enlace", texto: "Las fechas de luces, mercados y qué abre cada día en Lisboa durante las fiestas.", href: "/blog/lisboa-en-navidad", label: "Lisboa en Navidad 2026" },
      { tipo: "enlace", texto: "Otras salidas de un día desde Lisboa, y cuáles se pueden combinar.", href: "/blog/excursiones-desde-lisboa", label: "Excursiones desde Lisboa" },
    ],
  },

  'nochevieja-lisboa': {
    titulo: "Nochevieja en Lisboa 2026: dónde ver los fuegos y qué hacer",
    descripcion: "La fiesta del 31 de diciembre es gratis en la Praça do Comércio. Empieza a las 21:30 y a medianoche hay fuegos artificiales sobre el Tajo.",
    seoTitle: "Nochevieja en Lisboa 2026: dónde ver los fuegos y qué hacer",
    metaDescription: "Fiesta gratis en la Praça do Comércio, otros sitios para ver los fuegos, metro y trenes esa noche, la nueva norma del alcohol y qué abre el 1 de enero.",
    imagen: "/images/free-tours/lisboa-nocturna.webp",
    imageAlt: "Lisboa iluminada de noche vista desde lo alto, con el Tajo al fondo",
    categoria: "Planificación",
    fecha: "9 Oct 2026",
    fechaActualizacion: "Actualizado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 9,
    links: [
      { href: "/blog/lisboa-en-navidad", label: "Lisboa en Navidad 2026" },
      { href: "/blog/vida-nocturna-lisboa", label: "Vida nocturna en Lisboa" },
      { href: "/blog/festivales-eventos-lisboa-2026", label: "Festivales y eventos en Lisboa" },
      { href: "/blog/metro-lisboa-guia", label: "Metro de Lisboa" },
      { href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado" },
      { href: "/blog/obidos-vila-natal", label: "Óbidos Vila Natal 2026" },
    ],
    fuentes: [
      { label: "Câmara Municipal de Lisboa: «Lisboa entra em 2026» (programa, asistencia, dispositivo)", href: "https://informacao.lisboa.pt/noticias/detalhe/lisboa-entra-em-2026" },
      { label: "Câmara Municipal de Lisboa: seguridad y movilidad en la Nochevieja 2025-2026", href: "https://informacao.lisboa.pt/noticias/detalhe/lisboa-reforca-seguranca-e-mobilidade-na-passagem-de-ano" },
      { label: "Visit Lisboa: Nochevieja 2026/27", href: "https://www.visitlisboa.com/pt-pt/eventos/new-year-s-eve-lisboa-1" },
      { label: "Metro de Lisboa: horario y cierres de estaciones en Nochevieja 2025", href: "https://www.metrolisboa.pt/institucional/2025/12/30/metro-de-lisboa-funciona-ate-as-01h00-na-passagem-de-ano/" },
      { label: "CP: refuerzo de los trenes urbanos en Nochevieja 2025", href: "https://news.cision.com/pt/cp---comboios-de-portugal/r/cp-reforca-oferta-de-comboios-urbanos-na-passagem-de-ano,c639026235480000000" },
      { label: "CP: trenes especiales de la Línea de Cascais, 1 de enero de 2026 (PDF)", href: "https://www.cp.pt/info/documents/d/cp/cascais" },
      { label: "Carris: refuerzo de la red de madrugada el 31 de diciembre", href: "https://www.carris.pt/descubra/reforco-rede-da-madrugada-31-dezembro/" },
      { label: "Câmara Municipal de Almada: Nochevieja 2025/2026 en Cacilhas (PDF)", href: "https://www.cm-almada.pt/sites/default/files/2025-12/Nota%20de%20Imprensa__Passagem%20de%20Ano%202025-2026.pdf" },
      { label: "Câmara Municipal de Cascais: Fim de Ano em Cascais (2025)", href: "https://www.cascais.pt/noticia/fim-de-ano-em-cascais" },
      { label: "Câmara Municipal de Lisboa: horario de venta de alcohol para consumo en el exterior", href: "https://www.lisboa.pt/horario-venda-bebidas-consumo-exterior" },
      { label: "Oceanário de Lisboa: horario y días especiales", href: "https://oceanario.pt/planear-visita/" },
      { label: "Fundação Gulbenkian: horarios", href: "https://gulbenkian.pt/informacoes-uteis/horarios/" },
      { label: "MAAT: horario", href: "https://www.maat.pt/pt/planear-visita" },
      { label: "Castelo de São Jorge: horarios y cierres", href: "https://castelodesaojorge.pt/como-visitar/horarios/" },
      { label: "Museus e Monumentos de Portugal: Mosteiro dos Jerónimos", href: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo" },
      { label: "Parques de Sintra: preguntas frecuentes (días de cierre)", href: "https://www.parquesdesintra.pt/pt/planear-a-visita/faqs/" },
      { label: "IPMA: normal climatológica 1991-2020, Lisboa (PDF)", href: "https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GEOFISICO.pdf" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "En el plano del metro, la estación de la Praça do Comércio se llama Terreiro do Paço. El año pasado cerró a las 17:00 del día 31. Comprueba los avisos antes de salir y ten prevista la caminata desde Baixa-Chiado o Rossio. Si vais en grupo, quedad fuera de la plaza antes de entrar." },
      { tipo: 'lista', items: [
        "El 31 de diciembre de 2026, la fiesta de M80 empieza a las 21:30. A las 23:55 hay un espectáculo de luz con 300 drones.",
        "A medianoche se lanzan los fuegos sobre el Tajo. A las 00:10 empieza la sesión del DJ Mizzy Miles.",
        "Para la vuelta, comprueba los avisos de Metro y CP. En 2025 el metro funcionó hasta la 01:00 y hubo trenes especiales de madrugada a Sintra y a Cascais.",
        "Llega pronto: en 2025 el recinto abrió a las 19:30, con registro en las seis entradas, y no se podía entrar con botellas de vidrio.",
        "Desde el 15 de febrero de 2026, en Lisboa no te pueden vender alcohol para beber en la calle de noche. El 31 es víspera de festivo, así que el corte empieza a medianoche.",
        "El 1 de enero de 2027 (viernes) cierran el Castelo, los Jerónimos, la Torre de Belém y la Gulbenkian. El Oceanário abre, con horario especial.",
      ] },

      { tipo: "subtitulo", texto: "La fiesta de la Praça do Comércio" },
      { tipo: "parrafo", texto: "Yo pasé un fin de año en la Praça do Comércio y es de las noches que más recuerdo de Lisboa. Los fuegos sobre el río son preciosos, y me acuerdo sobre todo de la energía de la música en directo y de la gente contenta." },
      { tipo: "parrafo", texto: "La fiesta la organiza la Câmara Municipal de Lisboa. En 2025 reunió a unas 135.000 personas. Aquella noche abrieron el recinto dos horas antes de la primera actuación. La tabla recoge ese precedente. Comprueba los accesos del 31 de diciembre de 2026 antes de salir." },
      { tipo: 'tabla', texto: "Programa de la Nochevieja 2025 («Viva 2026!»), como referencia.", columnas: ["Hora", "Qué hubo"], filas: [
        ["19:30", "Apertura del recinto al público"],
        ["21:30", "DJ Mojo y MC Márcio Jesus"],
        ["22:30", "Concierto de Plutónio"],
        ["23:55", "Espectáculo de drones con música"],
        ["00:00", "Fuegos artificiales lanzados sobre el río"],
        ["Hasta la 01:00", "Sesión de I Love Reggaeton"],
      ] },
      { tipo: "subseccion", texto: "Cómo se entró en 2025" },
      { tipo: 'lista', items: [
        "A las 18:00 se cerró la plaza para revisarla, y a las 19:30 se abrió por seis accesos con registro.",
        "Hubo una entrada para personas con movilidad reducida por la Avenida Infante D. Henrique.",
        "No se podía entrar con botellas de vidrio ni con otros objetos peligrosos.",
        "La Câmara pidió llegar con tiempo, moderar el alcohol y vigilar las pertenencias.",
      ] },
      { tipo: "parrafo", texto: "Los fuegos se lanzan sobre el río, así que lo que importa es tener el Tajo delante, no el escenario. Si quieres estar cerca del agua, cuenta con llegar bastante antes de las 23:00." },

      { tipo: "subtitulo", texto: "Otros sitios para ver los fuegos" },
      { tipo: "subseccion", texto: "Cacilhas (Almada), al otro lado del río" },
      { tipo: "parrafo", texto: "Almada hace su propia fiesta gratuita en Cacilhas, en el Largo Alfredo Dinis, justo donde llega el barco desde Cais do Sodré. En 2025 hubo concierto de Bárbara Bandeira a las 22:00, espectáculo piromusical a medianoche y concierto de Insert Coin desde las 00:30. Desde esa orilla se ve Lisboa de frente." },
      { tipo: "parrafo", texto: "Se llega en el barco de Transtejo desde Cais do Sodré. Antes de cruzar, mira en la web de Transtejo el horario especial del 31 y a qué hora sale el último barco de vuelta." },
      { tipo: "subseccion", texto: "Cascais y la costa" },
      { tipo: "parrafo", texto: "Si duermes en la Línea de Cascais, te puede compensar quedarte allí. En 2025 el Ayuntamiento de Cascais lanzó fuegos en siete puntos: la bahía de Cascais (con espectáculo de drones), la Praia das Moitas, la Praia do Tamariz, el Forte de Santo António da Barra, la Ponta do Sal, la Praia da Parede y la Praia de Carcavelos. En los jardines del Casino Estoril hubo conciertos gratis." },
      { tipo: "enlace", texto: "Qué ver en Cascais si vas a pasar allí el día.", href: "/blog/que-ver-cascais-desde-lisboa", label: "Cascais desde Lisboa" },
      { tipo: "subseccion", texto: "Miradores de Lisboa" },
      { tipo: "parrafo", texto: "Desde los miradores altos se ve la ciudad entera, pero ninguno es un sitio oficial para los fuegos y no he podido comprobar cuánto se ve desde cada uno. Si eliges uno, que mire al río y a la Baixa, y ve con margen: suelen ser pequeños." },
      { tipo: "enlace", texto: "Para elegir mirador según la zona.", href: "/blog/mejores-miradores-lisboa", label: "Miradores de Lisboa" },

      { tipo: "subseccion", texto: "Si prefieres verlos desde el río" },
      { tipo: "parrafo", texto: "No necesitas pagar un crucero para ver los fuegos. Si prefieres el barco, Lisboat anuncia una salida el 31 a las 22:30 desde el muelle de Ribeira das Naus, a 85 € por persona. Confirma plazas y condiciones antes de organizar la noche: el operador indica que no es accesible para personas con movilidad reducida." },
      { tipo: "enlace", texto: "Fecha, embarque y condiciones en la página del operador.", href: "https://www.lisboat.com/en/tickets/new-years-eve-on-the-tagus/", label: "Consultar crucero de Nochevieja de Lisboat" },

      { tipo: "subtitulo", texto: "Cómo moverte esa noche" },
      { tipo: "parrafo", texto: "Los horarios de transporte que siguen son del 31 de diciembre de 2025. Antes de planear la vuelta, comprueba los avisos de Metro, Carris y CP para la noche del 31 de diciembre de 2026." },
      { tipo: "parrafo", texto: "Calles cortadas: los cortes de tráfico empezaron a las 16:00 del día 31 en la Baixa, el Cais do Sodré, la Avenida 24 de Julho y la Avenida Infante Dom Henrique, entre otras zonas. Taxis y autobuses tuvieron el acceso limitado y los VTC (Uber, Bolt) no podían circular dentro del perímetro de la fiesta. Si piensas volver en Uber, tendrás que alejarte andando." },
      { tipo: 'lista', items: [
        "Metro: funcionó de 6:30 del 31 a la 01:00 del 1 de enero, el horario de siempre, con más trenes, y reabrió a las 6:30 del día 1.",
        "La estación Terreiro do Paço cerró a las 17:00 del 31. En Restauradores, el paso a la estación de tren del Rossio se cerró a las 22:00. Las más cercanas abiertas fueron Baixa-Chiado y Rossio.",
        "Si te quedas hasta el final de la fiesta, a la 01:00, el metro ya no te sirve.",
        "Tren a Sintra (desde Rossio): especiales de madrugada a las 1:20, 1:40, 2:00, 2:20, 2:40, 3:00, 4:00 y 5:00.",
        "Tren a Cascais (desde Cais do Sodré): especiales a las 2:00, 3:00 y 4:00, y uno de Cascais a Cais do Sodré a las 2:00. Desde las 21:00, los trenes de las dos líneas circularon con el doble de vagones.",
        "Autobuses: Carris reforzó la red de madrugada en Cais do Sodré, Santa Apolónia y Restauradores.",
      ] },
      { tipo: "enlace", texto: "Si es tu primera vez en el metro de Lisboa, aquí tienes horarios, líneas y billetes.", href: "/blog/metro-lisboa-guia", label: "Metro de Lisboa" },

      { tipo: "subtitulo", texto: "Dónde dormir si vienes por la Nochevieja" },
      { tipo: "parrafo", texto: "Con lo de arriba, la cuenta es sencilla: si duermes a un paseo de la Praça do Comércio, no dependes del metro, ni de un Uber que no puede entrar, ni de los trenes de madrugada. La Baixa está pegada a la plaza; el Chiado y Alfama, a unos 10 o 15 minutos andando." },
      { tipo: 'lista', items: [
        "Baixa: lo más cerca de la fiesta y todo llano. También es lo más ruidoso esa noche, hasta bien tarde.",
        "Chiado: a un paseo cuesta abajo de la plaza. A la vuelta es cuesta arriba.",
        "Alfama: cerca del río y de la plaza, pero con escaleras y cuestas. Con tacones o con niños, piénsalo.",
        "Si duermes lejos del centro, mira que tu hotel quede cerca de una estación de metro de las que siguen abiertas, y planea volver antes de la 01:00.",
      ] },
      { tipo: "parrafo", texto: "Si ya tienes las fechas, aquí debajo puedes ver qué queda libre en cada barrio para esa noche." },

      { tipo: "subtitulo", texto: "Cenar en Nochevieja" },
      { tipo: 'lista', items: [
        "Reserva con antelación: esa noche los restaurantes del centro se llenan.",
        "Pregunta si esa noche hay menú cerrado y qué incluye: precio por persona, bebida y a qué hora tienes que dejar la mesa. Así sabes si llegas a la plaza para los fuegos.",
        "Cena cerca de donde vayas a ver los fuegos. Con las calles cortadas desde la tarde, cruzar la ciudad entre las 23:00 y las 00:00 es mala idea.",
        "Si prefieres un plan sin multitudes, una cena con fado es otra forma de despedir el año. Las casas son pequeñas y no todas abren el 31: confírmalo al reservar.",
      ] },
      { tipo: "enlace", texto: "Casas de fado y tascas, y cómo elegir.", href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" },

      { tipo: "subtitulo", texto: "Alcohol: lo que cambió en 2026" },
      { tipo: "parrafo", texto: "Desde el 15 de febrero de 2026, en toda la ciudad de Lisboa está prohibido vender bebidas alcohólicas para consumir fuera del establecimiento en estas horas:" },
      { tipo: 'tabla', texto: "Horario de la Câmara Municipal de Lisboa, en vigor desde el 15 de febrero de 2026.", columnas: ["Días", "Sin venta para la calle"], filas: [
        ["Domingo a jueves", "De 23:00 a 8:00"],
        ["Viernes, sábado y víspera de festivo", "De 24:00 a 8:00"],
      ] },
      { tipo: 'lista', items: [
        "Afecta a todos los comercios, también a minimercados y tiendas de conveniencia.",
        "Excepciones: consumir dentro del local, en terraza sentado (si el local tiene licencia y dentro de su horario), los pedidos a domicilio y las Fiestas de Lisboa de junio.",
        "Las multas, de 150 € a 3.000 €, son para el comercio, no para el cliente. Vigila la Policía Municipal, junto a la PSP.",
      ] },
      { tipo: "parrafo", texto: "El 31 de diciembre de 2026 es jueves, pero es víspera de festivo, así que se aplica el horario de viernes y sábado: a partir de medianoche ya no te venden alcohol para la calle hasta las 8:00. Justo cuando acaban los fuegos, los minimercados de la Baixa dejan de vender cerveza para llevar." },
      { tipo: "parrafo", texto: "Además, en 2025 la Câmara prohibió a los comercios del perímetro de la fiesta vender bebidas en vidrio para la calle desde las 16:00 del 31 hasta las 4:00 del 1. Para 2026 todavía no se sabe si se repite." },

      { tipo: "subtitulo", texto: "Seguridad" },
      { tipo: "parrafo", texto: "En 2025 la Câmara desplegó unos 130 efectivos de protección civil, policía, bomberos, INEM y Cruz Roja, con dos puestos médicos avanzados, y registró unas 50 incidencias sin impacto relevante en la fiesta. Lo que conviene tener en cuenta:" },
      { tipo: 'lista', items: [
        "Queda en un punto fijo con tu grupo antes de entrar, por si os separáis. Con tanta gente junta, puede costar encontrarse por teléfono.",
        "Carteras y móviles en bolsillos delanteros o en una bolsa cerrada por delante. Las autoridades lo pidieron expresamente.",
        "Con niños pequeños, mejor lejos del escenario y cerca de una salida.",
        "Ropa de abrigo y chubasquero: en diciembre la mínima media en Lisboa ronda los 9 °C y llueve unos 10 días al mes, según el IPMA.",
        "Calzado que agarre: el empedrado mojado resbala, y a la 01:00 la salida es lenta.",
      ] },

      { tipo: "subtitulo", texto: "Año Nuevo: qué abre el 1 de enero" },
      { tipo: "parrafo", texto: "El 1 de enero de 2027 es viernes y festivo. Muchos museos y monumentos cierran. Con tiendas y restaurantes, no des nada por hecho: mira su horario antes de ir." },
      { tipo: 'tabla', texto: "Qué abre el 1 de enero. El metro, con el horario de 2025.", columnas: ["Sitio", "1 de enero"], filas: [
        ["Castelo de São Jorge", "Cerrado"],
        ["Jerónimos y Torre de Belém", "Cerrados"],
        ["Museo Gulbenkian", "Cerrado (el jardín abre todos los días y es gratis)"],
        ["MAAT", "Cerrado"],
        ["Palacio da Pena (Sintra)", "Cerrado"],
        ["Oceanário", "De 11:00 a 20:00. Última entrada a las 19:00."],
        ["Metro", "Desde las 6:30"],
      ] },
      { tipo: "parrafo", texto: "Un plan para el día 1: dormir, comer tarde y pasar la tarde en el Parque das Nações, con el Oceanário y el paseo junto al río." },
      { tipo: "enlace", texto: "El 1 de enero el Oceanário abre de 11:00 a 20:00. Precio según la hora y cómo comprar la entrada.", href: "/actividades/oceanario-lisboa", label: "Entradas del Oceanário de Lisboa" },
      { tipo: "enlace", texto: "Qué ver en el Parque das Nações y cómo organizar la tarde.", href: "/blog/parque-das-nacoes-lisboa-que-ver", label: "Parque das Nações" },
      { tipo: "enlace", texto: "Luces, mercados y qué abre el 24, el 25 y el 31.", href: "/blog/lisboa-en-navidad", label: "Lisboa en Navidad 2026" },
      { tipo: "enlace", texto: "Si te quedas unos días más: tiempo, horas de luz y qué cierra en enero.", href: "/blog/lisboa-en-enero", label: "Lisboa en enero" },
    ],
  },

  'lisboa-en-enero': {
    titulo: "Lisboa en enero: tiempo, qué hacer y qué está cerrado (2027)",
    descripcion: "Qué sigue abierto en Lisboa después de Nochevieja, cuándo se apagan las luces de la Baixa y cómo aprovechar la tarde antes de que anochezca.",
    seoTitle: "Lisboa en enero 2027: tiempo, qué hacer y qué cierra",
    metaDescription: "Máximas de 15 °C y 10 días de lluvia de media. Atardecer hacia las 17:30, qué cierra el 1 de enero y los lunes, qué hacer y precios de las entradas.",
    imagen: "/images/miradouro-atardecer.jpg",
    imageAlt: "Gente sentada al atardecer en un mirador de Lisboa, con el Castelo de São Jorge al fondo",
    categoria: "Planificación",
    fecha: "25 Oct 2026",
    fechaActualizacion: "Actualizado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 7,
    links: [
      { href: "/blog/nochevieja-lisboa", label: "Nochevieja en Lisboa 2026" },
      { href: "/blog/lisboa-en-navidad", label: "Lisboa en Navidad 2026" },
      { href: "/blog/lisboa-cuando-llueve", label: "Qué hacer en Lisboa cuando llueve" },
      { href: "/blog/mejor-epoca-visitar-lisboa", label: "Mejor época para visitar Lisboa" },
      { href: "/blog/mejores-miradores-lisboa", label: "Miradores de Lisboa" },
      { href: "/blog/tarjeta-navegante-lisboa", label: "Tarjeta Navegante y tarifas 2026" },
    ],
    fuentes: [
      { label: "IPMA: normal climatológica 1991-2020, Lisboa (PDF)", href: "https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GEOFISICO.pdf" },
      { label: "timeanddate: salida y puesta del sol en Lisboa, enero de 2027", href: "https://www.timeanddate.com/sun/portugal/lisbon?month=1&year=2027" },
      { label: "Diário da República: Código do Trabalho, artículo 234 (festivos nacionales)", href: "https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2009-34546475" },
      { label: "Castelo de São Jorge: horarios y cierres", href: "https://castelodesaojorge.pt/como-visitar/horarios/" },
      { label: "Castelo de São Jorge: precios", href: "https://castelodesaojorge.pt/como-visitar/escolher-o-bilhete/" },
      { label: "Jerónimos y Torre de Belém: horarios, precios y cierres", href: "https://mosteirojeronimos.torrebelem.gov.pt/visitar" },
      { label: "Oceanário de Lisboa: precios, horario y días especiales", href: "https://oceanario.pt/planear-visita/" },
      { label: "Fundação Gulbenkian: horarios", href: "https://gulbenkian.pt/informacoes-uteis/horarios/" },
      { label: "MAAT: horario", href: "https://www.maat.pt/pt/planear-visita" },
      { label: "Parques de Sintra: preguntas frecuentes (días de cierre)", href: "https://www.parquesdesintra.pt/pt/planear-a-visita/faqs/" },
      { label: "Câmara Municipal de Lisboa: luces de Navidad 2025", href: "https://informacao.lisboa.pt/noticias/detalhe/lisboa-celebra-o-inicio-do-natal" },
      { label: "Visit Lisboa: Christmas Lights 2026 (29 de noviembre al 6 de enero)", href: "https://www.visitlisboa.com/pt-pt/eventos/iluminaces-de-natal-2" },
      { label: "Visit Lisboa: Wonderland Lisboa 2026 (27 de noviembre al 3 de enero)", href: "https://www.visitlisboa.com/pt-pt/eventos/wonderland-lisboa_" },
      { label: "Visit Lisboa: Feira da Ladra (fechas de 2027)", href: "https://www.visitlisboa.com/pt-pt/eventos/feira-da-ladra" },
      { label: "Visit Lisboa: Sábados da Ribeira (fechas de 2027)", href: "https://www.visitlisboa.com/pt-pt/eventos/sabados-da-ribeira" },
      { label: "Metro de Lisboa: tarifas ocasionales y zapping", href: "https://www.metrolisboa.pt/comprar/" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Enero en Lisboa es fresco y lluvioso, pero no frío: la máxima media ronda los 15 °C y la mínima los 9 °C, y llueve una media de 10 días al mes, según el IPMA. El sol se pone entre las 17:25 y las 17:56. El 1 de enero cierran casi todos los monumentos, y los lunes cierran los Jerónimos y la Torre de Belém." },
      { tipo: 'lista', items: [
        "Tiempo: máxima media de 15,1 °C y mínima de 8,6 °C. Unos 104 mm de lluvia repartidos en unos 10 días (IPMA, 1991-2020).",
        "Luz: amanece hacia las 7:54 y anochece entre las 17:25 del día 1 y las 17:56 del 31.",
        "1 de enero de 2027 (viernes, festivo): cierran el Castelo, los Jerónimos, la Torre de Belém, la Gulbenkian, el MAAT y la Pena. El Oceanário abre de 11:00 a 20:00.",
        "El 6 de enero, Reyes, no es festivo en Portugal: todo abre con su horario normal.",
        "Lunes: cierran los Jerónimos y la Torre de Belém. El Castelo y el Oceanário abren todos los días.",
        "Castelo en invierno: de 9:00 a 18:00, y las murallas cierran a las 17:30.",
      ] },

      { tipo: "subtitulo", texto: "El tiempo en enero" },
      { tipo: 'tabla', texto: "Normales de enero en Lisboa (estación Lisboa/Instituto Geofísico), IPMA, 1991-2020.", columnas: ["Dato", "Enero"], filas: [
        ["Máxima media", "15,1 °C"],
        ["Mínima media", "8,6 °C"],
        ["Temperatura media", "11,8 °C"],
        ["Lluvia", "103,8 mm"],
        ["Días con lluvia (1 mm o más)", "10"],
        ["Días con mínima bajo cero", "0"],
      ] },
      { tipo: "parrafo", texto: "Con octubre, noviembre y diciembre, es de los meses más lluviosos del año, pero no llueve todos los días: en la media, dos de cada tres días son secos. Lo que no hay es frío de verdad. En la serie del IPMA, la mínima más baja registrada en enero fue de 1,3 °C, en 2009." },
      { tipo: 'lista', items: [
        "Un chubasquero o un paraguas plegable, mejor que un abrigo muy grueso.",
        "Capas: a mediodía, al sol, sobra el abrigo; al caer la tarde, en un mirador con viento, no.",
        "Calzado que agarre. El empedrado de Lisboa resbala mucho cuando está mojado.",
      ] },

      { tipo: "subtitulo", texto: "Horas de luz y atardeceres" },
      { tipo: 'tabla', texto: "Salida y puesta del sol en Lisboa, enero de 2027 (hora local).", columnas: ["Día", "Amanece", "Anochece"], filas: [
        ["1 de enero", "7:54", "17:25"],
        ["15 de enero", "7:53", "17:38"],
        ["31 de enero", "7:43", "17:56"],
      ] },
      { tipo: "parrafo", texto: "Me encantan los atardeceres y los miradores, y mi favorito es el Miradouro da Senhora do Monte, en Graça. En enero el sol se pone pronto, así que el plan de la puesta de sol cae a las cinco y pico de la tarde: llega con margen, que es un mirador conocido y a esa hora se llena." },
      { tipo: "enlace", texto: "Cómo llegar y qué se ve desde allí.", href: "/actividades/miradouro-senhora-do-monte", label: "Miradouro da Senhora do Monte" },
      { tipo: "parrafo", texto: "Con unas nueve horas y media o diez de luz, conviene empezar las visitas por la mañana y dejar para el final del día lo que se puede hacer de noche o bajo techo." },

      { tipo: "subtitulo", texto: "Qué cierra el 1 de enero y los lunes" },
      { tipo: "parrafo", texto: "El 1 de enero de 2027 es viernes y festivo nacional. Muchos museos y monumentos cierran, y con tiendas y restaurantes no des nada por hecho: mira su horario antes de ir." },
      { tipo: 'tabla', texto: "Qué abre el 1 de enero de 2027.", columnas: ["Sitio", "1 de enero"], filas: [
        ["Castelo de São Jorge", "Cerrado"],
        ["Jerónimos y Torre de Belém", "Cerrados"],
        ["Museo Gulbenkian", "Cerrado (el jardín abre todos los días y es gratis)"],
        ["MAAT", "Cerrado"],
        ["Palacio da Pena (Sintra)", "Cerrado"],
        ["Oceanário", "Abierto, de 11:00 a 20:00 (última entrada a las 19:00)"],
      ] },
      { tipo: "parrafo", texto: "El resto de enero, el día que más cuidado pide es el lunes: los Jerónimos y la Torre de Belém cierran todos los lunes del año. El Castelo de São Jorge y el Oceanário abren todos los días." },
      { tipo: "parrafo", texto: "La noche anterior, la del 31, la pasé una vez en la Praça do Comércio, con los fuegos sobre el río y música en directo. Si llegas a Lisboa antes de fin de año, tienes la fiesta, los horarios del metro y qué abre esa noche en la guía de Nochevieja." },
      { tipo: "enlace", texto: "Dónde ver los fuegos, cómo moverte esa noche y qué abre el 1 de enero.", href: "/blog/nochevieja-lisboa", label: "Nochevieja en Lisboa 2026" },

      { tipo: "subtitulo", texto: "Qué pasa en Lisboa en enero" },
      { tipo: "subseccion", texto: "Lo que queda de la Navidad" },
      { tipo: "parrafo", texto: "Si llegas el primer fin de semana de enero de 2027, aún puedes subir a la noria de Wonderland en el Parque Eduardo VII. El domingo 3 es el último día. Del 4 al 6 todavía puedes pasear bajo las luces de la Baixa." },
      { tipo: "enlace", texto: "Luces, mercados y Wonderland, con las fechas de esta temporada.", href: "/blog/lisboa-en-navidad", label: "Lisboa en Navidad 2026" },
      { tipo: "subseccion", texto: "Reyes y el bolo-rei" },
      { tipo: "parrafo", texto: "El 6 de enero no es festivo en Portugal. Cada sitio sigue su horario habitual de los miércoles. Hasta Reyes, en las pastelerías verás el bolo-rei, la rosca de Navidad portuguesa, con fruta confitada y frutos secos." },
      { tipo: "subseccion", texto: "Mercadillos" },
      { tipo: 'lista', items: [
        "Feira da Ladra. El primer mercadillo del año cae el sábado 2 de enero de 2027. Se monta los martes y sábados en el Campo de Santa Clara, detrás de São Vicente de Fora.",
        "Sábados da Ribeira: todos los sábados de 10:00 a 19:00, un mercado de artesanía, libros y antigüedades en el Mercado da Ribeira.",
      ] },

      { tipo: "subtitulo", texto: "Entradas y horarios de invierno" },
      { tipo: "parrafo", texto: "El horario del 1 de enero es la excepción. Para el resto del mes, estas son las tarifas de referencia. Los precios de los monumentos son de octubre de 2026 y los del Oceanário, de diciembre. Comprueba el importe de tu fecha cuando reserves." },
      { tipo: 'tabla', texto: "Precio de adulto y horario de invierno de las visitas principales.", columnas: ["Sitio", "Adulto", "Horario en enero", "Cierra"], filas: [
        ["Castelo de São Jorge", "17 €", "9:00 a 18:00 (murallas hasta las 17:30)", "1 de enero"],
        ["Torre de Belém", "15 €, con franja horaria", "Martes a domingo, 9:30 a 17:30", "Lunes y 1 de enero"],
        ["Jerónimos (claustro)", "18 €, con franja horaria", "Martes a domingo, 9:30 a 17:30", "Lunes y 1 de enero"],
        ["Oceanário", "De 27 € a 37 €, según la hora", "De 09:00 a 20:00. El 1 de enero, de 11:00 a 20:00", "Abre todos los días"],
      ] },
      { tipo: "parrafo", texto: "Con estos horarios y el sol poniéndose antes de las seis, el castillo es mejor por la mañana: sus murallas cierran a las 17:30. La Torre y los Jerónimos tienen la última entrada a las 17:00." },
      { tipo: "enlace", texto: "Precios, franjas y dónde comprar, en la guía de la Torre.", href: "/actividades/torre-de-belem", label: "Torre de Belém: entradas y horario" },
      { tipo: "enlace", texto: "Compara las cuatro franjas de precio y consulta la hora de la última entrada.", href: "/actividades/oceanario-lisboa", label: "Oceanário de Lisboa: entradas y horario" },

      { tipo: "subtitulo", texto: "Si llueve" },
      { tipo: "parrafo", texto: "Con unos 10 días de lluvia al mes, lo normal es que te toque alguno. Sirve tener pensados un par de planes bajo techo y mover los miradores y los paseos a los ratos secos. El Oceanário es una buena opción, porque toda la visita es cubierta y abre todos los días." },
      { tipo: "enlace", texto: "Museos, mercados y otros planes bajo techo.", href: "/blog/lisboa-cuando-llueve", label: "Qué hacer en Lisboa cuando llueve" },

      { tipo: "subtitulo", texto: "Cómo moverte" },
      { tipo: "parrafo", texto: "Yo me muevo en metro con la Navegante. La tarjeta cuesta 0,50 € y, cargada con saldo zapping, cada viaje en metro, autobús o tranvía sale a 1,72 €. El billete de 24 horas de Carris y Metro cuesta 7,25 €. Son las tarifas de 2026; las de 2027 aún no se han publicado." },
      { tipo: "enlace", texto: "Qué tarjeta comprar y cuándo compensa el billete de 24 horas.", href: "/blog/tarjeta-navegante-lisboa", label: "Tarjeta Navegante y tarifas 2026" },
      { tipo: "enlace", texto: "Cómo es Lisboa el resto del año, mes a mes.", href: "/blog/mejor-epoca-visitar-lisboa", label: "Mejor época para visitar Lisboa" },
    ],
  },
  'quinta-da-regaleira-entradas': {
    titulo: 'Quinta da Regaleira: entradas, horarios y cómo ir desde Lisboa',
    descripcion: 'Precios oficiales de la Quinta da Regaleira (vigentes desde enero de 2026 y sin cambios anunciados para 2027), cómo funcionan las franjas de entrada, por qué conviene comprar en la taquilla oficial, qué se visita y cómo llegar en tren y autobús 435.',
    seoTitle: 'Quinta da Regaleira: entrada oficial 20 €, horario y cómo ir',
    metaDescription: 'Adulto 20 €, con franja y una hora de margen. Dónde comprar la entrada oficial (regaleira.byblueticket.pt), qué días cierra y cómo llegar desde Lisboa.',
    imagen: '/images/sintra-palacio-turistas.jpg',
    imageAlt: 'Fachada del palacio de la Quinta da Regaleira, en Sintra, con visitantes en la terraza',
    categoria: 'Guías',
    fecha: '25 Oct 2026',
    fechaActualizacion: 'Verificado el 18 de diciembre de 2026',
    dateModified: '2026-12-18',
    minutos: 8,
    links: [
      { href: '/blog/palacio-da-pena-entradas', label: 'Palacio da Pena: entradas y horarios' },
      { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa en un día' },
      { href: '/blog/excursiones-desde-lisboa', label: 'Excursiones desde Lisboa' },
      { href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante y zapping' },
      { href: '/blog/lisboa-cuando-llueve', label: 'Planes para un día de lluvia' },
    ],
    fuentes: [
      { label: 'Quinta da Regaleira: visitas, horarios, franjas y precios 2026', href: 'https://www.regaleira.pt/es/visitas' },
      { label: 'Quinta da Regaleira: avisos (taquilla oficial, franjas, precios 2026)', href: 'https://www.regaleira.pt/es/' },
      { label: 'Parques de Sintra: entradas gratis para menores de 18 desde 2027 (no incluye la Regaleira)', href: 'https://www.parquesdesintra.pt/pt/planear-a-visita/bilhetes-menores-18-anos/' },
      { label: 'Taquilla online oficial de la Quinta da Regaleira (BlueTicket)', href: 'https://regaleira.byblueticket.pt' },
      { label: 'Sintra434: autobuses 434 y 435 y billete diario', href: 'https://www.sintra434.com/pt/route/sintra-todos-os-palacios-e-castelos-hop-on-hop-off' },
      { label: 'CP: precios de los trenes urbanos de Lisboa 2026 (PDF)', href: 'https://cp.pt/info/documents/d/cp/precos-comboios-urbanos-lisboa' },
      { label: 'Ayuntamiento de Sintra: aparcamientos', href: 'https://parking.sintra.pt' },
      { label: 'Tiqets: Quinta da Regaleira, entrada con audioguía (condiciones)', href: 'https://www.tiqets.com/es/atracciones-sintra-c76496/entradas-para-quinta-da-regaleira-entrada-audioguia-digital-p1106027/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'La entrada de adulto a la Quinta da Regaleira cuesta 20 €, y la web oficial no anuncia cambios para 2027. Se compra para una franja de inicio, cada media hora entre las 10:00 y las 16:30, y te dan hasta una hora de margen si llegas tarde. Una vez dentro puedes quedarte hasta el cierre. La Fundação Cultursintra, que la gestiona, dice que su taquilla online es la única autorizada para vender entradas.' },
      { tipo: 'lista', items: [
        'Precios: adulto (18-64) 20 €; de 6 a 17 años y mayores de 65, 15 €; menores de 6, gratis. Familia de 2 adultos y 2 jóvenes, 60 €.',
        'La entrada gratis para menores de 18 que empieza en 2027 es de Parques de Sintra (la Pena, el Castelo dos Mouros…). No vale en la Regaleira.',
        'Franjas de entrada: cada 30 minutos de 10:00 a 16:30, con una hora de tolerancia de retraso.',
        'De octubre a marzo abre a las 10:00 y cierra a las 18:30. De abril a septiembre, de 9:00 a 19:30. La última entrada es a las 17:30 todo el año.',
        'Cierra el 1 de enero y el 24, el 25 y el 31 de diciembre.',
        'Compra en regaleira.byblueticket.pt. La Fundação no se hace responsable de entradas compradas en otras webs.',
        'Sin coche: tren desde Rossio hasta Sintra y, en Sintra, autobús 435 o a pie desde el centro.',
      ] },

      { tipo: 'subtitulo', texto: 'Precios' },
      { tipo: 'parrafo', texto: 'Los precios actuales están en vigor desde enero de 2026. El 18 de diciembre, la web oficial no anunciaba cambios para 2027. Son estos:' },
      { tipo: 'tabla', texto: 'Precios oficiales de la Quinta da Regaleira desde enero de 2026 (consultados el 18 de diciembre de 2026).', columnas: ['Entrada', 'Precio'], filas: [
        ['Adulto (18 a 64 años)', '20 €'],
        ['Joven (6 a 17 años)', '15 €'],
        ['Mayor de 65', '15 €'],
        ['Niño hasta 5 años', 'Gratis (tiene que llevar su entrada)'],
        ['Persona con discapacidad y un acompañante', '12 € cada uno, con documento que lo acredite'],
        ['Familia: 2 adultos o mayores + 2 jóvenes', '60 €'],
        ['Audioguía', '5 €, solo en la taquilla de la quinta'],
      ] },
      { tipo: 'parrafo', texto: 'Los residentes en el municipio de Sintra entran gratis. La entrada gratis de los domingos para residentes en Portugal no vale aquí: esa medida es de los museos y monumentos del Estado, y la Regaleira no forma parte de ellos. Tampoco la de los menores de 18 que Parques de Sintra estrena en 2027: la Regaleira la gestiona otra entidad, la Fundação Cultursintra, y aquí los jóvenes pagan 15 €.' },
      { tipo: 'parrafo', texto: 'En la taquilla se puede pagar en efectivo o con tarjeta, salvo American Express.' },

      { tipo: 'subtitulo', texto: 'Horarios y franjas de entrada' },
      { tipo: 'tabla', texto: 'Horario oficial de la Quinta da Regaleira (consultado el 18 de diciembre de 2026).', columnas: ['Meses', 'Abre', 'Última entrada', 'Cierra'], filas: [
        ['Enero a marzo', '10:00', '17:30', '18:30'],
        ['Abril a septiembre', '9:00', '17:30', '19:30'],
        ['Octubre a diciembre', '10:00', '17:30', '18:30'],
      ] },
      { tipo: 'lista', items: [
        'Las franjas de inicio de visita son a las 10:00, 10:30, 11:00 y así cada media hora hasta las 16:30.',
        'Si llegas tarde, tienes como mucho una hora de margen sobre la hora de tu entrada.',
        'El palacio, la capilla y las salas de exposición cierran media hora antes que el jardín.',
        'Cerrado el 1 de enero y el 24, el 25 y el 31 de diciembre.',
      ] },
      { tipo: 'parrafo', texto: 'Ojo si vas en Navidad: la Pena también cierra el 24, el 25 y el 31 de diciembre y el 1 de enero, así que esos cuatro días Sintra no es buen plan.' },

      { tipo: 'subtitulo', texto: 'Dónde comprar la entrada' },
      { tipo: 'parrafo', texto: 'La web de la Regaleira es muy clara: su taquilla online oficial, regaleira.byblueticket.pt, es la única plataforma autorizada para vender entradas, y no se hace responsable de los problemas con entradas compradas en otros canales. En su portada avisa además de que llegan muchos visitantes con entradas compradas en otras webs.' },
      { tipo: 'enlace', texto: 'Elige día y hora en la taquilla oficial de la quinta.', href: 'https://regaleira.byblueticket.pt/', label: 'Ver entradas oficiales de Regaleira' },
      { tipo: 'lista', items: [
        'Web oficial: puedes cambiar la fecha o la hora con al menos 48 horas de antelación. No hay devoluciones, salvo si la quinta cierra sin estar previsto.',
        'Hay webs que revenden la entrada con audioguía y con cancelación gratis hasta 24 horas antes. Tiqets, por ejemplo, la vende así. Aun así, con el aviso de la propia Regaleira, yo la compraría en la web oficial.',
        'Hay webs con nombres parecidos al de la quinta que no son la oficial. La oficial es regaleira.pt, y su taquilla, regaleira.byblueticket.pt.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué se visita' },
      { tipo: 'parrafo', texto: 'La visita es libre, sin guía, con un mapa que se descarga en la web oficial. Lo que más tiempo pide es el jardín: grutas, torres, lagos, pasadizos y el pozo iniciático, una escalera de caracol que baja bajo tierra y conecta con túneles.' },
      { tipo: 'lista', items: [
        'Del palacio solo se visita la planta principal.',
        'La capilla entra en el recorrido, pero cierra media hora antes que el jardín.',
        'El acuario estuvo cerrado por obras de conservación (aviso de la web oficial en octubre de 2026). En diciembre el aviso ya no aparece, pero tampoco se anuncia la reapertura: pregunta en la taquilla.',
        'La audioguía se alquila en la taquilla por 5 €.',
        'Hay sitios cerrados o con acceso limitado según el día: la entrada da acceso a lo que esté abierto.',
      ] },
      { tipo: 'tip', texto: 'Con lluvia, el empedrado del jardín y las escaleras del pozo resbalan. Calzado que agarre.' },

      { tipo: 'subtitulo', texto: 'Pena y Regaleira el mismo día' },
      { tipo: 'parrafo', texto: 'Las dos caben en un día, pero las dos entradas funcionan distinto. La de la Pena tiene hora fija para el interior del palacio y no admite retraso. La de la Regaleira te da una hora de margen. Por eso conviene fijar primero la Pena y poner la Regaleira después, con holgura.' },
      { tipo: 'lista', items: [
        'Mañana: Pena, con entrada a primera hora. Se sube en el 434.',
        'Tarde: bajas al centro y vas a la Regaleira en el 435 o a pie. La última franja es a las 16:30.',
        'Un solo billete diario sirve para el 434 y el 435.',
        'Con la Pena y la Regaleira el día ya está lleno. No metería una tercera visita.',
      ] },
      { tipo: 'enlace', texto: 'Las cuatro entradas de la Pena, la hora fija y cómo subir.', href: '/blog/palacio-da-pena-entradas', label: 'Palacio da Pena: entradas y horarios' },

      { tipo: 'subtitulo', texto: 'Cómo ir desde Lisboa' },
      { tipo: 'parrafo', texto: 'El tren de la Línea de Sintra sale de Rossio y llega a la estación de Sintra en unos 40 minutos. El billete sencillo cuesta 2,55 € y la ida y vuelta, 5,10 €. También puedes pagar con zapping desde la tarjeta Navegante.' },
      { tipo: 'parrafo', texto: 'Desde la estación, el autobús 435 va a la Regaleira, a Seteais y a Monserrate. El billete diario de los autobuses 434 y 435 cuesta 13,50 € y vale 24 horas. Si además vas en tren, CP vende el billete Train & Bus por 14 € al día, con la Línea de Sintra y los dos autobuses. También se puede ir andando: la quinta está en la Rua Barbosa du Bocage, a la salida del centro histórico.' },
      { tipo: 'parrafo', texto: 'La Regaleira no tiene aparcamiento. Si vas en coche, mira antes en la web de aparcamientos del Ayuntamiento de Sintra (parking.sintra.pt).' },
      { tipo: 'enlace', texto: 'Billetes, zapping y qué tarjeta te conviene para el tren.', href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante' },
      { tipo: 'enlace', texto: 'El día entero en Sintra, con lo que cabe y lo que no.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
    ],
  },

  'monasterio-jeronimos-entradas': {
    titulo: 'Monasterio de los Jerónimos: entradas, horarios y cómo ir',
    descripcion: 'Qué se paga y qué es gratis en los Jerónimos, precios oficiales, dónde comprar la entrada con hora, cómo reducir la cola y cómo llegar en tren desde Cais do Sodré.',
    seoTitle: 'Monasterio de los Jerónimos: entrada 18 €, horario y cómo ir',
    metaDescription: 'La iglesia es gratis; el claustro cuesta 18 € con hora y se agota. Cierra los lunes. Dónde comprar la entrada oficial, cómo evitar colas y cómo llegar.',
    imagen: '/images/actividades/mosteiro-dos-jeronimos-claustro.webp',
    imageAlt: 'Claustro del Monasterio de los Jerónimos en Belém',
    categoria: 'Cultura',
    fecha: '9 Oct 2026',
    fechaActualizacion: 'Verificado el 18 de diciembre de 2026',
    dateModified: '2026-12-18',
    minutos: 10,
    links: [
      { href: '/blog/belem-barrio-guia', label: 'Qué ver en Belém' },
      { href: '/blog/pasteles-de-belem', label: 'Pastéis de Belém' },
      { href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante y tarifas 2026' },
      { href: '/blog/lisboa-card-vale-la-pena', label: 'Cuándo compensa la Lisboa Card' },
      { href: '/blog/arquitectura-manuelina-lisboa', label: 'Arquitectura manuelina en Lisboa' },
      { href: '/blog/monumentos-de-lisboa', label: 'Monumentos de Lisboa' },
    ],
    fuentes: [
      { label: 'Mosteiro dos Jerónimos y Torre de Belém: visitar (horarios, precios y gratuidades)', href: 'https://mosteirojeronimos.torrebelem.gov.pt/visitar' },
      { label: 'Mosteiro dos Jerónimos y Torre de Belém: reglamento interno', href: 'https://mosteirojeronimos.torrebelem.gov.pt/regulamento-interno' },
      { label: 'Museus e Monumentos de Portugal: Mosteiro dos Jerónimos', href: 'https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo' },
      { label: 'Venta oficial MEO Blueticket: claustro', href: 'https://mmp.bymeoblueticket.pt/pt/event/14759/mosteiro-dos-jeronimos-claustro' },
      { label: 'CP: horario de la línea de Cascais', href: 'https://www.cp.pt/info/documents/d/cp/comboios-urbanos-lisboa-cascais' },
      { label: 'CP: precios de los trenes urbanos de Lisboa 2026 (PDF)', href: 'https://cp.pt/info/documents/d/cp/precos-comboios-urbanos-lisboa' },
      { label: 'Carris: línea 15E', href: 'https://www.carris.pt/viaje/carreiras/15E' },
      { label: 'Pastéis de Belém: horario', href: 'https://pasteisdebelem.pt/contactos/' },
      { label: 'Visit Lisboa Shop: condiciones de la Lisboa Card', href: 'https://shop.visitlisboa.com/pt/products/lisboa-card' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'En los Jerónimos se paga el claustro: 18 €, con día y franja horaria, y conviene comprarlo antes porque se agota. La iglesia es gratis y tiene su propia entrada. Abre de martes a domingo y cierra todos los lunes. Para llegar, lo más cómodo es el tren de Cais do Sodré a Belém: 8 minutos.' },
      { tipo: 'lista', items: [
        'Claustro: 18 € (9 € para mayores de 65 y jóvenes de 13 a 24). Menores de 12, gratis. Iglesia, gratis.',
        'Claustro de martes a domingo, de 9:30 a 17:30 (última entrada 17:00). La taquilla cierra a las 16:30. Lunes, cerrado.',
        'Ya no hay domingos gratis: los residentes en Portugal tienen 52 días gratis al año (Acesso 52) y los turistas pagan cualquier día.',
        'Iglesia: de martes a sábado, de 10:30 a 17:00; domingos y festivos religiosos, de 14:00 a 17:00.',
        'También cierra el 1 de enero, el domingo de Pascua, el 1 de mayo, el 13 de junio y el 25 de diciembre.',
        'Cómo llegar: tren de la línea de Cascais hasta Belém (cada 20 minutos durante el día), tranvía 15E o autobuses 728 y 729.',
      ] },

      { tipo: 'subtitulo', texto: 'La iglesia es gratis; el claustro se paga' },
      { tipo: 'parrafo', texto: 'Son dos visitas distintas, con dos entradas y dos colas. La iglesia de Santa María de Belém no necesita billete. Dentro están las tumbas de Vasco da Gama y de Camões y las columnas que se abren en la bóveda como palmeras. Tiene horario propio y se cierra durante el culto.' },
      { tipo: 'parrafo', texto: 'El claustro de dos pisos y el antiguo refectorio de los monjes son la parte de pago. Las fotos del monasterio que conoces casi siempre son del claustro. Si vas con poco tiempo o sin presupuesto para entradas, la iglesia ya justifica la parada. Si quieres el claustro, cuenta al menos una hora de visita, sin contar la espera.' },
      { tipo: 'parrafo', texto: 'Si quieres ver las dos partes, ten en cuenta que cada una tiene su cola y su horario. El claustro abre a las 9:30; la iglesia, a las 10:30 de martes a sábado y a las 14:00 los domingos.' },

      { tipo: 'subtitulo', texto: 'Precios' },
      { tipo: 'tabla', texto: 'Precios oficiales, consultados el 18 de diciembre de 2026. No hay cambios anunciados para 2027.', columnas: ['Entrada', 'Precio'], filas: [
        ['Claustro, billete normal', '18 €'],
        ['Mayores de 65 años', '9 € (50 %)'],
        ['Jóvenes de 13 a 24 años', '9 € (50 %)'],
        ['Billete familia (al menos 1 adulto y 1 menor)', '50 %, solo en la taquilla'],
        ['Menores de 12 años (incluidos)', 'Gratis'],
        ['Residentes en Portugal', 'Gratis 52 días al año, a elegir (Acesso 52), con documento con NIF y solo en la taquilla'],
        ['Iglesia', 'Gratis'],
      ] },
      { tipo: 'parrafo', texto: '¿Y los domingos? Muchas guías siguen diciendo que es gratis los domingos hasta las 14:00. Ya no: los residentes tienen el Acesso 52 y los turistas pagan cualquier día de la semana. Las excepciones para todo el mundo son tres días al año: el Día Internacional de los Monumentos (18 de abril), el Día Internacional de los Museos (18 de mayo) y las Jornadas Europeas del Patrimonio (septiembre), según las instrucciones de cada año.' },
      { tipo: 'parrafo', texto: 'Hay otros casos gratuitos, como desempleados residentes en la UE o personas con discapacidad igual o superior al 60 % y un acompañante. Si crees que es tu caso, lleva el justificante. La Torre de Belém cuesta 15 €, con los mismos descuentos y los mismos días de cierre, y es un billete aparte.' },

      { tipo: 'subtitulo', texto: 'Dónde comprar la entrada' },
      { tipo: 'parrafo', texto: 'El billete del claustro se compra para un día y una franja. Las franjas son de una hora: 9:30-10:30, 10:30-11:30 y así hasta la última, de 15:30 a 17:00. Las entradas se agotan a menudo, y entonces ya no quedan para el mismo día.' },
      { tipo: 'tabla', texto: 'Dónde comprar y cuánto cuesta en cada sitio.', columnas: ['Dónde', 'Precio', 'Para quién'], filas: [
        ['Web oficial (MEO Blueticket)', '18 € + gastos de gestión (19,11 € en total)', 'Quien quiere pagar lo mínimo'],
        ['Taquilla, en el quiosco frente al monasterio', '18 €', 'Familias (el billete familia solo se vende aquí) y residentes con Acesso 52. Cierra a las 16:30 y se agota'],
        ['Tiqets', '19,50 €', 'Quien prefiere comprar en español y tener el QR en la app'],
        ['Tiqets, Jerónimos + Torre de Belém', '34 €', 'Quien hace los dos el mismo día. Incluye una audioguía de Lisboa para el móvil'],
      ] },
      { tipo: 'parrafo', texto: 'En Tiqets, el proveedor es el propio organismo público, Museus e Monumentos de Portugal, así que es el mismo billete que en la taquilla. Esa entrada no se puede devolver ni cambiar de fecha, así que cómprala cuando tengas el día claro. El combinado con la Torre sale 1 € más caro que comprar las dos entradas en la taquilla.' },
      { tipo: 'aviso', texto: 'Las entradas “sin colas” no existen aquí. Comprar por adelantado te ahorra la cola de la taquilla, pero la cola de acceso la hace todo el mundo, y en los momentos de más gente puede pasar de 2 horas.' },
      { tipo: 'parrafo', texto: 'Con la Lisboa Card el claustro entra en la tarjeta, pero hay que reservar día y hora con el número de la tarjeta. Esa reserva solo se puede hacer después de cambiar el bono por la tarjeta física, y los cupos para la Lisboa Card son limitados.' },

      { tipo: 'subtitulo', texto: 'Horarios y cierres' },
      { tipo: 'tabla', texto: 'Horario oficial, consultado el 18 de diciembre de 2026.', columnas: ['', 'Abre', 'Cierra', 'Última entrada'], filas: [
        ['Claustro (martes a domingo)', '9:30', '17:30', '17:00'],
        ['Iglesia (martes a sábado)', '10:30', '17:00', '17:00'],
        ['Iglesia (domingos y festivos religiosos)', '14:00', '17:00', '17:00'],
        ['Taquilla', '—', '16:30', '—'],
      ] },
      { tipo: 'parrafo', texto: 'Cierra los lunes, el 1 de enero, el domingo de Pascua, el 1 de mayo, el 13 de junio (San Antonio, fiesta de Lisboa) y el 25 de diciembre. Además puede cerrar con poco aviso por actos de Estado, porque el monasterio se usa para actos protocolarios. Si solo tienes ese día, mira la web oficial esa misma mañana.' },

      { tipo: 'subtitulo', texto: 'Cómo reducir la espera' },
      { tipo: 'lista', items: [
        'Lleva el billete comprado. Te ahorras la cola de la taquilla, que además se agota.',
        'Ve entre semana y evita los puentes.',
        'Ten en cuenta que de 9:30 a 10:30 el monasterio reserva un acceso para grupos guiados, así que la primera franja no siempre es la más tranquila.',
        'Ve ligero. No se puede entrar con maletas, mochilas grandes, comida ni bebida, y tampoco se permiten palos de selfi ni trípodes.',
        'No dejes la compra para el final del día: la taquilla cierra a las 16:30 aunque se pueda entrar hasta las 17:00.',
      ] },

      { tipo: 'subtitulo', texto: 'Cómo llegar: en tren desde Cais do Sodré' },
      { tipo: 'parrafo', texto: 'Yo a Belém suelo ir en tren desde Cais do Sodré: son ocho minutos y no dependes del tráfico.' },
      { tipo: 'lista', items: [
        'Línea: la de Cascais, de CP. Sale de la estación de Cais do Sodré (Metro línea verde y parada del 15E). Vale cualquier tren hacia Oeiras o Cascais que pare en Belém; en hora punta algunos rápidos no paran, así que mira la pantalla.',
        'Trayecto: 8 minutos, según el horario de CP.',
        'Frecuencia: un tren cada 20 minutos durante el día, más a menudo en hora punta entre semana y cada 30 minutos por la noche.',
        'Precio: billete sencillo de 1 zona, 1,50 €, cargado en la tarjeta Navegante (0,50 € si aún no la tienes). Con zapping, el viaje en CP cuesta 2,05 €. La tarjeta solo admite un tipo de título a la vez.',
        'De la estación al monasterio: unos 10 minutos a pie, cruzando hacia el jardín de la Praça do Império, con el monasterio enfrente.',
      ] },
      { tipo: 'subseccion', texto: 'Otras opciones' },
      { tipo: 'parrafo', texto: 'El tranvía 15E sale de Praça da Figueira y pasa por Praça do Comércio y Cais do Sodré; bájate en la parada Mosteiro Jerónimos, justo delante. Los autobuses 728 y 729 también paran ahí; el 728 viene de Santa Apolónia por Praça do Comércio y Cais do Sodré. Con zapping, tranvía y bus cuestan 1,72 €; pagando el tranvía a bordo, 3,30 €.' },
      { tipo: 'enlace', texto: 'Todas las tarifas y qué cargar en la tarjeta según tu viaje.', href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa' },

      { tipo: 'subtitulo', texto: 'Jerónimos, Torre de Belém y Pastéis de Belém en una mañana' },
      { tipo: 'parrafo', texto: 'Los tres están en la misma calle larga junto al río, y se pueden hacer en una mañana si llevas las entradas compradas.' },
      { tipo: 'lista', items: [
        'Jerónimos a primera hora, con el billete del claustro comprado. Calcula una hora dentro.',
        'Pastéis de Belém, a unos cinco minutos a pie, en la Rua de Belém 84-92. Abre todos los días de 8:00 a 21:00 (hasta las 22:00 de julio a septiembre; hasta las 19:00 el 24, 25 y 31 de diciembre y el 1 de enero).',
        'Torre de Belém, a algo más de 1 km a pie siguiendo el río, pasando por el Padrão dos Descobrimentos. La torre también va con franja, de media hora, así que compra una que te dé margen después de los Jerónimos.',
      ] },
      { tipo: 'parrafo', texto: 'Yo no me voy de Belém sin comerme unos pastéis de nata.' },
      { tipo: 'enlace', texto: 'Si prefieres que alguien te cuente la historia del barrio mientras lo recorres, hay free tours por Belém.', href: '/free-tours-lisboa#ruta-belem', label: 'Ver los free tours por Belém' },

      { tipo: 'enlace', texto: 'Si vas a juntar Jerónimos y Torre en la misma mañana, en la ficha de la Torre tienes cómo funciona ahora el acceso por franjas horarias.', href: '/actividades/torre-de-belem', label: 'Ficha de la Torre de Belém' },
      { tipo: 'subtitulo', texto: 'Qué ves con cada entrada' },
      { tipo: 'parrafo', texto: 'Con el billete recorres el claustro, los dos pisos de arcos con decoración manuelina (cuerdas, conchas, esferas armilares, motivos marinos), y el antiguo refectorio, con las paredes de azulejos. El piso de arriba no es accesible en silla de ruedas ni con carrito.' },
      { tipo: 'parrafo', texto: 'En la iglesia, gratis, están la nave con columnas muy finas para su altura, las tumbas de Vasco da Gama y de Camões junto a la entrada y los sepulcros reales del altar. El monasterio no tiene audioguía propia: si quieres contexto, lleva algo leído o ve con guía.' },
      { tipo: 'enlace', texto: 'Si te interesa el estilo, aquí está la guía del manuelino en Lisboa.', href: '/blog/arquitectura-manuelina-lisboa', label: 'Arquitectura manuelina en Lisboa' },
    ],
  },

  'graca-lisboa-que-ver': {
    titulo: 'Graça en Lisboa: qué ver, miradores y cómo recorrer el barrio',
    descripcion: 'Ruta por Graça con el Miradouro da Graça, Senhora do Monte y calles del barrio, pensada para evitar subidas innecesarias y terminar con vistas.',
    seoTitle: 'Graça, Lisboa: qué ver, Miradouro da Graça y ruta a pie',
    metaDescription: 'Miradouro da Graça, Senhora do Monte y una ruta a pie para bajar a Mouraria o Alfama sin repetir cuestas. El tranvía 28 llega, pero no dependas de él.',
    imagen: '/images/miradouro-grupo-atardecer.jpg',
    imageAlt: 'Personas contemplando Lisboa desde un mirador de Graça al atardecer',
    categoria: 'Guías',
    fecha: '21 Sep 2026',
    dateModified: '2026-09-21',
    minutos: 7,
    links: [
      { href: '/blog/mejores-miradores-lisboa', label: 'Los mejores miradores de Lisboa' },
      { href: '/blog/tram-28-historia-guia', label: 'Guía del tranvía 28' },
      { href: '/blog/alfama-historia-guia', label: 'Qué ver en Alfama' },
    ],
    fuentes: [
      { label: 'Visit Lisboa: Miradouro da Graça', href: 'https://www.visitlisboa.com/es/sitios/mirador-de-graca' },
      { label: 'Visit Lisboa: Miradouro da Senhora do Monte', href: 'https://www.visitlisboa.com/pt-pt/locais/miradouro-da-senhora-do-monte' },
      { label: 'Visit Lisboa: Igreja da Graça', href: 'https://www.visitlisboa.com/pt-pt/sobre-o-turismo-de-lisboa/associados/igreja-da-graca' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Graça es una de las mejores zonas para entender por qué Lisboa se vive en vertical. Está sobre una colina, combina calles residenciales con algunos de los miradores más conocidos y conecta de forma natural con Alfama y Mouraria.' },
      { tipo: 'subtitulo', texto: 'Miradouro da Graça' },
      { tipo: 'parrafo', texto: 'El Miradouro da Graça está junto a la iglesia y ofrece una vista amplia de la ciudad y el Tajo. Es una parada cómoda porque tiene sombra y espacio para sentarse; no hace falta convertirlo en una visita larga.' },
      { tipo: 'subtitulo', texto: 'Senhora do Monte' },
      { tipo: 'parrafo', texto: 'A pocos minutos cuesta arriba está Senhora do Monte, uno de los puntos más altos de esta parte de Lisboa. Desde allí se distinguen el castillo, la Baixa, el estuario del Tajo y buena parte del centro. Es mi mirador favorito de Lisboa; si puedes, sube al atardecer.' },
      { tipo: 'subtitulo', texto: 'Una ruta sencilla para no repetir cuestas' },
      { tipo: 'lista', items: ['Sube a Graça en transporte si quieres ahorrar piernas.', 'Empieza por Largo da Graça e iglesia.', 'Continúa al Miradouro da Graça.', 'Sube a Senhora do Monte.', 'Baja después hacia Mouraria o Alfama en lugar de volver por el mismo camino.'] },
      { tipo: 'enlace', texto: 'Si quieres comparar estas vistas con otras zonas de la ciudad, revisa la guía de miradores.', href: '/blog/mejores-miradores-lisboa', label: 'Mejores miradores de Lisboa' },
      { tipo: 'subtitulo', texto: '¿Merece la pena subir en el tranvía 28?' },
      { tipo: 'parrafo', texto: 'El 28 llega a Graça y puede formar parte del paseo, pero no bases toda la visita en conseguir sitio dentro. Si la cola es larga, usa otro transporte y disfruta el barrio a pie.' },
      { tipo: 'enlace', texto: 'Antes de hacer cola, revisa nuestra guía específica del 28.', href: '/blog/tram-28-historia-guia', label: 'Tranvía 28: ruta y consejos' },
    ],
  },

  'baixa-lisboa-que-ver': {
    titulo: 'Baixa de Lisboa: qué ver y cómo recorrer el centro a pie',
    descripcion: 'Ruta práctica por la Baixa de Lisboa con Rossio, Rua Augusta, Praça do Comércio y Santa Justa, en un orden fácil para una primera visita.',
    seoTitle: 'Baixa de Lisboa: qué ver y ruta a pie',
    metaDescription: 'Qué ver en la Baixa de Lisboa: Rossio, Rua Augusta, Praça do Comércio, Santa Justa y una ruta sencilla por el centro histórico.',
    imagen: '/images/lisboa-originales/baixa-pombalina-lisboa-02.webp',
    imageAlt: 'Calle de la Baixa Pombalina descendiendo hacia el río Tajo en Lisboa',
    categoria: 'Guías',
    fecha: '21 Sep 2026',
    fechaActualizacion: 'Actualizado el 23 de septiembre de 2026',
    dateModified: '2026-09-23',
    minutos: 7,
    links: [
      { href: '/actividades/free-walking-tour-centro', label: 'Free tour por el centro' },
      { href: '/blog/chiado-bairro-alto-guia', label: 'Chiado y Bairro Alto' },
      { href: '/blog/alfama-historia-guia', label: 'Alfama' },
      { href: '/itinerarios/lisboa-1-dia-lo-esencial', label: 'Lisboa en 1 día' },
      { href: '/que-ver-en-lisboa', label: 'Guía completa de qué ver en Lisboa' },
    ],
    fuentes: [
      { label: 'Carris: estado del Elevador de Santa Justa', href: 'https://www.carris.pt/viaje/alteracoes-de-servico/elevador-sta-justa-miradouro-encerrado/' },
      { label: 'Visit Lisboa: Ruta de la calçada portuguesa', href: 'https://www.visitlisboa.com/es/lisbon-stories/14-route-du-pavage-portugais/pois' },
      { label: 'Visit Portugal: conocer Lisboa y la Baixa', href: 'https://www.visitportugal.com/pt-pt/node/73775' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'La Baixa es la parte más fácil para orientarse en una primera visita. El trazado es más regular que en Alfama o Graça y permite caminar desde Rossio hasta el Tajo casi en línea recta.' },
      { tipo: 'subtitulo', texto: 'Empieza en Rossio' },
      { tipo: 'parrafo', texto: 'Rossio funciona como puerta de entrada al centro. Desde aquí puedes ver la estación, acercarte a Praça da Figueira y comenzar el recorrido hacia el río sin subir todavía a las colinas.' },
      { tipo: 'subtitulo', texto: 'Rua Augusta y el eje de la Baixa' },
      { tipo: 'parrafo', texto: 'Rua Augusta es peatonal y atraviesa el corazón de la Baixa. Lo mejor es usarla como eje, entrando y saliendo por las calles laterales, en lugar de quedarte únicamente en la avenida comercial.' },
      { tipo: 'subtitulo', texto: 'Praça do Comércio y el Tajo' },
      { tipo: 'parrafo', texto: 'Al final de Rua Augusta aparece la Praça do Comércio, abierta al río. Es un buen punto para decidir si sigues hacia Alfama o vuelves por Chiado.' },
      { tipo: 'enlace', texto: 'La plaza y la cuadrícula de calles que acabas de recorrer salieron de la reconstrucción tras el terremoto de 1755.', href: '/blog/terremoto-lisboa-1755', label: 'El terremoto de Lisboa de 1755' },
      { tipo: 'subtitulo', texto: 'Santa Justa y Carmo' },
      { tipo: 'aviso', texto: 'A 23 de septiembre de 2026, Carris mantiene el Elevador de Santa Justa temporalmente cerrado. Puedes verlo desde la Baixa, pero no cuentes con él para subir hacia Carmo mientras siga este aviso oficial.' },
      { tipo: 'parrafo', texto: 'El elevador fue construido para salvar el desnivel entre la Baixa y la zona del Carmo. Mientras permanezca cerrado, continúa a pie hacia Chiado y Carmo y comprueba el estado oficial de Carris si quieres saber si ya ha reabierto.' },
      { tipo: 'enlace', texto: 'El estado del elevador cambia a menudo. En su ficha tienes lo último que publica CARRIS y cómo subir al Carmo andando si está cerrado.', href: '/actividades/elevador-santa-justa', label: 'Ficha del Elevador de Santa Justa' },
      { tipo: 'subtitulo', texto: 'Ruta rápida por la Baixa' },
      { tipo: 'lista', items: ['Rossio.', 'Praça da Figueira.', 'Rua Augusta.', 'Elevador de Santa Justa por fuera; mientras siga cerrado, continúa a Carmo a pie.', 'Praça do Comércio.', 'Continuación hacia Chiado o Alfama.'] },
      { tipo: 'enlace', texto: 'Si solo tienes un día en Lisboa, esta zona ya está integrada en una ruta completa.', href: '/itinerarios/lisboa-1-dia-lo-esencial', label: 'Ver Lisboa en 1 día' },
    ],
  },

  'volta-portugal-devolucion-envases': {
    titulo: 'Volta en Portugal: cómo devolver envases y recuperar el depósito',
    descripcion: 'Qué significa el símbolo Volta, por qué algunas bebidas llevan un depósito de 10 céntimos y cómo devolver sus envases durante un viaje a Lisboa.',
    seoTitle: 'Volta en Portugal: envases y devolución de los 10 céntimos',
    metaDescription: 'Qué es Volta en Portugal, qué envases llevan un depósito de 10 céntimos y cómo devolver botellas y latas en Lisboa para recuperar el dinero durante tu viaje.',
    imagen: '/images/volta-devolucion-envases-portugal.webp',
    imageAlt: 'Logotipo Volta y botella de plástico con el símbolo de devolución de envases de Portugal',
    imageFit: 'contain',
    categoria: 'Consejos',
    fecha: '18 Sep 2026',
    minutos: 4,
    links: [
      { href: '/blog/como-pagar-en-portugal', label: 'Cómo pagar en Portugal sin sorpresas' },
      { href: '/blog/presupuesto-viajar-lisboa', label: 'Preparar el presupuesto de tu viaje' },
      { href: '/itinerarios', label: 'Explorar los itinerarios gratuitos de Lisboa' },
    ],
    fuentes: [
      { label: 'DGAE: puesta en marcha y funcionamiento del depósito', href: 'https://dgeconomia.gov.pt/comunicacao/noticias/sistema-de-deposito-e-reembolso.aspx' },
      { label: 'Volta: envases, devolución y reembolso', href: 'https://volta.com.pt/perguntas-frequentes/' },
      { label: 'SDR Portugal: puntos de recogida y formas de reembolso', href: 'https://sdrportugal.pt/pontos-de-recolha/' },
      { label: 'Volta: mapa de puntos de devolución', href: 'https://volta.com.pt/onde-devolver/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Si al comprar una bebida en Portugal aparecen 10 céntimos extra por el envase, mira la etiqueta antes de tirarlo. El símbolo Volta indica que has pagado un depósito recuperable: devuelve la botella o la lata en un punto del sistema y recupera ese importe.' },
      { tipo: 'parrafo', texto: 'No necesitas organizar el viaje alrededor del reciclaje. Basta con no aplastar el envase y localizar un punto que te quede de paso. Lo importante es entender qué puedes devolver y no confundir el depósito con un recargo definitivo sobre la bebida.' },

      { tipo: 'subtitulo', texto: 'Qué es Volta y por qué te cobran 10 céntimos' },
      { tipo: 'parrafo', texto: 'Volta es la marca del sistema portugués de depósito y reembolso de envases de bebidas, en funcionamiento desde el 10 de abril de 2026. Se aplica a las botellas de plástico y latas incluidas en el sistema. La señal que debes buscar es el símbolo Volta, no solo el material del recipiente.' },
      { tipo: 'parrafo', texto: 'El depósito es de 0,10 € por envase y se recupera al devolverlo en condiciones. Diez envases aceptados equivalen a 1 €: no es un descuento sobre la compra, sino dinero que habías adelantado. Una botella de vidrio o un envase sin el símbolo no se convierte en retornable por llevarlo a la máquina.' },
      { tipo: 'enlace', texto: 'Si estás revisando pequeños cargos y formas de pago antes del viaje, conviene separar este depósito de las comisiones de tu banco.', href: '/blog/como-pagar-en-portugal', label: 'Qué tener en cuenta al pagar en Portugal' },

      { tipo: 'subtitulo', texto: 'Cómo preparar y devolver la botella o la lata' },
      { tipo: 'parrafo', texto: 'Vacía el envase y consérvalo entero, sin aplastarlo ni deteriorar la etiqueta. El código de barras debe poder leerse y las botellas deben llevar su tapón. No hace falta lavarlo, pero sí dejarlo sin bebida dentro.' },
      { tipo: 'parrafo', texto: 'En una máquina automática, introduce los envases de uno en uno siguiendo las indicaciones. Al acabar, completa la operación y recoge el comprobante o elige la opción de reembolso ofrecida. No te marches después de introducir la última lata sin comprobar cómo vas a recuperar el importe.' },
      { tipo: 'parrafo', texto: 'La rutina más cómoda es reservar una bolsa pequeña en el alojamiento y llevarla cuando vuelvas a hacer la compra. Durante el paseo, guardar una botella entera ocupa más que aplastarla, pero aplastarla puede impedir que la máquina la reconozca.' },

      { tipo: 'subtitulo', texto: 'Dónde devolver envases en Lisboa' },
      { tipo: 'parrafo', texto: 'La red combina máquinas, puntos de recogida manual y quioscos. Muchos están vinculados a supermercados, pero no des por hecho que cualquier tienda dispone de máquina. Consulta el mapa oficial de Volta y elige un punto cerca del alojamiento o de tu siguiente parada.' },
      { tipo: 'enlace', texto: 'Busca la ubicación concreta y comprueba su disponibilidad antes de desplazarte con una bolsa de envases.', href: 'https://volta.com.pt/onde-devolver/', label: 'Consultar el mapa oficial de devolución Volta' },
      { tipo: 'parrafo', texto: 'Los puntos y quioscos Volta aceptan envases del sistema aunque se hayan comprado en otro lugar. No extrapoles esa regla a cualquier bar: los establecimientos de restauración solo están obligados a aceptar los que ellos hayan vendido.' },

      { tipo: 'subtitulo', texto: 'Cómo recuperar el dinero, sin otra compra obligatoria' },
      { tipo: 'parrafo', texto: 'El reembolso puede pasar por un vale convertible en dinero, crédito de compra, tarjeta de fidelización o una donación, según el punto. En supermercados e hipermercados puedes pedir el importe en dinero: no tienes que gastarlo allí. El vale emitido por las máquinas tiene una validez de un año.' },
      { tipo: 'parrafo', texto: 'Si estás de visita, pregunta dónde se canjea antes de salir de la tienda. Un saldo de fidelización que no volverás a usar puede resultarte menos práctico que cobrar el importe. Conserva el comprobante hasta terminar el canje y revisa la opción elegida antes de confirmarla.' },

      { tipo: 'subtitulo', texto: 'Si la máquina rechaza el envase' },
      { tipo: 'parrafo', texto: 'Comprueba primero el símbolo, que esté vacío, el tapón y el estado del código de barras. Si el punto no funciona, consulta al personal o prueba otro más tarde; no fuerces la entrada. Los envases que no pertenecen al sistema deben ir al circuito de reciclaje correspondiente.' },
      { tipo: 'parrafo', texto: 'Para una estancia corta, la mejor solución es devolverlos durante una compra habitual, no reservar un desplazamiento solo para recuperar unos céntimos. Hazlo antes del último día: dejar una bolsa junto a la maleta no garantiza que encuentres un punto de devolución camino del aeropuerto.' },
      { tipo: 'nota', texto: 'Funcionamiento y depósito comprobados el 18 de septiembre de 2026. Consulta Volta para confirmar los puntos disponibles y las condiciones de devolución antes de desplazarte.' },
    ],
  },
  'patinetes-electricos-lisboa': {
    titulo: 'Patinetes eléctricos en Lisboa: precios, apps y cuándo usarlos',
    descripcion: 'Cómo alquilar una trotineta en Lisboa, comprobar su precio antes de salir y terminar el viaje sin dejar el contador en marcha.',
    seoTitle: 'Patinetes en Lisboa: precios, apps y dónde aparcar',
    metaDescription: 'Cómo alquilar patinetes eléctricos en Lisboa, comprobar precios en Bolt y Lime, aparcar correctamente y decidir cuándo conviene caminar o usar el metro.',
    imagen: '/images/reserva/img_1415.jpg',
    imageAlt: 'Paseo junto al agua y telecabinas en el Parque das Nações de Lisboa',
    categoria: 'Transporte',
    fecha: '18 Sep 2026',
    minutos: 4,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Comparar las formas de moverse por Lisboa' },
      { href: '/blog/mejores-apps-lisboa', label: 'Apps útiles durante el viaje' },
      { href: '/itinerarios', label: 'Elegir un itinerario gratuito por Lisboa' },
    ],
    fuentes: [
      { label: 'Bolt: alquiler, precios y uso de patinetes', href: 'https://bolt.eu/en/scooters/' },
      { label: 'Lime: costes y tarifas de viaje', href: 'https://help.li.me/hc/pt/articles/115004914208-Custos-e-taxas-de-viagem' },
      { label: 'Câmara Municipal de Lisboa: Liberdade Responsável', href: 'https://www.lisboa.pt/liberdade-responsavel' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Un patinete eléctrico puede resolver un trayecto corto en Lisboa, pero no convierte sus cuestas en una ruta cómoda ni garantiza ahorrar dinero. Antes de desbloquearlo, comprueba tres cosas: cuánto cuesta, por dónde puedes circular y dónde podrás terminar el alquiler.' },
      { tipo: 'parrafo', texto: 'En portugués se llama trotineta. La que alquilas en la calle se gestiona desde una aplicación, y dejarla quieta no significa haber cerrado el viaje. Esa diferencia importa más para tu bolsillo que elegir el vehículo más cercano.' },

      { tipo: 'subtitulo', texto: 'Cuánto cuesta: mira el precio antes de desbloquear' },
      { tipo: 'parrafo', texto: 'No hay una tarifa única para todos los patinetes de Lisboa. Bolt explica que el coste combina desbloqueo y minutos, con importes que varían según la ubicación. Lime también remite a la aplicación para consultar la tarifa vigente y advierte de variaciones por lugar, momento y modalidad contratada.' },
      { tipo: 'parrafo', texto: 'Para el pago por uso, calcula el desbloqueo más los minutos previstos multiplicados por la tarifa que muestra tu app, y revisa cualquier cargo adicional indicado antes de confirmar. Si quieres comparar un trayecto de 15 minutos con otro de 25, la diferencia son diez minutos más de alquiler, no dos precios fijos de ciudad.' },
      { tipo: 'parrafo', texto: 'Cuenta también el tiempo de orientarte y encontrar aparcamiento permitido. Si vais dos personas, cada una necesita su vehículo y su alquiler: compara el coste conjunto con otras opciones. No publicamos un supuesto precio por minuto de Lisboa porque las páginas oficiales consultadas no ofrecen una tarifa local única verificable.' },
      { tipo: 'nota', texto: 'Información consultada el 18 de septiembre de 2026. El precio aplicable es el que muestra el operador antes del desbloqueo; revisa también las condiciones de cualquier bono o promoción.' },

      { tipo: 'subtitulo', texto: 'Cómo elegir app y preparar el trayecto' },
      { tipo: 'parrafo', texto: 'Bolt y Lime son dos aplicaciones que puedes consultar. Mira su mapa para comprobar qué vehículos y zonas están disponibles en ese momento; tener instalada una app no garantiza encontrar uno junto a ti. En Bolt, no confundas el alquiler de patinetes con pedir un coche con conductor.' },
      { tipo: 'parrafo', texto: 'Antes de iniciar, revisa las condiciones del operador, la batería del vehículo, el destino y el aparcamiento admitido. Prepara también el móvil: necesitarás poder usar la aplicación al terminar. Resolver la ruta después de desbloquear significa empezar a pagar mientras todavía estás decidiendo adónde ir.' },
      { tipo: 'enlace', texto: 'No hace falta llenar el teléfono de aplicaciones para una escapada. Instala las que encajen con los desplazamientos que realmente vas a hacer.', href: '/blog/mejores-apps-lisboa', label: 'Qué apps merece la pena llevar a Lisboa' },

      { tipo: 'subtitulo', texto: 'Por dónde circular y dónde aparcar' },
      { tipo: 'parrafo', texto: 'La campaña municipal Liberdade Responsável recuerda que las aceras son para peatones, que no se deben llevar pasajeros y que hay que respetar los semáforos. Para cruzar un paso de peatones, baja y lleva el patinete a mano. Guarda el teléfono mientras conduces y utiliza casco.' },
      { tipo: 'parrafo', texto: 'Comprueba las zonas de circulación y estacionamiento en el mapa del operador. Que un paseo sea ancho o esté junto al río no significa que puedas recorrerlo entero en patinete ni dejarlo en cualquier punto. La señalización y las restricciones de la zona siguen importando.' },
      { tipo: 'parrafo', texto: 'Al aparcar, deja libres rampas, puertas, pasos y recorridos peatonales. Piensa en alguien con carrito o silla de ruedas: un hueco que a ti te permite pasar de lado puede impedirle continuar. Usa un lugar autorizado, no simplemente el espacio libre más próximo a tu destino.' },

      { tipo: 'subtitulo', texto: 'Terminar el viaje sin dejar el contador abierto' },
      { tipo: 'parrafo', texto: 'Aparca donde la app lo permita y sigue sus instrucciones para finalizar, incluida la fotografía si la solicita. Espera a la confirmación del cierre y revisa el recibo. Lime indica expresamente que el cobro continúa hasta que el viaje termina y el vehículo queda bloqueado.' },
      { tipo: 'parrafo', texto: 'Si no puedes cerrar, consulta el mensaje de la aplicación y contacta con soporte desde ella. Guarda evidencia del lugar, la hora y el error. Cerrar la app o marcharte porque el patinete está parado no sustituye la confirmación de fin de viaje.' },

      { tipo: 'subtitulo', texto: 'Cuándo compensa y cuándo elegir otra cosa' },
      { tipo: 'parrafo', texto: 'Tiene sentido para un desplazamiento concreto, con recorrido permitido, firme adecuado y aparcamiento cerca de la llegada. Tiene menos sentido para ir parando en escaparates, hacer fotos continuamente o encadenar miradores: estarás combinando pausas, pendientes y decisiones de aparcamiento.' },
      { tipo: 'parrafo', texto: 'No lo elegiría como primera opción para descubrir las calles estrechas de Alfama ni para aprender a conducir entre tráfico y peatones. Las cuestas, los adoquines y los raíles exigen atención. Si el suelo está mojado o no te sientes seguro, cambia de transporte en lugar de improvisar.' },
      { tipo: 'enlace', texto: 'Para cruzar la ciudad, subir a otro barrio o moverte con equipaje, compara el trayecto completo antes de decidir por proximidad.', href: '/blog/como-moverse-por-lisboa', label: 'Cuándo conviene metro, autobús, tren o caminar' },
      { tipo: 'enlace', texto: 'Si lo que quieres es explorar a tu ritmo, una ruta a pie evita pagar mientras te detienes y te deja cambiar de plan sin buscar aparcamiento.', href: '/itinerarios', label: 'Abrir los itinerarios gratuitos de Lisboa' },
    ],
  },
  'time-out-market-lisboa': {
    titulo: 'Time Out Market Lisboa: menú, restaurantes, precios y si merece la pena',
    descripcion: 'Guía independiente del Time Out Market Lisboa: menú, restaurantes, cómo funcionan los puestos, qué esperar de los precios y cuándo conviene ir.',
    seoTitle: 'Time Out Market Lisboa: menú, horario y si merece la pena',
    metaDescription: 'Abre todos los días de 10:00 a 00:00 en el Mercado da Ribeira (Cais do Sodré). Cómo funcionan los puestos, qué hay en el menú y cómo calcular el gasto.',
    imagen: '/images/lisboa-originales/time-out-market-lisboa/time-out-market-lisboa-interior-puestos-comida.jpg',
    imageAlt: 'Interior del Time Out Market Lisboa con puestos de comida y mesas compartidas',
    categoria: 'Gastronomía',
    fecha: '28 Ago 2026',
    fechaActualizacion: 'Actualizado el 15 de octubre de 2026',
    dateModified: '2026-10-15',
    minutos: 10,
    links: [
      { href: '/blog/mejores-mercados-lisboa', label: 'Los mercados de Lisboa' },
      { href: '/blog/donde-comer-barato-lisboa', label: 'Dónde comer barato en Lisboa' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/itinerarios', label: 'Itinerarios gratuitos por Lisboa' },
    ],
    fuentes: [
      { label: 'Time Out Market Lisboa - información oficial', href: 'https://www.timeout.com/time-out-market-lisboa' },
      { label: 'Time Out Market Lisboa: directorio oficial de restaurantes', href: 'https://www.timeout.com/time-out-market-lisboa/restaurants' },
      { label: 'Time Out Market Lisboa: reservas, pagos y preguntas frecuentes', href: 'https://www.timeout.com/time-out-market-lisboa/faqs' },
      { label: 'Câmara Municipal de Lisboa - Mercado da Ribeira', href: 'https://www.lisboa.pt/pontos-de-interesse/detalhe/mercado-da-ribeira' },
      { label: 'Comércio de Lisboa - ferias y mercados', href: 'https://comercio.lisboa.pt/feiras-e-mercados/' },
    ],
    cta: {
      href: '/blog/mejores-mercados-lisboa',
      label: 'Comparar los mercados de Lisboa',
      title: 'Time Out no es el único mercado',
      text: 'Si buscas producto fresco, ambiente de barrio o una visita menos centrada en comer, compara el Mercado da Ribeira con otros mercados antes de decidir.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Time Out Market Lisboa funciona muy bien para un grupo con gustos distintos que quiere comer en el mismo sitio, sin reserva y en pleno Cais do Sodré. Funciona peor si buscas silencio, servicio de mesa o la comida más económica posible.' },
      { tipo: 'parrafo', texto: 'Ocupa parte del histórico Mercado da Ribeira y reúne puestos alrededor de grandes mesas compartidas. Es cómodo, céntrico y variado, pero también concurrido y más turístico que una tasca de barrio. Esa diferencia basta para saber si merece entrar.' },
      { tipo: 'lista', items: [
        'Está dentro del Mercado da Ribeira, frente al intercambiador de Cais do Sodré.',
        'Cada persona puede pedir en un puesto diferente y reunirse después en las mesas comunes.',
        'Los precios y los operadores cambian; conviene mirar el menú visible de cada puesto antes de hacer cola.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué es y cómo funciona' },
      { tipo: 'parrafo', texto: 'La zona gastronómica abrió en 2014 dentro del Mercado da Ribeira, inaugurado en 1882. Ambos usos siguen bajo la misma cubierta: una parte conserva la actividad de mercado tradicional y la otra está pensada para sentarse a comer. La palabra “mercado” no implica aquí precio bajo ni una experiencia cotidiana de barrio.' },
      { tipo: 'parrafo', texto: 'Cada puesto gestiona su cola, su pago y su preparación. Pides en el mostrador y buscas sitio en las mesas comunes, que no se reservan según la información oficial. Si vais en grupo, elegid primero una zona de referencia y asumid que los platos pueden quedar listos a tiempos distintos.' },

      { tipo: 'subtitulo', texto: 'Menú y puestos: qué comida hay y cuánto puedes gastar' },
      { tipo: 'parrafo', texto: 'El menú se elige por puesto: mira primero qué te apetece y después compara la carta de ese local. Estos son algunos ejemplos del directorio oficial consultado el 15 de octubre de 2026:' },
      { tipo: 'lista', items: [
        'Marisqueira Azul: pescado y marisco.',
        'Duro de Matar: cocina mexicana, incluidos tacos y quesadillas.',
        'Manteigaria Silva: tablas de quesos y embutidos. Es un negocio distinto de la pastelería Manteigaria.',
        'Terra do Bacalhau: pastéis de bacalhau.',
        'Manteigaria: pastéis de nata; Gelato Davvero: helados.',
      ] },
      { tipo: 'enlace', texto: 'Consulta los puestos que siguen en el mercado y abre la ficha del que te interese antes de ir.', href: 'https://www.timeout.com/time-out-market-lisboa/restaurants', label: 'Ver los restaurantes y la oferta oficial de Time Out Market' },
      { tipo: 'parrafo', texto: 'Si tienes una alergia o necesitas una opción vegana o sin gluten, confírmala con el personal del puesto. La variedad del mercado no garantiza que todas las preparaciones sean adecuadas para ti.' },
      { tipo: 'parrafo', texto: 'No existe un precio único útil. Cada carta cambia y la cuenta depende de si añades bebida, acompañamiento o postre. Como criterio, el mercado suele competir por variedad, ubicación y facilidad para grupos, no por ser la opción más barata de Lisboa. Mira el importe completo antes de hacer cola.' },
      { tipo: 'parrafo', texto: 'Para hacerte una cuenta antes de pedir, suma plato + bebida + acompañamiento o postre. Una tabla para compartir, unos tacos y un plato de marisco no son presupuestos equivalentes. Las fichas del directorio pueden conservar referencias antiguas: el precio que debes comprobar es el de la carta actual del puesto.' },
      { tipo: 'tip', texto: 'Da una vuelta completa antes de ponerte en una cola. El primer puesto visible recibe mucha atención por pura posición, y a pocos metros puede haber una opción que encaje mejor con lo que quieres comer.' },
      { tipo: 'enlace', texto: 'Si el presupuesto manda, compara esta experiencia con tascas, mercados de barrio y platos del día antes de decidir.', href: '/blog/donde-comer-barato-lisboa', label: 'Dónde comer barato en Lisboa' },

      { tipo: 'subtitulo', texto: 'Cuándo ir y cómo llegar' },
      { tipo: 'parrafo', texto: 'La web oficial publica apertura diaria de 10:00 a 00:00. Ese horario general no garantiza que cada puesto sirva toda su carta hasta medianoche. Las mesas comunes no se reservan, y las preguntas frecuentes del mercado indican pago con tarjeta de crédito o débito; lleva una y confirma las condiciones del puesto.' },
      { tipo: 'parrafo', texto: 'Las horas normales de comida y cena concentran más demanda, y los fines de semana se nota especialmente. No hace falta perseguir una hora exacta porque cambia según la temporada y los eventos, pero llegar un poco antes o después del pico habitual facilita encontrar mesa y reduce las colas.' },
      { tipo: 'parrafo', texto: 'El mercado está en la Avenida 24 de Julho, frente al intercambiador de Cais do Sodré, conectado por metro, tren, autobuses y barco. Desde Chiado también se puede bajar andando. Si vas a tomar el tren hacia Cascais o una conexión fluvial, encaja la comida antes o después del trayecto en lugar de cruzar la ciudad solo para entrar al mercado.' },
      { tipo: 'nota', texto: 'Los horarios, operadores y menús pueden cambiar. Consulta la web oficial y la información expuesta en el mercado antes de organizar el día alrededor de un puesto concreto.' },
      { tipo: 'enlace', texto: 'La guía de movilidad explica cómo combinar Cais do Sodré con metro, tren, barco y caminatas sin comprar trayectos innecesarios.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },

      { tipo: 'subtitulo', texto: 'Lo bueno y lo malo' },
      { tipo: 'lista', items: [
        'La variedad resuelve bien una comida en grupo cuando cada persona quiere algo distinto.',
        'La ubicación junto a Cais do Sodré y el espacio cubierto son muy prácticos.',
        'Las mesas comunes implican ruido, colas y dificultad para sentarse en los momentos más concurridos.',
        'Los pedidos pueden llegar a tiempos distintos y el gasto suele superar al de una tasca o un menú de barrio.',
      ] },
      { tipo: 'parrafo', texto: 'Encaja especialmente bien con grupos, familias con gustos distintos, una comida práctica entre transportes o un día de lluvia. Encaja peor si buscas silencio, servicio de mesa, una comida larga o una experiencia menos diseñada para visitantes.' },

      { tipo: 'subtitulo', texto: '¿Merece la pena?' },
      { tipo: 'parrafo', texto: 'Sí, si valoras la variedad, vas en grupo o ya estás en Cais do Sodré. No, si buscas la comida más barata, un ambiente local sin turismo o una cena tranquila con servicio de mesa. La respuesta depende menos de la fama del mercado que del tipo de comida que quieres ese día.' },
      { tipo: 'parrafo', texto: 'Mi criterio sería sencillo: entra, mira el ambiente y los menús, y decide sin compromiso. El acceso al edificio permite comprobar si hay sitio y si las opciones te convencen. Si no, el barrio ofrece alternativas y no has perdido más que unos minutos.' },
      { tipo: 'enlace', texto: 'Si después te sientas en una tasca, aquí tienes qué es cada plato de la carta portuguesa.', href: '/blog/gastronomia-portuguesa-guia', label: 'Comida típica portuguesa: qué pedir' },

      { tipo: 'subtitulo', texto: 'Alternativas antes de decidir' },
      { tipo: 'parrafo', texto: 'Dentro del mismo edificio está la zona tradicional del Mercado da Ribeira. En Cais do Sodré, Bica y Santos también hay restaurantes y tascas donde una comida puede ser más tranquila o económica. Mirar dos calles más allá suele bastar para cambiar de ambiente.' },
      { tipo: 'parrafo', texto: 'Si te interesan los mercados más que el food hall, compara espacios de abastos y ferias como Arroios o Feira da Ladra: cumplen funciones distintas y no conviene tratarlos como equivalentes.' },
      { tipo: 'enlace', texto: 'La guía de mercados separa espacios gastronómicos, mercados de abastos y ferias para que elijas según lo que realmente quieres encontrar.', href: '/blog/mejores-mercados-lisboa', label: 'Los mejores mercados de Lisboa' },
    ],
  },
  'estacion-oriente-lisboa': {
    titulo: 'Estación de Oriente de Lisboa (Gare do Oriente): tren, metro y qué ver',
    descripcion: 'Guía de la Estación de Oriente o Gare do Oriente: trenes, Metro, autobuses, arquitectura de Santiago Calatrava y qué ver en Parque das Nações.',
    seoTitle: 'Gare do Oriente Lisboa: trenes, metro, autobuses y qué ver',
    metaDescription: 'La Estación de Oriente junta trenes, la Línea Roja del Metro y autobuses. Cómo moverte por el intercambiador y qué ver al lado, en el Parque das Nações.',
    imagen: '/images/lisboa-originales/estacion-oriente-lisboa/estacion-oriente-lisboa-tren-cubierta-calatrava.jpg',
    imageAlt: 'Tren detenido bajo la cubierta de vidrio y acero de la estación de Oriente en Lisboa',
    categoria: 'Transporte',
    fecha: '28 Ago 2026',
    fechaActualizacion: 'Actualizado en septiembre de 2026',
    dateModified: '2026-09-21',
    minutos: 10,
    links: [
      { href: '/blog/como-moverse-por-portugal', label: 'Trenes, buses y coche para recorrer Portugal' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/estacion-olaias-lisboa', label: 'Arte y arquitectura en la estación de Olaias' },
      { href: '/actividades/oceanario-lisboa', label: 'Oceanário de Lisboa' },
      { href: '/itinerarios', label: 'Itinerarios gratuitos por Lisboa' },
    ],
    fuentes: [
      { label: 'Infraestruturas de Portugal - Estação do Oriente', href: 'https://www.infraestruturasdeportugal.pt/sites/default/files/pdfs/flipbook/RotasdosAzulejosLinhadoNorte/71/' },
      { label: 'Metro de Lisboa - arte en Oriente', href: 'https://www.metrolisboa.pt/viver/arte-nas-estacoes-2__trashed/oriente/' },
      { label: 'Metro de Lisboa - historia de la red', href: 'https://www.metrolisboa.pt/institucional/conhecer/historia-do-metro/' },
      { label: 'Oceanário de Lisboa - cómo llegar', href: 'https://oceanario.pt/planear-a-visita/como-chegar/' },
      { label: 'CP - horarios y planificador', href: 'https://www.cp.pt/passageiros/pt/como-viajar/horarios' },
    ],
    cta: {
      href: '/actividades/oceanario-lisboa',
      label: 'Planear la visita al Oceanário',
      title: '¿Vas a quedarte en el Parque das Nações?',
      text: 'La estación es la puerta de entrada al barrio. El Oceanário es la visita que más tiempo necesita y conviene comprobar sus condiciones antes de organizar el resto del paseo.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Oriente es el gran intercambiador del este de Lisboa y una de las obras contemporáneas más reconocibles de la ciudad. Aquí se cruzan trenes, metro y autobuses junto al Parque das Nações; si vas al Oceanário o sales de viaje, probablemente pasarás por ella.' },
      { tipo: 'parrafo', texto: 'También merece una pausa por su arquitectura. La cubierta de vidrio y acero pertenece a la terminal ferroviaria diseñada por Santiago Calatrava; la estación de metro es otra obra, con proyecto y programa artístico propios. Saber esa diferencia ayuda tanto a orientarse como a mirar el conjunto con más criterio.' },
      { tipo: 'lista', items: [
        'Oriente funciona como intercambiador de trenes, Metro de Lisboa y servicios de autobús.',
        'La terminal ferroviaria de Santiago Calatrava se inauguró el 19 de mayo de 1998, en el contexto de la Expo 98.',
        'Aunque no vayas a tomar un tren, merece una parada si vas al Oceanário o quieres recorrer el Parque das Nações.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué es la estación de Oriente' },
      { tipo: 'parrafo', texto: 'Gare do Oriente es un intercambiador organizado en niveles. Los trenes circulan arriba, bajo la gran cubierta; el metro queda en el nivel inferior; y los recorridos peatonales conectan con la terminal de autobuses y con el entorno urbano. Esa superposición permite mover a mucha gente sin extender la estación en una sola planta enorme.' },
      { tipo: 'parrafo', texto: 'Para un viajero, lo importante es no pensar en Oriente como un único vestíbulo. Cada modo de transporte tiene sus accesos y paneles, y el cambio puede exigir bajar, cruzar y volver a subir. Si llevas equipaje o una conexión ajustada, sigue primero la señalización del operador y deja la arquitectura para después.' },

      { tipo: 'subtitulo', texto: 'La arquitectura de Santiago Calatrava' },
      { tipo: 'parrafo', texto: 'Infraestruturas de Portugal atribuye a Santiago Calatrava el proyecto de la estación ferroviaria de Oriente, inaugurada el 19 de mayo de 1998 para servir a la exposición internacional. Su elemento más visible es la cubierta modular de vidrio y acero que protege los andenes superiores.' },
      { tipo: 'parrafo', texto: 'Desde los andenes, los módulos se repiten como una arboleda geométrica y filtran la luz sobre las vías. Las líneas largas funcionan muy bien en fotografía, sobre todo con un tren como referencia de escala. Bajo esa cubierta aparecen hormigón, escaleras y pasarelas: una arquitectura pensada para el movimiento, no para contemplarse desde un único punto.' },
      { tipo: 'subseccion', texto: 'El metro es otra obra' },
      { tipo: 'parrafo', texto: 'La estación subterránea no debe atribuirse a Calatrava. El Metro de Lisboa identifica a Sanchez Jorge como autor de su proyecto arquitectónico, abierto también en 1998, y explica que el programa artístico se relaciona con los océanos. Arriba domina la estructura ferroviaria; abajo, los revestimientos y las intervenciones acompañan el camino hacia el metro.' },

      { tipo: 'subtitulo', texto: 'Cómo usar el intercambiador sin perder tiempo' },
      { tipo: 'parrafo', texto: 'Oriente conecta trenes de larga distancia, regionales y urbanos, la Línea Roja del Metro y servicios de autobús. Las vías, dársenas y horas cambian, así que comprueba el billete o el planificador del operador en lugar de memorizar una lista. Para Sintra, Cascais u otros destinos, otra estación de Lisboa puede resultar más directa.' },
      { tipo: 'parrafo', texto: 'La Línea Roja enlaza Oriente con Olaias, Alameda y el aeropuerto. Desde buena parte del centro necesitarás un transbordo. Si llegas en taxi o coche con aplicación, especifica si buscas trenes o autobuses: “Oriente” abarca un área mayor de lo que parece en el mapa.' },
      { tipo: 'parrafo', texto: 'Dentro, piensa en tres pasos: identifica el transporte, busca su nivel y confirma la vía o dársena. Las indicaciones “comboios”, “metro” y “autocarros” son más útiles que orientarse por la forma del edificio.' },
      { tipo: 'tip', texto: 'Si vas a tomar un tren, resuelve primero la vía y calcula cuánto tardas en llegar al andén. Después, si sobra tiempo, mira la cubierta con calma. Hacerlo al revés es la forma más sencilla de acabar corriendo por las escaleras.' },
      { tipo: 'enlace', texto: 'Para entender cuándo conviene Oriente y cuándo salen mejor Rossio, Cais do Sodré u otras estaciones, consulta la guía general de movilidad.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },

      { tipo: 'subtitulo', texto: 'Qué ver alrededor de la estación' },
      { tipo: 'parrafo', texto: 'Al salir estás en el Parque das Nações, una zona llana y contemporánea junto al Tajo. El centro comercial Vasco da Gama queda frente a la estación y sirve como referencia visual; el paseo del río, el Oceanário y otros equipamientos del barrio están a distancia caminable.' },
      { tipo: 'parrafo', texto: 'El Oceanário es la visita principal y necesita más tiempo que la estación. Si vas a combinar ambos, reserva la arquitectura para el trayecto de entrada o de salida y organiza el acceso al Oceanário según las condiciones vigentes. El barrio funciona bien con niños, con lluvia intermitente y para descansar de las cuestas del centro histórico.' },
      { tipo: 'enlace', texto: 'Antes de reservar la jornada, revisa la información práctica y las condiciones actuales de la visita.', href: '/actividades/oceanario-lisboa', label: 'Ver la ficha del Oceanário de Lisboa' },

      { tipo: 'subtitulo', texto: '¿Merece la pena aunque no tomes un tren?' },
      { tipo: 'parrafo', texto: 'Sí, cuando ya vas al Parque das Nações o te interesa la arquitectura contemporánea. La cubierta se puede apreciar como parte de un paseo y el barrio ofrece suficiente contexto para que la salida no dependa solo de una estación. También es una buena alternativa visual a la Lisboa de azulejos y colinas.' },
      { tipo: 'parrafo', texto: 'No iría desde Alfama únicamente para hacer una foto rápida si tienes pocas horas en la ciudad. Oriente está alejada del núcleo histórico y gana valor cuando la combinas con el Oceanário, el río o una visita a Olaias. En ese contexto, deja de ser un desvío y se convierte en la puerta de entrada al este de Lisboa.' },
      { tipo: 'enlace', texto: 'Si la arquitectura forma parte del viaje, Olaias ofrece color y arte público en la misma Línea Roja y se recorre en poco tiempo.', href: '/blog/estacion-olaias-lisboa', label: 'Visitar la estación de Olaias' },
    ],
  },
  'estacion-olaias-lisboa': {
    titulo: 'Estación de Olaias en Lisboa: arte, arquitectura y cómo visitarla',
    descripcion: 'Qué hace especial a la estación de Olaias, cómo llegar por la Línea Roja, cuánto tiempo dedicar y cuándo merece la pena visitarla.',
    seoTitle: 'Estación de Olaias: arte y arquitectura en Lisboa',
    metaDescription: 'Qué ver en la estación de Olaias, cómo llegar por la Línea Roja, cuánto tiempo dedicar y cuándo merece la pena visitarla y fotografiarla.',
    imagen: '/images/lisboa-originales/estacion-olaias-lisboa/estacion-olaias-lisboa-hero-techo-colores.jpg',
    imageAlt: 'Techo geométrico y paneles de colores sobre el andén de la estación de Olaias en Lisboa',
    categoria: 'Cultura',
    fecha: '28 Ago 2026',
    fechaActualizacion: 'Actualizado en agosto de 2026',
    dateModified: '2026-08-28',
    minutos: 9,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/donde-fotografiar-lisboa', label: 'Dónde fotografiar Lisboa' },
      { href: '/blog/estacion-oriente-lisboa', label: 'Estación de Oriente' },
      { href: '/itinerarios', label: 'Itinerarios gratuitos por Lisboa' },
    ],
    fuentes: [
      { label: 'Metro de Lisboa - estación Olaias', href: 'https://www.metrolisboa.pt/viajar/olaias/' },
      { label: 'Metro de Lisboa - arte en Olaias', href: 'https://www.metrolisboa.pt/viver/arte-nas-estacoes-2/olaias/' },
      { label: 'Metro de Lisboa - historia de la red', href: 'https://www.metrolisboa.pt/institucional/conhecer/historia-do-metro/' },
    ],
    cta: {
      href: '/blog/estacion-oriente-lisboa',
      label: 'Seguir hasta la estación de Oriente',
      title: 'Dos estaciones, una misma línea',
      text: 'Si te interesa la arquitectura contemporánea, la Línea Roja permite unir Olaias con Oriente en el mismo recorrido sin cruzar la ciudad dos veces.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Olaias no suele aparecer en los itinerarios clásicos de Lisboa, pero si te interesa la arquitectura, el metro o la fotografía, merece una parada. No hace falta organizar media jornada alrededor de ella: su gracia está precisamente en que puedes verla en poco tiempo y seguir viaje por la Línea Roja.' },
      { tipo: 'parrafo', texto: 'La estación cambia por completo la imagen habitual de la ciudad: columnas monumentales, planos de color, metal y un techo que se transforma al caminar. Es una visita breve, muy visual y fácil de combinar con Oriente.' },
      { tipo: 'lista', items: [
        'Olaias está en la Línea Roja del Metro de Lisboa, entre Alameda y Bela Vista.',
        'La visita puede resolverse en unos 20 o 30 minutos si vas expresamente a mirar la estación.',
        'Tiene más sentido para quienes disfrutan de arquitectura, arte público o fotografía que para una primera visita muy ajustada.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué tiene de especial la estación de Olaias' },
      { tipo: 'parrafo', texto: 'Lo primero que sorprende es la escala. La topografía del lugar obligó a crear un espacio de gran altura sobre los andenes, y esa necesidad técnica terminó convirtiéndose en el rasgo más potente de la estación. Las columnas parecen sostener una sala mucho mayor de lo que uno espera encontrar en una parada de barrio.' },
      { tipo: 'parrafo', texto: 'El color no funciona como decoración añadida. Superficies rojas, amarillas, azules y verdes atraviesan techos, muros e iluminación, de modo que el conjunto cambia según el punto desde el que lo mires. Por eso Olaias se entiende mejor caminando por el andén que con una sola foto.' },

      { tipo: 'subtitulo', texto: 'Arquitectura y arte: quién hizo qué' },
      { tipo: 'parrafo', texto: 'El proyecto arquitectónico de la estación es de Tomás Taveira. El Metro de Lisboa atribuye las intervenciones plásticas a Pedro Cabrita Reis, Graça Pereira Coutinho, Pedro Calapez y Rui Sanches. Son nombres concretos y conviene mantenerlos separados de la arquitectura: Olaias es una obra colectiva, no una estación decorada por una sola persona.' },
      { tipo: 'parrafo', texto: 'Olaias abrió con el primer tramo de la Línea Roja en mayo de 1998, durante la transformación del este de Lisboa asociada a la Expo 98. La gran columnata ordena el nivel de los trenes y el techo combina geometría, luminarias y piezas suspendidas. Si solo miras el vestíbulo, te pierdes la parte más característica.' },

      { tipo: 'subtitulo', texto: 'Cómo visitarla y fotografiarla' },
      { tipo: 'parrafo', texto: 'La forma directa de llegar es la Línea Roja, entre Alameda y Bela Vista. Con 20 o 30 minutos basta para recorrer los andenes, mirar el techo y esperar un tren que dé escala a las fotografías. No recomendaría hacerlo con maletas camino del aeropuerto: la parada pierde gracia cuando tienes que vigilar equipaje.' },
      { tipo: 'parrafo', texto: 'Las columnas crean puntos de fuga claros y el techo funciona bien con encuadres amplios. Un móvil es suficiente si cuidas las verticales y esperas un momento con menos pasajeros. Mantente fuera de la franja de seguridad y deja libres puertas y escaleras: sigue siendo una estación en funcionamiento.' },
      { tipo: 'enlace', texto: 'Si todavía no tienes claro cómo combinar metro, tranvía, tren y caminatas, conviene revisar primero el sistema completo.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { tipo: 'enlace', texto: 'Olaias añade una cara contemporánea a una ruta fotográfica que normalmente se concentra en miradores, tranvías y fachadas.', href: '/blog/donde-fotografiar-lisboa', label: 'Dónde fotografiar Lisboa' },

      { tipo: 'subtitulo', texto: 'Qué combinar con la visita' },
      { tipo: 'parrafo', texto: 'La combinación más lógica es Oriente. Está en la misma Línea Roja y ofrece otra lectura de la Lisboa de 1998: una gran estación intermodal, el Parque das Nações y el frente del Tajo. Olaias es interior, color y escala; Oriente es estructura, cubierta y movimiento.' },
      { tipo: 'parrafo', texto: 'No hace falta llenar el día con estaciones. Si tu plan principal está en el centro histórico, Olaias funciona mejor como parada breve de camino al este que como excusa para encadenar transbordos.' },
      { tipo: 'enlace', texto: 'La estación de Oriente mezcla arquitectura, metro, trenes, buses y acceso al Parque das Nações.', href: '/blog/estacion-oriente-lisboa', label: 'Qué ver en la estación de Oriente' },

      { tipo: 'subtitulo', texto: '¿Merece la pena desviarse?' },
      { tipo: 'parrafo', texto: 'Sí, si ya conoces lo esencial de Lisboa o si la arquitectura y la fotografía forman parte del viaje. También merece la pena si vas hacia Oriente y puedes dedicarle media hora sin desmontar el día. La visita es corta, gratuita más allá del título de transporte que uses y muy distinta a los escenarios habituales.' },
      { tipo: 'parrafo', texto: 'No la pondría por delante de Alfama, Belém o un primer paseo por la Baixa. En un viaje de uno o dos días, el tiempo tiene más valor en la superficie. Olaias funciona como una capa adicional: no sustituye la Lisboa clásica, pero demuestra que la ciudad también construyó una identidad contemporánea bajo tierra.' },
    ],
  },
  /*
   * Reemplazo editorial de /itinerarios/lisboa-full-week.
   *
   * La auditoría de canibalización que precede a este artículo dejó el
   * problema a la vista: el itinerario viejo eran treinta y una paradas con
   * hora fija, y unas veinte de ellas eran las mismas —varias con el texto
   * literalmente copiado— que las de los itinerarios de 1, 2 y 3 días.
   * Alfama, Santa Luzia, el castillo, Belém entero, Sintra entera, LX Factory
   * y el Time Out Market ya estaban contados en las guías core. Publicarlo
   * como otra línea de tiempo era competir contra ellas.
   *
   * Lo que ninguna guía corta responde, y sí necesita quien tiene siete días,
   * es cómo se reparte la semana: qué va al principio, cuántas escapadas
   * caben, y qué hacer con los días que sobran cuando lo evidente ya está
   * visto. Ese es el ángulo. El «qué ver» se delega a la guía que ya lo
   * cubre en cada caso.
   *
   * Decisión deliberada: aquí no se dan precios ni horarios concretos. Cada
   * componente tiene su guía con ese dato mantenido; repetirlo aquí lo
   * duplicaría y lo dejaría caducar en paralelo. Las fuentes oficiales
   * quedan enlazadas para que el lector compruebe el dato vigente.
   */
  'lisboa-en-7-dias': {
    titulo: 'Lisboa en 7 días: cómo repartir la semana sin repetirte',
    descripcion: 'Cómo organizar una semana en Lisboa: qué hacer los primeros días, cuántas escapadas caben, y qué llenar los días que ninguna guía corta cubre.',
    seoTitle: 'Lisboa en 7 días: cómo organizar la semana',
    metaDescription: 'Cómo repartir siete días en Lisboa: el orden que funciona, cuántas escapadas caben y qué hacer con los días que las guías cortas no cubren.',
    imagen: '/images/lisboa-originales/alfama-lisboa-tejados-rio-tejo.jpg',
    imageAlt: 'Los tejados de Alfama descendiendo hacia el río Tajo en una panorámica de Lisboa',
    categoria: 'Guías',
    fecha: '24 Ago 2026',
    fechaActualizacion: 'Actualizado en agosto de 2026',
    dateModified: '2026-08-24',
    minutos: 12,
    links: [
      { href: '/itinerarios', label: 'Itinerarios de 1, 2 y 3 días' },
      { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
      { href: '/blog/excursiones-desde-lisboa', label: 'Excursiones de un día desde Lisboa' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
    ],
    fuentes: [
      { label: 'CP - horarios de tren', href: 'https://www.cp.pt/passageiros/pt/como-viajar/horarios' },
      { label: 'Parques de Sintra', href: 'https://www.parquesdesintra.pt/' },
      { label: 'Carris - alteraciones de servicio', href: 'https://www.carris.pt/viaje/alteracoes-de-servico/' },
      { label: 'Metro de Lisboa - horarios y frecuencia', href: 'https://www.metrolisboa.pt/en/travel/timetables-and-frequency/' },
    ],
    cta: {
      href: '/itinerarios',
      label: 'Ver los itinerarios de 1, 2 y 3 días',
      title: '¿Buscas el recorrido día a día?',
      text: 'Esta guía trata de cómo repartir la semana. Si lo que necesitas es la ruta concreta de cada jornada por el centro, Belém o Sintra, está en los itinerarios.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Siete días en Lisboa no son tres días repetidos dos veces y pico. Es una cantidad de tiempo distinta, y el error más común es tratarla como si fuera la misma lista de monumentos con más huecos: se acaba lo imprescindible el jueves y quedan tres días mirando el mapa sin saber qué queda.' },
      { tipo: 'parrafo', texto: 'Por eso esta guía no es otra línea de tiempo con horas fijas. Lo que ves cada día ya está resuelto en las guías de 1, 2 y 3 días y en los artículos de cada barrio, y no tiene sentido volver a contarlo aquí. Lo que no está resuelto en ninguna parte, y es justo lo que falla en una semana, es el reparto: en qué orden, con qué ritmo, y qué hacer con los días que sobran.' },

      { tipo: 'subtitulo', texto: 'Qué cambia de verdad cuando tienes siete días' },
      { tipo: 'parrafo', texto: 'Lo primero que cambia no es cuánto ves sino a qué velocidad. Con dos o tres días vas encadenando: sales temprano, comes rápido, aprovechas hasta el atardecer. Con siete eso no se sostiene físicamente, y tampoco hace falta. Lisboa es una ciudad de cuestas y adoquín, y una semana a ese ritmo termina con las piernas destrozadas el cuarto día.' },
      { tipo: 'parrafo', texto: 'Lo segundo es que dejas de depender del tiempo que haga. En un fin de semana, dos días de lluvia te arruinan el viaje. En una semana la lluvia es un inconveniente: mueves el mirador al jueves y adelantas el museo. Esa flexibilidad es la ventaja real de tener siete días, y sólo la aprovechas si no cierras el plan entero de antemano.' },
      { tipo: 'parrafo', texto: 'Y lo tercero: con una semana entras en una segunda capa de la ciudad que en tres días no existe. Barrios sin monumento, mercados de barrio, la otra orilla del Tajo, un día entero de playa. Nada de eso es imprescindible, y por eso mismo no aparece en las guías cortas. En una semana es justamente lo que la salva de hacerse larga.' },

      { tipo: 'subtitulo', texto: 'La estructura que funciona: tres bloques' },
      { tipo: 'parrafo', texto: 'La forma más limpia de repartir siete días no es día por día sino por bloques, porque así puedes reordenar por el tiempo que haga sin desmontar nada.' },

      { tipo: 'subseccion', texto: 'Bloque 1: la ciudad, tres días' },
      { tipo: 'parrafo', texto: 'El centro histórico, Belém y los miradores. Son los tres días que ya están resueltos: el itinerario de 3 días cubre exactamente esto y con un orden que funciona. No hace falta reinventarlo, y conviene ponerlo al principio por una razón práctica: es la parte que no quieres dejar dependiendo del pronóstico de la última tarde.' },
      { tipo: 'parrafo', texto: 'Una advertencia de reparto que se ve poco: no metas Alfama, el castillo y el tranvía 28 el mismo día que Belém. Son las dos zonas que más cansan y están en extremos opuestos. Repartidas dan dos días cómodos; juntas dan un día imposible y otro vacío.' },

      { tipo: 'subseccion', texto: 'Bloque 2: las escapadas, uno o dos días' },
      { tipo: 'parrafo', texto: 'Sintra y la costa. Aquí está la decisión más importante de toda la semana, y la trato aparte más abajo porque tiene trampa: la tentación es meter tres escapadas y acabas conociendo los trenes de cercanías mejor que Lisboa.' },

      { tipo: 'subseccion', texto: 'Bloque 3: los días que ninguna guía corta cubre' },
      { tipo: 'parrafo', texto: 'Los dos o tres días restantes son los que nadie te planifica, y son los que deciden si la semana se te hace larga o se te queda corta. Barrios sin lista de monumentos, el Parque das Nações, la otra orilla, mercados, y —esto va en serio— un día sin plan. Lo desarrollo más abajo.' },

      { tipo: 'subtitulo', texto: 'Un reparto que funciona' },
      { tipo: 'parrafo', texto: 'Con esos tres bloques, el reparto que mejor aguanta imprevistos es este. No es un horario: es un orden.' },
      { tipo: 'lista', items: [
        'Días 1 y 2: el centro histórico. Alfama, el castillo, la Baixa, el Chiado y los miradores, repartidos en dos jornadas y no en una.',
        'Día 3: Belém y el río. Es zona llana, así que va bien después de dos días de cuestas.',
        'Día 4: Sintra, el día completo. Sale temprano y vuelve tarde; no le encajes nada más.',
        'Día 5: día de barrio y de calma. El contrapeso obligatorio después de Sintra.',
        'Día 6: la costa o el Parque das Nações, según el tiempo que haga.',
        'Día 7: lo que quedó pendiente, mercado y despedida. Deliberadamente sin cerrar.',
      ] },
      { tipo: 'parrafo', texto: 'La regla que sostiene todo esto es simple: nunca dos días exigentes seguidos. Sintra el día 4 y la costa el día 5 se puede hacer, pero llegas al día 6 sin ganas de ver nada, y eso es peor que haberte saltado una de las dos.' },
      { tipo: 'enlace', texto: 'El detalle de qué ver cada día en el centro y en Belém está en los itinerarios, con el orden y los tiempos ya resueltos.', href: '/itinerarios', label: 'Itinerarios de 1, 2 y 3 días' },

      { tipo: 'subtitulo', texto: 'Las escapadas: cuántas caben y cuál elegir' },
      { tipo: 'parrafo', texto: 'En una semana caben dos escapadas cómodas. Tres es posible y es el error clásico: cada escapada se lleva el día entero contando los trayectos, y con tres te quedan cuatro días de Lisboa, que es menos de lo que tendrías en un viaje corto.' },

      { tipo: 'subseccion', texto: 'Sintra: la única que es obligatoria' },
      { tipo: 'parrafo', texto: 'Si sólo haces una, es esta. Se llega en tren desde la estación de Rossio y es un día completo, no una mañana: los palacios están repartidos por la sierra, se sube a ellos en autobús o andando, y entre uno y otro se va el tiempo. La recomendación que más cambia el día es ir a dos palacios sin prisa en vez de a tres corriendo.' },
      { tipo: 'parrafo', texto: 'Dos cosas conviene mirar antes de salir: el horario del tren del día concreto y si las entradas a los palacios se pueden reservar con antelación, porque en temporada alta la cola es la diferencia entre ver dos sitios o uno.' },
      { tipo: 'enlace', texto: 'El orden de visita, cómo moverse por la sierra y qué palacios elegir están en la guía de Sintra.', href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },

      { tipo: 'subseccion', texto: 'La costa: Cascais y el Atlántico' },
      { tipo: 'parrafo', texto: 'La segunda escapada natural es la costa, en tren desde Cais do Sodré. Cascais es un pueblo costero que se recorre andando, con playas urbanas pequeñas y un centro peatonal, y funciona igual de bien como plan de medio día que como día entero si sigues hasta las playas abiertas al Atlántico.' },
      { tipo: 'parrafo', texto: 'Esas playas de fuera son otra cosa que las urbanas: viento casi constante, olas grandes y ambiente de surf. Son mejores para pasear y mirar el mar que para bañarse tranquilo, y el viento es real incluso en verano, así que conviene llevar algo de abrigo aunque haga sol.' },
      { tipo: 'enlace', texto: 'Qué ver en Cascais y qué playas hay cerca de Lisboa, con cómo llegar a cada una.', href: '/blog/que-ver-cascais-desde-lisboa', label: 'Qué ver en Cascais desde Lisboa' },

      { tipo: 'subseccion', texto: 'La escapada corta: cruzar el Tajo' },
      { tipo: 'parrafo', texto: 'Y hay una tercera que no cuenta como día completo, y por eso cabe: cruzar a la otra orilla en barco desde Cais do Sodré. Es transporte público normal, se tarda poco, y desde Cacilhas se ve Lisboa entera subiendo por las colinas y de frente. Es media tarde, no una jornada, y encaja bien en un día de barrio.' },

      { tipo: 'subtitulo', texto: 'Lo que sólo cabe en una semana' },
      { tipo: 'parrafo', texto: 'Esta es la parte que justifica los siete días. Nada de esto entra en un viaje de tres, y todo esto es lo que hace que una semana no se haga larga.' },

      { tipo: 'subseccion', texto: 'El Parque das Nações' },
      { tipo: 'parrafo', texto: 'Es la Lisboa moderna, al noreste, y se llega en metro. No se parece en nada al resto de la ciudad: es llano, ordenado, junto al río, con un paseo largo para caminar sin cuestas. Además está el Oceanário, que es de los pocos planes de interior que aguantan una tarde entera y funciona igual de bien con lluvia. Como día completo se queda corto; como medio día combinado con otra cosa es perfecto.' },
      { tipo: 'enlace', texto: 'La ficha del Oceanário, con lo que hay que saber antes de ir.', href: '/actividades/oceanario-lisboa', label: 'Oceanário de Lisboa' },

      { tipo: 'subseccion', texto: 'Los barrios sin monumento' },
      { tipo: 'parrafo', texto: 'Con tres días vas a los barrios que tienen algo dentro. Con siete puedes ir a los que no tienen nada que visitar y son justamente los que más se parecen a vivir allí: Mouraria, Graça, Príncipe Real, Estrela. Se recorren sin lista, sin entrada y sin horario, y son las mañanas que la gente recuerda después.' },
      { tipo: 'enlace', texto: 'Qué define a cada barrio y cuándo conviene ir a cada uno.', href: '/blog/barrios-imprescindibles', label: 'Los barrios de Lisboa' },

      { tipo: 'subseccion', texto: 'Los mercados, y no sólo el conocido' },
      { tipo: 'parrafo', texto: 'El mercado grande del centro es parada obligada en cualquier viaje, pero en una semana da tiempo a los otros: los mercados de barrio, donde se compra de verdad, y el rastro al aire libre, que sólo se monta ciertos días de la semana. Ese es el tipo de detalle que conviene comprobar el día antes, porque si vas el día que no toca no hay nada que ver.' },
      { tipo: 'enlace', texto: 'Los mercados de Lisboa, cuáles merecen la visita y qué se encuentra en cada uno.', href: '/blog/mejores-mercados-lisboa', label: 'Los mejores mercados de Lisboa' },

      { tipo: 'subseccion', texto: 'Un día sin plan' },
      { tipo: 'parrafo', texto: 'Suena a relleno y es lo contrario. Reservar un día entero sin nada cerrado es lo que te permite volver al sitio que te gustó, dormir hasta tarde después de una noche larga, o rescatar lo que la lluvia te tumbó el martes. En un viaje de tres días es un lujo imposible; en uno de siete es lo que evita que los últimos días sean puro trámite.' },
      { tipo: 'tip', texto: 'Deja ese día en mitad de la semana, no al final. Al final se convierte en el día de hacer la maleta y no descansa a nadie; en mitad, funciona de verdad como el respiro que hace que los tres últimos días valgan la pena.' },

      { tipo: 'subtitulo', texto: 'Los tres errores de planificar siete días' },
      { tipo: 'parrafo', texto: 'Se repiten mucho y los tres se arreglan antes de salir de casa.' },
      { tipo: 'lista', items: [
        'Agotar el centro histórico en los dos primeros días. Es la tentación natural y deja cinco días de descenso. Mejor dejar un mirador, un barrio o una tarde de Baixa para la segunda mitad.',
        'Encadenar escapadas. Dos días seguidos de tren y sierra queman la semana entera; entre una escapada y otra tiene que haber un día tranquilo en la ciudad.',
        'Cerrar los siete días de antemano. Es exactamente lo contrario de la ventaja que da tener una semana: si el plan está cerrado, la lluvia del jueves no se mueve a ninguna parte.',
      ] },

      { tipo: 'subtitulo', texto: 'Alojamiento, transporte y presupuesto para una semana' },
      { tipo: 'parrafo', texto: 'Una semana cambia dos decisiones prácticas respecto a un viaje corto. La primera es el alojamiento: en dos días la ubicación lo es todo y compensa pagar por estar en el centro; en siete pesa más dormir bien, porque las zonas más céntricas son también las más ruidosas de noche y siete noches de ruido se notan.' },
      { tipo: 'parrafo', texto: 'La segunda es el transporte. En un viaje corto se va casi todo andando y con billetes sueltos. En una semana vas a usar metro, tranvía, tren de cercanías y probablemente el barco, y ahí la tarjeta recargable y los abonos empiezan a tener sentido. Merece la pena hacer la cuenta antes en vez de ir comprando billete a billete.' },
      { tipo: 'enlace', texto: 'Qué transporte conviene en cada caso y cómo funcionan las tarjetas.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { tipo: 'nota', texto: 'En esta guía no encontrarás precios ni horarios concretos, y es a propósito: cambian, y cada guía enlazada mantiene el suyo actualizado. Antes de organizar un día alrededor de un sitio concreto —un palacio de Sintra, un museo, el tranvía— comprueba horarios, cierres y entradas en la web oficial del propio sitio o del operador. Algunos elementos de la ciudad pueden estar cerrados por obras durante temporadas largas.' },
    ],
  },
  /*
   * Reemplazo editorial de /itinerarios/lisboa-fotografia.
   *
   * El itinerario viejo eran diecisiete paradas con ajustes de cámara para
   * cada una —«ISO 100-400, f/8-11, 1/250s»— como si la luz de un martes de
   * noviembre fuese la de un sábado de julio. Eso no es información, es ruido
   * con aspecto técnico: los ajustes dependen de la luz que haya en ese
   * momento y de la cámara, y cualquier móvil los resuelve solo.
   *
   * Lo que sí se puede escribir y no caduca es la geometría: qué se ve desde
   * cada sitio, hacia dónde mira, y por tanto a qué hora le da la luz de
   * frente. Eso es lo que ordena este artículo.
   *
   * NO es otra lista de miradores. /blog/mejores-miradores-lisboa ya compara
   * diez por vistas y ambiente; aquí se habla de encuadre, dirección de luz y
   * logística, y se enlaza allí para elegir.
   *
   * Verificado contra fuente oficial el 2026-08-23: la iglesia de Santa Maria
   * de Belém y el claustro de los Jerónimos tienen accesos separados
   * (mosteirojeronimos.gov.pt / DGPC).
   */
  'donde-fotografiar-lisboa': {
    titulo: 'Dónde fotografiar Lisboa: lugares, miradores y mejores horas de luz',
    descripcion: 'Los mejores lugares para fotografiar Lisboa: miradores, tranvías, azulejos, Alfama, Belém y el Tajo, con consejos sobre la luz y el momento del día.',
    seoTitle: 'Dónde fotografiar Lisboa: mejores lugares y horas',
    metaDescription: 'Los mejores lugares para fotografiar Lisboa: miradores, tranvías, azulejos, Alfama, Belém y el Tajo, con consejos sobre luz y momento del día.',
    imagen: '/images/lisboa-originales/lisboa-baixa-rio-tejo-entardecer.webp',
    imageAlt: 'La Baixa de Lisboa y el río Tajo al caer la tarde, con la luz baja sobre los tejados',
    categoria: 'Guías',
    fecha: '23 Ago 2026',
    fechaActualizacion: 'Actualizado en agosto de 2026',
    dateModified: '2026-08-23',
    minutos: 11,
    links: [
      { href: '/blog/mejores-miradores-lisboa', label: 'Los miradores de Lisboa, comparados' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/mejor-epoca-visitar-lisboa', label: 'Cuándo visitar Lisboa' },
      { href: '/blog/sintra-desde-lisboa', label: 'Sintra desde Lisboa' },
      { href: '/itinerarios', label: 'Itinerarios de 1, 2 y 3 días' },
    ],
    fuentes: [
      { label: 'Mosteiro dos Jerónimos - preguntas frecuentes', href: 'https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo' },
      { label: 'Património Cultural - Mosteiro dos Jerónimos', href: 'https://www.patrimoniocultural.gov.pt/pt/museus-e-monumentos/dgpc/m/mosteiro-dos-jeronimos/' },
      { label: 'Carris - alteraciones de servicio', href: 'https://www.carris.pt/viaje/alteracoes-de-servico/' },
      { label: 'MAAT - planear la visita', href: 'https://www.maat.pt/en/plan-a-visit' },
    ],
    cta: {
      href: '/blog/mejores-miradores-lisboa',
      label: 'Ver la guía de miradores',
      title: '¿Buscas comparar los miradores?',
      text: 'Esta guía habla de luz y encuadre. Si lo que necesitas es decidir a cuáles subir, la comparación está en la guía de miradores.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Lisboa es una ciudad fácil de fotografiar y difícil de fotografiar bien, y la razón es la misma en los dos casos: la luz. Está construida sobre colinas orientadas al sur y al río, así que casi cualquier sitio tiene una vista, pero esa vista cambia por completo según la hora a la que llegues. El mismo mirador puede darte los tejados encendidos o un contraluz plano.' },
      { tipo: 'parrafo', texto: 'Por eso esta guía no está ordenada por sitios sino por lo que se ve y cuándo le da la luz. Aquí no vas a encontrar ajustes de cámara: dependen de la luz que haya ese día y del equipo que lleves, y cualquier móvil moderno los resuelve mejor que una tabla escrita hace meses. Lo que sí se puede saber de antemano es hacia dónde mira cada sitio.' },

      { tipo: 'subtitulo', texto: 'Qué se fotografía en cada zona' },

      { tipo: 'subseccion', texto: 'Alfama desde arriba: Santa Luzia y Portas do Sol' },
      { tipo: 'parrafo', texto: 'Es la imagen que la mayoría de la gente tiene en la cabeza cuando piensa en Lisboa: los tejados naranjas bajando en cascada hacia el Tajo, con la cúpula blanca del Panteão asomando entre ellos. Los dos miradores están pegados y dan encuadres distintos: Santa Luzia añade el emparrado y los azulejos en primer plano, y Portas do Sol es más abierto y limpio.' },
      { tipo: 'parrafo', texto: 'Miran al sureste, sobre el barrio y el río, así que funcionan de mañana: el sol sale por delante-izquierda y va iluminando los tejados de frente en lugar de recortarlos. A media mañana la luz ya cae desde arriba y aplana el relieve, que es justo lo que da carácter a esta vista.' },

      { tipo: 'subseccion', texto: 'Los tranvías y las calles empinadas' },
      { tipo: 'parrafo', texto: 'El tranvía amarillo subiendo una cuesta estrecha es el otro gran tema de Lisboa. La Rua da Bica es la más conocida —el ascensor amarillo en una calle muy inclinada, con casas a los lados—, aunque el ascensor está parado desde septiembre de 2025 y sin fecha de vuelta, así que hoy solo verás la cabina quieta. No es la única: cualquier tramo del 28 por Graça o Alfama da la misma escena con menos gente delante.' },
      { tipo: 'parrafo', texto: 'La clave aquí no es la hora de la luz sino la de la gente. A primera hora hay poca, y en una calle estrecha eso cambia la foto más que cualquier otra cosa. Y conviene dar tiempo: pasan cada pocos minutos, así que puedes componer el encuadre y esperar a que entre en cuadro en vez de disparar a la carrera.' },

      { tipo: 'subseccion', texto: 'La Baixa: simetría y perspectiva' },
      { tipo: 'parrafo', texto: 'El trazado pombalino es rectilíneo y regular, y eso es un regalo para las fotos de perspectiva: calles rectas que se cierran en un punto de fuga, fachadas de la misma altura, arcadas repetidas. La Praça do Comércio funciona por simetría —arcadas en tres lados y el río abierto en el cuarto—, y la Rua Augusta da la línea recta que termina en el arco.' },
      { tipo: 'parrafo', texto: 'Es zona llana y peatonal en buena parte, así que se recorre con calma. Al ser espacio abierto orientado al sur, a mediodía la luz es dura; los extremos del día le sientan mucho mejor.' },

      { tipo: 'subseccion', texto: 'Belém y el río' },
      { tipo: 'parrafo', texto: 'Belém es plano y está junto al agua, y ahí está su interés fotográfico: se puede trabajar con reflejos y con horizonte, que es algo que en el resto de Lisboa no tienes. La Torre de Belém está en la orilla, así que la marea cambia la foto: con marea baja queda arena delante y charcos que reflejan; con marea alta, el agua llega a la base. Ninguna de las dos es mejor, son fotos distintas, pero conviene mirar la marea antes de ir si tienes una en mente.' },
      { tipo: 'parrafo', texto: 'En los Jerónimos hay un detalle práctico que ahorra confusión: la iglesia de Santa Maria de Belém y el claustro tienen accesos separados. La iglesia sigue siendo parroquia en activo, con sus propios horarios de culto y de visita, y el claustro se visita aparte. Consultad los horarios oficiales antes de ir, sobre todo si vais a primera hora.' },
      { tipo: 'parrafo', texto: 'El MAAT, un poco más allá, es arquitectura contemporánea junto al agua y se fotografía bien desde el paseo del río. Si queréis entrar o subir a alguna parte del edificio, comprobad las condiciones de acceso en su web: cambian según la programación.' },

      { tipo: 'subseccion', texto: 'El puente y la otra orilla' },
      { tipo: 'parrafo', texto: 'El Puente 25 de Abril se fotografía mejor desde abajo, en la zona de las docas de Alcântara, donde lo tienes cerca y con el agua delante. Mira hacia el suroeste, así que es un sitio de final de tarde: primero el sol bajando detrás de la estructura y después, cuando se enciende el alumbrado y el cielo todavía conserva azul, la media hora larga que da las mejores fotos nocturnas.' },
      { tipo: 'parrafo', texto: 'Y hay un encuadre que sólo se consigue cruzando: desde la orilla sur, en Cacilhas, Lisboa entera se ve subiendo por las colinas y de frente, no a contraluz, porque miras hacia el norte. Se llega en barco desde Cais do Sodré como transporte normal.' },

      { tipo: 'subseccion', texto: 'Azulejos, fachadas y detalles' },
      { tipo: 'parrafo', texto: 'La otra Lisboa fotografiable no está en las vistas sino a un metro de distancia: fachadas enteras de azulejo, aldabas, ventanas con ropa tendida, calzada portuguesa dibujando figuras. Alfama, Mouraria y Graça son los barrios donde más se acumula, y aquí la luz plana de un día nublado funciona mejor que el sol directo, que quema los blancos del azulejo.' },
      { tipo: 'parrafo', texto: 'Una nota que no es técnica: en esos barrios vive gente. Fotografiar una calle es una cosa y fotografiar a una persona en la puerta de su casa es otra; si sale alguien en el encuadre, lo cortés es preguntar.' },
      { tipo: 'enlace', texto: 'Si te interesa la cara contemporánea de la ciudad, Olaias convierte una estación de metro en una visita de arquitectura y color que se resuelve en poco tiempo.', href: '/blog/estacion-olaias-lisboa', label: 'Ver la estación de Olaias' },

      { tipo: 'subtitulo', texto: 'Dónde fotografiar Lisboa al amanecer' },
      { tipo: 'parrafo', texto: 'A primera hora la ciudad está vacía, la luz entra de lado y las cuestas se llenan de sombras largas. Los sitios que mejor aprovechan ese momento son los que miran al este y al sur: Santa Luzia y Portas do Sol sobre Alfama, la Praça do Comércio abierta al río, y Belém, donde el sol sale a lo largo del agua.' },
      { tipo: 'parrafo', texto: 'La hora exacta cambia varias horas entre invierno y verano, así que no tiene sentido dar un número: mirad la hora de amanecer del día concreto y contad con estar allí un rato antes. En verano madrugar de verdad; en invierno es un plan mucho más llevadero.' },

      { tipo: 'subtitulo', texto: 'Dónde fotografiar al atardecer y en la hora azul' },
      { tipo: 'parrafo', texto: 'Al final del día conviene estar en algo que mire al oeste o al suroeste. La Senhora do Monte, que es de los puntos más altos, y Santa Catarina, sobre el río, son los dos clásicos; las docas de Alcântara si lo que queréis es el puente.' },
      { tipo: 'parrafo', texto: 'Y el consejo que más cambia el resultado: no os vayáis cuando se pone el sol. Los veinte o treinta minutos siguientes, cuando el alumbrado ya está encendido y el cielo aún tiene azul en vez de negro, son los que dan las fotos nocturnas con color. Casi todo el mundo recoge justo antes de que empiece lo bueno.' },
      { tipo: 'enlace', texto: 'Si lo que necesitáis es decidir a qué miradores subir y cuáles saltaros, la comparación está en su propia guía.', href: '/blog/mejores-miradores-lisboa', label: 'Los miradores de Lisboa, comparados' },

      { tipo: 'subtitulo', texto: 'Lisboa de noche' },
      { tipo: 'parrafo', texto: 'De noche la ciudad cambia de tema: se acaban las panorámicas y empiezan las calles. Alfama con los faroles encendidos, la Baixa con los escaparates iluminados y el arco al fondo, el puente desde el agua. Es cuando la ciudad está más tranquila y cuando las calles estrechas se ven mejor, porque la luz artificial rellena lo que de día queda en sombra dura.' },
      { tipo: 'parrafo', texto: 'Dos avisos prácticos, sin dramatismo: la calzada portuguesa mojada resbala bastante, y en una cuesta con la cámara en la mano eso importa. Y si vais con equipo, en Lisboa aplica lo de cualquier ciudad grande: no dejarlo desatendido y no llamar la atención en zonas vacías.' },

      { tipo: 'subtitulo', texto: 'Fotografiar tranvías sin estorbar' },
      { tipo: 'parrafo', texto: 'Es la parte que se ve mal y conviene decir. El 28 y el 12 son transporte público en calles muy estrechas: la gente que va dentro va a trabajar, y el conductor no puede esquivar a nadie porque va sobre raíles.' },
      { tipo: 'lista', items: [
        'No te pongas sobre la vía para encuadrar. El tranvía no puede apartarse y en una cuesta tarda en frenar.',
        'Dispara desde la acera o desde un portal, no desde el medio de la calzada.',
        'En las calles del 28 también pasan coches, y muchas no tienen acera a los dos lados.',
        'Si estás esperando a que pase, deja libre el paso de los vecinos: en Bica y Alfama la calle es también su portal.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué llevar y qué no hace falta' },
      { tipo: 'parrafo', texto: 'Lo que de verdad cambia el día no es el equipo, es el calzado: son cuestas y adoquín pulido, y vas a andar mucho más de lo que calculas. Después, una batería de repuesto o un cargador portátil, porque un día de fotos en la calle se lleva la batería del móvil por delante.' },
      { tipo: 'parrafo', texto: 'Si lleváis cámara, un trípode ligero sirve para la hora azul, pero pensad dónde vais a usarlo: en un mirador lleno a la hora del atardecer estorba y no siempre hay sitio. Y no hace falta un catálogo de objetivos: con un angular moderado y algo de zoom se cubre casi todo lo que hay en esta guía.' },
      { tipo: 'nota', texto: 'Los horarios y las condiciones de acceso de monumentos y museos cambian, y algunos elementos —como el Elevador de Santa Justa— pueden estar cerrados por obras durante temporadas largas. Antes de organizar una salida alrededor de un sitio concreto, comprobad su estado en la web oficial del propio monumento o del operador.' },

      { tipo: 'subtitulo', texto: 'Cómo agrupar los sitios por zonas' },
      { tipo: 'parrafo', texto: 'El error que más tiempo cuesta es cruzar Lisboa de punta a punta persiguiendo una luz. La ciudad se deja agrupar bien en tres bloques, y cada uno tiene su momento:' },
      { tipo: 'lista', items: [
        'Colina de Alfama y Graça —Santa Luzia, Portas do Sol, Senhora do Monte, calles y azulejos—: mañana para las vistas, y vuelta de noche si os apetece el barrio iluminado.',
        'Baixa, Chiado y Bica —perspectivas, arcadas, tranvías—: cualquier hora menos el mediodía, y muy buena de noche.',
        'Belém y el río hacia el oeste —Torre, Jerónimos, MAAT, docas y puente—: primera hora para Belém, final de tarde para el puente. Es la zona más llana de las tres.',
      ] },
      { tipo: 'parrafo', texto: 'Con eso, un día da para dos bloques sin correr. Tres es posible, pero acabaréis viendo Lisboa por la pantalla.' },
      { tipo: 'enlace', texto: 'Para encadenar las zonas sin perder tiempo en trayectos, conviene tener claro qué transporte toca en cada caso.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
    ],
  },
  /*
   * Reemplazo editorial de /itinerarios/lisboa-familiar.
   *
   * El itinerario viejo eran trece paradas repartidas en cuatro días con horas
   * fijas, y cada una traía su precio: 25€ el Oceanário, 24€ el zoo, 6€ el
   * teleférico, 16€ KidZania, packs de familia al euro. Ninguno con fuente ni
   * fecha. Una familia no sigue un horario así, y un precio de hace meses hace
   * más daño que no dar ninguno.
   *
   * Lo que sí necesita quien viaja con niños es otra cosa: qué es cómodo, qué
   * cansa, cómo se mueve un carrito por una ciudad de cuestas, y qué hacer
   * cuando llueve. Eso es lo que responde este artículo.
   *
   * Datos operativos verificados contra fuente oficial el 2026-08-23:
   * oceanario.pt (horario, entrada por franja, gratuidad hasta 2 años),
   * metrolisboa.pt (47 de 56 estaciones con accesibilidad plena),
   * pavconhecimento.pt (horarios y días de cierre reales).
   */
  'lisboa-con-ninos': {
    titulo: 'Lisboa con niños: qué hacer y cómo organizar el viaje en familia',
    descripcion: 'Qué hacer en Lisboa con niños: Oceanário, Parque das Nações, parques, transporte, carrito, planes de lluvia y consejos para organizar los días sin agotar a nadie.',
    seoTitle: 'Lisboa con niños: qué hacer en familia',
    metaDescription: 'Qué hacer en Lisboa con niños: Oceanário, barrios, parques, transporte, planes para días de lluvia y consejos para moverse en familia.',
    imagen: '/images/actividades/jardim-da-estrela-coreto.webp',
    imageAlt: 'El coreto del Jardim da Estrela rodeado de árboles, en Lisboa',
    categoria: 'Guías',
    fecha: '23 Ago 2026',
    fechaActualizacion: 'Actualizado en agosto de 2026',
    dateModified: '2026-08-23',
    minutos: 11,
    links: [
      { href: '/actividades/oceanario-lisboa', label: 'La ficha del Oceanário de Lisboa' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/que-hacer-gratis-en-lisboa', label: 'Qué hacer en Lisboa sin gastar' },
      { href: '/blog/playas-cerca-lisboa', label: 'Playas cerca de Lisboa' },
      { href: '/itinerarios', label: 'Itinerarios de 1, 2 y 3 días' },
    ],
    fuentes: [
      { label: 'Oceanário de Lisboa - planear la visita', href: 'https://oceanario.pt/en/plan-your-visit/' },
      { label: 'Metropolitano de Lisboa - cómo utilizar el metro', href: 'https://www.metrolisboa.pt/viajar/como-utilizar-o-metro/' },
      { label: 'Pavilhão do Conhecimento - información general', href: 'https://www.pavconhecimento.pt/visite-nos/informacoes-gerais/' },
      { label: 'Carris - tarifas y títulos de transporte', href: 'https://www.carris.pt/compre/tarifario/' },
    ],
    cta: {
      href: '/itinerarios/lisboa-1-dia-lo-esencial',
      label: 'Ver el itinerario de 1 día',
      title: '¿Vais poco tiempo?',
      text: 'La guía de un día trae el recorrido cerrado por horas. Con niños suele funcionar mejor tomarla como referencia y recortarla a la mitad.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Lisboa con niños tiene una ventaja y un inconveniente, y conviene saber los dos antes de reservar. La ventaja es que hay agua por todas partes —el río, el acuario, las playas a media hora en tren— y parques con zona de juegos en casi todos los barrios. El inconveniente son las cuestas: la ciudad está construida sobre colinas, y eso que en un viaje de adultos es pintoresco, con un carrito o con un niño de cuatro años se nota en las piernas de todos.' },
      { tipo: 'parrafo', texto: 'Esta guía no es un itinerario con horas. Con niños los horarios se rompen, y planificar cuatro días minuto a minuto es la forma más rápida de acabar discutiendo en una parada de metro. Lo que hay aquí son planes que funcionan, agrupados para que elijáis según la edad, el tiempo que haga y las ganas que queden.' },

      { tipo: 'subtitulo', texto: 'Qué hacer en Lisboa con niños' },

      { tipo: 'subseccion', texto: 'Oceanário de Lisboa' },
      { tipo: 'parrafo', texto: 'Es el plan que casi nunca falla, y el único de esta lista que yo pondría en el primer puesto sin dudar. Está en el Parque das Nações, la zona que se construyó para la Expo 98: es llana, moderna y está junto al río, así que el entorno ya juega a favor antes de entrar.' },
      { tipo: 'parrafo', texto: 'Dos cosas prácticas que conviene saber para organizar el día. La entrada funciona por franja horaria, pero esa hora es sólo la de acceso: dentro no hay límite de permanencia, así que nadie os va a echar si los niños se quedan clavados delante del tanque central. Y existe un billete flexible válido para una visita en cualquier momento dentro de un periodo de siete días, que quita presión si el tiempo o las siestas se tuercen. Los menores de 2 años entran gratis y de 3 a 12 hay tarifa infantil.' },
      { tipo: 'enlace', texto: 'Precios, horarios y disponibilidad cambian: mejor mirarlos antes de ir que fiarse de una cifra escrita hace meses.', href: '/actividades/oceanario-lisboa', label: 'Ver la ficha del Oceanário' },

      { tipo: 'subseccion', texto: 'Parque das Nações y el paseo junto al río' },
      { tipo: 'parrafo', texto: 'Ya que estáis allí, el propio barrio da para media jornada sin pagar nada. El paseo junto al Tajo es completamente llano, ancho y sin escalones —de los pocos sitios de Lisboa donde un carrito rueda sin pelearse con la calzada—, y hay zonas de juegos y espacio para correr. El teleférico recorre parte de ese frente fluvial; consultad horario y tarifas en el operador antes de contar con él.' },

      { tipo: 'subseccion', texto: 'Pavilhão do Conhecimento' },
      { tipo: 'parrafo', texto: 'Museo de ciencia interactivo, también en el Parque das Nações y a pocos minutos del Oceanário. Es de los pocos sitios donde tocar las cosas es justo lo que hay que hacer, así que funciona bien con niños de edad escolar.' },
      { tipo: 'parrafo', texto: 'Un apunte, porque circula lo contrario: no cierra los lunes. Según su información oficial abre de lunes a viernes de 10:00 a 18:00 y fines de semana y festivos de 10:00 a 19:00, con última entrada media hora antes, y sólo cierra el 24, 25 y 31 de diciembre y el 1 de enero. Aun así, comprobadlo el mismo día: los horarios se revisan.' },

      { tipo: 'subseccion', texto: 'Belém con niños' },
      { tipo: 'parrafo', texto: 'Belém es la zona monumental más cómoda de la ciudad para ir en familia, y la razón es simple: es llana y tiene jardines. Se puede pasar la tarde entre el paseo del río, los jardines y los pasteles sin entrar a nada de pago, que con niños pequeños suele ser mejor plan que hacer cola para un claustro.' },
      { tipo: 'parrafo', texto: 'Si entráis a algo, elegid una cosa y no tres. Los horarios, precios y días de cierre de cada monumento los fija cada uno y cambian por temporada: miradlos en su web oficial el mismo día.' },

      { tipo: 'subseccion', texto: 'Alfama y los miradores: cuándo sí y cuándo cansa' },
      { tipo: 'parrafo', texto: 'Aquí es donde la guía se separa de las listas habituales. Alfama es preciosa y es lo más característico de Lisboa, pero es un laberinto de escaleras y calles empinadas: con un carrito es incómodo de verdad, y con niños que ya caminan puede acabar en el clásico «me duelen las piernas» a mitad de cuesta.' },
      { tipo: 'parrafo', texto: 'Mi forma de resolverlo es subir en transporte y bajar andando, nunca al revés, y elegir un mirador en vez de encadenar cuatro. Los miradores son gratis, tienen quiosco y sitio para sentarse, y a media tarde son un descanso más que una visita. Si el día ya viene cargado, esta parte es la primera que yo recortaría.' },

      { tipo: 'subseccion', texto: 'Una escapada a la playa' },
      { tipo: 'parrafo', texto: 'Es la carta que mejor funciona cuando la ciudad empieza a pesar. Desde Cais do Sodré sale la línea de tren que recorre la costa hasta Cascais, con paradas de playa por el camino, y el trayecto en sí ya entretiene porque va junto al agua casi todo el rato. Consultad horarios y tarifas en CP antes de salir.' },

      { tipo: 'subtitulo', texto: 'Lisboa con carrito de bebé' },
      { tipo: 'parrafo', texto: 'La respuesta honesta es: se puede, pero hay que elegir las zonas. La calzada portuguesa —esos adoquines pequeños— es bonita y resbala cuando llueve, y en las cuestas de Alfama, Bairro Alto o Graça un carrito es más un lastre que una ayuda. En cambio Belém, el Parque das Nações, la Baixa y los parques son llanos y cómodos.' },
      { tipo: 'parrafo', texto: 'Para el metro, el dato oficial es útil y mejor que cualquier generalización: 47 de las 56 estaciones tienen accesibilidad plena, es decir, recorrido completo con ascensor entre la calle, el vestíbulo y el andén. Son unas cinco de cada seis, no todas, así que si dependéis del ascensor conviene comprobar antes la estación concreta. El propio Metro publica el estado de líneas y ascensores en su web, porque un ascensor puede estar fuera de servicio ese día.' },
      { tipo: 'tip', texto: 'Si vais con carrito, plantead el día alrededor de una zona llana y usad el transporte para los desniveles. Ahorra más energía que cualquier otro truco.' },

      { tipo: 'subtitulo', texto: 'Cómo moverse por Lisboa con niños' },
      { tipo: 'parrafo', texto: 'El metro es lo más previsible: va bajo tierra, no depende del tráfico y la mayoría de estaciones tienen ascensor. Los autobuses cubren lo que el metro no llega. El tranvía 28 es una atracción en sí misma, pero conviene decirlo claro: va lleno buena parte del día, no siempre hay sitio para sentarse y con carrito es incómodo. Si vais a subir, mejor a primera hora o al final del día, y mejor desde una parada inicial que a mitad de recorrido.' },
      { tipo: 'parrafo', texto: 'Los barcos del Tajo son transporte público y suelen gustar más que muchas atracciones de pago: se cruza a la otra orilla por el precio de un billete normal y se ve la ciudad desde el agua.' },
      { tipo: 'enlace', texto: 'Qué operador te toca en cada trayecto, cómo se paga y qué título compensa según los días que estéis.', href: '/blog/como-moverse-por-lisboa', label: 'La guía de transporte de Lisboa' },

      { tipo: 'subtitulo', texto: 'Planes según la edad' },
      { tipo: 'parrafo', texto: 'Cada niño es un mundo y esto es orientación, no una regla. Dicho eso, hay patrones que se repiten:' },
      { tipo: 'lista', items: [
        'Bebés y niños muy pequeños: prioridad a lo llano y a lo que no exige atención sostenida. Parques, el paseo del río en el Parque das Nações, Belém, los barcos del Tajo. Un plan grande al día y el resto sin agenda.',
        'Edad escolar: es la franja que más disfruta el Oceanário y el museo de ciencia, y donde el tranvía y los miradores empiezan a tener gracia. Aguantan dos planes por día si hay una pausa larga en medio.',
        'Mayores: ya entran los barrios a pie, la historia y las escapadas de día completo. Aquí sí funciona Alfama entera, y merece la pena dejarles elegir un plan del viaje.',
      ] },

      { tipo: 'subtitulo', texto: 'Qué hacer si llueve' },
      { tipo: 'parrafo', texto: 'Llueve más de lo que la gente espera entre noviembre y marzo, y con niños el problema no es mojarse: es que la calzada mojada resbala y las cuestas se vuelven inviables. El plan de lluvia se resuelve solo si bajáis a lo llano y tiráis de interiores.' },
      { tipo: 'parrafo', texto: 'El Oceanário y el Pavilhão do Conhecimento son planes de interior que dan para horas, y están a pocos minutos uno del otro. Los mercados cubiertos y el propio metro también ayudan a pasar la mañana sin salir del todo. Los miradores, en cambio, dejadlos para una ventana seca: sin vista no compensan la subida.' },

      { tipo: 'subtitulo', texto: 'Planes gratis o baratos en familia' },
      { tipo: 'lista', items: [
        'Los parques con zona de juegos: el Jardim da Estrela y el Parque Eduardo VII son los más socorridos, y son gratis.',
        'El paseo del río en el Parque das Nações: llano, ancho y con espacio para correr.',
        'Los jardines de Belém y el paseo junto al Tajo.',
        'Los miradores: todos los que menciona esta guía son de acceso libre; sólo se paga lo que se consuma en el quiosco.',
        'Cruzar el Tajo en barco cuesta un billete de transporte, no una excursión.',
      ] },
      { tipo: 'nota', texto: 'Los precios de entradas, transporte y atracciones cambian a lo largo del año, y las tarifas infantiles y gratuidades por edad cambian con ellos. En esta guía se evitan las cifras a propósito: es mejor consultar la web oficial de cada sitio el mismo día que fiarse de un número escrito hace meses.' },

      { tipo: 'subtitulo', texto: 'Cuántos días hacen falta' },
      { tipo: 'parrafo', texto: 'Con niños, la cuenta no es la misma que en un viaje de adultos. Yo calcularía un plan grande al día y poco más: tres días dan para el Oceanário y el Parque das Nações, un día de Belém y río, y un tercero de barrio, parque y mirador sin prisa. Con cuatro entra la playa. Con dos, elegid el Oceanário y Belém y dejad el resto.' },
      { tipo: 'parrafo', texto: 'Y una cosa que se aprende viajando con niños y no aparece en las guías: el rato muerto en un parque suele recordarse más que el monumento por el que hicisteis cola.' },
      { tipo: 'enlace', texto: 'Si preferís partir de un recorrido ya montado y recortarlo, los itinerarios por días sirven de esqueleto.', href: '/itinerarios', label: 'Ver los itinerarios de 1, 2 y 3 días' },
    ],
  },
  /*
   * Reemplazo editorial de /itinerarios/lisboa-romantica.
   *
   * Aquella página era un itinerario cerrado de dos días con horas fijas —10:00
   * parque, 12:30 brunch, 21:00 cena— para un viaje que casi nadie hace así. La
   * intención de búsqueda real es «vamos a Lisboa en pareja, ¿qué merece la
   * pena?», y eso pide planes elegibles, no un horario que se rompe en la
   * primera sobremesa.
   *
   * La cena no se desarrolla aquí a propósito: /blog/restaurantes-romanticos-lisboa
   * ya cubre diez restaurantes con ese ángulo, incluido Chapitô à Mesa, que era
   * la parada de las 21:00 del itinerario viejo. Duplicarlo sería canibalizar
   * un artículo que ya posiciona.
   */
  'lisboa-en-pareja': {
    titulo: 'Lisboa en pareja: qué hacer, planes y lugares para dos',
    descripcion: 'Ideas para disfrutar Lisboa en pareja: miradores, paseos, fado, el Tajo, Belém y Sintra, con planes para distintos presupuestos y momentos del día.',
    seoTitle: 'Lisboa en pareja: qué hacer y mejores planes',
    metaDescription: 'Ideas para disfrutar Lisboa en pareja: miradores, paseos, fado, el Tajo, Belém, Sintra y planes para distintos presupuestos y momentos del día.',
    imagen: '/images/lisboa-originales/rio-tejo-por-do-sol-lisboa.webp',
    imageAlt: 'El río Tajo al atardecer desde Lisboa, con la luz baja sobre el agua',
    categoria: 'Guías',
    fecha: '23 Ago 2026',
    fechaActualizacion: 'Actualizado en agosto de 2026',
    dateModified: '2026-08-23',
    minutos: 10,
    links: [
      { href: '/actividades/crucero-atardecer-tajo', label: 'Paseo en barco al atardecer por el Tajo' },
      { href: '/blog/mejores-miradores-lisboa', label: 'Los miradores de Lisboa, uno por uno' },
      { href: '/blog/restaurantes-romanticos-lisboa', label: 'Restaurantes para una cena especial' },
      { href: '/blog/donde-escuchar-fado-autentico', label: 'Dónde escuchar fado sin acabar en un espectáculo para turistas' },
      { href: '/blog/sintra-desde-lisboa', label: 'Cómo organizar el día en Sintra' },
      { href: '/itinerarios', label: 'Itinerarios de 1, 2 y 3 días' },
    ],
    fuentes: [
      { label: 'Carris - tarifas y títulos de transporte', href: 'https://www.carris.pt/compre/tarifario/' },
      { label: 'Transtejo · Soflusa - horarios de los barcos', href: 'https://ttsl.pt/' },
      { label: 'CP - trenes urbanos de Lisboa', href: 'https://www.cp.pt/passageiros/pt/como-viajar/horarios' },
      { label: 'Parques de Sintra - visitar', href: 'https://www.parquesdesintra.pt/' },
    ],
    cta: {
      href: '/itinerarios/lisboa-2-dias-completo',
      label: 'Ver el itinerario de 2 días',
      title: '¿Prefieres un plan ya montado?',
      text: 'Si venís un fin de semana y no queréis decidir sobre la marcha, la guía de dos días trae el recorrido cerrado por jornadas.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Lisboa funciona bien en pareja por una razón poco romántica: es una ciudad que se recorre andando y que se mira desde arriba. Las cuestas obligan a parar, y cada parada suele tener una vista, un quiosco o una terraza. Eso convierte cualquier trayecto en un plan, sin que haga falta reservar nada.' },
      { tipo: 'parrafo', texto: 'Por eso esta guía no es un itinerario con horas. Es una lista de planes que funcionan de verdad, ordenados para que podáis elegir según el rato que tengáis, el dinero que queráis gastar y el tiempo que haga. Coged tres o cuatro y dejad hueco entre ellos: en Lisboa, el hueco suele ser la mejor parte.' },

      { tipo: 'subtitulo', texto: 'Qué hacer en Lisboa en pareja' },
      { tipo: 'parrafo', texto: 'Seis planes que aguantan bien la comparación. No hace falta hacerlos todos, y desde luego no en un día.' },

      { tipo: 'subseccion', texto: 'Ver el atardecer desde un mirador' },
      { tipo: 'parrafo', texto: 'Es el plan que mejor resume la ciudad y el más barato de todos. Lisboa está construida sobre colinas y casi todas tienen un mirador arriba, muchos con quiosco. La diferencia entre uno y otro no es la vista sino el ambiente: Santa Catarina es el más informal, con gente sentada en las escaleras; Graça y Senhora do Monte son más abiertos y más concurridos; Santa Luzia y Portas do Sol miran directamente a Alfama y al río.' },
      { tipo: 'parrafo', texto: 'El consejo que sí cambia la tarde: llegad con margen. La hora del atardecer varía mucho entre invierno y verano, y en los miradores con mesas el sitio se ocupa antes de que empiece lo bueno. Si llegáis y está lleno, casi siempre hay otro mirador a diez minutos andando.' },
      { tipo: 'enlace', texto: 'Si queréis elegir con criterio en vez de ir al primero que salga en el mapa, cada mirador tiene su carácter y su mejor hora.', href: '/blog/mejores-miradores-lisboa', label: 'Ver la guía de miradores' },

      { tipo: 'subseccion', texto: 'Caminar por Alfama sin una ruta fija' },
      { tipo: 'parrafo', texto: 'Alfama es de los pocos barrios donde perderse es literalmente el plan. Es un laberinto medieval de calles estrechas, escaleras y patios, y cualquier intento de seguir un recorrido cerrado acaba en una calle que no lleva a donde parecía. Bajad desde el castillo o desde Portas do Sol y dejad que la cuesta decida.' },
      { tipo: 'parrafo', texto: 'De noche cambia por completo: se vacía de grupos, se encienden los faroles y se oye fado desde las puertas abiertas. Es cuando mejor está. Llevad calzado con agarre —la calzada portuguesa está pulida y resbala— y bajad con calma.' },

      { tipo: 'subseccion', texto: 'Escuchar fado' },
      { tipo: 'parrafo', texto: 'El fado en pareja gana cuando la noche está montada alrededor de escuchar y no de cenar con música de fondo. En algunas casas de Alfama y Mouraria eso se nota: luz baja, silencio pedido durante las canciones y actuaciones repartidas en tandas. No es una regla que valga para todos los locales —el formato, los horarios y si hay cena o consumición cambian de uno a otro—, así que conviene mirar cómo funciona el sitio concreto antes de decidir.' },
      { tipo: 'parrafo', texto: 'En muchas casas conviene reservar y algunas establecen consumición mínima. Confirmad las condiciones directamente con el local antes de ir: cambian y no siempre están claras en las webs de terceros.' },
      { tipo: 'enlace', texto: 'La diferencia entre una casa de fado y un espectáculo para turistas se nota en la primera canción.', href: '/blog/donde-escuchar-fado-autentico', label: 'Dónde escuchar fado en Lisboa' },

      { tipo: 'subseccion', texto: 'Cruzar el Tajo en barco' },
      { tipo: 'parrafo', texto: 'Es el plan con mejor relación entre lo que cuesta y lo que da. Los barcos de Transtejo y Soflusa son transporte público de cercanías, no un tour: cruzan a Cacilhas, Trafaria o Montijo por el precio de un billete normal. Y desde el agua se ve algo que dentro de la ciudad no se ve: Lisboa entera subiendo por las colinas.' },
      { tipo: 'parrafo', texto: 'El de Cacilhas es de los más cortos y sale de Cais do Sodré; al otro lado hay un paseo junto al agua mirando a Lisboa. Consultad la duración y el horario de vuelta en la web del operador antes de cruzar, sobre todo si vais al final del día.' },
      { tipo: 'tip', texto: 'Sentaos en la cubierta que mira a Lisboa, no a la orilla contraria. En el trayecto de vuelta al atardecer es donde está la vista buena.' },

      { tipo: 'subseccion', texto: 'Pasar una tarde en Belém' },
      { tipo: 'parrafo', texto: 'Belém es plano, está junto al río y se recorre sin cuestas, que después de dos días de colinas se agradece más de lo que parece. Los jardines junto al agua, el paseo hasta la Torre y los bancos frente al Tajo dan para una tarde entera sin entrar en ningún sitio de pago.' },
      { tipo: 'parrafo', texto: 'Si queréis entrar a algo, el claustro de los Jerónimos es lo que justifica la visita —la iglesia se visita aparte y tiene sus propias condiciones—. Consultad precios y horarios en la web oficial del monumento el mismo día: cambian por temporada y hay días de acceso distinto.' },

      { tipo: 'subseccion', texto: 'Ir a Sintra por el día' },
      { tipo: 'parrafo', texto: 'Sintra es la escapada obvia y merece la pena, pero conviene decidirlo con los ojos abiertos: es un día completo, no una mañana. El tren desde Rossio tarda unos cuarenta minutos y los palacios están repartidos por la montaña, así que hay que sumar el autobús o la subida a pie.' },
      { tipo: 'parrafo', texto: 'En pareja, el error habitual es intentar tres palacios. Con dos vais sobrados y volvéis con ganas en lugar de agotados. Si entra el Palacio da Pena, conviene reservar con antelación: el acceso al interior funciona con fecha y hora, y esa hora es la de entrada al palacio, no al parque. Desde la entrada del parque hasta el palacio hay un tramo que se recorre andando, así que organizad el resto del día alrededor de esa franja.' },
      { tipo: 'enlace', texto: 'Cómo montar el día sin que se convierta en una carrera entre autobuses.', href: '/blog/sintra-desde-lisboa', label: 'Guía de Sintra desde Lisboa' },

      { tipo: 'subtitulo', texto: 'Planes según el momento del día' },
      { tipo: 'parrafo', texto: 'Lisboa cambia mucho de carácter según la hora. Esto es lo que suele funcionar mejor en cada tramo.' },
      { tipo: 'lista', items: [
        'Mañana: los miradores están casi vacíos y la luz entra de lado sobre los tejados. Es la mejor hora para Santa Luzia y para Alfama, antes de que lleguen los grupos.',
        'Mediodía: los parques. El Jardim da Estrela y el Jardim do Príncipe Real dan sombra, bancos y un quiosco, y son plano puro después de una mañana de cuestas.',
        'Tarde: el río. Belém, el paseo de Cais do Sodré o cruzar a la otra orilla. Todo llano y con agua delante.',
        'Atardecer: un mirador con quiosco, llegando con margen. O el barco de vuelta, que da la misma luz desde el agua.',
        'Noche: Alfama a pie y, si os apetece, una casa de fado. El barrio de noche es otro barrio.',
      ] },

      { tipo: 'subtitulo', texto: 'Planes baratos o gratis para dos' },
      { tipo: 'parrafo', texto: 'Buena parte de lo mejor de Lisboa no se paga. Estos planes cuestan poco o nada y no son el plan B de nadie.' },
      { tipo: 'lista', items: [
        'Los miradores públicos que menciona esta guía son de acceso libre. Si hay quiosco o terraza, sólo pagáis lo que consumáis.',
        'Alfama, Mouraria, Graça y Príncipe Real se recorren andando y no se entra a ningún sitio.',
        'Cruzar el Tajo cuesta un billete de transporte, no una excursión.',
        'Los jardines de Belém, el paseo del río y las escaleras del Carmo son gratuitos.',
        'Muchos museos municipales tienen días o franjas de acceso reducido. Conviene mirarlo en su web antes de ir, porque las condiciones cambian.',
      ] },
      { tipo: 'nota', texto: 'Los precios de transporte, entradas y monumentos cambian a lo largo del año. En esta guía se evitan las cifras concretas a propósito: es mejor consultar la web oficial de cada operador o monumento el mismo día que fiarse de un número escrito hace meses.' },

      { tipo: 'subtitulo', texto: 'Lisboa en pareja si llueve' },
      { tipo: 'parrafo', texto: 'Llueve más de lo que la gente espera, sobre todo entre noviembre y marzo, y el problema no es el agua sino el suelo: la calzada portuguesa mojada resbala mucho, y las cuestas de Alfama y Bairro Alto se vuelven incómodas.' },
      { tipo: 'parrafo', texto: 'El plan que mejor aguanta la lluvia es cambiar de altura: bajar a la Baixa, que es llana, y tirar de interiores. Cafés históricos, librerías, mercados cubiertos, museos. El tranvía y el barco siguen funcionando y son de las pocas formas de seguir viendo la ciudad sin mojarse. Dejad los miradores para una ventana seca: sin vista, no valen el paseo.' },

      { tipo: 'subtitulo', texto: 'Dónde cenar' },
      { tipo: 'parrafo', texto: 'La cena da para un artículo entero, y lo tiene. En lugar de repetir aquí media docena de nombres, la lista larga está en la guía de restaurantes: terrazas con vistas al río, sitios pequeños de cuatro mesas y opciones para una ocasión concreta, con lo que conviene saber de cada uno.' },
      { tipo: 'parrafo', texto: 'Lo único que añado aquí es lo práctico: en Lisboa se cena tarde, los sitios pequeños se llenan y la reserva marca la diferencia entre sentarse y dar vueltas. Y si la idea es cenar con vistas, mirad primero a qué hora se pone el sol, porque la mesa buena se pide por la vista y no por la comida.' },
      { tipo: 'enlace', texto: 'La lista completa, con lo que hace especial a cada sitio.', href: '/blog/restaurantes-romanticos-lisboa', label: 'Restaurantes para una cena especial en Lisboa' },

      { tipo: 'subtitulo', texto: 'Cuántos días hacen falta' },
      { tipo: 'parrafo', texto: 'Con dos días completos se ve Lisboa sin prisa: un día de casco histórico y miradores, otro de Belém y río. Con tres, entra Sintra sin sacrificar la ciudad. Con uno, elegid una colina y el atardecer, y dejad Belém para otro viaje.' },
      { tipo: 'enlace', texto: 'Si preferís un recorrido ya montado por jornadas en vez de decidir sobre la marcha.', href: '/itinerarios', label: 'Ver los itinerarios de 1, 2 y 3 días' },
    ],
  },
  'mejores-apps-lisboa': {
    titulo: 'Mejores apps para Lisboa: transporte, mapas y pagos',
    descripcion: 'Aplicaciones útiles para viajar por Lisboa: transporte público, mapas, pagos y reservas, con especial atención a las apps que realmente ayudan a moverse.',
    seoTitle: 'Mejores apps para Lisboa: transporte, mapas y pagos',
    metaDescription: 'Mejores apps para Lisboa: Citymapper, mapas, transporte público, pagos y reservas. Qué instalar antes del viaje y qué aplicaciones puedes ahorrarte.',
    imagen: '/images/turista-tranvia-28.jpg',
    imageAlt: 'Viajera consultando el móvil en una calle de Lisboa mientras pasa un tranvía',
    categoria: 'Consejos',
    fecha: '14 Ago 2026',
    fechaActualizacion: 'Actualizado en septiembre de 2026',
    dateModified: '2026-09-21',
    minutos: 9,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'La guía completa para moverte por Lisboa' },
      { href: '/blog/como-pagar-en-portugal', label: 'Cómo pagar en Portugal sin comisiones' },
      { href: '/blog/lisboa-card-vale-la-pena', label: 'Decidir si la Lisboa Card compensa' },
      { href: '/blog/mejores-apps-lisboa', label: 'Las apps que de verdad sirven aquí' },
      { href: '/itinerarios', label: 'Explorar los itinerarios gratuitos' },
    ],
    fuentes: [
      { label: 'Carris - alteraciones de servicio', href: 'https://www.carris.pt/viaje/alteracoes-de-servico/' },
      { label: 'Metropolitano de Lisboa - comprar', href: 'https://www.metrolisboa.pt/comprar/' },
      { label: 'Citymapper - Lisboa', href: 'https://citymapper.com/lisboa' },
      { label: 'CP - trenes urbanos de Lisboa', href: 'https://www.cp.pt/info/en/lisbon' },
    ],
    cta: {
      href: '/itinerarios/lisboa-1-dia-lo-esencial',
      label: 'Abrir el itinerario de 1 día',
      title: 'Ya tienes el móvil listo',
      text: 'Ahora te falta el plan. Empieza por la guía gratuita de Lisboa en un día.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Casi todas las listas de aplicaciones para Lisboa son la misma lista genérica de viaje: mapas, un traductor, un banco digital. Sirven para cualquier ciudad y por eso no resuelven ninguna. Esta va al revés: parte de lo que se hace mal en Lisboa —pagar el transporte, entender qué operador te corresponde, quedarte sin datos en una cuesta de Alfama— y dice qué aplicación lo arregla.' },
      { tipo: 'parrafo', texto: 'Son pocas a propósito. Instalar quince aplicaciones antes de un viaje de cuatro días es una forma elegante de no usar ninguna. Con cuatro o cinco vas sobrado.' },

      { tipo: 'subtitulo', texto: 'Para el transporte: una que las une y dos oficiales' },
      { tipo: 'parrafo', texto: 'El problema de Lisboa no es que falte transporte, es que hay muchos operadores distintos y ninguno cubre la ciudad entero. Metro, Carris para buses y tranvías, CP y Fertagus para los trenes, Transtejo y Soflusa para los barcos del Tajo, Metro Sul do Tejo al otro lado. Saber cuál te toca en cada trayecto es la mitad del trabajo.' },
      { tipo: 'parrafo', texto: 'Citymapper es la que resuelve eso. Integra todos esos operadores y te da la ruta completa sin que tengas que saber de antemano cuál usar. Es la que más recomiendo instalar si solo vas a instalar una.' },
      { tipo: 'parrafo', texto: 'Aparte están las oficiales, que tienen sentido si vas a estar más de unos días. Carris tiene la suya para ver dónde está el bus o el tranvía en tiempo real, que es la diferencia entre esperar sabiendo cuánto falta y esperar a ciegas. Y la aplicación navegante sirve para cargar la tarjeta y consultar el saldo sin buscar una máquina.' },
      { tipo: 'tip', texto: 'Si solo vas a estar dos o tres días, con Citymapper y Google Maps es suficiente. Las oficiales compensan cuando ya te mueves como un residente y quieres el dato exacto.' },

      { tipo: 'subtitulo', texto: 'Google Maps, pero descargando el mapa antes de salir' },
      { tipo: 'parrafo', texto: 'Google Maps no necesita presentación, pero sí una advertencia concreta para Lisboa: descarga el mapa sin conexión antes de viajar. En Alfama, Mouraria y Graça las calles son estrechas y los edificios altos, y la señal falla más de lo que esperas justo cuando estás perdido entre callejones que no siguen ninguna lógica.' },
      { tipo: 'parrafo', texto: 'Con el mapa descargado el GPS sigue funcionando sin datos. Es de las pocas preparaciones de cinco minutos que de verdad cambian un día de viaje.' },

      { tipo: 'subtitulo', texto: 'Bolt y Uber, y la que ya no existe en Portugal' },
      { tipo: 'parrafo', texto: 'Para trayectos puntuales —llegar con maletas, volver tarde, salvar una subida— las dos que funcionan en Lisboa son Bolt y Uber. Suelen tener precios parecidos, así que merece la pena mirar las dos antes de pedir. La disponibilidad es buena incluso en horas punta.' },
      { tipo: 'aviso', texto: 'Free Now dejó de operar en Portugal el 3 de abril de 2023. Sigue apareciendo en muchas listas de apps para Lisboa, incluidas guías que se presentan como actualizadas. Si la instalas no te va a servir de nada aquí.' },
      { tipo: 'enlace', texto: 'Bolt también alquila patinetes eléctricos, igual que Lime. Cómo comprobar el precio antes de arrancar y dónde aparcarlos.', href: '/blog/patinetes-electricos-lisboa', label: 'Patinetes eléctricos en Lisboa' },
      { tipo: 'parrafo', texto: 'El taxi tradicional sigue existiendo y es perfectamente válido, sobre todo desde el aeropuerto, donde hay parada oficial. Lo que conviene evitar es aceptar un trayecto de alguien que se ofrece dentro de la terminal.' },

      { tipo: 'subtitulo', texto: 'Para comer: reservar y, si no te apetece salir, pedir' },
      { tipo: 'parrafo', texto: 'TheFork se usa mucho en Portugal y va bien para reservar mesa, sobre todo en restaurantes que se llenan y en horarios en los que aparecer sin reserva significa esperar de pie. Los descuentos que anuncia varían y no siempre están en los sitios que de verdad quieres, así que úsala para reservar más que para buscar chollo.' },
      { tipo: 'parrafo', texto: 'Glovo funciona en Lisboa si una noche prefieres cenar en el alojamiento. No es la experiencia por la que has venido, pero después de un día de cuestas es una opción razonable.' },

      { tipo: 'subtitulo', texto: 'Dinero: para no perder en cada pago' },
      { tipo: 'parrafo', texto: 'Portugal está en la zona euro, así que si vienes de otro país del euro esto no te afecta. Si vienes de fuera, una cuenta como Revolut o Wise te evita el cambio de divisa de tu banco, que es donde se va el dinero sin que lo veas.' },
      { tipo: 'nota', texto: 'Lo que sí te afecta venga de donde venga: cuando un datáfono te ofrezca cobrar en tu moneda en lugar de en euros, di siempre que no. Ese cambio lo aplica el terminal con su propia tasa y siempre sale peor.' },

      { tipo: 'subtitulo', texto: 'Google Translate, con una función concreta' },
      { tipo: 'parrafo', texto: 'En Lisboa se defiende mucha gente en inglés y bastante en español, así que no vas a necesitar traductor para pedir un café. Donde sí sirve es en la cámara: apuntar a una carta manuscrita en una tasca de barrio, o a un cartel de horarios, y leerlo al momento. Descarga el portugués sin conexión y funciona aunque no tengas datos.' },
      { tipo: 'parrafo', texto: 'A mí el portugués me costó un poco al llegar, pero no es tan difícil.' },

      { tipo: 'subtitulo', texto: 'Las que puedes ahorrarte' },
      { tipo: 'lista', items: [
        'Aplicaciones de audioguías genéricas: en Lisboa el contenido suele ser flojo y repetido.',
        'Conversores de moneda: Portugal usa euros y el móvil ya lo hace.',
        'Apps de una sola atracción, salvo que vayas a usar esa entrada concreta.',
        'Cualquier lista que todavía te recomiende Free Now.',
      ] },

      { tipo: 'subtitulo', texto: 'En resumen' },
      { tipo: 'parrafo', texto: 'Si tuviera que quedarme con dos: Citymapper para no pelearte con los operadores, y Google Maps con el mapa descargado para no perderte sin datos. Con eso ya vas mejor preparado que la mayoría. El resto depende de cuántos días te quedes y de si vienes de fuera de la zona euro.' },
    ],
  },
  'como-pagar-en-portugal': {
    titulo: 'Cómo pagar en Portugal en 2026: tarjeta, efectivo y cajeros',
    descripcion:
      'Guía práctica para saber cómo pagar en Portugal: uso de tarjetas, cuánto efectivo llevar, cómo funcionan los cajeros y qué revisar antes de aceptar una conversión.',
    seoTitle: 'Cómo pagar en Portugal 2026: ¿tarjeta o efectivo?',
    metaDescription:
      'Sí, se paga con tarjeta con normalidad, pero que acepten Multibanco no significa que acepten la tuya. Cuánto efectivo llevar, cajeros y euros o tu moneda.',
    imagen: '/images/lisboa-originales/esquina-baixa-pombalina-lisboa-01.webp',
    imageAlt: 'Esquina con cafés y comercios en la Baixa de Lisboa',
    categoria: 'Planificación',
    fecha: '6 Ago 2026',
    fechaActualizacion: 'Actualizado en septiembre de 2026',
    dateModified: '2026-09-21',
    minutos: 8,
    fuentes: [
      { label: 'Banco de Portugal — Comparador de comisiones bancarias', href: 'https://www.bportugal.pt/comparadorcomissoes' },
      { label: 'Banco de Portugal — Portal do Cliente Bancário', href: 'https://clientebancario.bportugal.pt/' },
      { label: 'Multibanco (SIBS) — red de cajeros de Portugal', href: 'https://www.multibanco.pt/' },
      { label: 'Banco de Portugal — aceptación de tarjetas en comercios', href: 'https://clientebancario.bportugal.pt/pt-pt/aceitacao-de-cartoes' },
    ],
    links: [
      { href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal' },
      { href: '/portugal', label: 'Guía de Portugal' },
      { href: '/planifica-tu-viaje', label: 'Planifica tu viaje a Lisboa' },
      { href: '/itinerarios', label: 'Itinerarios gratuitos de Lisboa' },
      { href: '/actividades', label: 'Actividades en Lisboa' },
    ],
    cta: {
      href: '/planifica-tu-viaje',
      label: 'Planificar mi viaje',
      title: '¿Organizamos el resto del viaje?',
      text: 'Presupuesto, días, zonas y ritmo: te ayudamos a montar un plan realista antes de reservar nada.',
    },
    contenido: [
      { tipo: 'parrafo', texto: 'Para viajar por Portugal, lleva una tarjeta y algo de efectivo en euros. Antes de consumir, comprueba que aceptan tu tarjeta: tener un terminal no significa admitir todas las marcas. Y antes de sacar dinero o aceptar una conversión, revisa los cargos. No existe una forma de pago sin comisiones garantizada para todas las tarjetas y bancos.' },
      { tipo: 'parrafo', texto: 'Esta guía es informativa y no recomienda ningún banco ni proveedor concreto. Las condiciones de cada entidad cambian con frecuencia y dependen de tu país, tu contrato y tu tipo de cuenta, así que lo único sensato es entender el mecanismo y comprobar tus propias condiciones antes de viajar. Nada de lo que leas aquí sustituye a lo que diga tu banco.' },
      { tipo: 'tip', texto: 'Revisa las condiciones de tus tarjetas unos días antes de viajar, no en el aeropuerto: comisión por sacar en cajero extranjero, comisión por pagar en comercio y límites diarios. Son tres datos que tu banco tiene publicados y que cambian bastante el gasto del viaje.' },

      { tipo: 'subtitulo', texto: '¿Cuánto efectivo conviene llevar?' },
      { tipo: 'parrafo', texto: 'Menos del que la gente imagina, pero no cero. Lisboa es una ciudad donde se paga con tarjeta con total normalidad, y en la práctica puedes pasar días enteros sin tocar un billete. Dicho eso, el efectivo sigue resolviendo situaciones concretas: tascas pequeñas de barrio, mercados, algún quiosco de mirador, propinas, y esos negocios que ponen un mínimo de consumo para aceptar tarjeta.' },
      { tipo: 'parrafo', texto: 'Una forma razonable de plantearlo es llevar una cantidad pequeña para los primeros días y reponer sobre la marcha, en lugar de traer un fajo desde casa. Así evitas cambiar de golpe una cantidad grande en el peor momento y solo sacas lo que realmente vas usando.' },
      { tipo: 'nota', texto: 'Si vienes desde fuera de la zona euro, cambiar todo el presupuesto del viaje antes de salir rara vez sale a cuenta. Suele ser mejor traer algo de efectivo para llegar y decidir el resto ya sobre el terreno.' },
      { tipo: 'enlace', texto: 'Un cargo pequeño que sorprende en el súper: 10 céntimos más en algunas bebidas. Es el depósito Volta y se recupera al devolver el envase.', href: '/blog/volta-portugal-devolucion-envases', label: 'Volta: cómo recuperar los 10 céntimos' },

      { tipo: 'subtitulo', texto: 'Dónde se paga con tarjeta y dónde no' },
      { tipo: 'parrafo', texto: 'Según el Banco de Portugal, los comercios no están obligados a aceptar tarjetas y pueden elegir las marcas y los tipos que admiten. Por eso, si tu tarjeta es Visa o Mastercard, comprueba esos logotipos o pregunta antes de pedir: que un establecimiento acepte Multibanco no confirma que acepte la tuya.' },
      { tipo: 'parrafo', texto: 'La información sobre las tarjetas admitidas debe estar visible. En una tasca, un puesto de mercado o una pastelería, preguntar al llegar evita descubrir la limitación al pagar. Llevar algo de efectivo sirve como alternativa, sin necesidad de llevar todo el presupuesto encima.' },
      { tipo: 'lista', items: [
        'Tarjeta: comprueba que el comercio admite su marca y tipo antes de consumir',
        'Efectivo: lleva algo en euros para los establecimientos que no admitan tu tarjeta',
        'Cajeros y cambio: revisa los cargos del operador y las condiciones de tu banco',
        'Propinas: casi siempre en efectivo, aunque no son obligatorias',
      ]},
      { tipo: 'enlace', texto: 'Pagar el transporte requiere otra comprobación: usar una tarjeta bancaria en el Metro no equivale a llevar un billete válido para todos los operadores.', href: '/blog/como-moverse-por-lisboa', label: 'Cómo pagar y elegir el transporte en Lisboa' },

      { tipo: 'subtitulo', texto: 'Débito o crédito: qué cambia en la práctica' },
      { tipo: 'parrafo', texto: 'Para pagar en una tienda o un restaurante, la diferencia suele ser mínima. Donde sí puede notarse es en dos situaciones. La primera, al sacar efectivo: muchas entidades tratan la retirada con tarjeta de crédito como un adelanto de efectivo, con condiciones distintas y a veces con intereses desde el primer día. La segunda, en las fianzas: algunos alojamientos y alquileres de coche prefieren o exigen crédito para bloquear un importe como garantía.' },
      { tipo: 'parrafo', texto: 'Lo práctico es viajar con las dos si puedes, usar débito para el día a día y reservar la de crédito para fianzas o imprevistos. Y, sobre todo, mirar antes de salir qué cobra cada una de tus tarjetas por pagar y por sacar dinero fuera de tu país.' },

      { tipo: 'subtitulo', texto: 'Cajeros en Portugal: cómo funcionan' },
      { tipo: 'parrafo', texto: 'La mayoría de los cajeros de Portugal pertenecen a Multibanco, la red interbancaria nacional. Los reconocerás por el logotipo azul y verde y están por todas partes: calles, centros comerciales, estaciones y aeropuerto. Son los cajeros “normales” del país, no una empresa que compita por tu operación.' },
      { tipo: 'parrafo', texto: 'Junto a ellos han aparecido en zonas turísticas cajeros de operadores independientes, con marcas propias y a menudo pantallas más llamativas. Funcionan, pero sus condiciones las fija el operador, no tu banco, y suelen ser menos favorables. Si tienes las dos opciones a la vista, la red bancaria habitual es la apuesta más previsible.' },
      { tipo: 'tip', texto: 'Antes de confirmar cualquier retirada, lee la pantalla entera. El cajero debe informarte de los cargos que aplica él mismo antes de que aceptes, y ahí es donde se ve la diferencia entre uno y otro.' },

      { tipo: 'subtitulo', texto: 'Las dos comisiones que se suelen confundir' },
      { tipo: 'parrafo', texto: 'Cuando sacas dinero en el extranjero puede haber dos cargos distintos, y mezclarlos es el origen de casi todas las sorpresas.' },
      { tipo: 'lista', items: [
        'El de tu propio banco: lo que tu entidad cobra por retirar en cajeros ajenos o fuera de tu país. Aparece en tu contrato y en tu app, no en la pantalla del cajero',
        'El del operador del cajero: un cargo que aplica quien gestiona esa máquina. Se muestra en pantalla antes de confirmar y puedes cancelar la operación en ese momento',
      ]},
      { tipo: 'parrafo', texto: 'Por eso una misma retirada puede salir muy distinta según dónde la hagas: no depende solo de tu banco. Y por eso también suele salir mejor hacer pocas retiradas de importe mayor que muchas pequeñas, cuando el cargo es fijo por operación. Si tu banco cobra un porcentaje en vez de un fijo, el cálculo cambia; revisa cuál es tu caso.' },

      { tipo: 'subtitulo', texto: 'La pregunta del terminal: ¿euros o tu moneda?' },
      { tipo: 'parrafo', texto: 'Si tu tarjeta está emitida en una moneda distinta del euro, tarde o temprano el datáfono o el cajero te preguntará si quieres pagar en euros o en la moneda de tu tarjeta. Esto se llama conversión dinámica de moneda, y conviene entenderlo porque la pregunta está formulada de manera que la opción cómoda no siempre es la que te interesa.' },
      { tipo: 'parrafo', texto: 'Si eliges tu moneda, la conversión la hace el comercio o el operador del cajero, con el tipo de cambio y el margen que ellos decidan. Si eliges euros, la conversión la hace tu banco o tu red de tarjeta, con sus propias condiciones. Ninguna de las dos es automáticamente mejor en todos los casos, pero el margen que aplica el terminal suele ser menos ventajoso, así que merece la pena mirar la cifra que te ofrecen antes de aceptar en lugar de pulsar por inercia.' },
      { tipo: 'nota', texto: 'Cuando el terminal te muestra “con conversión” y “sin conversión”, te está enseñando dos precios. Tómate un segundo para compararlos: es la decisión más rentable de todo el proceso y no cuesta nada.' },

      { tipo: 'subtitulo', texto: 'Pagos sin contacto y desde el móvil' },
      { tipo: 'parrafo', texto: 'El contactless está completamente extendido en Portugal, tanto con tarjeta física como con móvil o reloj. Por encima de cierto importe te pedirán el PIN o la autenticación del teléfono, igual que en el resto de Europa.' },
      { tipo: 'parrafo', texto: 'Hay además una particularidad local que conviene conocer si vas a quedarte una temporada: MB WAY, la aplicación de pagos asociada a la red bancaria portuguesa. Se usa muchísimo entre residentes para pagar entre particulares, dividir cuentas o generar tarjetas virtuales, pero está pensada para cuentas portuguesas, así que como turista probablemente no la necesites.' },

      { tipo: 'subtitulo', texto: 'Enviar y recibir dinero' },
      { tipo: 'parrafo', texto: 'Si viajas acompañado y tenéis que repartir gastos, lo más simple suele ser una transferencia entre cuentas del mismo país o una app de pagos que ya uséis en casa. Dentro de la zona euro, las transferencias en euros entre países de la UE deben tratarse igual que una transferencia nacional en cuanto a comisiones, lo que en la práctica abarata mucho estos movimientos.' },
      { tipo: 'parrafo', texto: 'Para envíos entre monedas distintas la cosa se complica, porque además de la comisión visible está el tipo de cambio aplicado, que es donde suele ir el margen real. Compara siempre el importe que llega al destinatario, no solo la comisión anunciada: son dos cosas distintas y solo la primera te dice lo que costó de verdad.' },

      { tipo: 'subtitulo', texto: 'Cuentas multidivisa: qué son y qué no son' },
      { tipo: 'parrafo', texto: 'Cada vez más gente viaja con cuentas o tarjetas que permiten mantener saldo en varias monedas y convertir entre ellas dentro de la propia aplicación. Como concepto, resuelven un problema real: te permiten decidir cuándo conviertes en lugar de que lo decida un terminal por ti en medio de una compra.' },
      { tipo: 'parrafo', texto: 'No son magia, sin embargo. Suelen tener límites, condiciones distintas en fines de semana, tramos gratuitos y después cargos, y reglas propias para retiradas en cajero. Si estás pensando en usar una, léete sus condiciones concretas y sus límites antes del viaje, no en el aeropuerto. Y no des por hecho que lo que le funcionó a otra persona el año pasado sigue vigente.' },

      { tipo: 'subtitulo', texto: 'Cambiar moneda: dónde tener cuidado' },
      { tipo: 'parrafo', texto: 'Si necesitas cambiar efectivo, las casas de cambio de zonas muy turísticas y las de los aeropuertos son, casi siempre, el lugar más caro para hacerlo. El truco habitual es anunciar “sin comisión” y meter el margen en el tipo de cambio, de modo que la operación parece gratuita cuando no lo es.' },
      { tipo: 'lista', items: [
        'Compara el tipo que te ofrecen con el tipo de referencia del día, no con el de otra casa de cambio',
        'Pregunta cuántos euros vas a recibir exactamente, en total, antes de entregar nada',
        'Desconfía del reclamo “0 % de comisión” sin ver el tipo aplicado',
        'Evita cambiar cantidades grandes en el aeropuerto salvo que no tengas alternativa',
      ]},

      { tipo: 'subtitulo', texto: 'Antes de salir de casa' },
      { tipo: 'parrafo', texto: 'La mayor parte de los problemas se evitan con diez minutos de preparación. No se trata de encontrar el producto perfecto, sino de saber qué tienes entre manos.' },
      { tipo: 'lista', items: [
        'Mira qué cobra cada una de tus tarjetas por pagar y por sacar efectivo fuera de tu país',
        'Comprueba si tu tarjeta funciona en el extranjero y avisa a tu banco si hace falta',
        'Lleva más de un medio de pago y no los guardes todos en el mismo sitio',
        'Apunta el teléfono de bloqueo de tu banco por si pierdes una tarjeta',
        'Decide de antemano que pagarás en euros cuando el terminal te pregunte, salvo que los números digan lo contrario',
      ]},
      { tipo: 'tip', texto: 'Si vas a quedarte a vivir, el Banco de Portugal publica un comparador oficial de comisiones bancarias. Es la forma más neutral de ver qué cobra cada entidad sin fiarte de la publicidad de ninguna.' },
      { tipo: 'parrafo', texto: 'Y una última idea, quizá la más útil: las condiciones de bancos y proveedores cambian, a veces varias veces al año. Cualquier cifra concreta que leas en internet —aquí incluido— puede haber quedado desfasada. Usa esta guía para saber qué preguntar y dónde mirar, y confirma los números en la fuente oficial de tu entidad antes de decidir.' },
    ],
  },
  'donde-alojarse-en-lisboa': {
    titulo: 'Dónde alojarse en Lisboa: mejores zonas según tu viaje',
    descripcion: 'Baixa, Chiado, Alfama, Graça, Saldanha y otras zonas explicadas según comodidad, ruido, cuestas y tipo de viaje.',
    seoTitle: 'Dónde alojarse en Lisboa: mejores zonas y barrios (2026)',
    metaDescription: 'Baixa, Chiado, Alfama, Graça o Saldanha: qué zona te conviene según el viaje, el ruido, las cuestas y el transporte, y qué queda libre en cada una.',
    imagen: '/images/barrio-calle-residencial.jpg',
    imageAlt: 'Calle residencial de Lisboa con viajeros caminando entre fachadas de azulejo',
    categoria: 'Planificación',
    fecha: '23 Jul 2026',
    fechaActualizacion: 'Actualizado en septiembre de 2026',
    dateModified: '2026-09-21',
    minutos: 13,
    links: [
      { href: '/itinerarios/lisboa-3-dias-premium', label: 'Ruta de 3 días para elegir zona con criterio' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte y cuestas antes de reservar' },
      { href: '/itinerarios/lisboa-2-dias-completo', label: 'Ver la guía gratuita de Lisboa en 2 días' },
      { href: '/itinerarios', label: 'Explorar todos los itinerarios gratuitos' },
      { href: '/planifica-tu-viaje', label: 'Planificar el viaje según tus días' },
    ],
    cta: {
      href: '/itinerarios',
      label: 'Explorar los itinerarios',
      title: 'El alojamiento mejora cuando sabes tu ruta',
      text: 'Mira las guías gratuitas por días antes de reservar zona: ahorrarás trayectos y cuestas innecesarias.',
    },
    fuentes: [
      { label: 'Visit Lisboa - información para viajeros', href: 'https://www.visitlisboa.com/en/traveller-information' },
      { label: 'Aeropuerto de Lisboa - transporte público', href: 'https://www.lisbonairport.pt/en/lis/access-parking/getting-to-and-from-the-airport/public-transportation?language=en' },
      { label: 'Metro Lisboa - red y horarios', href: 'https://www.metrolisboa.pt/en/travel/timetables-and-frequency/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Elegir dónde alojarse en Lisboa no va solo de estar cerca del centro. También va de cuestas, ruido, transporte, maletas y ritmo de viaje. Una zona preciosa puede ser incómoda si llegas tarde, viajas con niños o tienes que subir escalones cada noche después de caminar todo el día.' },
      { tipo: 'subtitulo', texto: 'Cómo elegir zona sin complicarte' },
      { tipo: 'parrafo', texto: 'Para una primera visita, prioriza tres cosas: conexión con metro o tren, posibilidad de volver caminando por la noche y una ubicación que no te obligue a cruzar la ciudad para cada plan. Lisboa invita a improvisar, pero el alojamiento marca mucho más de lo que parece porque la ciudad tiene desnivel real.' },
      { tipo: 'lista', items: [
        'Si es tu primera vez, busca comodidad antes que postal perfecta.',
        'Si viajas en pareja, puedes permitirte una zona más tranquila o con más encanto.',
        'Si vas con familia, evita calles muy empinadas o barrios con mucho ruido nocturno.',
        'Si tu presupuesto es ajustado, mira zonas conectadas por metro aunque no estén en la foto clásica.',
      ] },
      { tipo: 'subtitulo', texto: 'Baixa: práctica para una primera visita' },
      { tipo: 'parrafo', texto: 'Baixa es la opción más fácil de entender. Estás cerca de Rossio, Praça do Comércio, Chiado y los accesos hacia Alfama. Para quien llega por primera vez y quiere moverse sin pensar demasiado, funciona bien. La parte menos atractiva es que algunas calles tienen mucho tránsito turístico y pueden sentirse menos residenciales.' },
      { tipo: 'enlace', texto: 'Si estás valorando esta zona, mira primero qué cubre realmente una ruta por la Baixa y cuánto caminarías desde allí.', href: '/blog/baixa-lisboa-que-ver', label: 'Qué ver en la Baixa' },
      { tipo: 'parrafo', texto: 'Es buena zona si viajas pocos días, si llegas tarde o si quieres una base cómoda para salir a caminar. Revisa, eso sí, que el alojamiento no esté justo encima de una calle muy transitada. La comodidad no compensa si no duermes bien.' },
      { tipo: 'subtitulo', texto: 'Chiado: céntrico, bonito y algo más elegante' },
      { tipo: 'parrafo', texto: 'Chiado tiene librerías, teatros, cafés, tiendas y una posición excelente entre Baixa, Bairro Alto y Cais do Sodré. Suele gustar a parejas y viajeros que quieren estar en el centro sin sentir tanto la zona de paso de Rua Augusta. También tiene cuestas, pero son manejables si eliges bien la calle.' },
      { tipo: 'parrafo', texto: 'La desventaja es que puede ser caro y que algunas calles cercanas a Bairro Alto se vuelven ruidosas por la noche. Antes de reservar, mira el mapa con calma: dos manzanas pueden cambiar completamente la experiencia.' },
      { tipo: 'subtitulo', texto: 'Alfama: mucho encanto, poca comodidad' },
      { tipo: 'parrafo', texto: 'Alfama es preciosa para pasear, escuchar fado y perderse, pero no siempre es la mejor base. Hay callejones estrechos, escaleras, accesos irregulares y alojamientos donde llegar con maleta se convierte en una pequeña prueba física. Si buscas postal y ambiente antiguo, puede ser maravillosa; si buscas eficiencia, quizá no.' },
      { tipo: 'parrafo', texto: 'La recomiendo para segundas visitas, parejas con poco equipaje o viajeros que aceptan caminar despacio. No la elegiría como primera opción para familias con carrito, personas con movilidad reducida o quien quiera volver de noche sin pensar en la subida.' },
      { tipo: 'subtitulo', texto: 'Graça: vistas y barrio, con cuestas serias' },
      { tipo: 'parrafo', texto: 'Graça tiene algunos de los miradores más conocidos y conecta con Alfama y Mouraria, pero exige piernas. Si te alojas en la parte alta, la pendiente y la forma de volver por la noche importan tanto como la vista.' },
      { tipo: 'enlace', texto: 'Antes de reservar arriba de la colina, revisa la ruta de Graça y sus desniveles principales.', href: '/blog/graca-lisboa-que-ver', label: 'Qué ver en Graça' },
      { tipo: 'parrafo', texto: 'Funciona bien para quien quiere una Lisboa menos pulida y no depende de horarios muy ajustados. Si vas a salir mucho de noche por Cais do Sodré o Bairro Alto, quizá te resulte incómoda para volver.' },
      { tipo: 'subtitulo', texto: 'Avenida da Liberdade y Marquês de Pombal' },
      { tipo: 'parrafo', texto: 'La Avenida da Liberdade y Marquês de Pombal son cómodas, bien conectadas y más ordenadas. No tienen el encanto de Alfama, pero permiten moverse con metro, taxi o a pie hacia el centro. Para hoteles de más categoría, viajes de trabajo o personas que prefieren calles amplias, son una buena apuesta.' },
      { tipo: 'parrafo', texto: 'Marquês puede sentirse menos romántico, pero es práctico. Si tu viaje combina turismo y desplazamientos fuera del centro, dormir cerca de una estación bien conectada suele ganar a dormir en una calle preciosa pero complicada.' },
      { tipo: 'subtitulo', texto: 'Bairro Alto y Príncipe Real' },
      { tipo: 'parrafo', texto: 'Bairro Alto tiene vida nocturna, bares y mucha energía. Puede ser divertido si vienes a salir, pero no es el lugar más sensato si necesitas silencio. Príncipe Real, en cambio, mantiene una mezcla más tranquila de jardines, restaurantes, tiendas pequeñas y alojamiento con más aire editorial.' },
      { tipo: 'parrafo', texto: 'Para parejas, Príncipe Real suele funcionar mejor que Bairro Alto. Para vida nocturna, Bairro Alto es cómodo si aceptas ruido. Para familias, miraría otra zona salvo que el alojamiento garantice silencio y buen acceso.' },
      { tipo: 'subtitulo', texto: 'Saldanha y Parque das Nações' },
      { tipo: 'parrafo', texto: 'Saldanha es menos turístico, pero tiene metro, avenidas amplias y una relación práctica entre precio, calma y conexión. Puede ser buena opción si no necesitas dormir en la postal clásica. Parque das Nações está más lejos del centro histórico, pero es ordenado, plano y útil para familias o eventos concretos.' },
      { tipo: 'parrafo', texto: 'No elegiría Parque das Nações para una primera visita corta centrada en Alfama, Baixa y Belém. Sí puede tener sentido si valoras comodidad, modernidad o llegas por motivos concretos a esa zona.' },
      { tipo: 'subtitulo', texto: 'Intendente y Mouraria: céntricos y con otro ritmo' },
      { tipo: 'parrafo', texto: 'Intendente y Mouraria quedan cerca del centro histórico y tienen acceso al Metro y a varias zonas que se pueden recorrer a pie. El ambiente cambia bastante de una calle a otra, así que conviene mirar la ubicación exacta del alojamiento y no decidir solo por el nombre del barrio.' },
      { tipo: 'parrafo', texto: 'Mouraria está estrechamente ligada a la historia del fado y reúne comercio, restauración y una población muy diversa. Intendente puede resultar práctico por su estación de Metro y la cercanía con Arroios, Mouraria y Baixa. No doy un precio medio de alojamiento porque cambia demasiado por fechas, tipo de propiedad y antelación.' },
      { tipo: 'lista', items: [
        'Terreno: mezcla de tramos cómodos y pendientes.',
        'Transporte: Metro en Intendente y Martim Moniz, además de buses.',
        'Puntos fuertes: cercanía al centro, transporte y mezcla de comercio local.',
        'Puntos débiles: la comodidad y el ruido cambian mucho según la calle.',
        'Mejor para: viajeros que quieren estar cerca del centro sin dormir necesariamente en Baixa o Chiado.'
      ]},
      { tipo: 'subtitulo', texto: 'Belém: monumentos y paseo junto al río' },
      { tipo: 'parrafo', texto: 'Belém está al oeste del centro histórico y concentra Jerónimos, Padrão dos Descobrimentos, museos, jardines y el paseo junto al Tajo. Es una zona fácil de disfrutar durante el día y bastante más plana que Alfama o Graça.' },
      { tipo: 'parrafo', texto: 'Como base para dormir, tiene sentido si priorizas tranquilidad, el frente ribereño o actividades en esa zona. Si tu viaje gira sobre todo alrededor de Alfama, Baixa, Chiado y la vida nocturna del centro, tendrás más desplazamientos que desde una zona céntrica.' },
      { tipo: 'lista', items: [
        'Terreno: predominantemente plano junto al río.',
        'Transporte: tranvía, autobuses y tren según el trayecto y el estado del servicio.',
        'Puntos fuertes: paseo ribereño, monumentos y ambiente más tranquilo.',
        'Puntos débiles: mayor distancia respecto a varias zonas del centro histórico.',
        'Mejor para: familias, viajeros que priorizan Belém o quien busca una base menos centrada en la vida nocturna.'
      ]},
      { tipo: 'subtitulo', texto: 'Conexión con aeropuerto y transporte' },
      { tipo: 'parrafo', texto: 'Si llegas por avión, dormir cerca de metro puede ahorrarte estrés desde el primer minuto. La línea del aeropuerto conecta con Saldanha en unos 20 minutos según la información oficial del aeropuerto, pero muchas zonas requieren transbordo o un tramo a pie. Zonas como Saldanha, Marquês de Pombal, Baixa-Chiado u Oriente pueden funcionar bien según tu ruta y equipaje; no elijas solo por distancia en kilómetros.' },
      { tipo: 'parrafo', texto: 'Para viajes cortos, una zona bien conectada vale más que una zona ligeramente más bonita. Si vas a Belém, Cascais o Sintra, mira también la conexión con Cais do Sodré o Rossio. Dormir donde cada excursión empieza con dos transbordos suele cansar más que pagar un poco más por ubicación inteligente.' },
      { tipo: 'subtitulo', texto: 'Zonas que pueden resultar incómodas' },
      { tipo: 'parrafo', texto: 'No hay una zona universalmente mala, pero sí zonas que pueden ser mala elección para ciertos viajes. Alfama y Graça pueden cansar por cuestas; Bairro Alto y Cais do Sodré pueden molestar por ruido; áreas muy alejadas del metro pueden convertir cada salida en logística. También conviene desconfiar de alojamientos que prometen centro pero están en calles empinadas o con acceso difícil.' },
      { tipo: 'parrafo', texto: 'Si viajas con personas mayores, carrito o movilidad reducida, confirma ascensor, acceso en taxi y pendiente real de la calle. Lisboa es hermosa, pero no siempre amable con quien necesita trayectos planos. Ese detalle puede cambiar completamente la percepción del viaje.' },
      { tipo: 'subtitulo', texto: 'Recomendación final según tu viaje' },
      { tipo: 'lista', items: [
        'Primera visita: Baixa, Chiado o Avenida da Liberdade.',
        'Pareja: Chiado, Príncipe Real o una Alfama bien elegida.',
        'Familia: Avenida da Liberdade, Saldanha o Parque das Nações si priorizas comodidad.',
        'Vida nocturna: Bairro Alto o Cais do Sodré, aceptando ruido.',
        'Presupuesto ajustado: Saldanha, Arroios o zonas con metro bien conectado.',
      ] },
      { tipo: 'subtitulo', texto: 'Conclusión' },
      { tipo: 'parrafo', texto: 'La mejor zona para alojarse en Lisboa no es siempre la más bonita, sino la que encaja con tu ritmo. Para pocos días, comodidad. Para una visita lenta, carácter. Para familias, accesibilidad. Antes de reservar, mira tus rutas: dormir cerca de lo que vas a hacer vale más que perseguir una foto de portada.' },
    ],
  },
  'lisboa-card-vale-la-pena': {
    titulo: 'Lisboa Card 2026: qué incluye y cuándo compensa',
    subtitulo: 'La de 24 horas cuesta 31 € por adulto. En Belém, la clave es si vas a entrar en los dos monumentos o solo en uno.',
    descripcion: 'Cómo decidir si la Lisboa Card compensa en 2026 según los monumentos que visitarás, el transporte y el ritmo real de tu viaje.',
    seoTitle: 'Lisboa Card 2026: qué incluye y si vale la pena',
    metaDescription: 'La Lisboa Card de 24 horas cuesta 31 €. Compara el precio con las entradas a los Jerónimos y la Torre de Belém, el transporte y las reservas de hora.',
    imagen: '/images/funicular-bica-turistas.jpg',
    imageAlt: 'Turistas subiendo a un funicular de Lisboa en una calle empinada',
    categoria: 'Consejos',
    fecha: '22 Jul 2026',
    fechaActualizacion: 'Actualizado el 17 de diciembre de 2026',
    dateModified: '2026-12-17',
    minutos: 11,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: '/blog/como-moverse-por-lisboa', label: 'Entender el transporte antes de decidir' },
      { href: '/itinerarios/lisboa-3-dias-premium', label: 'Ver cómo encaja en una ruta de 3 días' },
      { href: '/blog/que-hacer-gratis-en-lisboa', label: 'Alternativas gratuitas y de bajo coste' },
      { href: '/itinerarios/lisboa-2-dias-completo', label: 'Abrir la guía gratuita de Lisboa en 2 días' },
      { href: '/itinerarios', label: 'Explorar todos los itinerarios gratuitos' },
    ],
    cta: {
      href: '/itinerarios/lisboa-2-dias-completo',
      label: 'Ver la guía de 2 días',
      title: 'La tarjeta solo ayuda si tu ruta la aprovecha',
      text: 'Usa la guía gratuita de Lisboa en 2 días para ver si concentras suficientes visitas y trayectos para que la Lisboa Card tenga sentido.',
    },
    fuentes: [
      { label: 'Visit Lisboa - Lisboa Card', href: 'https://www.visitlisboa.com/en/p/lisboa-card' },
      { label: 'Tienda oficial Visit Lisboa - Lisboa Card', href: 'https://shop.visitlisboa.com/products/lisboa-card' },
      { label: 'CP - beneficios Lisboa Card', href: 'https://www.cp.pt/info/w/lisboa-card' },
      { label: 'Visit Lisboa - Torre de Belém', href: 'https://www.visitlisboa.com/en/places/torre-de-belem' },
      { label: 'Visit Lisboa - Jerónimos', href: 'https://www.visitlisboa.com/en/places/jeronimos-monastery' },
      { label: 'Museus e Monumentos de Portugal · Mosteiro dos Jerónimos', href: 'https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo' },
      { label: 'Museus e Monumentos de Portugal · Torre de Belém', href: 'https://www.museusemonumentos.pt/pt/museus-e-monumentos/torre-de-belem' },
      { label: 'Carris · precios de transporte en 2026', href: 'https://www.carris.pt/descubra/novo-tarifario-2026/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Si vas a entrar en los Jerónimos y en la Torre de Belém, las entradas de adulto por separado suman 33 €. Con la Lisboa Card de 24 horas ahorras 2 € antes de contar el transporte. Si solo vas a ver la torre desde fuera, la cuenta cambia.' },
      { tipo: 'nota', texto: 'La tienda de Turismo de Lisboa publica estas tarifas hasta el 31 de marzo de 2027. Para los Jerónimos y la Torre de Belém necesitas reservar hora después de recoger la tarjeta física. Las plazas son limitadas.' },
      { tipo: 'subtitulo', texto: 'Qué es la Lisboa Card' },
      { tipo: 'parrafo', texto: 'Es una tarjeta turística de 24, 48 o 72 horas. La tarifa infantil se aplica de 4 a 15 años y la de adulto, a partir de los 16. Empieza a contar con el primer uso. En el transporte, acerca la tarjeta al lector cada vez que subas.' },
      { tipo: 'lista', items: [
        '24 horas. Adulto 31 € y niño 21 €.',
        '48 horas. Adulto 51 € y niño 28 €.',
        '72 horas. Adulto 62 € y niño 35 €.',
        'Al comprar en línea, comprueba el importe final antes de pagar. Las cuentas de esta guía usan la tarifa publicada, sin promociones.',
      ] },
      { tipo: 'parrafo', texto: 'Si llegas por la tarde y las dos visitas son a la mañana siguiente, mira a qué hora terminarás la segunda antes de usar la tarjeta por primera vez.' },
      { tipo: 'subtitulo', texto: 'Qué suele incluir' },
      { tipo: 'parrafo', texto: 'Incluye transporte público ilimitado en las redes indicadas y entrada gratuita a más de 50 museos y atracciones. En otros lugares solo hay descuento. Mira en qué grupo está cada visita de tu lista.' },
      { tipo: 'lista', items: [
        'Metro, autobuses, tranvías, funiculares y elevadores de Carris dentro de las condiciones de la tarjeta.',
        'Trenes de CP a Sintra desde Rossio u Oriente, a Cascais desde Cais do Sodré y a Azambuja desde Santa Apolónia u Oriente. Si sigues más allá del tramo incluido, necesitas otro billete.',
        'Entrada gratuita o descuento en una selección oficial de museos, monumentos y espacios culturales.',
        'Descuentos del 10 % al 50 % en servicios y actividades participantes y del 5 % al 10 % en tiendas adheridas.',
      ] },
      { tipo: 'parrafo', texto: 'El acceso rápido solo existe en algunos lugares. En los Jerónimos y la Torre de Belém tendrás que introducir el número de la tarjeta para elegir una hora disponible.' },
      { tipo: 'subtitulo', texto: 'Cuándo puede compensar' },
      { tipo: 'parrafo', texto: 'Si tienes dos días en Lisboa y dedicas uno a los monumentos de Belém, empieza por hacer la cuenta de 24 horas. Para el segundo día, mira qué visitas de pago te quedan.' },
      { tipo: 'parrafo', texto: 'Pasar de 24 a 48 horas cuesta 20 € más por adulto. Pasar de 48 a 72 cuesta otros 11 €. Compara cada diferencia con lo que gastarías ese día en entradas y transporte.' },
      { tipo: 'parrafo', texto: 'Hay una ventaja práctica si vas a hacer varias visitas seguidas. Te ahorras comprar billetes por separado, aunque tengas que reservar algunas entradas.' },
      { tipo: 'subtitulo', texto: 'Cuándo probablemente no compensa' },
      { tipo: 'parrafo', texto: 'Para una mañana en los miradores de Graça, una comida en Alfama y un paseo junto al río, quizá tus únicos gastos de transporte sean la subida y la vuelta.' },
      { tipo: 'parrafo', texto: 'Si en Belém solo piensas entrar en los Jerónimos, la entrada normal y un billete de 24 horas Carris/Metro suman 25,25 €. Incluso añadiendo 0,50 € por una Navegante nueva, te quedan 5,25 € de margen frente a la tarjeta turística.' },
      { tipo: 'parrafo', texto: 'El tren a Sintra está incluido. Antes de dar por pagada también la visita a un palacio, busca su nombre en la lista oficial y mira si la tarjeta da entrada gratuita o un descuento.' },
      { tipo: 'subtitulo', texto: 'Ejemplo práctico: día intenso' },
      { tipo: 'parrafo', texto: 'Supón que has conseguido hora para el claustro de los Jerónimos (18 €) y la Torre de Belém (15 €). Si además ibas a comprar un billete de 24 horas Carris/Metro (7,25 €), gastarías 40,25 € por separado. La tarjeta de 31 € te ahorra 9,25 €. Si ibas a ir y volver en tranvía con zapping, haz la cuenta con esos dos viajes.' },
      { tipo: 'subtitulo', texto: 'Ejemplo práctico: viaje tranquilo' },
      { tipo: 'parrafo', texto: 'Un paseo desde Graça hasta la Baixa por Alfama no requiere entrada. Si haces dos viajes con zapping, a 1,72 € cada uno, gastarás 3,44 € de saldo. No hace falta llenar la tarde de visitas para amortizar una tarjeta.' },
      { tipo: 'subtitulo', texto: 'Comprar tarjeta o pagar por separado' },
      { tipo: 'parrafo', texto: 'Cuando una visita solo tenga descuento, apunta lo que te ahorras. Por ejemplo, si la entrada cuesta 10 € y te descuentan un 20 %, la tarjeta te ahorra 2 €, aunque tengas que pagar los otros 8 €.' },
      { tipo: 'enlace', texto: 'Si decides pagar por separado, compara únicamente las entradas que ya forman parte de tu ruta antes de reservar.', href: '/comprar-entradas', label: 'Comparar entradas y experiencias' },
      { tipo: 'subtitulo', texto: 'Cómo calcularlo en cinco minutos' },
      { tipo: 'parrafo', texto: 'Suma las entradas que quedarían cubiertas por completo, los descuentos que usarías y el transporte que pagarías por tu cuenta. Compara el resultado con el precio de la tarjeta para esas mismas horas.' },
      { tipo: 'parrafo', texto: 'Haz una segunda cuenta sin la visita que tenga el horario más difícil de encajar. Si el ahorro desaparece, comprueba la disponibilidad antes de decidir.' },
      { tipo: 'subtitulo', texto: 'Reservas, cupos y tarjeta física' },
      { tipo: 'parrafo', texto: 'La confirmación de compra sirve para recoger la tarjeta en un mostrador Ask Me Lisboa durante seis meses. Acude al menos 30 minutos antes del cierre. Guarda el correo de confirmación hasta tener la tarjeta en la mano.' },
      { tipo: 'parrafo', texto: 'El bono digital no te sirve para reservar la franja de los Jerónimos o de la Torre de Belém. Si tienes un solo día en Lisboa, cuenta también el tiempo que tardarás en recoger la tarjeta y revisa los cierres por obras.' },
      { tipo: 'subtitulo', texto: 'Errores al usar la Lisboa Card' },
      { tipo: 'lista', items: [
        'Comprar la tarjeta antes de saber qué vas a visitar.',
        'Activarla demasiado tarde o demasiado pronto sin pensar en la ventana de uso.',
        'Ir a monumentos incluidos sin comprobar si exigen reserva de franja o si tienen cupo diario.',
        'Creer que todos los descuentos equivalen a ahorro real.',
        'No revisar cierres, obras o cambios de condiciones antes de salir.',
      ] },
      { tipo: 'parrafo', texto: 'En Belém, deja margen entre la hora de entrada al monasterio y la de la torre. Además del paseo entre ambos, cuenta el tiempo que quieres pasar en el claustro.' },
      { tipo: 'subtitulo', texto: 'Alternativas gratuitas o de bajo coste' },
      { tipo: 'parrafo', texto: 'Puedes ver la fachada de los Jerónimos, pasear por los jardines de la Praça do Império y seguir junto al Tajo hasta la torre sin pagar entrada.' },
      { tipo: 'parrafo', texto: 'Si lo que necesitas es transporte, compara los billetes de un día con el saldo zapping. La tarjeta Navegante y la Lisboa Card son dos productos distintos.' },
      { tipo: 'enlace', texto: 'Aquí puedes calcular cuánto te costarían los trayectos sin comprar la tarjeta turística.', href: '/blog/tarjeta-navegante-lisboa', label: 'Qué cargar en la tarjeta Navegante' },
      { tipo: 'subtitulo', texto: 'Advertencia antes de comprar' },
      { tipo: 'parrafo', texto: 'Abre la lista de cierres en la tienda oficial y revisa los horarios de cada monumento. Si viajas un lunes, comprueba qué lugares abren antes de activar la tarjeta.' },
      { tipo: 'parrafo', texto: 'Haz la cuenta por persona. Una tarifa infantil, una entrada reducida para estudiantes o mayores o una jornada gratuita pueden cambiar el resultado incluso dentro de la misma familia.' },
      { tipo: 'subtitulo', texto: 'Conclusión' },
      { tipo: 'parrafo', texto: 'En Belém la decisión puede depender de una sola reserva. Si no consigues hora para la torre, vuelve a hacer la suma con el precio del claustro y los trayectos que vayas a hacer.' },
    ],
  },
  'como-moverse-por-lisboa': {
    titulo: 'Cómo moverse por Lisboa en 2026: metro, tranvía, bus y tren',
    subtitulo: 'Para elegir el transporte en Lisboa, mira primero dónde acaba la cuesta. Entre la Baixa y el Chiado puedes recorrer muy poca distancia y subir bastante.',
    descripcion: 'Cómo moverse por Lisboa en transporte público: Metro, tranvías, buses, trenes, billetes y alternativas según la zona y el tipo de trayecto.',
    seoTitle: 'Cómo moverse por Lisboa: qué transporte usar y cuánto cuesta',
    metaDescription: 'Metro para cruzar la ciudad, tren a Belém, Sintra y Cascais, y el billete que sale más barato: 1,90 € el sencillo, 1,72 € con zapping o 7,25 € el día.',
    imagen: '/images/turista-tranvia-28.jpg',
    imageAlt: 'Tranvía articulado moderno de la línea 15E de Carris circulando por una calle de Lisboa',
    categoria: 'Transporte',
    fecha: '21 Jul 2026',
    fechaActualizacion: 'Actualizado el 17 de diciembre de 2026',
    dateModified: '2026-12-17',
    minutos: 12,
    links: [
      { href: '/blog/como-moverse-por-portugal', label: 'Cómo moverse por Portugal entre ciudades' },
      { href: '/blog/tarjeta-navegante-lisboa', label: 'Entender la tarjeta Navegante y las tarifas 2026' },
      { href: '/blog/lisboa-card-vale-la-pena', label: 'Decidir si la Lisboa Card compensa' },
      { href: '/itinerarios/lisboa-3-dias-premium', label: 'Aplicar el transporte a una ruta de 3 días' },
      { href: '/blog/donde-alojarse-en-lisboa', label: 'Elegir alojamiento según conexiones' },
      { href: '/itinerarios/lisboa-1-dia-lo-esencial', label: 'Abrir la guía gratuita de Lisboa en 1 día' },
      { href: '/itinerarios', label: 'Explorar todos los itinerarios gratuitos' },
    ],
    cta: {
      href: '/itinerarios/lisboa-1-dia-lo-esencial',
      label: 'Abrir el itinerario de 1 día',
      title: 'Moverse bien empieza con una ruta realista',
      text: 'La guía gratuita de Lisboa en 1 día ordena los trayectos principales para que no pierdas tiempo subiendo y bajando sin sentido.',
    },
    fuentes: [
      { label: 'Metro Lisboa - comprar billetes', href: 'https://www.metrolisboa.pt/en/buy/' },
      { label: 'Metro Lisboa - tarjeta navegante ocasional', href: 'https://www.metrolisboa.pt/en/buy/viva-viagem-card/' },
      { label: 'Metro Lisboa - tarjeta bancaria contactless', href: 'https://www.metrolisboa.pt/en/ride-on-metro-lisboa-with-contactless-payment-card/' },
      { label: 'Carris - tabla de precios 2026', href: 'https://www.carris.pt/en/discover/prices-table-2026/' },
      { label: 'Carris - alteraciones de servicio', href: 'https://www.carris.pt/viaje/alteracoes-de-servico/' },
      { label: 'Carris - recorrido de la línea 15E', href: 'https://www.carris.pt/en/travel/carreiras/15e/' },
      { label: 'CP - trenes urbanos de Lisboa', href: 'https://www.cp.pt/info/en/lisbon' },
      { label: 'Aeropuerto de Lisboa - transporte público', href: 'https://www.lisbonairport.pt/en/lis/access-parking/getting-to-and-from-the-airport/public-transportation?language=en' },
      { label: 'Carris · validez de los billetes y transbordos', href: 'https://carris.pt/compre/viagens-ocasionais/' },
      { label: 'Carris · aviso del 55E de Graça del 15 al 18 de diciembre de 2026', href: 'https://www.carris.pt/viaje/alteracoes-de-servico/osdo3392026/' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Cruza la ciudad en metro y recorre a pie los barrios cercanos. Para ir a Sintra en tren, sal de Rossio. Para Cascais, de Cais do Sodré. En esa misma estación puedes elegir entre el tren a Belém y el tranvía 15E según qué quieras visitar primero.' },
      { tipo: 'nota', texto: 'Tarifas de Metro y billetes combinados comprobadas el 15 de septiembre de 2026. Consulta el operador antes del viaje, especialmente en caso de obras, huelgas, cambios de servicio o trayectos fuera de la red urbana.' },
      { tipo: 'subtitulo', texto: 'Metro: rápido para distancias claras' },
      { tipo: 'parrafo', texto: 'El metro te lleva a Oriente, Saldanha, Marquês de Pombal, Baixa-Chiado y Cais do Sodré sin depender del tráfico. Si te alojas en un barrio alto, comprueba también cuánto te queda a pie desde la salida. Con maletas o al final de un día largo, a veces compensa hacer ese tramo en taxi o con una app.' },
      { tipo: 'parrafo', texto: 'Para llegar desde el aeropuerto suele ser una opción práctica si llevas equipaje manejable y tu alojamiento queda cerca de una estación. El aeropuerto tiene estación de metro y la conexión Aeroporto-Saldanha se anuncia como unos 20 minutos, pero eso no significa que llegue directo a todas las zonas céntricas: muchas rutas necesitan transbordo.' },
      { tipo: 'enlace', texto: 'En condiciones normales, el Metro funciona de 06:30 a 01:00 todos los días. Si tu último trayecto es tarde, revisa antes la frecuencia nocturna y qué accesos siguen abiertos.', href: '/blog/metro-lisboa-guia', label: 'Horario, líneas y billetes del Metro' },
      { tipo: 'enlace', texto: 'Si estás decidiendo cómo llegar al alojamiento con maletas o a última hora, compara las opciones de llegada antes de elegir el transporte para el resto del viaje.', href: '/blog/aeropuerto-lisboa-al-centro', label: 'Del aeropuerto de Lisboa al centro: qué opción elegir' },
      { tipo: 'enlace', texto: 'Si vas hacia el Parque das Nações o vas a tomar un tren, Oriente funciona como intercambiador y también merece una mirada por su arquitectura.', href: '/blog/estacion-oriente-lisboa', label: 'Guía de la estación de Oriente' },
      { tipo: 'subtitulo', texto: 'Tranvías: icono, no siempre transporte eficiente' },
      { tipo: 'parrafo', texto: 'El 28E atraviesa las calles estrechas de Alfama y sube hacia Graça. Si te apetece hacer el recorrido, prueba a primera hora o al final de la tarde. Si tienes una entrada con hora, cuenta con que puede haber cola y que el tranvía puede llegar lleno.' },
      { tipo: 'parrafo', texto: 'Para Belém, consulta el 15E: el recorrido publicado por Carris une Praça da Figueira y Algés, pasando por Cais do Sodré y Belém. No sale de Martim Moniz. Las obras pueden modificar paradas o sustituir tramos por autobús, así que comprueba el servicio del día. No diseñes el viaje alrededor de un tranvía si te obliga a esperar demasiado.' },
      { tipo: 'enlace', texto: 'Si quieres subir al 28 como parte de la visita y no solo como transporte, revisa antes su recorrido, las paradas útiles y las horas con más demanda.', href: '/blog/tram-28-historia-guia', label: 'Planificar el recorrido en el tranvía 28' },
      { tipo: 'tip', texto: 'Si la cola del 28 no encaja en tu día, continúa la visita a pie o busca otro transporte. Subir en una parada intermedia no garantiza sitio: el tranvía puede llegar lleno.' },
      { tipo: 'subtitulo', texto: 'Autobuses: menos románticos, muy útiles' },
      { tipo: 'parrafo', texto: 'Un autobús puede dejarte más cerca de un mirador que el metro. Mira la parada de bajada y la calle por la que vas a llegar. En hora punta, deja margen para el tráfico.' },
      { tipo: 'parrafo', texto: 'Mi consejo es usarlos cuando Google Maps o la app de transporte los muestre claramente como mejor opción, pero no planificar todo el viaje solo con buses. La aplicación de Carris muestra rutas y horarios en tiempo real, y ahí se nota la diferencia: sin ella el bus es adivinar, con ella es una opción más. Si vienes desde el aeropuerto en bus urbano, recuerda que el propio aeropuerto limita el equipaje permitido a 50 x 40 x 20 cm; con maletas grandes, metro, taxi o app suelen ser más cómodos.' },
      { tipo: 'subtitulo', texto: 'Elevadores y funiculares' },
      { tipo: 'parrafo', texto: 'La Bica, la Glória, la Lavra y Santa Justa se construyeron para salvar desniveles. Si cuentas con uno de ellos para subir, mira primero los avisos de Carris. Hasta un servicio que ya ha reabierto, como el funicular de Graça, puede cerrar unos días por mantenimiento.' },
      { tipo: 'parrafo', texto: 'Carris anunció un cierre del 55E de Graça del 15 al 18 de diciembre de 2026. Para otras fechas, consulta los avisos del día antes de acercarte a la parada.' },
      { tipo: 'aviso', texto: 'Desde el accidente del Elevador da Glória en septiembre de 2025, el servicio de los elevadores y funiculares ha sufrido cambios. Antes de salir, localiza una alternativa en autobús o a pie para el tramo de subida.' },
      { tipo: 'subtitulo', texto: 'Trenes urbanos: Belém, Sintra y Cascais' },
      { tipo: 'parrafo', texto: 'Para Belém puede servir el eje de Cais do Sodré y la línea hacia Cascais, además de opciones en tranvía o bus. Para Cascais, el tren desde Cais do Sodré es la referencia habitual. Para Sintra, la conexión desde Rossio suele ser la más directa para quien se aloja en el centro. CP organiza tarifas por zonas y trayectos; evita asumir un precio único y revisa el planificador o el tarifario oficial antes de salir.' },
      { tipo: 'parrafo', texto: 'No mezcles Sintra y Cascais en el mismo día si quieres disfrutar. Es posible en papel, pero suele convertir la jornada en una sucesión de esperas. Para una primera visita, elige una escapada y hazla bien.' },
      { tipo: 'subtitulo', texto: 'Cómo llegar a Belém sin perder media mañana' },
      { tipo: 'parrafo', texto: 'Si sales de la Baixa para ver los Jerónimos, puedes coger el 15E en Praça da Figueira en dirección Algés. Baja en Mosteiro Jerónimos. Para el MAAT, la parada es Altinho (MAAT). Desde el Chiado también puedes bajar a Cais do Sodré y comparar la espera del tranvía con la del tren que para en Belém.' },
      { tipo: 'parrafo', texto: 'Deja tiempo para volver al centro. Si tienes una reserva en la Baixa después de comer, evita encajar entre medias el paseo por la orilla y dos visitas con hora en Belém.' },
      { tipo: 'subtitulo', texto: 'Sintra y Cascais, de forma introductoria' },
      { tipo: 'parrafo', texto: 'Si vas a Sintra, sal temprano y reserva casi todo el día para los palacios y los desplazamientos. En Cascais puedes acortar el paseo si quieres volver antes. Consulta los horarios de ida y vuelta de CP antes de salir.' },
      { tipo: 'subtitulo', texto: 'Caminar: necesario, pero con estrategia' },
      { tipo: 'parrafo', texto: 'Caminar es parte del viaje. La Baixa se hace muy bien a pie, Chiado pide una subida, Alfama pide paciencia y Graça pide piernas. Lo importante es no caminar contra la ciudad: si puedes empezar arriba y bajar, hazlo. Si puedes agrupar miradores cercanos, no los separes en días distintos.' },
      { tipo: 'parrafo', texto: 'En verano, evita las subidas largas al mediodía. En lluvia, cuidado con la calçada portuguesa porque puede resbalar. Y si viajas con movilidad reducida, carrito o cansancio acumulado, conviene priorizar zonas planas y transporte antes que romantizar las cuestas.' },
      { tipo: 'subtitulo', texto: 'Tarjetas y sistemas de pago' },
      { tipo: 'parrafo', texto: 'La navegante ocasional es una tarjeta recargable para billetes o saldo zapping. El soporte cuesta 0,50 € y se puede recargar durante un año. Cada viajero necesita el suyo: no podéis compartir una tarjeta en el mismo trayecto, aunque tenga saldo suficiente. No hace falta comprar otra para cada viaje.' },
      { tipo: 'parrafo', texto: 'El billete Carris/Metro de 1,90 € te permite enlazar metro y tranvía si entre la primera y la última validación de entrada pasan como máximo 60 minutos. No admite dos entradas seguidas al metro. Para elegir un billete diario, comprueba si también vas a coger el tren o el barco.' },
      { tipo: 'lista', items: [
        'Billete diario 24h Carris/Metro: 7,25 €.',
        'Billete diario 24h Carris/Metro/Transtejo Cacilhas: 10,35 €.',
        'Billete diario 24h Carris/Metro/CP: 11,40 €.',
        'Zapping en Metro: 1,72 € por viaje; al cambiar de operador se descuenta una nueva tarifa según las condiciones de ese operador.',
        'Pago con tarjeta bancaria contactless en Metro: 1,92 € por viaje, solo para un pasajero por tarjeta o dispositivo.',
      ] },
      { tipo: 'parrafo', texto: 'El contactless bancario del Metro es cómodo para viajes sueltos, pero no funciona igual que una tarjeta navegante ni necesariamente sirve del mismo modo en otros operadores. Si vas a combinar bus, tranvía, tren o barco, conviene decidir antes si usarás navegante ocasional, billete diario, zapping o una tarjeta turística.' },
      { tipo: 'enlace', texto: 'Si quieres comparar las opciones sin mezclar conceptos, la guía de Navegante separa tarjeta ocasional, zapping, 24 horas y pases mensuales.', href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante en Lisboa: guía 2026' },
      { tipo: 'subtitulo', texto: 'Taxi, Uber y Bolt' },
      { tipo: 'parrafo', texto: 'Taxi, Uber y Bolt son buenos recursos para trayectos puntuales: llegar con maletas, volver tarde, salvar una subida o cruzar la ciudad cuando el transporte público te obliga a demasiados cambios. En el aeropuerto, la información oficial recuerda que taxis y TVDE se contratan en las zonas habilitadas o por app, no aceptando abordajes dentro de la terminal.' },
      { tipo: 'enlace', texto: 'Para trayectos cortos y llanos también hay patinetes eléctricos de alquiler. Cómo se pagan y dónde se pueden dejar.', href: '/blog/patinetes-electricos-lisboa', label: 'Patinetes eléctricos en Lisboa' },
      { tipo: 'subtitulo', texto: 'Accesibilidad, cochecitos y cuestas' },
      { tipo: 'parrafo', texto: 'Lisboa no siempre es fácil para movilidad reducida, cochecitos o rodillas cansadas. Antes de elegir alojamiento o ruta, mira si hay ascensor, pendiente, escaleras y transporte cercano. Baixa, parte de Avenida da Liberdade, Parque das Nações y algunos tramos junto al río son más amables. Alfama, Graça y Bairro Alto requieren más paciencia.' },
      { tipo: 'subtitulo', texto: 'Moverse de noche' },
      { tipo: 'parrafo', texto: 'De noche conviene ser prudente con horarios. El metro no funciona toda la madrugada en condiciones normales, algunos buses reducen frecuencia y las apps de coche pueden subir de precio cuando hay mucha demanda. Si vas a salir por Bairro Alto, Cais do Sodré o Santos, decide antes cómo volver, sobre todo si duermes en una colina.' },
      { tipo: 'parrafo', texto: 'Para trayectos cortos nocturnos, caminar puede ser agradable en zonas con movimiento, pero no lo conviertas en obligación si estás lejos, cansado o no conoces el barrio. Lisboa es bastante caminable en el centro, aunque las distancias de noche se sienten más largas cuando aparecen cuestas y calles vacías.' },
      { tipo: 'subtitulo', texto: 'Errores frecuentes' },
      { tipo: 'lista', items: [
        'Pensar que el tranvía 28 es una solución rápida para todo.',
        'Reservar alojamiento lejos del metro sin revisar las cuestas.',
        'Ir a Belém tarde y con prisa.',
        'Subestimar los tiempos entre miradores.',
        'No tener plan alternativo si llueve o si un transporte va lleno.',
      ] },
      { tipo: 'subtitulo', texto: 'Conclusión' },
      { tipo: 'parrafo', texto: 'Si llegas en coche y vas a pasar el día entre la Baixa y Alfama, decide dónde dejarlo antes de entrar al centro. Después puedes moverte a pie, en metro o en tranvía.' },
      { tipo: 'enlace', texto: 'Compara los aparcamientos y las zonas de estacionamiento según el tiempo que vayas a dejar el coche.', href: '/blog/donde-aparcar-en-lisboa', label: 'Dónde aparcar en Lisboa' },
    ],
  },
  'que-hacer-gratis-en-lisboa': {
    titulo: 'Qué hacer gratis en Lisboa: planes y lugares que valen la pena',
    descripcion: 'Miradores, barrios, jardines, río y planes sencillos para disfrutar Lisboa con presupuesto mínimo sin caer en reclamos vacíos.',
    seoTitle: 'Qué hacer gratis en Lisboa | Planes útiles',
    metaDescription: 'Planes gratis en Lisboa que sí valen la pena: miradores, barrios, jardines, río, mercados, lluvia y una ruta gratuita de medio día.',
    imagen: '/images/miradouro-grupo-atardecer.jpg',
    imageAlt: 'Personas sentadas en un mirador de Lisboa durante el atardecer',
    categoria: 'Guías',
    fecha: '20 Jul 2026',
    fechaActualizacion: 'Actualizado en julio de 2026',
    dateModified: '2026-07-24',
    minutos: 11,
    links: [
      { href: '/actividades/parque-eduardo-vii', label: 'Parque Eduardo VII' },
      { href: '/actividades/jardim-estrela-principe-real', label: 'Jardim da Estrela y Príncipe Real' },
      { href: '/actividades/lx-factory', label: 'LX Factory' },
      { href: '/blog/mejores-miradores-lisboa', label: 'Miradores de Lisboa para completar el plan' },
      { href: '/itinerarios/lisboa-3-dias-premium', label: 'Encajar planes gratis en una ruta de 3 días' },
      { href: '/blog/lisboa-card-vale-la-pena', label: 'Cuándo pagar entradas y cuándo no' },
      { href: '/itinerarios/lisboa-1-dia-lo-esencial', label: 'Abrir la guía gratuita de Lisboa en 1 día' },
      { href: '/itinerarios', label: 'Explorar todos los itinerarios gratuitos' },
    ],
    cta: {
      href: '/itinerarios',
      label: 'Ver itinerarios gratuitos',
      title: 'Organiza los planes gratis por zonas',
      text: 'Las guías gratuitas te ayudan a unir miradores, barrios y pausas sin gastar más por moverte mal.',
    },
    fuentes: [
      { label: 'Lisboa.pt - Miradouro da Senhora do Monte', href: 'https://www.lisboa.pt/pontos-de-interesse/detalhe/miradouro-da-senhora-do-monte' },
      { label: 'Lisboa.pt - Miradouro da Graça', href: 'https://www.lisboa.pt/pontos-de-interesse/detalhe/miradouro-sophia-de-mello-breyner-andresen-miradouro-da-graca-1' },
      { label: 'Lisboa.pt - Jardim da Estrela', href: 'https://www.lisboa.pt/pontos-de-interesse/detalhe/biblioteca-quiosque-do-jardim-da-estrela' },
      { label: 'Lisboa.pt - Mercado da Ribeira', href: 'https://www.lisboa.pt/pontos-de-interesse/detalhe/mercado-da-ribeira' },
    ],
    contenido: [
      { tipo: 'parrafo', texto: 'Lisboa se presta mucho a gastar sin darte cuenta, pero también permite días muy buenos con presupuesto mínimo. Lo importante es no confundir gratis con improvisado: si ordenas miradores, barrios, río y pausas, puedes tener una jornada completa sin pagar entradas.' },
      { tipo: 'nota', texto: 'Información revisada en julio de 2026. Gratis significa acceso sin entrada; puede haber coste de transporte, consumo opcional o zonas de pago dentro de un mismo espacio.' },
      { tipo: 'subtitulo', texto: 'Miradores gratuitos' },
      { tipo: 'parrafo', texto: 'Los miradores son el gran lujo gratuito de Lisboa. Senhora do Monte, Graça, Santa Luzia, Portas do Sol y Santa Catarina permiten entender la ciudad desde arriba sin comprar nada. Algunos tienen quioscos o terrazas cerca, pero mirar la ciudad no exige consumir.' },
      { tipo: 'parrafo', texto: 'La clave es elegir la hora. Por la mañana tendrás más calma y mejor temperatura; al atardecer tendrás más ambiente y más gente. No intentes verlos todos en el mismo día. Dos o tres bien elegidos valen más que una carrera cuesta arriba.' },
      { tipo: 'enlace', texto: 'Para conocer el centro con contexto sin pagar una entrada fija, también puedes valorar una ruta guiada a pie basada en propinas.', href: '/actividades/free-walking-tour-centro', label: 'Ver el free tour por el centro de Lisboa' },
      { tipo: 'subtitulo', texto: 'Barrios para caminar sin pagar entrada' },
      { tipo: 'parrafo', texto: 'Alfama, Mouraria, Graça, Chiado, Príncipe Real y Estrela se disfrutan caminando. Cada uno tiene un ritmo distinto: Alfama es callejón y sombra, Mouraria mezcla vida cotidiana y memoria, Chiado es más elegante, Príncipe Real más pausado, Estrela más residencial.' },
      { tipo: 'parrafo', texto: 'El mejor plan gratuito es atravesar dos barrios cercanos sin saltar de un extremo a otro. Por ejemplo, Baixa, Chiado y Príncipe Real; o Alfama, Graça y Mouraria. Así gastas energía en mirar, no en corregir el mapa.' },
      { tipo: 'subtitulo', texto: 'Plazas, jardines y pausas con aire' },
      { tipo: 'parrafo', texto: 'Praça do Comércio, Largo do Carmo, Jardim da Estrela, Jardim do Príncipe Real y algunos jardines de barrio son buenos lugares para bajar revoluciones. Lisboa puede saturar por ruido, cuestas y luz; sentarse sin comprar nada también forma parte de viajar bien. Algunos jardines tienen horarios o equipamientos concretos, así que revisa si vas muy temprano o tarde.' },
      { tipo: 'parrafo', texto: 'Si viajas con niños o con alguien que se cansa rápido, estos descansos no son relleno. Son lo que hace que el día aguante. Una ruta gratuita inteligente siempre incluye bancos, sombra y baños cercanos cuando sea posible.' },
      { tipo: 'enlace', texto: 'El Parque Eduardo VII funciona bien como pausa amplia y gratuita si tu recorrido pasa por Marquês de Pombal.', href: '/actividades/parque-eduardo-vii', label: 'Consultar la ficha del Parque Eduardo VII' },
      { tipo: 'subtitulo', texto: 'El río: el plan más sencillo' },
      { tipo: 'parrafo', texto: 'El paseo junto al Tajo es una de las mejores formas de sentir Lisboa sin gastar. Ribeira das Naus, Cais do Sodré, Santos y parte del camino hacia Belém ofrecen espacio abierto y luz. No todos los tramos son igual de bonitos, pero ayudan a respirar después de barrios densos.' },
      { tipo: 'parrafo', texto: 'Para un atardecer barato, compra algo sencillo en una tienda o lleva agua y busca un banco mirando al río. No necesitas una terraza cara para entender por qué Lisboa mira tanto al Tajo.' },
      { tipo: 'subtitulo', texto: 'Mercados y espacios de acceso libre' },
      { tipo: 'parrafo', texto: 'Algunos mercados y espacios culturales tienen acceso libre aunque consumir o comprar sea opcional. El Mercado da Ribeira, por ejemplo, combina mercado tradicional y zona gastronómica: entrar y mirar no obliga a consumir, pero comer allí ya forma parte de tu presupuesto. Conviene distinguir entrada gratuita de plan completamente gratis.' },
      { tipo: 'subtitulo', texto: 'Arte urbano y calles con carácter' },
      { tipo: 'parrafo', texto: 'Lisboa tiene mucho arte urbano en zonas como Mouraria, Graça, Intendente o los alrededores de LX Factory. No lo convertiría en una búsqueda obsesiva de murales, pero sí en una capa más del paseo. A veces una pared explica mejor la ciudad contemporánea que una sala de museo.' },
      { tipo: 'subtitulo', texto: 'Planes al atardecer sin pagar terraza' },
      { tipo: 'parrafo', texto: 'El atardecer es uno de los momentos donde Lisboa más invita a gastar: rooftop, copa, mesa con vistas. Todo eso puede estar bien, pero no es obligatorio. Un mirador, un banco junto al río o una plaza con luz baja pueden dar una experiencia igual de memorable si llegas con tiempo y sin expectativas de postal perfecta.' },
      { tipo: 'parrafo', texto: 'Santa Catarina tiene ambiente joven, Graça es más de barrio, Senhora do Monte ofrece vistas amplias y Ribeira das Naus da una versión más abierta del río. Elige según dónde termines la ruta. Cruzar la ciudad solo por un atardecer puede quitarle gracia al plan.' },
      { tipo: 'subtitulo', texto: 'Qué hacer gratis si llueve' },
      { tipo: 'parrafo', texto: 'Con lluvia, lo gratuito se reduce un poco, pero no desaparece. Puedes hacer recorridos cortos por galerías, librerías, mercados cubiertos o cafés donde pagar solo una bebida sencilla. También puedes visitar estaciones, iglesias abiertas o espacios públicos bajo techo, comprobando siempre horarios y normas de acceso.' },
      { tipo: 'parrafo', texto: 'La lluvia también puede ser buen momento para mirar azulejos, portales, estaciones y pequeñas iglesias abiertas. Evita calles muy pulidas o bajadas pronunciadas si el suelo está mojado. El plan gratuito con lluvia no debe ser heroico: debe ser corto, seguro y con pausas.' },
      { tipo: 'subtitulo', texto: 'Presupuesto mínimo sin sentir que renuncias' },
      { tipo: 'parrafo', texto: 'Un día barato en Lisboa puede combinar desayuno sencillo, paseo por barrios, comida en una tasca o supermercado, miradores y río. Lo que más encarece no siempre son las entradas, sino los cafés en lugares muy turísticos, los transportes mal encadenados y las decisiones tomadas por cansancio.' },
      { tipo: 'parrafo', texto: 'Lleva agua, revisa baños y no llenes el día de desplazamientos. La experiencia gratuita mejora cuando el plan es compacto. Baixa, Chiado y Príncipe Real funcionan bien juntos; Alfama, Mouraria y Graça también. Belém merece otro bloque, incluso si solo paseas por exteriores.' },
      { tipo: 'subtitulo', texto: 'Planes gratuitos que combinan bien con una entrada de pago' },
      { tipo: 'parrafo', texto: 'No hace falta que todo el día sea gratuito para que el presupuesto funcione. Puedes elegir una sola entrada que te apetezca mucho y rodearla de planes sin coste: un mirador antes, un jardín después, un paseo junto al río al final. Así el viaje no se siente limitado, pero tampoco se convierte en una suma constante de tickets.' },
      { tipo: 'parrafo', texto: 'Este equilibrio es especialmente útil en Belém. Puedes caminar por exteriores, ver el río, acercarte a la Torre, pasear por jardines y decidir si entras en un monumento concreto. Si entras en todo por inercia, Belém deja de ser un paseo y se vuelve una lista cara.' },
      { tipo: 'subtitulo', texto: 'Ruta gratuita sugerida de medio día' },
      { tipo: 'lista', items: [
        'Empieza en Praça do Comércio y camina por la Baixa hacia Rossio.',
        'Sube a Largo do Carmo y asómate a Chiado.',
        'Continúa hacia Príncipe Real para una pausa en el jardín.',
        'Si todavía hay energía, baja hacia São Pedro de Alcântara para cerrar con vistas.',
      ] },
      { tipo: 'subtitulo', texto: 'Cuidado con lo que parece gratis' },
      { tipo: 'parrafo', texto: 'Algunos lugares tienen exterior gratuito y zonas de pago. Otros son gratis ciertos días, para determinados residentes, edades o documentos. Antes de organizar un día alrededor de una entrada gratuita, verifica la información oficial. Lo gratuito no debería obligarte a discutir en una taquilla.' },
      { tipo: 'parrafo', texto: 'También hay planes que son gratis solo si aceptas no consumir: mercados, librerías, miradores con quiosco, terrazas abiertas o espacios creativos. Está bien entrar y mirar con respeto, pero no confundas acceso libre con una invitación a ocupar mesas o baños de negocios privados sin consumir.' },
      { tipo: 'enlace', texto: 'Para combinar estos paseos con una visita concreta, puedes filtrar las actividades de Lisboa por zona y por precio.', href: '/actividades', label: 'Ver actividades gratuitas y de pago' },
      { tipo: 'subtitulo', texto: 'Conclusión' },
      { tipo: 'parrafo', texto: 'Hacer Lisboa gratis no significa verla peor. Significa elegir bien: miradores, barrios, río, jardines y pausas con sentido. Si mezclas dos zonas cercanas y no intentas abarcarlo todo, tendrás una ciudad más amable y un presupuesto mucho más controlado.' },
    ],
  },
  "donde-comer-barato-lisboa": {
    titulo: "Dónde comer barato en Lisboa: tascas y menús revisados en 2026",
    seoTitle: "Dónde comer barato en Lisboa: tascas y restaurantes",
    metaDescription: "Dónde comer barato en Lisboa: tascas y menús de almuerzo con precios publicados en 2026, mercados y cómo comprobar la carta antes de sentarte.",
    descripcion: "Opciones económicas para comer en Lisboa con ejemplos revisados en 2026, precios fechados y una forma práctica de elegir según la zona donde estés.",
    imagen: "/images/tasca-da-graca.jpg",
    imageAlt: "Tasca de barrio en Lisboa con mesas en la calle",
    categoria: "Gastronomía",
    fecha: "8 Feb 2026",
    fechaActualizacion: "Actualizado en septiembre de 2026",
    dateModified: "2026-09-23",
    minutos: 9,
    fuentes: [
      { label: "ASAE — precios en establecimientos de restauración", href: "https://www.asae.gov.pt/perguntas-frequentes1/area-economica/precos/precos-em-servicos-de-restauracao.aspx" },
      { label: "Tasca do Tretas — web oficial y horario", href: "https://tasca-do-tretas.eatbu.com/?lang=pt" },
      { label: "Lisboa Secreta — restaurantes con platos hasta 10 € (10 feb 2026)", href: "https://lisboasecreta.co/restaurantes-pratos-ate-10-euros/" },
      { label: "NiT — Maçã Verde y platos a 9,50 € (28 ago 2026)", href: "https://www.nit.pt/comida/restaurantes/a-tasca-de-lisboa-que-resiste-desde-1981-e-ainda-tem-pratos-a-850e" },
      { label: "NiT — Tasca do Carlos y especialidades hasta 10 € (11 jun 2026)", href: "https://www.nit.pt/comida/restaurantes/barata-e-honesta-na-tasca-do-carlos-e-o-proprio-que-faz-e-serve-os-bitoques-ha-decadas" },
      { label: "Mama Shelter Lisboa — menú actual de almuerzo", href: "https://pt.mamashelter.com/lisboa/eat-drink/restaurante-bar/" },
      { label: "Freguesia de Arroios — Mercado de Arroios", href: "https://jfarroios.pt/equipamentos/mercados/mercado-de-arroios/" },
    ],
    links: [
      { href: "/blog/presupuesto-viajar-lisboa", label: "Cuánto cuesta un viaje a Lisboa" },
      { href: "/blog/como-pagar-en-portugal", label: "Cómo pagar en Portugal" },
      { href: "/blog/time-out-market-lisboa", label: "Time Out Market: cómo funciona y si te conviene" },
      { href: "/blog/donde-tomar-cafe-lisboa", label: "Dónde tomar café en Lisboa" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Comer barato en Lisboa sigue siendo posible, pero no hay un precio único ni una lista que dure para siempre. Cambian los menús, cambian los platos del día y un sitio que hoy entra en una guía económica puede subir precios dentro de unos meses. Por eso aquí los precios llevan fecha y conviene comprobar la carta antes de ir." },
      { tipo: "parrafo", texto: "Para esta guía uso una referencia sencilla: opciones de almuerzo o platos principales alrededor de 15 € o menos. No es el precio medio de Lisboa ni una promesa de lo que gastarás; es solo un filtro práctico para separar opciones económicas de restaurantes donde la cuenta sube con facilidad." },

      { tipo: "subtitulo", texto: "Tasca do Tretas, en Alameda: menú sencillo y precios bajos" },
      { tipo: "parrafo", texto: "Tasca do Tretas está en Rua Carlos Mardel 115, cerca de Alameda. Su web oficial confirma que sirve cocina portuguesa y publica horario de 08:00 a 22:00. En febrero de 2026, Lisboa Secreta recogía menús semanales desde 7,50 €. Ese precio puede cambiar, así que úsalo como referencia fechada y mira la carta del día antes de pedir." },
      { tipo: "parrafo", texto: "Tiene más sentido si ya estás por Alameda, Arroios o Areeiro. Cruzar Lisboa solo para ahorrar unos euros puede dejar de compensar cuando sumas transporte y tiempo." },

      { tipo: "subtitulo", texto: "Maçã Verde, junto a Santa Apolónia: platos portugueses con precio publicado en 2026" },
      { tipo: "parrafo", texto: "Maçã Verde está en Rua dos Caminhos de Ferro, detrás de Santa Apolónia. Una revisión de NiT publicada el 28 de agosto de 2026 señalaba platos a 9,50 €. Es una referencia especialmente útil si vas a pasar por Santa Apolónia, São Vicente o la parte baja de Alfama." },
      { tipo: "parrafo", texto: "No tomaría los 9,50 € como precio garantizado para cualquier día: comprueba la carta cuando llegues. Lo importante aquí es que existe una opción reciente, documentada y cerca de una zona que muchos viajeros ya visitan." },

      { tipo: "subtitulo", texto: "Tasca do Carlos, en Graça: otra opción por debajo de 10 € publicada en 2026" },
      { tipo: "parrafo", texto: "En junio de 2026, NiT publicó que las especialidades de la Tasca do Carlos, en Graça, no superaban los 10 €. El local también puede aparecer en mapas por el nombre legal Rebelo & Afonso, así que conviene comprobar la ubicación antes de caminar hasta allí." },
      { tipo: "parrafo", texto: "Es una opción que encaja mejor si tu día ya pasa por Graça o sus miradores. La idea no es convertir una comida barata en una excursión aparte." },

      { tipo: "subtitulo", texto: "Mama Shelter: un menú de almuerzo con precio publicado por el propio restaurante" },
      { tipo: "parrafo", texto: "Si prefieres un precio fácil de verificar antes de salir, Mama Shelter publica actualmente un menú de día de 13,50 € de lunes a viernes al mediodía, excepto festivos, con plato, bebida y café. También publica una ensalada del día a 10 €. Está cerca de Marquês de Pombal y Avenida da Liberdade." },
      { tipo: "parrafo", texto: "No es una tasca tradicional ni pretende serlo. Lo incluyo porque resuelve otra necesidad: saber de antemano cuánto cuesta un almuerzo completo en una zona céntrica." },

      { tipo: "subtitulo", texto: "Mercado de Arroios: útil si quieres varias opciones en la misma zona" },
      { tipo: "parrafo", texto: "El Mercado de Arroios no garantiza por sí solo una comida barata, pero reúne snack-bar, cafetería y espacios de restauración además de los puestos tradicionales. La Junta de Freguesia publica horario de lunes a sábado, de 07:00 a 14:00, con cierre los domingos." },
      { tipo: "parrafo", texto: "Si ya estás por Arroios o Alameda, puede servir para mirar varias opciones sin reservar. Compara la carta de cada puesto: estar dentro de un mercado no significa automáticamente pagar menos." },

      { tipo: "subtitulo", texto: "Cómo encontrar un almuerzo barato sin depender de una lista" },
      { tipo: "lista", items: [
        "Mira si hay «prato do dia» o «menu do dia» y qué incluye exactamente.",
        "Compara el precio del plato con un menú que ya incluya bebida o café; a veces la diferencia final es pequeña.",
        "Comprueba primero tu zona. Ahorrar 3 € no sirve de mucho si tienes que hacer dos trayectos solo para comer.",
        "Lee la carta antes de sentarte si el presupuesto es importante para ti.",
        "Si el precio que ves en una guía tiene varios meses, tómalo como referencia y no como garantía."
      ]},

      { tipo: "subtitulo", texto: "Couvert y precios: qué pueden cobrarte" },
      { tipo: "parrafo", texto: "La ASAE indica que los restaurantes deben tener listas de precios en la entrada y en el interior, con los precios totales incluidos los impuestos. La lista también debe incluir el precio del couvert cuando exista." },
      { tipo: "parrafo", texto: "La misma norma aclara que un alimento o bebida, incluido el couvert, no puede cobrarse si no lo solicitaste ni lo consumiste. Si comes el pan, las aceitunas u otra entrada que dejan en la mesa, sí puede formar parte de la cuenta. Si no lo quieres, déjalo sin consumir y pide que lo retiren." },

      { tipo: "subtitulo", texto: "Qué opción elegir según dónde estés" },
      { tipo: "lista", items: [
        "Alameda o Arroios: compara Tasca do Tretas y las opciones del Mercado de Arroios.",
        "Santa Apolónia o São Vicente: Maçã Verde queda cerca de la estación.",
        "Graça: Tasca do Carlos puede encajar sin cambiar tu recorrido.",
        "Marquês de Pombal o Avenida: el menú publicado por Mama Shelter permite saber el coste antes de llegar.",
        "Otra zona: busca primero «prato do dia» cerca de ti antes de atravesar la ciudad por una recomendación."
      ]},

      { tipo: "subtitulo", texto: "Una última comprobación antes de ir" },
      { tipo: "parrafo", texto: "Los precios citados en esta guía fueron comprobados en fuentes publicadas durante 2026. Algunos son precios informados por el propio restaurante y otros proceden de publicaciones recientes sobre restauración en Lisboa. Si un sitio te interesa por el precio, revisa su carta o confirma el valor el mismo día." },
      { tipo: "enlace", texto: "Si lo que quieres es calcular cuánto reservar para comida durante todo el viaje, esta guía separa comida, alojamiento, transporte y entradas.", href: "/blog/presupuesto-viajar-lisboa", label: "Presupuesto para viajar a Lisboa" },
    ],
  },
  "barrios-imprescindibles": {
    fechaActualizacion: "Corrección parcial revisada el 24 de octubre de 2026",
    fuentes: [{"label":"Museu do Fado — história e formação do género","href":"https://www.museudofado.pt/historia-do-fado"},{"label":"CML — ReSist: terremoto de 1755 e reconstrução","href":"https://www.lisboa.pt/temas/seguranca-e-prevencao/sismos/programa-resist/divulgacao-e-sensibilizacao/apresentacao"}],
    titulo: "Barrios de Lisboa: 5 zonas que merece la pena conocer",
    seoTitle: "Barrios de Lisboa: 5 zonas que merece la pena conocer",
    metaDescription: "Guía de 5 barrios de Lisboa: Baixa-Chiado, Alfama, Bairro Alto, Belém y Príncipe Real. Qué ver en cada zona y cuál encaja mejor en tu visita.",
    descripcion: "Una guía para entender cinco zonas muy distintas de Lisboa y decidir dónde pasear según lo que buscas: centro histórico, miradores, noche, monumentos o ambiente de barrio.",
    imagen: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    imageAlt: "Callejón escalonado de Alfama con casas encaladas, macetas junto a las puertas y tejados de teja",
    categoria: "Guías",
    fecha: "5 Dic 2024",
    dateModified: "2026-10-24",
    minutos: 15,
    contenido: [
      { tipo: "parrafo", texto: "Lisboa no es una ciudad que se entienda en plano. Hay que caminarla para comprender cómo cada colina guarda una personalidad distinta, cómo la luz cambia según la orientación de las calles, cómo el sonido del fado en Alfama da paso al bullicio juvenil del Bairro Alto apenas cruzas unas manzanas." },
      // TODO(José): si has vivido o dormido en varios barrios, cuenta aquí cuáles y qué cambió. Solo si es real.
      { tipo: "parrafo", texto: "La Lisboa que vas a conocer depende mucho de dónde duermas y por dónde camines. Esta guía es para elegir bien el barrio, porque cambia bastante el viaje." },
      { tipo: "personal", label: "Lo que le enseño a un amigo", texto: "Cuando un amigo viene a Lisboa por primera vez, le llevo a estos sitios:", enlaces: [
        { href: "/blog/chiado-bairro-alto-guia", label: "Bairro Alto" },
        { href: "/blog/time-out-market-lisboa", label: "Time Out Market" },
        { href: "/actividades/lx-factory", label: "LX Factory" },
        { href: "/blog/vida-nocturna-lisboa", label: "Pink Street (Rua Nova do Carvalho)" },
        { href: "/blog/alfama-historia-guia", label: "Alfama" },
        { href: "/blog/mejores-miradores-lisboa", label: "Los miradouros" },
      ] },
      { tipo: "subtitulo", texto: "Baixa-Chiado: el corazón comercial con siglos de historia" },
      { tipo: "parrafo", texto: "La reconstrucción posterior al terremoto de 1755 dio a la Baixa su cuadrícula de calles, edificios uniformes y plazas monumentales. La Baixa es relativamente llana; desde ella se sube hacia Chiado. Conviene distinguir ambas zonas al elegir alojamiento o preparar un paseo." },
      { tipo: "parrafo", texto: "La Rua Augusta es el eje peatonal que conecta el Rossio con la Praça do Comércio, atravesando bajo un arco triunfal que enmarca el río Tajo. A ambos lados se suceden tiendas de cadena, cafeterías y restaurantes orientados al turismo. No es el Lisboa más auténtico, pero tiene una grandiosidad innegable que merece experimentarse al menos una vez." },
      { tipo: "parrafo", texto: "El Chiado, colina arriba, añade sofisticación literaria: aquí escribieron Pessoa y Eça de Queirós, aquí están las librerías más antiguas de la ciudad, los teatros, las tiendas de diseño portugués. El café A Brasileira, donde una estatua de Pessoa invita a sentarse a su lado, es parada obligatoria aunque solo sea para una foto." },
      { tipo: "lista", items: [
        "Para quién: Primera visita, movilidad reducida, viajes cortos donde prima la comodidad",
        "Puntos fuertes: Baixa relativamente llana, conexiones de metro y monumentos a pie; Chiado tiene cuestas",
        "Puntos débiles: Precios inflados en restaurantes, ambiente más turístico que local",
        "Mejor momento: temprano, cuando la Praça do Comércio aún está vacía"
      ]},
      { tipo: "subtitulo", texto: "Alfama: el barrio que sobrevivió al terremoto" },
      { tipo: "parrafo", texto: "Mientras el resto de Lisboa quedó reducido a escombros en 1755, Alfama —construida sobre roca sólida— resistió el temblor. Por eso aquí pervive el trazado medieval de callejuelas estrechas, escaleras imposibles y casas que parecen sostenerse unas a otras. Perderse es inevitable y forma parte de la experiencia." },
      { tipo: "parrafo", texto: "Alfama está muy ligada al fado, pero no hay un único barrio de origen demostrado: Mouraria también ocupa un lugar central en su historia. Por las noches puedes escucharlo en sus casas de fado. Santa Luzia y Portas do Sol ofrecen vistas de los tejados y el río, y el Castelo de São Jorge está en lo alto de la colina." },
      { tipo: "parrafo", texto: "Pero Alfama exige sacrificios. Las cuestas son brutales, no hay forma de evitarlas. Subir con maletas es una odisea. El ruido del tranvía 28 puede colarse en tu habitación a las siete de la mañana. Y en temporada alta, las calles principales se convierten en ríos de visitantes siguiendo paraguas de guías turísticos." },
      { tipo: "lista", items: [
        "Para quién: Parejas románticas, fotógrafos, amantes del fado, segunda visita",
        "Puntos fuertes: El barrio más fotogénico, fado auténtico, miradores espectaculares",
        "Puntos débiles: Cuestas agotadoras, ruido de tranvías, difícil con movilidad reducida",
        "Mejor momento: el atardecer desde uno de sus miradores"
      ]},
      { tipo: "subtitulo", texto: "Bairro Alto: donde Lisboa sale de fiesta" },
      { tipo: "parrafo", texto: "De día, el Bairro Alto parece un barrio residencial cualquiera: edificios con ropa tendida, tiendas de barrio, vecinos que se saludan por la calle. Pero cuando cae el sol, las persianas de metal de decenas de bares se levantan y las calles se llenan de gente con vasos en la mano. La fiesta se desborda a las aceras, la música se mezcla, y Lisboa muestra su cara más desinhibida." },
      { tipo: "parrafo", texto: "Los bares aquí son diminutos —algunos apenas caben diez personas— y cada uno tiene su tribu: hay locales de jazz, antros de rock, terrazas LGTB+, tabernas de fado vadio (improvisado). La tradición dicta comprar bebidas baratas y consumirlas en la calle, saltando de local en local hasta que amanece." },
      { tipo: "parrafo", texto: "Alojarse aquí tiene pros y contras evidentes. Si vienes a Lisboa a vivir la noche, no hay mejor ubicación. Si buscas descanso, las noches de jueves a sábado pueden ser complicadas: el ruido dura hasta las cuatro o cinco de la madrugada. Entre semana el barrio duerme, y los domingos por la mañana tiene una calma casi irreal." },
      { tipo: "lista", items: [
        "Para quién: Jóvenes, grupos de amigos, noctámbulos, viajeros que vienen a la fiesta",
        "Puntos fuertes: Mejor vida nocturna de la ciudad, bares únicos, ambiente joven",
        "Puntos débiles: Ruido hasta muy tarde, calles sucias por la mañana, no ideal para familias",
        "Mejor momento: un viernes a partir de medianoche"
      ]},
      { tipo: "subtitulo", texto: "Belém: monumentos junto al agua" },
      { tipo: "parrafo", texto: "Desde aquí partieron las carabelas que expandieron el imperio portugués por medio mundo. Los Jerónimos, la Torre de Belém y el Padrão dos Descobrimentos conmemoran esa era de navegantes y exploradores. Es el Lisboa monumental, el de las postales históricas y los libros de texto." },
      { tipo: "parrafo", texto: "El barrio tiene un ritmo diferente al centro: más espacioso, más tranquilo, con un paseo marítimo donde corredores y ciclistas aprovechan las mañanas. Los jardines del Palacio de Belém —residencia oficial del presidente— añaden zonas verdes que escasean en otras partes de la ciudad." },
      { tipo: "parrafo", texto: "Y luego está la pastelería. Pastéis de Belém lleva desde 1837 horneando los famosos pasteles con la receta original del monasterio. La cola puede ser larga, pero el interior del local —salones con azulejos del siglo XIX— justifica la espera. Pídelos calientes, con canela y azúcar glas, y entiende por qué millones de personas peregrinan hasta aquí cada año." },
      { tipo: "lista", items: [
        "Para quién: Amantes de la historia, familias con niños, días de paseo tranquilo",
        "Puntos fuertes: Monumentos impresionantes, paseo junto al río, Pastéis de Belém",
        "Puntos débiles: Alejado del centro (20 min en tranvía), poco ambiente nocturno",
        "Mejor momento: temprano, antes de que lleguen los autobuses turísticos"
      ]},
      { tipo: "subtitulo", texto: "Príncipe Real: el barrio que todo el mundo querría como vecino" },
      { tipo: "parrafo", texto: "Si Lisboa tuviera un barrio de revista de tendencias, sería este. Tiendas de diseño portugués, cafeterías de especialidad, restaurantes con carta de autor, boutiques de moda sostenible... Príncipe Real concentra lo más contemporáneo de la ciudad sin perder el encanto de los edificios centenarios." },
      { tipo: "parrafo", texto: "El jardín que da nombre al barrio es su corazón verde: un cedro gigante cuyas ramas forman una carpa natural, bancos donde leer el periódico, un quiosco con terraza donde tomar el vermú. Los domingos hay mercadillo ecológico, y las tardes de verano el jardín se llena de picnics improvisados." },
      { tipo: "parrafo", texto: "Es también el barrio más abiertamente LGTB+ de Lisboa, con locales inclusivos y un ambiente de tolerancia que se percibe en cada esquina. Las librerías aquí tienen sección de estudios queer, las cafeterías cuelgan banderas arcoíris, y el Pride de Lisboa tiene aquí uno de sus epicentros." },
      { tipo: "lista", items: [
        "Para quién: Hipsters, foodies, viajeros LGTB+, estancias largas, nómadas digitales",
        "Puntos fuertes: Tiendas y restaurantes de diseño, jardín precioso, ambiente tolerante",
        "Puntos débiles: Precios más altos, alejado de monumentos principales, cuestas para llegar",
        "Mejor momento: domingo a mediodía, en alguna terraza junto al jardín"
      ]},
      { tipo: "subtitulo", texto: "Cómo elegir tu barrio base" },
      { tipo: "parrafo", texto: "Si es tu primera vez y tienes pocos días, Baixa-Chiado te permite moverte con facilidad y ver lo esencial sin complicaciones. Si vienes a enamorarte de Lisboa, Alfama tiene la magia que buscas aunque cueste algunas cuestas. Si la noche es tu prioridad, Bairro Alto no tiene rival. Y si prefieres un Lisboa más contemporáneo y tranquilo, Príncipe Real te espera." },
      { tipo: "tip", texto: "Un truco para indecisos: reserva las primeras noches en Baixa para orientarte, y las últimas en un barrio con más personalidad. Así combinas comodidad inicial con inmersión final." },
      { tipo: "enlace", texto: "Recorrer estos cinco barrios por tu cuenta funciona, pero un guía local te ahorra las horas de prueba y error que cuesta entender cómo encajan entre sí.", href: "/free-tours-lisboa#ruta-imprescindible", label: "Ver los free tours por el centro histórico" },
    ]
  },
  "evitar-turistadas-lisboa": {
    titulo: "Guía práctica para esquivar las trampas turísticas de Lisboa",
    descripcion: "Después de observar miles de errores ajenos, he compilado los tropiezos más comunes y cómo sortearlos para vivir la Lisboa real.",
    imagen: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    imageAlt: "Calle empinada y tranquila de Lisboa que baja hacia el río Tajo",
    categoria: "Consejos",
    fecha: "1 Dic 2024",
    minutos: 13,
    contenido: [
      { tipo: "parrafo", texto: "Hay una escena que se repite cada día en Alfama: grupos de turistas sudando bajo el sol del mediodía, arrastrando maletas por calles empedradas, siguiendo un paraguas mientras un guía recita datos que podrían leer en Wikipedia. Van a comer a restaurantes con menús plastificados, van a hacer cola dos horas para subir a un tranvía, y al final del día habrán gastado el triple de lo necesario viendo la mitad de lo que podrían." },
      { tipo: "parrafo", texto: "No es culpa suya. Lisboa se ha convertido en un destino masivo, y la industria turística ha respondido montando circuitos pensados para cobrar, no para que conozcas la ciudad. Pero con algunos ajustes simples —de horarios, de rutas, de actitud— puedes escapar de esa maquinaria y ver la ciudad en la que viven los lisboetas a diario." },
      { tipo: "subtitulo", texto: "El error del restaurante con fotos en la puerta" },
      { tipo: "parrafo", texto: "Hay una correlación casi perfecta entre la cantidad de fotos de platos en la entrada de un restaurante y la probabilidad de que la comida sea mediocre y cara. Los locales donde comen los portugueses no necesitan mostrar imágenes de lo que sirven: su clientela ya lo sabe, lleva años viniendo." },
      { tipo: "parrafo", texto: "La Rua Augusta y sus alrededores concentran docenas de establecimientos con menús traducidos a seis idiomas, camareros en la puerta invitándote a entrar, y precios que duplican o triplican lo normal. El mismo bacalhau que aquí cuesta veinte euros lo encuentras por nueve en Mouraria o Graça, cocinado con más cariño y servido en porciones más generosas." },
      { tipo: "parrafo", texto: "La solución es sencilla: camina cinco o diez minutos fuera del circuito evidente. Busca locales donde escuches portugués, donde las mesas estén ocupadas por gente que parece del barrio, donde el menú esté escrito a mano en una pizarra. Esos son los sitios donde merece la pena sentarse." },
      { tipo: "subtitulo", texto: "El tranvía 28 a las horas equivocadas" },
      { tipo: "parrafo", texto: "El tranvía amarillo serpenteando por las calles de Alfama es una de las imágenes más icónicas de Lisboa. También es una de las experiencias más frustrantes si no sabes cómo abordarla. Entre las diez de la mañana y las seis de la tarde, las colas en las paradas principales pueden superar la media hora, los vagones van atestados, y los carteristas aprovechan el caos para hacer su agosto." },
      { tipo: "parrafo", texto: "Hay varias formas de disfrutar el tranvía sin sufrimiento. La primera es madrugar: antes de las nueve de la mañana los vagones van medio vacíos y puedes elegir asiento junto a la ventanilla. La segunda es subir en paradas intermedias, no en las terminales: Campo de Ourique o Prazeres tienen mucha menos demanda que Martim Moniz." },
      { tipo: "parrafo", texto: "Y la tercera es olvidarte del 28 y coger el tranvía 12, que hace un circuito corto desde la Praça da Figueira y comparte con el 28 el tramo de Santa Luzia y la Sé. Suele ir bastante menos lleno." },
      { tipo: "subtitulo", texto: "El Castillo al mediodía de agosto" },
      { tipo: "parrafo", texto: "El Castelo de São Jorge merece una visita: las vistas son las más completas de la ciudad, la historia es fascinante, y los jardines ofrecen sombra y pavos reales. Pero la experiencia puede ser gloriosa o terrible según cuándo vayas." },
      { tipo: "parrafo", texto: "A las doce del mediodía en verano, el sol cae vertical, no hay sombra en las murallas, las colas para entrar se alargan, y los grupos de cincuenta personas con auriculares se amontonan en los mismos puntos panorámicos. La magia se evapora entre el calor y las aglomeraciones." },
      { tipo: "parrafo", texto: "La alternativa es visitar a primera hora de la mañana —las puertas abren a las nueve— o al final de la tarde, cuando la luz es más suave y los grupos organizados ya se han marchado. El atardecer desde las murallas, con la ciudad dorándose bajo tus pies, es uno de esos momentos que justifican haber pagado la entrada." },
      { tipo: "subtitulo", texto: "El error del mirador sin estrategia" },
      { tipo: "parrafo", texto: "Lisboa tiene decenas de miradores repartidos por sus siete colinas. Intentar verlos todos en un día es una receta para terminar agotado, con las piernas destrozadas y sin haber disfrutado ninguno. Es fácil acabar subiendo y bajando colinas al azar, repitiendo cuestas y llegando a cada mirador cuando ya no hay buena luz." },
      { tipo: "parrafo", texto: "Lo que funciona es planificar rutas que conecten miradores cercanos aprovechando la gravedad: empieza arriba, ve bajando, y deja los que están en otras colinas para otro día. El Mirador da Senhora do Monte, Graça, Portas do Sol y Santa Luzia pueden encadenarse en un paseo descendente que te deposita en Alfama sin subidas innecesarias." },
      { tipo: "subtitulo", texto: "Pagar sesenta euros por fado turístico" },
      { tipo: "parrafo", texto: "El fado es el alma musical de Lisboa, una expresión artística que UNESCO declaró Patrimonio Inmaterial de la Humanidad. Pero la versión que se ofrece en muchos locales turísticos tiene poco que ver con el fado real: cenas obligatorias de menú fijo, canciones interpretadas sin emoción, y precios que rondan los cincuenta o sesenta euros por persona." },
      { tipo: "parrafo", texto: "El fado auténtico se escucha en tascas pequeñas donde la cantante puede ser una vecina que se levanta entre plato y plato, donde el silencio respetuoso sustituye al ruido de cubertería, donde la emoción es palpable porque quien canta lo hace de corazón, no por un sueldo." },
      { tipo: "parrafo", texto: "Tasca do Chico en el Bairro Alto, Mesa de Frades en Alfama, Senhor Vinho en Lapa... Hay locales donde por veinte o treinta euros cenas bien, bebes vino, y escuchas fado del que pone la piel de gallina. Solo hay que saber buscarlos." },
      { tipo: "subtitulo", texto: "Señales de alarma que nunca fallan" },
      { tipo: "parrafo", texto: "Después de años observando, he identificado patrones que casi siempre indican trampa turística. Si hay alguien en la puerta invitándote a entrar, desconfía: los buenos restaurantes no necesitan captar clientes en la calle. Si ves fotos de paella en Lisboa, sal corriendo: estás ante un lugar que prioriza lo que los turistas creen querer sobre lo que la ciudad realmente ofrece." },
      { tipo: "parrafo", texto: "Si el menú está traducido a más idiomas de los que puedes contar con una mano, probablemente no sea donde comen los vecinos. Si la terraza tiene vistas perfectas pero no hay ningún portugués sentado, algo falla. Confía en tu instinto: la diferencia entre experiencia auténtica y parque temático suele percibirse desde la puerta." },
      { tipo: "tip", texto: "Si tienes ocasión, pregunta a alguien que viva aquí dónde cena un martes cualquiera, no dónde llevaría a una visita. Esa respuesta suele valer más que muchas reseñas." }
    ]
  },
  "como-ir-sintra-desde-lisboa": {
    titulo: "Como ir a Sintra desde Lisboa",
    descripcion: "Tren, bus o tour? Te explicamos todas las opciones y precios.",
    imagen: "https://images.unsplash.com/photo-1536663815808-535e2280d2c2?w=1200",
    imageAlt: "Fachada neomanuelina de un palacio de Sintra con visitantes en la terraza",
    categoria: "Transporte",
    fecha: "15 Dic 2024",
    minutos: 5,
    contenido: [
      { tipo: "parrafo", texto: "Sintra es la excursion obligatoria desde Lisboa. Palacios de cuento, bosques magicos, y vistas increibles a solo 40 minutos. Pero hay varias formas de llegar y no todas son iguales." },
      { tipo: "subtitulo", texto: "Opcion 1: Tren (la mejor)" },
      { tipo: "parrafo", texto: "El tren sale de la estacion Rossio (centro de Lisboa) cada 20 minutos. El viaje dura 40 minutos y cuesta 2.30 euros por trayecto. Es la opcion mas barata y fiable." },
      { tipo: "lista", items: [
        "Estacion: Lisboa Rossio (linea verde de metro)",
        "Frecuencia: Cada 20 minutos",
        "Duracion: 40 minutos",
        "Precio: 2.30 EUR (ida), 4.60 EUR (ida y vuelta)",
        "Horario: 6:00 - 1:00"
      ]},
      { tipo: "tip", texto: "Compra la tarjeta Viva Viagem en cualquier estacion (0.50 euros) y cargala con el billete. Puedes usarla tambien para metro y buses en Lisboa." },
      { tipo: "subtitulo", texto: "Opcion 2: Tour organizado" },
      { tipo: "parrafo", texto: "Si no quieres complicarte, los tours incluyen transporte, guia, y a veces entradas. Cuestan entre 50-80 euros pero te ahorran planificar." },
      { tipo: "lista", items: [
        "Ventaja: Todo organizado, no piensas en nada",
        "Desventaja: Poco tiempo en cada sitio, grupos grandes",
        "Precio: 50-80 EUR por persona",
        "Duracion: 8 horas aproximadamente"
      ]},
      { tipo: "subtitulo", texto: "Opcion 3: Coche de alquiler" },
      { tipo: "parrafo", texto: "Solo si vais varios y quereis flexibilidad total. El parking en Sintra es dificil y caro en verano. No lo recomiendo para un dia." },
      { tipo: "subtitulo", texto: "Una vez en Sintra: como moverse" },
      { tipo: "parrafo", texto: "El pueblo de Sintra es pequeno, pero los palacios estan en la montana. Tienes dos opciones:" },
      { tipo: "lista", items: [
        "Bus 434: Circuito turistico que conecta estacion-pueblo-Pena-Moorish Castle. 7 euros todo el dia.",
        "Andando: Desde el pueblo al Palacio da Pena son 45 minutos subiendo. Duro pero bonito.",
        "Tuk-tuk: 30-40 euros el recorrido completo. Negociable."
      ]},
      { tipo: "tip", texto: "Compra las entradas online con antelacion. En verano las colas son de 1-2 horas para el Palacio da Pena." },
      { tipo: "subtitulo", texto: "Itinerario recomendado" },
      { tipo: "lista", items: [
        "8:30 - Tren desde Rossio",
        "9:15 - Llegas a Sintra, bus 434 directo a Pena",
        "9:45-12:00 - Palacio da Pena (2 horas minimo)",
        "12:00-13:00 - Castelo dos Mouros (opcional, vistas increibles)",
        "13:30 - Baja al pueblo, come en Casa Piriquita (los famosos travesseiros)",
        "15:00-16:30 - Quinta da Regaleira (jardines y grutas)",
        "17:00 - Tren de vuelta a Lisboa"
      ]},
      { tipo: "parrafo", texto: "Este itinerario y muchos mas detalles estan en nuestro pack de 3 dias, que incluye Sintra con mapas y horarios optimizados." }
    ]
  },
  "barrios-lisboa-donde-alojarse": {
    titulo: "Dónde alojarse en Lisboa: guía honesta barrio a barrio",
    seoTitle: "Dónde alojarse en Lisboa | Barrio a barrio",
    descripcion: "Analizamos cada barrio de Lisboa para ayudarte a elegir dónde quedarte: Baixa, Alfama, Bairro Alto, Príncipe Real, Intendente y Belém. Precios reales, pros, contras y para quién es ideal cada zona.",
    imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200",
    imageAlt: "Dos viajeros con mochila caminando por una calle residencial de Lisboa",
    categoria: "Alojamiento",
    fecha: "20 Ene 2026",
    minutos: 13,
    contenido: [
      { tipo: "parrafo", texto: "La primera vez que reservé alojamiento en Lisboa lo hice guiándome exclusivamente por el precio y las fotos. El apartamento era precioso, las reseñas impecables, y la tarifa imbatible. Lo que no vi fue que estaba al final de una calle de empedrado con una pendiente del 22%, a quince minutos a pie cuesta arriba desde el metro más cercano. Llegué con la maleta de veinte kilos después de un vuelo nocturno y tardé veinte minutos en cubrir esos trescientos metros." },
      { tipo: "parrafo", texto: "Lisboa es una ciudad de siete colinas. No es un tópico turístico ni una metáfora: es topografía real que afecta directamente a tu experiencia diaria dependiendo de dónde te alojes. Esta guía nace de ese aprendizaje y de años de conocer la ciudad barrio a barrio, probando distintas zonas en distintos momentos del año, para ayudarte a tomar la decisión correcta desde el primer día." },
      { tipo: "subtitulo", texto: "El factor que nadie te cuenta: las colinas" },
      { tipo: "parrafo", texto: "Antes de hablar de barrios, hay que entender la geografía. Lisboa tiene zonas completamente planas —fundamentalmente la Baixa, el frente del río, y los accesos al metro— y zonas con pendientes brutales que hacen que las maletas con ruedas sean prácticamente inútiles. Alfama, Graça, Mouraria y parte del Bairro Alto entran en la categoría de «subidas que te recordarán durante días»." },
      { tipo: "parrafo", texto: "Si viajas con movilidad reducida, ancianos, o niños pequeños en carrito, este factor es decisivo. Si eres viajero activo y disfrutas caminar, los barrios altos ofrecen autenticidad y vistas que las zonas planas no tienen. Ninguna opción es objetivamente mejor: depende de tus prioridades." },
      { tipo: "subtitulo", texto: "Baixa-Chiado: el corazón práctico de Lisboa" },
      { tipo: "parrafo", texto: "La Baixa es el único barrio grande de Lisboa que el Marqués de Pombal reconstruyó en cuadrícula perfecta después del terremoto de 1755. El resultado es una zona completamente plana, con calles anchas, metro en varias esquinas, y todos los servicios a mano. No es el Lisboa más romántico, pero es el más cómodo para un primer viaje." },
      { tipo: "parrafo", texto: "El Chiado, la zona que asciende suavemente hacia el Bairro Alto, añade una capa de sofisticación cultural: librerías centenarias, teatros, tiendas de diseño portugués, y los mejores cafés de la ciudad. La combinación Baixa-Chiado ofrece comodidad logística sin renunciar completamente al ambiente de barrio." },
      { tipo: "lista", items: [
        "Terreno: completamente plano, ideal con maletas o movilidad reducida",
        "Transporte: metro en Baixa-Chiado, Rossio y Cais do Sodré, autobuses frecuentes",
        "Precio medio alojamiento: 90-160 EUR por noche",
        "Puntos fuertes: céntrico, conexiones inmejorables, todo accesible a pie",
        "Puntos débiles: muy turístico, restaurantes caros en la zona peatonal, poco ambiente local nocturno",
        "Mejor para: primera visita, familias, viajes cortos, movilidad reducida"
      ]},
      { tipo: "tip", texto: "Si te alojas en la Baixa, busca apartamentos en las calles paralelas a la Rua Augusta, no en la zona peatonal. Estarás igual de bien ubicado con menos ruido de grupos turísticos y precios más razonables." },
      { tipo: "subtitulo", texto: "Alfama: la postal de Lisboa, pero con trampa" },
      { tipo: "parrafo", texto: "Alfama es la imagen que todo el mundo tiene de Lisboa: callejuelas con ropa tendida, azulejos desconchados, el sonido del fado escapando de las tascas, y el tranvía 28 trepando por pendientes imposibles. Es el barrio más fotogénico de la ciudad y también el más exigente para vivir en él durante unos días." },
      { tipo: "parrafo", texto: "Las pendientes de Alfama no son decorativas. Son escalinatas largas, adoquines irregulares, y calles que suben sin parar desde el río hasta el Castillo. Si te alojas aquí, calculará parte de tu energía diaria en superar desniveles. Por otra parte, despertarte con vistas al Tajo desde la terraza de un apartamento en Alfama es una experiencia que no da ningún otro barrio de la ciudad." },
      { tipo: "lista", items: [
        "Terreno: muy empinado, muchas escalinatas, difícil con maletas grandes",
        "Transporte: tranvía 28 (lento y lleno), autobuses esporádicos, a pie desde el metro de Martim Moniz (15 min cuesta arriba)",
        "Precio medio alojamiento: 75-140 EUR por noche",
        "Puntos fuertes: autenticidad máxima, fado, miradores increíbles, ambiente romántico",
        "Puntos débiles: acceso complicado, ruido del tranvía de noche, cuestas agotadoras",
        "Mejor para: parejas en segunda visita, fotógrafos, viajeros que buscan autenticidad sobre comodidad"
      ]},
      { tipo: "subtitulo", texto: "Bairro Alto y Chiado: el barrio de los extremos" },
      { tipo: "parrafo", texto: "El Bairro Alto es literalmente el «barrio alto» de Lisboa: sube por las colinas al oeste del Chiado y transforma su personalidad radicalmente según la hora. De día es un barrio tranquilo de calles angostas, lavanderías de barrio, gatos dormitando en los portales y vecinos que llevan décadas viviendo aquí. De noche, especialmente de jueves a sábado, se convierte en el epicentro de la vida nocturna de la ciudad." },
      { tipo: "parrafo", texto: "Alojarse aquí tiene una paradoja: si disfrutas la fiesta, estarás en el centro de todo pero dormirás poco. Si prefieres tranquilidad, tendrás ruido hasta las cuatro de la mañana en fin de semana. La solución para quienes buscan el ambiente del barrio sin la noche loca es quedarse en el Chiado, la zona de conexión entre la Baixa y el Bairro Alto, que mantiene el carácter de barrio sin el exceso nocturno." },
      { tipo: "lista", items: [
        "Terreno: pendientes moderadas, más manejable que Alfama",
        "Transporte: metro Chiado y Baixa-Chiado, elevador de Santa Justa",
        "Precio medio alojamiento: 70-130 EUR por noche",
        "Puntos fuertes: ambiente joven, bares y restaurantes, buena ubicación para explorar",
        "Puntos débiles: ruido nocturno intenso jueves-sábado, menos auténtico que zonas más residenciales",
        "Mejor para: grupos de amigos, viajeros jóvenes, amantes de la vida nocturna"
      ]},
      { tipo: "subtitulo", texto: "Príncipe Real: el barrio para quedarse más tiempo" },
      { tipo: "parrafo", texto: "Príncipe Real es el barrio donde viven los lisboetas que pueden permitírselo. Diseñadores, profesionales creativos, expats de largo recorrido. Tiene un jardín central con mercado de fin de semana, tiendas de decoración y moda independiente, los mejores brunch de la ciudad, y una atmósfera que combina lo residencial con lo sofisticado sin caer en el exceso turístico." },
      { tipo: "parrafo", texto: "El precio refleja su popularidad: alojarse aquí cuesta más que en otras zonas equivalentes, y las opciones son más limitadas porque hay menos oferta hotelera y más apartamentos de temporada que se van a largo plazo. Sin embargo, para estancias de cinco días o más, es el barrio que más se parece a vivir en Lisboa en lugar de visitarla." },
      { tipo: "lista", items: [
        "Terreno: pendiente moderada, más llevadero que Alfama",
        "Transporte: metro Rato o Baixa-Chiado, autobuses frecuentes",
        "Precio medio alojamiento: 110-190 EUR por noche",
        "Puntos fuertes: ambiente residencial auténtico, excelente gastronomía, tranquilo",
        "Puntos débiles: más caro, menos oferta de alojamiento, alejado de algunos monumentos",
        "Mejor para: viajes largos, parejas que buscan ambiente de barrio, segunda o tercera visita"
      ]},
      { tipo: "subtitulo", texto: "Intendente y Mouraria: la Lisboa que se está descubriendo" },
      { tipo: "parrafo", texto: "Hace diez años, pocos extranjeros pedían alojamiento en Intendente o Mouraria. Eran barrios trabajadores, multiculturales, con una reputación que los guías de viaje preferían ignorar. Hoy son las zonas de mayor crecimiento en calidad de alojamiento y gastronomía de Lisboa, manteniendo todavía un carácter genuino que los barrios más turísticos han perdido." },
      { tipo: "parrafo", texto: "Mouraria es el barrio de origen del fado, más antiguo que Alfama en esa tradición. Sus tascas son de las más auténticas de la ciudad. Intendente, la plaza central del área, ha experimentado una transformación ordenada que ha traído cafés de especialidad, galerías y tiendas de diseño sin desplazar a los vecinos de siempre. Los precios son entre un 20 y un 30% más bajos que en el Chiado por un nivel de autenticidad mayor." },
      { tipo: "lista", items: [
        "Terreno: mezcla de zonas planas y pendientes moderadas",
        "Transporte: metro Intendente y Martim Moniz, autobuses frecuentes",
        "Precio medio alojamiento: 60-110 EUR por noche",
        "Puntos fuertes: autenticidad, precios más bajos, gastronomía excelente, en proceso de descubrimiento",
        "Puntos débiles: menos monumentos a pie, zona en transición (convive lo nuevo y lo antiguo)",
        "Mejor para: viajeros con experiencia, quienes buscan Lisboa fuera del circuito turístico"
      ]},
      { tipo: "subtitulo", texto: "Belém: la Lisboa monumental junto al río" },
      { tipo: "parrafo", texto: "Belém no es exactamente un barrio en el sentido urbano: es una extensión al oeste de Lisboa, junto al Tajo, donde el Marqués de Pombal concentró los grandes monumentos de la era de los Descubrimientos. La Torre de Belém, el Monasterio de los Jerónimos, el Padrão dos Descobrimentos, el Centro Cultural de Belém y los pastéis originales de la Fábrica Antiga están todos en un radio de diez minutos a pie." },
      { tipo: "parrafo", texto: "El problema de alojarse en Belém es que cuando se hace de noche y los monumentos cierran, el barrio queda prácticamente muerto. Los restaurantes del paseo marítimo son correctos pero orientados al turismo de paso. Para explorar Alfama, el Chiado o el Bairro Alto necesitarás coger el tranvía 15E o un Uber. Es la zona perfecta para pasar el día, pero un poco solitaria para quedarse a dormir a menos que busques exactamente esa tranquilidad." },
      { tipo: "lista", items: [
        "Terreno: completamente plano, junto al río",
        "Transporte: tranvía 15E al centro (25 min), autobuses, tren de cercanías",
        "Precio medio alojamiento: 75-145 EUR por noche",
        "Puntos fuertes: tranquilidad, monumentos a pie, paseo marítimo, sin ruido nocturno",
        "Puntos débiles: alejado del centro animado, poco ambiente nocturno, dependencia del transporte",
        "Mejor para: familias con niños, amantes de la historia, quienes valoran la tranquilidad"
      ]},
      { tipo: "subtitulo", texto: "Mi recomendación final según tu perfil" },
      { tipo: "parrafo", texto: "Primera vez en Lisboa con 2-3 días: Baixa-Chiado sin dudarlo. La comodidad logística en un primer viaje vale más que la autenticidad de un barrio. Tendrás todo a pie, el transporte funciona solo, y podrás dedicar tu energía a descubrir la ciudad en lugar de a encontrar cómo llegar a ella." },
      { tipo: "parrafo", texto: "Segunda visita o más de cuatro días: Príncipe Real o Intendente. Ya conoces los monumentos principales y puedes permitirte el lujo de vivir más despacio, desayunar como un local, perderte por calles sin agenda fija. Esa es la Lisboa que más engancha." },
      { tipo: "parrafo", texto: "Pareja romántica que busca la postal: Alfama, asumiendo las cuestas como parte de la experiencia. El esfuerzo compensa cuando abres las persianas con el Tajo de fondo y el silencio del amanecer antes de que lleguen los grupos de turistas." }
    ]
  },
  "pasteles-de-belem": {
    titulo: "Pastéis de Belém: historia, secretos y la forma correcta de comerlos",
    seoTitle: "Pastel de Belém o pastel de nata: diferencias, historia y cola",
    descripcion: "La receta que llevan custodiando desde 1837, por qué no es lo mismo que un pastel de nata cualquiera, y cómo evitar la cola sin renunciar a la experiencia.",
    imagen: "/images/actividades/pasteis-de-belem.webp",
    imageAlt: "Cuatro pastéis de Belém en un plato, junto a la caja azul de la pastelería",
    categoria: "Gastronomía",
    fecha: "28 Nov 2024",
    minutos: 11,
    links: [
      { href: "/blog/monasterio-jeronimos-entradas", label: "Monasterio de los Jerónimos: entradas y horarios" },
      { href: "/blog/belem-barrio-guia", label: "Qué ver en Belém" },
      { href: "/blog/belem-antes-de-1940", label: "Enfrente de los Pastéis de Belém había un barrio" },
    ],
    fuentes: [
      { label: "Pastéis de Belém — horarios y la pastelería original", href: "https://pasteisdebelem.pt/" },
      { label: "Pastéis de Belém — contacto y horario oficial", href: "https://pasteisdebelem.pt/contactos/" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Hay una imagen que se repite cada mañana frente al número 84-92 de la Rua de Belém: decenas de personas formando una cola que serpentea por la acera, consultando relojes, estirando cuellos para calcular cuánto falta. Desde 1837, la Fábrica dos Pastéis de Belém lleva provocando esta escena con un producto aparentemente simple: un hojaldre crujiente relleno de crema de huevo." },
      { tipo: "parrafo", texto: "Pero llamarlo 'simple' sería injusto. La receta original, creada por los monjes del Monasterio de los Jerónimos antes de la extinción de las órdenes religiosas, se sigue guardando en secreto. Según la propia casa, solo la conocen los maestros pasteleros que trabajan en la «oficina do segredo», la sala cerrada donde se prepara. Lo de que solo la saben tres personas que nunca viajan juntas es una leyenda que se repite mucho, pero la casa no lo confirma." },
      { tipo: "enlace", texto: "La ficha de la pastelería reúne la ubicación y los datos prácticos para combinar la parada con los monumentos de Belém.", href: "/actividades/pasteis-de-belem", label: "Planificar la visita a Pastéis de Belém" },
      { tipo: "subtitulo", texto: "Pastel de Belém versus pastel de nata: no son lo mismo" },
      { tipo: "parrafo", texto: "Esta distinción genera confusión entre los visitantes, pero los portugueses la tienen clarísima. Pastel de nata es el nombre genérico del dulce: base de hojaldre, crema de huevo, toque caramelizado arriba. Puedes encontrarlo en cualquier pastelería del país, con calidades que van de lo sublime a lo industrial." },
      { tipo: "parrafo", texto: "Pastel de Belém, en cambio, es una marca registrada (Pastéis de Belém®), no una denominación de origen. Solo se vende con ese nombre el que sale de esta fábrica concreta, elaborado con la receta original del monasterio. La diferencia se nota al morder: el hojaldre es más delicado, con capas finísimas que crujen sin deshacerse; la crema tiene una textura más densa y un sabor que recuerda vagamente a canela aunque no la lleve dentro; el caramelizado superior forma burbujas doradas que contrastan con la suavidad del relleno." },
      { tipo: "parrafo", texto: "¿Merece la pena la cola por esa diferencia? Depende de lo que busques. Un buen pastel de nata de Manteigaria puede gustarte igual, pero comerlo en el salón centenario de Belém, rodeado de azulejos del siglo XIX y con casi dos siglos de oficio detrás (la casa abrió en 1837), no se repite en otro sitio. Yo no me voy de Belém sin comerme unos pastéis de nata." },
      { tipo: "parrafo", texto: "Yo me los como en cualquier sitio: para mí es el dulce más rico que hay." },
      { tipo: "subtitulo", texto: "Cómo funciona la cola (y cómo esquivarla)" },
      { tipo: "parrafo", texto: "El local tiene dos colas separadas que la mayoría de visitantes no distingue. La cola exterior, la que serpentea por la calle, es para comprar pasteles para llevar. Aquí puedes pedir una caja de seis, doce o más unidades, pagar, y marcharte. Suele moverse relativamente rápido porque las transacciones son breves." },
      { tipo: "parrafo", texto: "La otra cola, menos visible, da acceso al salón interior. Aquí te sientas, te traen los pasteles calientes en un plato con los dispensadores de canela y azúcar, y puedes acompañarlos de café, zumo o incluso un vino de Madeira si te sientes decadente a media mañana. Esta cola paradójicamente suele ser más corta, porque muchos visitantes no saben que existe." },
      { tipo: "parrafo", texto: "Si vas a comerlos allí, no hagas la cola de la calle, que es la de llevar: entra directo a las salas. Una vez sentado tardan algo más en servirte, pero el precio es el mismo (1,60 € el pastel)." },
      { tipo: "subtitulo", texto: "Los horarios que los lisboetas conocen" },
      { tipo: "parrafo", texto: "Abre todos los días de 08:00 a 21:00; del 1 de julio al 30 de septiembre cierra a las 22:00, y el 24, 25 y 31 de diciembre y el 1 de enero cierra a las 19:00. Pero no todas las horas son iguales. El pico máximo de afluencia ocurre entre las once de la mañana y las cuatro de la tarde, cuando coinciden los grupos organizados que visitan el monasterio, las familias que vienen de excursión, y los cruceristas que desembarcan en masa." },
      { tipo: "parrafo", texto: "Las ventanas de tranquilidad son predecibles: primera hora de la mañana (entre ocho y nueve y media) y última hora de la tarde (a partir de las siete). Entre semana siempre hay menos gente que los fines de semana. Y los días de lluvia, curiosamente, son los mejores: muchos visitantes cancelan planes de exterior, y el local queda sorprendentemente vacío para lo habitual." },
      { tipo: "tip", texto: "Si llegas temprano entre semana, puedes sentarte en el salón del fondo —el menos conocido— y disfrutar de los pasteles en soledad casi monástica." },
      { tipo: "subtitulo", texto: "El ritual de comerlos correctamente" },
      { tipo: "parrafo", texto: "Hay una forma correcta y muchas formas incorrectas de disfrutar un pastel de Belém. La correcta empieza por pedirlo caliente: si te lo traen tibio, devuélvelo educadamente y pide uno recién horneado. La diferencia entre un pastel caliente y uno que lleva diez minutos en la vitrina es abismal." },
      { tipo: "parrafo", texto: "Sobre la mesa encontrarás dos dispensadores: uno de canela en polvo y otro de azúcar glas. La tradición dicta espolvorear ambos generosamente sobre el pastel. Algunos puristas argumentan que la canela interfiere con el sabor original de la crema, pero la combinación de dulce, especiado y cremoso es precisamente lo que ha convertido este dulce en leyenda." },
      { tipo: "parrafo", texto: "El primer bocado es crucial: tiene que incluir hojaldre, crema y la capa caramelizada superior. Cerrar los ojos ayuda a concentrarse en las texturas. Si al terminar no te has manchado los dedos de crema y azúcar, probablemente lo hayas comido con demasiada cautela." },
      { tipo: "subtitulo", texto: "Los salones interiores: viaje en el tiempo" },
      { tipo: "parrafo", texto: "Más allá del mostrador de venta, el local se extiende en una serie de salones que parecen congelados en el tiempo. Los azulejos azules y blancos que cubren las paredes datan del siglo XIX. Las mesas de mármol han sostenido millones de platitos con pasteles. La luz natural que entra por los patios interiores crea una atmósfera de café literario antiguo." },
      { tipo: "parrafo", texto: "Hay varios salones con ambientes diferentes: el primero es el más concurrido, el del fondo el más tranquilo, y hay uno con vistas a la fábrica donde puedes observar a los pasteleros trabajando a través de un cristal. Este último suele tener una cola específica pero merece la espera si te interesa ver el proceso artesanal." },
      { tipo: "subtitulo", texto: "¿Cuántos pedir? La eterna pregunta" },
      { tipo: "parrafo", texto: "Para empezar, con dos suele bastar. Son pequeños, caben en la palma de la mano, pero la crema de huevo llena más de lo que parece." },
      { tipo: "parrafo", texto: "Si compras para llevar, ten en cuenta que aguantan bien unas horas pero pierden mucho al día siguiente. El hojaldre se humedece con el tiempo y la magia del crujiente desaparece. Lo ideal es comprarlos justo antes de consumirlos, aunque eso implique hacer cola dos veces si quieres repetir por la tarde." },
      { tipo: "parrafo", texto: "Algunos visitantes compran cajas para llevar a casa de regalo. Funcionan si el viaje es corto, pero atravesar un aeropuerto y un vuelo en bodega no les sienta bien. Si quieres regalar la experiencia, mejor compra la lata decorativa que venden en la tienda: no incluye pasteles reales, pero al menos no llegarán aplastados." }
    ]
  },
  "mejores-pasteles-nata-lisboa": {
    titulo: "Los mejores pasteles de nata de Lisboa",
    descripcion: "Qué hace bueno un pastel de nata y algunas pastelerías conocidas de Lisboa donde probarlo.",
    imagen: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200",
    imageAlt: "Calle empinada de Lisboa entre fachadas de azulejo, bajando hacia el río Tajo",
    categoria: "Gastronomía",
    fecha: "8 Dic 2024",
    minutos: 5,
    contenido: [
      { tipo: "parrafo", texto: "El pastel de nata es el dulce mas famoso de Portugal, y en Lisboa hay cientos de sitios donde probarlo. Pero no todos son iguales. Aquí tienes qué mirar y algunas de las pastelerías más conocidas." },
      { tipo: "subtitulo", texto: "Que hace un buen pastel de nata?" },
      { tipo: "lista", items: [
        "Hojaldre crujiente, no blando ni aceitoso",
        "Crema densa pero cremosa, no liquida",
        "Puntos quemados arriba (caramelizado)",
        "Recien hecho, templado, no frio de nevera"
      ]},
      { tipo: "subtitulo", texto: "1. Manteigaria" },
      { tipo: "parrafo", texto: "Los hacen a la vista, siempre calientes, hojaldre perfecto. Hay dos locales: Chiado y Time Out Market. El de Chiado es mas autentico." },
      { tipo: "lista", items: [
        "Precio: 1.40 EUR",
        "Direccion: Rua do Loreto 2, Chiado",
        "Tip: Ve a media tarde, menos cola"
      ]},
      { tipo: "subtitulo", texto: "2. Pasteis de Belem" },
      { tipo: "parrafo", texto: "El mas famoso, con la receta original del Monasterio de los Jeronimos. Buenos, pero la cola puede ser de 30 minutos. Merecen la pena al menos una vez, especialmente comidos dentro del local historico." },
      { tipo: "lista", items: [
        "Precio: 1.30 EUR",
        "Direccion: Rua de Belem 84-92",
        "Tip: La cola de takeaway es mas rapida que la del salon"
      ]},
      { tipo: "subtitulo", texto: "3. Fabrica da Nata" },
      { tipo: "parrafo", texto: "Cadena moderna con varios locales. Consistentemente buenos, nunca espectaculares. Util porque siempre hay uno cerca y raramente hay cola." },
      { tipo: "subtitulo", texto: "4. Confeitaria Nacional" },
      { tipo: "parrafo", texto: "La pasteleria mas antigua de Lisboa (1829). Los pasteles de nata no son los mejores, pero el local historico y otros dulces tradicionales merecen la visita." },
      { tipo: "subtitulo", texto: "5. Aloma" },
      { tipo: "parrafo", texto: "Fuera del centro turistico (Campo de Ourique). Gano premio al mejor pastel de nata de Lisboa. Merece el viaje si te tomas en serio los dulces." },
      { tipo: "subtitulo", texto: "Pastelerias a evitar" },
      { tipo: "parrafo", texto: "Cualquier sitio que tenga los pasteles en nevera o que esten frios. Cualquier pasteleria en Rossio o la Baixa muy turistica. Si ves 'pastel de nata' a 3 euros, huye." },
      { tipo: "tip", texto: "El pastel de nata se come templado, con canela y azucar glass por encima. Pidelo siempre 'com canela'." },
      { tipo: "subtitulo", texto: "Bonus: Pastel de nata vegano" },
      { tipo: "parrafo", texto: "Si eres vegano, Copenhagen Coffee Lab en Principe Real tiene una version vegana bastante decente. No es igual, pero es una alternativa." }
    ]
  },
  "mejor-epoca-visitar-lisboa": {
    titulo: "Mejor época para visitar Lisboa: clima y qué cambia cada mes",
    seoTitle: "Mejor época para visitar Lisboa: clima y meses",
    metaDescription: "Cuándo viajar a Lisboa según clima: temperaturas y lluvia oficiales de IPMA, meses más secos, primavera, verano, otoño e invierno.",
    descripcion: "En mayo, la máxima media en Lisboa es de 23,1 °C. En septiembre sube a 26,6 °C. Para elegir entre los dos meses importa cuánto tiempo vas a pasar caminando al sol.",
    imagen: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    imageAlt: "Gente sentada en un mirador de Lisboa al atardecer, con el castillo sobre la colina al fondo",
    categoria: "Planificación",
    fecha: "25 Nov 2024",
    fechaActualizacion: "Actualizado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 9,
    links: [
      { href: "/blog/lisboa-cuando-llueve", label: "Qué hacer en Lisboa cuando llueve" },
      { href: "/blog/playas-cerca-lisboa", label: "Qué playa elegir cerca de Lisboa" },
      { href: "/blog/festivales-eventos-lisboa-2026", label: "Eventos y festivales en Lisboa" },
      { href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa" },
    ],
    fuentes: [
      { label: "IPMA — Normal Climatológica Lisboa / Instituto Geofísico 1991-2020", href: "https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GEOFISICO.pdf" },
      { label: "IPMA — Normais climatológicas 1991-2020", href: "https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/" },
      { label: "Visit Lisboa — Festas de Lisboa", href: "https://www.visitlisboa.com/pt-pt/eventos/festas-de-lisboa-1" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Para recorrer Lisboa a pie elegiría mayo o septiembre. Si quieres pasar varios días en la playa, julio y agosto son los meses más secos. En invierno puedes encontrar buenas tardes para pasear, pero conviene tener a mano un museo o un mercado cubierto por si llueve." },
      { tipo: "parrafo", texto: "Para comparar lo que cuesta el viaje, busca el mismo vuelo y el mismo alojamiento en las dos fechas que barajas. Las medias de temperatura y lluvia sirven para preparar la maleta. Dicen poco de lo que te va a costar el hotel o de la gente que habrá en la calle." },

      { tipo: "subtitulo", texto: "Qué dicen los datos oficiales del clima de Lisboa" },
      { tipo: "parrafo", texto: "Las normales climatológicas 1991-2020 del IPMA para Lisboa muestran un patrón muy claro: verano seco y cálido, otoño e invierno bastante más lluviosos y primavera de transición. La máxima media diaria pasa de 15,1 °C en enero a 28,8 °C en agosto; en mayo es 23,1 °C y en septiembre 26,6 °C." },
      { tipo: "parrafo", texto: "La lluvia cambia todavía más. El IPMA registra una media mensual de solo 2,6 mm en julio y 5,4 mm en agosto, frente a 110,6 mm en octubre, 133,9 mm en noviembre y 108,5 mm en diciembre. Son promedios climáticos, no una previsión para tu viaje: una semana concreta puede comportarse de manera distinta." },

      { tipo: "subtitulo", texto: "Mayo y septiembre: el equilibrio más fácil para caminar" },
      { tipo: "parrafo", texto: "Si tu prioridad es recorrer barrios, miradores y Belém a pie, mayo y septiembre evitan los extremos más claros del calendario climático. En mayo la máxima media es 23,1 °C y la precipitación mensual media 57,8 mm; en septiembre son 26,6 °C y 38,6 mm." },
      { tipo: "parrafo", texto: "No llamaría a esos meses «temporada perfecta» porque el precio del alojamiento y la cantidad de gente no se deducen de una normal climática. Lo que sí puede decirse es que, históricamente, ofrecen temperaturas más moderadas que julio y agosto y bastante menos lluvia que octubre, noviembre o diciembre." },

      { tipo: "subtitulo", texto: "Junio: clima seco y una Lisboa distinta por las fiestas" },
      { tipo: "parrafo", texto: "Junio ya entra en el tramo seco: el IPMA registra 14,1 mm de precipitación media mensual y una máxima media diaria de 26,1 °C. Además, las Festas de Lisboa ocupan buena parte del mes con arraiais, música, sardinas y celebraciones de Santo António en barrios como Alfama, Bica, Bairro Alto, Castelo y Mouraria." },
      { tipo: "parrafo", texto: "En junio, la calle donde duermes importa tanto como el barrio. Si quieres salir a los arraiais, mira dónde se montan los escenarios. Si prefieres descansar, pregunta al alojamiento si las ventanas dan a una plaza con música. El programa de las Festas de Lisboa cambia cada año." },

      { tipo: "subtitulo", texto: "Julio y agosto: los más secos, pero también los más calurosos" },
      { tipo: "parrafo", texto: "Julio y agosto son la opción más previsible si tu prioridad es minimizar la lluvia. En las normales del IPMA, julio tiene 0,6 días al mes con al menos 1 mm de precipitación y agosto 1,1. Las máximas medias son 28,2 °C y 28,8 °C, respectivamente." },
      { tipo: "parrafo", texto: "Eso funciona bien para combinar Lisboa con costa, pero cambia cómo conviene organizar la ciudad: caminatas largas por Alfama o Graça son más cómodas temprano o al final de la tarde que en las horas centrales. Si la playa pesa mucho en la decisión, compara primero el acceso; no todas las playas cercanas requieren el mismo tiempo de transporte." },
      { tipo: "enlace", texto: "Carcavelos, Caparica, Adraga y Arrábida resuelven días de playa muy distintos. Aquí están comparadas por logística.", href: "/blog/playas-cerca-lisboa", label: "Playas cerca de Lisboa" },

      { tipo: "subtitulo", texto: "Octubre y noviembre: baja la temperatura y sube claramente la lluvia" },
      { tipo: "parrafo", texto: "Octubre todavía tiene una máxima media agradable de 22,8 °C, pero la precipitación media mensual sube a 110,6 mm. Noviembre baja a 18,1 °C de máxima media y es el mes más lluvioso de la normal utilizada, con 133,9 mm." },
      { tipo: "parrafo", texto: "Eso no convierte el otoño en una mala época. Sí significa que un itinerario basado únicamente en miradores, terrazas y caminatas necesita alternativas cubiertas. Oceanário, museos, mercados y cafés funcionan mejor como plan B que intentar mantener una ruta exterior bajo lluvia fuerte." },
      { tipo: "enlace", texto: "Si el pronóstico cambia cuando ya estás en Lisboa, esta guía reorganiza el día sin perderlo.", href: "/blog/lisboa-cuando-llueve", label: "Qué hacer en Lisboa cuando llueve" },

      { tipo: "subtitulo", texto: "Diciembre, enero y febrero: invierno suave no significa invierno seco" },
      { tipo: "parrafo", texto: "En enero, la máxima media diaria es 15,1 °C y la mínima media 8,6 °C; en febrero, 16,4 °C y 9,1 °C. Son cifras mucho más suaves que las de muchas ciudades europeas, pero la lluvia es parte real del invierno: enero promedia 103,8 mm y unos 10 días con al menos 1 mm de precipitación." },
      { tipo: "parrafo", texto: "Por eso no prometería «chaparrones de veinte minutos» ni sol inmediato después de cada lluvia. Lleva una capa impermeable y calzado que agarre bien: la calçada portuguesa mojada puede ser incómoda, especialmente en pendientes." },
      { tipo: "enlace", texto: "Si vienes en enero: horas de luz, qué cierra el 1 de enero y los lunes, y horarios de invierno de las visitas principales.", href: "/blog/lisboa-en-enero", label: "Lisboa en enero" },

      { tipo: "subtitulo", texto: "Marzo y abril: primavera temprana con más incertidumbre" },
      { tipo: "parrafo", texto: "Marzo y abril ya suben hacia máximas medias de 18,9 °C y 20,4 °C, pero mantienen alrededor de 7,6 y 7,9 días al mes con al menos 1 mm de lluvia. Son meses razonables si prefieres temperaturas suaves y aceptas adaptar alguna jornada al tiempo." },
      { tipo: "parrafo", texto: "Semana Santa puede caer en marzo o abril y cambia de fecha cada año. Si viajas por esa celebración, mira el calendario específico y no reutilices programas de años anteriores." },
      { tipo: "enlace", texto: "En 2027 cae en marzo: Domingo de Ramos el 21 y Pascua el 28. Qué está confirmado y qué cambia para quien visita la ciudad.", href: "/blog/semana-santa-lisboa", label: "Semana Santa en Lisboa 2027" },

      { tipo: "subtitulo", texto: "Qué mes elegir según el viaje que quieres" },
      { tipo: "lista", items: [
        "Quiero caminar mucho sin el calor medio de julio/agosto: mayo o septiembre.",
        "Quiero minimizar la lluvia y combinar ciudad con playa: julio o agosto.",
        "Quiero vivir las Festas de Lisboa: junio, comprobando el programa anual.",
        "No me molesta la lluvia y prefiero temperaturas frescas: diciembre, enero o febrero.",
        "Quiero primavera y puedo adaptar algún día al tiempo: marzo o abril.",
        "Quiero otoño: septiembre es climáticamente más seco; octubre y noviembre exigen más plan B.",
      ] },

      { tipo: "subtitulo", texto: "Clima no es lo mismo que previsión" },
      { tipo: "parrafo", texto: "Las normales del IPMA describen cómo se comportó el clima durante décadas; no dicen si va a llover el martes de tu viaje. Úsalas para escoger mes. Cuando falten pocos días, cambia de herramienta y mira una previsión meteorológica actual." },
      { tipo: "parrafo", texto: "Tampoco usaría esta página para afirmar qué mes es siempre más barato. Cuando tengas fechas posibles, compara vuelos y alojamiento para esas fechas concretas. El mejor momento para viajar es el que encaja con lo que quieres hacer y con el precio que realmente encuentres, no con una cifra genérica de una guía." },
    ],
  },
    "que-ver-cascais-desde-lisboa": {
    titulo: "Cascais desde Lisboa: qué ver y cómo organizar el día",
    seoTitle: "Cascais desde Lisboa: qué ver y cómo ir",
    metaDescription: "Qué ver en Cascais desde Lisboa: tren, centro, Boca do Inferno, museos, playa y una ruta realista para organizar un día.",
    descripcion: "Cómo decidir si Cascais merece un día de tu viaje, cómo llegar desde Lisboa y qué combinar sin convertir la excursión en una carrera.",
    imagen: "/images/actividades/cascais-centro-historico.webp",
    imageAlt: "Letras de Cascais sobre la calçada portuguesa, frente al ayuntamiento del centro histórico",
    categoria: "Guías",
    fecha: "18 Nov 2024",
    fechaActualizacion: "Actualizado en septiembre de 2026",
    dateModified: "2026-09-23",
    minutos: 10,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa" },
      { href: "/blog/playas-cerca-lisboa", label: "Qué playa elegir cerca de Lisboa" },
      { href: "/blog/excursiones-desde-lisboa", label: "Comparar excursiones desde Lisboa" },
      { href: "/blog/sintra-desde-lisboa", label: "Cómo organizar Sintra" },
    ],
    fuentes: [
      { label: "Visit Cascais — información para visitantes", href: "https://www.visitcascais.com/en/visitor-information" },
      { label: "CP — alteraciones actuales en la Linha de Cascais", href: "https://cp.pt/info/pt/w/linha-de-cascais-servico-rodoviario" },
      { label: "Visit Cascais — Boca do Inferno", href: "https://www.visitcascais.com/en/partners/boca-do-inferno" },
      { label: "Visit Cascais — Casa das Histórias Paula Rego", href: "https://www.visitcascais.com/en/partners/casa-das-historias-paula-rego" },
      { label: "Visit Cascais — Museu Condes de Castro Guimarães", href: "https://www.visitcascais.com/en/partners/museu-condes-de-castro-guimaraes" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Cascais merece la excursión cuando quieres cambiar las colinas de Lisboa por costa, paseo marítimo y un centro pequeño que se recorre sin demasiada logística. Para una primera visita de solo dos días no la pondría por delante de Lisboa; con cuatro o cinco días, encaja mucho mejor." },
      { tipo: "parrafo", texto: "La ventaja es que no necesitas construir el día alrededor de una lista larga de monumentos. Puedes combinar centro, mar y una sola visita cultural. El error habitual es añadir Cascais, Cabo da Roca y Sintra como si fueran tres paradas pequeñas: en el mapa parecen próximas, pero juntas convierten el día en transporte y reloj." },

      { tipo: "subtitulo", texto: "Cómo ir de Lisboa a Cascais ahora" },
      { tipo: "parrafo", texto: "La conexión habitual es la Linha de Cascais de CP desde Cais do Sodré. Visit Cascais calcula alrededor de 40 minutos en tren en condiciones normales. Antes de salir, comprueba CP: durante las obras de modernización hay franjas concretas con transbordo en autobús entre Caxias y Cascais." },
      { tipo: "parrafo", texto: "A 23 de septiembre de 2026, CP mantiene esos transbordos durante interrupciones totales desde las 21:50 en días laborables, desde las 20:50 los sábados y en determinadas franjas de los domingos. Fuera de esos periodos indica que los trenes circulan normalmente. Si tu plan es volver de noche, esta comprobación importa más que memorizar un horario de una guía." },
      { tipo: "enlace", texto: "Si todavía no tienes claro cómo encajar trenes, metro y desplazamientos urbanos durante el viaje, usa primero esta guía.", href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa en 2026" },

      { tipo: "subtitulo", texto: "Empieza por el centro y decide después cuánto mar quieres" },
      { tipo: "parrafo", texto: "Desde la estación puedes entrar directamente al centro de Cascais y orientarte sin transporte adicional. La escala es parte del atractivo: plazas, calles comerciales y la bahía quedan lo bastante cerca como para caminar sin convertir la llegada en otro traslado." },
      { tipo: "parrafo", texto: "No hace falta marcar diez puntos. Usa el centro como primera parte del día y deja la segunda para una decisión: museo, paseo costero o playa. Esa elección cambia mucho más la experiencia que sumar otra iglesia o otro mirador a una lista." },

      { tipo: "subtitulo", texto: "Si quieres cultura: elige un museo, no tres" },
      { tipo: "parrafo", texto: "Casa das Histórias Paula Rego tiene sentido si te interesa arte contemporáneo portugués. El edificio fue diseñado por Eduardo Souto de Moura y el museo reúne obra de Paula Rego y Victor Willing, además de exposiciones temporales." },
      { tipo: "parrafo", texto: "El Museu Condes de Castro Guimarães ofrece otra lectura: una casa histórica junto al mar, con artes decorativas, mobiliario indoportugués, biblioteca y el entorno del Parque Marechal Carmona. No son dos versiones del mismo museo. Elige según si prefieres arte del siglo XX o una casa histórica y su colección." },

      { tipo: "subtitulo", texto: "Boca do Inferno: cuándo añadirla" },
      { tipo: "parrafo", texto: "Boca do Inferno es una formación rocosa abierta por la acción del Atlántico a pocos minutos del centro de Cascais. Visit Cascais señala que existe un paseo costero que la conecta con la zona central. Tiene sentido cuando quieres caminar junto al mar; tiene menos sentido si tu prioridad es pasar varias horas en la playa o entrar a museos." },
      { tipo: "parrafo", texto: "No necesitas convertirla en una excursión aparte. Funciona mejor como continuación del paseo después del centro y antes de regresar, siempre que el tiempo y el estado del mar acompañen." },

      { tipo: "subtitulo", texto: "¿Y la playa?" },
      { tipo: "parrafo", texto: "Cascais permite combinar visita y arena, pero si tu objetivo principal es un día completo de playa conviene comparar antes Carcavelos, Costa da Caparica o Arrábida. Elegir la costa por una foto suele producir desplazamientos innecesarios; elegirla por acceso y por el tipo de día que quieres funciona mejor." },
      { tipo: "enlace", texto: "Aquí comparo las opciones cercanas por acceso, esfuerzo y tipo de playa, sin tratarlas como un ranking absoluto.", href: "/blog/playas-cerca-lisboa", label: "Playas cerca de Lisboa: cuál elegir" },

      { tipo: "subtitulo", texto: "Una ruta realista para un día" },
      { tipo: "lista", items: [
        "Llega por la mañana y recorre primero el centro y la bahía.",
        "Elige una sola visita cultural: Casa das Histórias Paula Rego o Museu Condes de Castro Guimarães.",
        "Deja el paseo costero y Boca do Inferno para después, si todavía quieres caminar.",
        "Si prefieres playa, recorta el bloque cultural en vez de intentar hacerlo todo.",
        "Antes de volver a Lisboa, revisa CP si tu regreso cae en una franja nocturna afectada por las obras.",
      ] },

      { tipo: "subtitulo", texto: "Cascais o Sintra: no resuelven el mismo día" },
      { tipo: "parrafo", texto: "Sintra exige reservas, desnivel y decisiones sobre palacios. Cascais funciona con un ritmo mucho más flexible. Si solo tienes un día libre fuera de Lisboa, elige según lo que te falte en el viaje: patrimonio monumental y sierra en Sintra; costa, paseo y una jornada más abierta en Cascais." },
      { tipo: "enlace", texto: "Si estás comparando más escapadas, esta guía las organiza por tiempo y logística.", href: "/blog/excursiones-desde-lisboa", label: "Excursiones desde Lisboa" },
      { tipo: "enlace", texto: "Para añadir Cabo da Roca a tu día en Cascais, esta ficha explica cómo combinar tren y autobús por libre.", href: "/actividades/cascais-cabo-da-roca", label: "Cómo ir a Cascais y Cabo da Roca por libre" },
    ],
  },
  "playas-cerca-lisboa": {
    titulo: "Playas cerca de Lisboa: cuál elegir según tiempo y transporte",
    seoTitle: "Playas cerca de Lisboa: Carcavelos, Caparica y Arrábida",
    metaDescription: "Qué playa elegir cerca de Lisboa: Carcavelos, Costa da Caparica, Adraga y Arrábida comparadas por transporte, tiempo y tipo de día.",
    descripcion: "No todas las playas cercanas a Lisboa sirven para el mismo viaje. Esta guía compara acceso, esfuerzo y tipo de día para elegir sin perder horas en traslados.",
    imagen: "/images/mirador-tajo-amarras-atardecer.jpg",
    imageAlt: "Atardecer sobre el Tajo desde un muelle, con el puente 25 de Abril a lo lejos",
    categoria: "Guías",
    fecha: "15 Nov 2024",
    fechaActualizacion: "Actualizado en septiembre de 2026",
    dateModified: "2026-09-23",
    minutos: 10,
    links: [
      { href: "/blog/que-ver-cascais-desde-lisboa", label: "Cascais desde Lisboa" },
      { href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa" },
      { href: "/blog/excursiones-desde-lisboa", label: "Excursiones desde Lisboa" },
    ],
    fuentes: [
      { label: "Visit Cascais — Praia de Carcavelos", href: "https://www.visitcascais.com/en/partners/carcavelos-beach" },
      { label: "Visit Portugal — playas urbanas de Costa da Caparica", href: "https://www.visitportugal.com/es/content/costa-de-caparica-praias-da-vila" },
      { label: "Carris Metropolitana — líneas hacia las playas de Almada", href: "https://backoffice.carrismetropolitana.pt/praias-area3/" },
      { label: "Visit Sintra — Praia da Adraga", href: "https://visitsintra.travel/pt/visitar/praias/praia-da-adraga" },
      { label: "Município de Setúbal — Arrábida Sem Carros 2026", href: "https://www.mun-setubal.pt/arrabida-sem-carros/" },
      { label: "Município de Setúbal — praias da Arrábida", href: "https://www.mun-setubal.pt/atividade-municipal/turismo/praias/" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "La pregunta útil no es cuál es la playa más bonita cerca de Lisboa. Es cuál puedes disfrutar con el tiempo y el transporte que tienes. Carcavelos, Costa da Caparica, Adraga y Arrábida ofrecen días muy distintos, y la opción más fotogénica puede ser la peor si obliga a gastar media jornada en llegar y volver." },
      { tipo: "parrafo", texto: "Para elegir, usa tres criterios: cuánto traslado aceptas, si quieres servicios cerca y si la playa será el plan principal o solo una parte del día. Con eso se eliminan muchas dudas antes de mirar el pronóstico." },

      { tipo: "subtitulo", texto: "Carcavelos: la opción sencilla si no quieres complicar el transporte" },
      { tipo: "parrafo", texto: "Carcavelos está en la costa de Cascais y su principal ventaja es el acceso. Visit Cascais la describe como el arenal más grande de la costa de Estoril y destaca tanto su popularidad en verano como el surf y bodyboard durante los meses de más oleaje." },
      { tipo: "parrafo", texto: "Es una elección práctica para quien quiere playa sin convertir el desplazamiento en una excursión completa. Si tu prioridad es tener arena, restaurantes y servicios cerca, tiene más sentido que perseguir una cala remota solo por la fotografía." },

      { tipo: "subtitulo", texto: "Costa da Caparica: más opciones y más arenal" },
      { tipo: "parrafo", texto: "Costa da Caparica no es una sola playa. El frente de arena se prolonga durante kilómetros y las zonas próximas a la población concentran más servicios y transporte. Visit Portugal señala que las playas urbanas cuentan con vigilancia en temporada y están próximas a conexiones de transporte público." },
      { tipo: "parrafo", texto: "Carris Metropolitana mantiene conexiones entre Lisboa y Costa da Caparica y refuerza la red de playas en temporada. Las líneas pueden cambiar, así que usa su planificador el mismo día en vez de guardar una captura antigua. Esta opción encaja mejor si quieres pasar varias horas en la arena y tener margen para escoger entre zonas más concurridas o alejarte del centro de la localidad." },

      { tipo: "subtitulo", texto: "Praia da Adraga: paisaje primero, logística después" },
      { tipo: "parrafo", texto: "Adraga, en el litoral de Sintra, destaca por el arco de roca y un entorno mucho menos urbano. Visit Sintra la presenta como una playa de ambiente casi salvaje y apta también para pasear fuera de la época balnear." },
      { tipo: "parrafo", texto: "La contrapartida es el acceso. No la elegiría para una escapada improvisada desde el centro de Lisboa sin haber resuelto antes cómo llegar y volver. Tiene sentido cuando el paisaje pesa más que la comodidad o cuando ya estás moviéndote por la zona de Sintra." },

      { tipo: "subtitulo", texto: "Arrábida: gran paisaje, pero no es la playa fácil de Lisboa" },
      { tipo: "parrafo", texto: "Las playas de la Arrábida tienen un entorno natural muy distinto al de Carcavelos o Caparica, pero exigen más planificación. El municipio de Setúbal gestiona accesos, estacionamiento y transporte de forma especial durante la época balnear para proteger una zona con capacidad limitada." },
      { tipo: "parrafo", texto: "En 2026 el programa Arrábida Sem Carros estuvo activo del 4 de junio al 15 de septiembre y restringió el acceso de vehículos particulares en varios tramos, reforzando el transporte público. Esa fecha ya pasó, pero la lección para un artículo evergreen es importante: antes de ir en verano, comprueba siempre el plan de acceso del año vigente." },
      { tipo: "parrafo", texto: "Si tienes poco tiempo en Lisboa, Arrábida no debería elegirse solo porque la foto sea espectacular. Funciona mejor cuando estás dispuesto a dedicar el día al desplazamiento y al parque natural." },

      { tipo: "subtitulo", texto: "¿Y las playas del propio Cascais?" },
      { tipo: "parrafo", texto: "Si ya vas a visitar Cascais, combinar el centro con una playa urbana puede ser más eficiente que construir un segundo desplazamiento. Esa solución es especialmente útil cuando quieres mitad paseo y mitad mar, no un día entero tumbado en la arena." },
      { tipo: "enlace", texto: "Si quieres mezclar playa, centro y paseo costero, aquí tienes la ruta específica.", href: "/blog/que-ver-cascais-desde-lisboa", label: "Qué ver en Cascais desde Lisboa" },

      { tipo: "subtitulo", texto: "Qué elegir según tu día" },
      { tipo: "lista", items: [
        "Quiero la logística más sencilla: Carcavelos.",
        "Quiero muchas opciones de arena y pasar varias horas: Costa da Caparica.",
        "Quiero paisaje y tengo el transporte resuelto: Praia da Adraga.",
        "Quiero naturaleza y puedo dedicar el día completo: Arrábida.",
        "Quiero combinar visita y un rato de playa: Cascais.",
      ] },

      { tipo: "subtitulo", texto: "Tres comprobaciones antes de salir" },
      { tipo: "lista", items: [
        "Mira el estado del mar y las condiciones meteorológicas del día; la costa atlántica cambia mucho la experiencia.",
        "Comprueba el transporte de vuelta, no solo el de ida, sobre todo si vas a una zona con servicio estacional.",
        "En Arrábida, revisa las restricciones de acceso vigentes antes de salir en coche.",
      ] },
      { tipo: "parrafo", texto: "Una playa útil para tu viaje no tiene que ser la más famosa. Tiene que permitirte pasar más tiempo junto al mar que esperando conexiones." },
      { tipo: "enlace", texto: "Si todavía estás decidiendo cómo repartir los días fuera de Lisboa, compara estas opciones con Sintra, Cascais, Óbidos y otras escapadas.", href: "/blog/excursiones-desde-lisboa", label: "Excursiones desde Lisboa" },
    ],
  },
  "donde-escuchar-fado-autentico": {
    titulo: "Dónde escuchar fado en Lisboa: casas, tascas y zonas",
    seoTitle: "Dónde escuchar fado en Lisboa: casas, tascas y zonas",
    metaDescription: "Dónde escuchar fado en Lisboa: tipos de experiencia, zonas, casas de fado con referencia oficial y qué comprobar antes de reservar.",
    descripcion: "¿Quieres cenar mientras escuchas fado o prefieres ir después de cenar? En Lisboa hay casas con menú, salas de conciertos y noches de fado vadio.",
    imagen: "/images/fado-tasca-noche.jpg",
    imageAlt: "Interior nocturno de una tasca de Lisboa asociada al ambiente del fado",
    categoria: "Cultura",
    fecha: "12 Nov 2024",
    dateModified: "2026-12-18",
    minutos: 10,
    fuentes: [
      { label: "Visit Lisboa — Rota do Fado", href: "https://www.visitlisboa.com/pt-pt/lisbon-stories/1-fado-route/pois" },
      { label: "Visit Lisboa — Museu do Fado", href: "https://www.visitlisboa.com/pt-pt/locais/museu-do-fado" },
      { label: "Visit Lisboa — Parreirinha de Alfama", href: "https://www.visitlisboa.com/pt-pt/locais/parreirinha-de-alfama" },
    ],
    links: [
      { href: "/blog/fado-historia-origen", label: "Historia y origen del fado" },
      { href: "/blog/alfama-historia-guia", label: "Qué ver en Alfama" },
      { href: "/blog/chiado-bairro-alto-guia", label: "Chiado y Bairro Alto" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Antes de reservar, pregunta a qué hora empieza a cantar el primer fadista y qué incluye el precio. En una casa de fado, la hora de la mesa puede ser bastante anterior a la de la música. Si solo quieres escuchar, busca una sesión con entrada. Para algo más informal, mira qué días hay fado vadio." },
      { tipo: "parrafo", texto: "Alfama y Mouraria son dos buenos barrios para seguir la historia del fado durante el día. Por la noche también tienes salas en Bairro Alto y el Chiado. En las fuentes del final encontrarás la Rota do Fado con las casas y los lugares que puedes visitar por el camino." },

      { tipo: "subtitulo", texto: "Qué significa buscar «fado auténtico» en Lisboa" },
      { tipo: "parrafo", texto: "Una casa con actuaciones programadas puede llevar décadas vinculada al fado. En una sesión de fado vadio, en cambio, el repertorio y las voces pueden cambiar de una noche a otra. Si el anuncio solo dice «fado auténtico», pregunta quién canta ese día y cuánto dura la sesión." },

      { tipo: "subtitulo", texto: "Tres formatos para escuchar fado" },
      { tipo: "lista", items: [
        "Casa de fado con cena: combina restauración y actuaciones durante la noche; suele requerir reserva.",
        "Espectáculo dedicado al fado: opción más simple si quieres escuchar música sin organizar una cena completa.",
        "Fado vadio o sesiones informales: puede ser más espontáneo y depender del día, del local y de los participantes."
      ]},

      { tipo: "subtitulo", texto: "Alfama: casas de fado y Museu do Fado" },
      { tipo: "parrafo", texto: "En Alfama puedes visitar el Museu do Fado y quedarte a cenar en el barrio. Al comparar dos casas, fíjate en el consumo mínimo por persona, si hay que reservar mesa y si la música se paga aparte." },

      { tipo: "enlace", texto: "Si te quedas en Alfama, la ficha de fado en Alfama resume qué comparar entre casas antes de reservar.", href: "/actividades/fado-en-alfama", label: "Fado en Alfama" },
      { tipo: "subtitulo", texto: "Mouraria: contexto histórico del fado" },
      { tipo: "parrafo", texto: "En Mouraria, empieza por la Rua do Capelão y el Largo da Severa. Son dos paradas de la Rota do Fado ligadas a Maria Severa. Puedes hacer el paseo de día y dejar la música para la noche." },

      { tipo: "subtitulo", texto: "Bairro Alto y Chiado: opciones céntricas" },
      { tipo: "parrafo", texto: "Bairro Alto y Chiado ofrecen formatos distintos, desde casas y tascas hasta espectáculos pensados específicamente para escuchar fado. Si tu alojamiento está en el centro, pueden ser más cómodos que desplazarte a otra zona solo por perseguir una supuesta experiencia «menos turística»." },

      { tipo: "subtitulo", texto: "Lugares con referencia oficial para empezar a comparar" },
      { tipo: "lista", items: [
        "Parreirinha de Alfama. Antes fue carbonería y casa de comidas. En los años cincuenta, Argentina Santos la convirtió en un lugar de referencia para escuchar fado en Alfama.",
        "Casa de Fado Marquês da Sé. En esta sala de Alfama se escucha fado tradicional durante una cena de cocina portuguesa.",
        "Sr. Vinho. Una casa de fado ligada a la fadista Maria da Fé y al poeta José Luís Gordo.",
        "Museu do Fado. Para conocer las voces y la historia de la guitarra portuguesa antes de ir a escucharla en directo."
      ]},

      { tipo: "subtitulo", texto: "Qué comprobar antes de reservar" },
      { tipo: "lista", items: [
        "Si la música está incluida en la reserva o depende de un consumo mínimo.",
        "Si hay cena obligatoria o puedes ir solo a escuchar.",
        "Hora de entrada y duración aproximada.",
        "Política de cancelación y necesidad de reserva.",
        "Programa o artistas previstos cuando el local lo publique."
      ]},

      { tipo: "subtitulo", texto: "Cómo comportarse durante el fado" },
      { tipo: "parrafo", texto: "Cuando empieza una interpretación, lo habitual es reducir conversaciones y ruido para escuchar. Sigue las indicaciones del local sobre fotografías o vídeo y evita usar el móvil de forma que distraiga a intérpretes y público." },
      { tipo: "enlace", texto: "Si quieres entender mejor qué estás escuchando antes de elegir un local, revisa la guía sobre significado, origen e historia del género.", href: "/blog/fado-historia-origen", label: "Historia y origen del fado" }
    ]
  },
  "presupuesto-viajar-lisboa": {
    titulo: "¿Lisboa es cara? Presupuesto para viajar en 2026",
    seoTitle: "¿Lisboa es cara? Presupuesto para viajar en 2026",
    metaDescription: "Cómo calcular un presupuesto para Lisboa en 2026: alojamiento, comida, transporte y entradas, con tarifas oficiales y una fórmula para estimar tu viaje.",
    descripcion: "Una guía para calcular cuánto cuesta viajar a Lisboa sin usar presupuestos diarios irreales: separa alojamiento, comida, transporte y actividades y ajusta cada partida a tus fechas.",
    imagen: "/images/alfama-callejon.jpg",
    imageAlt: "Calle empedrada de Lisboa con terrazas y edificios históricos",
    categoria: "Planificación",
    fecha: "10 Nov 2024",
    dateModified: "2026-09-21",
    minutos: 10,
    fuentes: [
      { label: "CARRIS — tarifas en vigor durante 2026", href: "https://www.carris.pt/descubra/novo-tarifario-2026/" },
      { label: "Metropolitano de Lisboa — billetes y tarifas", href: "https://www.metrolisboa.pt/" },
    ],
    links: [
      { href: "/calculadora-presupuesto-lisboa", label: "Calculadora de presupuesto para Lisboa" },
      { href: "/blog/como-pagar-en-portugal", label: "Cómo pagar en Portugal" },
      { href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa" },
      { href: "/planifica-tu-viaje", label: "Planifica tu viaje a Lisboa" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "¿Lisboa es cara o barata? La respuesta depende sobre todo de dos decisiones: cuánto pagas por dormir y cuánto de tu viaje quieres dedicar a restaurantes, entradas y transporte de pago. Dar una cifra diaria única suele ser engañoso porque el alojamiento cambia mucho según las fechas, la zona y la antelación." },
      { tipo: "parrafo", texto: "La forma más útil de preparar el presupuesto es separar las partidas. Así puedes comparar opciones reales para tus fechas y detectar dónde se está yendo el dinero antes de reservar." },

      { tipo: "subtitulo", texto: "¿Lisboa es cara o barata en 2026?" },
      { tipo: "parrafo", texto: "Lisboa permite combinar muchos planes gratuitos —barrios históricos, miradores y paseos— con gastos que sí pueden subir rápido, especialmente alojamiento, restaurantes y entradas. Por eso dos personas que visiten la ciudad los mismos días pueden terminar con presupuestos muy distintos sin que ninguna de las dos esté calculando mal." },

      { tipo: "subtitulo", texto: "1. Alojamiento: la partida que más cambia el total" },
      { tipo: "parrafo", texto: "Busca el precio real para tus fechas antes de fijar un presupuesto diario. Compara el coste total de la estancia, la tasa turística cuando corresponda, la política de cancelación y el transporte que necesitarás desde esa zona. Un alojamiento algo más barato puede dejar de compensar si obliga a hacer más trayectos o añade tiempos largos cada día." },

      { tipo: "subtitulo", texto: "2. Comida: decide cuántas comidas quieres pagar fuera" },
      { tipo: "parrafo", texto: "En vez de asumir un precio fijo por día, calcula cuántos desayunos, almuerzos y cenas harás en restaurantes y cuántos resolverás con cafetería, supermercado o una comida rápida. Es una partida fácil de ajustar sin cambiar el viaje completo." },

      { tipo: "subtitulo", texto: "3. Transporte: tarifas oficiales de Lisboa en 2026" },
      { tipo: "parrafo", texto: "CARRIS publica para 2026 un billete CARRIS/Metro de 1,90 €, zapping a 1,72 € y un título de 24 horas CARRIS/Metro de 7,25 €. La tarifa comprada a bordo de un eléctrico es de 3,30 €. Antes de comprar un pase diario, calcula cuántos trayectos reales harás: caminar es parte normal de una visita a Lisboa y no todos los días requieren el mismo título." },
      { tipo: "enlace", texto: "Si no sabes qué combinación te conviene, la guía de movilidad compara metro, tranvía, autobús, tren y trayectos a pie.", href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa" },

      { tipo: "subtitulo", texto: "4. Entradas y excursiones: presupuesta solo lo que realmente harás" },
      { tipo: "parrafo", texto: "Haz una lista corta de monumentos, museos o excursiones que son prioritarios y usa sus webs oficiales para comprobar el precio vigente. No sumes diez atracciones por si acaso: eso infla el presupuesto y rara vez refleja cómo termina siendo el viaje real." },

      { tipo: "subtitulo", texto: "Tres maneras de construir tu presupuesto" },
      { tipo: "lista", items: [
        "Ajustado: prioriza alojamiento sencillo, muchos recorridos a pie, pocas entradas de pago y comidas mezcladas entre opciones económicas y supermercado.",
        "Intermedio: combina una ubicación cómoda, restaurantes seleccionados, transporte público y varias entradas o una excursión.",
        "Cómodo: reserva más margen para alojamiento, taxis o VTC puntuales, restaurantes, actividades de pago y cambios de última hora."
      ]},

      { tipo: "subtitulo", texto: "Fórmula rápida para calcular cuánto te costará Lisboa" },
      { tipo: "lista", items: [
        "Alojamiento total ÷ número de viajeros.",
        "Comida estimada por persona × número de días.",
        "Transporte según los trayectos previstos de cada día.",
        "Entradas y excursiones que ya sabes que quieres hacer.",
        "Un margen adicional para cafés, compras o cambios de plan."
      ]},
      { tipo: "enlace", texto: "Puedes hacer este cálculo con tus propios días y estilo de viaje en la herramienta de la web.", href: "/calculadora-presupuesto-lisboa", label: "Abrir la calculadora de presupuesto de Lisboa" },
      { tipo: "tip", texto: "Primero fija alojamiento y fechas. Son las variables que más pueden cambiar el total; después ajusta comida, transporte y actividades." }
    ]
  },
  "mejores-mercados-lisboa": {
    titulo: "Mercados de Lisboa: 5 mercados y ferias que visitar",
    seoTitle: "Mercados de Lisboa: 5 mercados y ferias que visitar",
    metaDescription: "Guía de mercados de Lisboa: Mercado da Ribeira, Campo de Ourique, Feira da Ladra, Arroios y Feira do Relógio. Qué encontrarás y cuándo ir.",
    descripcion: "Cinco mercados y ferias de Lisboa con perfiles distintos: gastronomía, producto fresco, segunda mano y grandes ferias de calle.",
    imagen: "/images/lisboa-originales/time-out-market-lisboa/time-out-market-lisboa-interior-puestos-comida.jpg",
    imageAlt: "Interior del Mercado da Ribeira en Lisboa con puestos de comida y mesas compartidas",
    categoria: "Guías",
    fecha: "8 Nov 2024",
    dateModified: "2026-09-21",
    minutos: 9,
    fuentes: [
      { label: "Lisboa Comércio — Feiras e Mercados", href: "https://comercio.lisboa.pt/feiras-e-mercados/" },
      { label: "Câmara Municipal de Lisboa — Mercado de Campo de Ourique", href: "https://www.lisboa.pt/espacos-e-servicos/detalhe/mercado-campo-de-ourique" },
      { label: "Junta de Freguesia de Arroios — Mercado de Arroios", href: "https://jfarroios.pt/equipamentos/mercados/mercado-de-arroios/" },
    ],
    links: [
      { href: "/blog/time-out-market-lisboa", label: "Guía del Time Out Market Lisboa" },
      { href: "/blog/donde-comer-barato-lisboa", label: "Dónde comer barato en Lisboa" },
      { href: "/donde-comer-en-lisboa", label: "Dónde comer en Lisboa según zona y momento" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Buscar «mercados de Lisboa» mezcla lugares muy distintos. Hay mercados municipales de abastos, espacios gastronómicos dentro de mercados históricos y ferias de calle. Elegir bien depende de si quieres comer, comprar producto fresco, buscar objetos usados o simplemente ver un mercado de barrio." },
      { tipo: "parrafo", texto: "Esta selección prioriza lugares con información oficial verificable y evita presentar un mercado como «más auténtico» solo porque tenga menos turistas." },

      { tipo: "subtitulo", texto: "1. Mercado da Ribeira y Time Out Market" },
      { tipo: "parrafo", texto: "El Mercado da Ribeira abrió en su ubicación actual en 1882 y mantiene actividad de mercado tradicional. Desde 2014 comparte el edificio con el espacio gastronómico Time Out Market, que reúne numerosos puestos de restauración y bebidas. Es la opción más directa si buscas un mercado gastronómico céntrico y con mucha variedad en un solo lugar." },
      { tipo: "enlace", texto: "La guía específica explica cómo funciona el espacio, qué tipo de oferta encontrarás y cuándo puede interesarte elegir otra alternativa.", href: "/blog/time-out-market-lisboa", label: "Leer la guía del Time Out Market Lisboa" },

      { tipo: "subtitulo", texto: "2. Mercado de Campo de Ourique" },
      { tipo: "parrafo", texto: "Inaugurado en 1934, combina puestos de producto fresco con una zona de restauración. Funciona bien si quieres conocer un mercado de barrio sin renunciar a sentarte a comer. La Câmara de Lisboa publica el horario actualizado en la ficha oficial del mercado." },

      { tipo: "subtitulo", texto: "3. Feira da Ladra" },
      { tipo: "parrafo", texto: "Es una feria de calle centrada en artículos usados y artesanía, no un mercado gastronómico. Se celebra en Campo de Santa Clara. La información municipal vigente indica martes y sábados de 09:00 a 18:00." },
      { tipo: "tip", texto: "Combina bien con Santa Apolónia, el Panteão Nacional y un paseo por Alfama o São Vicente; no la confundas con un mercado de abastos." },

      { tipo: "subtitulo", texto: "4. Mercado de Arroios" },
      { tipo: "parrafo", texto: "El Mercado de Arroios reúne pescado, bacalao, carne, fruta, verduras, pan, flores y varios espacios de restauración. La Junta de Freguesia de Arroios publica un horario de lunes a sábado de 07:00 a 14:00 y cierre los domingos." },

      { tipo: "subtitulo", texto: "5. Feira do Relógio" },
      { tipo: "parrafo", texto: "Es una de las grandes ferias municipales de Lisboa y tiene sectores de productos alimentarios y no alimentarios. La información municipal vigente la sitúa los domingos de 07:00 a 14:00. Está más alejada del circuito turístico clásico, así que encaja mejor si el objetivo es conocer una feria grande que si tienes pocas horas para visitar el centro." },

      { tipo: "subtitulo", texto: "Qué mercado de Lisboa elegir" },
      { tipo: "lista", items: [
        "Para comer con muchas opciones: Mercado da Ribeira / Time Out Market.",
        "Para mezclar mercado de barrio y restauración: Campo de Ourique.",
        "Para segunda mano y objetos usados: Feira da Ladra.",
        "Para producto fresco y mercado municipal: Mercado de Arroios.",
        "Para una gran feria de domingo: Feira do Relógio."
      ]},
      { tipo: "tip", texto: "Los horarios pueden cambiar por festivos o decisiones de gestión. Si vas expresamente a un mercado, comprueba la fuente oficial el mismo día." }
    ]
  },
  "donde-tomar-cafe-lisboa": {
    titulo: "Dónde tomar café en Lisboa: bica, cafés históricos y especialidad",
    seoTitle: "Dónde tomar café en Lisboa: bica y cafés recomendados",
    metaDescription: "Dónde tomar café en Lisboa: qué es una bica, cuándo elegir un café tradicional, A Brasileira en Chiado y opciones de especialidad como Fábrica.",
    descripcion: "Qué pedir en una cafetería portuguesa y qué tipo de lugar elegir en Lisboa: café tradicional, un café histórico o una opción de especialidad.",
    imagen: "/images/bica-cafe-mapa.jpg",
    imageAlt: "Taza de café sobre una mesa en una calle de Lisboa",
    categoria: "Gastronomía",
    fecha: "5 Nov 2024",
    fechaActualizacion: "Corrección parcial revisada el 24 de octubre de 2026",
    dateModified: "2026-10-24",
    minutos: 7,
    fuentes: [
      { label: "Visit Portugal — información útil y precios orientativos", href: "https://www.visitportugal.com/es/sobre-portugal/info-util" },
      { label: "A Brasileira do Chiado — historia y ubicación", href: "https://www.abrasileira.pt/" },
      { label: "Fábrica Coffee Roasters — locales en Lisboa", href: "https://fabricacoffeeroasters.com/pt/pages/find-a-store" },
    ],
    links: [
      { href: "/blog/chiado-bairro-alto-guia", label: "Qué ver en Chiado y Bairro Alto" },
      { href: "/blog/donde-comer-barato-lisboa", label: "Dónde comer barato en Lisboa" },
      { href: "/blog/como-pagar-en-portugal", label: "Cómo pagar en Portugal" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Si buscas dónde tomar café en Lisboa, primero conviene separar dos planes. Una cosa es pedir una bica rápida en una pastelaria o café de barrio; otra es ir expresamente a un café histórico o a una cafetería de especialidad. Para lo primero no necesitas cruzar la ciudad." },
      { tipo: "parrafo", texto: "Eso también cambia la forma de hacer una lista. No tiene mucho sentido llamar «el mejor café de Lisboa» a un solo sitio cuando una persona puede estar buscando historia, café de especialidad o simplemente una pausa barata cerca de donde está." },

      { tipo: "subtitulo", texto: "Qué pedir: bica y galão" },
      { tipo: "parrafo", texto: "Visit Portugal explica que el café expreso se conoce popularmente como «bica». También recoge el «galão», servido con leche en vaso. Los precios que publica son orientativos y pueden variar según el establecimiento y según tomes algo en barra, mesa o terraza." },
      { tipo: "tip", texto: "Si solo quieres probar el café que se pide a diario en Portugal, entra en una pastelaria que te quede de camino y pide una bica. No hace falta convertirlo en una excursión." },

      { tipo: "subtitulo", texto: "A Brasileira: si te interesa la historia del café en Lisboa" },
      { tipo: "parrafo", texto: "A Brasileira está en Rua Garrett, en Chiado, y abrió en 1905. El local quedó ligado a la vida literaria y artística del barrio y a figuras como Fernando Pessoa. Tiene sentido incluirlo por esa historia y por el espacio, no porque podamos afirmar que sirve «el mejor café» de la ciudad." },
      { tipo: "enlace", texto: "Si ya vas a pasar por esta zona, puedes encajarlo dentro del paseo por Chiado y Bairro Alto.", href: "/blog/chiado-bairro-alto-guia", label: "Qué ver en Chiado y Bairro Alto" },

      { tipo: "subtitulo", texto: "Fábrica Coffee Roasters: si buscas café de especialidad" },
      { tipo: "parrafo", texto: "Fábrica Coffee Roasters trabaja con café de especialidad y mantiene varios locales en Lisboa. El directorio oficial consultado el 24 de octubre de 2026 incluye Rua das Portas de Santo Antão, Rua do Comércio, Santos y São Mamede. Comprueba allí el local y su horario antes de ir. Es una opción distinta a A Brasileira: aquí el interés principal está en el café y el tueste, no en visitar un café histórico." },

      { tipo: "subtitulo", texto: "Y si solo quieres sentarte en una cafetería portuguesa" },
      { tipo: "parrafo", texto: "No necesitas una dirección famosa. Una pastelaria o café tradicional puede resolver desayuno, una pausa a media mañana o el café después de comer. Mira primero dónde estás y qué harás después; atravesar Lisboa solo para tomar un expreso suele tener poco sentido." },
      { tipo: "parrafo", texto: "También conviene mirar el precio antes de sentarte en terraza. Visit Portugal advierte que los valores varían según el tipo de establecimiento y el servicio, así que una referencia nacional no sustituye el precio que tenga cada local." },

      { tipo: "subtitulo", texto: "Qué elegir según lo que buscas" },
      { tipo: "lista", items: [
        "Una bica rápida: entra en una pastelaria o café que te quede de paso.",
        "Un café con historia: A Brasileira encaja si ya estás recorriendo Chiado.",
        "Café de especialidad: compara una de las ubicaciones de Fábrica con la zona donde estés.",
        "Desayuno o merienda: busca primero una pastelaria cercana; no todo tiene que convertirse en una lista de cafeterías famosas.",
        "Si un local concreto es importante para tu día, comprueba su horario oficial antes de desplazarte."
      ]},

      { tipo: "subtitulo", texto: "La diferencia importante no es solo el café" },
      { tipo: "parrafo", texto: "En Lisboa puedes tomar un expreso de pie, sentarte en una esplanada histórica o buscar una extracción de especialidad. Son planes distintos. Elegir según el momento del viaje resulta más útil que intentar ordenar todos los cafés de la ciudad del primero al décimo." }
    ]
  },
  "miradores-atardecer-lisboa": {
    titulo: "Los mejores miradores para el atardecer en Lisboa: donde el sol se despide",
    seoTitle: "Miradores de Lisboa al atardecer",
    descripcion: "Dónde ver el atardecer en Lisboa: miradores, orientación, cómo llegar y a qué hora conviene ir según la época del año.",
    imagen: "/images/miradouro-grupo-atardecer.jpg",
    imageAlt: "Noray en un muelle del Tajo al atardecer, con el puente 25 de Abril recortado al fondo",
    categoria: "Guías",
    fecha: "3 Nov 2024",
    minutos: 11,
    contenido: [
      { tipo: "parrafo", texto: "En Lisboa el sol se pone por el oeste, río abajo, y no todos los miradores miran hacia allí. Para ver el atardecer conviene elegir uno que sí y llegar con tiempo." },
      { tipo: "parrafo", texto: "Esta guía te lleva a los mejores lugares para ver el sunset, con información sobre cuándo llegar, qué llevar, y qué esperar en cada uno. Porque el atardecer perfecto requiere un poco de planificación, pero la recompensa vale cada minuto de espera." },
      { tipo: "subtitulo", texto: "Mirador da Senhora do Monte — El favorito de los locales" },
      { tipo: "parrafo", texto: "Este es, sin duda, el mejor mirador para el atardecer. Las vistas son de 360 grados —ves toda Lisboa desplegándose a tus pies—, y al estar alejado del circuito turístico, suele tener menos gente que otros miradores. El sol se pone justo frente a ti, creando un espectáculo que parece diseñado para este lugar." },
      { tipo: "parrafo", texto: "La pequeña ermita del siglo XVI añade un toque de solemnidad al momento. No hay quiosco ni servicios, así que lleva algo de beber. Los bancos de piedra se llenan rápido, así que llega al menos cuarenta minutos antes del atardecer si quieres un buen sitio." },
      { tipo: "lista", items: [
        "Direccion: Calçada do Monte 94",
        "Mejor hora: 30 minutos antes del atardecer",
        "Transporte: Bus 28 o caminar desde Graca",
        "Ambiente: Local y tranquilo"
      ]},
      { tipo: "tip", texto: "Llega 30 minutos antes del atardecer para coger buen sitio. Lleva algo de beber, no hay bares cerca." },
      { tipo: "subtitulo", texto: "2. Mirador das Portas do Sol" },
      { tipo: "parrafo", texto: "El mas famoso y turistico. Vistas increibles a Alfama y el rio. Siempre lleno, pero las vistas valen la pena. Tiene kiosco para tomar algo." },
      { tipo: "lista", items: [
        "Direccion: Largo das Portas do Sol",
        "Mejor hora: 30 minutos antes del atardecer",
        "Transporte: Tranvia 28 o caminar desde Baixa",
        "Ambiente: Turistico pero bonito"
      ]},
      { tipo: "subtitulo", texto: "3. Mirador de Santa Catarina (Adamastor)" },
      { tipo: "parrafo", texto: "Mirador alternativo con ambiente joven. Musica, cervezas, gente joven. El atardecer es bonito y el ambiente es relajado." },
      { tipo: "lista", items: [
        "Direccion: Rua de Santa Catarina",
        "Mejor hora: 30 minutos antes del atardecer",
        "Ambiente: Joven y relajado",
        "Tip: Lleva cerveza y disfruta"
      ]},
      { tipo: "subtitulo", texto: "4. Ponto Final (Cacilhas)" },
      { tipo: "parrafo", texto: "Cruza el rio en ferry y ves el atardecer desde el otro lado. Vistas directas a Lisboa, el sol se pone detras de la ciudad. Unico." },
      { tipo: "lista", items: [
        "Direccion: Cacilhas (ferry desde Cais do Sodre)",
        "Mejor hora: Reserva mesa para las 19:00",
        "Transporte: Ferry 2 EUR",
        "Especial: Cena con vistas al atardecer"
      ]},
      { tipo: "subtitulo", texto: "5. LX Factory (terraza)" },
      { tipo: "parrafo", texto: "Terraza con vistas al puente 25 de Abril. El atardecer detras del puente es increible. Puedes combinar con brunch o cena." },
      { tipo: "tip", texto: "Consulta la hora exacta del atardecer en Google antes de ir. Cambia segun la epoca del ano." }
    ]
  },
  "que-comprar-lisboa-souvenirs": {
    titulo: "Qué comprar en Lisboa: recuerdos que sí tienen sentido",
    seoTitle: "Qué comprar en Lisboa: souvenirs y regalos",
    metaDescription: "Qué comprar en Lisboa sin caer en souvenirs genéricos: cerámica actual, conservas, tiendas históricas y qué evitar con los azulejos antiguos.",
    descripcion: "Conservas, corcho y cerámica portuguesa. Qué mirar en la etiqueta, dónde encontrar tiendas con historia y por qué conviene dejar los azulejos antiguos en su sitio.",
    imagen: "/images/lisboa-originales/postales-souvenirs-lisboa.jpg",
    imageAlt: "Expositor de postales de Lisboa en una tienda de souvenirs, con tranvías amarillos, azulejos y sardinas ilustradas",
    categoria: "Consejos",
    fecha: "1 Nov 2024",
    fechaActualizacion: "Actualizado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 8,
    links: [
      { href: "/blog/azulejos-portugueses-historia", label: "Entender la historia de los azulejos portugueses" },
      { href: "/blog/gastronomia-portuguesa-guia", label: "Qué comer en Portugal" },
      { href: "/blog/pasteles-de-belem", label: "Pastéis de Belém" },
    ],
    fuentes: [
      { label: "Visit Lisboa — Azulejos de Lisboa y advertencia sobre piezas antiguas", href: "https://www.visitlisboa.com/es/sitios/azulejos-de-lisboa" },
      { label: "Visit Lisboa — Ruta de las Tiendas con Historia", href: "https://www.visitlisboa.com/es/lisbon-stories/21-rota-das-lojas-com-historia" },
      { label: "Visit Lisboa — Conserveira de Lisboa", href: "https://www.visitlisboa.com/es/lisbon-stories/21-percorso-negozi-storici/pois" },
      { label: "Visit Lisboa Shop — productos inspirados en azulejos y Lisboa", href: "https://shop.visitlisboa.com/es" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Una lata de sardinas de la Conserveira de Lisboa cabe en un rincón de la maleta. Una pieza de cerámica grande ya exige pensar cómo envolverla. Antes de comprar, mira quién la ha hecho, dónde y cómo la vas a llevar a casa." },
      { tipo: "parrafo", texto: "Si buscas algo de una tienda de toda la vida, fíjate en el distintivo Lojas com História. Y si prefieres un azulejo, hay una precaución que merece la pena tomar antes de abrir la cartera." },

      { tipo: "subtitulo", texto: "Azulejos: compra piezas nuevas, no patrimonio arrancado de una fachada" },
      { tipo: "parrafo", texto: "Si ves un azulejo antiguo suelto en un mercadillo, es difícil saber de qué pared salió. Visit Lisboa advierte de que se han arrancado piezas de fachadas para venderlas de forma ilegal y pide que no se compren." },
      { tipo: "parrafo", texto: "Si te gusta el dibujo, busca una reproducción o una pieza de cerámica contemporánea con el nombre del taller. También encontrarás esos motivos en posavasos e ilustraciones, incluso en la tienda oficial de turismo." },
      { tipo: "enlace", texto: "Si quieres reconocer qué estás viendo antes de comprar una reproducción, esta guía explica cómo evolucionó la azulejería portuguesa.", href: "/blog/azulejos-portugueses-historia", label: "Historia de los azulejos portugueses" },

      { tipo: "subtitulo", texto: "Conservas: un recuerdo fácil de transportar y fácil de comprobar" },
      { tipo: "parrafo", texto: "Las conservas portuguesas funcionan bien como regalo porque ocupan poco, tienen larga duración y permiten leer claramente productor, especie e ingredientes antes de comprar. La Conserveira de Lisboa, abierta en 1930, forma parte de la ruta oficial de Lojas com História y mantiene una selección centrada en conservas de pescado." },
      { tipo: "parrafo", texto: "No hace falta perseguir la lata más decorada. Si el objetivo es comerla, mira primero qué contiene y quién la produce; el diseño del envase debería ser secundario." },

      { tipo: "subtitulo", texto: "Tiendas históricas: a veces el lugar importa más que el objeto" },
      { tipo: "parrafo", texto: "Lisboa mantiene un programa de Lojas com História que reúne comercios con trayectoria y relación con la memoria de la ciudad. Hay librerías, conserveiras, droguerías, pastelerías, sombrererías y otros oficios. Si quieres comprar algo con contexto, esa ruta es un punto de partida más útil que entrar en la primera tienda de recuerdos de una plaza turística." },
      { tipo: "parrafo", texto: "No significa que todo lo vendido en un comercio histórico sea automáticamente mejor. Significa que puedes saber algo sobre el negocio, su oficio y su continuidad antes de decidir." },

      { tipo: "subtitulo", texto: "Corcho, textiles y artesanía: mira la etiqueta antes que el relato" },
      { tipo: "parrafo", texto: "En Lisboa encontrarás bolsos, carteras, libretas, textiles y muchos objetos hechos o decorados con corcho. La palabra «portugués» en un escaparate no demuestra por sí sola dónde fue fabricado el producto. Si la procedencia te importa, revisa la etiqueta, el fabricante y los materiales o pregúntalo en la tienda." },
      { tipo: "parrafo", texto: "La misma regla sirve para cerámica y artesanía: una pieza sencilla de un productor identificable tiene más sentido como recuerdo que un objeto genérico al que solo se le ha añadido la palabra Lisboa." },

      { tipo: "subtitulo", texto: "Comida para regalar: piensa primero en el viaje de vuelta" },
      { tipo: "parrafo", texto: "Conservas, dulces envasados y otros productos secos suelen ser más sencillos de transportar que comida fresca. Pastéis de nata o Pastéis de Belém están pensados para disfrutarse frescos; si el trayecto es largo, no los elegiría como regalo principal solo porque sean famosos." },
      { tipo: "parrafo", texto: "Con vino, aceite u otros líquidos, comprueba las normas de equipaje de tu compañía y del aeropuerto antes de comprar. Ese detalle práctico importa más que una lista fija de precios, que puede quedar desactualizada rápido." },

      { tipo: "subtitulo", texto: "Qué evitar" },
      { tipo: "lista", items: [
        "Azulejos antiguos sin procedencia clara.",
        "Objetos vendidos como artesanales sin información sobre quién los hizo o dónde fueron fabricados.",
        "Comprar algo solo porque aparece junto a una atracción turística.",
        "Líquidos o alimentos que no has comprobado que puedas transportar.",
        "Pagar más por un envase decorativo cuando lo que quieres realmente es el producto.",
      ] },

      { tipo: "subtitulo", texto: "Una regla sencilla para decidir" },
      { tipo: "parrafo", texto: "Antes de pagar, pregúntate si el objeto te recuerda algo que realmente viste, comiste o entendiste en Lisboa. Si la respuesta es sí y además puedes identificar su procedencia, probablemente sea un recuerdo mejor que cualquier lista de «souvenirs imprescindibles»." },
    ],
  },
  "viajar-ninos-lisboa": {
    titulo: "Viajar con niños a Lisboa: guía completa para familias",
    seoTitle: "Viajar a Lisboa con niños",
    descripcion: "Actividades perfectas para pequeños exploradores, restaurantes kid-friendly, y consejos prácticos para que toda la familia disfrute Lisboa.",
    imagen: "/images/ventana-alfama-tajo.jpg",
    imageAlt: "Torres modernas del Parque das Nações reflejadas en el agua al atardecer",
    categoria: "Consejos",
    fecha: "28 Oct 2024",
    minutos: 12,
    contenido: [
      { tipo: "parrafo", texto: "Lisboa es sorprendentemente amigable para familias. Tiene actividades que encantan a los niños —tranvías que suben colinas como montañas rusas, acuarios gigantes, castillos con murallas que explorar—, y muchas de las mejores cosas que hacer son gratis o muy baratas." },
      { tipo: "parrafo", texto: "Esta guía está pensada para ayudarte a planificar un viaje donde los niños se diviertan sin que los adultos tengan que renunciar a disfrutar la ciudad. Porque la mejor forma de viajar con niños es encontrar el equilibrio entre lo que les gusta a ellos y lo que te gusta a ti." },
      { tipo: "subtitulo", texto: "Actividades para ninos" },
      { tipo: "subtitulo", texto: "1. Oceanario de Lisboa" },
      { tipo: "parrafo", texto: "El mejor oceanario de Europa. Tanques gigantes, tiburones, rayas, peces exoticos. Los ninos quedan fascinados. Cuesta 25 EUR adultos, con tarifa reducida para niños; consulta la web oficial, que cambia por tramos de edad." },
      { tipo: "lista", items: [
        "Direccion: Parque das Nacoes",
        "Precio: 22 EUR (adultos), 15 EUR (ninos)",
        "Duracion: 2-3 horas",
        "Edad: Perfecto para todas las edades"
      ]},
      { tipo: "subtitulo", texto: "2. Elevador de Santa Justa" },
      { tipo: "parrafo", texto: "A los ninos les encanta subir en el elevador. Vistas desde arriba, emocion de altura. Si no quieres pagar, sube gratis por las escaleras del Carmo." },
      { tipo: "subtitulo", texto: "3. Tranvia 28" },
      { tipo: "parrafo", texto: "El tranvia es una atraccion en si misma para los ninos. Sube y baja colinas, vistas bonitas. Es lento y siempre lleno, pero a los ninos les encanta." },
      { tipo: "tip", texto: "Ve temprano o tarde para evitar colas con ninos. El tranvia 12 hace una ruta similar con menos turistas." },
      { tipo: "subtitulo", texto: "4. Parques y jardines" },
      { tipo: "parrafo", texto: "Lisboa tiene muchos parques donde los ninos pueden correr y jugar. Jardin de Estrela, Parque Eduardo VII, Jardim da Estrela." },
      { tipo: "lista", items: [
        "Jardin da Estrela: Juegos infantiles, lago con patos",
        "Parque Eduardo VII: Espacio abierto, vistas",
        "Jardim do Principe Real: Jardin bonito, tranquilo"
      ]},
      { tipo: "subtitulo", texto: "5. Playas cercanas" },
      { tipo: "parrafo", texto: "Las playas de Cascais son perfectas para ninos. Agua calma, arena fina, paseo maritimo. A solo 30 minutos en tren." },
      { tipo: "subtitulo", texto: "Restaurantes kid-friendly" },
      { tipo: "parrafo", texto: "Los restaurantes portugueses suelen tener menus para ninos o platos simples que les gustan." },
      { tipo: "lista", items: [
        "Cervejaria Ramiro - Los ninos pueden comer patatas fritas mientras tu comes mariscos",
        "Time Out Market - Variedad de comida, todos encuentran algo",
        "Restaurantes locales - Piden 'meia dose' (media racion)"
      ]},
      { tipo: "tip", texto: "Pide 'meia dose' (media racion) en cualquier restaurante para los ninos. Mas economico y la porcion es perfecta." },
      { tipo: "subtitulo", texto: "Consejos para familias" },
      { tipo: "lista", items: [
        "Usa el metro y tranvia - A los ninos les encanta",
        "Evita las colinas empinadas con cochecito - Usa elevadores",
        "Lleva agua y snacks - Los ninos se cansan rapido",
        "Descansa en parques - Hay muchos donde parar",
        "Ve temprano a lugares turisticos - Menos cola con ninos"
      ]}
    ]
  },
  "excursiones-desde-lisboa": {
    titulo: "Excursiones desde Lisboa: siete escapadas de un día sin coche",
    seoTitle: "Excursiones desde Lisboa: 7 escapadas de un día en tren o bus",
    metaDescription: "Sintra, Cascais, Cabo da Roca, Óbidos, Nazaré, Évora y Arrábida: cómo llegar en tren o autobús, cuánto tiempo pide cada una y cuáles se pueden juntar.",
    descripcion: "Sintra, Cascais, Cabo da Roca, Óbidos, Nazaré, Évora y Arrábida: cómo llegar en transporte público, cuánto tiempo necesitas y cuáles se pueden combinar.",
    imagen: "/images/sintra-palacio-turistas.jpg",
    imageAlt: "Visitantes ante la fachada de un palacio de Sintra rodeado de jardines",
    categoria: "Guías",
    fecha: "25 Oct 2024",
    fechaActualizacion: "Revisado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 12,
    fuentes: [
      { label: "Comboios de Portugal — horarios y billetes de tren", href: "https://www.cp.pt/" },
      { label: "Rede Expressos — autobuses de largo recorrido", href: "https://rede-expressos.pt/" },
      { label: "Rodoviária do Oeste — Rápida Verde Lisboa (Campo Grande)–Óbidos", href: "https://rodoviariadooeste.pt/wp-content/uploads/rapida_linha_verde.pdf" },
      { label: "Parques de Sintra — Pena solo con reserva de día y hora", href: "https://www.parquesdesintra.pt/pt/planear-a-visita/bilhetes-palacio-da-pena/" },
      { label: "Parques de Sintra — monumentos y precios oficiales", href: "https://www.parquesdesintra.pt/" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Una de las ventajas menos comentadas de Lisboa es dónde está. A menos de dos horas en transporte público tienes los palacios de Sintra, un pueblo medieval dentro de sus murallas, playas de agua clara y una ciudad con un templo romano en pie. No hace falta alquilar coche para casi ninguna." },
      { tipo: "parrafo", texto: "Aquí van siete escapadas que merecen el día, con lo que importa para decidir: cómo se llega, cuánto tiempo pide cada una y cuáles se pueden encadenar. No siempre necesitas un tour: una excursión organizada puede encajar si prefieres llevar los desplazamientos y las visitas resueltos. Los precios de entradas y billetes cambian cada temporada, así que doy el mecanismo y te enlazo a quien los publica, en vez de una cifra que caduque." },
      { tipo: "subtitulo", texto: "1. Sintra: si solo puedes hacer una" },
      { tipo: "parrafo", texto: "Si solo puedes hacer una excursión, que sea esta. Palacios metidos en el bosque, la Quinta da Regaleira con su pozo y sus túneles, y el Palacio da Pena en lo alto de la sierra. Está a unos cuarenta minutos en tren desde la estación de Rossio, en pleno centro." },
      { tipo: "parrafo", texto: "El problema de Sintra es su éxito: la entrada al Palacio da Pena va con día y hora reservados, sin tolerancia de retraso, y en temporada alta las franjas buenas se agotan. Lo que más cambia el día es el orden de las visitas, más que madrugar." },
      { tipo: "lista", items: [
        "Cómo llegar: tren desde Rossio, cada 20-30 minutos",
        "Duración del trayecto: 40 minutos",
        "Tiempo necesario: el día completo",
        "Qué ver: Quinta da Regaleira, Palacio da Pena, Castelo dos Mouros",
        "Entradas: los gestiona Parques de Sintra; compra online con antelación"
      ]},
      { tipo: "enlace", texto: "Sintra necesita su propia guía: el orden de visitas que evita las colas, cómo subir la montaña y dónde comer sin caer en el centro turístico.", href: "/blog/sintra-desde-lisboa", label: "Leer la guía completa de Sintra" },
      { tipo: "subtitulo", texto: "2. Cascais: medio día que sabe a más" },
      { tipo: "parrafo", texto: "Antiguo pueblo de pescadores convertido en villa de veraneo de la aristocracia portuguesa, y hoy la escapada más fácil de todas: tren directo desde Cais do Sodré, sin transbordos, con el Tajo a la izquierda durante todo el trayecto. Es el único de esta lista que se puede hacer en media tarde." },
      { tipo: "parrafo", texto: "El centro histórico se recorre en una hora larga. Lo que hace especial a Cascais es lo que hay alrededor: la Boca do Inferno, una grieta en el acantilado donde el mar entra con fuerza, y el paseo marítimo hacia el Guincho, con playas de surf y viento constante." },
      { tipo: "lista", items: [
        "Cómo llegar: tren desde Cais do Sodré, línea directa",
        "Duración del trayecto: 30-40 minutos",
        "Tiempo necesario: media jornada, o día completo si vas a la playa",
        "Qué ver: centro histórico, Boca do Inferno, playas, Cabo da Roca en bus",
        "Lo mejor: se combina con el Cabo da Roca sin volver a Lisboa"
      ]},
      { tipo: "subtitulo", texto: "3. Cabo da Roca: el punto más occidental de Europa" },
      { tipo: "parrafo", texto: "Un acantilado de 140 metros sobre el Atlántico donde, como dice el verso de Camões grabado en la piedra, «la tierra acaba y el mar empieza». No hay mucho que hacer: hay que mirar. Pero es de esos sitios donde la geografía se entiende de golpe." },
      { tipo: "parrafo", texto: "No tiene estación de tren. Se llega en autobús desde Cascais o desde Sintra, lo que lo convierte en el complemento natural de cualquiera de las dos. Lleva cortavientos aunque haga sol en Lisboa: aquí sopla siempre y la diferencia de temperatura es real." },
      { tipo: "lista", items: [
        "Cómo llegar: autobús desde Cascais o desde Sintra",
        "Tiempo necesario: una hora en el sitio, más el trayecto",
        "Qué ver: el faro, los acantilados, el hito con el verso de Camões",
        "Entrada: gratis",
        "Combina con: Cascais o Sintra, el mismo día"
      ]},
      { tipo: "subtitulo", texto: "4. Óbidos: un pueblo medieval entero" },
      { tipo: "parrafo", texto: "Óbidos es una villa amurallada del siglo XII que se conserva prácticamente intacta: casas encaladas con cenefas azules y amarillas, calles empedradas de un metro de ancho y una muralla que se puede recorrer entera por arriba, sin barandilla. La muralla es la visita, y es gratis." },
      { tipo: "parrafo", texto: "Se bebe ginjinha, un licor de guinda, servida en un vasito de chocolate que te comes al final. Es turístico y da igual: está bueno. Con medio día se ve bien; un día completo solo si vas sin prisa a comer." },
      { tipo: "lista", items: [
        "Cómo llegar: autobús Rápida Verde (Rodoviária do Oeste) desde Campo Grande",
        "Duración del trayecto: alrededor de una hora",
        "Tiempo necesario: media jornada",
        "Qué ver: la muralla completa, el castillo, las calles del interior",
        "Ojo: la muralla no tiene barandilla y el suelo es irregular"
      ]},
      { tipo: "enlace", texto: "En Navidad, Óbidos monta la Vila Natal: fechas de 2026, horarios del autobús y por qué este invierno no compensa el tren.", href: "/blog/obidos-vila-natal", label: "Óbidos Vila Natal 2026" },
      { tipo: "subtitulo", texto: "5. Nazaré: el pueblo de las olas gigantes" },
      { tipo: "parrafo", texto: "Nazaré era un pueblo pesquero sin más hasta que un cañón submarino de cinco kilómetros de profundidad, que llega casi hasta la playa, lo convirtió en el sitio donde rompen las olas más grandes del mundo. En invierno se han surfeado aquí olas de más de veinte metros, y hay un mirador en el fuerte de São Miguel Arcanjo desde donde se ven." },
      { tipo: "parrafo", texto: "En verano es otra cosa: playa amplia, pescado a la brasa en el paseo y un funicular que sube al barrio alto del Sítio. Las olas gigantes son fenómeno de invierno, sobre todo entre octubre y marzo, y no están garantizadas ningún día concreto." },
      { tipo: "lista", items: [
        "Cómo llegar: autobús desde Sete Rios",
        "Duración del trayecto: hora y media",
        "Tiempo necesario: día completo",
        "Qué ver: la playa, el Sítio en funicular, el fuerte y su mirador",
        "Cuándo: olas gigantes entre octubre y marzo; playa en verano"
      ]},
      { tipo: "subtitulo", texto: "6. Évora: la parada romana y medieval" },
      { tipo: "parrafo", texto: "Évora es la excursión que casi nadie hace y la que más sorprende. Es Patrimonio de la Humanidad y tiene, dentro de la muralla, un templo romano del siglo I en pie, una catedral gótica que se puede subir hasta el tejado, y la Capela dos Ossos, forrada con los huesos de unas cinco mil personas, sacados de los cementerios de iglesias y conventos de la ciudad y un letrero en la entrada que traduce: «nosotros, los huesos que aquí estamos, por los vuestros esperamos»." },
      { tipo: "parrafo", texto: "Está en pleno Alentejo, así que el viaje es más largo y el paisaje cambia por completo: llanura, alcornoques y olivos. Se llega en autobús o en tren, y necesita día completo. Si tienes cuatro días en Lisboa y ya has hecho Sintra, esta es la segunda." },
      { tipo: "lista", items: [
        "Cómo llegar: autobús desde Sete Rios o tren desde Oriente",
        "Duración del trayecto: entre hora y media y dos horas",
        "Tiempo necesario: día completo",
        "Qué ver: templo romano, catedral y su tejado, Capela dos Ossos, la muralla",
        "Extra: es la puerta al Alentejo y a su cocina"
      ]},
      { tipo: "subtitulo", texto: "7. Arrábida: playas de agua clara al sur del Tajo" },
      { tipo: "parrafo", texto: "El parque natural de la Arrábida, al sur del Tajo, tiene playas de arena blanca y agua transparente entre montañas cubiertas de vegetación mediterránea. Mucha gente no se espera ese color de agua en Portugal. Portinho da Arrábida y Galapinhos son las dos playas que salen en las fotos." },
      { tipo: "parrafo", texto: "Es la única de la lista que cuesta de verdad sin coche. Hay autobuses hasta Setúbal y desde allí transporte local en temporada, pero la logística es incómoda y en verano el acceso rodado está limitado. Si vas a alquilar coche un día del viaje, que sea este." },
      { tipo: "lista", items: [
        "Cómo llegar: coche, o autobús a Setúbal y transporte local en temporada",
        "Duración del trayecto: alrededor de una hora en coche",
        "Tiempo necesario: día completo",
        "Qué ver: Portinho da Arrábida, Galapinhos, la sierra, Setúbal",
        "Ojo: en verano el acceso en coche a las playas está restringido"
      ]},
      { tipo: "subtitulo", texto: "Cuáles se pueden combinar y cuáles no" },
      { tipo: "parrafo", texto: "La tentación de juntar dos en un día es normal y casi siempre sale mal. Estas son las combinaciones que funcionan de verdad, porque comparten línea de transporte y no obligan a volver al centro de Lisboa en medio:" },
      { tipo: "lista", items: [
        "Cascais + Cabo da Roca: sí, hay autobús directo entre los dos",
        "Sintra + Cabo da Roca: sí, si renuncias a uno de los palacios",
        "Óbidos + Nazaré: sí, están en la misma dirección y la carretera las une",
        "Sintra + Cascais: mala idea, aunque haya autobús: los dos piden su tiempo",
        "Évora o Arrábida con cualquier otra: no, están en la otra dirección"
      ]},
      { tipo: "tip", texto: "Si solo tienes un día para excursión, ve a Sintra. Si tienes dos, añade Cascais con el Cabo da Roca. Si tienes tres y ya conoces lo obvio, Évora es la que más te va a sorprender." },
      { tipo: "aviso", texto: "Los precios de entradas, billetes de tren y autobús cambian cada temporada y según el operador. Consúltalos el mismo día en las webs oficiales que enlazo al final, en vez de fiarte de una cifra escrita hace meses." }
    ]
  },
  "vida-nocturna-lisboa": {
    titulo: "Vida nocturna en Lisboa: Bairro Alto, Cais do Sodré y dónde salir",
    seoTitle: "Vida nocturna en Lisboa: dónde salir de noche por zonas",
    metaDescription: "Vida nocturna en Lisboa: dónde salir en Bairro Alto y Cais do Sodré, dónde escuchar fado y qué hacer de noche según el ambiente que buscas.",
    descripcion: "Bairro Alto, Cais do Sodré, fado y otros planes para salir de noche en Lisboa según el ambiente que busques.",
    imagen: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1200",
    imageAlt: "Calle estrecha de Lisboa llena de gente por la noche, entre bares iluminados",
    categoria: "Guías",
    fecha: "3 Feb 2026",
    fechaActualizacion: "Actualizado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 10,
    links: [
      { href: "/blog/chiado-bairro-alto-guia", label: "Guía de Chiado y Bairro Alto" },
      { href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" },
      { href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa" },
      { href: "/blog/restaurantes-romanticos-lisboa", label: "Restaurantes para una cena especial" },
      { href: "/blog/nochevieja-lisboa", label: "Nochevieja en Lisboa 2026" },
    ],
    fuentes: [
      { label: "Visit Lisboa — Bairro Alto", href: "https://www.visitlisboa.com/pt-pt/locais/bairro-alto" },
      { label: "Visit Lisboa — Cais do Sodré", href: "https://www.visitlisboa.com/en/places/cais-do-sodre" },
      { label: "Visit Lisboa — Lisboa Centro y vida nocturna", href: "https://www.visitlisboa.com/pt-pt/regions/lisboa-centro" },
      { label: "Metro de Lisboa — horarios y frecuencias", href: "https://www.metrolisboa.pt/viajar/horarios-e-frequencias/" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Si quieres ir de bar en bar, empieza en Bairro Alto. Cuando te apetezca cambiar de ambiente, baja por Bica hasta Cais do Sodré. Hacerlo en ese orden tiene una ventaja muy lisboeta. La cuesta te toca de bajada." },
      { tipo: "parrafo", texto: "Si prefieres algo menos centrado en beber o bailar, la noche también puede ser una cena tranquila, una casa de fado o un paseo por zonas iluminadas del centro. Esta guía está organizada por ambiente para que puedas decidir sin convertir la noche en una lista de locales que puede quedar desactualizada." },

      { tipo: "subtitulo", texto: "Bairro Alto: dónde empezar una noche de bares" },
      { tipo: "parrafo", texto: "En Bairro Alto los bares son pequeños y están muy cerca unos de otros. Antes de elegir dónde entrar, date una vuelta por las calles de alrededor. A veces basta con doblar una esquina para pasar de una calle llena a otra donde se puede conversar." },
      { tipo: "parrafo", texto: "Es una buena zona si quieres variedad sin depender de una reserva o de un único local. También sirve para una noche más corta: puedes cenar por Chiado, subir a Bairro Alto y volver sin necesidad de terminar en una discoteca." },
      { tipo: "subseccion", texto: "Qué ver en Bairro Alto de noche" },
      { tipo: "parrafo", texto: "No hace falta convertir el barrio en una ruta de monumentos. El interés nocturno está en recorrer sus calles, pasar por zonas como Rua da Atalaia y Rua do Norte, acercarte a miradores próximos y decidir sobre la marcha dónde entrar. Si quieres entender el barrio también de día, la guía de Chiado y Bairro Alto tiene más contexto histórico y urbano." },
      { tipo: "enlace", texto: "Para conocer el barrio más allá de la noche y no tratarlo solo como zona de bares.", href: "/blog/chiado-bairro-alto-guia", label: "Qué ver en Chiado y Bairro Alto" },

      { tipo: "subtitulo", texto: "Bica y Cais do Sodré: bajar hacia bares, restaurantes y Pink Street" },
      { tipo: "parrafo", texto: "Desde Bairro Alto se baja por Bica hacia el río. Al llegar a Cais do Sodré tienes bares y restaurantes en torno a la Rua Nova do Carvalho, la calle rosa que en los mapas también aparece como Pink Street. La estación está a unos pasos." },
      { tipo: "parrafo", texto: "Si ya has cenado cerca del Mercado da Ribeira, puedes empezar aquí mismo. Te ahorras subir a Bairro Alto para volver a bajar más tarde. Comprueba a qué hora sale tu último metro, tren o barco antes de contar con la estación para la vuelta." },

      { tipo: "subtitulo", texto: "Bairro Alto o Cais do Sodré: cuál elegir" },
      { tipo: "lista", items: [
        "Bairro Alto: mejor si quieres empezar caminando entre bares pequeños y ambiente de calle.",
        "Cais do Sodré: mejor si prefieres concentrar bares, restaurantes y opciones para continuar la noche en una misma zona.",
        "Los dos: tienen sentido juntos porque el recorrido natural baja desde Bairro Alto y Bica hacia Cais do Sodré.",
        "Ninguno: si buscas una noche tranquila, una cena larga o fado puede encajar mejor que una zona de fiesta.",
      ] },

      { tipo: "subtitulo", texto: "Fado: una noche distinta en Alfama, Mouraria o Madragoa" },
      { tipo: "parrafo", texto: "Si lo que quieres es escuchar fado, elige primero la sesión y organiza la cena alrededor de ella. En Alfama hay casas tradicionales donde se cena entre actuaciones. Pregunta por la hora de la música y el consumo mínimo antes de reservar." },
      { tipo: "enlace", texto: "Compara una cena con fado, un concierto y una noche de fado vadio.", href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" },

      { tipo: "subtitulo", texto: "Qué hacer en Lisboa de noche si no quieres salir de fiesta" },
      { tipo: "lista", items: [
        "Cenar con calma y terminar con un paseo corto por Chiado, Baixa o Cais do Sodré.",
        "Escuchar fado en un formato que encaje con tu presupuesto y el tiempo disponible.",
        "Elegir un mirador accesible al final de la tarde y enlazarlo con la cena.",
        "Pasear junto al Tajo por zonas céntricas y bien conectadas, sin cruzar media ciudad para encadenar planes.",
      ] },
      { tipo: "enlace", texto: "Si buscas una cena como plan principal de la noche.", href: "/blog/restaurantes-romanticos-lisboa", label: "Restaurantes para una cena especial en Lisboa" },

      { tipo: "subtitulo", texto: "Cómo volver: Metro y transporte nocturno" },
      { tipo: "parrafo", texto: "En condiciones normales, el Metro de Lisboa funciona todos los días de 06:30 a 01:00. En algunas noches especiales puede haber prolongaciones, pero no conviene asumirlas: comprueba el servicio del día si planeas volver tarde." },
      { tipo: "parrafo", texto: "Si tu plan termina después del Metro, revisa las opciones nocturnas de transporte público y las aplicaciones de transporte antes de salir. Lo práctico es decidir la vuelta antes de que termine la noche, sobre todo si tu alojamiento queda lejos de Bairro Alto o Cais do Sodré." },
      { tipo: "enlace", texto: "Para billetes, metro, buses y cómo combinar transporte según la zona.", href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa" },
      { tipo: "enlace", texto: "En Nochevieja cambian los cierres de estaciones y hay trenes de madrugada: lo tienes en la guía de esa noche.", href: "/blog/nochevieja-lisboa", label: "Nochevieja en Lisboa 2026" },

      { tipo: "subtitulo", texto: "Consejos para una primera noche" },
      { tipo: "lista", items: [
        "Elige una o dos zonas cercanas en lugar de cruzar la ciudad varias veces.",
        "Comprueba programación, horarios y condiciones directamente en el local que te interese.",
        "En calles muy concurridas, presta atención a móvil, cartera y pertenencias como harías en cualquier zona turística.",
        "Si vas a beber, deja resuelto de antemano cómo volver al alojamiento.",
        "No hace falta seguir la noche hasta tarde para disfrutar el ambiente: Bairro Alto y Cais do Sodré también funcionan para una salida corta.",
      ] },

      { tipo: "subtitulo", texto: "Una ruta sencilla para una primera noche" },
      { tipo: "parrafo", texto: "Una secuencia fácil es cenar por Chiado o cerca, caminar hacia Bairro Alto, bajar después por Bica y terminar en Cais do Sodré si todavía quieres continuar. Las zonas están conectadas de forma natural y evitas perder tiempo en desplazamientos largos." },
      { tipo: "parrafo", texto: "Si prefieres fado, cambia por completo el enfoque: cena y música en un barrio histórico, y deja la zona de bares para otra noche. Intentar meterlo todo en pocas horas suele convertir una experiencia agradable en una carrera." },
    ]
  },  "lisboa-en-invierno": {
    titulo: "Lisboa en invierno: por qué es la mejor época",
    descripcion: "Menos turistas, precios más bajos, clima suave y luz perfecta para fotografía. Todo lo que ganas visitando Lisboa entre noviembre y marzo.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Calle escalonada de Lisboa bajando entre fachadas de azulejo hacia el río Tajo",
    categoria: "Planificación",
    fecha: "1 Feb 2026",
    minutos: 10,
    contenido: [
      { tipo: "parrafo", texto: "Mucha gente da por hecho que a Lisboa hay que ir en verano. Justo por eso el invierno tiene ventajas: hay menos gente y la ciudad se recorre con más calma." },
      { tipo: "parrafo", texto: "El invierno en Lisboa no tiene nada que ver con el invierno del norte de Europa o de buena parte de Latinoamérica. Las temperaturas rara vez bajan de los 8-10 grados, hay una media de 5-6 horas de sol al día incluso en enero, y la luz tiene una cualidad dorada que los fotógrafos adoran. Sí, llueve, pero normalmente en chaparrones cortos que dan paso a cielos limpios." },
      { tipo: "subtitulo", texto: "Menos turistas, más Lisboa" },
      { tipo: "parrafo", texto: "La diferencia más brutal entre verano e invierno es la cantidad de gente. En julio y agosto, el Tranvía 28 tiene colas de una hora, los miradores están atestados y es imposible pasear por Alfama sin esquivar grupos de turistas con selfie sticks. En enero puedes subirte al tranvía 28 en la primera parada sin esperar, sentarte tranquilamente en el Mirador de Santa Luzia, y caminar por las callejuelas de Alfama escuchando solo tus pasos y el fado que sale de alguna ventana." },
      { tipo: "parrafo", texto: "Los museos están vacíos, los restaurantes tienen mesa sin reserva, y los locales recuperan sus sitios favoritos. Es la Lisboa auténtica, sin el filtro turístico que la transforma en verano." },
      { tipo: "subtitulo", texto: "Precios que hacen sonreír" },
      { tipo: "parrafo", texto: "Los vuelos a Lisboa en invierno cuestan entre un 30% y un 50% menos que en temporada alta. Un billete desde Madrid que en agosto cuesta 150-200€ ida y vuelta, en febrero lo encuentras por 40-60€. Los hoteles bajan de precio de forma similar: habitaciones que en verano cuestan 150€ por noche, en invierno las consigues por 70-80€. Y los Airbnb del centro, que en agosto son prohibitivos, en enero tienen precios de barrio residencial." },
      { tipo: "lista", items: [
        "Vuelos: 30-50% más baratos que en verano",
        "Hoteles: 40-60% de descuento respecto a temporada alta",
        "Restaurantes: Mismos precios, pero con menos espera y mejor servicio",
        "Entradas: Algunos monumentos tienen descuentos en temporada baja",
        "Transporte: Menos congestión, tranvías y buses más puntuales"
      ]},
      { tipo: "subtitulo", texto: "La luz de invierno en Lisboa" },
      { tipo: "parrafo", texto: "Si te interesa la fotografía, el invierno en Lisboa es un regalo. El sol está más bajo, lo que crea sombras largas y una luz dorada que dura más tiempo. La golden hour de verano dura quince minutos; en invierno puede durar más de una hora. Los atardeceres sobre el Tajo son más dramáticos, con cielos que pasan del rosa al morado con nubes que añaden textura." },
      { tipo: "parrafo", texto: "Los mejores miradores para fotografía invernal son el Mirador da Senhora do Monte (sin nadie, luz perfecta a las cuatro de la tarde), Santa Catarina (el sol se pone detrás del puente) y el Castelo de São Jorge (la luz rasante ilumina los tejados de Alfama de forma espectacular)." },
      { tipo: "subtitulo", texto: "Qué hacer en un día de lluvia" },
      { tipo: "parrafo", texto: "Si te toca un día de lluvia, hay planes bajo techo. El Oceanário de Lisboa da para una mañana entera. El Museo Nacional del Azulejo está cerrado por obras desde noviembre de 2025, así que este invierno no cuentes con él. En el Time Out Market puedes comer de varios puestos sin salir a la calle. Y sentarte en un café histórico como A Brasileira o Café Nicola a ver llover con una bica (el espresso portugués) también es un buen plan." },
      { tipo: "tip", texto: "Lleva un paraguas plegable y zapatos impermeables. La calçada portuguesa (el empedrado típico) es muy resbaladiza cuando se moja. Las chaparrones suelen durar 20-30 minutos y luego sale el sol." },
      { tipo: "subtitulo", texto: "Eventos de invierno" },
      { tipo: "parrafo", texto: "Lisboa en invierno tiene eventos únicos: los mercados navideños de diciembre, la celebración de Año Nuevo con fuegos artificiales sobre el Tajo (uno de los mejores de Europa), el carnaval en febrero con desfiles por la Avenida da Liberdade, y el festival de fado en varios locales durante todo el invierno. La programación cultural es intensa porque los lisboetas, sin playa, se refugian en conciertos, teatro y exposiciones." }
    ]
  },
  "errores-turistas-lisboa": {
    titulo: "15 errores comunes al visitar Lisboa y cómo evitarlos",
    seoTitle: "15 errores al visitar Lisboa y cómo evitarlos",
    metaDescription: "Errores comunes al viajar a Lisboa: transporte, tranvía 28, Lisboa Card, cuestas, Sintra, horarios y planificación. Consejos actualizados para 2026.",
    descripcion: "Quince errores de planificación que pueden hacerte perder tiempo o dinero en Lisboa, con alternativas prácticas y datos actualizados de transporte.",
    imagen: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200",
    imageAlt: "Gente esperando junto a una calle estrecha de Lisboa mientras pasa un tranvía",
    categoria: "Consejos",
    fecha: "28 Ene 2026",
    fechaActualizacion: "Actualizado en septiembre de 2026",
    dateModified: "2026-09-21",
    minutos: 11,
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Cómo moverse por Lisboa' },
      { href: '/blog/tarjeta-navegante-lisboa', label: 'Tarjeta Navegante y tarifas 2026' },
      { href: '/blog/lisboa-card-vale-la-pena', label: 'Cuándo compensa la Lisboa Card' },
      { href: '/blog/sintra-desde-lisboa', label: 'Cómo organizar Sintra' },
      { href: '/blog/aeropuerto-lisboa-al-centro', label: 'Aeropuerto al centro' },
      { href: '/blog/donde-alojarse-en-lisboa', label: 'Dónde alojarse en Lisboa' },
    ],
    fuentes: [
      { label: 'Metro de Lisboa: tarifas 2026', href: 'https://www.metrolisboa.pt/en/2025/12/19/new-fares-2026-2/' },
      { label: 'Metro de Lisboa: compra de títulos', href: 'https://www.metrolisboa.pt/en/buy/' },
      { label: 'CARRIS: línea 28E y alteraciones', href: 'https://www.carris.pt/viaje/carreiras/28e/' },
      { label: 'Visit Lisboa Shop: Lisboa Card', href: 'https://shop.visitlisboa.com/es/products/lisboa-card' },
      { label: 'Visit Lisboa Shop: cómo funciona la Lisboa Card', href: 'https://shop.visitlisboa.com/pt/blogs/news/how-lisboa-card-works' },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Los errores que más estropean un viaje a Lisboa no suelen ser dramáticos. Son decisiones pequeñas: cruzar la ciudad varias veces el mismo día, comprar un pase sin calcularlo, reservar demasiado justo en Sintra o asumir que un tranvía funciona exactamente como viste en un vídeo antiguo. Esta lista se centra en esas decisiones corregibles." },

      { tipo: "subtitulo", texto: "1. Organizar el día por atracciones y no por zonas" },
      { tipo: "parrafo", texto: "Belém, Alfama, Graça, Parque das Nações y Chiado pueden parecer próximos cuando los miras como una lista de imprescindibles. En la práctica, saltar de una zona a otra añade transporte y cuestas. Agrupa cada jornada por barrios cercanos y deja los desplazamientos largos para uno o dos momentos concretos." },

      { tipo: "subtitulo", texto: "2. Subestimar las cuestas y la calçada portuguesa" },
      { tipo: "parrafo", texto: "Una distancia corta en el mapa puede incluir una subida fuerte o pavimento de piedra pulida. Elige calzado estable y, si el recorrido termina en Graça o Alfama, mira también el desnivel y no solo los minutos que marca la aplicación." },

      { tipo: "subtitulo", texto: "3. Construir el itinerario alrededor del tranvía 28E" },
      { tipo: "parrafo", texto: "El 28E es una experiencia histórica, pero no debería ser la pieza que sostiene todo tu día. CARRIS publica alteraciones temporales de recorrido y sustituciones por autobús cuando hay obras o cortes. Comprueba el estado de la línea el mismo día y ten una alternativa." },
      { tipo: "enlace", texto: "Si quieres usarlo por la experiencia y no depender de él para llegar a tiempo a otra reserva, revisa primero su guía.", href: "/blog/tram-28-historia-guia", label: "Tranvía 28: ruta y consejos" },

      { tipo: "subtitulo", texto: "4. Comprar el primer billete de transporte que ves" },
      { tipo: "parrafo", texto: "En 2026 el billete Carris/Metro cuesta 1,90 €, el zapping en Metro descuenta 1,72 €, el billete de 24 horas Carris/Metro cuesta 7,25 € y el pago directo con tarjeta bancaria en Metro cuesta 1,92 €. Ninguna opción es automáticamente la mejor: depende de cuántos trayectos harás y de qué operadores vayas a utilizar." },
      { tipo: "enlace", texto: "Compara títulos antes de cargar la tarjeta.", href: "/blog/tarjeta-navegante-lisboa", label: "Tarjeta Navegante en Lisboa" },

      { tipo: "subtitulo", texto: "5. Comprar la Lisboa Card sin comparar tu itinerario" },
      { tipo: "parrafo", texto: "La Lisboa Card puede incluir transporte y más de 50 museos o espacios culturales, además de descuentos, pero que tenga muchas inclusiones no significa que vayas a utilizarlas. Mira qué monumentos quieres visitar de verdad, comprueba sus condiciones actuales y compara el coste antes de comprar." },
      { tipo: "parrafo", texto: "Además, algunas visitas tienen condiciones propias. La información oficial de 2026 indica que Torre de Belém y Mosteiro dos Jerónimos requieren reserva de fecha y hora con Lisboa Card. No asumas que tener la tarjeta elimina automáticamente toda reserva o espera." },
      { tipo: "enlace", texto: "La comparación completa está separada para no convertir este artículo en una calculadora.", href: "/blog/lisboa-card-vale-la-pena", label: "¿Vale la pena la Lisboa Card?" },

      { tipo: "subtitulo", texto: "6. Asumir que todos los museos y monumentos tienen el mismo horario" },
      { tipo: "parrafo", texto: "Los lunes, ojo: los grandes monumentos y museos nacionales cierran ese día, entre ellos el Monasterio de los Jerónimos, la Torre de Belém y el Museu Nacional de Arte Contemporânea. El Castelo de São Jorge y Pastéis de Belém, en cambio, abren todos los días. Cada espacio tiene además sus cierres puntuales y su última admisión. Si una visita es importante para ti, comprueba la web oficial de ese lugar y no una captura antigua o una guía sin fecha." },

      { tipo: "subtitulo", texto: "7. Reservar Sintra con márgenes demasiado pequeños" },
      { tipo: "parrafo", texto: "El Palácio da Pena utiliza franjas horarias y llegar desde la estación de Sintra requiere otro desplazamiento. Colocar un tren, una subida y una entrada cronometrada sin margen convierte cualquier retraso en un problema. Reserva el día alrededor de la hora más rígida y no alrededor de una lista de cuatro palacios." },
      { tipo: "enlace", texto: "Aquí tienes una ruta pensada precisamente para evitar ese problema.", href: "/blog/sintra-desde-lisboa", label: "Sintra desde Lisboa" },

      { tipo: "subtitulo", texto: "8. Intentar hacer Sintra y Cascais como dos viajes completos el mismo día" },
      { tipo: "parrafo", texto: "Se pueden conectar, pero eso no significa que sea la mejor forma de conocer ambos lugares. Si tu prioridad es entrar en palacios y caminar por Sintra, añadir Cascais reduce el margen. Con cuatro o cinco días en Lisboa, suele ser más fácil separar las jornadas." },

      { tipo: "subtitulo", texto: "9. Elegir el traslado del aeropuerto solo por el precio" },
      { tipo: "parrafo", texto: "El Metro es económico y la Línea Roja conecta el aeropuerto con la red, pero una maleta grande, una llegada cercana al cierre o un alojamiento con una fuerte subida pueden hacer que otra opción sea más práctica. Mira el trayecto completo hasta la puerta, no solo el primer tramo." },
      { tipo: "enlace", texto: "Compara Metro, taxi y TVDE según tu destino y equipaje.", href: "/blog/aeropuerto-lisboa-al-centro", label: "Aeropuerto de Lisboa al centro" },

      { tipo: "subtitulo", texto: "10. Reservar alojamiento mirando solo la distancia en kilómetros" },
      { tipo: "parrafo", texto: "En Lisboa importan mucho la estación cercana, la pendiente y lo que harás por la noche. Un alojamiento que parece muy próximo al centro puede exigir una subida incómoda todos los días; otro algo más alejado puede estar mejor conectado." },
      { tipo: "enlace", texto: "La comparación de zonas incluye precisamente transporte, cuestas y tipo de viaje.", href: "/blog/donde-alojarse-en-lisboa", label: "Dónde alojarse en Lisboa" },

      { tipo: "subtitulo", texto: "11. Elegir dónde comer únicamente por estar en una plaza famosa" },
      { tipo: "parrafo", texto: "No hace falta asumir que una terraza de Rossio es mala ni que una tasca escondida será buena. Mira el menú, los precios y reseñas recientes antes de sentarte. Si el local no encaja con lo que quieres gastar, caminar unos minutos puede darte más opciones sin convertirlo en una regla contra los lugares turísticos." },

      { tipo: "subtitulo", texto: "12. Depender de una sola forma de pago" },
      { tipo: "parrafo", texto: "Portugal acepta ampliamente pagos electrónicos, pero llevar una alternativa evita problemas si un terminal falla o un establecimiento tiene condiciones distintas. No necesitas cargar grandes cantidades de efectivo: basta con no depender de un único medio." },
      { tipo: "enlace", texto: "Para tarjetas, cajeros y conversiones de moneda, usa la guía específica.", href: "/blog/como-pagar-en-portugal", label: "Cómo pagar en Portugal" },

      { tipo: "subtitulo", texto: "13. Llenar cada hora con una reserva" },
      { tipo: "parrafo", texto: "Lisboa funciona mejor con margen. Una cola, una cuesta, una comida larga o simplemente querer quedarse en un mirador pueden romper un itinerario cronometrado. Reserva lo que realmente exige hora y deja el resto del día suficientemente flexible." },

      { tipo: "subtitulo", texto: "14. No tener plan B para lluvia" },
      { tipo: "parrafo", texto: "La lluvia no obliga a perder el día, pero sí puede hacer menos agradables las colinas y la calçada. Guarda una visita cubierta y una zona plana como alternativa para mover el orden del itinerario sin improvisar desde cero." },
      { tipo: "enlace", texto: "Tenemos una ruta completa de alternativas cubiertas.", href: "/blog/lisboa-cuando-llueve", label: "Qué hacer en Lisboa cuando llueve" },

      { tipo: "subtitulo", texto: "15. Confundir “ver mucho” con aprovechar el viaje" },
      { tipo: "parrafo", texto: "Diez monumentos en un día pueden producir muchas fotos y poca memoria de la ciudad. Lisboa también se entiende caminando por un barrio, sentándose junto al Tajo o dejando tiempo para una comida. El mejor itinerario no es el que tiene más paradas, sino el que puedes hacer sin correr." },

      { tipo: "subtitulo", texto: "La regla que resume los quince" },
      { tipo: "parrafo", texto: "Comprueba los datos que cambian, agrupa el día por zonas y deja margen. Con esas tres decisiones evitas buena parte de los problemas de transporte, reservas y presupuesto que más complican una primera visita." },
      { tipo: "enlace", texto: "Si prefieres empezar con una ruta ya organizada por zonas, compara los itinerarios según los días que tengas.", href: "/itinerarios", label: "Ver itinerarios de Lisboa" },
    ]
  },  "historia-de-lisboa": {
    titulo: "Historia de Lisboa: de Olisipo al siglo XXI",
    descripcion: "Una historia de Lisboa contada por capas: ciudad romana, medina islámica, conquista de 1147, expansión marítima, terremoto de 1755, dictadura, revolución y transformación contemporánea.",
    seoTitle: "Historia de Lisboa: de Olisipo al siglo XXI",
    metaDescription: "Historia de Lisboa explicada por etapas y lugares: Olisipo romana, ciudad islámica, 1147, expansión portuguesa, terremoto de 1755 y Lisboa contemporánea.",
    imagen: "/images/lisboa-originales/mural-historia-lisboa.jpg",
    imageAlt: "Mural pintado a mano con escenas de la historia de Lisboa",
    categoria: "Cultura",
    fecha: "20 Mar 2026",
    fechaActualizacion: "Actualizado en septiembre de 2026",
    dateModified: "2026-09-23",
    minutos: 14,
    links: [
      { href: "/blog/terremoto-lisboa-1755", label: "Qué cambió el terremoto de 1755" },
      { href: "/blog/arquitectura-manuelina-lisboa", label: "Cómo reconocer el estilo manuelino" },
      { href: "/blog/descubrimientos-portugueses-lisboa", label: "Lisboa y la expansión portuguesa" },
      { href: "/blog/alfama-historia-guia", label: "Recorrer Alfama con contexto" },
    ],
    fuentes: [
      { label: "Gabinete de Estudos Olisiponenses — Projeto História de Lisboa", href: "https://geo.lisboa.pt/atividades-e-difusao/projetos/historia-de-lisboa" },
      { label: "Revelar Lisboa — Arqueologia de Lisboa", href: "https://revelar.lisboa.pt/sobre-lisboa/arqueologia-de-lisboa" },
      { label: "Arquivo Municipal de Lisboa — História", href: "https://arquivomunicipal.lisboa.pt/sobre-nos/historia/" },
      { label: "Câmara Municipal de Lisboa — História de Lisboa: Tempos Fortes", href: "https://www.lisboa.pt/fileadmin/informacao/publicacoes/olisipografia/Historia_de_Lisboa-Tempos_Fortes.pdf" },
      { label: "Arquivo Municipal de Lisboa — O 25 de Abril é das pessoas", href: "https://arquivomunicipal.lisboa.pt/publicacoes/documento-do-mes/detalhe/o-25-de-abril-e-das-pessoas" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Lisboa no se entiende bien como una línea de fechas. Se entiende por capas. Debajo de la Baixa pombalina aparecen restos romanos; alrededor del castillo sobreviven trazados heredados de la ciudad medieval; Belém habla de la expansión marítima portuguesa; y Parque das Nações explica una transformación urbana de finales del siglo XX. La historia sigue visible porque cada época reutilizó, destruyó o reconstruyó la anterior." },
      { tipo: "parrafo", texto: "Eso también obliga a ser prudentes con algunas frases repetidas en guías turísticas. La investigación arqueológica sobre Lisboa sigue avanzando y el propio Gabinete de Estudos Olisiponenses señala que nuevas excavaciones y estudios están ampliando lo que sabemos de la ciudad. Por eso aquí separo lo documentado de las leyendas y evito presentar una fecha única de «fundación» como si estuviera resuelta." },
      { tipo: "subtitulo", texto: "Antes de Roma: una ciudad con pasado, pero sin una fundación simple" },
      { tipo: "parrafo", texto: "La arqueología documenta ocupación y contactos comerciales anteriores al dominio romano en el área de Lisboa. Las conexiones con pueblos mediterráneos, incluidos los fenicios, forman parte de esa historia temprana, pero convertirlas en una escena exacta de fundación o afirmar con seguridad un nombre fenicio concreto simplifica un período que conocemos a partir de restos fragmentarios." },
      { tipo: "parrafo", texto: "La leyenda de Ulises pertenece a otra categoría: es una tradición cultural asociada al nombre de la ciudad, no una explicación arqueológica de su origen. Puede ser interesante como mito, pero no sustituye la evidencia material." },
      { tipo: "subtitulo", texto: "Olisipo: la Lisboa romana que todavía aparece bajo el centro" },
      { tipo: "parrafo", texto: "Con Roma, Olisipo quedó integrada en una red urbana y comercial mucho mayor. Lo importante para quien visita Lisboa hoy es que esa ciudad no desapareció por completo: algunos de sus restos siguen apareciendo bajo calles y edificios del centro histórico." },
      { tipo: "parrafo", texto: "El Museu de Lisboa — Teatro Romano permite ver uno de los ejemplos más claros. También existen el criptopórtico conocido como Galerias Romanas de la Rua da Prata y otros hallazgos documentados por la arqueología municipal. Mirar estos restos cambia la lectura de Lisboa: la Baixa y las colinas cercanas no empezaron con los edificios que vemos en superficie." },
      { tipo: "subtitulo", texto: "La Lisboa islámica y la forma de la ciudad medieval" },
      { tipo: "parrafo", texto: "Lisboa estuvo bajo dominio islámico durante varios siglos antes de 1147. La ciudad fortificada ocupaba la colina del castillo y se relacionaba con el río como espacio defensivo, comercial y de comunicación. Más que buscar una supuesta calle «intacta» de aquella época, conviene observar la lógica urbana: pendientes, callejones, recorridos irregulares y la relación entre la zona alta y el Tajo." },
      { tipo: "parrafo", texto: "Alfama y las áreas próximas al Castelo conservan mejor esa sensación de ciudad construida por acumulación que la cuadrícula posterior de la Baixa. No significa que cada casa sea medieval ni que el barrio haya quedado congelado durante siglos; significa que su estructura permite leer una etapa de Lisboa que la reconstrucción pombalina transformó en otras zonas." },
      { tipo: "subtitulo", texto: "1147: la conquista que cambió el poder de la ciudad" },
      { tipo: "parrafo", texto: "En 1147, Afonso Henriques conquistó Lisboa y la incorporó al reino portugués, con participación de cruzados que viajaban hacia Tierra Santa. La conquista puso fin al dominio islámico de la ciudad, pero no borró de un día para otro a la población ni las estructuras urbanas anteriores." },
      { tipo: "parrafo", texto: "Lisboa fue ganando peso político y económico y se convirtió en capital del reino en el siglo XIII. A partir de ahí, el crecimiento hacia el río y la consolidación de instituciones religiosas, comerciales y administrativas prepararon una ciudad muy distinta de la pequeña fortaleza de la colina." },
      { tipo: "subtitulo", texto: "Siglos XV y XVI: Lisboa como puerto de una red imperial" },
      { tipo: "parrafo", texto: "La expansión marítima portuguesa transformó Lisboa de manera profunda. El comercio con África, Asia y América concentró riqueza, mercancías y población en la capital y dejó una huella monumental visible sobre todo en Belém. El Mosteiro dos Jerónimos y la Torre de Belém pertenecen a ese contexto y ayudan a entender por qué el manuelino está tan ligado al reinado de D. Manuel I y al poder marítimo portugués." },
      { tipo: "parrafo", texto: "Esa etapa no debe contarse únicamente como una sucesión de navegantes y monumentos. La expansión también estuvo ligada a conquista, explotación colonial y esclavitud. Entender ambas dimensiones evita convertir la historia de Lisboa en una celebración sin contexto." },
      { tipo: "enlace", texto: "Si quieres reconocer en piedra los símbolos políticos y marítimos de este período, la guía del manuelino funciona mejor que memorizar fechas.", href: "/blog/arquitectura-manuelina-lisboa", label: "Qué es el estilo manuelino" },
      { tipo: "subtitulo", texto: "1755: el momento en que la ciudad tuvo que rediseñarse" },
      { tipo: "parrafo", texto: "El 1 de noviembre de 1755 Lisboa sufrió un gran terremoto, seguido por un tsunami e incendios. Las cifras exactas varían según la fuente y el método de estimación; una publicación de la Câmara Municipal de Lisboa sitúa las víctimas en torno a 10.000–12.000 para una ciudad de aproximadamente 250.000 habitantes. Lo esencial no es inflar el número: la destrucción cambió el centro urbano de manera irreversible." },
      { tipo: "parrafo", texto: "La reconstrucción de la zona baja produjo la Lisboa de calles rectas y manzanas regulares que hoy asociamos con la Baixa Pombalina. Por eso Rossio, Rua Augusta y Praça do Comércio se leen de forma distinta cuando sabes que su orden no es casual: forman parte de una respuesta urbana posterior a la catástrofe." },
      { tipo: "enlace", texto: "El terremoto merece una pieza aparte porque sus consecuencias fueron urbanísticas, políticas, científicas y culturales, no solo destructivas.", href: "/blog/terremoto-lisboa-1755", label: "El terremoto de Lisboa de 1755" },
      { tipo: "subtitulo", texto: "Del siglo XIX al Estado Novo: una capital que vuelve a expandirse" },
      { tipo: "parrafo", texto: "Durante los siglos XIX y XX Lisboa volvió a crecer fuera del núcleo histórico. La monarquía terminó en 1910 con la implantación de la República. Después, el Estado Novo consolidó un régimen autoritario que marcó Portugal durante buena parte del siglo XX y dejó huellas políticas, sociales y urbanas en la capital." },
      { tipo: "parrafo", texto: "Para leer esa Lisboa no basta con Alfama y Belém. La Avenida da Liberdade, las Avenidas Novas, edificios institucionales y barrios construidos durante distintas fases de expansión muestran cómo la ciudad fue dejando de concentrarse únicamente alrededor del castillo y la Baixa." },
      { tipo: "subtitulo", texto: "25 de abril de 1974: Lisboa como escenario de la revolución" },
      { tipo: "parrafo", texto: "El 25 de abril de 1974 el movimiento militar que derribó la dictadura tuvo algunos de sus episodios decisivos en Lisboa. El Largo do Carmo, la Baixa y otras zonas del centro siguen ligados a la memoria de aquel día. La imagen de los claveles en los fusiles no es solo una metáfora posterior: el Arquivo Municipal conserva testimonios y fotografías que documentan cómo la flor quedó asociada a los soldados y a la población." },
      { tipo: "parrafo", texto: "Conviene evitar otra simplificación frecuente: decir que la revolución «no disparó un solo tiro». La transición fue comparativamente poco sangrienta, pero en Lisboa hubo víctimas mortales causadas por disparos de agentes de la PIDE/DGS. Recordarlo hace la historia más precisa, no menos simbólica." },
      { tipo: "subtitulo", texto: "1986 y Expo 98: cómo aparece la Lisboa contemporánea" },
      { tipo: "parrafo", texto: "La entrada de Portugal en la Comunidad Económica Europea en 1986 y la Expo 98 forman parte de otra etapa de transformación. La exposición internacional impulsó la reconversión del frente oriental donde hoy están Oriente y Parque das Nações. Allí la ciudad se entiende de otra manera: grandes infraestructuras, paseo ribereño, arquitectura contemporánea y una relación con el Tajo muy distinta de la del casco antiguo." },
      { tipo: "enlace", texto: "Si quieres ver esa ruptura con la Lisboa histórica en un paseo corto, Oriente y Parque das Nações son el ejemplo más claro.", href: "/blog/parque-das-nacoes-lisboa-que-ver", label: "Qué ver en Parque das Nações" },
      { tipo: "subtitulo", texto: "Cómo leer la historia de Lisboa mientras caminas" },
      { tipo: "lista", items: [
        "Para la ciudad romana: Museu de Lisboa — Teatro Romano y el entorno de la Sé.",
        "Para la estructura medieval: Alfama, Castelo y Mouraria, sin asumir que todo lo visible pertenece a una sola época.",
        "Para la expansión marítima: Belém, Jerónimos y Torre de Belém.",
        "Para 1755 y la reconstrucción: Baixa, Rossio y Praça do Comércio.",
        "Para el siglo XX político: Largo do Carmo y el centro asociado al 25 de Abril.",
        "Para la transformación de finales del siglo XX: Oriente y Parque das Nações.",
      ] },
      { tipo: "parrafo", texto: "No necesitas recorrer estas seis capas el mismo día. La utilidad de conocerlas es otra: dejar de ver Lisboa como una colección de monumentos aislados. Cada barrio empieza a explicar por qué tiene esa forma, por qué determinados edificios están allí y qué parte de la ciudad anterior sobrevivió debajo." },
    ],
  },
  "terremoto-lisboa-1755": {
    dateModified: "2026-12-18",
    fechaActualizacion: "Revisado el 18 de diciembre de 2026",
    titulo: "El terremoto de Lisboa de 1755: qué pasó y qué huellas quedan",
    seoTitle: "Terremoto de Lisboa de 1755: qué pasó, víctimas y qué ver hoy",
    metaDescription: "1 de noviembre de 1755: terremoto, tsunami e incendios. Cuántos murieron, cómo se rehízo la Baixa y dónde ver hoy sus huellas: el Carmo, la Praça do Comércio y Quake.",
    descripcion: "El 1 de noviembre de 1755, un terremoto de magnitud estimada en torno a 8,7 devastó buena parte de Lisboa. El desastre, la reconstrucción y su impacto filosófico.",
    imagen: "/images/lisboa-originales/azulejo-terreiro-do-paco-siglo-xviii.png",
    imageAlt: "Panel de azulejos que representa el Terreiro do Paço a comienzos del siglo XVIII, con soldados y carruajes en la plaza, tal como era antes del terremoto de 1755",
    categoria: "Cultura",
    fecha: "18 Mar 2026",
    minutos: 15,
    fuentes: [
      { label: "Lisboa Interativa (CML) — O terramoto de 1 de novembro de 1755", href: "https://geo.lisboa.pt/atividades-e-difusao/investigacao/detalhe/o-terramoto-de-1-de-novembro-de-1755" },
          {"label":"CML — ReSist: magnitud estimada del terremoto de 1755","href":"https://www.lisboa.pt/temas/seguranca-e-prevencao/sismos/programa-resist/divulgacao-e-sensibilizacao/apresentacao"},
],
    contenido: [
      { tipo: "parrafo", texto: "El 1 de noviembre de 1755 era Día de Todos los Santos, y a las 9:40 de la mañana las iglesias de Lisboa estaban llenas. Entonces empezó a temblar la tierra. Lisboa era una ciudad rica, con el puerto lleno de barcos que traían el oro de Brasil, y en unas horas perdió buena parte de lo que tenía." },
      { tipo: "parrafo", texto: "Lo que pasó en las siguientes horas —el terremoto, el tsunami y los incendios— arrasó buena parte de la ciudad y mató a miles de personas. La historia continúa en la reconstrucción de la Baixa y en el debate filosófico que provocó la catástrofe. La Câmara Municipal de Lisboa emplea una magnitud estimada de 8,7: no es una medición instrumental de 1755." },
      { tipo: "subtitulo", texto: "El día más oscuro: 1 de noviembre de 1755" },
      { tipo: "parrafo", texto: "Era el Día de Todos los Santos. Prácticamente toda la población católica de Lisboa estaba en misa cuando el primer temblor sacudió la ciudad a las 9:40. Los testigos describen un rugido sordo que vino de bajo tierra, seguido de tres sacudidas violentas durante nueve o diez minutos. Las iglesias, llenas de fieles, se derrumbaron. Los palacios se agrietaron. Las calles se abrieron." },
      { tipo: "parrafo", texto: "Pero lo peor estaba por llegar. El terremoto generó un tsunami que llegó al estuario del Tajo unos cuarenta minutos después. Una ola de seis metros entró por el río y barrió el barrio de Belém y la orilla del Tajo. Quienes habían sobrevivido al terremoto corriendo hacia el río para alejarse de los edificios fueron engullidos por el agua." },
      { tipo: "parrafo", texto: "Luego llegaron los incendios. Las velas encendidas en los altares durante la misa, las cocinas que ardían preparando el festín de Todos los Santos, los braseros encendidos por el frío de noviembre... En ausencia de suministro de agua (la red de tuberías se había destruido), los incendios ardieron durante cinco días. La Lisboa medieval, con sus edificios de madera y sus calles estrechas, fue consumida por el fuego." },
      { tipo: "subtitulo", texto: "Las cifras de la tragedia" },
      { tipo: "parrafo", texto: "Los historiadores todavía no se ponen de acuerdo en la cifra. Joaquim José Moreira de Mendonça, que vivió el terremoto, contó unos 10.000 muertos en Lisboa (5.000 ese mismo día y otros 5.000 durante noviembre), en una ciudad de unos 200.000 habitantes; otras estimaciones posteriores la elevan por encima de 30.000. Fuera de Lisboa, el tsunami también causó víctimas en el Algarve, en Cádiz y en la costa de Marruecos." },
      { tipo: "parrafo", texto: "El incendio arrasó cerca de un tercio de la ciudad y dos tercios de las casas quedaron inhabitables. Desaparecieron bajo los escombros la mayoría de las grandes bibliotecas con manuscritos únicos, archivos históricos, colecciones de arte reunidas durante siglos, y decenas de iglesias con siglos de historia. Es imposible calcular lo que se perdió en términos de patrimonio cultural e histórico." },
      { tipo: "subtitulo", texto: "Pombal: el hombre que rehízo Lisboa" },
      { tipo: "parrafo", texto: "La leyenda dice que cuando el rey José I preguntó a su primer ministro, Sebastião José de Carvalho e Melo (más conocido como el Marqués de Pombal), qué debía hacerse, este respondió: 'Enterrar a los muertos y cuidar a los vivos'. Acertada o no, la anécdota captura perfectamente el pragmatismo de Pombal." },
      { tipo: "parrafo", texto: "Pombal organizó en días lo que hubiera tardado años en cualquier otra administración de la época. Militarizó la ciudad para evitar el saqueo. Instaló campos de refugiados en las colinas. Creó brigadas para enterrar los cadáveres (algunos fueron enterrados en el mar para evitar epidemias). Y luego se puso a diseñar la nueva Lisboa." },
      { tipo: "parrafo", texto: "El plan de Pombal para reconstruir la Baixa (el barrio más destruido) fue revolucionario. Calles rectilíneas trazadas en cuadrícula, lo que en 1755 era una modernidad urbanística extraordinaria. Edificios estandarizados con estructuras de madera llamadas 'gaiola pombalina' (jaula pombalina), un sistema antisísmico que los ingenieros modernos todavía admiran. Plazas regulares que conectaban la nueva ciudad con el río." },
      { tipo: "tip", texto: "La Baixa Pombalina se reconstruyó después del terremoto. Al caminar por la Rua Augusta o la Praça do Comércio puedes reconocer la cuadrícula y las plazas de aquel proyecto." },
      { tipo: "subtitulo", texto: "El impacto filosófico: Voltaire y el problema del mal" },
      { tipo: "parrafo", texto: "El terremoto de Lisboa no solo destruyó edificios: sacudió los cimientos intelectuales del siglo XVIII. En un período en que filósofos como Leibniz argumentaban que vivimos en 'el mejor de los mundos posibles' gracias a la providencia divina, la destrucción de una ciudad el Día de Todos los Santos mientras sus habitantes estaban en misa fue un argumento poderoso en contra." },
      { tipo: "parrafo", texto: "Voltaire escribió su célebre 'Poème sur le désastre de Lisbonne' solo tres semanas después del terremoto, atacando la filosofía del optimismo: ¿Cómo puede ser este el mejor mundo posible si en él ocurren estas catástrofes? Su novela Cándido, publicada cuatro años después, tiene en el terremoto de Lisboa uno de sus episodios centrales y sigue siendo hoy la crítica literaria más brillante del optimismo irreflexivo." },
      { tipo: "parrafo", texto: "El debate filosófico generado por el terremoto de Lisboa contribuyó al desarrollo de lo que llamamos la teodicea moderna (el problema de cómo puede existir el mal si Dios es todopoderoso y bueno) y al nacimiento de una visión más secular del mundo que caracterizaría la Ilustración." },
      { tipo: "subtitulo", texto: "Qué ver hoy: las huellas del terremoto en Lisboa" },
      { tipo: "parrafo", texto: "La Lisboa que visitas hoy fue construida en su mayor parte después de 1755. Pero hay rastros visibles de la catástrofe y la reconstrucción en toda la ciudad. Las ruinas del Convento do Carmo, en el Chiado, fueron dejadas deliberadamente como memorial del terremoto: la nave de la iglesia está abierta al cielo, con las columnas góticas supervivientes apuntando hacia arriba como dedos. Es el monumento accidental más elocuente de Lisboa." },
      { tipo: "parrafo", texto: "La Praça do Comércio forma parte de la reconstrucción posterior al terremoto. El nombre Terreiro do Paço recuerda el Palácio da Ribeira, la residencia real destruida en 1755. La estatua ecuestre de bronce de José I preside el centro de la plaza." },
      { tipo: "tip", texto: "En el Museu de Lisboa (Palácio Pimenta) hay maquetas y grabados que muestran la Lisboa pre y post-terremoto. Es la mejor manera de entender qué cambió y qué se perdió ese 1 de noviembre de 1755." },
      { tipo: "parrafo", texto: "Si vas a Belém, allí está Quake, un centro dedicado solo al terremoto de 1755, con una sala que simula el temblor. Se entra con hora reservada, la entrada de adulto va de 23,50 a 29,50 € según la franja y no admite menores de 4 años. Antes de reservar, lee sus restricciones de salud." },
      { tipo: "enlace", texto: "La cuadrícula de Pombal se entiende mejor andando. Ruta a pie por la Baixa, de la Praça do Comércio al Rossio.", href: "/blog/baixa-lisboa-que-ver", label: "Qué ver en la Baixa de Lisboa" }
    ]
  },
  "descubrimientos-portugueses-lisboa": {
    dateModified: "2026-12-18",
    fechaActualizacion: "Revisado el 18 de diciembre de 2026",
    fuentes: [
      {"label":"Museu de Marinha — llegada portuguesa a Tanegashima en 1543","href":"https://cultura.marinha.pt/pt/museumarinha_web/multimedia_web/Paginas/espingarda-tanegashima.aspx"},
      {"label":"MMP — Mosteiro dos Jerónimos: horario y cierres","href":"https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo"},
      {"label":"Padrão dos Descobrimentos — taquilla","href":"https://padraodosdescobrimentos.pt/bilheteira/"},
    ],
    titulo: "Los Descubrimientos portugueses: qué pasó y dónde verlo hoy en Lisboa",
    seoTitle: "Descubrimientos portugueses: historia y dónde verla en Belém",
    metaDescription: "De Ceuta a la India y Japón: quién pagó los viajes portugueses, qué dejaron en Lisboa, lo que costaron a otros pueblos y qué ver hoy en Belém para entenderlo.",
    descripcion: "De Ceuta a la India y Japón: quién pagó los viajes portugueses de los siglos XV y XVI, qué dejaron en Lisboa, lo que costaron a otros pueblos y qué ver hoy en Belém para entenderlo.",
    imagen: "/images/actividades/passeio-barco-rio-tejo-lisboa.webp",
    imageAlt: "Velero navegando por el Tajo frente a Lisboa, con la Praça do Comércio y la colina del Castelo al fondo",
    categoria: "Cultura",
    fecha: "15 Mar 2026",
    minutos: 12,
    contenido: [
      { tipo: "parrafo", texto: "Entre el siglo XV y el XVI, los barcos portugueses fueron bajando por la costa de África, llegaron a la India por mar, tocaron Brasil y acabaron en Japón: según el Museu de Marinha, la llegada a Tanegashima se fecha en 1543. Fue comercio, pero también conquista y colonización. Y buena parte salió del río que tienes delante en Belém." },
      { tipo: "parrafo", texto: "Esta guía va en dos partes: primero lo que pasó, contado sin adornos, y después qué ver en Lisboa para entenderlo con tus propios ojos." },
      { tipo: "subtitulo", texto: "Cómo empezó: Ceuta y el infante Henrique" },
      { tipo: "parrafo", texto: "Se suele poner el inicio en 1415, cuando Portugal tomó Ceuta, en el norte de África. Uno de los que participó fue el infante Henrique, hijo del rey João I y de Felipa de Lancaster. No era navegante. Lo que hizo fue organizar y pagar viajes, año tras año, cada vez un poco más al sur por la costa africana." },
      { tipo: "parrafo", texto: "Durante mucho tiempo se contó que en Sagres montó una escuela de navegación con sabios de toda Europa. Hoy esa escuela se ve más como leyenda que como un lugar que existiera tal cual. Lo que sí está documentado es el avance: en 1434 Gil Eanes pasó el cabo Bojador, que hasta entonces marcaba el límite de lo que se navegaba, y cuando Henrique murió, en 1460, los barcos portugueses ya llegaban a la costa de la actual Sierra Leona." },
      { tipo: "subtitulo", texto: "Vasco da Gama y la ruta a la India" },
      { tipo: "parrafo", texto: "El 8 de julio de 1497 salieron cuatro barcos desde la playa del Restelo, en Belém. Los mandaba Vasco da Gama, nacido en Sines. La idea era llegar a la India rodeando África, por donde Bartolomeu Dias ya había doblado el cabo de Buena Esperanza diez años antes." },
      { tipo: "parrafo", texto: "Subieron por la costa oriental de África, contrataron en Malindi a un piloto que conocía el Índico y llegaron a Calicut el 20 de mayo de 1498. Volvieron a Lisboa en 1499 con pimienta, canela y clavo. La ruta por mar evitaba a los intermediarios del Mediterráneo, y durante el siglo XVI Lisboa se llenó de especias, de barcos y de dinero." },
      { tipo: "parrafo", texto: "Pedro Álvares Cabral llegó a Brasil en 1500. Y Fernando de Magallanes, un portugués que navegaba para la Corona española, empezó el viaje que completó la primera vuelta al mundo." },
      { tipo: "subtitulo", texto: "Lo que costó a otros pueblos" },
      { tipo: "parrafo", texto: "Esta historia no se puede contar solo con barcos y especias. Portugal fue uno de los principales actores del tráfico transatlántico de personas esclavizadas, que llevó a millones de africanos a Brasil y a otras colonias. El imperio se sostuvo también con guerras, y las últimas, las coloniales en África, no terminaron hasta 1974." },
      { tipo: "parrafo", texto: "También dejó cosas que siguen aquí: el portugués se habla hoy en varios continentes, y en el puerto de Lisboa del siglo XVI se cruzaban gente, idiomas y mercancías de medio mundo. Las dos caras van juntas." },
      { tipo: "subtitulo", texto: "Qué ver en Belém para entenderlo" },
      { tipo: "parrafo", texto: "El Mosteiro dos Jerónimos se empezó en 1501 y se pagó en buena parte con la «vintena da pimenta», un impuesto del 5 % sobre el comercio con África y Oriente. Es la mejor muestra del estilo manuelino: cuerdas, esferas armilares y cruces de la Orden de Cristo talladas en piedra. En la iglesia, que es gratuita, están los túmulos de Vasco da Gama y de Luís de Camões, el autor de Os Lusíadas. Lo que se paga es el claustro: 18 €. Cierra los lunes." },
      { tipo: "enlace", texto: "Qué se paga, qué es gratis y cómo llegar en tren desde Cais do Sodré.", href: "/blog/monasterio-jeronimos-entradas", label: "Monasterio de los Jerónimos: entradas y horarios" },
      { tipo: "parrafo", texto: "La Torre de Belém se construyó entre 1514 y 1520 para vigilar la entrada del Tajo. Es pequeña por dentro y las escaleras son estrechas; la entrada cuesta 15 € y también cierra los lunes." },
      { tipo: "parrafo", texto: "El Padrão dos Descobrimentos es mucho más moderno de lo que parece: el de piedra se levantó en 1960, para los 500 años de la muerte de Henrique, copiando uno provisional de 1940. Las figuras de la proa son navegantes, reyes, cronistas y misioneros. Por fuera se ve gratis; subir al mirador cuesta 10 € y entra en la Lisboa Card." },
      { tipo: "enlace", texto: "Cómo era esta orilla antes de la exposición de 1940 que dio origen al Padrão.", href: "/blog/belem-antes-de-1940", label: "Belém antes de 1940" },
      { tipo: "parrafo", texto: "El Museu de Marinha está en un ala de los propios Jerónimos. Tiene maquetas de barcos, cartas de navegar e instrumentos de la época, y ayuda a imaginar cómo eran esos viajes." },
      { tipo: "tip", texto: "Un orden que funciona bien: Jerónimos a primera hora, luego el Padrão y la Torre por el paseo del río, y los pasteles para el final." },
      { tipo: "parrafo", texto: "Para terminar, la Pastéis de Belém, abierta en 1837 junto al monasterio, que dice seguir la receta que salió de allí. La cola de la calle es para llevar y suele moverse rápido; si quieres sentarte, entra, que dentro hay salones con mesas." },
      { tipo: "enlace", texto: "Qué ver en el barrio, cuánto tiempo dejarle y dónde comer.", href: "/blog/belem-barrio-guia", label: "Guía de Belém" },
    ]
  },
  "azulejos-portugueses-historia": {
    titulo: "Azulejos portugueses: historia, significado y dónde verlos en Lisboa",
    seoTitle: "Azulejos portugueses: historia y dónde verlos en Lisboa",
    descripcion: "Historia y significado de los azulejos portugueses, cómo cambiaron con los siglos y dónde ver ejemplos destacados en Lisboa.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Aldaba de bronce con cabeza de león en una puerta antigua de Lisboa",
    categoria: "Cultura",
    fecha: "12 Mar 2026",
    fechaActualizacion: "Corrección parcial revisada el 24 de octubre de 2026",
    dateModified: "2026-10-24",
    minutos: 13,
    fuentes: [
      { label: "MMP — Museu Nacional do Azulejo (ficha oficial, estado: cerrado por obras)", href: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/museu-nacional-do-azulejo" },
      { label: "MMP — El Museu Nacional do Azulejo cierra por obras desde el 1/11/2025", href: "https://www.museusemonumentos.pt/pt/noticia-com/museu-nacional-do-azulejo-e-museu-nacional-do-teatro-e-da-danca-encerram-para-obras-de-requalificacao" },
      { label: "CARRIS — línea 742 (parada Igreja Madre Deus)", href: "https://www.carris.pt/viaje/carreiras/742/" },
      { label: "Visit Lisboa — Azulejos de Lisboa y advertencia sobre piezas antiguas", href: "https://www.visitlisboa.com/es/sitios/azulejos-de-lisboa" },
          {"label":"Metro Lisboa — arte de la estación Picoas","href":"https://www.metrolisboa.pt/viajar/picoas/"},
      {"label":"Metro Lisboa — arte de la estación Parque","href":"https://www.metrolisboa.pt/viajar/parque/"},
],
    contenido: [
      { tipo: "parrafo", texto: "Hay una imagen de Lisboa que no aparece en las postales pero que cualquier visitante lleva consigo para siempre: la pared de una casa cubierta de azulejos azules y blancos, desgastados por el tiempo, con pequeñas grietas donde crece una planta diminuta. O la fachada de una iglesia entera vestida de cerámica policromada, brillando bajo el sol de la tarde. O el interior de una estación de metro decorada con paneles narrativos del siglo XX que parecen miniaturizaciones de la historia de Portugal." },
      { tipo: "parrafo", texto: "Los azulejos son el arte más democrático de Portugal: están en los palacios y en las fachadas de los edificios modestos, en las estaciones de tren y en los bares de barrio, en las iglesias más ricas y en las escaleras de las casas de vecinos. Entender los azulejos es entender Portugal." },
      { tipo: "subtitulo", texto: "Historia: cinco siglos de arte cerámico" },
      { tipo: "parrafo", texto: "La palabra 'azulejo' viene del árabe 'az-zulayj', que significa 'pequeña piedra pulida'. Los primeros azulejos llegaron a Portugal desde Al-Ándalus (la España mora) en el siglo XV. El rey Manuel I los importó de Sevilla para decorar el Palácio de Sintra, y pueden verse todavía hoy: azulejos geométricos de colores brillantes, sin figuras, en el estilo árabe-mudéjar." },
      { tipo: "parrafo", texto: "Durante el siglo XVI, Portugal empezó a producir sus propios azulejos, bajo la influencia de la cerámica italiana (majólica) traída por los contactos comerciales del Imperio. Los azulejos pasaron de ser decoración de suelos y zócalos a revestir paredes enteras, interiores de iglesias y fachadas de edificios. En el siglo XVII apareció el característico azul y blanco (inspirado en la porcelana china y en los azulejos holandeses de Delft) que se asocia hoy con Portugal en todo el mundo." },
      { tipo: "subtitulo", texto: "El siglo de oro del azulejo: 1700-1750" },
      { tipo: "parrafo", texto: "El siglo XVIII fue el período de mayor esplendor del azulejo portugués. Los paneles narrativos de azul y blanco cubrían las paredes de palacios, quintas e iglesias con escenas mitológicas, históricas o bíblicas que llegaban a medir decenas de metros. El pintor y azulejista más importante de la época fue António de Oliveira Bernardes, cuyos paneles en la Iglesia de São Lourenço de Almancil (Algarve) son considerados la obra cumbre del género." },
      { tipo: "parrafo", texto: "En Lisboa, el mejor ejemplo de este período son los paneles del Mirador de Santa Luzia, en Alfama, que representan la Praça do Comércio antes del terremoto de 1755 y la reconquista del castillo a los moros. Los azulejos en la fachada de la Iglesia de São Vicente de Fora narran las fábulas de La Fontaine en 38 paneles." },
      { tipo: "subtitulo", texto: "El Museo Nacional do Azulejo: la visita imprescindible" },
      { tipo: "parrafo", texto: "El Museu Nacional do Azulejo en Lisboa es, sin discusión, el mejor lugar del mundo para entender el azulejo portugués. Instalado en el antiguo convento de Madre de Deus (siglo XVI), el museo tiene una colección de 23.000 piezas que cubre toda la historia del azulejo desde el siglo XV hasta el arte contemporáneo. La visita más emocionante es el Gran Panorama de Lisboa, un panel de 23 metros de largo que representa el skyline de Lisboa antes del terremoto de 1755. Es la única imagen fiel de cómo era la ciudad antes de la catástrofe." },
      { tipo: "aviso", texto: "Ahora mismo no se puede visitar: el Museu Nacional do Azulejo está cerrado por obras de rehabilitación desde el 1 de noviembre de 2025 y no hay fecha de reapertura confirmada (octubre de 2026). Mientras tanto, los azulejos de la calle, de las iglesias y del metro se ven gratis." },
      { tipo: "tip", texto: "Cuando reabra, el museo está en Madre de Deus (Xabregas), al este del centro: se llega en los autobuses 718 o 742 de Carris (parada Igreja Madre Deus). El tranvía 28E no pasa por allí. Merece la visita aunque sea solo por el Gran Panorama." },
      { tipo: "subtitulo", texto: "Los mejores azulejos de Lisboa: una ruta" },
      { tipo: "parrafo", texto: "Además del museo, Lisboa es en sí misma un museo de azulejos al aire libre. En Alfama, casi cada esquina tiene su sorpresa: fachadas de casas cubiertas de azulejos desgastados, escaleras interiores decoradas, pequeñas capillas con retablos de cerámica. El Mirador de Santa Luzia tiene los paneles históricos más fotografiados de la ciudad. La Iglesia de São Vicente de Fora tiene los paneles más narrativos." },
      { tipo: "parrafo", texto: "El arte también forma parte de las estaciones del Metro. Picoas tiene intervenciones de Maria Keil y Martins Correia; Parque reúne obras de Maria Keil, Françoise Schein y Federica Matta. Olaias destaca por la integración de arquitectura y arte. Consulta las fichas del Metro para identificar a los autores de cada estación; para entrar en la zona de andenes necesitas un título de transporte válido." },
      { tipo: "parrafo", texto: "Los martes y sábados, en la Feira da Ladra, y también en algunos anticuarios, verás azulejos antiguos sueltos. Evita comprarlos. Hay piezas que se arrancan de las fachadas para revenderlas. Si te gusta un motivo, busca una reproducción o cerámica actual de un taller que puedas identificar." }
    ]
  },
  "novedades-lisboa-2026": {
    titulo: "Lisboa 2026: Todas las Novedades para Viajeros",
    descripcion: "Qué cambia en Lisboa en 2026: museos, reapertura de la Torre de Belém, transporte y los eventos del año, con lo que conviene comprobar antes de viajar.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "El Parque das Nações al anochecer, con sus torres de oficinas junto al agua",
    categoria: "Planificación",
    fecha: "10 Mar 2026",
    minutos: 11,
    fuentes: [
      { label: "Museus e Monumentos de Portugal — Reapertura de la Torre de Belém", href: "https://www.museusemonumentos.pt/pt/noticia-com/torre-de-belem-reabre-ao-publico" },
      { label: "Metro de Lisboa — Prolongamento da linha Vermelha a Alcântara (previsto 2030)", href: "https://projetos.metrolisboa.pt/expansao/linha-vermelha/" },
      { label: "Público — La Linha Circular abrirá en el 1.er trimestre de 2027", href: "https://www.publico.pt/2026/03/31/local/noticia/abertura-linha-circular-metro-lisboa-sera-trimestre-2027-2169843" },
      { label: "MNAC — Horarios y entradas (gratuidad solo para residentes)", href: "https://museuartecontemporanea.gov.pt/pt/informacao/horarios-e-ingresso" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Lisboa en 2026 no es la misma que hace cinco años. La ciudad ha cambiado con más rapidez de lo que la mayoría de los viajeros imagina: nuevos barrios en transformación, museos renovados, cambios en el transporte, y una escena gastronómica que no para de sorprender. Si viniste hace dos o tres años, esta guía te dará motivos para volver. Si es tu primera vez, aquí están todas las novedades que hacen de 2026 un año especialmente bueno para visitar Lisboa." },
      { tipo: "subtitulo", texto: "Nuevas Atracciones y Museos" },
      { tipo: "parrafo", texto: "El Museu Nacional de Arte Contemporânea, en el Chiado, es la parada para ver arte portugués moderno y contemporáneo sin salir del centro. Abre de martes a domingo de 10:00 a 18:00 y la entrada cuesta 10 €. Ojo: ya no hay domingos gratis para turistas; los 52 días gratis al año son solo para portugueses y residentes en Portugal." },
      { tipo: "parrafo", texto: "En Belém, el Museu de Arte, Arquitectura e Tecnologia (MAAT) programa exposiciones temporales de arte, arquitectura y tecnología. El edificio —bajo y curvo junto al Tajo, con una cubierta por la que se puede caminar— se ve desde todo el paseo." },
      { tipo: "parrafo", texto: "También en Belém, la Torre de Belém reabrió el 27 de mayo de 2026 después de casi un año de obras. La entrada ahora va por franjas horarias, con un máximo de unas 900 personas al día (60 por franja), de martes a domingo de 9:30 a 17:30 y última entrada a las 17:00. Reserva la franja antes de ir." },
      { tipo: "subtitulo", texto: "Gastronomía: Lo Nuevo en 2026" },
      { tipo: "parrafo", texto: "La escena gastronómica de Lisboa lleva años en ebullición y 2026 no es excepción. La tendencia más marcada es la de chefs portugueses jóvenes que reinterpretan la cocina tradicional con técnicas contemporáneas, usando ingredientes locales y de temporada. El barrio de Mouraria, durante años olvidado turísticamente, se ha convertido en el epicentro de esta nueva gastronomía: en sus calles coexisten tascas de toda la vida con restaurantes de nueva generación." },
      { tipo: "parrafo", texto: "LX Factory, el espacio industrial reconvertido en Alcântara, ha incorporado nuevos restaurantes y bares en sus naves con vistas al Puente 25 de Abril. Y en Parque das Nações, varios restaurantes junto al río han renovado carta con énfasis en el pescado fresco del Atlántico." },
      { tipo: "subtitulo", texto: "Cambios en el Transporte en 2026" },
      { tipo: "parrafo", texto: "En el Metro no hay estaciones nuevas en 2026. La próxima novedad es la línea circular (Rato–Cais do Sodré, con dos estaciones nuevas, Estrela y Santos), que el Metro prevé inaugurar en el primer trimestre de 2027. La llegada a Alcântara será con la prolongación de la línea roja desde São Sebastião, prevista para 2030. Hasta entonces, a LX Factory se va en tren desde Cais do Sodré, en tranvía 15E o en autobús." },
      { tipo: "parrafo", texto: "Lisboa tiene un sistema de bicicletas compartidas, Gira, con estaciones repartidas por buena parte de la ciudad; se usa desde su aplicación. Para distancias medias en terreno llano (Baixa, Belém, Parque das Nações), la bicicleta eléctrica es hoy la opción más rápida y barata." },
      { tipo: "subtitulo", texto: "Eventos de 2026" },
      { tipo: "parrafo", texto: "El festival grande del año es NOS Alive, en el Passeio Marítimo de Algés: en 2026 se celebró del 9 al 11 de julio. En junio, las Festas de Lisboa llenan los barrios históricos de conciertos, marchas populares y arraiais (verbenas de barrio)." },
      { tipo: "parrafo", texto: "Para los amantes de la cultura, el Doclisboa (festival de cine documental, octubre) y el Jazz em Agosto (Fundação Gulbenkian, agosto) son los eventos más recomendables del otoño-verano. Y para los amantes del running, la Maratona de Lisboa en octubre ofrece una de las rutas más espectaculares de Europa: el recorrido pasa por Belém, el Chiado y la orilla del Tajo." },
      { tipo: "subtitulo", texto: "Alojamiento: Nuevas Opciones en 2026" },
      { tipo: "parrafo", texto: "El mapa de alojamiento en Lisboa ha cambiado. Los precios en el centro histórico (Alfama, Chiado, Baixa) siguen siendo los más altos, pero barrios como Penha de França, Mouraria alta, Arroios e Intendente ofrecen opciones más económicas con transporte excelente al centro. El Airbnb tiene restricciones desde 2023 en zonas residenciales protegidas, lo que ha reducido la oferta pero también ha frenado la turistificación extrema de algunos barrios." },
      { tipo: "tip", texto: "En 2026, Lisboa sigue siendo más económica que París, Barcelona o Amsterdam, pero los precios han subido significativamente. Reserva con más de un mes de antelación en temporada alta (junio-septiembre) y en fechas de eventos importantes." }
    ]
  },
  "festivales-eventos-lisboa-2026": {
    titulo: "Festivales y eventos en Lisboa 2026: guía por temporadas",
    seoTitle: "Festivales y eventos en Lisboa 2026",
    descripcion: "Santo António, NOS Alive y otras citas culturales de Lisboa: una selección por temporadas con referencias a las ediciones de 2026 y anteriores.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Parrilla de sardinas humeando en una fiesta de calle de Lisboa, con la gente sentada en mesas al aire libre",
    categoria: "Planificación",
    fecha: "8 Mar 2026",
    fechaActualizacion: "Corrección de Santo António y alcance: 21 de octubre de 2026",
    dateModified: "2026-10-21",
    minutos: 12,
    fuentes: [
      { label: "NOS Alive — web del organizador (consulta la edición)", href: "https://nosalive.com/" },
      { label: "Visit Lisboa — Mercado de Natal no Rossio (edición 2025)", href: "https://www.visitlisboa.com/pt-pt/eventos/mercado-de-natal-no-rossio" },
      { label: "Câmara Municipal de Lisboa — encendido de las luces de Navidad 2025", href: "https://informacao.lisboa.pt/noticias/detalhe/lisboa-celebra-o-inicio-do-natal" },
      { label: "Visit Portugal — Santos Populares y fechas de cada celebración", href: "https://www.visitportugal.com/en/destinos/lisboa-regi%C3%A3o/210955" },
      { label: "EGEAC — programa de las Festas de Lisboa 2026", href: "https://egeac.pt/wp-content/uploads/2026/05/festas-de-lisboa-2026-web.pdf" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Las Festas de Lisboa tienen su gran noche del 12 al 13 de junio, cuando los barrios celebran Santo António con arraiais, sardinas y música. Esta guía reúne una selección de fiestas y festivales por temporadas; no es una agenda completa. Cada edición tiene su propio programa: consulta al organizador antes de reservar el viaje alrededor de un evento." },
      { tipo: "subtitulo", texto: "Enero - marzo: cultura y Carnaval" },
      { tipo: "parrafo", texto: "Los primeros meses del año son la temporada baja de turismo, lo que significa Lisboa más tranquila, precios más bajos y un ritmo de vida más local. El punto alto de este período es el Carnaval (febrero o marzo según el año), que en Lisboa no tiene la masividad de Cádiz o Río, pero tiene su encanto propio: desfiles en la Avenida da Liberdade, fiestas en los bares del Bairro Alto, y una relajación general de la ciudad que se nota en el ambiente." },
      { tipo: "parrafo", texto: "Para los amantes del cine, el IndieLisboa (festival de cine independiente, generalmente en abril) y el Monstra (festival de cine de animación, marzo) son los eventos culturales más interesantes del invierno-primavera. Las entradas son económicas y la calidad de la programación es muy alta." },
      { tipo: "enlace", texto: "La Semana Santa de 2027 cae en marzo, con Pascua el 28. Fechas y qué esperar en la ciudad.", href: "/blog/semana-santa-lisboa", label: "Semana Santa en Lisboa 2027" },
      { tipo: "subtitulo", texto: "Abril - mayo: primavera y el 25 de Abril" },
      { tipo: "parrafo", texto: "El 25 de abril es la fecha más cargada de emoción en el calendario portugués: el aniversario de la Revolución de los Claveles de 1974. En Lisboa, el día se celebra con manifestaciones (siempre pacíficas y festivas), conciertos en la Avenida da Liberdade, y una emotividad colectiva que los visitantes rara vez olvidan. Algunos bares y locales tocan música de resistencia y fado político que vuelve a sonar cada año en esta fecha." },
      { tipo: "parrafo", texto: "Mayo es uno de los mejores meses para visitar Lisboa: temperatura perfecta (18-22°C), jardines en flor, sin las multitudes del verano, y la ciudad saliendo del invierno con energía renovada. Los mercados callejeros y los conciertos al aire libre empiezan a poblar parques y plazas." },
      { tipo: "subtitulo", texto: "Junio: las Festas de Lisboa y Santo António" },
      { tipo: "parrafo", texto: "Junio es el mes de Lisboa por antonomasia. Las Festas de Lisboa ocupan todo el mes con eventos culturales, conciertos, exposiciones y los famosos Arraiais (fiestas de barrio) que llenan Alfama, Mouraria y el Bairro Alto de mesas en la calle, sardinas a la brasa y música hasta el amanecer." },
      { tipo: "parrafo", texto: "La noche del 12 al 13 de junio es la gran noche de Santo António. Las marchas populares recorren la Avenida da Liberdade y los arraiais animan barrios como Alfama, Mouraria y Graça. Los manjericos, pequeñas plantas de albahaca acompañadas de un poema, se regalan como símbolo de amor. Las sardinhas assadas —sardinas a la brasa— llenan el aire de un olor inconfundible. El ambiente es extraordinario, aunque caótico para quien no lo espera." },
      { tipo: "tip", texto: "Si quieres cenar en un arraial la noche del 12 de junio, consulta el programa del barrio y llega con margen. Lleva calzado cómodo: las celebraciones se recorren a pie y las calles pueden estar muy concurridas." },
      { tipo: "subtitulo", texto: "Julio - agosto: festivales de música" },
      { tipo: "parrafo", texto: "El verano lisboeta es la temporada de los grandes festivales de música al aire libre. NOS Alive (julio, Passeio Marítimo de Algés) es el más importante: tres días con varios escenarios, del indie y el rock a la electrónica. La edición de 2026 fue del 9 al 11 de julio, con Foo Fighters, Florence + The Machine, Nick Cave & The Bad Seeds y Pixies, entre otros. Las fechas de 2027 se anuncian en nosalive.com." },
      { tipo: "parrafo", texto: "Jazz em Agosto (Fundação Gulbenkian, agosto) es el festival para los amantes del jazz: dos semanas de conciertos en el jardín del museo Gulbenkian, con programación de artistas internacionales de altísimo nivel. La combinación del jardín (uno de los más bellos de Lisboa) con la música en directo es incomparable." },
      { tipo: "subtitulo", texto: "Septiembre - diciembre: otoño cultural" },
      { tipo: "parrafo", texto: "Septiembre marca el regreso de los lisboetas de las vacaciones y un otoño cultural intenso. La Doclisboa (festival de cine documental, octubre) es uno de los mejores festivales de documentales del mundo en términos de programación." },
      { tipo: "parrafo", texto: "Desde finales de noviembre se encienden las luces de Navidad en las calles de la Baixa (en 2025, el 22 de noviembre) y el Rossio monta su mercado de Navidad, con casetas de madera de artesanía y comida (en 2025 fue del 14 de noviembre al 21 de diciembre). La Nochevieja se celebra con una fiesta gratuita en la Praça do Comércio y fuegos artificiales sobre el Tajo a medianoche." },
      { tipo: "enlace", texto: "Fechas de 2026 que ya se conocen, qué abre el 24, 25 y 31 y la Nochevieja, en la guía de Navidad.", href: "/blog/lisboa-en-navidad", label: "Lisboa en Navidad 2026" },
      { tipo: "enlace", texto: "Dónde ver los fuegos, cómo moverte esa noche y qué abre el 1 de enero.", href: "/blog/nochevieja-lisboa", label: "Nochevieja en Lisboa 2026" }
    ]
  },
  "lisboa-vs-porto": {
    titulo: "Lisboa vs Porto: diferencias y cuál elegir para tu viaje",
    seoTitle: "Lisboa vs Porto: diferencias y cuál elegir",
    metaDescription: "Lisboa vs Porto: compara qué ver, ambiente, cuántos días, excursiones y tipo de viaje para decidir cuál visitar o si conviene combinar las dos.",
    descripcion: "Comparación práctica entre Lisboa y Porto para decidir según tus días, intereses y ritmo de viaje, sin convertirla en una competición.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Calle en cuesta de Lisboa entre fachadas de azulejo, con el Tajo al fondo",
    categoria: "Planificación",
    fecha: "5 Mar 2026",
    fechaActualizacion: "Actualizado en septiembre de 2026",
    dateModified: "2026-09-21",
    minutos: 10,
    links: [
      { href: '/itinerarios', label: 'Itinerarios de Lisboa por días' },
      { href: '/blog/sintra-desde-lisboa', label: 'Cómo organizar Sintra desde Lisboa' },
      { href: '/blog/que-ver-cascais-desde-lisboa', label: 'Qué ver en Cascais desde Lisboa' },
      { href: '/blog/mejor-epoca-visitar-lisboa', label: 'Mejor época para visitar Lisboa' },
    ],
    fuentes: [
      { label: 'Visit Lisboa — información oficial de Lisboa', href: 'https://www.visitlisboa.com/en/regions/lisbon' },
      { label: 'Visit Lisboa — por qué visitar Lisboa', href: 'https://www.visitlisboa.com/pt-pt/p/porque-lisboa' },
      { label: 'Visit Porto — información oficial de Porto', href: 'https://visitporto.travel/pt-PT' },
      { label: 'Visit Porto — información práctica y patrimonio', href: 'https://backoffice.visitporto.travel/pt-PT/plan-your-trip-essential' },
      { label: 'Visit Porto — vino de Porto y bodegas', href: 'https://backoffice.visitporto.travel/pt-PT/savour-port-wine' },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Si estás organizando una primera visita a Portugal, la pregunta suele aparecer pronto: ¿Lisboa o Porto? No hay una ciudad objetivamente mejor. La decisión cambia según los días que tengas, si quieres hacer excursiones, cuánto valoras una ciudad compacta y qué tipo de experiencia buscas." },

      { tipo: "subtitulo", texto: "Lisboa o Porto: respuesta rápida" },
      { tipo: "lista", items: [
        "Elige Lisboa si quieres una capital más extensa, varios barrios muy distintos y usar la ciudad como base para Sintra, Cascais u otras escapadas.",
        "Elige Porto si prefieres concentrar gran parte de la visita alrededor del centro histórico, el Douro, Gaia y una experiencia muy ligada al vino de Porto.",
        "Si tienes una semana o más para Portugal, no necesitas convertir la decisión en un ‘o’: ambas ciudades se complementan bien."
      ]},

      { tipo: "subtitulo", texto: "Qué cambia realmente entre Lisboa y Porto" },
      { tipo: "parrafo", texto: "Lisboa se reparte entre colinas y zonas bastante separadas entre sí: Alfama, Baixa, Belém, Graça y Parque das Nações no forman un único paseo continuo. Porto concentra buena parte de su imagen histórica alrededor del centro, Ribeira, la Baixa portuense y la relación con Vila Nova de Gaia al otro lado del Douro." },
      { tipo: "parrafo", texto: "Eso afecta al ritmo del viaje. En Lisboa es más importante agrupar cada día por zonas. En Porto resulta más fácil construir una primera visita alrededor de un núcleo central y después añadir Foz, Gaia o una salida al valle del Douro." },

      { tipo: "subtitulo", texto: "Qué ver en Lisboa" },
      { tipo: "parrafo", texto: "La primera visita suele combinar Alfama y Castelo de São Jorge, Baixa y Chiado, los miradores, Belém y el frente del Tajo. La oferta oficial de turismo también integra áreas como Oriente, Sintra, Cascais y Arrábida dentro de la región de Lisboa, lo que explica por qué la ciudad funciona bien como base para varios días." },
      { tipo: "enlace", texto: "Si Lisboa entra en tu viaje, aquí puedes ver cómo repartirla según el número de días.", href: "/itinerarios", label: "Itinerarios de Lisboa" },

      { tipo: "subtitulo", texto: "Qué ver en Porto" },
      { tipo: "parrafo", texto: "En Porto, el centro histórico —Patrimonio Mundial de la UNESCO desde 1996—, la Ribeira, la zona de Clérigos y São Bento forman el núcleo de una primera visita. Al cruzar el Douro hacia Vila Nova de Gaia aparecen las bodegas históricamente vinculadas al vino de Porto, una de las experiencias que más diferencia el viaje respecto a Lisboa." },

      { tipo: "subtitulo", texto: "Cuál necesita más días" },
      { tipo: "parrafo", texto: "Para una primera toma de contacto, ambas pueden funcionar en un fin de semana largo. Lisboa suele agradecer más margen si quieres sumar Belém y una excursión como Sintra sin convertir cada jornada en una carrera. Porto, por su concentración del centro histórico, permite construir una visita urbana más compacta antes de añadir Gaia, Foz o el Douro." },
      { tipo: "parrafo", texto: "Si solo tienes dos días completos, no intentaría dividirlos entre las dos ciudades. Si tienes siete o más para Portugal, combinarlas empieza a tener mucho más sentido." },

      { tipo: "subtitulo", texto: "Excursiones: una diferencia importante" },
      { tipo: "parrafo", texto: "Desde Lisboa, Sintra y Cascais son dos extensiones naturales del viaje y tienen conexiones regulares desde la ciudad. Porto, en cambio, se presta especialmente a completar la estancia con experiencias relacionadas con el Douro y el vino, además de otras zonas del norte." },
      { tipo: "enlace", texto: "Si te inclinas por Lisboa por sus excursiones, este es el día que más planificación necesita.", href: "/blog/sintra-desde-lisboa", label: "Sintra desde Lisboa" },

      { tipo: "subtitulo", texto: "Gastronomía: no se reduce a pastéis contra francesinha" },
      { tipo: "parrafo", texto: "Las dos ciudades comparten una base amplia de cocina portuguesa, así que sería simplista asignar cada plato a una sola ciudad. Porto sí tiene una identidad especialmente visible alrededor del vino de Porto y de platos muy asociados al norte; Lisboa combina cocina tradicional portuguesa con una oferta urbana mucho más amplia por tamaño y diversidad." },

      { tipo: "subtitulo", texto: "Clima y época del viaje" },
      { tipo: "parrafo", texto: "Lisboa tiene un clima suave y soleado durante buena parte del año, algo que destaca la propia oficina de turismo. Porto, más al norte y expuesto al Atlántico, puede ofrecer una experiencia meteorológica distinta. Pero no elegiría una ciudad únicamente por una media climática: para una fecha concreta conviene mirar la previsión y decidir por el tipo de viaje que quieres hacer." },

      { tipo: "subtitulo", texto: "¿Cuál es más barata?" },
      { tipo: "parrafo", texto: "No usaría una regla fija de que una ciudad es siempre más barata que la otra. Alojamiento, vuelos y restaurantes cambian mucho según fechas, zona y anticipación. Para comparar de verdad, mira el coste de tus fechas concretas y no una cifra media que puede quedar desactualizada en pocos meses." },

      { tipo: "subtitulo", texto: "Entonces, ¿Lisboa o Porto para una primera vez?" },
      { tipo: "parrafo", texto: "Lisboa encaja mejor si buscas una capital con barrios muy distintos, quieres varios días de ciudad y te interesa añadir Sintra o Cascais. Porto encaja especialmente bien si prefieres una visita más concentrada alrededor del centro histórico y el Douro, con el vino como parte importante de la experiencia." },
      { tipo: "parrafo", texto: "Y si tu viaje tiene tiempo suficiente, la mejor lectura no es decidir cuál ‘gana’, sino entender que muestran dos escalas y dos paisajes urbanos diferentes de Portugal." },

      { tipo: "subtitulo", texto: "Cómo combinar Lisboa y Porto" },
      { tipo: "parrafo", texto: "Con una semana o más, puedes repartir varios días en cada ciudad y evitar volver al mismo aeropuerto si tus vuelos permiten entrar por una y salir por la otra. Mantén al menos un bloque completo para cada ciudad antes de añadir excursiones: si llenas el viaje de traslados, pierdes justo la diferencia que querías experimentar." },
    ]
  },
  "monumentos-de-lisboa": {
    titulo: "Monumentos de Lisboa: 15 que merecen la visita, con precios y tiempos",
    seoTitle: "Monumentos de Lisboa: 15 que ver, precios y horarios",
    metaDescription: "Jerónimos, Torre de Belém, el castillo, Santa Justa y once más: qué se paga, qué día cierra cada uno y cuánto tiempo dejarle. Revisado en diciembre de 2026.",
    descripcion: "Jerónimos, Torre de Belém, el castillo, Santa Justa y once más: qué se paga, qué día cierra cada uno y cuánto tiempo dejarle en el viaje.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Estatua de bronce sobre pedestal de piedra en una plaza arbolada de Lisboa",
    categoria: "Guías",
    fecha: "3 Mar 2026",
    fechaActualizacion: "Revisado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 14,
    fuentes: [
      { label: "Museus e Monumentos de Portugal — horarios y entradas", href: "https://www.museusemonumentos.pt/" },
      { label: "Castelo de São Jorge — tipos de entrada y precios", href: "https://castelodesaojorge.pt/en/plan-your-visit/choose-your-ticket" },
      { label: "MMP — Mosteiro dos Jerónimos: horario y cierres", href: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo" },
      { label: "MMP — Torre de Belém: horario y cierres", href: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/torre-de-belem" },
      { label: "Padrão dos Descobrimentos — taquilla", href: "https://padraodosdescobrimentos.pt/bilheteira/" },
      { label: "Museu Arqueológico do Carmo — horario y entradas", href: "https://www.museuarqueologicodocarmo.pt/info.html" },
      { label: "EPAL / Museu da Água — Aqueduto das Águas Livres", href: "https://www.epal.pt/EPAL/menu/museu-da-%C3%A1gua/exposi%C3%A7%C3%A3o-permanente-patrim%C3%B3nio-associado/aqueduto-das-%C3%A1guas-livres" },
      { label: "Gobierno de Portugal — Inauguración del Museu do Tesouro Real (2022)", href: "https://portugal.gov.pt/gc23/comunicacao/noticias/inauguracao-do-museu-do-tesouro-real" },
      { label: "Panteão Nacional — el monumento y sus homenajeados", href: "https://www.panteaonacional.gov.pt/monumento" },
      { label: "MMP / MEO Blueticket — entrada del claustro de los Jerónimos", href: "https://mmp.bymeoblueticket.pt/pt/event/14759/mosteiro-dos-jeronimos-claustro" },
      { label: "MMP / MEO Blueticket — entrada de la Torre de Belém", href: "https://mmp.bymeoblueticket.pt/pt/event/14776/torre-de-belem" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "En Lisboa no da tiempo a entrar en todo, así que esta lista sirve para elegir. De cada monumento te cuento lo práctico: qué se paga, qué día cierra y cuánto tiempo dejarle. Si solo tienes una mañana, en Belém tienes los Jerónimos, el Padrão y la Torre a poca distancia andando." },
      { tipo: "tip", texto: "Los Jerónimos y la Torre de Belém cierran los lunes. Si tu viaje cae en lunes, deja Belém para otro día." },
      { tipo: "subtitulo", texto: "1. Mosteiro dos Jerónimos — el gran edificio manuelino" },
      { tipo: "parrafo", texto: "Se empezó en 1501 y se pagó en buena parte con el impuesto sobre las especias que llegaban de la India. Es el edificio que mejor explica el estilo manuelino: en la iglesia, las columnas están labradas de arriba abajo con plantas, cuerdas y motivos del mar. Lo que más impresiona es el claustro, de dos pisos, con la piedra trabajada arco por arco." },
      { tipo: "enlace", texto: "Qué se paga, qué es gratis y cómo llegar en tren desde Cais do Sodré.", href: "/blog/monasterio-jeronimos-entradas", label: "Monasterio de los Jerónimos: entradas y horarios" },
      { tipo: "parrafo", texto: "Datos prácticos: el claustro abre de martes a domingo de 9:30 a 17:30 (última entrada a las 17:00) y cierra los lunes. La iglesia es gratuita; lo que se paga es el claustro: 18 € de tarifa base; la taquilla online consultada muestra 19,11 €. Antes de comprar un paquete para visitar también la Torre de Belém, comprueba que incluye ambas entradas y las condiciones de cada visita. Llevarla comprada te ahorra la cola de la taquilla, pero no la de acceso, que hace todo el mundo. Tiempo recomendado: 1,5-2 horas." },
      { tipo: "subtitulo", texto: "2. Torre de Belém — la fortaleza del río" },
      { tipo: "parrafo", texto: "Se construyó entre 1514 y 1520, por encargo de Manuel I, para vigilar la entrada del Tajo. Es una fortaleza, pero llena de decoración manuelina: una cuerda de piedra que la rodea, esferas armilares, la cruz de la Orden de Cristo en las almenas y balcones de piedra labrada mirando al agua." },
      { tipo: "parrafo", texto: "Datos prácticos: abre de martes a domingo de 9:30 a 17:30 y cierra los lunes. Precio: 15 € de tarifa base; la taquilla online consultada muestra 15,92 €. Consulta la disponibilidad para tu fecha antes de organizar la visita. Dentro hay cinco pisos y una terraza arriba con vistas al río, pero las escaleras son muy estrechas y a veces hay que esperar turno para subir o bajar. Tiempo: 45 minutos." },
      { tipo: "subtitulo", texto: "3. Castelo de São Jorge — murallas y vista de toda la ciudad" },
      { tipo: "parrafo", texto: "El castillo de lo alto de Alfama es de época musulmana, del siglo XI, y está levantado sobre restos mucho más antiguos. Afonso Henriques lo conquistó en 1147 con ayuda de cruzados del norte de Europa. Desde las murallas se ve casi toda Lisboa: los tejados de Alfama, la Baixa, el Tajo y, al fondo, el Puente 25 de Abril." },
      { tipo: "parrafo", texto: "La entrada general cuesta 17 €. De 13 a 25 años son 8,50 €; a partir de 65, 14 €; los menores de 12 entran gratis. Dentro, además de las murallas, hay una zona arqueológica que entra en el precio. Por los jardines andan pavos reales sueltos. Tiempo: entre una hora y hora y media." },
      { tipo: "subtitulo", texto: "4. Elevador de Santa Justa — hierro sobre la Baixa" },
      { tipo: "aviso", texto: "Carris lo ha marcado como cerrado temporalmente. Conviene consultar su web oficial antes de acercarse, porque el estado ha ido cambiando desde 2025." },
      { tipo: "parrafo", texto: "Es una torre de hierro de 45 metros que une la Baixa con el Largo do Carmo, en el Chiado. La diseñó Raoul Mesnier du Ponsard y funciona desde 1902. Arriba hay un mirador desde el que se ven los tejados de la Baixa, la colina del castillo y el río." },
      { tipo: "nota", texto: "Conviene distinguir dos cosas que suelen confundirse: el viaje en el ascensor, que forma parte de la red de transporte de Carris, y la entrada al miradouro de la torre, que se paga aparte —cinco euros— y no está incluida en la Lisboa Card. No hay un acceso gratuito por el Convento do Carmo." },
      { tipo: "subtitulo", texto: "5. Palácio Nacional da Ajuda — el palacio que tardó 226 años en terminarse" },
      { tipo: "parrafo", texto: "Es enorme y recibe muchas menos visitas que los Jerónimos o el castillo. Se empezó en 1795 para la familia real; las obras se pararon cuando la corte se fue a Brasil y el edificio se quedó a medias más de dos siglos. El ala oeste no se cerró hasta 2021, y desde junio de 2022 guarda el Museu do Tesouro Real, con las joyas de la Corona. Dentro se recorren salones del siglo XIX con sus muebles, pintura y porcelana." },
      { tipo: "subtitulo", texto: "6-15. Diez más, según el tiempo que tengas" },
      { tipo: "lista", items: [
        "Praça do Comércio: la gran plaza abierta al Tajo, rehecha por orden del Marqués de Pombal después del terremoto de 1755. Es gratis y está de paso.",
        "Convento do Carmo: la iglesia gótica que se quedó sin techo en el terremoto, con un pequeño museo arqueológico dentro. La entrada cuesta 7 € y los domingos cierra.",
        "Panteão Nacional: la antigua iglesia de Santa Engrácia, la de la cúpula blanca. Tiene los cenotafios de Vasco da Gama y Camões (sus tumbas están en los Jerónimos) y tumbas de presidentes de la República.",
        "Museu do Azulejo (Convento de Madre de Deus): cerrado por obras desde el 1 de noviembre de 2025, sin fecha de reapertura confirmada.",
        "Padrão dos Descobrimentos: el monumento a los navegantes en la orilla de Belém. Por fuera se ve gratis; subir al mirador cuesta 10 € y entra en la Lisboa Card.",
        "Aqueduto das Águas Livres: el acueducto que cruza el valle de Alcântara. Lo mandó construir João V en 1731, así que no es romano. Algunos tramos se recorren a pie.",
        "Palácio da Pena (Sintra): no está en Lisboa, pero casi todo el mundo lo junta con el viaje. Son unos 40 minutos de tren y luego la subida al palacio.",
        "Museu Calouste Gulbenkian: una colección que va del Antiguo Egipto al siglo XX, con un jardín muy agradable para descansar después.",
        "Teatro Nacional D. Maria II: el edificio neoclásico que cierra la plaza del Rossio por el norte.",
        "Estação do Oriente: la estación de Santiago Calatrava, con columnas de acero que se abren como árboles. Es la puerta del Parque das Nações."
      ]},
      { tipo: "enlace", texto: "Si vas a juntar la Pena con otro palacio, aquí tienes cómo ir en tren y qué entradas llevar compradas.", href: "/blog/sintra-desde-lisboa", label: "Sintra desde Lisboa" },
      { tipo: "enlace", texto: "Para los monumentos que sí requieren billete, compara las opciones de entrada antes de decidir cuáles encajan en tu ruta.", href: "/comprar-entradas", label: "Ver entradas y experiencias en Lisboa" },
      { tipo: "enlace", texto: "Muchos de estos monumentos se entienden mucho mejor con contexto histórico que leyendo el cartel de la entrada.", href: "/free-tours-lisboa#ruta-imprescindible", label: "Ver los free tours por el centro histórico" },
    ]
  },
  "semana-santa-lisboa": {
    titulo: "Semana Santa en Lisboa 2027: fechas, tradiciones y qué esperar",
    seoTitle: "Semana Santa en Lisboa 2027: fechas y qué esperar",
    metaDescription: "Semana Santa en Lisboa 2027: Domingo de Ramos 21 de marzo, Viernes Santo 26 y Pascua 28. Qué está confirmado y qué conviene revisar antes del viaje.",
    descripcion: "Fechas de Semana Santa 2027, qué cambia para quien visita Lisboa, la histórica Procissão dos Passos da Graça y cómo distinguir una tradición estable de un programa anual todavía no publicado.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Calle estrecha del Bairro Alto de noche, con gente paseando entre las fachadas iluminadas",
    categoria: "Cultura",
    fecha: "1 Mar 2026",
    fechaActualizacion: "Actualizado en septiembre de 2026",
    dateModified: "2026-09-23",
    minutos: 9,
    links: [
      { href: "/blog/chiado-bairro-alto-guia", label: "Chiado y Bairro Alto" },
      { href: "/blog/graca-lisboa-que-ver", label: "Qué ver en Graça" },
      { href: "/blog/mejor-epoca-visitar-lisboa", label: "Cuándo visitar Lisboa" },
      { href: "/blog/gastronomia-portuguesa-guia", label: "Gastronomía portuguesa" },
    ],
    fuentes: [
      { label: "Revelar Lisboa — Procissão do Senhor dos Passos da Graça", href: "https://revelar.lisboa.pt/en/tradition/processions/senhor-dos-passos-da-graca-stations-of-the-cross" },
      { label: "Câmara Municipal de Lisboa — Procissão dos Passos da Graça", href: "https://informacao.lisboa.pt/noticias/detalhe/procissao-secular-percorre-as-ruas-do-centro-historico" },
      { label: "Calendario litúrgico de Portugal 2027", href: "https://gcatholic.org/calendar/2027/PT-en" },
      { label: "ACM / Código do Trabalho — feriados obrigatórios", href: "https://www.acm.gov.pt/documents/10181/706970/5%2BHor%C3%A1rio%2Bde%2Btrabalho%2C%2BFaltas%2C%2BF%C3%A9rias%2C%2BFeriados%2C%2BForma%C3%A7%C3%A3o%2BProfissional.pdf/6aa55650-1d60-4f11-9808-cda5c6bc8a1f" },
      { label: "Visit Portugal — Páscoa em Portugal", href: "https://www.visitportugal.com/pt-pt/content/pascoa-em-portugal" },
      { label: "Visit Lisboa — Mercado da Páscoa 2026", href: "https://www.visitlisboa.com/pt-pt/eventos/mercado-da-pascoa" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Si vas a Lisboa en Semana Santa de 2027, las fechas que organizan el viaje son claras: Domingo de Ramos el 21 de marzo, Jueves Santo el 25, Viernes Santo el 26 y Domingo de Pascua el 28. Lo que no está cerrado con tanta antelación es el programa concreto de misas, procesiones y actividades de cada iglesia." },
      { tipo: "parrafo", texto: "A 23 de septiembre de 2026 no hay un programa oficial completo de Semana Santa 2027 publicado para Lisboa. Esta distinción importa: una tradición puede repetirse durante siglos y, aun así, la hora o incluso la organización de una edición concreta debe confirmarse cuando se acerque la fecha." },

      { tipo: "subtitulo", texto: "Fechas de Semana Santa 2027 en Lisboa" },
      { tipo: "lista", items: [
        "Domingo de Ramos: 21 de marzo de 2027.",
        "Jueves Santo: 25 de marzo de 2027.",
        "Viernes Santo: 26 de marzo de 2027.",
        "Sábado Santo: 27 de marzo de 2027.",
        "Domingo de Pascua: 28 de marzo de 2027.",
      ] },
      { tipo: "parrafo", texto: "Viernes Santo y Domingo de Pascua figuran entre los feriados obligatorios en Portugal. Para un viajero eso no significa que toda Lisboa cierre, pero sí que museos, monumentos, comercios y transporte pueden aplicar horarios distintos. Comprueba cada lugar concreto antes de construir un día de reservas alrededor de su horario habitual." },

      { tipo: "subtitulo", texto: "La procesión histórica que conviene no confundir con el Domingo de Ramos" },
      { tipo: "parrafo", texto: "La Procissão do Senhor dos Passos da Graça es una de las tradiciones religiosas históricas más importantes de Lisboa. Se celebra desde 1587 y su recorrido tradicional une la Igreja de São Roque, en Bairro Alto, con la Igreja da Graça, pasando por Chiado, Rossio y Martim Moniz y deteniéndose en siete «Passos»." },
      { tipo: "parrafo", texto: "Pero hay una corrección importante respecto a muchas guías: esta procesión está vinculada a la Cuaresma y la información municipal la sitúa tradicionalmente en el segundo domingo de Cuaresma. No debe presentarse automáticamente como una procesión del Domingo de Ramos. Si tu viaje empieza el 21 de marzo de 2027, no des por hecho que la verás: confirma la edición de 2027 con la organización o con la agenda municipal cuando se publique." },
      { tipo: "enlace", texto: "El recorrido termina en Graça; si vas a visitar el barrio aunque no coincidas con la procesión, aquí tienes una ruta práctica.", href: "/blog/graca-lisboa-que-ver", label: "Qué ver en Graça" },

      { tipo: "subtitulo", texto: "Entonces, ¿qué se puede planificar ya?" },
      { tipo: "parrafo", texto: "Puedes reservar el viaje alrededor de las fechas y dejar las ceremonias concretas como una capa que se añade después. Lisboa tiene iglesias históricas como la Sé, São Roque y Graça donde la dimensión religiosa del periodo es visible, pero los horarios litúrgicos de 2027 deben comprobarse en sus canales oficiales o en el Patriarcado cerca de la fecha." },
      { tipo: "parrafo", texto: "La forma más segura de organizar el día es no encadenar una entrada con hora fija inmediatamente después de una ceremonia o procesión. Si quieres asistir a un acto religioso, trátalo como el bloque principal de esa parte del día y deja margen para desplazamientos y posibles cortes de calles." },

      { tipo: "subtitulo", texto: "Qué cambia en la ciudad durante esos días" },
      { tipo: "parrafo", texto: "Semana Santa coincide con un periodo de vacaciones y desplazamientos familiares en Portugal. Viernes Santo es feriado y el domingo ya funciona con la lógica habitual de un domingo festivo. No asumiría horarios comerciales normales ni prometería que una atracción concreta abre: los calendarios cambian por institución." },
      { tipo: "parrafo", texto: "El Mercado da Páscoa de la Praça Luís de Camões se celebró del 28 de marzo al 12 de abril de 2026. Si estás preparando la Semana Santa de 2027, espera a que se publique la nueva convocatoria antes de contar con el mercado en tu ruta." },

      { tipo: "subtitulo", texto: "Qué comer en Pascua sin inventar una tradición lisboeta exclusiva" },
      { tipo: "parrafo", texto: "El folar y las almendras cubiertas de azúcar o chocolate forman parte de la gastronomía pascual portuguesa. Visit Portugal recuerda además que la forma y preparación del folar cambian según la región e incluso según la familia. Es mejor presentarlo como una tradición portuguesa que atribuir a Lisboa una receta única que no existe." },
      { tipo: "parrafo", texto: "Durante esas semanas es normal encontrar productos de Pascua en pastelerías y comercios, pero no necesitas organizar el viaje alrededor de una lista fija de locales: comprueba qué tiene cada pastelería cuando estés allí." },

      { tipo: "subtitulo", texto: "Cómo organizar una visita de Semana Santa" },
      { tipo: "lista", items: [
        "Usa las fechas de 2027 para reservar alojamiento y transporte.",
        "A partir de febrero de 2027, vuelve a comprobar la agenda municipal y las iglesias que quieras visitar.",
        "No planifiques la Procissão dos Passos como si fuera necesariamente el Domingo de Ramos.",
        "Revisa horarios especiales de monumentos y museos para Viernes Santo y Domingo de Pascua.",
        "Si asistes a una ceremonia, recuerda que es un acto religioso antes que una atracción turística.",
      ] },
      { tipo: "parrafo", texto: "La ventaja de Lisboa en Semana Santa no es una agenda gigantesca de procesiones. Es poder combinar una ciudad que sigue funcionando como destino cultural con tradiciones religiosas que conservan lugares y recorridos concretos. La clave es separar lo histórico de lo que realmente está confirmado para el año de tu viaje." },
    ],
  },
  "alfama-historia-guia": {
    titulo: "Alfama en Lisboa: qué ver, miradores y ruta a pie",
    seoTitle: "Alfama en Lisboa: qué ver, miradores y ruta a pie",
    metaDescription: "Guía de Alfama en Lisboa: qué ver, Sé, miradores, Castelo de São Jorge, cómo llegar y una ruta a pie para recorrer el barrio con sentido.",
    descripcion: "Una guía práctica para recorrer Alfama a pie: puntos clave, miradores, conexión con la Sé y el castillo, cómo llegar y cómo enlazar el barrio con el fado.",
    imagen: "/images/alfama-panoramica.jpg",
    imageAlt: "Vista panorámica de Alfama en Lisboa con tejados y el río Tajo al fondo",
    categoria: "Guías",
    fecha: "25 Mar 2026",
    dateModified: "2026-12-18",
    minutos: 10,
    fuentes: [
      { label: "Visit Lisboa — Alfama", href: "https://www.visitlisboa.com/en/places/alfama" },
      { label: "Castelo de São Jorge — información oficial de visita", href: "https://castelodesaojorge.pt/como-visitar/horarios/" },
    ],
    links: [
      { href: "/actividades/miradouro-portas-do-sol", label: "Miradouro das Portas do Sol" },
      { href: "/actividades/miradouro-santa-luzia", label: "Miradouro de Santa Luzia" },
      { href: "/blog/tram-28-historia-guia", label: "Guía del Tranvía 28" },
      { href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" },
      { href: "/blog/mejores-miradores-lisboa", label: "Mejores miradores de Lisboa" },
      { href: "/que-ver-en-lisboa", label: "Qué ver en Lisboa y cómo ordenarlo" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Desde la Sé, sigue la cuesta hasta los miradores de Santa Luzia y Portas do Sol. Si vas a entrar en el Castelo de São Jorge, continúa hacia el castillo antes de bajar por las escaleras de Alfama. Así te ahorras subir dos veces." },
      { tipo: "parrafo", texto: "Para el regreso, guarda en el mapa un punto junto al río. Entre los miradores y la orilla hay muchos callejones por los que puedes desviarte sin tener que volver sobre tus pasos." },

      { tipo: "subtitulo", texto: "Qué ver en Alfama" },
      { tipo: "lista", items: [
        "Sé de Lisboa: una referencia clara para empezar por la parte baja del barrio.",
        "Miradouro de Santa Luzia: terraza y vistas sobre los tejados de Alfama y el Tajo.",
        "Portas do Sol: otro mirador muy próximo a Santa Luzia y buen punto para orientarte.",
        "Calles y escaleras entre Santa Luzia, São Miguel y la zona baja de Alfama.",
        "Castelo de São Jorge: queda por encima del barrio y puede añadirse al recorrido si quieres entrar."
      ]},

      { tipo: "subtitulo", texto: "Ruta a pie por Alfama sin repetir demasiadas cuestas" },
      { tipo: "parrafo", texto: "Una secuencia sencilla es empezar cerca de la Sé, subir hacia Santa Luzia y Portas do Sol y decidir allí si continúas hacia el castillo o desciendes poco a poco por el interior de Alfama hacia São Miguel y el entorno del Museu do Fado. El sentido inverso también funciona, pero implica empezar con más subida." },
      { tipo: "tip", texto: "Usa el mapa para fijar puntos, no para seguir cada giro al centímetro. En Alfama muchas calles son peatonales, tienen escaleras o cambian de pendiente muy rápido." },

      { tipo: "subtitulo", texto: "Miradores de Alfama: Santa Luzia y Portas do Sol" },
      { tipo: "parrafo", texto: "En Santa Luzia merece la pena apartarse un momento de la barandilla para ver los paneles de azulejos junto al jardín. Después, sigue hasta Portas do Sol. Desde allí se distinguen los tejados de Alfama y el Tajo. Los dos miradores quedan a pocos pasos uno del otro." },
      { tipo: "enlace", texto: "Si quieres comparar estas vistas con otros puntos altos de la ciudad, usa la guía específica de miradores.", href: "/blog/mejores-miradores-lisboa", label: "Ver los mejores miradores de Lisboa" },

      { tipo: "subtitulo", texto: "Castelo de São Jorge: cuándo añadirlo a la ruta" },
      { tipo: "parrafo", texto: "El castillo requiere una visita propia y tiene entrada de pago. Si vas a entrar, reserva margen adicional en el itinerario; si solo quieres recorrer Alfama, puedes dejarlo para otro momento y concentrarte en las calles, la Sé y los miradores. La web oficial del Castelo publica horarios, cierres y precios vigentes." },

      { tipo: "enlace", texto: "Precios de 2026, quién entra gratis, a qué hora cierran las murallas y el autobús que te ahorra la cuesta.", href: "/actividades/castelo-sao-jorge", label: "Castillo de San Jorge: entradas, precio y horario" },
      { tipo: "subtitulo", texto: "Cómo llegar a Alfama" },
      { tipo: "parrafo", texto: "Puedes acercarte por Santa Apolónia, por la Baixa o utilizando líneas de CARRIS que atraviesan el centro histórico. El Tranvía 28E pasa por zonas de Alfama, aunque su recorrido puede sufrir alteraciones temporales; comprueba CARRIS si quieres usarlo como parte de la visita." },

      { tipo: "subtitulo", texto: "Alfama y el fado" },
      { tipo: "parrafo", texto: "Alfama está estrechamente vinculada a la cultura del fado y concentra casas de fado, restaurantes y espacios relacionados con el género. Si quieres organizar una noche alrededor de la música, conviene comparar formatos y condiciones antes de reservar en lugar de elegir solo por la etiqueta de «auténtico»." },
      { tipo: "enlace", texto: "La guía de fado separa casas de fado, espectáculos y formatos más informales para que elijas según el tipo de noche que buscas.", href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" }
    ]
  },
  "gastronomia-portuguesa-guia": {
    titulo: "Comida típica portuguesa: qué es cada plato y dónde probarlo en Lisboa",
    seoTitle: "Comida típica de Portugal: qué platos pedir en Lisboa",
    metaDescription: "Bacalhau à brás, bifana, caldo verde, amêijoas, sardinas y dulces de convento: qué es cada plato de la carta, cuál pedir primero y dónde probarlo en Lisboa.",
    descripcion: "Bacalhau à brás, pastéis de nata, bifanas y caldo verde: qué significa cada plato en la carta y algunas referencias para probar la cocina portuguesa en Lisboa.",
    imagen: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200",
    imageAlt: "Fachada de la Tasca da Graça, un bar de barrio de Lisboa, con clientes en las mesas de fuera",
    categoria: "Gastronomía",
    fecha: "23 Mar 2026",
    fechaActualizacion: "Revisado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 14,
    fuentes: [
      { label: "Visit Portugal — platos de la cocina portuguesa", href: "https://www.visitportugal.com/en/content/the-portuguese-menu-fish-coriander-and-fantasy" },
      { label: "Visit Lisboa — arraiais y sardinas en las fiestas de junio", href: "https://www.visitlisboa.com/es/eventos/verbenas-populares-de-lisboa" },
      { label: "CVRVV — estilos de Vinho Verde y maridajes", href: "https://www.vinhoverde.pt/fotos/documentacao/flyer_vinhos_verdes_eng_755552762686e8c83d0e70.pdf" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "La primera carta de una tasca en Lisboa despista un poco: el bacalhau aparece de varias maneras, hay platos con nombres que no has visto en otro sitio y casi todos los dulces llevan yema y azúcar. No hace falta saberlo todo. Con media docena de platos ya sabes qué pedir el primer día." },
      // TODO(José): tu relación real con la comida de Lisboa (qué te sorprendió, tu plato favorito). Solo si es real.
      { tipo: "parrafo", texto: "Aquí tienes qué es cada cosa en la carta, por cuáles empezar y dónde probarlas en Lisboa." },
      { tipo: "subtitulo", texto: "Los imprescindibles — Empieza por aquí" },
      { tipo: "lista", items: [
        "Pastel de nata: el rey indiscutible. Hojaldre crujiente, crema de huevo con canela. Come el primero caliente en Pastéis de Belém o en cualquier pastelería de barrio",
        "Bacalhau à brás: bacalao desmenuzado con patatas fritas finas y huevo. Una de las preparaciones tradicionales del bacalao",
        "Bifana: bocadillo de cerdo marinado en ajo y vino blanco. Un clásico de bar que se come de pie",
        "Caldo verde: sopa de col con chouriço. Un clásico de la cocina portuguesa",
        "Amêijoas à bulhão pato: almejas en aceite de oliva con ajo, cilantro y limón. El plato de mariscos más sencillo y más perfecto de la costa atlántica",
        "Frango assado: pollo asado con piri-piri. Sencillo, barato y adictivo"
      ]},
      { tipo: "subtitulo", texto: "Pescados y mariscos — La despensa del Atlántico" },
      { tipo: "parrafo", texto: "Portugal tiene 850 kilómetros de costa atlántica y se nota en el plato. El pescado en Lisboa es fresco de manera diferente a otros países del sur de Europa: las distancias son cortas, los mercados reciben pescado cada mañana, y la tradición de cocina marinera lleva aquí quinientos años." },
      { tipo: "parrafo", texto: "Más allá del bacalhau (que merece su propia guía), las sardinas asadas son el plato más lisboeta de todos: en junio, durante las Festas de Lisboa, el olor a sardinas a la brasa impregna toda la ciudad. La carapau (jurel) frita es el pescado barato que comen los locales en las tascas. Los percebes, los camarones y el polvo à lagareiro (pulpo al horno con aceite de oliva y patatas) son las opciones más festivas." },
      { tipo: "subtitulo", texto: "Carne y embutidos" },
      { tipo: "parrafo", texto: "La alheira es uno de los embutidos más curiosos de la gastronomía europea: una salchicha inventada por los judíos portugueses del siglo XV para aparentar que comían cerdo cuando en realidad usaban pollo o caza. Hoy es un producto de charcutería habitual, disponible en cualquier supermercado, y deliciosa frita o a la plancha con huevo y arroz." },
      { tipo: "parrafo", texto: "El leitão (lechón asado) es el plato festivo por excelencia, especialmente en la región de Bairrada al norte del país. En Lisboa se encuentra en algunas tascas especializadas. La carne de porco à alentejana —cerdo con almejas, tomate y cilantro— es la combinación más sorprendente de la cocina portuguesa: un plato de interior con producto de la costa que funciona de manera inexplicable." },
      { tipo: "enlace", texto: "Para probar casi todo esto sin gastar mucho, lo más fácil es el prato do dia de una tasca de barrio al mediodía.", href: "/actividades/tasca-tradicional", label: "Comer en una tasca tradicional" },
      { tipo: "subtitulo", texto: "Dulces y pastelería — El legado conventual" },
      { tipo: "parrafo", texto: "La pastelería portuguesa tiene un origen muy específico: los conventos. Durante siglos, las monjas portuguesas utilizaban las claras de huevo para almidonar la ropa del clero, y con las yemas sobrantes desarrollaron una pastelería de azúcar y huevo extraordinariamente rica. Queijadas, barrigas de freira, papos de anjo, toucinho do céu... Los nombres son tan evocadores como los sabores." },
      { tipo: "parrafo", texto: "Los ovos moles de Aveiro (cápsulas de oblea rellenas de crema de yema) son el souvenir gastronómico más deseado del país. Los travesseiros de Sintra, los queijadas de Sintra, los pastéis de Tentúgal... cada región tiene su especialidad conventual. En Lisboa, el café A Brasileira (1905), en el Chiado, es histórico aunque turístico; para pastelería de verdad, busca cualquier pastelería de barrio." },
      { tipo: "subtitulo", texto: "Dónde comer bien en Lisboa — Por tipo de plato" },
      { tipo: "lista", items: [
        "Pastéis de nata: Pastéis de Belém (histórico), o Manteigaria en Chiado/Príncipe Real",
        "Bacalhau: Solar dos Presuntos (tradicional, cara) o cualquier tasca con menú del día",
        "Marisco: Cervejaria Ramiro si tienes presupuesto; para algo más económico, una marisquería de barrio con precio por kilo a la vista",
        "Sardinas: en junio, los arraiais de las Festas de Lisboa son una ocasión para probarlas; consulta el programa del barrio",
        "Pastelería conventual: Confeitaria Nacional en Praça da Figueira (desde 1829)"
      ]}
    ]
  },
  "fado-historia-origen": {
    titulo: "Fado: qué significa, origen e historia en Lisboa",
    seoTitle: "Fado: significado, origen e historia en Lisboa",
    metaDescription: "Qué significa fado, cuál es su origen y cómo nació en la Lisboa del siglo XIX. Historia, guitarra portuguesa, Maria Severa, Amália y reconocimiento UNESCO.",
    descripcion: "Qué significa fado, qué sabemos realmente sobre su origen y cómo una música nacida en la Lisboa popular se convirtió en símbolo de Portugal.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Mesa junto a la puerta de una tasca lisboeta con luz cálida, ya de noche",
    categoria: "Cultura",
    fecha: "22 Mar 2026",
    fechaActualizacion: "Actualizado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 10,
    links: [
      { href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" },
      { href: "/blog/mouraria-barrio-guia", label: "Guía de Mouraria" },
      { href: "/blog/alfama-historia-guia", label: "Historia y guía de Alfama" },
      { href: "/blog/historia-de-lisboa", label: "Historia de Lisboa" },
    ],
    fuentes: [
      { label: "UNESCO — Fado, urban popular song of Portugal", href: "https://ich.unesco.org/en/RL/fado-urban-popular-song-of-portugal-00563" },
      { label: "Museu do Fado — História do Fado", href: "https://www.museudofado.pt/historia-do-fado" },
      { label: "Visit Lisboa — Rota do Fado", href: "https://www.visitlisboa.com/pt-pt/lisbon-stories/1-percorso-fado" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "El fado es un género musical y poético portugués estrechamente ligado a Lisboa. La palabra «fado» procede del latín y significa destino. Pero definir la música solo como tristeza o saudade se queda corto: sus letras pueden hablar de amor, pérdida, vida cotidiana, barrio, ironía, deseo o fatalidad." },
      { tipo: "parrafo", texto: "Sobre su origen conviene ser preciso: no existe una teoría única demostrada. El Museu do Fado sitúa su aparición en los contextos populares de la Lisboa del siglo XIX, mientras UNESCO lo describe como una síntesis multicultural en la que confluyen tradiciones afrobrasileñas, géneros locales, músicas llegadas del interior de Portugal y modelos de canción urbana del siglo XIX." },

      { tipo: "subtitulo", texto: "Qué significa la palabra fado" },
      { tipo: "parrafo", texto: "En portugués, «fado» también significa destino. La palabra viene del latín. Esa segunda lectura se oye en las letras que hablan de amores, celos y ausencias, de lo que le ocurre a alguien por mucho que intente evitarlo." },
      { tipo: "parrafo", texto: "Eso no significa que todo fado sea melancólico. La tradición incluye repertorios bohemios, satíricos y más ligeros. Por eso traducir fado simplemente como «música triste portuguesa» borra buena parte de lo que el género contiene." },

      { tipo: "subtitulo", texto: "Cuál es el origen del fado" },
      { tipo: "parrafo", texto: "Lo que sí está bien documentado es su presencia en la Lisboa popular del siglo XIX. El Museu do Fado lo sitúa en espacios de convivencia y ocio de la ciudad: calles, tabernas, retiros y otros lugares donde se cantaba de forma espontánea." },
      { tipo: "parrafo", texto: "Es más difícil saber qué pasó antes de que el fado se oyera en las tabernas de Lisboa. Hay varias teorías sobre sus influencias y ninguna permite ponerle una fecha de nacimiento ni atribuir su invención a una sola persona." },

      { tipo: "subtitulo", texto: "Mouraria, Alfama y la Lisboa popular" },
      { tipo: "parrafo", texto: "La historia del fado quedó especialmente asociada a los barrios antiguos de Lisboa. Mouraria aparece ligada a Maria Severa, una de las figuras míticas del género en el siglo XIX; Alfama conserva una fuerte relación con casas de fado y espacios de interpretación; y la tradición también se extendió a otros barrios y escenarios de la ciudad." },
      { tipo: "enlace", texto: "Si quieres entender el barrio vinculado a la memoria de Maria Severa y a una parte esencial de la historia popular de Lisboa.", href: "/blog/mouraria-barrio-guia", label: "Qué ver en Mouraria" },

      { tipo: "subtitulo", texto: "Cómo suena: voz, guitarra portuguesa y guitarra" },
      { tipo: "parrafo", texto: "UNESCO describe la forma tradicional como una voz solista —masculina o femenina— acompañada por guitarra acústica y guitarra portuguesa. Esta última, con forma característica y doce cuerdas metálicas, es una de las sonoridades que permiten reconocer el género casi de inmediato." },
      { tipo: "parrafo", texto: "La instrumentación puede ampliarse y el fado contemporáneo admite distintas interpretaciones, pero la relación entre voz, texto y guitarra sigue siendo central." },

      { tipo: "subtitulo", texto: "Maria Severa: entre historia y mito" },
      { tipo: "parrafo", texto: "Maria Severa Onofriana vivió apenas 26 años, de 1820 a 1846. El Museu do Fado recoge la historia de su relación con el conde de Vimioso. Aquel romance entre una fadista de Mouraria y un aristócrata acabó convertido en una de las grandes leyendas del fado." },
      { tipo: "parrafo", texto: "Su importancia no consiste en haber «inventado» el fado, algo que no puede sostenerse históricamente, sino en representar una etapa temprana en la que esta música circulaba por ambientes populares y bohemios de Lisboa." },

      { tipo: "subtitulo", texto: "Amália Rodrigues y la internacionalización" },
      { tipo: "parrafo", texto: "En el siglo XX, Amália Rodrigues llevó el fado mucho más allá de Lisboa y se convirtió en su figura internacional más reconocible. El Museu do Fado sitúa especialmente desde la década de 1950 la consolidación internacional del género a través de su carrera." },
      { tipo: "parrafo", texto: "Después llegaron nuevas generaciones de fadistas y distintas formas de diálogo con otras músicas. Esa evolución explica por qué el fado puede ser al mismo tiempo patrimonio histórico y un género vivo." },

      { tipo: "subtitulo", texto: "Por qué el fado es Patrimonio de la Humanidad" },
      { tipo: "parrafo", texto: "UNESCO inscribió en 2011 el «Fado, urban popular song of Portugal» en la Lista Representativa del Patrimonio Cultural Inmaterial de la Humanidad. La candidatura destaca su papel como expresión de identidad, su transmisión entre generaciones y la comunidad de intérpretes, autores, músicos, asociaciones e instituciones que mantiene viva la práctica." },
      { tipo: "parrafo", texto: "El reconocimiento no convierte el fado en una pieza congelada. Al contrario: UNESCO subraya que se practica profesionalmente, en casas de fado y también en asociaciones y contextos comunitarios." },

      { tipo: "subtitulo", texto: "¿Fado significa saudade?" },
      { tipo: "parrafo", texto: "No exactamente. La saudade es una idea recurrente en la cultura portuguesa y ayuda a explicar parte del repertorio, pero no es la traducción de «fado» ni describe todas sus canciones. Fado significa destino; la saudade es uno de los sentimientos que puede aparecer dentro de ese universo." },

      { tipo: "subtitulo", texto: "Dónde escucharlo hoy en Lisboa" },
      { tipo: "parrafo", texto: "Si después de entender la historia quieres escucharlo, conviene separar esta pregunta de la anterior: una casa de fado con cena, una tasca con sesiones informales y un concierto no ofrecen la misma experiencia. Por eso tenemos una guía aparte centrada en cómo elegir dónde escucharlo." },
      { tipo: "enlace", texto: "Compara formatos y zonas antes de reservar una noche alrededor del fado.", href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" },
    ]
  },  "belem-barrio-guia": {
    titulo: "Qué ver en Belém: Jerónimos, Torre, Padrão y pastéis, en buen orden",
    seoTitle: "Qué ver en Belém (Lisboa): ruta, entradas y tiempos",
    metaDescription: "Jerónimos, Torre de Belém, Padrão y los Pastéis de Belém: en qué orden verlos, qué se paga, qué cierra los lunes y cómo llegar desde el centro de Lisboa.",
    descripcion: "Jerónimos, Torre de Belém, Padrão y los Pastéis de Belém: en qué orden verlos, qué se paga, qué cierra los lunes y cómo llegar desde el centro.",
    imagen: "/images/actividades/torre-de-belem-lisboa.webp",
    imageAlt: "Torre de Belém junto al Tajo, con el paseo ribereño en primer plano",
    categoria: "Guías",
    fecha: "21 Mar 2026",
    fechaActualizacion: "Revisado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 10,
    fuentes: [
      { label: "Museus e Monumentos de Portugal — Jerónimos y Torre de Belém", href: "https://www.museusemonumentos.pt/" },
      { label: "MMP — Mosteiro dos Jerónimos: horario y cierres", href: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo" },
      { label: "MMP — Torre de Belém: horario y cierres", href: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/torre-de-belem" },
      { label: "Padrão dos Descobrimentos — taquilla", href: "https://padraodosdescobrimentos.pt/bilheteira/" },
      { label: "Pastéis de Belém — la pastelería original", href: "https://pasteisdebelem.pt/" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Belém queda a unos seis kilómetros del centro, en la orilla del Tajo. A finales del siglo XV todavía era las afueras de Lisboa, y de la playa del Restelo salió Vasco da Gama en 1497 rumbo a la India. Por eso aquí se juntan el monasterio, la torre y el monumento a los navegantes." },
      { tipo: "parrafo", texto: "Para llegar tienes el tranvía 15E desde la Praça do Comércio o el tren de Cais do Sodré hasta la estación de Belém. Déjale al menos medio día; si quieres entrar en algún museo, mejor el día entero." },
      { tipo: "tip", texto: "Los Jerónimos y la Torre cierran los lunes. Si estás en Lisboa un lunes, ese día deja Belém para pasear por fuera o cámbialo por otro barrio." },
      { tipo: "subtitulo", texto: "Mosteiro dos Jerónimos — empieza por aquí" },
      { tipo: "parrafo", texto: "Manuel I lo mandó levantar en 1501 y las obras duraron buena parte del siglo XVI. Es el gran ejemplo del estilo manuelino en Lisboa, con cuerdas, cruces de la Orden de Cristo y motivos del mar tallados en piedra. La nave de la iglesia tiene columnas muy finas y muy trabajadas, y en el claustro es normal ver gente sentada en el suelo, sin prisa por irse." },
      { tipo: "parrafo", texto: "Se pagó en buena parte con la «vintena da pimenta», un impuesto del 5 % sobre el comercio con África y Oriente. Dicho de otra forma: es un edificio pagado con pimienta, clavo y canela." },
      { tipo: "enlace", texto: "Precios, franjas horarias, la iglesia gratis y cómo reducir la cola del claustro, en la guía de entradas.", href: "/blog/monasterio-jeronimos-entradas", label: "Monasterio de los Jerónimos: entradas y horarios" },
      { tipo: "tip", texto: "Entra a primera hora (el claustro abre a las 9:30, de martes a domingo; los lunes está cerrado) y ve directo al claustro antes de que lleguen los grupos organizados. Lleva la entrada comprada online (en museusemonumentos.pt o más abajo) para no hacer la cola de la taquilla. Si haces también la Torre, hay billete combinado: compara su precio con el de las dos entradas sueltas antes de elegirlo." },
      { tipo: "subtitulo", texto: "Torre de Belém — mejor a primera hora" },
      { tipo: "parrafo", texto: "Se construyó entre 1514 y 1520 para vigilar la entrada del río, sobre unas rocas dentro del agua. Con los siglos la orilla se fue acercando y hoy se llega andando. Es una fortaleza, pero llena de decoración manuelina: la cruz de la Orden de Cristo en las almenas, balcones de piedra labrada y garitas rematadas con pequeñas cúpulas." },
      { tipo: "parrafo", texto: "Dentro hay cinco pisos y una terraza arriba con vistas al río, pero las escaleras son estrechísimas y cabe poca gente a la vez. Abre de martes a domingo de 9:30 a 17:30 y cierra los lunes. La entrada cuesta 15 €. Llevarla comprada te ahorra la taquilla, no la espera para subir, así que en verano conviene llegar al abrir." },
      { tipo: "enlace", texto: "La ficha de la Torre de Belém permite comprobar la visita por separado antes de encajarla en esta ruta.", href: "/actividades/torre-de-belem", label: "Consultar la Torre de Belém" },
      { tipo: "subtitulo", texto: "Pastéis de Belém — la fila que vale la pena" },
      { tipo: "parrafo", texto: "La Pastéis de Belém abrió en 1837 junto al monasterio y sigue en el mismo edificio: varias salas con azulejos que se comunican entre sí y huelen a hojaldre recién hecho desde la acera. La receta la guarda la casa como secreto." },
      { tipo: "parrafo", texto: "La cola de la calle es para llevar y suele moverse rápido. Si quieres sentarte, entra: dentro hay salones con mesas. Pídelos calientes y ponles tú la canela y el azúcar. La otra pastelería con la que más se compara es la Manteigaria, en el Chiado; si puedes, prueba las dos y decide." },
      { tipo: "enlace", texto: "Cómo funciona la cola de la calle, qué pedir y dónde sentarte.", href: "/blog/pasteles-de-belem", label: "Pastéis de Belém: guía práctica" },
      { tipo: "enlace", texto: "Al salir, mira al otro lado de la Rua de Belém: donde hoy hay un aparcamiento y césped hubo un barrio con su mercado hasta 1939.", href: "/blog/belem-antes-de-1940", label: "Enfrente de los Pastéis de Belém había un barrio" },
      { tipo: "subtitulo", texto: "El Padrão dos Descobrimentos y los museos de Belém" },
      { tipo: "parrafo", texto: "El Padrão se levantó en piedra en 1960, para los 500 años de la muerte del infante Henrique. Es una proa de barco con 33 figuras: navegantes, cartógrafos, reyes y poetas, entre ellos Vasco da Gama, Cabral, Magallanes y Camões. Por fuera se ve gratis. Subir al mirador, que tiene ascensor, cuesta 10 € y entra en la Lisboa Card." },
      { tipo: "parrafo", texto: "Si te queda tiempo, elige un museo según lo que te guste: el Museu de Marinha, en un ala de los Jerónimos, con maquetas de barcos e instrumentos de navegación; el Museu dos Coches, con carruajes de la casa real, algunos de hace más de tres siglos; o el MAAT, de arte contemporáneo, arquitectura y tecnología, en un edificio blanco junto al río." },
      { tipo: "tip", texto: "Si tienes medio día: Jerónimos al abrir (1,5-2 h), paseo hasta el Padrão, Torre de Belém (45 min) y los pastéis para cerrar. Para comer, en la Rua Vieira Portuense hay varios restaurantes. Vuelve en el 15E o en tren desde la estación de Belém." },
      { tipo: "enlace", texto: "En Belém los monumentos están cerca unos de otros, pero la historia que los conecta no es evidente si vas solo.", href: "/free-tours-lisboa#ruta-belem", label: "Ver los free tours por Belém" },
    ]
  },
  "chiado-bairro-alto-guia": {
    titulo: "Chiado y Bairro Alto en Lisboa: qué ver y qué hacer",
    seoTitle: "Chiado y Bairro Alto en Lisboa: qué ver y qué hacer",
    metaDescription: "Qué ver en Chiado y Bairro Alto en Lisboa: librerías, cafés históricos, miradores, vida nocturna, cómo llegar y cómo recorrer ambos barrios.",
    descripcion: "Qué ver en Chiado durante el día y cómo cambia el ambiente al subir a Bairro Alto por la tarde y la noche.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Tranvía amarillo de la línea 28 subiendo por una calle estrecha de Lisboa",
    categoria: "Guías",
    fecha: "19 Mar 2026",
    fechaActualizacion: "Actualizado en septiembre de 2026",
    dateModified: "2026-09-21",
    minutos: 10,
    links: [
      { href: '/blog/vida-nocturna-lisboa', label: 'Vida nocturna en Lisboa' },
      { href: '/blog/mejores-miradores-lisboa', label: 'Mejores miradores de Lisboa' },
      { href: '/blog/donde-tomar-cafe-lisboa', label: 'Dónde tomar café en Lisboa' },
      { href: '/blog/donde-escuchar-fado-autentico', label: 'Dónde escuchar fado' },
    ],
    fuentes: [
      { label: 'Visit Lisboa — Chiado', href: 'https://www.visitlisboa.com/pt-pt/locais/chiado-c26d2c0f-6ea9-4ff5-a64d-ffdfbc197b4c' },
      { label: 'Visit Lisboa — Bairro Alto', href: 'https://www.visitlisboa.com/pt-pt/locais/bairro-alto' },
      { label: 'Visit Lisboa — Lisboa Centro', href: 'https://www.visitlisboa.com/pt-pt/regions/lisboa-centro' },
      { label: 'Bertrand — historia de la librería del Chiado', href: 'https://www.bertrand.pt/online/livraria-bertrand-do-chiado' },
      { label: 'Visit Lisboa — ruta de comercios históricos', href: 'https://www.visitlisboa.com/en/lisbon-stories/21-shops-with-history-route/pois' },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Chiado y Bairro Alto están pegados, pero funcionan mejor si los piensas como dos momentos de un mismo recorrido. Chiado concentra comercio, cafés, librerías y buena parte de la vida cultural del centro; Bairro Alto gana protagonismo conforme avanza la tarde y se convierte en una de las zonas clásicas de bares y vida nocturna." },

      { tipo: "subtitulo", texto: "Chiado: qué ver durante el día" },
      { tipo: "parrafo", texto: "Empieza por Largo do Chiado y Rua Garrett. Esta zona permite combinar arquitectura, comercios históricos, cafés y teatros sin grandes desplazamientos. Turismo de Lisboa sigue presentando Chiado como uno de los puntos centrales de la vida comercial y cultural de la ciudad." },

      { tipo: "subtitulo", texto: "Livraria Bertrand: la parada literaria más clara" },
      { tipo: "parrafo", texto: "La Bertrand del Chiado es reconocida por Guinness World Records como la librería más antigua del mundo todavía en funcionamiento. La propia librería sitúa su historia en el siglo XVIII y explica que volvió a instalarse en Rua Garrett después del terremoto de 1755. Es una visita sencilla de integrar porque está en pleno eje peatonal del barrio." },
      // PENDIENTE (José): confirmar el nombre de la librería de antigüedades. Candidata más probable: Livraria Sá da Costa (Rua Garrett 100). No nombrarla hasta que lo confirmes.
      { tipo: "parrafo", texto: "Mi opinión: la Bertrand está sobrevalorada. Yo prefiero una librería que hay un poco más arriba, llena de antigüedades." },

      { tipo: "subtitulo", texto: "A Brasileira y la memoria de los cafés del Chiado" },
      { tipo: "parrafo", texto: "A Brasileira abrió en 1905 y forma parte de la ruta oficial de comercios históricos de Lisboa. Su vínculo con Fernando Pessoa y con la vida literaria del Chiado explica por qué sigue siendo una referencia cultural, más allá de si decides sentarte o simplemente verla desde fuera." },
      { tipo: "enlace", texto: "Si quieres comparar esta parada con otros cafés de la ciudad, usa la guía específica.", href: "/blog/donde-tomar-cafe-lisboa", label: "Dónde tomar café en Lisboa" },

      { tipo: "subtitulo", texto: "Qué más encaja en un paseo por Chiado" },
      { tipo: "lista", items: [
        "Largo do Chiado y Praça Luís de Camões, como transición entre Chiado y Bairro Alto.",
        "Las calles comerciales alrededor de Rua Garrett y el eje hacia Baixa.",
        "Los teatros y espacios culturales de la zona, si buscas una visita menos centrada en monumentos.",
        "El descenso hacia Bica o Cais do Sodré si quieres continuar la ruta hacia el río."
      ]},

      { tipo: "subtitulo", texto: "Bairro Alto: qué cambia al subir" },
      { tipo: "parrafo", texto: "Bairro Alto tiene otra lógica. De día conserva tiendas pequeñas, calles estrechas y un ritmo más residencial; por la noche Turismo de Lisboa lo identifica como uno de los principales centros de bares, restaurantes y ambiente de calle. No necesitas buscar un único local “imprescindible”: la experiencia del barrio está precisamente en moverte entre calles y elegir según el ambiente que encuentres." },

      { tipo: "subtitulo", texto: "Dónde empieza la noche en Lisboa" },
      { tipo: "parrafo", texto: "Una ruta nocturna bastante natural empieza en Bairro Alto, baja después hacia Bica y puede terminar en Cais do Sodré. Esa secuencia aparece también en la propia descripción oficial del barrio. Te permite conocer zonas distintas sin depender de taxis entre cada parada." },
      { tipo: "enlace", texto: "Si buscas una guía más completa para salir, con zonas y tipo de ambiente, está separada aquí.", href: "/blog/vida-nocturna-lisboa", label: "Vida nocturna en Lisboa" },

      { tipo: "subtitulo", texto: "Miradouro de São Pedro de Alcântara" },
      { tipo: "parrafo", texto: "Antes de que anochezca, São Pedro de Alcântara funciona bien como transición entre paseo y noche. Está junto al borde de Bairro Alto y ofrece una vista abierta hacia la colina del Castelo. Si vas a incluirlo, tiene más sentido hacerlo al final de la tarde que atravesar la zona solo para volver después." },
      { tipo: "enlace", texto: "Para decidir si este es el mirador que más encaja en tu ruta, compáralo con los demás.", href: "/blog/mejores-miradores-lisboa", label: "Mejores miradores de Lisboa" },

      { tipo: "subtitulo", texto: "¿Chiado y Bairro Alto se pueden ver juntos?" },
      { tipo: "parrafo", texto: "Sí. De hecho, juntos funcionan mejor que como dos visitas separadas. Puedes dedicar la tarde a Chiado, llegar a Praça Luís de Camões, subir hacia Bairro Alto y terminar en São Pedro de Alcântara o seguir hacia la zona de bares. Así evitas repetir cuestas y traslados." },

      { tipo: "subtitulo", texto: "Cuánto tiempo dedicar" },
      { tipo: "parrafo", texto: "Para una primera visita, unas horas bastan para Chiado si lo combinas con Baixa. Si quieres entrar en librerías, sentarte en un café, visitar un espacio cultural y después quedarte por Bairro Alto de noche, reserva una tarde completa y deja que el recorrido continúe sin una hora de salida demasiado rígida." },

      { tipo: "subtitulo", texto: "Cómo llegar" },
      { tipo: "parrafo", texto: "La estación Baixa-Chiado conecta directamente con el corazón del área. Desde allí puedes empezar abajo y subir progresivamente. Si vienes caminando desde Baixa, recuerda que la pendiente cambia rápido: planifica el recorrido para acabar arriba, no para subir y bajar varias veces." },

      { tipo: "subtitulo", texto: "La idea clave para no perder tiempo" },
      { tipo: "parrafo", texto: "No visites Chiado solo por una foto en un café ni Bairro Alto solo por un bar concreto. Lo que hace interesante esta parte de Lisboa es la transición entre cultura, comercio, miradores y noche dentro de una zona muy compacta." },
    ]
  },
  "mouraria-barrio-guia": {
    titulo: "Mouraria en Lisboa: historia, fado y cómo recorrer el barrio",
    seoTitle: "Mouraria en Lisboa: qué ver, historia y ruta",
    metaDescription: "Guía de Mouraria en Lisboa: origen tras 1147, relación con el fado, Rua do Capelão, diversidad de Martim Moniz y cómo recorrer la zona.",
    descripcion: "Un paseo desde Martim Moniz hasta la Rua do Capelão y el Largo da Severa, con una parada en el mural de las Escadinhas de São Cristóvão.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Tejados de la Lisboa histórica en la zona vecina a Mouraria",
    categoria: "Guías",
    fecha: "17 Mar 2026",
    fechaActualizacion: "Actualizado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 9,
    links: [
      { href: "/blog/fado-historia-origen", label: "Historia y origen del fado" },
      { href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" },
      { href: "/blog/alfama-historia-guia", label: "Guía de Alfama" },
      { href: "/blog/barrios-imprescindibles", label: "Comparar barrios de Lisboa" },
    ],
    fuentes: [
      { label: "Câmara Municipal de Lisboa — historia y entorno de Martim Moniz", href: "https://informacao.lisboa.pt/dossies-tematicos/martim-moniz/sobre-a-praca" },
      { label: "Gabinete de Estudos Olisiponenses — oficios e historia de Mouraria", href: "https://geo.lisboa.pt/atividades-e-difusao/investigacao/detalhe/o-oleiro" },
      { label: "Visit Lisboa — Mouraria", href: "https://www.visitlisboa.com/es/sitios/mouraria" },
      { label: "Visit Lisboa — Ruta de Fado", href: "https://www.visitlisboa.com/es/lisbon-stories/1-ruta-de-fado" },
      { label: "Museu do Fado — história do fado", href: "https://www.museudofado.pt/historia-do-fado" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Desde la plaza de Martim Moniz, entra por la Rua da Mouraria y busca el desvío hacia la Rua do Capelão. En pocos minutos pasas del bullicio de la plaza a las calles donde vivió Maria Severa, una de las primeras voces del fado de las que se tiene noticia." },
      { tipo: "parrafo", texto: "El nombre del barrio cuenta una historia bastante anterior. Después de la conquista de Lisboa en 1147, parte de la población musulmana se instaló fuera de las murallas. Siglos después llegaron las casas de fado. Hoy, en las tiendas y restaurantes de Martim Moniz se oyen lenguas de muchos otros lugares." },

      { tipo: "subtitulo", texto: "Por qué se llama Mouraria" },
      { tipo: "parrafo", texto: "La documentación municipal relaciona la antigua Mouraria con el espacio destinado a los «mouros» expulsados del interior de la ciudad después de la conquista cristiana de 1147. El Gabinete de Estudos Olisiponenses sitúa la fundación del barrio inmediatamente después de esa conquista y documenta, entre otras actividades, una presencia importante de alfareros durante siglos." },
      { tipo: "parrafo", texto: "Eso no significa que el barrio actual sea una cápsula intacta del siglo XII. La zona cambió muchas veces: expansión urbana, demoliciones en el siglo XX, nuevas comunidades residentes, comercio y reurbanización han modificado su forma y su población." },

      { tipo: "subtitulo", texto: "Mouraria y el fado: relación fuerte, origen discutido" },
      { tipo: "parrafo", texto: "¿Nació el fado en Mouraria? Algunos investigadores sitúan aquí su origen, pero hay varias hipótesis. Lo que sí puedes seguir por las calles del barrio es la historia de una de sus cantantes más conocidas." },
      { tipo: "parrafo", texto: "La conexión más concreta es Maria Severa, figura central de la historia temprana del fado, que vivió y murió en Mouraria. Rua do Capelão y Largo da Severa mantienen esa memoria en el recorrido urbano actual." },
      { tipo: "enlace", texto: "Si quieres separar lo documentado de los mitos sobre el género, aquí está la historia completa.", href: "/blog/fado-historia-origen", label: "Qué sabemos sobre el origen del fado" },

      { tipo: "subtitulo", texto: "Martim Moniz y la diversidad actual" },
      { tipo: "parrafo", texto: "El entorno de Martim Moniz funciona como una de las puertas de Mouraria. La Câmara de Lisboa describe esta área como especialmente multicultural y señala una presencia visible de comercios vinculados a culturas del sur y sudoeste de Asia." },
      { tipo: "parrafo", texto: "Para el visitante, eso se nota más en los idiomas, pequeños comercios y oferta de comida que en una atracción concreta. No necesitas convertir esa diversidad en espectáculo: basta con entender que forma parte de la Lisboa contemporánea y que el barrio no se explica solo por su pasado medieval." },

      { tipo: "subtitulo", texto: "Una ruta sencilla por Mouraria" },
      { tipo: "lista", items: [
        "Empieza en Martim Moniz para entender la relación entre la plaza y el borde del barrio.",
        "Entra por Rua da Mouraria y continúa hacia Rua do Capelão y Largo da Severa.",
        "Busca las referencias al fado sin asumir que cada local de la zona ofrece una experiencia histórica.",
        "Pasa por las Escadinhas de São Cristóvão si quieres ver el mural dedicado al fado.",
        "Si aún tienes tiempo, continúa hacia Intendente como extensión del paseo, sabiendo que ya estás ampliando el recorrido más allá del núcleo histórico de Mouraria.",
      ] },

      { tipo: "subtitulo", texto: "Cuánto tiempo dedicar" },
      { tipo: "parrafo", texto: "Mouraria no necesita un día entero. Entre una y dos horas permiten recorrer sus calles principales con contexto y detenerte a comer o tomar algo. Si la combinas con Alfama, Graça o Intendente, entonces sí puede formar parte de medio día sin obligarte a cruzar Lisboa." },
      { tipo: "enlace", texto: "Si quieres continuar por otro barrio histórico sin perder tiempo en desplazamientos largos, compara la ruta con Alfama.", href: "/blog/alfama-historia-guia", label: "Qué ver en Alfama y cómo recorrerla" },

      { tipo: "subtitulo", texto: "Dónde comer sin convertir la guía en una lista que caduca" },
      { tipo: "parrafo", texto: "La oferta alrededor de Mouraria, Martim Moniz y Benformoso cambia más rápido que la historia del barrio. En lugar de fijar aquí un ranking de restaurantes y precios que envejece, usa el tipo de comida que buscas y comprueba el negocio concreto antes de ir. La diversidad gastronómica del área es parte del interés; no hace falta llamarla «auténtica» para que lo sea." },

      { tipo: "subtitulo", texto: "Mouraria o Alfama: qué cambia" },
      { tipo: "parrafo", texto: "Alfama concentra más miradores y monumentos reconocibles; Mouraria se presta más a entender la historia social de Lisboa, el fado y la transformación del entorno de Martim Moniz. Están muy cerca, pero no resuelven exactamente la misma visita." },
      { tipo: "enlace", texto: "Si tu prioridad es escuchar fado y no solo recorrer los lugares asociados a su historia, compara primero formatos y zonas.", href: "/blog/donde-escuchar-fado-autentico", label: "Dónde escuchar fado en Lisboa" },
      { tipo: "enlace", texto: "Si prefieres recorrer esta historia acompañado, la página de Free Tours reúne las rutas disponibles y su atribución comercial.", href: "/free-tours-lisboa", label: "Ver free tours en Lisboa" },
    ],
  },
  "vinos-portugueses-guia": {
    titulo: "Vinos portugueses: vinho verde, Oporto y Alentejo, y cómo pedirlos en Lisboa",
    seoTitle: "Vinos portugueses: vinho verde, Oporto y Alentejo explicados",
    metaDescription: "Vinho Verde, Oporto y tintos del Alentejo: qué estilo pedir en la carta, cómo pedir vino en Lisboa y qué comprobar antes de reservar una cata.",
    descripcion: "Vinho Verde, vino de Oporto y tintos del Alentejo: estilos para orientarte en la carta, expresiones para pedir vino en Lisboa y cómo comprobar las condiciones de una cata.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Cena en la terraza de una tasca de Lisboa a la luz de la noche",
    categoria: "Gastronomía",
    fecha: "16 Mar 2026",
    fechaActualizacion: "Revisado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 12,
    fuentes: [
      { label: "CVRVV — región, colores y vinos jóvenes o envejecidos", href: "https://www.vinhoverde.pt/fotos/documentacao/flyer_vinhos_verdes_eng_755552762686e8c83d0e70.pdf" },
      { label: "CVRVV — variedades y evolución en botella", href: "https://portal.vinhoverde.pt/fotos/documentacao/monosheet_vinhos_verdes_eng_868021771686e8c913cc09.pdf" },
      { label: "Garrafeira Nacional — agenda de catas y condiciones por evento", href: "https://www.garrafeiranacional.com/garrafeira/events/" },
      { label: "Garrafeira Nacional — tiendas y horarios", href: "https://www.garrafeiranacional.com/garrafeira/ajuda/lojas" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "En una carta de vinos de Lisboa vas a leer nombres que fuera de Portugal casi no aparecen: touriga nacional, aragonez, trincadeira, alvarinho, loureiro. Portugal trabaja sobre todo con uvas propias, y al principio desorienta. Para pedir con criterio te bastan tres nombres: Vinho Verde, Oporto y Alentejo." },
      { tipo: "subtitulo", texto: "Vinho Verde: el vino del verano" },
      { tipo: "parrafo", texto: "Vinho Verde es el nombre de una región demarcada del noroeste de Portugal, no una indicación de color o de edad: hay blancos, rosados y tintos. Los blancos jóvenes suelen ser frescos y ligeros, y pueden acompañar pescado y marisco. También hay vinos con crianza que ganan complejidad con el tiempo. La graduación y la presencia de gas dependen del vino; no todos son espumosos ni tienen el mismo grado alcohólico." },
      { tipo: "parrafo", texto: "Si quieres uno blanco por copa, pide 'um copo de vinho verde branco' y pregunta qué referencia sirven y cuánto cuesta. Alvarinho y Loureiro son dos de las variedades de la región; el estilo y el precio dependen de la botella, no solo del nombre de la uva." },
      { tipo: "subtitulo", texto: "Vino de Oporto (Porto): mucho más que el digestivo dulce" },
      { tipo: "parrafo", texto: "Mucha gente asocia el Vinho do Porto a un vino dulce de sobremesa, y en parte es así: el Ruby, el más común, es dulce y afrutado. Pero un Tawny envejecido, sobre todo de 20 o 30 años, sabe a fruta seca, caramelo y madera, y es otra cosa. El Porto blanco, frío y con tónica, es un aperitivo muy habitual en Portugal." },
      { tipo: "subtitulo", texto: "Alentejo: los tintos que se beben en Lisboa" },
      { tipo: "parrafo", texto: "El Alentejo es la región vinícola que más ha crecido en reputación en las últimas dos décadas. Sus tintos, hechos con uvas como la aragonez (la tempranillo portuguesa), la trincadeira y la alicante bouschet, tienen cuerpo, color intenso y aromas de fruta madura y especias que los hacen perfectos para las carnes y los guisos de la cocina portuguesa. Son los tintos que más se beben en los restaurantes de Lisboa." },
      { tipo: "subtitulo", texto: "Cómo pedir vino en Lisboa" },
      { tipo: "lista", items: [
        "'Um copo de vinho verde branco' — una copa de Vinho Verde blanco. Pregunta qué vino sirven y a qué precio",
        "'Um tinto alentejano' — un tinto de Alentejo. Una opción para acompañar carnes",
        "'Um porto tawny de 20 anos' — un Porto Tawny de 20 años. Para después de cenar, con queso",
        "'Um branco fresco' — un blanco servido frío. Pregunta por el estilo si tienes alguna preferencia",
        "'O vinho da casa' — el vino de la casa. Antes de pedir una jarra, pregunta qué vino es, su capacidad y el precio"
      ]},
      { tipo: "tip", texto: "Si quieres hacer una cata, consulta la agenda del organizador y comprueba la fecha, el lugar, el precio y si requiere reserva. Garrafeira Nacional publica eventos con condiciones propias y un listado de sus tiendas. Para comprar vino para llevar, compara referencias y precios; no des por hecha una cata gratuita cada domingo ni un precio especial por estar fuera de una zona turística." }
    ]
  },
  "tram-28-historia-guia": {
    titulo: "Tranvía 28 de Lisboa: ruta, paradas y consejos",
    seoTitle: "Tranvía 28 de Lisboa: ruta, paradas y consejos",
    metaDescription: "Tranvía 28E de Lisboa entre Martim Moniz y Campo de Ourique. Paradas para Alfama y Estrela, precio a bordo y alternativas si hay cola.",
    subtitulo: "Para subir desde la Sé a los miradores de Alfama, busca el 28E en dirección Martim Moniz. Para ir de Chiado a la basílica de Estrela, elige el sentido contrario.",
    descripcion: "Guía práctica del Tranvía 28 de Lisboa: recorrido, paradas que más interesan en una primera visita, tarifas 2026 y cómo comprobar cambios de servicio antes de subir.",
    imagen: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200",
    imageAlt: "Tranvía amarillo de Lisboa circulando por una calle estrecha del centro histórico",
    categoria: "Transporte",
    fecha: "14 Mar 2026",
    fechaActualizacion: "Actualizado el 17 de diciembre de 2026",
    dateModified: "2026-12-17",
    minutos: 9,
    fuentes: [
      { label: "CARRIS — línea 28E, recorrido y horarios", href: "https://www.carris.pt/viaje/carreiras/28e/" },
      { label: "CARRIS — tarifas en vigor durante 2026", href: "https://www.carris.pt/descubra/novo-tarifario-2026/" },
      { label: "Carris — condiciones de transbordo", href: "https://carris.pt/compre/viagens-ocasionais/" },
    ],
    links: [
      { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa: billetes y precios' },
      { href: "/blog/como-moverse-por-lisboa", label: "Cómo moverse por Lisboa" },
      { href: "/blog/alfama-historia-guia", label: "Qué ver en Alfama" },
      { href: "/blog/chiado-bairro-alto-guia", label: "Qué ver en Chiado y Bairro Alto" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "El tranvía 28E de Carris une Martim Moniz y Campo de Ourique (Prazeres). Entre ambos pasa por Graça, Alfama, la Baixa, Chiado y Estrela. En 2026, pagar a bordo cuesta 3,30 € y el viaje con zapping, 1,72 €." },
      { tipo: "parrafo", texto: "Antes de hacer cola, mira los avisos de la línea. Una obra o un corte de tráfico puede acortar el recorrido o dividirlo en dos tramos." },

      { tipo: "subtitulo", texto: "Ruta del Tranvía 28: qué zonas conecta" },
      { tipo: "parrafo", texto: "Desde Martim Moniz, el 28E sube hacia Graça y pasa por Voz do Operário. En Alfama llega primero a Portas do Sol, después al mirador de Santa Luzia y luego a la Sé. Cruza la Baixa antes de pasar por Chiado y la Praça Luís de Camões, camino de Estrela y Campo de Ourique." },
      { tipo: "parrafo", texto: "Si estás en la Sé y quieres ahorrarte la subida, haz ese tramo al revés. En el tranvía hacia Martim Moniz verás primero la parada Miradouro Sta. Luzia y después Lg. Portas Sol. Son los nombres que figuran en la lista de Carris." },

      { tipo: "subtitulo", texto: "Paradas del 28E más útiles para una primera visita" },
      { tipo: "lista", items: [
        "Graça: útil para enlazar con el barrio y sus miradores.",
        "Portas do Sol / Miradouro de Santa Luzia: acceso directo a uno de los puntos más conocidos de Alfama.",
        "Sé: buena referencia para empezar o terminar un recorrido a pie por la parte baja de Alfama.",
        "Chiado / Praça Luís de Camões: conexión natural con Chiado, Bairro Alto y Bica.",
        "Estrela: para la Basílica da Estrela y el entorno del jardín.",
        "Campo de Ourique (Prazeres): extremo occidental del recorrido habitual."
      ]},

      { tipo: "subtitulo", texto: "Cuánto cuesta el Tranvía 28 en 2026" },
      { tipo: "parrafo", texto: "El billete a bordo cuesta 3,30 €. Con la Navegante cargada, un viaje con zapping cuesta 1,72 €, el billete Carris/Metro 1,90 € y el de 24 horas Carris/Metro 7,25 €. Son las tarifas de 2026." },
      { tipo: "tip", texto: "Si acabas de salir del metro con un billete sencillo Carris/Metro y aún no han pasado 60 minutos desde la primera validación, puedes subir al 28E con el mismo billete. Vuelve a validarlo en el tranvía." },
      { tipo: "enlace", texto: "Con zapping, el cambio de metro a tranvía se cobra aparte. Aquí puedes comparar los billetes.", href: "/blog/tarjeta-navegante-lisboa", label: "Cómo cargar la tarjeta Navegante" },

      { tipo: "subtitulo", texto: "Cómo evitar colas y esperas innecesarias" },
      { tipo: "parrafo", texto: "Si hay mucha cola en Martim Moniz y lo que te interesa es el paseo por Alfama, puedes empezar a pie en la Sé. Ten en cuenta la subida hasta Santa Luzia, sobre todo si llevas carrito." },
      { tipo: "parrafo", texto: "A primera hora o al final de la jornada puede haber menos gente. Si decides subir en una parada intermedia, cuenta con que el tranvía puede llegar lleno." },

      { tipo: "subtitulo", texto: "Antes de subir: revisa el servicio oficial" },
      { tipo: "parrafo", texto: "En la ficha del 28E, elige el sentido del viaje y busca tu parada en la lista. Comprueba los avisos del día antes de salir hacia la cabecera." }
    ]
  },
  "bacalhau-plato-portugal": {
    titulo: "El bacalhau: por qué el bacalao seco es el plato de Portugal",
    seoTitle: "Bacalhau: qué es, recetas típicas y cómo se come en Portugal",
    metaDescription: "Qué es el bacalhau, por qué un pescado que llega de Noruega es el plato de Portugal, qué recetas pedir (à brás, com natas, à Gomes de Sá, pataniscas) y cómo reconocer uno bueno.",
    descripcion: "Un pescado noruego, un país atlántico y 500 años de historia marítima. Cómo el bacalhau se convirtió en el plato nacional de Portugal y las mejores recetas que tienes que probar.",
    imagen: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200",
    imageAlt: "Tasca de barrio en Lisboa con mesas en la calle y ropa tendida arriba",
    categoria: "Gastronomía",
    fecha: "13 Mar 2026",
    minutos: 11,
    fuentes: [
      { label: "Norwegian Seafood Council — mercado del bacalao en Portugal", href: "https://seafood.no/landsider/portugal/" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Hay una paradoja en el corazón de la cocina portuguesa: el plato nacional de un país con 850 kilómetros de costa atlántica es un pescado que viene de Noruega y Terranova. El bacalhau —bacalao salado y secado— no es un pescado fresco del Atlántico ibérico. Es el resultado de cinco siglos de historia marítima que empezó cuando los pescadores portugueses cruzaron el Atlántico a principios del siglo XVI para pescar en los bancos de Terranova y Labrador, y resolvieron el problema de la conservación salando el pescado directamente en el barco." },
      { tipo: "parrafo", texto: "Hoy casi todo el bacalao que se consume en Portugal es importado: según el Consejo Noruego de Productos del Mar, Noruega cubre alrededor del 62% del mercado, Islandia un 15% y Rusia un 10%. Y sin embargo el bacalhau sigue siendo el ingrediente más consumido del país, el plato más cargado de significado cultural, y el objeto de un orgullo culinario que a veces raya el chauvinismo. 'Temos 365 receitas de bacalhau, uma por cada dia do ano' es una frase que escuchas en cualquier conversación sobre gastronomía portuguesa." },
      { tipo: "subtitulo", texto: "La historia: del Atlántico Norte a la mesa portuguesa" },
      { tipo: "parrafo", texto: "Los pescadores portugueses empezaron a faenar en los bancos de Terranova a principios del siglo XVI, poco después de los viajes de los hermanos Corte-Real (1500-1502). Lo que encontraron fue una abundancia de bacalao tan extraordinaria que los primeros cronistas escribían que el mar estaba 'lleno de peces hasta poder caminar sobre ellos'." },
      { tipo: "parrafo", texto: "El problema era la distancia: Terranova está a dos meses de navegación. La solución fue la salazón: el bacalao salado y secado podía conservarse durante meses y aguantaba el viaje de vuelta sin estropearse. Durante los siglos de los descubrimientos, el bacalhau fue la proteína que alimentó a los marineros en los viajes más largos de la historia. Cuando volvían, lo traían también para vender. Y así se convirtió en alimento cotidiano." },
      { tipo: "subtitulo", texto: "Las recetas imprescindibles" },
      { tipo: "lista", items: [
        "Bacalhau à brás: bacalao desmenuzado, patatas fritas finas, huevo revuelto, aceitunas y perejil. El más popular en restaurantes",
        "Bacalhau com natas: bacalao con bechamel y nata gratinada. Abundante, rico, para días de frío",
        "Bacalhau assado: bacalao al horno entero con patatas, aceitunas, aceite de oliva y pimientos. El más sencillo y el mejor si el pescado es bueno",
        "Bacalhau à Gomes de Sá: bacalao con patatas cocidas, huevo duro y cebolla. Inventado en Oporto en el siglo XIX",
        "Pataniscas de bacalhau: frituras de bacalao desmenuzado con huevo y harina. Se comen como aperitivo con arroz de feijão"
      ]},
      { tipo: "subtitulo", texto: "Cómo reconocer el bacalhau de calidad" },
      { tipo: "parrafo", texto: "El bacalhau se vende en varias calidades: o bacalhau graúdo (el más caro, lombo grueso de bacalao grande), o bacalhau corrente (talla media, lo que comes en la mayoría de tascas), y o bacalhau miúdo (pequeño y fino, para las pataniscas y el bacalhau à brás). El mejor bacalao es siempre el que tiene un color uniforme crema-amarillento, sin manchas oscuras, y una textura densa al tacto." },
      { tipo: "parrafo", texto: "En los supermercados portugueses hay siempre una sección entera de bacalao salado. Los mejores establecimientos especializados son las bacalhoeiros (bacalajeros) del Mercado da Ribeira y del Mercado do Bolhão en Oporto. En casa, el bacalao salado hay que desalarlo en agua fría durante 24-48 horas cambiando el agua cada 8 horas." },
      { tipo: "tip", texto: "Para comer bacalhau sin pagar precio de restaurante turístico, busca una tasca de barrio a mediodía y mira si el prato do dia es de bacalao: el precio está en la pizarra de la puerta." }
    ]
  },
  "arquitectura-manuelina-lisboa": {
    titulo: "Estilo manuelino en Portugal: qué es, características y ejemplos",
    seoTitle: "Estilo manuelino: qué es, 4 características y dónde verlo",
    metaDescription: "El gótico final portugués de la época de Manuel I (1495-1521). Cómo reconocerlo por sus cuerdas, esferas y cruces talladas, y dónde verlo en Lisboa.",
    descripcion: "Qué es el estilo manuelino en Portugal, cuáles son sus características y cómo reconocerlo, con los Jerónimos y la Torre de Belém como ejemplos principales.",
    subtitulo: "El manuelino es la variante portuguesa del gótico tardío que floreció bajo Manuel I. En Belém puedes reconocerlo en las cuerdas, las cruces y las esferas talladas en piedra.",
    imagen: "/images/actividades/mosteiro-dos-jeronimos-claustro.webp",
    imageAlt: "Claustro del Mosteiro dos Jerónimos, uno de los grandes ejemplos del estilo manuelino",
    categoria: "Cultura",
    fecha: "11 Mar 2026",
    fechaActualizacion: "Revisado el 18 de diciembre de 2026",
    dateModified: "2026-12-18",
    minutos: 3,
    links: [
      { href: "/blog/belem-barrio-guia", label: "Qué ver en Belém" },
      { href: "/blog/monumentos-de-lisboa", label: "Monumentos de Lisboa" },
      { href: "/blog/historia-de-lisboa", label: "Historia de Lisboa" },
      { href: "/blog/descubrimientos-portugueses-lisboa", label: "Lisboa y la era de los Descubrimientos" },
    ],
    fuentes: [
      { label: "Visit Portugal — Descubrir el estilo manuelino", href: "https://www.visitportugal.com/pt-pt/node/73866" },
      { label: "Património Cultural — Mosteiro dos Jerónimos", href: "https://www.patrimoniocultural.gov.pt/pat_mun/mosteiros-dos-jeronimos-e-torre-de-belem-em-lisboa/" },
      { label: "Património Cultural — Torre de Belém", href: "https://www.patrimoniocultural.gov.pt/pat_mun/torre-de-belem/" },
      { label: "Visit Portugal — Patrimonio Mundial", href: "https://www.visitportugal.com/pt-pt/content/patrimonio-mundial" },
    ],
    contenido: [
      { tipo: "parrafo", texto: "Fíjate en el centro de la foto del claustro de los Jerónimos. Bajo el arco grande de la planta baja caben cuatro arcos pequeños. Justo encima, en el mismo espacio, solo hay dos." },
      { tipo: "parrafo", texto: "Cuando llegues a la Torre de Belém, busca la cuerda gruesa que rodea la fortaleza. Hasta los nudos están tallados en piedra." },

      { tipo: "subtitulo", texto: "Qué es el estilo manuelino" },
      { tipo: "parrafo", texto: "El manuelino es la forma portuguesa del gótico final. La estructura sigue siendo gótica, aparecen detalles del Renacimiento y la decoración se llena de cuerdas, plantas y emblemas del rey." },
      { tipo: "parrafo", texto: "El estilo se desarrolló entre finales del siglo XV y principios del XVI. Toma su nombre de Manuel I, que reinó en Portugal entre 1495 y 1521. La palabra «manuelino» empezó a usarse en el siglo XIX." },
      { tipo: "parrafo", texto: "En los Jerónimos conviven las bóvedas del gótico tardío con elementos del Renacimiento. En la decoración se mezclan las hojas y las ramas con los emblemas del rey que encargó el monasterio en plena expansión marítima portuguesa." },

      { tipo: "subtitulo", texto: "Características del estilo manuelino" },
      { tipo: "lista", items: [
        "Bóvedas de nervios. Mira hacia arriba y sigue las líneas de piedra que se cruzan en el techo.",
        "Cuerdas y nudos. Las estrías en espiral imitan las hebras de un cabo de barco.",
        "Motivos naturales. Las hojas se enroscan en torno a las columnas y entre la vegetación asoman animales.",
        "Emblemas. La esfera armilar y la cruz de la Orden de Cristo se repiten en edificios con usos muy distintos.",
      ] },

      { tipo: "subtitulo", texto: "La esfera armilar y la Cruz de Cristo: las dos pistas más útiles" },
      { tipo: "parrafo", texto: "La esfera armilar parece una bola hueca hecha de aros. Uno de ellos la atraviesa en diagonal. Era el emblema personal de Manuel I y todavía la puedes ver en la bandera portuguesa, detrás del escudo." },
      { tipo: "parrafo", texto: "En la cruz de la Orden de Cristo, los brazos se ensanchan en los extremos. Dentro se dibuja otra cruz más fina y recta. En piedra, sin el contraste del rojo y el blanco, fíjate en ese doble contorno. Junto al emblema del rey, la cruz recuerda el vínculo entre la Corona y la orden religiosa." },

      { tipo: "subtitulo", texto: "Mosteiro dos Jerónimos: el gran ejemplo en Lisboa" },
      { tipo: "parrafo", texto: "Las obras del monasterio empezaron en 1501, junto a la antigua playa de Restelo. Los monjes jerónimos tenían entre sus tareas rezar por el rey y asistir a los marineros que zarpaban de allí." },
      { tipo: "enlace", texto: "Si vas a entrar al claustro, mira antes el horario y el precio de la entrada.", href: "/blog/monasterio-jeronimos-entradas", label: "Monasterio de los Jerónimos: entradas y horario" },
      { tipo: "parrafo", texto: "Antes de entrar, párate en la portada sur, la que mira al jardín de la Praça do Império. A distancia se distingue la altura de la portada. De cerca, las pequeñas figuras bajo sus doseles se llevan toda la atención. En el claustro puedes acercarte a las columnas y recorrer los relieves a la altura de los ojos." },
      { tipo: "enlace", texto: "Para situar el monasterio y la torre en el barrio, consulta el recorrido por Belém.", href: "/blog/belem-barrio-guia", label: "Qué ver en Belém y cómo organizar la visita" },

      { tipo: "subtitulo", texto: "Torre de Belém: manuelino junto al Tajo" },
      { tipo: "parrafo", texto: "Desde la orilla se distinguen dos partes. Debajo de la torre alta y estrecha, casi a ras del agua, se extiende una plataforma mucho más ancha. Es el baluarte. Allí se distribuía la artillería que defendía la entrada al puerto de Lisboa." },
      { tipo: "parrafo", texto: "Ahora sigue la cuerda de piedra alrededor de la torre. En esta fortaleza, construida entre 1514 y 1520 por encargo de Manuel I, vuelven a aparecer las esferas y las cruces del monasterio." },
      { tipo: "enlace", texto: "Para subir a la torre hay que reservar franja horaria. Precio, horario y cómo hacerlo.", href: "/actividades/torre-de-belem", label: "Torre de Belém: entradas y horario" },

      { tipo: "subtitulo", texto: "Otros lugares de Portugal donde aparece el manuelino" },
      { tipo: "parrafo", texto: "En Tomar, busca la ventana de la sala del capítulo del Convento de Cristo. Las cuerdas y las raíces casi ocultan el marco. En Batalha, fíjate en la portada de las Capelas Imperfeitas. También hay ejemplos en el Mosteiro de Jesus, en Setúbal, y en el Palacio Nacional de Sintra." },

      { tipo: "subtitulo", texto: "Cómo reconocerlo en menos de un minuto" },
      { tipo: "parrafo", texto: "Una cuerda tallada por sí sola puede engañar. Busca cerca una esfera de aros o una cruz de brazos anchos y comprueba la fecha de esa parte del edificio. Una iglesia medieval puede tener una portada manuelina añadida siglos después." },

      { tipo: "subtitulo", texto: "Una ruta sencilla para verlo en Lisboa" },
      { tipo: "parrafo", texto: "Reserva una mañana o una tarde para Belém. Empieza en la portada sur de los Jerónimos. Desde la Praça do Império, dirígete al Padrão dos Descobrimentos. Una vez allí, ponte de cara al Tajo y sigue la orilla hacia la derecha hasta la Torre de Belém." },
      { tipo: "parrafo", texto: "Desde la plaza y la orilla ya puedes comparar la portada con la fortaleza sin entrar en ninguno de los dos edificios. Para ver los arcos de la foto tendrás que entrar en el claustro." },
      { tipo: "enlace", texto: "¿Por qué salían tantos barcos de esta parte del río?", href: "/blog/descubrimientos-portugueses-lisboa", label: "Lisboa durante la era de los Descubrimientos" },
    ]
  }
};

const localImages: Record<string, string> = {
  'donde-alojarse-en-lisboa': '/images/barrio-calle-residencial.jpg',
  'lisboa-card-vale-la-pena': '/images/funicular-bica-turistas.jpg',
  'que-hacer-gratis-en-lisboa': '/images/miradouro-grupo-atardecer.jpg',
  'mejores-miradores-lisboa': '/images/alfama-panoramica.jpg',
  'como-moverse-por-lisboa': '/images/lisboa-originales/electrico-15e-caf-lisboa.jpg',
  'barrios-imprescindibles': '/images/lisboa-originales/alfama-rua-da-adica-lisboa.jpg',
  'donde-comer-barato-lisboa': '/images/tasca-da-graca.jpg',
  'evitar-turistadas-lisboa': '/images/alfama-panoramica.jpg',
  'como-ir-sintra-desde-lisboa': '/images/sintra-palacio-turistas.jpg',
  'barrios-lisboa-donde-alojarse': '/images/barrio-calle-residencial.jpg',
  'pasteles-de-belem': '/images/actividades/pasteis-de-belem.webp',
  'mejor-epoca-visitar-lisboa': '/images/miradouro-atardecer.jpg',
  'presupuesto-viajar-lisboa': '/images/bica-cafe-mapa.jpg',
  'mejores-mercados-lisboa': '/images/barrio-calle-residencial.jpg',
  'donde-tomar-cafe-lisboa': '/images/bica-cafe-mapa.jpg',
  'miradores-atardecer-lisboa': '/images/mirador-tajo-amarras-atardecer.jpg',
  'que-comprar-lisboa-souvenirs': '/images/lisboa-originales/postales-souvenirs-lisboa.jpg',
  'viajar-ninos-lisboa': '/images/parque-nacoes-torres-atardecer.jpg',
  'excursiones-desde-lisboa': '/images/sintra-palacio-turistas.jpg',
  'restaurantes-romanticos-lisboa': '/images/fado-tasca-noche.jpg',
  'donde-escuchar-fado-autentico': '/images/fado-tasca-noche.jpg',
  'vida-nocturna-lisboa': '/images/bairro-alto-calle-noche.jpg',
  'lisboa-en-invierno': '/images/ventana-alfama-tajo.jpg',
  'errores-turistas-lisboa': '/images/tranvia-28.jpg',
  'sintra-desde-lisboa': '/images/estacion-sintra.jpg',
  'historia-de-lisboa': '/images/lisboa-originales/mural-historia-lisboa.jpg',
  'terremoto-lisboa-1755': '/images/lisboa-originales/azulejo-terreiro-do-paco-siglo-xviii.png',
  'descubrimientos-portugueses-lisboa': '/images/actividades/passeio-barco-rio-tejo-lisboa.webp',
  'azulejos-portugueses-historia': '/images/lisboa-originales/azulejo-terreiro-do-paco-siglo-xviii.png',
  'novedades-lisboa-2026': '/images/parque-nacoes-torres-atardecer.jpg',
  'festivales-eventos-lisboa-2026': '/images/festival-sardinhas-noche.jpg',
  'lisboa-vs-porto': '/images/alfama-panoramica.jpg',
  'monumentos-de-lisboa': '/images/estatua-praca-lisboa.jpg',
  'semana-santa-lisboa': '/images/bairro-alto-calle-noche.jpg',
  'alfama-historia-guia': '/images/alfama-panoramica.jpg',
  'gastronomia-portuguesa-guia': '/images/actividades/pasteis-de-belem.webp',
  'fado-historia-origen': '/images/fado-tasca-noche.jpg',
  'belem-barrio-guia': '/images/actividades/torre-de-belem-lisboa.webp',
  'chiado-bairro-alto-guia': '/images/tranvia-28.jpg',
  'mouraria-barrio-guia': '/images/alfama-panoramica.jpg',
  'vinos-portugueses-guia': '/images/vino-celebracion.jpg',
  'tram-28-historia-guia': '/images/tranvia-28.jpg',
  'bacalhau-plato-portugal': '/images/tasca-da-graca.jpg',
  'arquitectura-manuelina-lisboa': '/images/actividades/mosteiro-dos-jeronimos-claustro.webp',
};

const articleHeroImages: Record<string, string> = {
  'mejores-miradores-lisboa': '/images/lisboa-originales/alfama-lisboa-tejados-rio-tejo.jpg',
};

const SITE_URL = 'https://estabaenlisboa.com';
const AUTHOR_NAME = 'José Tabares';
const AUTHOR_PROFILE_URL = `${SITE_URL}/sobre-nosotros`;
const AUTHOR_ID = `${AUTHOR_PROFILE_URL}#jose-tabares`;

/**
 * Maquetación editorial v2.
 *
 * El blog completo comparte este sistema visual. Las fotos por sección siguen
 * limitadas a los artículos que ya las tienen verificadas.
 */
const EDITORIAL_V2_SLUGS = new Set([...blogPosts.map((post) => post.id), ...Object.keys(articles)]);
const BLOG_POST_BY_ID = new Map(blogPosts.map((post) => [post.id, post]));
// Solo admite preguntas que aporten información adicional al cuerpo. La
// auditoría actual no encontró ninguna que cumpliera ese criterio.
const AUDITED_ARTICLE_FAQS: Record<string, ArticleFaq[]> = {
  'pesebres-lisboa': [
    { q: '¿Dónde ver pesebres en Lisboa?', a: 'En la Basílica da Estrela, con el pesebre de Machado de Castro de unas 500 piezas; en la Sé, con otro pesebre suyo firmado en 1766, y en la sala del nacimiento portugués del Museu Nacional de Arte Antiga, si está abierta tras la reapertura parcial del museo.' },
    { q: '¿Cuánto cuesta ver el pesebre de la Basílica da Estrela?', a: 'Se paga aparte; la iglesia es de entrada libre. No hay tarifa oficial publicada y las guías de 2026 hablan de unos 2 €.' },
    { q: '¿El pesebre de la Estrela solo se puede ver en Navidad?', a: 'No, está expuesto todo el año. El horario de la sala cambia y no se visita durante las misas, así que conviene no dejarlo para última hora.' },
    { q: '¿Qué es un presépio?', a: 'Es el pesebre o nacimiento en portugués; en España lo llaman belén. Los barrocos portugueses se hacían sobre todo en barro pintado, y el de la Estrela combina terracota y corcho.' },
  ],
  'dulces-navidad-portugal': [
    { q: '¿Qué se come en Navidad en Portugal?', a: 'La cena importante es la del 24, la consoada: bacalao cocido con patatas, berza y huevo. De postre, rabanadas, filhós, sonhos, arroz doce y bolo-rei. El 25 se come roupa velha con lo que sobró, pavo o cabrito.' },
    { q: '¿Qué diferencia hay entre el bolo-rei y el roscón de Reyes?', a: 'El bolo-rei lleva fruta escarchada y frutos secos por encima y no va relleno de nata. Además, no es solo del 6 de enero: está en las pastelerías desde noviembre.' },
    { q: '¿Las rabanadas son torrijas?', a: 'Sí, es la misma idea: pan empapado, pasado por huevo y frito. Lo que cambia es el calendario: en Portugal son un dulce de Navidad.' },
    { q: '¿Dónde comprar bolo-rei en Lisboa?', a: 'En casi cualquier pastelaria y en los supermercados, de noviembre a Reyes; muchas pastelarias lo venden por porciones. La Confeitaria Nacional, en la Praça da Figueira, dice que fue la primera en hacerlo en Portugal.' },
  ],
  'palacio-da-pena-entradas': [
    { q: '¿Cuánto cuesta entrar al Palacio da Pena en 2027?', a: 'La Visita essencial (palacio y parque) cuesta 20 € para adultos y 18 € para mayores de 65. Los menores de 18 no pagan desde el 1 de enero de 2027; hasta el 31 de diciembre de 2026, de 6 a 17 años pagan 18 €. La Visita total, con los Aposentos Privados, cuesta 45 €, y solo el parque, 15 € (12 € en 2026).' },
    { q: '¿Los niños y adolescentes entran gratis?', a: 'Desde el 1 de enero de 2027, sí: los menores de 18 no pagan la Visita essencial ni la de parque. En la web oficial su entrada va junto con un billete de adulto, hasta cinco por adulto; en la taquilla no hace falta. En la Visita total y en la guiada, de 6 a 17 años pagan 20 €.' },
    { q: '¿Hace falta reservar hora?', a: 'Sí. El interior del palacio se visita con día y hora, y no hay tolerancia de retraso. La hora es la de entrada al palacio: calcula unos 30 minutos desde la puerta del parque.' },
    { q: '¿Puedo cambiar la fecha de la entrada?', a: 'Si la compras en la web de Parques de Sintra, sí, hasta las 18:00 del día anterior. Las compradas en 2026 solo se pueden mover hasta el 31 de marzo de 2027; las compradas desde 2027, hasta un año después de la primera fecha. La comprada en taquilla no se puede cambiar, y la de Tiqets tampoco, ni se devuelve.' },
    { q: '¿Me devuelven el dinero si llego tarde?', a: 'No. Si llegas al palacio después de tu hora, no entras y el billete no se reembolsa.' },
    { q: '¿Cómo llego desde Lisboa sin coche?', a: 'En tren de la Línea de Sintra desde Rossio (unos 40 minutos) y, desde la estación de Sintra, en el autobús 434, que sube a la Pena. En coche particular no se puede subir.' },
    { q: '¿Cuánto cuesta el autobús 434?', a: 'El billete diario de los autobuses 434 y 435 cuesta 13,50 €, un 8 % menos online, y vale 24 horas. Si también vas en tren, el billete Train & Bus de CP (14 € el día) incluye la Línea de Sintra y los dos autobuses.' },
    { q: '¿La Lisboa Card incluye la Pena?', a: 'No. Da un 10 % de descuento en la entrada, y no sirve en los autobuses 434 y 435.' },
    { q: '¿Qué días cierra?', a: 'El 24, el 25 y el 31 de diciembre y el 1 de enero. Puede cerrar de forma puntual por actos de Estado, riesgo de incendio o condiciones meteorológicas extremas.' },
    { q: '¿Merece la pena ir con niebla?', a: 'Yo cambiaría el día. Con niebla se pierden buena parte de las vistas. Si tu entrada lo permite (las de la web oficial se pueden cambiar), pásala al día más despejado.' },
  ],
  'lisboa-en-navidad': [
    { q: '¿Hasta cuándo están las luces de Navidad de Lisboa en 2026?', a: 'Hasta el 6 de enero de 2027. La Câmara Municipal fijó la inauguración para el domingo 29 de noviembre de 2026 en la Praça do Comércio. En 2025 se encendían a las 17:30. No hemos podido confirmar la hora de encendido de 2026.' },
    { q: '¿Cuándo es el mercado de Navidad del Rossio en 2026?', a: 'Del 15 de noviembre al 21 de diciembre de 2026, según la organización (ADBP). Abre de 10:00 a 22:00 de domingo a jueves y hasta las 23:00 viernes, sábados y vísperas de festivo.' },
    { q: '¿Cuándo es Wonderland Lisboa 2026?', a: 'Del 27 de noviembre de 2026 al 3 de enero de 2027. Entrar al recinto es gratis.' },
    { q: '¿Qué está abierto en Lisboa el 25 de diciembre?', a: 'Poco de lo turístico: cierran el Castelo de São Jorge, los Jerónimos y la Torre de Belém. El Oceanário abre de 11:00 a 20:00. Las luces de la Baixa se pueden ver igual.' },
    { q: '¿Cómo es la Nochevieja en Lisboa?', a: 'Hay una fiesta gratuita en la Praça do Comércio con fuegos artificiales sobre el Tajo a medianoche. En 2025 la estación de metro Terreiro do Paço cerró a las 17:00 del día 31, así que conviene llegar andando desde Baixa-Chiado o Rossio.' },
    { q: '¿Hace frío en Lisboa en diciembre?', a: 'Poco: la máxima media es de unos 15 °C y la mínima de unos 9 °C. Lo que hace falta es ropa para la lluvia, porque llueve una media de 10 días al mes.' },
  ],
  'obidos-vila-natal': [
    { q: "¿Cuándo es Óbidos Vila Natal 2026?", a: "Del 27 de noviembre de 2026 al 3 de enero de 2027. Consulta en la tabla de esta guía el horario de tu día." },
    { q: "¿Cuánto cuesta la entrada?", a: "En 2026, 12 € la general, 8 € de 3 a 11 años y 11 € estudiantes y mayores de 65. La familia de 2 adultos y 2 niños cuesta 36 €. Las entradas se compran por sesión en la web oficial o en BOL. Entrar al pueblo de Óbidos es gratis." },
    { q: "¿Cómo voy de Lisboa a Óbidos sin coche?", a: "En el autobús Rápida Verde de Rodoviária do Oeste, desde Campo Grande. Tarda 1 hora y el billete sencillo cuesta 9,45 €. El último de vuelta sale de Óbidos a las 21:45." },
    { q: "¿Puedo ir en tren?", a: "Se puede, pero no compensa: desde marzo de 2026 el tramo entre Meleças y Caldas da Rainha se hace en autobús de sustitución de CP, que tarda unas 2 horas y 10 minutos solo desde Meleças." },
    { q: "¿Abre el 24, el 25, el 31 y el 1?", a: "El 24 y el 31 abre de 10:00 a 17:00. El 25 de diciembre y el 1 de enero está cerrado." },
    { q: "¿Vale la pena sin niños?", a: "El recinto está pensado para niños. Sin ellos, pasear por el pueblo, subir a la muralla y tomar una ginja ya justifica el viaje, y es gratis." },
  ],
  'nochevieja-lisboa': [
    { q: "¿Dónde se celebra la Nochevieja en Lisboa?", a: "En la Praça do Comércio (Terreiro do Paço), con entrada libre. El 31 de diciembre de 2026 hay música desde las 21:30, drones a las 23:55 y fuegos a medianoche. El DJ Mizzy Miles empieza a las 00:10." },
    { q: "¿Hay que pagar o reservar para entrar?", a: "No. En 2025 el recinto abrió a las 19:30 con registro en los accesos y no se podía entrar con botellas de vidrio." },
    { q: "¿Hasta qué hora funciona el metro en Nochevieja?", a: "En 2025, hasta la 01:00, y la estación Terreiro do Paço cerró a las 17:00. Para volver más tarde, CP puso trenes especiales de madrugada a Sintra y a Cascais, y Carris reforzó la red de madrugada." },
    { q: "¿Se puede comprar alcohol para beber en la calle?", a: "Desde el 15 de febrero de 2026, los comercios de Lisboa no pueden venderlo para tomar fuera a partir de medianoche los viernes, sábados y vísperas de festivo, como el 31 de diciembre, ni a partir de las 23:00 el resto de días. Dentro de bares y restaurantes, y en terraza sentado, sí." },
    { q: "¿Dónde más se ven fuegos artificiales?", a: "En 2025 Almada hizo una fiesta gratuita con fuegos en Cacilhas, al otro lado del río, y Cascais lanzó fuegos en siete puntos de su costa." },
    { q: "¿Qué abre el 1 de enero en Lisboa?", a: "Poco de lo turístico. Cierran el Castelo, los Jerónimos, la Torre de Belém, la Gulbenkian y el MAAT. El Oceanário abre, con horario especial." },
  ],
  'lisboa-en-enero': [
    { q: "¿Qué tiempo hace en Lisboa en enero?", a: "Fresco y con lluvia, pero sin frío de verdad. Según el IPMA, la máxima media es de 15,1 °C y la mínima de 8,6 °C, y llueve una media de 10 días al mes." },
    { q: "¿A qué hora anochece en enero?", a: "El 1 de enero el sol se pone a las 17:25 y el 31 a las 17:56. Amanece hacia las 7:50." },
    { q: "¿Qué está cerrado el 1 de enero?", a: "Casi todos los monumentos: el Castelo, los Jerónimos, la Torre de Belém, la Gulbenkian, el MAAT y la Pena. El Oceanário abre de 11:00 a 20:00." },
    { q: "¿El 6 de enero es festivo en Lisboa?", a: "No. El 6 de enero de 2027 cae en miércoles. Comprueba si el lugar que quieres visitar cierra ese día de la semana." },
    { q: "¿Siguen las luces de Navidad en enero?", a: "Sí, hasta el 6 de enero de 2027. Wonderland Lisboa cierra antes, el 3 de enero." },
    { q: "¿Qué cierra los lunes?", a: "Los Jerónimos y la Torre de Belém cierran todos los lunes. El Castelo de São Jorge y el Oceanário abren todos los días." },
  ],
  'quinta-da-regaleira-entradas': [
    { q: '¿Cuánto cuesta la entrada a la Quinta da Regaleira?', a: 'Desde enero de 2026, y sin cambios anunciados para 2027, 20 € los adultos de 18 a 64 años y 15 € de 6 a 17 años y mayores de 65. Los menores de 6 no pagan. La familia de 2 adultos y 2 jóvenes cuesta 60 €.' },
    { q: '¿Dónde se compra la entrada oficial?', a: 'En la taquilla online oficial, regaleira.byblueticket.pt, o en la taquilla de la quinta. La Fundação Cultursintra dice que su taquilla online es la única plataforma autorizada y que no responde por entradas compradas en otras webs.' },
    { q: '¿Qué pasa si llego tarde a mi franja?', a: 'Tienes como mucho una hora de margen sobre la hora de la entrada. Una vez dentro, puedes quedarte hasta el cierre.' },
    { q: '¿Se puede cambiar la fecha?', a: 'Si la compraste en la web oficial, sí, con al menos 48 horas de antelación. No hay devoluciones salvo cierre no previsto de la quinta.' },
    { q: '¿Qué días cierra?', a: 'El 1 de enero y el 24, el 25 y el 31 de diciembre.' },
    { q: '¿Cómo llego desde la estación de Sintra?', a: 'En el autobús 435, que va a la Regaleira, Seteais y Monserrate, o andando desde el centro histórico. El billete diario de los autobuses 434 y 435 cuesta 13,50 €.' },
    { q: '¿Los menores entran gratis en 2027, como en la Pena?', a: 'No. Esa medida es de Parques de Sintra, y la Regaleira la gestiona otra entidad, la Fundação Cultursintra. Aquí, de 6 a 17 años pagan 15 €; los menores de 6 no pagan.' },
    { q: '¿Está abierto el acuario?', a: 'En octubre de 2026 la web oficial avisaba de que estaba cerrado por obras de conservación. El 18 de diciembre ese aviso ya no aparece, pero tampoco hay anuncio de reapertura. Pregunta en la taquilla.' },
  ],
  'monasterio-jeronimos-entradas': [
    { q: '¿Cuánto cuesta entrar en los Jerónimos?', a: 'El claustro cuesta 18 € (9 € para mayores de 65 y jóvenes de 13 a 24 años). Los menores de 12 entran gratis. La iglesia es gratuita para todo el mundo.' },
    { q: '¿Es gratis los domingos?', a: 'No. Esa norma desapareció. Los residentes en Portugal tienen 52 días gratis al año, a elegir, sacando el billete en la taquilla. Para turistas solo es gratis el 18 de abril, el 18 de mayo y las Jornadas Europeas del Patrimonio.' },
    { q: '¿Hay que reservar?', a: 'Es lo recomendable. La entrada va con franja horaria, y se agota a menudo: muchas veces ya no quedan para el mismo día.' },
    { q: '¿Abre los lunes?', a: 'No. Cierra todos los lunes, igual que la Torre de Belém.' },
    { q: '¿Se puede entrar solo a la iglesia?', a: 'Sí, sin billete, de martes a sábado de 10:30 a 17:00 y los domingos de 14:00 a 17:00.' },
    { q: '¿Existe una entrada sin colas?', a: 'No. Con el billete comprado te ahorras la taquilla, pero la cola de entrada es para todos.' },
    { q: '¿Está incluido en la Lisboa Card?', a: 'Sí, pero tienes que reservar franja con el número de la tarjeta una vez la hayas recogido, y los cupos son limitados.' },
    { q: '¿Cuánto tiempo hace falta?', a: 'Una hora para el claustro y otros 20 o 30 minutos para la iglesia, más la espera.' },
    { q: '¿Cómo llego desde el centro?', a: 'Lo más cómodo es el tren de la línea de Cascais desde Cais do Sodré hasta Belém: 8 minutos, un tren cada 20 minutos durante el día y 1,50 € el billete sencillo. Desde la estación son unos 10 minutos a pie. También llegan el tranvía 15E y los autobuses 728 y 729.' },
  ],
  'tarjeta-navegante-lisboa': [
    { q: '¿Cuánto cuesta la tarjeta Navegante en Lisboa?', a: 'La Navegante ocasional cuesta 0,50 € y sirve para recargar durante un año. Los viajes se pagan aparte: 1,72 € con zapping o 1,90 € con billete sencillo Carris/Metro, o 7,25 € por el billete de 24 horas.' },
    { q: '¿Qué es el zapping?', a: 'Es saldo que cargas en la Navegante, desde 3 € hasta un máximo de 40 €. Cada viaje cuesta 1,72 € en Metro o Carris y 2,05 € en los trenes de CP. En la red regular de Carris puedes cambiar de autobús o tranvía durante una hora con un solo cobro. Valida en cada vehículo. Si cambias de operador, se cobra otro viaje.' },
    { q: '¿Puedo usar la misma Navegante para dos personas?', a: 'No. La tarjeta es individual: cada persona necesita la suya, aunque la tarjeta tenga cargados varios viajes.' },
    { q: '¿Puedo tener zapping y un billete de 24 horas en la misma tarjeta?', a: 'No a la vez. La Navegante ocasional solo admite un tipo de título cada vez, así que primero tienes que gastar lo que tengas cargado. Si quieres combinar, compra una segunda tarjeta.' },
    { q: '¿La Navegante sirve para el tren a Sintra y Cascais?', a: 'Sí. Puedes cargar zapping (2,05 € por trayecto en CP) o el billete de 24 horas Carris/Metro/CP (11,40 €). El autobús 434 de Sintra no está incluido.' },
    { q: '¿Sirve la Navegante en el tranvía 28 y en los elevadores?', a: 'Sí, en todo lo que opera Carris: tranvías, autobuses y elevadores. Con el billete de 24 horas Carris/Metro también entran. Comprueba antes qué elevadores están funcionando, porque varios están cerrados desde 2025.' },
  ],
};

/**
 * Texto alternativo específico de la foto de portada.
 *
 * Vive aparte del objeto `articles` a propósito: si se guardara como
 * `imageAlt` cambiaría también el `og:image:alt`, y esta fase no toca metadata.
 */
const heroAlt: Record<string, string> = {
  'arquitectura-manuelina-lisboa': 'Dos pisos de arcos de piedra labrada alrededor del patio del monasterio de los Jerónimos',
  'azulejos-portugueses-historia': 'Panel de azulejos portugueses que representa el Terreiro do Paço histórico de Lisboa',
  'mejores-miradores-lisboa':
    'Vista de Alfama desde Portas do Sol, con los tejados de Lisboa y el río Tajo al fondo',
  'como-moverse-por-lisboa':
    'Tranvía articulado moderno de la línea 15E de Carris, con destino Praça da Figueira, circulando por una calle estrecha de Lisboa',
  'barrios-imprescindibles':
    'Escalinata empedrada de la Rua da Adiça, en Alfama, con casas encaladas, azulejos junto a las puertas y macetas en la calle',
};

/**
 * Fotos por sección, indexadas por el id del encabezado.
 *
 * Solo se incluyen los miradores cuya fotografía se ha verificado
 * visualmente. Los que no tienen foto se quedan sin ella: no se rellena con
 * imágenes genéricas ni se describe un lugar que no aparece en la imagen.
 */
const sectionPhotos: Record<string, Record<string, SectionPhoto>> = {
  'pesebres-lisboa': {
    'el-pesebre-de-la-basilica-da-estrela': {
      src: '/images/commons/presepio-estrela-cenas-populares-wikimedia.webp',
      alt: 'Figuras de gente corriente en el pesebre de la Basílica da Estrela, sobre un paisaje de corcho',
    },
  },
  'dulces-navidad-portugal': {
    'los-dulces-de-navidad-uno-a-uno': {
      src: '/images/commons/rabanadas-natal-wikimedia.webp',
      alt: 'Plato de rabanadas cubiertas de azúcar y canela en una mesa de Navidad portuguesa',
    },
    'donde-probarlos-en-lisboa': {
      src: '/images/commons/filhos-wikimedia.webp',
      alt: 'Filhós espolvoreadas con azúcar y canela',
      position: '50% 40%',
    },
  },
  'estacion-oriente-lisboa': {
    'la-arquitectura-de-santiago-calatrava': {
      src: '/images/lisboa-originales/estacion-oriente-lisboa/estacion-oriente-lisboa-cubierta-calatrava-detalle.jpg',
      alt: 'Detalle de la estructura de vidrio y acero diseñada por Santiago Calatrava en la estación de Oriente',
      position: '50% 45%',
    },
  },
  'estacion-olaias-lisboa': {
    'que-tiene-de-especial-la-estacion-de-olaias': {
      src: '/images/lisboa-originales/estacion-olaias-lisboa/estacion-olaias-lisboa-anden-columnas.jpg',
      alt: 'Andén de la estación de Olaias con su columnata monumental y paneles de colores',
    },
    'arquitectura-y-arte-quien-hizo-que': {
      src: '/images/lisboa-originales/estacion-olaias-lisboa/estacion-olaias-lisboa-techo-arte.jpg',
      alt: 'Detalle del techo artístico y la iluminación de la estación de Olaias en Lisboa',
    },
  },
  'mejores-miradores-lisboa': {
    '3-mirador-das-portas-do-sol-el-vecino-relajado': {
      src: '/images/actividades/portas-do-sol-alfama.webp',
      alt: 'Tejados de Alfama con la cúpula del Panteão Nacional y el río Tajo al fondo, vistos desde una zona elevada de Lisboa',
    },
    '5-elevador-de-santa-justa-ingenieria-y-panoramicas-a-partes-iguales': {
      src: '/images/actividades/elevador-santa-justa-lisboa.webp',
      alt: 'Elevador de Santa Justa y tejados de la Baixa de Lisboa',
    },
    '6-castelo-de-sao-jorge-la-vista-que-lo-abarca-todo': {
      src: '/images/actividades/castelo-sao-jorge-lisboa.webp',
      alt: 'Murallas y torres del Castelo de São Jorge sobre Lisboa',
    },
    '10-teleferico-del-parque-das-nacoes-la-lisboa-del-siglo-xxi': {
      src: '/images/parque-nacoes-torres-atardecer.jpg',
      alt: 'Torres São Gabriel y São Rafael sobre el frente ribereño del Parque das Nações, en Lisboa',
      position: '50% 32%',
    },
  },
};

const MESES_ABREVIADOS: Record<string, string> = {
  ene: '01', feb: '02', mar: '03', abr: '04', may: '05', jun: '06',
  jul: '07', ago: '08', sep: '09', set: '09', oct: '10', nov: '11', dic: '12',
};

/**
 * Convierte la fecha visible del artículo ("14 Mar 2026") a ISO 8601.
 *
 * El campo `fecha` se escribe en castellano porque es lo que se pinta bajo el
 * titular, pero schema.org exige `2026-03-14` y Google no sabe leer la otra
 * forma. Se traduce solo para el JSON-LD; el texto visible no se toca.
 *
 * Si el formato no encaja devuelve `undefined`, para omitir la propiedad en
 * lugar de publicar una fecha inventada.
 */
function toIsoDate(fecha: string): string | undefined {
  const m = fecha.trim().match(/^(\d{1,2})\s+([A-Za-zÁÉÍÓÚáéíóú]+)\s+(\d{4})$/);
  if (!m) return undefined;
  const mes = MESES_ABREVIADOS[m[2].slice(0, 3).toLowerCase()];
  if (!mes) return undefined;
  return `${m[3]}-${mes}-${m[1].padStart(2, '0')}`;
}

function toAbsoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith('http')) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl}`;
}

/**
 * Título para buscadores cuando el artículo no define el suyo.
 *
 * Antes añadía " 2026 | Guía local" a cada título, y la plantilla del layout
 * añade además " | Estaba en Lisboa". Eran 37 caracteres de relleno fijo que
 * dejaban 43 de los 48 artículos por encima del corte de Google, de modo que
 * lo que se truncaba era el tema del artículo y lo que sobrevivía, la
 * coletilla.
 *
 * No se recorta aquí a propósito. Un título que llega al buscador con puntos
 * suspensivos se lee como algo a medio hacer; Google ya corta por ancho real
 * y lo hace mejor. Lo que sí se quita es el relleno, que no aportaba nada.
 *
 * El año tampoco se añade solo: los artículos que de verdad van de un año lo
 * llevan en su propio título, y ponérselo al resto envejece el contenido.
 */
const BRAND_SUFFIX = ' | Estaba en Lisboa';
const MAX_TITLE_LENGTH = 60;
/** Páginas con experimento en curso (brain/05-EXPERIMENTS.md): su título no se toca. */
const TITLE_FROZEN_SLUGS = new Set(['donde-tomar-cafe-lisboa', 'donde-comer-barato-lisboa']);

/**
 * El layout añade « | Estaba en Lisboa» a todos los títulos. Cuando con la
 * marca el título pasa de 60 caracteres, Google lo corta y se pierde justo
 * el final, que es donde va lo que la página resuelve. En ese caso se
 * publica sin la marca.
 */
function getDocumentTitle(slug: string, seoTitle: string): Metadata['title'] {
  if (TITLE_FROZEN_SLUGS.has(slug)) return seoTitle;
  return `${seoTitle}${BRAND_SUFFIX}`.length > MAX_TITLE_LENGTH ? { absolute: seoTitle } : seoTitle;
}

function getSeoTitle(title: string) {
  const hasLisboa = title.toLowerCase().includes('lisboa');
  return hasLisboa ? title : `${title} en Lisboa`;
}

/**
 * Descripción para buscadores cuando el artículo no define la suya.
 *
 * Añadía una frase fija de 78 caracteres a cada descripción, idéntica en todo
 * el blog, que dejaba a la mayoría por encima de 200 caracteres.
 *
 * Aquí sí se recorta, pero por final de frase: una descripción cortada a mitad
 * de palabra queda peor que una más corta pero entera. Si ninguna frase cabe,
 * se deja tal cual y que corte el buscador.
 */
function getSeoDescription(description: string) {
  if (description.length <= 160) return description;
  const corte = description.slice(0, 160);
  const fin = Math.max(corte.lastIndexOf('. '), corte.lastIndexOf('? '), corte.lastIndexOf('! '));
  return fin > 80 ? description.slice(0, fin + 1) : description;
}

function resolveBlogImage(slug: string, image?: string) {
  const mapped = blogImageMap[slug];
  const candidate = editorialPhoto(slug, mapped || image);
  if (!candidate) return null;
  if (candidate.startsWith('http')) {
    return null;
  }
  return candidate;
}


/**
 * Resuelve en el servidor los bloques de reserva de un artículo
 * (`blog-booking-placements.ts`). Un bloque sin producto, sin enlace o sin
 * ref de GuruWalk configurado simplemente no se pinta.
 *
 * Medición por artículo:
 *   - GuruWalk: `utm_campaign` = campaña de la ruta, `utm_content` = blog-<slug>-…
 *   - Tiqets:   `tq_campaign` = web_blog_<slug> (etiqueta propia; `partner` intacto).
 *   - GetYourGuide: el enlace corto se usa tal cual (lleva su campaña dentro);
 *     el desglose por artículo queda en el evento `affiliate_click` de GA4.
 */
function resolveArticleBookings(slug: string): ResolvedBookingBlock[] {
  return resolveBookingBlocks(slug, BLOG_BOOKING_PLACEMENTS[slug] ?? [], 'blog');
}

function getArticle(slug: string): Article | null {
  return articles[slug] ?? (blogPosts.some((post) => post.id === slug) ? EDITORIAL_DRAFTS[slug]?.article : undefined) ?? null;
}

const articleExtras: Record<string, ArticleExtras> = {
  'time-out-market-lisboa': {
    comoLlegar: 'Está en el Mercado da Ribeira, Avenida 24 de Julho, frente al intercambiador de Cais do Sodré. Se llega en metro, tren, bus, barco o a pie desde Chiado.',
    mejorHora: 'Fuera de las horas habituales de comida y cena es más fácil encontrar mesa. Los fines de semana conviene evitar llegar justo en el pico.',
  },
  'estacion-oriente-lisboa': {
    comoLlegar: 'Metro de Lisboa, Línea Roja, estación Oriente. El intercambiador reúne metro, trenes y terminal de autobuses junto al Parque das Nações.',
    mejorHora: 'Si quieres mirar la arquitectura sin ir con una conexión pendiente, encájala a media mañana o en una tarde de paseo por el Parque das Nações.',
  },
  'estacion-olaias-lisboa': {
    comoLlegar: 'Metro de Lisboa, Línea Roja. Olaias está entre Alameda y Bela Vista; la dirección oficial es Avenida Engenheiro Arantes e Oliveira.',
    mejorHora: 'A media mañana o a primera hora de la tarde suele ser más fácil mirar y fotografiar sin coincidir con los principales desplazamientos laborales.',
  },
  'barrios-imprescindibles': {
    comoLlegar: 'Arranca en Baixa-Chiado (metro) y conecta con Alfama por tranvía 28/12. Belém se alcanza con tranvía 15 desde Cais do Sodré.',
    mejorHora: 'Mañanas para Baixa/Belém y tardes-noches para Alfama y Bairro Alto.',
  },
  'evitar-turistadas-lisboa': {
    comoLlegar: 'Muévete en metro y a pie. Evita tours exprés y tuk-tuks en zonas saturadas.',
    mejorHora: 'Visita lo más popular antes de las 10:00 o después de las 17:00.',
  },
  'pasteles-de-belem': {
    comoLlegar: 'Tranvía 15E desde Cais do Sodré o tren a Belém. La pastelería está a 5 min de la estación.',
    mejorHora: 'Antes de las 9:30 o a partir de las 17:00 para evitar colas largas.',
  },
  'mejor-epoca-visitar-lisboa': {
    comoLlegar: 'Vuelos directos a LIS desde España; del aeropuerto al centro en metro (línea roja).',
    mejorHora: 'En verano, paseos temprano o al atardecer para evitar calor y multitudes.',
  },
  'que-ver-cascais-desde-lisboa': {
    comoLlegar: 'Línea de Cascais desde Cais do Sodré. CP mantiene trenes con normalidad fuera de las franjas de obra, y usa autobús de sustitución entre Caxias y Cascais durante interrupciones totales; comprueba el horario del día si vuelves por la noche.',
    mejorHora: 'Sal temprano para ver el centro y la costa sin prisas, sobre todo en verano.',
  },
  'playas-cerca-lisboa': {
    comoLlegar: 'Cascais en tren, Caparica en bus y Arrábida en coche. Todas están a menos de 1 hora.',
    mejorHora: 'Llega antes de las 10:30 en verano para evitar parking lleno.',
  },
  'donde-escuchar-fado-autentico': {
    comoLlegar: 'Alfama y Bairro Alto se alcanzan con metro a Baixa-Chiado y luego caminando.',
    mejorHora: 'Entre 20:00 y 22:30. Jueves a sábado hay más ambiente.',
  },
  'presupuesto-viajar-lisboa': {
    comoLlegar: 'Calcula por separado el traslado desde el aeropuerto y los trayectos urbanos; la guía de movilidad compara Metro, zapping y títulos de 24 horas.',
    mejorHora: 'Haz el presupuesto cuando ya tengas fechas: el alojamiento cambia mucho más que las tarifas oficiales de transporte.',
  },
  'mejores-mercados-lisboa': {
    comoLlegar: 'Time Out Market en Cais do Sodré, Feira da Ladra en Santa Apolónia, Arroios con metro.',
    mejorHora: 'Primera hora para mejor producto y menos gente.',
  },
  'miradores-atardecer-lisboa': {
    comoLlegar: 'Para Graça usa el tranvía 28/12 o el bus 734. Portas do Sol queda cerca de Alfama.',
    mejorHora: '30-45 minutos antes del atardecer para reservar buen sitio.',
  },
  'que-comprar-lisboa-souvenirs': {
    comoLlegar: 'Feira da Ladra está cerca de Santa Apolónia (metro). Chiado es accesible desde Baixa.',
    mejorHora: 'Martes o sábado por la mañana para Feira da Ladra.',
  },
  'viajar-ninos-lisboa': {
    comoLlegar: 'El Oceanário está en Parque das Nações (metro línea roja). El resto se hace caminando o tranvía.',
    mejorHora: 'Mañanas para el Oceanário y tardes para parques; evita 13:00-16:00 en verano.',
  },
  'excursiones-desde-lisboa': {
    comoLlegar: 'Trenes desde Rossio (Sintra) o Cais do Sodré (Cascais). Bus a Óbidos desde Campo Grande (Rápida Verde); a Nazaré, desde Sete Rios.',
    mejorHora: 'Salidas entre 8:00 y 9:00 para aprovechar el día completo.',
  },
};

// Generar rutas estáticas para todos los posts del blog
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    return {
      title: 'Artículo no encontrado | Blog Lisboa',
    };
  }

  const seoTitle = article.seoTitle ?? getSeoTitle(article.titulo);
  const seoDescription = article.metaDescription ?? getSeoDescription(article.descripcion);
  const image = resolveBlogImage(slug, localImages[slug] || article.imagen);
  // Una portada descartada por edición no debe reaparecer al compartir el enlace.
  const socialImage = toAbsoluteUrl(image || '/og-default.jpg');
  const publishedDate = toIsoDate(article.fecha);
  const keywords = article.categoria === 'Portugal'
    ? ['portugal', 'viajar a portugal', 'guia portugal', article.categoria.toLowerCase(), slug.replace(/-/g, ' ')]
    : ['lisboa', 'blog lisboa', article.categoria.toLowerCase(), slug.replace(/-/g, ' ')];
  /*
   * Un artículo que no está en `blogPosts` no aparece en el listado ni en el
   * sitemap ni se prerenderiza: es un borrador, aunque su URL responda. Se
   * marca noindex para que no compita en buscadores con el artículo publicado
   * que cubre el mismo tema. Publicarlo es añadirlo a `blogPosts`.
   */
  const publicado = blogPosts.some((post) => post.id === slug);
  return {
    title: getDocumentTitle(slug, seoTitle),
    description: seoDescription,
    keywords,
    authors: [{ name: AUTHOR_NAME, url: AUTHOR_PROFILE_URL }],
    ...(publicado ? {} : { robots: { index: false, follow: true } }),
    alternates: {
      canonical: `${SITE_URL}/blog/${slug}`,
      languages: languageAlternates(`/blog/${slug}`),
    },
    openGraph: {
      type: 'article',
      title: seoTitle,
      description: seoDescription,
      url: `${SITE_URL}/blog/${slug}`,
      ...(publishedDate ? { publishedTime: publishedDate } : {}),
      ...(article.dateModified ? { modifiedTime: article.dateModified } : {}),
      authors: [AUTHOR_PROFILE_URL],
      section: article.categoria,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: image ? (article.imageAlt ?? article.titulo) : 'Estaba en Lisboa',
        },
      ],
    },
    /*
     * Sin este bloque, cada artículo heredaba el `twitter:title` y el
     * `twitter:description` del layout raíz, que hablan del sitio entero. Al
     * compartir un artículo salía una tarjeta genérica mientras Open Graph
     * mostraba el titular correcto.
     *
     * `card` e `images` se repiten a propósito: Next.js no fusiona el objeto
     * `twitter` con el del layout, lo sustituye entero, así que declarar sólo
     * título y descripción dejaría los artículos sin `summary_large_image` y
     * sin imagen. La imagen es la misma que ya usa Open Graph aquí arriba.
     */
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [socialImage],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const heroImage = resolveBlogImage(slug, localImages[slug] || article.imagen);
  const visualHeroImage = articleHeroImages[slug] ?? heroImage;
  const seoTitle = article.seoTitle ?? getSeoTitle(article.titulo);
  const seoDescription = article.metaDescription ?? getSeoDescription(article.descripcion);
  const extras = articleExtras[slug];
  const editorial = EDITORIAL_DRAFTS[slug]?.essentials ?? EDITORIAL_PILOT[slug] ?? EDITORIAL_TRANSPORT[slug] ?? EDITORIAL_NEIGHBORHOODS[slug] ?? EDITORIAL_FOOD[slug] ?? EDITORIAL_ATTRACTIONS[slug] ?? EDITORIAL_ITINERARIES[slug] ?? EDITORIAL_CULTURE[slug];
  const baseHeadings = article.contenido
    .filter((bloque) => bloque.tipo === 'subtitulo' && bloque.texto)
    .map((bloque) => ({
      title: bloque.texto as string,
      id: slugify(bloque.texto as string),
    }));
  const extraHeadings = [
    ...(extras?.comoLlegar ? [{ title: 'Cómo llegar', id: 'como-llegar' }] : []),
    ...(extras?.mejorHora ? [{ title: 'Mejor hora para ir', id: 'mejor-hora' }] : []),
  ];
  const orderedHeadings = editorial?.prioritizeHeading
    ? [...baseHeadings.filter((heading) => heading.title === editorial.prioritizeHeading), ...baseHeadings.filter((heading) => heading.title !== editorial.prioritizeHeading)]
    : baseHeadings;
  const headings = [...extraHeadings, ...orderedHeadings];

  // «Lo esencial» solo con un resumen propio del artículo (`resumen`). Antes
  // copiaba los tres primeros puntos de la primera lista, que se volvían a
  // leer enteros justo debajo: el lector veía lo mismo dos veces en la
  // primera pantalla. Sin resumen propio, la entradilla ya hace de respuesta
  // rápida y la caja no se pinta.
  const takeaways = article.resumen ?? [];
  const linkedArticleIds = (article.links ?? []).flatMap((link) => {
    const match = link.href.match(/^\/blog\/([^/#?]+)/);
    return match ? [match[1]] : [];
  });
  const relatedIds = BLOG_RELATED_POST_IDS[slug] ?? linkedArticleIds;
  const relatedPosts = [
    ...relatedIds,
    ...blogPosts
      .filter((post) => post.id !== slug && post.categoria === article.categoria)
      .map((post) => post.id),
  ]
    .filter((postId, index, ids) => postId !== slug && ids.indexOf(postId) === index)
    .flatMap((postId) => {
      const post = BLOG_POST_BY_ID.get(postId);
      return post ? [post] : [];
    })
    .slice(0, 3);
  // Related and the body already expose some declared links; restore only the rest.
  const renderedDestinations = new Set([
    `/blog/${slug}`,
    ...relatedPosts.map((post) => `/blog/${post.id}`),
    ...article.contenido.flatMap((block) =>
      block.tipo === 'enlace' && block.href ? [block.href] : [],
    ),
  ]);
  const editorialLinks = (article.links ?? []).filter((link) => {
    if (renderedDestinations.has(link.href)) return false;
    renderedDestinations.add(link.href);
    return true;
  });
  const faqs = AUDITED_ARTICLE_FAQS[slug] ?? [];
  /*
   * Stay22 (LinkSwap) solo en los artículos con intención de alojamiento, que
   * son los que llevan un bloque de alojamiento por barrio (D-080). En el
   * resto no hay nada que convertir y el script sólo añadía peso.
   */
  const loadStay22 = (BLOG_BOOKING_PLACEMENTS[slug] ?? []).some(
    (placement) => placement.offer.type === 'stay22-barrios',
  );
  const showNewsletter = articleHasNewsletter(slug);
  // Las nueve guías revisadas comparten la plantilla de lectura.
  const isManuelino = slug === 'arquitectura-manuelina-lisboa';
  const isNavegante = slug === 'tarjeta-navegante-lisboa';
  const lecturaRevisada = [
    'metro-lisboa-guia',
    'como-moverse-por-lisboa',
    'aeropuerto-lisboa-al-centro',
    'lisboa-card-vale-la-pena',
    'tram-28-historia-guia',
    'lisboa-en-navidad',
    'nochevieja-lisboa',
  ].includes(slug);
  const isEditorialV2 = EDITORIAL_V2_SLUGS.has(slug);
  const heroImageAlt = heroAlt[slug] ?? article.imageAlt ?? article.titulo;
  const photos = EDITORIAL_DRAFTS[slug]?.fotos ?? sectionPhotos[slug] ?? {};

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}/blog/${slug}#article`,
    headline: seoTitle,
    description: seoDescription,
    ...(toIsoDate(article.fecha) ? { datePublished: toIsoDate(article.fecha) } : {}),
    ...(article.dateModified ? { dateModified: article.dateModified } : {}),
    author: {
      '@type': 'Person',
      '@id': AUTHOR_ID,
      name: AUTHOR_NAME,
      url: AUTHOR_PROFILE_URL,
    },
    ...(heroImage ? { image: {
      '@type': 'ImageObject',
      url: toAbsoluteUrl(heroImage),
    } } : {}),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': toAbsoluteUrl(`/blog/${slug}`),
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Estaba en Lisboa',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
        width: 1200,
        height: 500,
      },
    },
    inLanguage: 'es-ES',
    articleSection: article.categoria,
    isAccessibleForFree: true,
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };

  // Las preguntas visibles, también como datos estructurados.
  const faqLd = faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: article.titulo, item: `${SITE_URL}/blog/${slug}` },
    ],
  };

  return (
    <main
      id="main-content"
      className={clsx('article-page bg-background-light', isEditorialV2 && 'article-v2', styles.entrada, (isManuelino || isNavegante || lecturaRevisada) && styles.lectura, isManuelino && styles.claustro)}
    >
      <ArticleHero
        article={article}
        authorName={AUTHOR_NAME}
        heroImage={visualHeroImage}
        heroImageAlt={heroImageAlt}
        caption={isManuelino ? 'Claustro del monasterio de los Jerónimos, Belém.' : isNavegante ? 'Tranvía 15E de Carris, Lisboa.' : undefined}
        isEditorialV2={isEditorialV2}
        editorialPilot={Boolean(editorial)}
      />

      {/* Layout principal: contenido + sidebar */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-[1fr,320px] gap-10">
          <ArticleBody
            article={article}
            extras={extras}
            faqs={faqs}
            isEditorialV2={isEditorialV2}
            photos={photos}
            seoDescription={seoDescription}
            takeaways={takeaways}
            editorial={editorial}
            bookings={resolveArticleBookings(slug)}
            newsletterSlug={showNewsletter ? slug : undefined}
          />

          <ArticleToc headings={headings} />
        </div>

        <ArticleRelated posts={relatedPosts} />
        <ArticleEditorialLinks links={editorialLinks} />

        {/* La newsletter va una sola vez, dentro del cuerpo (ArticleBody). */}
        <div className="article-compact-ending max-w-2xl mx-auto mt-10">
          <ArticleFooter
            authorName={AUTHOR_NAME}
            beforeAuthor={
              article.fuentes && article.fuentes.length > 0 ? (
                <ArticleSources sources={article.fuentes} verifiedDate={article.fechaActualizacion?.startsWith('Verificado el ') ? article.dateModified : undefined} />
              ) : null
            }
          />
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      {loadStay22 && <Stay22Script />}
    </main>
  );
}

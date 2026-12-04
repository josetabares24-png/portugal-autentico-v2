import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArticleSources } from '@/components/blog/ArticleSources';
import { ArticleRelated } from '@/components/blog/ArticleRelated';
import { ArticleFooter } from '@/components/blog/ArticleFooter';
import { blogPosts } from '@/data/blog-posts';
import BelemHistoryMap from './BelemHistoryMap';
import s from './belem.module.css';

/*
 * Reportaje «Belém antes de 1940». PREVIEW: noindex y fuera del catálogo,
 * del sitemap y de los enlaces internos hasta que José lo apruebe (L-003).
 * Cada dato se ha contrastado en la fuente enlazada; lo que no se pudo
 * comprobar no aparece (ver brain/content/2026-12-04-BELEM-ANTES-DE-1940-PREVIEW.md).
 */

const SITE = 'https://estabaenlisboa.com';
const PATH = '/blog/belem-antes-de-1940';
const TITLE = 'Belém antes de 1940: el barrio derribado para la Exposición';
const H1 = 'Enfrente de los Pastéis de Belém había un barrio';
const DESCRIPTION =
  'Frente a los Pastéis de Belém había un mercado, calles y decenas de comercios. Qué se derribó en 1939 y cómo encontrarlo hoy con el plano de 1909.';
const PUBLISHED = '2026-12-04';
const OG = '/images/belem-1909/og-belem-antes-de-1940.jpg';

const OCCIDENTE = 'https://hemerotecadigital.cm-lisboa.pt/obras/ocidente/1882/N130/N130_master/N130.pdf';
const CATALOGUE = 'https://padraodosdescobrimentos.pt/wp-content/uploads/2020/01/FOLHA-DE-SALA-PT.pdf';
const FONSECA = 'https://repositorio.ulusiada.pt/bitstream/11067/276/1/mia_maria_fonseca_dissertacao.pdf';

const sources = [
  { label: 'O Occidente, n.º 130, 1 de agosto de 1882: el nuevo mercado de Belém (crónica y grabados)', href: `${OCCIDENTE}#page=3` },
  { label: 'Padrão dos Descobrimentos: «Belém: Demolir para Encenar», hoja de sala de la exposición (2020)', href: CATALOGUE },
  { label: 'Padrão dos Descobrimentos: el monumento efímero de 1940 y el de piedra de 1960', href: 'https://padraodosdescobrimentos.pt/padrao-dos-descobrimentos/' },
  { label: 'Maria Margarida Fonseca, «O Espaço Público como lugar de permanências múltiplas: Exposição do Mundo Português», Universidade Lusíada', href: FONSECA },
  { label: 'Neoépica: seguimiento arqueológico de la Rua Vieira Portuense, 2013', href: 'https://www.neoepica.pt/index.php/projetos/ano2013/item/791-rua-vieira-portuense-lisboa' },
  { label: 'Toponimia de Lisboa (Câmara Municipal): el Chão Salgado y la fuente de 1848', href: 'https://toponimialisboa.wordpress.com/2017/07/page/2/' },
  { label: 'O Comércio da Ajuda, 4 de enero de 1936: Écos de Belém y su director', href: 'https://hemerotecadigital.cm-lisboa.pt/Periodicos/OComerciodaAjuda/N110/N110_master/OComerciodaAjuda_A5_N110_04Jan1936.pdf' },
  { label: 'Cinemateca Portuguesa: «A Exposição do Mundo Português», F. Carneiro Mendes, 1940', href: 'https://www.cinemateca.pt/Cinemateca-Digital/Ficha.aspx?obraid=2950&type=Video' },
  { label: 'Câmara Municipal de Lisboa: cartografía histórica de Silva Pinto (1904–1911), servicio de teselas', href: 'https://tiles.arcgis.com/tiles/1dSrzEWVQn5kHHyK/arcgis/rest/services/CartografiaHistoricaSilvaPinto1911/MapServer' },
  { label: 'OpenStreetMap: derechos y licencia ODbL', href: 'https://www.openstreetmap.org/copyright' },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  alternates: { canonical: SITE + PATH },
  authors: [{ name: 'José Tabares', url: `${SITE}/sobre-nosotros` }],
  openGraph: {
    type: 'article',
    title: H1,
    description: DESCRIPTION,
    url: SITE + PATH,
    locale: 'es_ES',
    publishedTime: PUBLISHED,
    section: 'Historia',
    images: [{ url: SITE + OG, width: 1200, height: 630, alt: 'Grabado de 1882: el mercado de Belém visto desde el Tajo, con barcas amarradas al muelle' }],
  },
  twitter: { card: 'summary_large_image', title: H1, description: DESCRIPTION, images: [SITE + OG] },
};

const related = ['belem-barrio-guia', 'arquitectura-manuelina-lisboa', 'pasteles-de-belem'].flatMap((id) =>
  blogPosts.filter((post) => post.id === id),
);

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE + PATH}#article`,
    headline: H1,
    alternativeHeadline: TITLE,
    description: DESCRIPTION,
    image: { '@type': 'ImageObject', url: SITE + OG, width: 1200, height: 630 },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    inLanguage: 'es-ES',
    articleSection: 'Historia',
    isAccessibleForFree: true,
    mainEntityOfPage: { '@type': 'WebPage', '@id': SITE + PATH },
    author: { '@type': 'Person', '@id': `${SITE}/sobre-nosotros#jose-tabares`, name: 'José Tabares', url: `${SITE}/sobre-nosotros` },
    publisher: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Estaba en Lisboa', url: SITE },
    isPartOf: { '@id': `${SITE}/#website` },
    about: [
      { '@type': 'Place', name: 'Belém, Lisboa' },
      { '@type': 'Event', name: 'Exposição do Mundo Português', startDate: '1940-06-23', endDate: '1940-12-02', location: { '@type': 'Place', name: 'Belém, Lisboa' } },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: H1, item: SITE + PATH },
    ],
  },
];

export default function BelemAntesDe1940() {
  return (
    <main id="main-content" className={`article-page ${s.page}`}>
      <header className={s.header}>
        <nav aria-label="Ruta de navegación" className={s.breadcrumb}>
          <Link href="/">Inicio</Link>
          <span aria-hidden="true">›</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">›</span>
          <span>Historia</span>
        </nav>
        <p className={s.kicker}>Historia de Belém</p>
        <h1 className={s.title}>{H1}</h1>
        <p className={s.dek}>
          En 1939, para la Exposición del Mundo Portugués, se derribaron un mercado, calles enteras y decenas de comercios
          delante de los Jerónimos. Con el plano municipal de 1909 puedes encontrar dónde estaban.
        </p>
        <p className={s.byline}>
          <span>
            Por <strong>José Tabares</strong>
          </span>
          <time dateTime={PUBLISHED}>4 de diciembre de 2026</time>
          <span>9 min de lectura</span>
        </p>
      </header>

      <figure className={s.plate}>
        <Image
          src="/images/belem-1909/mercado-1882-exterior.webp"
          alt="Grabado de 1882: el mercado de Belém visto desde el río, con dos edificios de dos plantas, un tejado corrido sobre arcos, un muelle de piedra y barcas amarradas"
          width={830}
          height={438}
          priority
          sizes="(max-width: 900px) 100vw, 868px"
        />
        <figcaption className={s.caption}>
          <strong>El mercado de Belém visto desde el Tajo, en 1882.</strong> Hoy el agua más cercana queda a unos 190 metros.
          <span className={s.credit}>
            Dibujo del natural de Macedo y Christino, grabado por Alberto. <a href={`${OCCIDENTE}#page=4`}>O Occidente, 1 de agosto de 1882</a>.
            Dominio público. Digitalización: Hemeroteca Municipal de Lisboa.
          </span>
        </figcaption>
      </figure>

      <div className={s.body}>
        <p className={s.lead}>
          A principios de 1939, en Belém nadie preguntaba por las maravillas que prometía la Exposición del Mundo
          Portugués. Lo que querían saber era si la piqueta pararía antes de llegar a su puerta. Llamaban tanto al
          despacho de Cottinelli Telmo, el arquitecto jefe, que su secretario tenía la respuesta preparada: «¿El edificio
          está de este lado de los Pastéis de Belém o del otro? Si está de este lado, se queda».
        </p>
        <p>
          Sal hoy de los Pastéis con la caja en la mano y mira al otro lado de la Rua de Belém. El aparcamiento y el césped
          que tienes delante son el hueco que dejó aquella obra. Allí estaban la Rua da Cadeia, la Rua Paulo da Gama,
          varias travesías y, al fondo, el mercado del barrio.
        </p>

        <h2>Un mercado a la orilla del Tajo</h2>
        <p>
          El mercado se inauguró el 29 de junio de 1882, cuando Belém todavía era un municipio propio y no un barrio de
          Lisboa. Para levantarlo se expropiaron tres casas y se aprovechó el solar de la antigua cárcel. Hasta entonces,
          según contó <em>O Occidente</em> aquel verano, por la mañana se juntaban en un pequeño largo junto al muelle
          hombres y mujeres con verduras, fruta y aves, «y a esto se le llamaba pomposamente <em>a praça</em>».
        </p>
        <p>
          La crónica describe un edificio sobrio, construido sobre la orilla del río: cuarenta puestos que se abrían hacia
          dentro y hacia fuera, dos naves cubiertas, una para el pescado y otra para la fruta y la verdura, y unos
          tejadillos de zinc sostenidos por 106 columnas de hierro. Tenía su propio muelle hacia el Tajo y un depósito de agua salada, en
          un tanque de hierro, para lavar el pescado.
        </p>
      </div>

      <figure className={s.figureWide}>
        <Image
          src="/images/belem-1909/mercado-1882-interior.webp"
          alt="Grabado del interior del mercado: puestos de fruta y verdura bajo un tejado sostenido por columnas de hierro, vendedoras, cestas, un pavo y una farola"
          width={820}
          height={596}
          sizes="(max-width: 900px) 100vw, 868px"
        />
        <figcaption className={s.caption}>
          <strong>El interior en 1882:</strong> los puestos de fruta y verdura bajo los tejadillos de hierro.
          <span className={s.credit}>
            Macedo y Christino, grabado por Alberto. <a href={`${OCCIDENTE}#page=4`}>O Occidente, 1 de agosto de 1882</a>. Dominio público.
          </span>
        </figcaption>
      </figure>

      <div className={s.body}>
        <p>
          El río no se quedó mucho tiempo junto a sus muros. A finales del siglo XIX, el aterro de Belém le ganó terreno al
          Tajo, y en el plano municipal de 1909 entre el mercado y el agua ya hay una carretera, la vía del tren y una
          dársena con la misma forma que la actual Doca de Belém.
        </p>

        <h2>Lo que había delante del monasterio</h2>
        <p>
          En 1876, Ramalho Ortigão escribió que Belém tenía «enteramente el carácter de un barrio urbano». En 1939 lo
          seguía teniendo: casas de varias épocas, tiendas, servicios, asociaciones, los edificios con soportales de la
          Rua Vieira Portuense y, en un largo junto al monasterio, una fuente con delfines. Tenía hasta periódico propio,{' '}
          <em>Écos de Belém</em>, que dirigía João Bastos Nunes.
        </p>
        <p>
          El régimen presentó la zona como un terreno vacío, listo para la gran fiesta de los centenarios. En parte lo era:
          al sur quedaban explanadas sin construir desde el aterro. El núcleo antiguo, en cambio, tenía casas, tiendas y gente, y según la exposición «Belém:
          Demolir para Encenar», que el Padrão dos Descobrimentos dedicó al tema en 2020 con el historiador Pedro Rito
          Nobre como comisario, la mitad del barrio desapareció en una operación de la que quedan pocos papeles.
        </p>

        <h2>El «ciclón centenario»</h2>
        <p>
          Las obras empezaron el 15 de febrero de 1939 y los desalojos, ese mismo mes. A finales de 1938 ya se decía que
          caería toda la zona sur de la Rua de Belém, donde los vecinos contaban más de 70 comercios. A principios de 1939
          la lista estaba cerrada: las casas al oeste del Largo Frei Heitor Pinto, las últimas manzanas del lado sur de la
          Rua de Belém, dos tercios de la Rua Vieira Portuense, toda la Rua Paulo da Gama y las travesías da Cadeia, do
          Mendes, do Chafariz da Bola y da Refinação do Açúcar.
        </p>
        <p>
          El 10 de marzo, <em>Écos de Belém</em> recibía a los primeros comerciantes que volvían de negociar con la Câmara:
          «Los establecimientos van a cerrar, los edificios serán derribados y las indemnizaciones, como se sospechaba,
          irrisorias».
        </p>
        <p>
          Hay casos con nombre. El número 13 de la Travessa do Chafariz da Bola recibió el aviso con catorce días de
          margen. Su dueño, Julian Prado Rodriguez, preguntó a la Câmara cuánto le iban a pagar. El 2 de agosto, con la
          casa ya derribada, seguía esperando respuesta; el 21 cobró <span className={s.money}>7.941$36</span>, así se
          escribían los escudos, sin derecho a reclamar. El 6 de abril, a Graça Rabaça Loureiro le comunicaron que su
          zapatería, A Favorita de Belém, también caería, y que tenía poco tiempo para aceptar los{' '}
          <span className={s.money}>13.200$00</span> que le ofrecían.
        </p>
        <p>
          En las casas que aún esperaban, al final del día se contaban los derribos: «solo faltan tres para que lleguen
          aquí». Cottinelli llegaba de madrugada, se iba hacia las ocho de la noche y colgaba en las vallas carteles como
          «A bien de la Nación, déjenos trabajar». Hubo quien hizo caja, como el vidriero, el sastre que cosía uniformes o
          los restaurantes llenos de obreros. Pero en la primavera de 1939 <em>Écos de Belém</em> escribía que «la pacata,
          soleada, sosegada, provinciana Belém» había muerto. Los vecinos le pusieron nombre a lo que pasaba: el «ciclón
          centenario».
        </p>
        <p>
          Estos testimonios los reunió la historiadora Marina Tavares Dias en <em>Lisboa Desaparecida</em> (1996), y los
          recoge Maria Fonseca en su <a href={FONSECA}>tesis sobre la Exposición</a>.
        </p>

        <h2>Una ciudad de yeso</h2>
        <p>
          La Exposición abrió el 23 de junio de 1940 y cerró el 2 de diciembre, 163 días después. Ocupaba 442.000 metros
          cuadrados y se levantó en unos once meses, con estructuras de hierro y madera recubiertas de estuco, yeso y
          papel. El comisario general, Augusto de Castro, la llamó «una ciudad de ilusiones». Solo una pieza estaba pensada
          para durar: la Praça do Império, diseñada por Cottinelli. El Padrão dos Descobrimentos que hoy ves junto al río
          es de 1960; el de 1940 era de hierro, cemento y estafe, una mezcla de yeso y estopa.
        </p>
        <p>
          En el barrio comercial e industrial de la Exposición se llegó a prever la reconstrucción de la «Casa de Belém», una casa antiquísima de la Rua de Belém que acababan de derribar. Y el mercado se rehízo dentro
          del recinto, transformado. <em>Écos de Belém</em> pidió que volviera a su sitio. No volvió: su derribo ya estaba
          previsto para 1941.
        </p>
      </div>

      <figure className={s.figureWide}>
        <Image
          src="/images/belem-1909/exposicao-1940-noche.webp"
          alt="Fotografía nocturna de la Exposición del Mundo Portugués en 1940: pabellones iluminados, una gran cúpula y farolas con una rosa de los vientos"
          width={823}
          height={537}
          sizes="(max-width: 900px) 100vw, 868px"
        />
        <figcaption className={s.caption}>
          <strong>La Exposición iluminada, en 1940.</strong>
          <span className={s.credit}>
            Fotografía publicada en la Gazeta dos Caminhos de Ferro, 1940. Autor desconocido. Dominio público,{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Exposicao_do_Mundo_Portugues_-_GazetaCF_1268_1940.jpg">Wikimedia Commons</a>.
          </span>
        </figcaption>
      </figure>

      <div className={s.body}>
        <blockquote className={s.quote}>
          <p>«Cuando las luces de mil colores dejen de iluminar los pabellones, ¿qué faroles quedarán encendidos en nuestra freguesia?»</p>
          <cite>Écos de Belém, 10 de julio de 1940</cite>
        </blockquote>
        <p>
          Cuando se apagaron, en la Rua de Belém quedaban pocos vecinos y, sin el mercado, mucha gente dejó de ir. Durante décadas, el espacio fue sobre todo un hueco. El Palácio da Praia, que había servido de sede a la
          Exposición, se derribó en 1962; en su lugar está hoy el Centro Cultural de Belém.
        </p>

        <h2>La fuente que se fue a Arroios</h2>
        <p>
          No todo acabó en escombros. En 1848 la Câmara construyó una plaza en el Chão Salgado, el solar donde en 1759
          arrasaron el palacio del duque de Aveiro y salaron la tierra tras el atentado contra el rey José I, y colocó allí
          una fuente nueva, obra del arquitecto Malaquias Ferreira Leal y del escultor Alexandre Gomes. Es el Chafariz dos
          Golfinhos, la fuente de los delfines. En 1940 la retiraron por la Exposición, y siete años después la instalaron
          en el Largo do Mastro, en Arroios, a más de seis kilómetros.
        </p>
        <p>
          Allí sigue. En Belém queda una pista del lugar: en el Beco do Chão Salgado, entre los números 116 y 124 de la Rua
          de Belém, la columna que se levantó en 1759 sobre el palacio arrasado.
        </p>
        <figure className={s.figure}>
          <Image
            src="/images/belem-1909/chafariz-largo-do-mastro-960.webp"
            alt="La fuente de los delfines en el Largo do Mastro: un pilón redondo de piedra con delfines esculpidos y un obelisco"
            width={960}
            height={1280}
            sizes="(max-width: 700px) 100vw, 648px"
          />
          <figcaption className={s.caption}>
            <strong>La fuente de los delfines, hoy en el Largo do Mastro (Arroios).</strong>
            <span className={s.credit}>
              Foto: GualdimG, 2023,{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Chafariz_do_Largo_do_Mastro,_Arroios,_Lisboa_02.jpg">Wikimedia Commons</a>,{' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Reducida y convertida a WebP.
            </span>
          </figcaption>
        </figure>

        <p>
          Yo no me voy de Belém sin comerme unos pastéis de nata, así que el paseo empieza en la puerta de la pastelería.
          Son cinco paradas en unos veinte minutos.
        </p>
      </div>

      <BelemHistoryMap />

      <section className={s.pair} aria-labelledby="casas-que-quedan">
        <div className={s.body} style={{ padding: 0 }}>
          <h2 id="casas-que-quedan">Las casas que se salvaron</h2>
          <p>
            La manzana del lado norte de la Rua Vieira Portuense, al este del antiguo mercado, sigue en pie. En el plano de
            1909 es el bloque largo de arriba; en 2017 se veía así desde el jardín. Un plano y una foto con encuadres
            distintos no se pueden superponer, pero bastan para reconocer la manzana.
          </p>
        </div>
        <div className={s.pairGrid}>
          <figure className={s.pairItem}>
            <Image
              src="/images/belem-1909/vieira-portuense-plano-1909.webp"
              alt="Detalle del plano de 1909: arriba, la manzana larga del lado norte de la Rua Vieira Portuense; a la izquierda, el mercado; abajo, terreno abierto"
              width={960}
              height={640}
              sizes="(max-width: 720px) 100vw, 504px"
            />
            <span className={s.badge}>1909 · plano</span>
            <figcaption className={s.caption}>Plano municipal de 1909, Câmara Municipal de Lisboa.</figcaption>
          </figure>
          <figure className={s.pairItem}>
            <Image
              src="/images/belem-1909/vieira-portuense-2017-1280.webp"
              alt="Fachadas de dos y tres plantas en el lado norte de la Rua Vieira Portuense, con terrazas y un naranjo en primer plano"
              width={1280}
              height={853}
              sizes="(max-width: 720px) 100vw, 504px"
            />
            <span className={s.badge}>2017 · fotografía</span>
            <figcaption className={s.caption}>
              Foto: Dguendel,{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Lisbon_(Bel%C3%A9m),_a_row_of_houses_on_the_street_Rua_Vieira_Portuense.JPG">Wikimedia Commons</a>,{' '}
              <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Reducida y convertida a WebP.
            </figcaption>
          </figure>
        </div>
        <p className={s.pairNote}>
          Roque Gameiro pintó esta calle hacia 1910–1920 en su serie <em>Lisboa Velha</em>:{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Roque_Gameiro_(Lisboa_Velha,_n.%C2%BA_12)_Rua_do_Vieira_Portuense_(Bel%C3%A9m).png">
            la acuarela está en Wikimedia Commons
          </a>
          , en dominio público.
        </p>
      </section>

      <div className={s.body}>
        <h2>Cronología</h2>
        <dl className={s.timeline}>
          <dt>1759</dt>
          <dd>Arrasan el palacio del duque de Aveiro y salan la tierra: el Chão Salgado.</dd>
          <dt>1848</dt>
          <dd>La fuente de los delfines se instala en la nueva plaza del Chão Salgado.</dd>
          <dt>1880</dt>
          <dd>Primera piedra del mercado, el 21 de julio, en el solar de la antigua cárcel.</dd>
          <dt>1882</dt>
          <dd>Abre el mercado, el 29 de junio, a la orilla del Tajo.</dd>
          <dt>1909</dt>
          <dd>El plano municipal ya muestra el aterro y la dársena entre el mercado y el río.</dd>
          <dt>1939</dt>
          <dd>Empiezan las obras y los desalojos, el 15 de febrero.</dd>
          <dt>1940</dt>
          <dd>La Exposición abre el 23 de junio y cierra el 2 de diciembre. Retiran la fuente.</dd>
          <dt>1947</dt>
          <dd>La fuente se instala en el Largo do Mastro, en Arroios.</dd>
          <dt>1960</dt>
          <dd>El Padrão dos Descobrimentos se reconstruye en piedra.</dd>
          <dt>1962</dt>
          <dd>Derriban el Palácio da Praia, donde hoy está el Centro Cultural de Belém.</dd>
          <dt>2013</dt>
          <dd>Unas obras en la Rua Vieira Portuense sacan a la luz más de 16 metros de cimientos del mercado.</dd>
        </dl>

        <div className={s.unknown}>
          <h2>Lo que no sabemos</h2>
          <p>
            No sabemos adónde fue cada familia. Las fuentes que hemos consultado hablan de desalojos rápidos y de
            indemnizaciones bajas, pagadas tarde, pero no enlazan cada casa con un domicilio nuevo. Tampoco hemos podido
            fijar el día en que cerró el mercado ni el punto exacto desde el que se tomaron las fotos de 1939.
          </p>
          <p>
            Las fotografías del barrio antes del derribo, de Eduardo Portugal y del estudio Horácio Novais, tienen derechos
            reservados y no las reproducimos. Puedes verlas en la <a href={CATALOGUE}>hoja de sala de la exposición del Padrão</a>,
            entre ellas la <a href={`${CATALOGUE}#page=6`}>Travessa da Praça en 1939, con el mercado al fondo</a>. Y si quieres ver la Exposición en
            movimiento, la Cinemateca Portuguesa conserva{' '}
            <a href="https://www.cinemateca.pt/Cinemateca-Digital/Ficha.aspx?obraid=2950&type=Video">una película en color de 1940</a>,
            muda, de diez minutos.
          </p>
          <p>
            Para el resto de la visita, los monumentos y las entradas, tienes la <Link href="/blog/belem-barrio-guia">guía de Belém</Link>.
          </p>
        </div>

        <div className="article-compact-ending">
          <ArticleFooter authorName="José Tabares" beforeAuthor={<ArticleSources sources={sources} verifiedDate={PUBLISHED} />} />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-16">
        <ArticleRelated posts={related} />
      </div>

      {schema.map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
    </main>
  );
}

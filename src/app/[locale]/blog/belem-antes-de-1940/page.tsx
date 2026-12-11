import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArticleSources } from '@/components/blog/ArticleSources';
import { ArticleRelated } from '@/components/blog/ArticleRelated';
import { ArticleFooter } from '@/components/blog/ArticleFooter';
import { blogPosts } from '@/data/blog-posts';
import s from './belem.module.css';

/*
 * Reportaje «Belém antes de 1940». Aprobado por José el 4/12/2026 (D-088):
 * indexable, en el catálogo, en el sitemap y enlazado desde la guía de Belém
 * y el artículo de los Pastéis. Cada dato se ha contrastado en la fuente enlazada; lo que no se pudo
 * comprobar no aparece (ver brain/content/2026-12-04-BELEM-ANTES-DE-1940-PREVIEW.md).
 * Texto según brain/prompts/BLOG-HUMANO-AUTOPROMPT.md. Créditos de imágenes
 * recogidos en el desplegable del final, no en los pies.
 */

const SITE = 'https://estabaenlisboa.com';
const PATH = '/blog/belem-antes-de-1940';
const TITLE = 'Belém antes de 1940: el barrio derribado para la Exposición';
const H1 = 'Enfrente de los Pastéis de Belém había un barrio';
const DESCRIPTION =
  'Frente a los Pastéis de Belém había un mercado, calles y decenas de comercios. Qué se derribó en 1939, a quién le tocó y qué queda hoy.';
const PUBLISHED = '2026-12-04';
const OG = '/images/belem-1909/og-belem-antes-de-1940.jpg';

const OCCIDENTE = 'https://hemerotecadigital.cm-lisboa.pt/obras/ocidente/1882/N130/N130_master/N130.pdf';
const CATALOGUE = 'https://padraodosdescobrimentos.pt/wp-content/uploads/2020/01/FOLHA-DE-SALA-PT.pdf';
const FONSECA = 'https://repositorio.ulusiada.pt/bitstream/11067/276/1/mia_maria_fonseca_dissertacao.pdf';
const FILM = 'https://www.cinemateca.pt/Cinemateca-Digital/Ficha.aspx?obraid=2950&type=Video';

const sources = [
  { label: 'O Occidente, n.º 130, 1 de agosto de 1882: el nuevo mercado de Belém (crónica y grabados)', href: `${OCCIDENTE}#page=3` },
  { label: 'Padrão dos Descobrimentos: «Belém: Demolir para Encenar», hoja de sala de la exposición, comisario Pedro Rito Nobre (2020)', href: CATALOGUE },
  { label: 'Maria Margarida Fonseca, «O Espaço Público como lugar de permanências múltiplas: Exposição do Mundo Português», Universidade Lusíada (cita a Marina Tavares Dias, Lisboa Desaparecida, 1996)', href: FONSECA },
  { label: 'Padrão dos Descobrimentos: el monumento efímero de 1940 y el de piedra de 1960', href: 'https://padraodosdescobrimentos.pt/padrao-dos-descobrimentos/' },
  { label: 'Neoépica: seguimiento arqueológico de la Rua Vieira Portuense, 2013', href: 'https://www.neoepica.pt/index.php/projetos/ano2013/item/791-rua-vieira-portuense-lisboa' },
  { label: 'Toponimia de Lisboa (Câmara Municipal): el Chão Salgado y la fuente de 1848', href: 'https://toponimialisboa.wordpress.com/2017/07/page/2/' },
  { label: 'O Comércio da Ajuda, 4 de enero de 1936: Écos de Belém y su director', href: 'https://hemerotecadigital.cm-lisboa.pt/Periodicos/OComerciodaAjuda/N110/N110_master/OComerciodaAjuda_A5_N110_04Jan1936.pdf' },
  { label: 'Câmara Municipal de Lisboa: cartografía histórica de Silva Pinto (1904–1911)', href: 'https://tiles.arcgis.com/tiles/1dSrzEWVQn5kHHyK/arcgis/rest/services/CartografiaHistoricaSilvaPinto1911/MapServer' },
  { label: 'Cinemateca Portuguesa: «A Exposição do Mundo Português», F. Carneiro Mendes, 1940', href: FILM },
];

/* Autor, licencia y origen de cada imagen. Se muestran recogidos al final. */
const imageCredits = [
  {
    subject: 'El mercado desde el río y su interior, 1882',
    credit: (
      <>
        Dibujos del natural de Macedo y Christino, grabados por Alberto, en{' '}
        <a href={`${OCCIDENTE}#page=4`} target="_blank" rel="noopener noreferrer">O Occidente</a>, n.º 130, 1 de agosto de
        1882. Dominio público. Digitalización: Hemeroteca Municipal de Lisboa.
      </>
    ),
  },
  {
    subject: 'La Exposición de noche, 1940',
    credit: (
      <>
        Gazeta dos Caminhos de Ferro, 1940, autor desconocido. Dominio público,{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Exposicao_do_Mundo_Portugues_-_GazetaCF_1268_1940.jpg" target="_blank" rel="noopener noreferrer">
          Wikimedia Commons
        </a>
        .
      </>
    ),
  },
  {
    subject: 'La fuente de los delfines en el Largo do Mastro, 2023',
    credit: (
      <>
        GualdimG,{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Chafariz_do_Largo_do_Mastro,_Arroios,_Lisboa_02.jpg" target="_blank" rel="noopener noreferrer">
          Wikimedia Commons
        </a>
        ,{' '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer license">CC BY-SA 4.0</a>.
        Reducida y convertida a WebP.
      </>
    ),
  },
  {
    subject: 'Rua Vieira Portuense, 2017',
    credit: (
      <>
        Dguendel,{' '}
        <a
          href="https://commons.wikimedia.org/wiki/File:Lisbon_(Bel%C3%A9m),_a_row_of_houses_on_the_street_Rua_Vieira_Portuense.JPG"
          target="_blank"
          rel="noopener noreferrer"
        >
          Wikimedia Commons
        </a>
        ,{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license">CC BY 4.0</a>.
        Reducida y convertida a WebP.
      </>
    ),
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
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
    /*
     * La Exposición de 1940 va como Thing, no como Event (D-096): Google valida
     * cualquier Event como evento al que se puede ir (entradas, organizador,
     * estado…) y Search Console avisaba por campos que un hecho de 1940 no tiene.
     */
    about: [
      { '@type': 'Place', name: 'Belém, Lisboa' },
      {
        '@type': 'Thing',
        name: 'Exposição do Mundo Português',
        description: 'Exposición celebrada en Belém del 23 de junio al 2 de diciembre de 1940.',
        sameAs: 'https://pt.wikipedia.org/wiki/Exposi%C3%A7%C3%A3o_do_Mundo_Portugu%C3%AAs',
      },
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
          En 1939 tiraron un mercado, varias calles y decenas de tiendas para levantar la Exposición del Mundo Portugués.
          Quién vivía allí, qué se perdió y qué queda hoy.
        </p>
        <p className={s.byline}>
          <span>
            Por <strong>José Tabares</strong>
          </span>
          <time dateTime={PUBLISHED}>4 de diciembre de 2026</time>
          <span>7 min de lectura</span>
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
        <figcaption className={s.caption}>El mercado de Belém visto desde el río, en un grabado de 1882. Hoy el agua queda a unos 190 metros.</figcaption>
      </figure>

      <div className={s.body}>
        <p className={s.lead}>
          A principios de 1939, en Belém nadie preguntaba por las maravillas que prometía la Exposición del Mundo
          Portugués. La gente quería saber si la piqueta iba a llegar hasta su puerta. Llamaban tanto al despacho de
          Cottinelli Telmo, el arquitecto jefe, que su secretario tenía la respuesta preparada: «¿El edificio está de este
          lado de los Pastéis de Belém o del otro? Si está de este lado, se queda».
        </p>
        <p>
          Yo no me voy de Belém sin comerme unos pastéis de nata. Si tú tampoco, haz una cosa al salir: con la caja en la
          mano, mira al otro lado de la Rua de Belém. El aparcamiento y el césped que ves son el hueco que dejó aquella
          obra. Ahí estaban la Rua da Cadeia, la Rua Paulo da Gama, varias travesías y, al fondo, el mercado del barrio.
        </p>

        <h2>Un mercado a la orilla del Tajo</h2>
        <p>
          El mercado abrió el 29 de junio de 1882, cuando Belém todavía era un municipio propio. Lo levantaron en el solar
          de la antigua cárcel, y para hacerle sitio expropiaron tres casas. Hasta entonces, contó <em>O Occidente</em>{' '}
          aquel verano, por la mañana se juntaban en un pequeño largo junto al muelle hombres y mujeres con verdura, fruta
          y aves, «y a esto se le llamaba pomposamente <em>a praça</em>».
        </p>
        <p>
          El edificio era sencillo y estaba plantado sobre la orilla: cuarenta puestos, una nave para el pescado y otra
          para la fruta y la verdura, y tejadillos de zinc sobre 106 columnas de hierro. Tenía su propio muelle y un
          tanque de hierro con agua salada para lavar el pescado.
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
        <figcaption className={s.caption}>Dentro, en 1882: puestos de fruta y verdura bajo los tejadillos de hierro.</figcaption>
      </figure>

      <div className={s.body}>
        <p>
          El río no le duró mucho. A finales del siglo XIX el aterro de Belém le ganó terreno al Tajo, y en el plano
          municipal de 1909 entre el mercado y el agua ya pasan una carretera y el tren. También aparece ya una dársena con
          la misma forma que la Doca de Belém de hoy.
        </p>

        <h2>Lo que había delante del monasterio</h2>
        <p>
          El régimen presentó la zona como un terreno libre para la gran fiesta de los centenarios. Cerca del río, en parte
          lo era: el aterro había dejado explanadas sin construir. Pero junto al monasterio vivía gente.
        </p>
        <p>
          En 1876, Ramalho Ortigão escribió que Belém tenía «enteramente el carácter de un barrio urbano». En 1939 lo
          seguía teniendo: tiendas, asociaciones, los soportales de la Rua Vieira Portuense, una fuente con delfines en un
          largo junto a los Jerónimos y hasta un periódico propio, <em>Écos de Belém</em>. Según la exposición que el
          Padrão dos Descobrimentos dedicó a esta historia en 2020, la mitad del barrio desapareció. De cómo se hizo quedan
          pocos papeles.
        </p>

        <h2>El «ciclón centenario»</h2>
        <p>
          A finales de 1938 ya corría la voz de que caería todo el lado sur de la Rua de Belém, donde los vecinos contaban
          más de setenta comercios. A principios de 1939 la lista estaba cerrada: las casas al oeste del Largo Frei Heitor
          Pinto, las últimas manzanas del lado sur de la Rua de Belém, dos tercios de la Rua Vieira Portuense, toda la Rua
          Paulo da Gama y cuatro travesías. Las obras empezaron el 15 de febrero, y los desalojos, ese mismo mes.
        </p>
        <p>
          El 10 de marzo, <em>Écos de Belém</em> recibió a los primeros comerciantes que volvían de hablar con la Câmara:
          «Los establecimientos van a cerrar, los edificios serán derribados y las indemnizaciones, como se sospechaba,
          irrisorias».
        </p>
        <p>
          Algunos casos tienen nombre. Julian Prado Rodriguez, dueño del número 13 de la Travessa do Chafariz da Bola,
          recibió el aviso con catorce días de margen. Preguntó a la Câmara cuánto le iban a pagar. El 2 de agosto, con la
          casa ya en el suelo, seguía sin respuesta. El 21 cobró <span className={s.money}>7.941$36</span> (así se
          escribían los escudos), sin derecho a reclamar. A Graça Rabaça Loureiro le dijeron el 6 de abril que su
          zapatería, A Favorita de Belém, también caería, y que tenía poco tiempo para aceptar los{' '}
          <span className={s.money}>13.200$00</span> que le ofrecían.
        </p>
        <p>
          En las casas que seguían en pie, al final del día se contaban los derribos: «solo faltan tres para que lleguen
          aquí». Cottinelli llegaba de madrugada, se iba hacia las ocho de la noche y colgaba en las vallas carteles como
          «A bien de la Nación, déjenos trabajar». A algunos les fue bien: el vidriero, el sastre que hacía los uniformes,
          los restaurantes llenos de obreros. Pero en la primavera de 1939 <em>Écos de Belém</em> daba por muerta a «la
          pacata, soleada, sosegada, provinciana Belém». Los vecinos le pusieron nombre a lo que estaba pasando: el «ciclón
          centenario».
        </p>
        <p>
          Casi todo esto lo sabemos por los testimonios que reunió la historiadora Marina Tavares Dias en{' '}
          <em>Lisboa Desaparecida</em> (1996), y que Maria Fonseca recoge en su <a href={FONSECA}>tesis sobre la Exposición</a>.
        </p>

        <h2>Una ciudad de yeso</h2>
        <p>
          La Exposición abrió el 23 de junio de 1940 y cerró el 2 de diciembre. Ocupó 442.000 metros cuadrados y se
          construyó en once meses, con madera, estuco, yeso y papel. Su comisario general, Augusto de Castro, escribió que
          no era «más que una ciudad de ilusiones».
        </p>
        <p>
          Solo una pieza estaba pensada para durar: la Praça do Império, de Cottinelli. Hasta el Padrão dos Descobrimentos
          era provisional. El de 1940 era de hierro, cemento y estafe, una mezcla de yeso y estopa; el de piedra que ves hoy
          junto al río es de 1960.
        </p>
        <p>
          El mercado se rehízo dentro del recinto, transformado, y en la zona comercial se llegó a pensar en reconstruir la
          «Casa de Belém», una casa antiquísima de la Rua de Belém que acababan de tirar. <em>Écos de Belém</em> pidió que
          el mercado volviera a su sitio. No volvió: su derribo ya estaba previsto para 1941.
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
        <figcaption className={s.caption}>La Exposición de noche, en 1940.</figcaption>
      </figure>

      <div className={s.body}>
        <blockquote className={s.quote}>
          <p>«Cuando las luces de mil colores dejen de iluminar los pabellones, ¿qué faroles quedarán encendidos en nuestra freguesia?»</p>
          <cite>Écos de Belém, 10 de julio de 1940</cite>
        </blockquote>
        <p>
          Pocos. Los pabellones se fueron quedando vacíos y el centro de Belém no volvió a ser el barrio de antes. El
          Palácio da Praia, que había sido la sede del comisariado, se derribó en 1962. Según la exposición del Padrão, el
          vacío duró décadas, hasta que el Centro Cultural de Belém despertó la zona.
        </p>

        <h2>La fuente que se fue a Arroios</h2>
        <p>
          No todo acabó en escombros. En 1759, tras el atentado contra el rey José I, arrasaron el palacio del duque de
          Aveiro y salaron la tierra. Es el Chão Salgado. En 1848 la Câmara hizo allí una plaza y le puso una fuente nueva,
          del arquitecto Malaquias Ferreira Leal y el escultor Alexandre Gomes: el Chafariz dos Golfinhos, la fuente de los
          delfines.
        </p>
        <p>
          En 1940 la quitaron por la Exposición. Siete años después la montaron en el Largo do Mastro, en Arroios, a más de
          seis kilómetros, y allí sigue.
        </p>
        <figure className={s.figure}>
          <Image
            src="/images/belem-1909/chafariz-largo-do-mastro-960.webp"
            alt="La fuente de los delfines en el Largo do Mastro: un pilón redondo de piedra con delfines esculpidos y un obelisco"
            width={960}
            height={1280}
            sizes="(max-width: 700px) 100vw, 648px"
          />
          <figcaption className={s.caption}>La fuente de los delfines, hoy en el Largo do Mastro.</figcaption>
        </figure>

        <h2>Dónde mirar la próxima vez</h2>
        <p>Todo queda a pocos minutos a pie de la pastelería.</p>
        <ol className={s.walk}>
          <li>
            <strong>El hueco.</strong> Enfrente de los Pastéis, al otro lado de la Rua de Belém. El aparcamiento y el césped
            ocupan las manzanas que se derribaron.
          </li>
          <li>
            <strong>El mercado.</strong> Baja por la Travessa da Praça hasta la Rua Vieira Portuense. Estaba más o menos
            donde hoy está el parque infantil del Jardim Vasco da Gama. En 2013, unas obras en ese cruce sacaron a la luz
            más de 16 metros de sus cimientos. Hoy no se ven.
          </li>
          <li>
            <strong>Las casas que se salvaron.</strong> En la Rua Vieira Portuense, la manzana del lado norte, al este del
            antiguo mercado, sigue en pie.
          </li>
          <li>
            <strong>La columna del Chão Salgado.</strong> De vuelta en la Rua de Belém, entre los números 116 y 124, entra en
            el Beco do Chão Salgado. Ahí sigue la columna que se levantó en 1759 sobre el palacio arrasado.
          </li>
          <li>
            <strong>La Praça do Império.</strong> Entre el monasterio y el río. Es lo único de la Exposición que se hizo para
            quedarse.
          </li>
        </ol>
      </div>

      <figure className={s.figureWide}>
        <Image
          src="/images/belem-1909/vieira-portuense-2017-1280.webp"
          alt="Fachadas de dos y tres plantas en el lado norte de la Rua Vieira Portuense, con terrazas y un naranjo en primer plano"
          width={1280}
          height={853}
          sizes="(max-width: 900px) 100vw, 868px"
        />
        <figcaption className={s.caption}>Las casas del lado norte de la Rua Vieira Portuense, las que se salvaron.</figcaption>
      </figure>

      <div className={s.body}>
        <p>
          Para el resto de la visita, los monumentos y las entradas, tienes la{' '}
          <Link href="/blog/belem-barrio-guia">guía de Belém</Link>.
        </p>

        <h2>Lo que no sabemos</h2>
        <p>
          No sabemos adónde fue cada familia. Las fuentes hablan de desalojos rápidos y de indemnizaciones bajas y pagadas
          tarde, pero no dicen dónde acabó cada vecino. Tampoco hemos podido fijar el día en que cerró el mercado.
        </p>
        <p>
          Si quieres ver el barrio antes del derribo, la <a href={CATALOGUE}>hoja de sala de la exposición del Padrão</a>{' '}
          tiene fotos de Eduardo Portugal y del estudio Horácio Novais, entre ellas la{' '}
          <a href={`${CATALOGUE}#page=6`}>Travessa da Praça en 1939, con el mercado al fondo</a>. No las reproducimos
          porque tienen derechos reservados. Roque Gameiro pintó la Rua Vieira Portuense en su serie{' '}
          <em>Lisboa Velha</em>, y{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Roque_Gameiro_(Lisboa_Velha,_n.%C2%BA_12)_Rua_do_Vieira_Portuense_(Bel%C3%A9m).png">
            la acuarela está en Wikimedia Commons
          </a>
          . Y la Cinemateca Portuguesa guarda <a href={FILM}>una película en color de la Exposición</a>, muda, de diez
          minutos.
        </p>

        <div className={`article-compact-ending ${s.ending}`}>
          <ArticleFooter
            authorName="José Tabares"
            beforeAuthor={
              <>
                <ArticleSources sources={sources} verifiedDate={PUBLISHED} />
                <details className={`article-sources article-sources-compact article-reading ${s.credits}`}>
                  <summary>
                    <span>Créditos de las imágenes</span>
                    <span className="article-sources-icon" aria-hidden="true">+</span>
                  </summary>
                  <p>
                    Los grabados de 1882 y la foto de 1940 son de dominio público. Las fotos actuales son de Wikimedia
                    Commons, con licencia Creative Commons.
                  </p>
                  <ul>
                    {imageCredits.map((item) => (
                      <li key={item.subject}>
                        <strong>{item.subject}.</strong> {item.credit}
                      </li>
                    ))}
                  </ul>
                </details>
              </>
            }
          />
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

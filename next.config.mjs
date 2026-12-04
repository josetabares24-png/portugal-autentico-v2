import createNextIntlPlugin from 'next-intl/plugin';
import { readFileSync } from 'node:fs';

const seoPolicy = JSON.parse(readFileSync(new URL('./src/data/seo-url-policy.json', import.meta.url), 'utf8'));
const migratedSources = new Set(seoPolicy.redirects.map(({ source }) => source));

// English pages are listed once, in the route registry; every other /en/ path
// keeps redirecting to its Spanish legacy destination.
const englishRoutes = JSON.parse(readFileSync(new URL('./src/data/english-pilot-routes.json', import.meta.url), 'utf8'));
const englishSlugs = englishRoutes
  .map(({ path }) => path.replace(/^\/en\/?/, ''))
  .filter(Boolean);
const englishKeep = [...englishSlugs, 'presupuesto', 'transporte', 'tours', 'guia-practica', 'blog/tarjeta-lisboa-card-vale-pena']
  .map((slug) => `${slug}$`)
  .join('|');

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const historicalRedirects = [
      // `/pack-completo` duplicated the job of the editorial index and
      // itinerary hub, but had no Search Console visibility in the last
      // 12 months. Keep the old URL working while consolidating it into the
      // actual guide index.
      { source: '/pack-completo', destination: '/blog', permanent: true },
      { source: '/:locale(en|ko|es)/pack-completo', destination: '/blog', permanent: true },
      // Commerce legacy routes now point to the free guide collection.
      { source: '/checkout/:path*', destination: '/itinerarios', permanent: true },
      { source: '/exito', destination: '/itinerarios', permanent: true },
      { source: '/mis-guias', destination: '/itinerarios', permanent: true },
      { source: '/:locale(en|ko|es)/checkout/:path*', destination: '/itinerarios', permanent: true },
      { source: '/:locale(en|ko|es)/exito', destination: '/itinerarios', permanent: true },
      { source: '/:locale(en|ko|es)/mis-guias', destination: '/itinerarios', permanent: true },
      // Default locale (no prefix)
      { source: '/transporte', destination: '/blog/como-moverse-por-lisboa', permanent: true },
      // Las siete `/guia/*` nacieron como prototipos noindex para validar la
      // navegación de la Home. Ya no deben actuar como páginas-puente: cada
      // intención llega en un salto a la URL canónica que contiene la respuesta.
      { source: '/guia/rutas', destination: '/itinerarios', permanent: true },
      { source: '/guia/que-visitar', destination: '/que-ver-en-lisboa', permanent: true },
      { source: '/guia/movilidad', destination: '/blog/como-moverse-por-lisboa', permanent: true },
      { source: '/guia/comer', destination: '/donde-comer-en-lisboa', permanent: true },
      { source: '/guia/tomar-algo', destination: '/blog/vida-nocturna-lisboa', permanent: true },
      { source: '/guia/spots', destination: '/blog/donde-fotografiar-lisboa', permanent: true },
      { source: '/guia/cuidate', destination: '/blog/errores-turistas-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/guia/rutas', destination: '/itinerarios', permanent: true },
      { source: '/:locale(en|ko|es)/guia/que-visitar', destination: '/que-ver-en-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/guia/movilidad', destination: '/blog/como-moverse-por-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/guia/comer', destination: '/donde-comer-en-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/guia/tomar-algo', destination: '/blog/vida-nocturna-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/guia/spots', destination: '/blog/donde-fotografiar-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/guia/cuidate', destination: '/blog/errores-turistas-lisboa', permanent: true },
      // Los dos artículos de transporte cubrían lo mismo y competían entre sí
      // por las mismas búsquedas. Se fusionan en la guía general, que era la
      // más completa y la que ya recibía el doble de enlaces internos.
      { source: '/blog/transporte-publico-lisboa', destination: '/blog/como-moverse-por-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/blog/transporte-publico-lisboa', destination: '/blog/como-moverse-por-lisboa', permanent: true },
      // El itinerario «Lisboa romántica» era un recorrido cerrado de dos días
      // con horas fijas para un viaje que casi nadie hace así. Su sustituto,
      // /blog/lisboa-en-pareja, resuelve la misma intención de búsqueda como
      // guía de planes elegibles. La página antigua deja de existir como
      // documento: este redirect se resuelve antes que el enrutado, así que la
      // URL ya no sirve HTML propio ni canonical propio.
      { source: '/itinerarios/lisboa-romantica', destination: '/blog/lisboa-en-pareja', permanent: true },
      { source: '/:locale(en|ko|es)/itinerarios/lisboa-romantica', destination: '/blog/lisboa-en-pareja', permanent: true },
      // Mismo caso que el de romántica: el itinerario cerrado de cuatro días
      // se sustituye por una guía de planes elegibles.
      { source: '/itinerarios/lisboa-familiar', destination: '/blog/lisboa-con-ninos', permanent: true },
      { source: '/:locale(en|ko|es)/itinerarios/lisboa-familiar', destination: '/blog/lisboa-con-ninos', permanent: true },
      // El itinerario fotográfico daba ajustes de cámara por parada. Su
      // sustituto ordena la ciudad por luz y encuadre, que es lo que no caduca.
      { source: '/itinerarios/lisboa-fotografia', destination: '/blog/donde-fotografiar-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/itinerarios/lisboa-fotografia', destination: '/blog/donde-fotografiar-lisboa', permanent: true },
      // El último temático. Eran 31 paradas con hora fija repartidas en siete
      // días, y unas veinte repetían —a veces con el texto copiado— las de los
      // itinerarios de 1, 2 y 3 días. Su sustituto no repite el «qué ver»:
      // responde cómo se reparte una semana, que es lo que ninguna guía corta
      // cubre. Ningún redirect histórico apuntaba aquí, así que no hay cadena.
      { source: '/itinerarios/lisboa-full-week', destination: '/blog/lisboa-en-7-dias', permanent: true },
      { source: '/:locale(en|ko|es)/itinerarios/lisboa-full-week', destination: '/blog/lisboa-en-7-dias', permanent: true },
      // Consolidación en sentido contrario a las cuatro anteriores: aquí el
      // duplicado era el artículo y la página que se queda es el itinerario.
      // Los dos respondían a la misma consulta —«lisboa en 3 días»— con los
      // días 1 y 2 coincidiendo en zona y en orden, y con el día 3
      // contradiciéndose: el artículo desaconsejaba Sintra y el itinerario la
      // daba por hecha. El itinerario no se puede retirar (es uno de los tres
      // core, con ficha, mapa, calculadora y panel), así que absorbe lo que
      // sólo tenía el artículo y se queda con la URL.
      { source: '/blog/que-hacer-en-lisboa-en-3-dias', destination: '/itinerarios/lisboa-3-dias-premium', permanent: true },
      { source: '/:locale(en|ko|es)/blog/que-hacer-en-lisboa-en-3-dias', destination: '/itinerarios/lisboa-3-dias-premium', permanent: true },
      { source: '/presupuesto', destination: '/blog/presupuesto-viajar-lisboa', permanent: true },
      { source: '/guia-gratis', destination: '/itinerarios', permanent: true },
      { source: '/tours', destination: '/itinerarios', permanent: true },
      { source: '/guia-practica', destination: '/planifica-tu-viaje', permanent: true },
      { source: '/info-util', destination: '/planifica-tu-viaje', permanent: true },
      // `/apps` se borró en el rediseño y se quedó sin redirección, devolviendo
      // 404 pese a ser la página con más clics según Search Console. Ahora
      // apunta al artículo que sustituye a aquella lista.
      { source: '/apps', destination: '/blog/mejores-apps-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/apps', destination: '/blog/mejores-apps-lisboa', permanent: true },
      // `/donde-dormir` tuvo redirección en su día, se perdió en el rediseño
      // y volvió a quedar en 404.
      { source: '/donde-dormir', destination: '/blog/donde-alojarse-en-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/donde-dormir', destination: '/blog/donde-alojarse-en-lisboa', permanent: true },
      { source: '/mapa', destination: '/itinerarios', permanent: true },
      // La foto se renombró para que el nombre diga qué se ve en ella; la ruta
      // anterior puede estar indexada en Google Imágenes.
      { source: '/images/IMG_1880.jpg', destination: '/images/tranvia-turistico-tuktuk-baixa.jpg', permanent: true },
      { source: '/app/lisboa-1-dia', destination: '/itinerarios/lisboa-1-dia-lo-esencial', permanent: true },
      // Sintra slug antiguo → premium actual
      { source: '/itinerarios/lisboa-3-dias-sintra', destination: '/itinerarios/lisboa-3-dias-premium', permanent: true },
      // Fusiones editoriales: el contenido único del absorbido se trasladó al
      // destino antes de redirigir, así que no se pierde nada.
      { source: '/blog/barrios-lisboa-donde-alojarse', destination: '/blog/donde-alojarse-en-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/blog/barrios-lisboa-donde-alojarse', destination: '/blog/donde-alojarse-en-lisboa', permanent: true },
      { source: '/blog/miradores-atardecer-lisboa', destination: '/blog/mejores-miradores-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/blog/miradores-atardecer-lisboa', destination: '/blog/mejores-miradores-lisboa', permanent: true },
      { source: '/blog/lisboa-en-invierno', destination: '/blog/mejor-epoca-visitar-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/blog/lisboa-en-invierno', destination: '/blog/mejor-epoca-visitar-lisboa', permanent: true },
      // Apuntaba a /itinerarios/lisboa-familiar, que a su vez ya redirige al
      // artículo: eso habría creado una cadena de dos saltos. Se reapunta al
      // destino final para que cualquier entrada llegue en uno solo.
      { source: '/blog/viajar-ninos-lisboa', destination: '/blog/lisboa-con-ninos', permanent: true },
      { source: '/:locale(en|ko|es)/blog/viajar-ninos-lisboa', destination: '/blog/lisboa-con-ninos', permanent: true },
      // El artículo de Semana Santa pierde el año para dejar de caducar.
      { source: '/blog/semana-santa-lisboa-2026', destination: '/blog/semana-santa-lisboa', permanent: true },
      { source: '/:locale(en|ko|es)/blog/semana-santa-lisboa-2026', destination: '/blog/semana-santa-lisboa', permanent: true },
      // Blog stubs → artículos completos
      { source: '/blog/tarjeta-lisboa-card-vale-pena', destination: '/blog/lisboa-card-vale-la-pena', permanent: true },
      { source: '/blog/como-ir-sintra-desde-lisboa', destination: '/blog/sintra-desde-lisboa', permanent: true },
      // La versión en español faltaba: /en y /ko sí redirigían y la ruta sin
      // prefijo seguía sirviendo el borrador de 2024.
      { source: '/blog/mejores-pasteles-nata-lisboa', destination: '/blog/pasteles-de-belem', permanent: true },
      // Legacy en/ko known redirects without chains
      { source: '/en/info-util', destination: '/planifica-tu-viaje', permanent: true },
      { source: '/ko/info-util', destination: '/planifica-tu-viaje', permanent: true },
      { source: '/en/mapa', destination: '/itinerarios', permanent: true },
      { source: '/ko/mapa', destination: '/itinerarios', permanent: true },
      { source: '/en/app/lisboa-1-dia', destination: '/itinerarios/lisboa-1-dia-lo-esencial', permanent: true },
      { source: '/ko/app/lisboa-1-dia', destination: '/itinerarios/lisboa-1-dia-lo-esencial', permanent: true },
      { source: '/en/itinerarios/lisboa-3-dias-sintra', destination: '/itinerarios/lisboa-3-dias-premium', permanent: true },
      { source: '/ko/itinerarios/lisboa-3-dias-sintra', destination: '/itinerarios/lisboa-3-dias-premium', permanent: true },
      { source: '/en/blog/como-ir-sintra-desde-lisboa', destination: '/blog/sintra-desde-lisboa', permanent: true },
      { source: '/ko/blog/como-ir-sintra-desde-lisboa', destination: '/blog/sintra-desde-lisboa', permanent: true },
      { source: '/en/blog/tarjeta-lisboa-card-vale-pena', destination: '/blog/lisboa-card-vale-la-pena', permanent: true },
      { source: '/ko/blog/tarjeta-lisboa-card-vale-pena', destination: '/blog/lisboa-card-vale-la-pena', permanent: true },
      { source: '/en/blog/mejores-pasteles-nata-lisboa', destination: '/blog/pasteles-de-belem', permanent: true },
      { source: '/ko/blog/mejores-pasteles-nata-lisboa', destination: '/blog/pasteles-de-belem', permanent: true },
      // Redirecciones de versiones en/ko a español (sitio monoidioma)
      // /en is the explicitly approved English pilot; other legacy aliases remain.
      { source: '/ko', destination: '/', permanent: true },
      { source: `/en/:path((?!${englishKeep}).*)`, destination: '/:path', permanent: true },
      { source: '/ko/:path((?!presupuesto$|transporte$|tours$|guia-practica$|blog/tarjeta-lisboa-card-vale-pena$).*)', destination: '/:path', permanent: true },
    ];

    // This phase's explicit contract supersedes matching historical rules.
    // Match locale aliases here, before the language catch-all, to avoid chains.
    const editorialRedirects = seoPolicy.redirects.flatMap(({ source, destination }) => [
      { source, destination, statusCode: 301 },
      { source: `/:locale(en|ko|es)${source}`, destination, statusCode: 301 },
    ]);
    return [
      ...editorialRedirects,
      ...historicalRedirects.filter(({ source }) => {
        const unprefixed = source
          .replace(/^\/:locale\(en\|ko\|es\)/, '')
          .replace(/^\/(?:en|ko|es)(?=\/)/, '');
        return !migratedSources.has(unprefixed);
      }),
    ];
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1280, 1920, 2048, 3840],
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'estabaenlisboa.com',
      },
      // Fotos de producto de la API de Tiqets en /comprar-entradas (D-042).
      {
        protocol: 'https',
        hostname: 'aws-tiqets-cdn.imgix.net',
        pathname: '/images/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/images/sinchi/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          // Las fotografías de Sinchi pueden indexarse junto al artículo publicado.
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/itinerarios/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        // Única excepción: el mapa de «Belém antes de 1940» puede pedir la
        // ubicación al lector, solo en esta página y solo para dibujar el punto.
        source: '/blog/belem-antes-de-1940',
        headers: [
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);

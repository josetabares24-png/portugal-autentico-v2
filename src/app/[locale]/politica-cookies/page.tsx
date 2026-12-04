import { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description: 'Información sobre el uso de cookies en Estaba en Lisboa',
  alternates: {
    canonical: 'https://estabaenlisboa.com/politica-cookies',
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
  openGraph: {
    title: 'Política de Cookies | Estaba en Lisboa',
    description: 'Información sobre el uso de cookies, analítica y preferencias en Estaba en Lisboa.',
    url: 'https://estabaenlisboa.com/politica-cookies',
    siteName: 'Estaba en Lisboa',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: 'https://estabaenlisboa.com/og-default.jpg', width: 1200, height: 630, alt: 'Estaba en Lisboa — guías prácticas sobre Lisboa' }],
  },
};

async function getLegalContent() {
  const content = `# Política de Cookies

**Última actualización:** 4 de diciembre de 2026

## 1. ¿Qué son las Cookies?

Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web. Permiten recordar tus preferencias y mejorar tu experiencia de navegación. En este documento también incluimos, para que la información sea completa, otro almacenamiento del navegador equivalente que usamos con el mismo propósito.

## 2. Cookies y Almacenamiento que Utilizamos

### 2.1. Preferencia de cookies (almacenamiento técnico, no cookie)
Cuando aceptas o rechazas las cookies en el aviso de este sitio, tu elección se guarda en el almacenamiento local del navegador (localStorage), no en una cookie. Es necesario para no volver a mostrarte el aviso en cada visita y para respetar tu elección.

**Duración:** Hasta que borres los datos de navegación de tu navegador para este sitio, o cambies tu elección desde el propio aviso.

### 2.2. Inicio de sesión
El sitio no tiene cuentas ni inicio de sesión, así que no usa cookies de sesión ni de autenticación.

### 2.3. Cookies Analíticas (Google Analytics)
**Requieren tu consentimiento explícito**, que pedimos mediante el aviso de cookies. Si no aceptas, Google Analytics no se carga ni se inicia desde este sitio. Solo después de aceptar se solicita el script de Analytics y se habilita el almacenamiento analítico.

- **Qué mide:** páginas visitadas, tiempo de permanencia, origen del tráfico, tipo de dispositivo, con la IP anonimizada.
- **Proveedor:** Google LLC.
- **Duración exacta:** la determina Google según su propia configuración para GA4; no fijamos nosotros esos plazos. Consulta la [política de privacidad de Google](https://policies.google.com/privacy) para el detalle actualizado.

### 2.4. Reservas de actividades (GetYourGuide y Tiqets)
GetYourGuide proporciona un analizador de integraciones que, si autorizas su uso, se carga en todo el sitio público (español, inglés y portugués) para medir el rendimiento de las recomendaciones y enlaces de afiliación. Algunas páginas incluyen también módulos de reserva de GetYourGuide y Tiqets para consultar actividades. Los enlaces de afiliación pueden atribuir una reserva a este sitio, que es de donde sale nuestra comisión.

**Requieren tu consentimiento explícito**, que pedimos en el aviso de cookies. El alcance global de GetYourGuide requiere una aceptación actualizada: no se activa con la aceptación anterior. Si no aceptas, no se cargan estos scripts desde este sitio ni se muestran los módulos; los enlaces directos disponibles siguen funcionando.

- **Qué hace:** medir el rendimiento de las integraciones y enlaces de afiliación y ayudar a atribuir reservas al sitio.
- **Proveedores:** GetYourGuide Deutschland GmbH y Tiqets International B.V.
- **Duración exacta:** la determina cada proveedor; no fijamos nosotros esos plazos. Consulta la [política de privacidad de GetYourGuide](https://www.getyourguide.com/privacy_policy) y la [política de privacidad de Tiqets](https://www.tiqets.com/es/privacy-policy/) para el detalle actualizado.

### 2.5. Enlaces de alojamiento (Stay22)
Los enlaces de alojamiento de la web (hoteles y apartamentos por barrio) pasan por Stay22, que te manda a Booking, Expedia u otra web de reservas y atribuye la reserva a este sitio. Seguir uno de esos enlaces funciona igual aceptes o no las cookies.

Además, en las guías de alojamiento, y solo si aceptas las cookies, se carga un script de Stay22 que convierte en enlaces de afiliado los enlaces a webs de reserva de alojamiento que haya en la página y guarda en tu navegador un identificador de sesión.

**Requiere tu consentimiento explícito**, el mismo del aviso de cookies. Si no aceptas, ese script no se carga.

- **Qué hace:** atribuir la reserva de alojamiento a este sitio, que es de donde sale nuestra comisión.
- **Proveedor:** Stay22.
- **Duración exacta:** la determina Stay22. Consulta su [política de privacidad](https://www.stay22.com/privacy).

### 2.6. Google Maps (mapas incrustados)
Algunas guías e itinerarios incluyen un mapa de Google Maps incrustado directamente en la página. Al cargarse, Google puede establecer sus propias cookies de terceros, igual que si visitaras maps.google.com directamente. Esto ocurre al abrir una página con mapa, independientemente de tu elección en el aviso de cookies de este sitio, porque es un contenido embebido de Google, no una cookie que gestionemos nosotros.

## 3. Servicios de Terceros que Pueden Establecer Cookies

- **Google Analytics:** análisis de tráfico web, solo si aceptas las cookies analíticas.
- **GetYourGuide:** analizador de integraciones en toda la web pública y módulos en algunas páginas, solo con aceptación actualizada. **Tiqets:** módulos de reserva, solo con consentimiento (ver punto 2.4).
- **Stay22:** enlaces de alojamiento; su script solo se carga si aceptas las cookies (ver punto 2.5).
- **Google Maps:** mapas incrustados en guías e itinerarios (ver punto 2.6).
- **Vercel:** alojamiento y ejecución del sitio web; puede usar cookies técnicas propias de su infraestructura.

Estos terceros tienen sus propias políticas de privacidad y cookies, que no controlamos.

## 4. Gestión de Cookies

### 4.1. Aviso de cookies
Al acceder por primera vez a nuestro sitio web, te mostramos un aviso donde puedes aceptar o rechazar las cookies opcionales de analítica y medición de afiliación. Si aceptaste antes de ampliar el uso de GetYourGuide, te pedimos confirmar el nuevo alcance. Puedes cambiar tu elección en cualquier momento mediante «Preferencias de cookies» en el pie de página. Al retirar una aceptación del alcance global, la página se recarga para detener el script de terceros.

### 4.2. Configuración del navegador
También puedes gestionar las cookies desde tu navegador:

**Chrome:**
Configuración > Privacidad y seguridad > Cookies y otros datos de sitios

**Firefox:**
Opciones > Privacidad y seguridad > Cookies y datos del sitio

**Safari:**
Preferencias > Privacidad > Gestionar datos de sitios web

**Edge:**
Configuración > Privacidad, búsqueda y servicios > Cookies y datos del sitio

### 4.3. Consecuencias de rechazar cookies

Si rechazas las cookies:
- El sitio web seguirá funcionando correctamente y podrás leer todo el contenido.
- No se activará Google Analytics, así que no analizaremos el uso agregado del sitio.
- No se cargará el analizador de GetYourGuide ni los módulos de reserva de GetYourGuide o Tiqets, así que no podrás ver algunos módulos incrustados desde aquí (ver 2.4). Cuando exista enlace directo, podrás abrir igualmente la reserva en el sitio del proveedor.
- No se cargará el script de Stay22. Los enlaces de alojamiento siguen funcionando (ver 2.5).
- Los mapas de Google incrustados en guías e itinerarios seguirán cargándose igual (ver 2.6), porque no dependen de esta elección.

## 5. Nombres y Duración Exactos de las Cookies

Los nombres exactos de cookie y su duración concreta los define cada proveedor (Google, GetYourGuide, Tiqets, Stay22, Vercel) y pueden cambiar sin que dependa de nosotros. En vez de listar aquí valores que no controlamos y podrían quedar desactualizados, te remitimos a la documentación oficial de cada proveedor: la [política de privacidad de Google](https://policies.google.com/privacy) para Analytics y Maps, la [política de privacidad de GetYourGuide](https://www.getyourguide.com/privacy_policy) y la [política de privacidad de Tiqets](https://www.tiqets.com/es/privacy-policy/) para los módulos de reserva, la [política de privacidad de Stay22](https://www.stay22.com/privacy) para los enlaces de alojamiento.

## 6. Actualizaciones

Esta política de cookies puede actualizarse periódicamente. Te recomendamos revisarla de vez en cuando.

## 7. Más Información

Para cualquier consulta sobre nuestro uso de cookies:

**Email:** estabaenlisboa@gmail.com

**Política de Privacidad:** [/politica-privacidad](/politica-privacidad)

**CNPD (Autoridad de Protección de Datos):** https://www.cnpd.pt`;

  return content;
}

export default async function PoliticaCookiesPage() {
  const content = await getLegalContent();
  return <LegalPageLayout content={content} />;
}

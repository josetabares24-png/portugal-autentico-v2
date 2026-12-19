## 19 diciembre 2026 — Widget de Tiqets en Pena y Jerónimos (D-105, E-040)

José: «Si tú crees conveniente hazlo, piensa bien». Lo vio en la Preview y respondió «Perfecto main»: publicado tal cual. Es el calendario de Tiqets (día y hora) encima del botón, solo con cookies aceptadas, en dos guías:
- Palacio da Pena;
- Jerónimos.

En el resto de bloques de Tiqets, no (razones en D-105).

Hallazgo: el widget de Tiqets nunca se había usado. `/comprar-entradas` usa tarjetas propias (D-042); la nota de D-103 que decía lo contrario está corregida.

En producción desde el merge `47e9234`, verificado: 12 smokes sin fallos, bloque correcto con y sin cookies y sin errores de ejecución. El firewall de Tiqets bloquea los navegadores automáticos, así que el iframe lo confirma José en su móvil. Capturas del «antes» en `docs/qa/2026-12-19-tiqets/`.

## 19 diciembre 2026 (noche) — Tanda 5, parte 1: Lisboa u Oporto y los 15 errores (D-104, E-039)

José se fue a dormir con «púleme la web, confío en ti». Publicado (solo texto, sin cambios de diseño):
- **Lisboa u Oporto:** reescrita con respuesta directa, tabla de 6 filas, tiempos de tren del horario de CP vigente desde el 13/12 y 4 FAQ. Misma URL.
- **15 errores al visitar Lisboa:** 15 errores concretos (cierres de los lunes y del 1/1, pagar el tranvía a bordo, una Navegante por persona, couvert, hora de cenar…). Ya no repite tarifas de 2026.
- **Tres enlaces internos:** hacia Lisboa u Oporto, hacia los 15 errores y hacia Vinos portugueses.

Operación 2027: los títulos con precios **no** se tocan todavía. Carris y Metro no han publicado las tarifas de 2027; los pases siguen a 30 y 40 €. Checklist en `07-NEXT-ACTIONS.md`.

En producción desde el merge `fdfe925`, verificado: 12 smokes contra el dominio sin fallos y sin errores de ejecución. En Notion, páginas 34 y 35 de la carpeta de revisión.

## 19 diciembre 2026 — Widget oficial de GetYourGuide en 7 bloques (D-103, E-038)

José vio las capturas y pidió «ese tipo de estilo y widget por toda la web». Se publica el widget de GetYourGuide (foto, título, duración y nota, encima del botón) en los 7 bloques que ya vendían una actividad de GetYourGuide:
- excursión a Sintra en Excursiones, Sintra y Pena;
- Fátima y Óbidos en la página de Óbidos;
- paseo gastronómico en Time Out Market y Gastronomía;
- fado en la guía de fado.

Solo con cookies aceptadas. Los bloques de Tiqets, GuruWalk y Stay22 no cambian. El widget de Tiqets se propone aparte (D-105). Capturas en `docs/qa/2026-12-19-gyg/`.

En producción desde el merge `c9bf71c` («Quiero que dejes todo listo en main»). Verificado: 12 smokes contra el dominio sin fallos, widget visible en los 7 artículos (móvil y ordenador) y sin errores de ejecución. Detalle en D-103.

## 18 diciembre 2026 (noche) — D-097 a D-101 publicados en main (D-102)

José: «Termina todo y main». Se fusiona la rama `claude/peaceful-galileo-7kbdde` con:
- reservas en el punto de decisión, el buscador natural y Nochevieja (D-097);
- el sprint de indexación y snippets (D-098);
- las tandas 2, 3 y 4 de guías viejas (D-099, D-100, D-101), con la casa de Cristiano Ronaldo retirada (301 a Cascais).

La maqueta del widget de GetYourGuide no entra: se quitó del código antes del merge (L-009). D0 de E-032 a E-037: 18/12/2026.

Merge `76ae6a5`, producción READY y verificada: 11 smokes contra producción sin fallos, 301 de Cristiano a Cascais, títulos nuevos servidos y sin errores de ejecución. Detalle en D-102.

Sigue pendiente de José:
- Search Console: pedir en Eliminaciones la retirada de `clerk.estabaenlisboa.com` si sigue apareciendo, y borrar la app en el panel de Clerk;
- exports de los paneles de afiliados (Tiqets, GetYourGuide, GuruWalk y Stay22, 90 días).

## 18 diciembre 2026 (noche) — Tanda 4: Óbidos, alojamiento y fuera la casa de Cristiano Ronaldo, en Preview (D-101, E-037)

En la rama `claude/peaceful-galileo-7kbdde`, sin merge.
- **Casa de Cristiano Ronaldo:** retirada a petición de José. 301 a la guía de Cascais. Solo atraía búsquedas de famosos (17 clics en 6 meses).
- **Óbidos Vila Natal:** título y meta para «cómo llegar», datos comprobados el 18/12. El tren vuelve a parar en Óbidos desde el 13/12, pero sigue el autobús de sustitución hasta Torres Vedras. También corregido en la guía de Navidad.
- **Dónde alojarse:** reescrita con respuesta corta, tabla de 12 zonas (metro, cuestas, ruido), sección del aeropuerto y 5 FAQ.

Capturas en `docs/qa/2026-12-18-tanda4/`. Nada de D-097 a D-101 está en main.

## 18 diciembre 2026 (tarde) — Tanda 3: entradas de Pena, Regaleira y Jerónimos, y manuelino, en Preview (D-100, E-036)

En la rama `claude/peaceful-galileo-7kbdde`, sin merge. Datos comprobados el 18/12 en las webs oficiales.
- **Pena:** precios de 2027. Desde el 1 de enero, los menores de 18 no pagan y el parque sube a 15 €. Lo mismo en las versiones en inglés y portugués.
- **Regaleira:** fuera el año del título. Sin cambios de precio anunciados. Se aclara que la entrada gratis de menores no vale aquí, y el acuario se cuenta con cautela.
- **Jerónimos:** 18 € confirmado; título con el precio y sin año.
- **Manuelino:** definición de una frase, y título y meta nuevos. El combinado Jerónimos + Torre queda como alternativa plegada del módulo final.

Capturas en `docs/qa/2026-12-18-tanda3/`.

## 18 diciembre 2026 (madrugada) — Tanda 2 de guías viejas con voz humana, en Preview (D-099, E-035)

En la rama `claude/peaceful-galileo-7kbdde`, sin merge, cuatro guías reescritas: monumentos, descubrimientos, Belém y excursiones.
- Datos corregidos con lo ya verificado: Torre 1514–1520, precios del castillo, Padrão 10 € y Carmo 7 €.
- Fuera superlativos y mitos.
- Títulos y metas nuevos. Belém apunta a «qué ver en Belém».
- Módulo final de la entrada Jerónimos + Torre (producto existente) en Monumentos y Descubrimientos.

Capturas en `docs/qa/2026-12-18-tanda2/`. Hoja de ruta honesta hacia 1.000 clics al día: [ROADMAP](seo/2026-12-18-ROADMAP-1000-CLICS.md).

Pendiente de José:
- visto bueno visual y merge de D-097, D-098 y D-099;
- Clerk: José borró los 5 CNAME el 18/12 (comprobado en Vercel: quedan 14 registros, ninguno de Clerk). Falta pedir la retirada en Eliminaciones de Search Console si `clerk.estabaenlisboa.com` sigue apareciendo y borrar la app en el panel de Clerk;
- exports de los paneles de afiliados (90 días).

## 18 diciembre 2026 (noche) — Sprint SEO de indexación y snippets, en Preview (D-098, E-033, E-034)

José subió el export de **Indexación**. A 14/12 había 150 indexadas y 44 sin indexar:
- 15 «Rastreada»;
- 10 «Descubierta»;
- 14 redirecciones y 3 `noindex`, intencionadas;
- 2 en 404;
- 1 sin contenido.

El rastreo de producción está limpio. El problema es de calidad y de señal, no técnico.

En la rama `claude/peaceful-galileo-7kbdde`, sin merge:
- **Rescate** de gastronomía (ahora «comida típica»), terremoto y vinos, con entrada reescrita, título y meta nuevos y enlaces de entrada.
- **301:** novedades-lisboa-2026 → festivales, y la URL .html antigua de Oriente → estacion-oriente-lisboa. El sitemap pasa de 150 a 149 URL.
- **Snippets** de bacalhau, monumentos, descubrimientos y pasteles.
- **Títulos** en frase normal, sin cambiar anclas.
- **Enlaces internos** desde manuelino, Baixa, Time Out y Cómo pagar.
- **Tour gastronómico**, producto existente, en el módulo final de la guía de comida.

Capturas antes/después en `docs/qa/2026-12-18-seo/`. Pendiente de José:
- visto bueno visual y autorización de merge (junto con D-097);
- borrar el DNS de Clerk.

[Sprint](seo/2026-12-18-SPRINT-INDEXACION-Y-SNIPPETS.md).

## 18 diciembre 2026 (tarde) — Export de Search Console analizado; faltan las 17 no indexadas

José subió el export de **Rendimiento** a 6 meses, no el de Indexación. Lo que sale de él:

- **Crecimiento:** 28 días con 390 clics frente a 261.
- **Diciembre:** el pico del puente (3–9/12) ya pasó; la semana del 10 al 16 vuelve al nivel de finales de noviembre.
- **Las 13 URL antiguas con impresiones** redirigen bien a la actual (comprobado con curl).
- **404 con impresiones:** /quiz y una URL .html antigua de Oriente.
- **`clerk.estabaenlisboa.com` sigue con impresiones.** El DNS de Clerk está pendiente de José desde D-077.
- **4 artículos del 2/11 llevan 6 semanas sin una impresión:** gastronomia-portuguesa-guia, terremoto-lisboa-1755, novedades-lisboa-2026 y vinos-portugueses-guia. Los cuatro son indexables y están en el sitemap; dos no tienen ningún enlace desde otros artículos. **Hipótesis:** son parte de las 17.

**Pendiente:** export de Indexación → Páginas, por motivo. No se ha tocado código ni producción. [Detalle](data/GSC-RENDIMIENTO-2026-12-16.md).

## 18 diciembre 2026 — Reservas en el punto de decisión, en Preview (D-097, E-032)

José pide ejecutar la propuesta estratégica de Codex e incluir un widget de reserva donde convenga.

En la rama `claude/peaceful-galileo-7kbdde`, sin merge:
- el buscador de la portada entiende día, compañía, idioma y tours por barrio (las consultas de Codex que daban vacío ya llevan a su ficha);
- las horas de free tour de GuruWalk para una fecha dentro del bloque en Navidad, Barrios y Chiado;
- el free tour de Navidad y el alojamiento de Nochevieja al cierre de su sección.

GetYourGuide no entra: no hay datos de que convierta y su widget depende de las cookies. Capturas en `docs/qa/2026-12-18-reservas/`. Pendiente de José:
- visto bueno visual y autorización de merge;
- la lista de las 17 URL sin indexar de Search Console.

[Nota](business/2026-12-18-WIDGETS-Y-BUSCADOR.md).

## 17–18 diciembre 2026 — Trabajo de Codex directo en main (registro)

José autorizó a Codex a publicar directamente. Commits:
- `086f1b0` y `ec1e153`: prototipo manuelino y lectura en Navegante;
- `6bba57e`: cinco guías de transporte y fechas de 77 artículos;
- `5953266`: Navidad y Nochevieja con el programa 2026/27, horario del Oceanário;
- `d702ecf`: menos Visit Lisboa y lectura en nueve guías;
- `833ada8`: buscador conectado a 30 productos, free tours sin hora fuera del recuento, Castelo/BOL coherente, eventos `affiliate_view` y `booking_slot`.

Producción READY, CI verde y sitemap con 150 URL.

Notas:
- `content/2026-12-17-PROTOTIPO-MANUELINO.md`
- `content/2026-12-17-PILOTOS-LECTURA.md`
- `content/2026-12-17-SEO-TRANSPORTE.md`
- `content/2026-12-18-AUDITORIA-FIESTAS.md`
- `content/2026-12-18-VOZ-EDITORIAL.md`
- `business/2026-12-18-RESERVAS.md`

Pendientes con fecha:
- cierre del mercado del Rossio (22/12);
- avisos de transporte de Nochevieja (antes del 31/12);
- revalidar 1,92 € de la tarjeta bancaria en el metro;
- medir `affiliate_view`/`affiliate_click` 28 días desde el 18/12;
- doce imágenes de redes de más de 1 MB.

## 11 diciembre 2026 — Search Console: aviso de Eventos en «Belém antes de 1940» (D-096)

El único `Event` de la web era la Exposição do Mundo Português dentro del `BlogPosting` del reportaje de Belém. Google lo validaba como un evento al que se puede ir y pedía entradas, organizador y estado. Pasa a `Thing` con `sameAs` a la Wikipedia; nada visible cambia. El smoke técnico vigila que no vuelva a aparecer un `Event`. José autoriza el merge (PR #154). Pendiente: «Validar corrección» en Search Console.

## 6 diciembre 2026 — Borradores: revisión de ChatGPT integrada y lectura de turista (D-095)

Se quedan las correcciones de ChatGPT que confirman las fuentes (multa y bloqueo oficiales, extras del aeropuerto, una M para dos maletas de cabina, vuelo de noche). Telpark Oriente vuelve a 7 € al día, que es lo que publica su ficha: los 9,90 € no tenían fuente. Vuelven las respuestas concretas que ChatGPT había cambiado por «confirma»: recomendación según el plan, tabla de 1 a 3 días, cargadores, lo más barato para las maletas y precios de las apps. Sigue `noindex`, sin merge.

## 5 diciembre 2026 (noche) — Borradores: verificación con los operadores y pendientes fuera de la página (D-094)

Datos de City Lockers, Portugal Luggage y ANA tomados de sus fuentes oficiales; nueva sección de Belém en aparcar y comparativa de un caso igual en maletas (dos maletas de cabina, 8 horas, solo precios oficiales). La caja de pendientes ya no se ve en la vista previa: todo está en el [registro interno](content/2026-12-05-REGISTRO-VERIFICACION-PARKING-MALETAS.md). Precios oficiales de Portugal Luggage ya incluidos con la captura de José (la estación de tren no es la opción más barata). Para el 9,5 falta: fotos, llamada a EMEL y una frase suya por artículo. Sigue `noindex`, sin merge.

## 5 diciembre 2026 (noche) — Borradores: fotos únicas y Oriente para varios días (D-093)

Fuera las fotos que ya salían en otras páginas; quedan dos por artículo, todas sin otro uso. Nuevo: aparcamiento de Oriente (Telpark, 7 €/día, 24 h) y plazas y cargadores de los aparcamientos del centro. Pendiente de José para el 9,5: adjuntar las fotos de Commons de la lista (D-093), fotos propias de taquillas y parquímetro, llamada a EMEL y una frase suya. Sigue `noindex`, sin merge.

## 5 diciembre 2026 (noche) — Borradores: dudas resueltas con fuentes (D-092)

Navidad 2026 y Parques Navegante actualizados con EMEL y prensa; precios de taquillas contrastados fuera de LUGGit (Stasher, LuggageHero); nueva sección de City Lockers para varios días; «Lo esencial» ya no repite la entrada. Queda para José: llamada a EMEL (24 h y noches en Campo Grande), visita con fotos de taquillas y una frase suya. Sigue `noindex`, sin merge.

## 5 diciembre 2026 (noche) — Borradores: auditoría de fotos (D-091)

Aparcar pasa a 5 fotos y maletas a 4, todas reales y casi todas de José; «Si tu vuelo sale por la noche» sube a H2. Pendiente de José: confirmar la procedencia de dos fotos de `public/images` y, si quiere, adjuntar candidatas de Commons (puente Vasco da Gama, Cais do Sodré, Campo das Cebolas). Sigue `noindex`, sin merge.

## 5 diciembre 2026 (noche) — Borradores de aparcar y maletas, versión humanizada (D-090)

José: «Mejóralo realmente según nuestro GitHub, estética, repositorios GitHub humanos, dale toque real». Reescritos con BLOG-HUMANO-AUTOPROMPT y los patrones de blader/humanizer (Wikipedia: Signs of AI writing). Fotos propias de `lisboa-originales` (Alfama de portada en aparcar, la Baixa con las matrículas difuminadas en una copia, Oriente en maletas). Sin cambios de plantilla ni de diseño. Aparcar 1.698 → 1.493 palabras; maletas 1.412 → 1.316. Sigue `noindex`, fuera del sitemap, sin merge. Falta una frase real de José para cada artículo (pedida en `pendiente`).

## 5 diciembre 2026 — Borradores de aparcar y maletas en Preview (D-089)

José pide mejorar los dos borradores de `editorial/borradores-parking-maletas-20261205` sin publicar. Hecho: `/borradores/[slug]` usa ya la plantilla del blog (componentes existentes, sin diseño nuevo), `canonical` corregido, textos reescritos con fuentes oficiales de EMEL, ANA, CP y Portugal Luggage (aparcar 1.743 palabras, maletas 1.436), sin fotos ni bloques comerciales y con la lista de comprobaciones presenciales en cada borrador. Investigación SEO y orden de los próximos artículos en la [nota](content/2026-12-05-BORRADORES-PARKING-MALETAS.md). Validación local (build webpack con fuentes reales servidas en local): typecheck y lint sin errores; sitemap 67/67 (148 URL, sin borradores), títulos 19/19, técnico 1.620/0, migración SEO 1.985/0, cronología OK; sin desbordes ni errores de consola a 390 y 1440 px; axe WCAG A/AA sin violaciones. Capturas en `docs/qa/2026-12-05-borradores/`. Sigue `noindex, nofollow`, fuera del sitemap, sin merge. Pendiente de José: revisión, comprobaciones en persona y decidir si quiere mapa.

## 4 diciembre 2026 (noche) — «Belém antes de 1940» publicado (D-088, E-030)

José: «Publica». PR #148 fusionada. /blog/belem-antes-de-1940 queda indexable, en el blog y en el sitemap (148 URL), enlazada desde la guía de Belém y desde Pastéis. Revisar la indexación hacia el 25/12 y las impresiones a 28 días (1/1/2027).

## 4 diciembre 2026 (tarde, 2) — Belém aprobado; publicación lista, falta el merge (D-088)

José da el visto bueno a la versión 3 («Me gusta»). En la PR #148 queda todo listo para publicar: el reportaje es indexable, está en el catálogo y en el sitemap (148 URL) y lo enlazan la guía de Belém y el artículo de los Pastéis. Medición en E-030. No se fusiona hasta que José lo confirme.

## 4 diciembre 2026 (tarde) — Belém sin mapa, créditos plegados y texto más humano (D-087)

José pide créditos menos visibles, quitar el mapa y humanizar. En la Preview de la PR #148: mapa y excepción de geolocalización retirados, créditos en un desplegable «Créditos de las imágenes» junto a las fuentes, pies de foto de una frase, texto un 30 % más corto y una sección en texto con cinco sitios donde mirar. Nuevo autoprompt reutilizable para humanizar artículos: `brain/prompts/BLOG-HUMANO-AUTOPROMPT.md`. Sigue en `noindex`, sin merge.

## 4 diciembre 2026 — «Belém antes de 1940» reescrito en Preview (D-086)

Auditoría completa del borrador de la PR #148: fuentes primarias contrastadas (con tres correcciones a la investigación de Pongo), nuevo titular y entrada, grabados de 1882 de dominio público como portada, mapa local 1909/hoy con lo derribado calculado y ubicación del lector, y SEO técnico corregido (el canonical apuntaba a la portada). Sigue en `noindex`, sin merge. Pendiente: aprobación de José, acuarela de Roque Gameiro (Wikimedia limitó las descargas), licencia CC0 del plano y prueba en iPhone. Ver [nota](content/2026-12-04-BELEM-ANTES-DE-1940-PREVIEW.md).

## 2 diciembre 2026 (noche, 4) — Publicado en producción (D-085)

PR #147 fusionado (`62d2c2a`) tras typecheck, smoke SEO, GitGuardian y Vercel en verde. Producción READY (`dpl_DF8PVxKwUu6yMznmbLNF6jjd2Y4j`). Comprobado en estabaenlisboa.com: sitemap con 147 URL (105 es, 26 en, 16 pt); portada, Metro, `/en`, Belém, Lisboa Card, `/pt-br`, free tours y Metro en portugués responden 200, con `lang` correcto, selector de tres idiomas, indexables y sin «Brasil» visible; `smoke:english-pilot` contra producción 880/0; sin errores en tiempo de ejecución. **D0 de E-026, E-027, E-028 y E-029: 2/12/2026.** Siguiente lectura: indexación de las URL nuevas a 2–3 semanas (hacia el 16–23/12) con GSC.

## 2 diciembre 2026 (noche, 3) — Publicación aprobada (D-085)

José aprueba publicar («Hazlo»). Se abre PR con todo lo de idiomas: diseño actual en `/en` y `/pt-br`, selector con banderas (Portugal para el portugués), ventas por idioma y las tandas (inglés 25 guías + portada, portugués 15 guías + portada). Sitemap de 111 a 147 URL. D0 de E-026–E-029 = despliegue en producción.

## 2 diciembre 2026 (noche, 2) — Tandas más rápidas: 10 guías en inglés y 10 en portugués (Preview, D-084)

José quiere multiplicar el SEO y delega el cómo. En Preview, sin merge: tanda inglesa 3 (E-028, ahora 25 guías inglesas) y tanda portuguesa 2 (E-029, ahora 15 guías pt-BR, con una de free tours en portugués). Selección por impresiones en español; mercados sustituida por miradores (horarios sin comprobar). Ventas nuevas solo con producto comprobado en ese idioma: Jerónimos, Lisboa Card, Oceanário y tours de GuruWalk en inglés; free tours en portugués. El sitemap pasa a 147 URL.

Validación local: typecheck, lint y build correctos; inglés 880/0 (26 páginas), técnico 1.610/0 (161 páginas), migración SEO 1.973/0, sitemap 67/67, títulos 19/19, Grok 45/0 y 27/0, free tours 66/66; sin desbordes ni errores de consola en las páginas revisadas.

Pendiente de José: «aprobado» para publicar todo lo que hay en la rama (diseño de ediciones, selector, ventas y las tres tandas).

## 2 diciembre 2026 (noche) — Selector de idioma con banderas y venta por idioma (Preview, D-083)

José pide banderas en la cabecera para elegir idioma y vender entradas y tours según el idioma. Hecho en Preview, sin merge (L-003): selector Español / English / Português (Brasil) en toda la web, con la misma página en cada idioma cuando existe. Venta solo donde hay producto en ese idioma, comprobado hoy: Tiqets en inglés y portugués (Pena, Oceanário, Castelo) y la página de free tours en portugués de Brasil de GuruWalk. Inglés: Oceanário en Oriente y tour de miradores en Graça. Portugués: Pena, «Lisboa em 3 dias» (free tours y Castelo) y la portada. Esto cambia E-027 (antes sin afiliados) y la regla de no enlazar idiomas desde la web española: ver [D-083](06-DECISIONS.md). Entorno: se añadieron www.tiqets.com y www.guruwalk.com a la red permitida para comprobar fichas.

Validación local: typecheck, lint y build correctos; inglés 538/0, técnico 1.410/0, migración SEO 1.753/0, sitemap 67/67, títulos 19/19, Grok 45/0 y 27/0, free tours 66/66. Sin desbordes a 360 y 390 px ni errores de consola.

## 2 diciembre 2026 (tarde) — Inglés y portugués con el diseño actual (Preview)

**DECISIÓN de José:** las páginas en inglés y portugués «tienen el estilo de diseño viejo» y no valen, tampoco las inglesas ya publicadas. Se rehacen con el diseño del rediseño Grok (en producción desde el 2/11), reutilizando los componentes de la web española en vez de copias propias. Detalle en [D-082](06-DECISIONS.md). Sigue en Preview de `claude/peaceful-galileo-7kbdde`, sin merge (L-003).

- **Qué cambia:** cabecera verde azulado, tipografías Abril Fatface/Heebo/Caveat, pie azul noche, portada con foto, accesos por tema y tarjetas, y la plantilla de artículo española (cabecera editorial, foto, «The essentials»/«O essencial», índice, tablas, fuentes verificadas, autor, guías relacionadas). En inglés: bloque de reserva de Pena con el marco de los artículos españoles, tarjetas de visitas en la portada y la página de free tours con la cabecera de reserva y el buscador. Sin cambios en textos, datos, URLs, `hreflang`, enlaces de afiliado ni campañas.
- **Componentes:** `src/lib/editions.ts` (textos y enlaces de cada edición), `src/components/editions/EditionArticle.tsx` y `EditionHome.tsx`; borrados `EnglishArticle`, `EnglishNavigation`, `EnglishContents`, `EnglishDocumentShell` y `src/components/portuguese/`. La web española no cambia (los textos nuevos tienen el español por defecto).
- **Validación local** (build con la referencia de GuruWalk como en producción): typecheck y build correctos; inglés 526/0 (el fallo previo de free tours desaparece con la referencia), técnico 1.410/0, migración SEO 1.753/0, sitemap 67/67, títulos 19/19, Grok 45/0 y 27/0, free tours 66/66. Sin errores de consola ni scroll horizontal en móvil y escritorio. `smoke:blog` mantiene sus fallos previos de artículos españoles; `smoke:editorial-template` necesita un snapshot local que no existe en el repo.
- **Pendiente de José:** aprobar la Preview visual (L-003) antes de publicar la tanda 2, el piloto pt-BR y este cambio de diseño.

## 2 diciembre 2026 — Idiomas: tanda inglesa 2 y piloto pt-BR en Preview (D-082)

José pide «copiar la web» en inglés y en portugués o italiano. Tras la propuesta ([IDIOMAS-2026-12-02](strategy/IDIOMAS-2026-12-02.md)) elige inglés por tandas y piloto en portugués de Brasil. Todo en Preview de `claude/peaceful-galileo-7kbdde`, sin merge.

- **Inglés, tanda 2 (E-026):** 10 guías nuevas bajo `/en/` (Navegante, cómo moverse, tranvía 28, Oriente, patinetes, apps, cómo pagar, Volta, Time Out Market, Graça), elegidas por impresiones en español (GSC 14/9–11/10). Ediciones adaptadas con los datos verificados en español y fecha propia (`reviewed` 2/12, `checked` = fecha de la fuente española). Frases en primera persona solo las ya dadas por José (Navegante, Senhora do Monte, el portugués). La navegación sigue con las 5 guías del piloto; la portada `/en` añade «More practical guides». La regla de redirección de `/en/` se genera desde el registro de rutas (antes era una lista fija que convertía cualquier página nueva en un 308).
- **Portugués de Brasil (E-027):** `/pt-br` con portada y 5 guías (aeropuerto, metrô, Navegante, 3 días, Pena), componentes propios en `src/components/portuguese/` copiados del diseño inglés, `lang="pt-BR"`, banner de cookies traducido y sin bloques de afiliado (se medirá primero la demanda). Free tours fuera: GuruWalk solo está integrado en es/en. Vocabulario de Brasil (metrô, ônibus, bonde, trem, ingresso) y espacio fijo entre «€» y la cifra.
- **Infraestructura:** `language-alternates.ts` admite varios idiomas con `hreflang` recíproco es/en/pt-BR (x-default español); sitemap con fecha real para todas las páginas nuevas; proxy de idioma excluye `/pt-br`. La web española no enlaza visiblemente a otros idiomas (igual que con el inglés): solo `hreflang` y sitemap.
- **Validación local:** typecheck, build, técnico 1.410/0 (141 páginas, incluidas las pt-BR), migración SEO 1.753/0, sitemap 67/67, inglés 524 comprobaciones con un único fallo previo (free tours en vivo), títulos 19/19, Grok 45/0 y 27/0, free tours 12/12.
- **Pendiente de José:** revisión visual y de idioma de la Preview (L-003) y el export de GSC de `/en/` desde el 24/10 para E-019.

## 1 diciembre 2026 (noche) — Publicado (D-081)

José aprueba la Preview revisada («Perfecto aprobado pública»). Se fusiona `claude/peaceful-galileo-7kbdde` en `main` por PR: arreglos de la revisión, bloque de temporada, Navidad/enero y las guías `/blog/pesebres-lisboa` y `/blog/dulces-navidad-portugal`. Detalle y validación en [D-081](06-DECISIONS.md). Medir con E-024 y E-025.

## 1 diciembre 2026 (tarde) — Bloque de temporada aprobado y dos guías navideñas en Preview

**DECISIÓN de José:** aprueba el bloque «De temporada» de la Home («está hermoso») — cumple L-003 para ese cambio visual — y pide más artículos navideños con fotos libres de uso. Sigue sin merge a `main`: todo en `claude/peaceful-galileo-7kbdde`.

**Comprobado en Visit Lisboa (ya accesible):** luces del 29/11/2026 al 06/01/2027 y Wonderland del 27/11/2026 al 03/01/2027; las fechas usadas en «Lisboa en enero» son correctas.

**Nuevas guías (Preview), con el new-content gate de 03-SEO-DECISION-ENGINE:** el grupo de temporada tiene demanda probada (Navidad, Óbidos, Nochevieja) y dos subtemas no cubiertos, sin canibalizar (0 menciones de pesebres o belenes; dulces solo de pasada en Navidad):
- `/blog/pesebres-lisboa` (antes `belenes-lisboa`, nunca publicada): Basílica da Estrela (Visit Lisboa: Machado de Castro, 500 piezas de corcho y terracota), Sé (SIPA: capilla de Santo Ildefonso, firmado en 1766) y sala del belén portugués del MNAA (2015). El MNAA reabrió **solo en parte** el 21/11/2026 y no hay confirmación de que esa sala esté abierta: el texto lo dice. Precio del belén de la Estrela sin tarifa oficial (guías de 2026: ~2 €).
- `/blog/dulces-navidad-portugal`: consoada (Visit Portugal, idealista), rabanadas = torrijas pero de Navidad, tabla de equivalencias con España, bolo-rei (1875 según la Confeitaria Nacional, como ya dice la guía de Navidad; fava/brinde y «bolo de Arriaga» según Observador/SAPO).
- Sin anécdotas en primera persona inventadas: si José quiere añadir experiencia propia, es suyo.
- **Voz (L-002), DECISIÓN de José:** «utiliza nacimiento o pesebre». José es venezolano. Título y URL con «pesebres» (en plural, «nacimientos» se lee como nacimientos de bebés); «nacimiento» en singular para variar (sobre todo en la parte del MNAA); «belén» solo una vez, como la palabra de España. Se quitó «nuestras torrijas»: los textos no deben presentar a José como español.
- Enlaces desde Navidad (dos bloques y `links`), relacionados en `blog-related.ts`. Sin bloques de afiliado.
- **Revisión con las guías de voz (a petición de José, que preguntó si se habían usado):** no se habían leído `brain/content/2026-10-09-VOZ-JOSE.md` ni `2026-10-09-LADO-HUMANO.md` antes de escribir; solo L-002, MENTE §5 y `lint-editorial-natural` (sin clichés). Corregido después: fuera las listas que repetían la entradilla y la bajada (primera pantalla dos veces), cautelas repetidas reducidas, «no lo dejaría» → impersonal, fuera «merece la pena ir despacio». Añadidas dos frases reales de José ya publicadas: el bolo-rei «hay que probarlo, aunque a mí personalmente no me encanta» y el pastel de nata «el dulce más rico que hay». Fotos pasadas de `imagen` (marco de plano) a `sectionPhotos` (estilo fotográfico del sitio); `ArticleFigure` muestra créditos solo si la foto está en `photo-credits.ts`.
- Las fotos dentro del texto ahora muestran autor, licencia y enlace (`PhotoAttribution` en el bloque `imagen`).

**Fotos:** Wikimedia Commons, licencias CC BY-SA 3.0/4.0 y CC BY 2.0, registradas en `photo-credits.ts` y `public/images/commons/CREDITOS.md`. Wikimedia limita mucho la IP compartida del contenedor: solo admite miniaturas de tamaños estándar y pide esperas de hasta 10 minutos.

**Entorno:** sesión movida al entorno personal «portugal-autentico-v2», que añade commons.wikimedia.org, upload.wikimedia.org, www.visitlisboa.com, www.lisboa.pt (responde 403 a scripts) y estabaenlisboa.com.

## 1 diciembre 2026 — Estado real tras noviembre y correcciones en Preview

**HECHO, producción `d8f6845` (Vercel READY, 24/11):** el rediseño Grok está publicado desde el 2/11 (`595a0a5`); la entrada de abajo que lo da «sin merge/producción» quedó superada. Después: Sinchi publicado e indexable el 8/11 (artículo patrocinado), Navidad con fechas oficiales de 2026 el 16/11, y el 24/11 títulos con precio/fecha (Navidad, Navegante, Óbidos, Oceanário, Regaleira), Óbidos sin la preventa de 6 € y plano oficial del Metro arriba. Revisión local del mismo commit: build y typecheck correctos; títulos 19/19, sitemap 67/67, técnico 1.230/1.230, migración SEO 1.553/0, Grok 45/0; sin errores de consola ni scroll horizontal en 6 rutas (móvil y escritorio).

**Incidencia (HECHO):** Brevo responde `401 "API Key is not enabled"` en `/api/contact` (9/10 y 26/11 08:36 UTC). La ruta cae a SMTP y en 7 días no hay errores de SMTP registrados, así que el aviso probablemente llegó (HIPÓTESIS: el plan Hobby solo guarda 1 h de logs). Acción de José: reactivar o crear clave en Brevo y actualizar `BREVO_API_KEY` en Vercel; comprobar el mensaje del 26/11.

**Preview en `claude/peaceful-galileo-7kbdde`, sin merge:** `rel="sponsored nofollow"` en los dos enlaces de Sinchi que no lo llevaban (WhatsApp y web del restaurante en la ficha); «Lisboa en enero» decía que las fechas de 2026 no estaban publicadas y ahora usa las de la guía de Navidad (Visit Lisboa: luces hasta el 6/1, Wonderland hasta el 3/1; visitlisboa.com no era accesible desde el contenedor, José debe confirmarlo); Navidad pasa a «luces hasta el 6 de enero» en título, meta y FAQ y deja de hablar del encendido en futuro, sin afirmar cómo fue la inauguración; bloque «De temporada» en la Home (Navidad, Óbidos y Nochevieja, tarjetas de texto con ventana de fechas, `revalidate` diario, `select_content` `home_seasonal`), **cambio visual pendiente de aprobación (L-003)**; `test:blog-chronology` ya no exige que ByBoat sea lo último y `smoke:blog` pagina en orden cronológico. Quedan 25 fallos previos de `smoke:blog` sin tocar: 10 artículos sin `og:image`, 12 «hero v2», ByBoat sin `BlogPosting` y 2 anclas. Experimento en [E-024](05-EXPERIMENTS.md).

**Medición:** Vercel Web Analytics no está activado (404) y no hay acceso a GSC desde la sesión; último dato GSC es el manual del 11/11. Del efecto del rediseño no hay datos.

## 2 noviembre 2026 — Ajustes tras las capturas del iPhone

José pide calendario contenido, menos explicación de tours, créditos plegables y pie más corto; delega decidir la portada del blog. Se mantiene blog sin hero y se adelantan artículos; input44px sin padding propio por el patrón del bugWebKit301648; se retiran pasos repetidos conservando FAQ/propina; créditos nativos con fuentes/licencias, pie498→327px a390 y13enlaces conservados. Build144/TypeScript, Grok43/render138/SEO1530/técnico1220,15vistas y a11y100 en3rutas pasan; lint0errores/1warningprevio. [Informe](../docs/mobile-feedback-2026-11-02.md), [decisión y límite Safari](MOBILE-FEEDBACK-2026-11-02.md). Misma PR134/borrador; cierre remoto exacto en su descripción. Pendiente comprobación física en iPhone, sin merge/producción.

## 2 noviembre 2026 — Rediseño Grok auditado en Preview, sin autorización de producción

José pide ejecutar su imagen aprobada sobre la web existente. PR134 sigue borrador en `preview/grok-redesign-real-site-2026-11-01`. Aplicación `1b164b7`/`67e1119`: ruta real de dos días con galería/filas y11paradas originales conservadas, fuentes interiores corregidas/tres precargas, Home cronológica con ByBoat primero, política de14portadas y créditos, buscador/menú/consentimiento revisados. Build144, TypeScript, SEO1530/técnico1220/sitemap67, render138 y45vistas pasan; lint0errores/1warningprevio. [Informe A–K](../docs/grok-redesign-audit-2026-11-02.md), [aprendizajes y límites](GROK-REDESIGN-QA-2026-11-02.md) y [estado remoto](../docs/qa/grok-2026-11-02/remote-status.json). Localhost no certifica reservas en vivo: faltan configuración remota, revisión factual del recorrido histórico, derechos del archivo y aprobación visual de José. No merge ni producción; los READY anteriores no validan este head. La imagen Grok aprobada rige esta preview, sin cambiar silenciosamente las decisiones previas de producción. Ventas/INP/GSC nuevos desconocidos.

La primera subida3718c87 llegó a READY y se verificó la API real:3tours/8horarios03/11, fecha/ref conservados y retirada de resultados al cambiar con teclado. Su CI nuevo falló por importación `.ts` en Node20; loader corregido y138controles+11pruebas repetidos en Node20.20.2. El cierre del nuevo head se registra en la descripción de PR134. No se altera la protección SSO ni producción.

## 28 octubre 2026 — Corrección de idiomas de ByBoat solicitada

José pide aplicar al artículo la verificación de las reservas oficiales: guía multilingüe, español disponible; ES/EN/PT en ambos, FR confirmado en diurno y a consultar en atardecer. Introducción, experiencia, bloque de idiomas y las dos tarjetas se corrigen coherentemente en PR122, que también conserva el registro de publicación anterior. No cambia diseño, importes, URLs, enlaces, Home/header o noindex. [Fuentes y alcance](../docs/byboat-public-review-release.md). QA/despliegue de este ajuste pendientes de cierre.

## 28 octubre 2026 — ByBoat público para feedback del operador

José pide desplegarlo para poder enviar el correo y recibir comentarios. PR121/head `1d20a26` fusionado normalmente en `006f698`, seis checks correctos, sin conflictos/hilos pendientes. Vercel `dpl_8H77vxVaLbYoSo4Uaq485CLokPX4` READY/production y alias públicos asignados. [Artículo](https://estabaenlisboa.com/blog/paseo-en-velero-lisboa-lisbon-byboat) HTTP200; queda noindex/follow, fuera del sitemap y con el aviso de revisión mientras el operador responde. QA pública39 conservación/1530 SEO,106URLs/115páginas/16redirects y cinco anchos reales sin overflow/cursivas/flechas; precios26px/botones48px. [Registro y correo sugerido](../docs/byboat-public-review-release.md). Home/header/globals intactos; PR120 sigue pendiente y no debe fusionarse para publicar ByBoat. Ningún correo enviado; feedback, pago y reservas no confirmados. Esta nota supera los estados de solo Preview que siguen como historial.

## 28 octubre 2026 — ByBoat: redonda, precios sobrios y botones sin iconos

Aplicación `ae79d0f`, PR121 borrador, Preview `njaxvlns1` READY y seis CI correctos. Build144/TypeScript/ESLint, conservación39 local/remota y SEO remoto1424/106URLs/16redirects pasan. Cinco anchos locales sin overflow/cursivas/flechas; 26px para precios y botones48px. Apertura visual del nuevo origen remoto bloqueada por revisión automática/cuota, registrada sin sortearla; la evidencia visual es local. [Entrega y capturas](../docs/byboat-final-polish.md). Producción sigue `96162fe`; Home/header de PR120 no aprobados.

José señala en iPhone cursivas ajenas al blog, flechas renderizadas como emoji y cifras decorativas. Corrección aislada en `preview/byboat-final-polish`, desde `cc61ffe`, sin las propuestas Home/header del PR120 que no están aprobadas. Alcance solo componente/CSS ByBoat, con los importes y datos intactos; [contrato y QA](../docs/byboat-final-polish.md). No publicación ni correo. El estado anterior siguiente es historial de la primera entrega visual.

## 28 octubre 2026 — Lisbon ByBoat con identidad propia, solo Preview

José prefiere la primera composición y pide mejorarla con su identidad. PR120 borrador en preview/lisbon-byboat-editorial: crema/azul noche/terracota, fotos existentes del operador, comparación visual de las dos salidas y cabecera móvil compacta. Artículo/fotos/destinos preservados; componentes compartidos y resto de artículos intactos. Aplicación09936f0/Previewayhzhtemq READY, seisCI correctos, build144/TypeScript/ESLint y39checks de conservación/renderizado pasan. QA SEO remota1424/106URLs/115páginas/16redirects sin fallos; cinco anchos reales sin overflow, índice/teclado/mapa y CTA48px verificados. Canonical propio y borrador noindex/follow en la política central, fuera del sitemap. [Decisión y evidencia](LISBON-BYBOAT-PREVIEW.md). No publicación ni correo o pago autorizados; requiere revisión visual y preparación comercial antes de producción. Producción base96162fe corresponde a PR118 publicado; las notas siguientes de candidato118 son historial.

## 26 octubre 2026 — Entradas inglesas en candidato actualizado

José pide pulir entradas en inglés. Base670e9f3 incorpora main06d9e14 (publicación del25/10), resuelve16hunks sin recuperar versiones antiguas y conserva el pulido inglés anterior. Clerk retirado/Brevo protegido, guías nuevas y sitemap106 son el estado de main; las notas previas del24/10 son historial. [Integración](../docs/pr118-main-integration.md). Entradas: dos filas para elegir visita, condiciones oficiales y bloqueTiqets concreto, mismo producto/partner/campaña y un CTA tras comparación; portada más clara. No nuevo catálogo, slugs o productos. Fuentes verificadas25/10, cambio de contenido26/10; solo Home/Pena cambian lastmod. Aplicaciónf6db655, Previewodr51y8n4 READY y seisCI correctos. Build142/TypeScript/lint sin errores (un warning previo), fuente34/34, reservas offline2/2. QA remota: inglés224, español1659/72superficies y migración1414/106URLs/16redirects pasan;30vistas reales320/390/412/768/1440 sin overflow. Índice/Escape/cierre móvil y misma hash corregida/verificados; un CTA de48px. [Contrato, fuentes y capturas](../docs/english-ticket-polish.md). PR118 sigue borrador, revisión visual pendiente y sin autorización de merge. Producción permanece06d9e14; no efecto de ventas/SEO medido.

## 24 octubre 2026 — Pulido inglés solicitado sobre PR118

José pide pulir la edición inglesa. Lote acotado en la misma rama/PR118: lectura alineada a la fuente española existente, índice único disponible en móvil, portada más compacta en móvil y copy inglés más natural. Sin nuevasURLs, datos/precios, fuentes/fechas factuales, productos o cambios en español. Baseline2e88526/producciónffe27e6; mantener las mejoras previas de118. [Contrato y QA](../docs/english-refinement.md). Build143/TypeScript/lint sin errores; inglés222/preservación española1659 y siete pruebas de filtrado pasan. Preview/revisión pendientes; sin autorización de producción. Límites métricos previos intactos, sin reintentar conectores sin cambio externo.

## 24 octubre 2026 — Puntos4/5/6/7 en candidato

José pide priorizar móvil, Entradas, medición y revisiones editoriales. PR118 borrador, ramaentries-mobile-editorial-polish: ayuda de inclusiones/guías en catálogo, Escape del menú inglés y correcciones puntuales verificadas de Castelo/Oceanário/Café/Barrios/Terremoto/Descubrimientos/Azulejos/Óbidos, más coherencia de Navidad. Sin URLs/títulosSEO nuevos ni migraciones. Aplicaciónd3f0111, Previewnmkxl70h0 READY y seisCI correctos. Build143/TypeScript/lint sin errores; QA remota inglés222/migración1386/técnico1190/Free tours66 pasa.36vistas por entorno a390/412/768/1440 reales sin overflow; menú/calendario inglés/guías verificados.199controlesAST pasan y64de72superficies DOM son idénticas, las otras8 son el alcance editorial expreso. Enlace temporal de Preview autorizado expresamente por José; acceso entregado fuera de Git. Windsor/GSCWizard siguen bloqueados; ceros descartados y plan/conexiones intactos. [Contrato, fuentes y17REVIEW](../docs/entries-mobile-editorial-polish.md). Producciónffe27e6 permanece; Brevo/Clerk fuera de este lote por elección expresa. Sin autorización de merge de118.

## 24 octubre 2026 — Revisión de pendientes tras publicar

Producciónffe27e6 READY reconfirmada; Home/en/Entradas/Free tours200, sitemap104/seis inglesas y robots200. Falta cerrar control de acceso de la ruta de campañas Brevo: el handlerPOST y proxy desplegados no comprueban sesión/rol para esa ruta. No se ejecutóPOST ni campaña; hallazgo de código, sin evidencia de abuso. Clerk privado sigue500. Orden recomendado: autorización Brevo+Clerk, QA móvil real y reservas/comisiones, después Entradas en Preview.17REVIEW no son17páginas rotas; dos fusiones siguenWAIT por decisión, y /quiz404 es deliberado. Varias notas históricas de Preview ya fueron superadas por publicación. [Inventario y criterios de cierre](../docs/remaining-work-2026-10-24.md). Revisión sin cambios de aplicación/configuración o migraciones.

## 24 octubre 2026 — Piloto inglés LIVE; Clerk pendiente aceptado

José autoriza publicar PR116/headf53ba4b mediante merge normal y reparar Clerk después. Mergeffe27e6 confirmado; Vercel dpl_5kX4uJor2dbtbBEU6JZRv4J3YF8U READY/production con alias públicos. QA en dominio: inglés222, preservación española1.659/72, migración1.490/104URLs/16redirects y Free tours66 correctos. Disponibilidad27/10 devuelve3 tours por idioma. Escritorio1440 sin overflow observado; móvil no certificado. /admin y /api/admin/guides siguen500 por configuración Clerk pendiente; no se desactiva autenticación. E019 inicia D0 24/10; reservas/comisiones desconocidas. Siguiente lote recomendado: claridad de Entradas en Preview, sin ampliar catálogo ni URLs. [Publicación y límites](../docs/english-pilot-production.md). Esta nota supera los estados de solo Preview que siguen como historial.

## 23 octubre 2026 — Tours ingleses alineados al diseño español, Preview verificada

D072: José pide igualar estética con español. Cabecera compartida TourismBookingHero, cinco tarjetas con fotografías y acceso general; mismos estilos/grid/botones y navegación visual. Productos ingleses, referido, calendario y contenido práctico conservados; el H1 visible se acorta sin cambiar SEO title/URL. Aplicación76c37d6 / Preview64t3nxhtl READY, seis CI correctos. Build143, TypeScript/lint sin errores; inglés222 y preservación1659/72 local/remota, Free tours66 local y migración1490 local/1386 remota correctos. Estilos computados y fotos comparados con español en escritorio. Tres tours/siete horarios ingleses reales27/10; fecha/ref correctos y cambio de fecha retira resultados. Móvil no certificado por control de viewport no aplicado. PR116 sigue borrador y producción4be9054. [Informe y capturas](../docs/english-tours-visual-alignment.md).

## 23 octubre 2026 — Pulido inglés y reservas, Preview verificada

José pide mejorar estética y facilitar entradas/tours. Aplicación `8d3ff35`, [PR116](https://github.com/josetabares24-png/portugal-autentico-v2/pull/116) borrador: respuestas antes de foto, dos accesos de Home a visitas reales, bloques más compactos, navegación ES conserva artículo. Pena enlaza al mismo producto p1120392 en inglés con partner conservado, comprobado también en navegador. No nuevas URLs ni cambios en español.

QA: build/TypeScript/lint sin errores (un warning previo), inglés208 local/remoto, preservación1.659/72, migración1.490 local/1.386 remota, técnico1.190 local, Free tours66 local;24vistas por entorno sin overflow. GuruWalk real27/10: tres tours por idioma; nueve slots ingleses/ocho españoles, fecha/ref conservados en botones. Los eventos nuevos solo miden dos accesos de Home y dos del itinerario; reservas/comisiones siguen DESCONOCIDAS. [Informe y capturas](../docs/english-pilot-polish.md).

Estado: Preview de aplicación READY y seis checks correctos. Inglés NO publicado. Producción sigue PR115/4be9054 según la última verificación; falta revisión del nuevo candidato y resolver la configuración Clerk privada ya documentada.

## 22 octubre 2026 — Piloto inglés en Preview; gate visual pendiente

HECHO: [PR116 borrador](https://github.com/josetabares24-png/portugal-autentico-v2/pull/116), aplicación `4bffd9c`, seis páginas /en, Preview READY. Inglés149, preservación española1659/72, técnico1190, migración1386 remota, Free tours66 pasan. GuruWalk real27/10: tres tours/nueve horarios por idioma, referido conservado y caché inglesa diferenciada. 24 vistas responsive remotas sin overflow. [Informe y límites](../docs/english-pilot-phase1.md).

RIESGO PREVIO CONFIRMADO: admin/API admin500 en producción y Preview; logs de ambos indican Clerk Missing secretKey. No se desactiva protección; autenticación pendiente de configuración externa y QA autorizado. Producción continúa4be9054/PR115. Inglés no publicado ni aprobado visualmente.

# Current state

## 23 octubre 2026 — Cinco tours ingleses listos en Preview

PR116 sigue en borrador y Preview. D-071 incorpora cinco recorridos ingleses concretos y disponibilidad de esa selección; corrige resultados de fecha anterior al editar el calendario. Aplicación37be060, Preview READY bogpw9m6w y seis CI correctos. QA remota221 inglés/66 free tours/1386 migración/1659 preservación española; build y tests pasan. GuruWalk27/10 devuelve3 recorridos/7 horarios ingleses con fecha/ref correctos. Escritorio revisado; móvil pendiente porque el override del navegador no cambió las dimensiones reales, sin certificarlo ni reutilizar recuentos anteriores. Producción4be9054; piloto inglés sin D0. [Informe](../docs/english-tours-selection.md).

## 22 octubre 2026 — PR115 publicado; piloto inglés en desarrollo

José autoriza explícitamente publicar PR115/head68898f2 por merge normal y empezar inglés. Merge4be9054 a18:08:47UTC, Vercel dpl_aftEFD6LdCAJ44UviPvs1Aa27sUx READY/production con alias públicos. QA posterior editorial1.659/72, migración1.426 y Free tours66 sin fallos. E018 inicia observación; no efecto medido todavía. D068/D069: piloto de seis URLs bajo /en/ en rama separada, sin publicación inglesa autorizada. Baseline español posterior a115 capturado. Build143 inicial; conservación editorial1.659 y técnico1.190/119 correctos. QA final/Preview pendientes. [Informe](../docs/english-pilot-phase1.md). No dominio aparte, slugs españoles movidos o traducción masiva; claves de chat no usadas.


## 22 octubre 2026 — Candidato de entradas y Free tours, sin publicar

Producción sigue en `5d3573d` (PR #113 ya aprobado/fusionado; cierre documental en PR #114). Esta nota supera los estados históricos de solo Preview de ese lote, sin autorizar este nuevo candidato. José pide vender entradas/free tours y confirma que desconoce reservas/comisiones. Auditoría: 69 enlaces reconocidos/100 páginas, sin incidencias de patrocinio/ID; reservas DESCONOCIDAS y Windsor bloqueado por límite de cuenta (ceros no válidos). D-067: tres ofertas existentes trasladadas tras su respuesta y horarios con un botón por destino real; nada de nuevas URLs/indexación o cambios factuales. Build137, TypeScript, lint cero errores/un warning previo, preservación1.659/72, migración1.426, técnico1.130/113, sitemap64/98, navegación171, Free tours66, Tiqets y pruebas3+6 correctos. [Informe](../docs/commercial-booking-audit-2026-10-22.md). Preview48b778d / dpl_8MX88g47VxgX4GFVxFYQZypWBbSd READY, PR115 borrador, cinco checks correctos; remoto editorial1.659, migración1.328, técnico1.130 y Free tours66. Dieciséis vistas remotas sin overflow; tres tours reales/23 de octubre con referido preservado. Capturas en informe. Sin merge ni producción; revisión visual pendiente. Stay22 Spark observado insertando alojamiento en Free tours; sin cambios, opt-out externo por verificar.


## 22 octubre 2026 — José confirma prueba funcional de Planifica

José comunica «si y si sirve ya probe»: prueba real del formulario satisfactoria reportada por el propietario, sin repetir el envío. No inspección independiente de bandeja ni confirmación detallada de ambos emails/Reply-To. D-065 permanece; código probado cd9f8f9, HEAD e9c321b documental y seis checks correctos, PR #113 MERGEABLE/CLEAN en borrador. Sin autorización explícita de merge/publicación del conjunto. Siguiente: aprobación final del lote Home/navegación/Planifica/QA y correcciones de cinco guías; después flujo de publicación y QA de producción. [Registro y límites](../docs/editorial-planifica-contact.md#validación-humana-comunicada).

## 22 octubre 2026 — Planifica como contacto personal verificado en Preview

D-065: José quiere preparar los viajes personalmente. Formulario breve y correo directo, condiciones acordadas antes del plan, sin prometer 24–48 h; recursos propios secundarios. Éxito de envío depende del aviso aceptado para José, confirmación secundaria; no marketing ni emails de QA. Ocho pruebas offline y cinco de mailer correctas; build137, TypeScript, lint cero errores/un warning previo, navegación171, técnico1.130/113páginas y calculadora92. Ocho anchos por entorno sin overflow, teclado/validación nativa sin envío. Preview cd9f8f9 / dpl_Epjg9Ch1r3AsY9H3oi3Hu97nTctF READY, seis checks; navegación171, técnico1.130, calculadora92 y sitemap64/98 URLs correctos también remotos. [Informe](../docs/editorial-planifica-contact.md). URL/canonical/H1/noindex/sitemap intactos. PR #113 sigue en borrador, sin producción ni autorización de merge. Producción consultada sigue5ad2c40 READY. Siguiente: revisión visual conjunta antes de publicar; no interpretar aceptación del proveedor como entrega real comprobada.

## 22 octubre 2026 — QA de Fases 13–18 verificada en Preview

D-064, código 5b83dbc / dpl_By26Cn7YTbCkBNcAEii5GQ87A328 READY; seis checks correctos. Técnico local/remoto 1.130/1.130 en 113 páginas, cero fechas ISO inválidas tras corregir catálogo; publicación de ficha usa fecha original, no modificación. Brevo hints retirados, Home usa calidad admitida y controles cookies de 44 px. Build137, TypeScript, lint cero errores/un warning previo; fechas24/analytics6; migración 1.426 local/1.328 remota, 64 filas de redirects todas 301→200 en un salto. Veinte vistas por entorno desde320 hasta1440, sin overflow/ARIA rota; teclado y controles comprobados. Mediciones de producción: Home98 móvil/99desktop y Metro92 móvil; no CrUX, no efecto del candidato demostrado. [Informe y límites](../docs/editorial-phase13-18-technical-qa.md#cierre-de-preview). Producción comprobada sigue5ad2c40 READY. PR113 en borrador, revisión visual del conjunto pendiente; sin merge/publicación. Mantener WAIT/REVIEW y revisar LCP de Metro con condiciones repetidas tras un eventual despliegue; no afirmar certificación completa de accesibilidad/schema o exactitud de precios.

## 22 octubre 2026 — QA técnico de Fases 13–18 en candidato

D-064: fechas ISO del catálogo, publicación separada de modificación en ficha, hints Brevo retirados, quality Home alineada y controles cookies 44 px. Nuevo smoke 113 páginas/1.130 controles: ocho fallos de plantilla antes, cero después. Build 137, TypeScript, lint cero errores/un warning previo; 24 fechas, seis analytics, migración 1.426, navegación171, blog828/97 sin rotos. PageSpeed sobre producción: Home98 móvil/99desktop, Metro92 móvil; sin CrUX ni prueba de efecto del candidato. [Informe](../docs/editorial-phase13-18-technical-qa.md). Preview/QA remota pendientes; no merge/publicación. Preservar WAIT/REVIEW, URLs y contenido protegido; futura medición repetida del LCP de Metro y revisión visual integral siguen pendientes.

## 22 octubre 2026 — Fase 11 y Free tours verificados en Preview

Código 5b0e210 / dpl_3BfYGzwfVZdBnaMB4P9BA4NuVLeG READY, seis checks correctos. D-062/D-063: bloque de Portugal sin cuatro tarjetas repetidas, Free tours en primer nivel y Home móvil con utilidad antes de reservas, ocho accesos compactos y temporada manual. Perfil de autor revisado/conservado (Fase 12). Navegación local/remota 171/171; Free tours remota 66/66 con siete enlaces afiliados en landing, sin inertes. Build 137, TypeScript, lint cero errores/un warning previo; sitemap 64/64 (98), blog 828/97 sin rotos y migración local 1.426. Dieciséis vistas DOM por entorno sin overflow; clic a Free tours desde móvil/desktop, menú 583 px, ocho href y metadata/schema/H1 de Home idénticos al baseline. [Informe y capturas](../docs/editorial-phase11-home.md#cierre-de-preview). Producción comprobada conserva 5ad2c40 READY y Free tours activo; sin merge/publicación. Revisión visual del conjunto y revisión transversal de Fases 13–18 pendientes; no ejecutar fusiones WAIT.

## 22 octubre 2026 — Home Fase 11 y corrección de Free tours en candidato

José rechaza el bloque de cuatro tarjetas de Portugal y pide seguir otras fases. D-062: lista compacta, H2 menores/rectos y Free tours en primer nivel. D-063: Home adelanta ocho guías, compacta sus accesos móviles y hero; temporada con tres artículos existentes. Metadata/schema/H1 y ocho href de Home idénticos al baseline. Fase 12 inspecciona y conserva la biografía/perfil, sin experiencias nuevas. Build 137, TypeScript, lint cero errores/un warning previo; navegación 171, Free tours 12/12 sin ID local, sitemap 64/64 (98), blog 828/97 sin rotos y migración 1.426. Dieciséis vistas DOM sin overflow. [Informe](../docs/editorial-phase11-home.md). Preview/QA remota pendientes; no merge ni producción. Revisión visual del conjunto y revisión transversal de Fases 13–18 pendientes.

## 22 octubre 2026 — Feedback de navegación verificado en Preview

D-061 cerrada como candidato: código 93c7a5a / dpl_27MhFsLywmBFLycsJLyyB3BSo7ZS READY, seis checks correctos. Escapadas usa la foto de Pena; Entradas está en primer nivel; Planifica abre su página propia y Historias la selección del blog. Smoke editorial local/remoto 152/152; build 137, TypeScript, lint cero errores/un warning previo; sitemap 64/64 con 98 URLs y blog 828/97 enlaces sin rotos. Dieciséis vistas DOM por entorno sin overflow, tres destinos desktop y cuatro móviles comprobados, panel 539 px y Escape/foco correctos. [Cierre y capturas](../docs/editorial-phase9-10-preview.md#cierre-del-ajuste-en-preview). Producción consultada sigue 5ad2c40 READY. PR #113 en borrador; sin merge ni publicación, revisión visual del conjunto pendiente. No iniciar el cuerpo de Home ni ejecutar fusiones WAIT.

## 22 octubre 2026 — Feedback de navegación en revisión

José pide retirar su retrato de Escapadas, aclarar Entradas y separar el destino de Historias/Planifica. D-061: foto del Palacio da Pena en `/portugal` y sus imágenes sociales, Entradas en primer nivel, Planifica a su página existente; Historias mantiene su sección del blog. No URLs nuevas ni cambios de intención/indexación. Cambios locales; build/QA/Preview del código final pendientes. El intento de compilación del 21/10 quedó bloqueado por límite de uso de la revisión automática de permisos; validación retomada el 22/10. PR #113 sigue en borrador y producción no se modifica.

## 21 octubre 2026 — Fases 9–10 verificadas en Preview; revisión visual pendiente

Navegación Lisboa/Escapadas/Historias/Planifica y portada editorial con 22 artículos reales, catálogo/filtros y ocho páginas conservados. Código 69ec128 / dpl_8BzzpxL5djXs3H8DTsDZ5vbKn4oz READY, seis checks correctos. Build 137, TypeScript, lint cero errores/un warning previo; 74 huellas idénticas y nueve archivos protegidos sin cambios. Blog 828 invariantes/97 enlaces sin rotos; sitemap 64/64, 98 URLs. Migración 1.426 local/1.328 remota; nuevo smoke editorial 146/146 en ambos. Dieciséis vistas y trece interacciones por entorno más dos menús abiertos, sin overflow. Paginación HTML completa conserva metadata propia tras clic; estados activos restaurados sin relajar checks. [Informe y antes/después](../docs/editorial-phase9-10-preview.md), D-060, PR #113. Producción comprobada sigue 5ad2c40 READY. Revisión visual de José pendiente según L-003; sin merge/publicación ni cambios del cuerpo de Home. Mantener REVIEW/WAIT y revisar selección estacional antes de publicar.

## 21 octubre 2026 — Fases 9–10: navegación y portada en candidato

Tras «sigue», propuesta funcional Lisboa/Escapadas/Historias/Planifica; portada por necesidades con 22 artículos reales y catálogo/filtros/paginación conservados. Baseline de 74 rutas antes de editar. [Informe](../docs/editorial-phase9-10-preview.md), D-060, PR #113. Cambia cabecera compartida de Preview; cuerpos/metadata/URLs y Home intactos. QA/Preview pendientes; requiere aprobación visual antes de merge según L-003. Sin producción ni nuevas migraciones.

## 21 octubre 2026 — Fase 7D verificada en Preview; correcciones de cinco guías reunidas

Vinos/Gastronomía conservan URLs e intenciones; cuatro/tres bloques corregidos y fuentes añadidas con fechas parciales. Código 1b4c104 / dpl_CzJ8NWfCLGgJiXfAtRe4oZYu3FEV READY, seis checks correctos. Build 137, TypeScript, lint cero errores/un warning previo; blog 828/97 enlaces sin rotos, migración local 1.426, sitemap 64/64. Integridad local/remota 45/45; dieciséis vistas por entorno sin overflow, acordeones y navegación relacionada comprobados. [Informe y capturas](../docs/editorial-phase7d-wine-food-fix.md), D-059, PR #113. REVIEW residual de otros hechos; no fusión con Bacalhau. La Preview incluye también Cascais/Festivales/Monumentos. Producción comprobada conserva 5ad2c40 READY; sin merge. Próximo grupo: propuesta funcional de navegación y portada editorial con contenido real y Preview/aprobación visual antes de merge.

## 21 octubre 2026 — Fase 7D, correcciones de Vinos/Gastronomía en candidato

Vinho Verde corregido como región y diversidad de estilos; consejos de compra/catas sin precios ni gratuidad universal. Gastronomía ajusta promesa a selección real y retira absolutos puntuales de las listas. Cuatro/tres bloques; URLs/intenciones separadas, H1/seoTitle de Vinos intactos y fecha parcial 21/10. [Informe](../docs/editorial-phase7d-wine-food-fix.md), D-059, PR #113. Fuentes primarias añadidas; REVIEW residual de otros datos. QA/Preview pendientes. Sin fusiones, cambios de navegación, merge ni producción.

## 21 octubre 2026 — Fase 7C verificada en Preview, sin publicar

Entradas de Belém corregidas en Monumentos: dos párrafos de veintiuno; títulos/URL/meta conservados, nueve fuentes y fecha parcial coherente. Código 00168de / dpl_AKx7F1tpDE1XSB5iECRMSSczcNfg READY; seis checks correctos. Build 137, TypeScript, lint cero errores/un warning previo; blog 828 invariantes/97 enlaces sin rotos, migración local 1.426, sitemap 64/64. Integridad local/remota 26 controles; ocho vistas por entorno sin overflow. [Informe y capturas](../docs/editorial-phase7c-monuments-fix.md), D-058, PR #113. REVIEW residual; no consolidación. Producción comprobada sigue 5ad2c40 READY; sin merge. Siguiente: Vinos/Gastronomía con fuentes primarias y alcance conservador.

## 21 octubre 2026 — Fase 7C, corrección de entradas de Belém en candidato

Se corrigen en Monumentos las afirmaciones incompatibles de combinado/billete aparte; dos fichas de la taquilla oficial respaldan tarifas base y totales online. Comprobar inclusiones y disponibilidad por fecha, sin certificar reapertura/sesiones ni otros datos del artículo. Dos párrafos de veintiuno; títulos/URL/intención conservados, corrección parcial fechada. [Informe](../docs/editorial-phase7c-monuments-fix.md), D-058, PR #113. QA/Preview pendientes; REVIEW permanece. Sin consolidación, merge ni producción; guía protegida de Jerónimos intacta.

## 21 octubre 2026 — Fase 7B verificada en Preview, sin publicar

Preview conjunta Cascais/Festivales READY: 94e922c / dpl_1pE3XGAGCsffxDFqHH6aKoVoGAwN. Seis checks correctos incluido SEO smoke; build 137, TypeScript y lint 0 errores/1 warning previo; migración local 1.426 y sitemap 64/64. Integridad local/remota 26 controles y 20 vistas en cada entorno sin fallos. [Informe, fuentes y capturas](../docs/editorial-phase7b-festivals-fix.md), D-057, PR #113. H1/meta de Festivales ajustados a selección por temporadas, título HTML/URL/intención conservados y corrección parcial fechada 21/10. REVIEW residual; Novedades separada. Producción comprobada sigue 5ad2c40 READY; sin merge. Siguiente grupo: resolver discrepancia de entradas en Monumentos, sin autorizar consolidación.

## 21 octubre 2026 — Fase 7B, correcciones puntuales de Festivales en candidato

Tras cerrar Cascais se corrigen Santo António/comparación de santos y la afirmación sin respaldo sobre afluencia de junio. H1/meta/tarjeta prometen selección por temporadas; seoTitle, URL/año/intención conservados. Cinco fuentes, incluidas las tres previas y programa EGEAC 2026. Fecha de modificación 21/10 con etiqueta explícita de corrección parcial; no verificación integral. [Informe](../docs/editorial-phase7b-festivals-fix.md), D-057, PR #113. QA/Preview pendientes de cierre; REVIEW permanece por otras afirmaciones, Novedades sigue separada. Sin merge ni producción.

## 21 octubre 2026 — Cascais verificado en Preview; siguiente Festivales

Cierre de Fase 7A: código 9568ed6 / dpl_6py1Yu7FDW8edLcToJr9Uo2Ho6YP READY; cinco checks correctos, migración remota 1.328 sin fallos, comparación DOM siete controles y ocho vistas remotas sin overflow. Clic abre la ficha por libre anunciada; solo cambian explicación y etiqueta del enlace. [Informe y captura](../docs/editorial-phase7a-cascais-fix.md), D-056, PR #113. Producción conserva 5ad2c40; sin merge. José indica seguir el 21/10: siguiente revisión/corrección acotada de Festivales, manteniendo Novedades separada y fuentes por edición. No ampliar a otras migraciones ni navegación/Home sin Preview.

## 20 octubre 2026 — Fase 7A, enlace de Cascais corregido en candidato

José indica «ok continúa». Se aclara únicamente la explicación y etiqueta del enlace final de Cascais: lleva a una ficha para combinar tren/autobús por libre, no a una actividad organizada. Href y ambas URLs conservados; sin cambios de datos, fechas, metadata, canonical, schema o diseño. [Informe](../docs/editorial-phase7a-cascais-fix.md), D-056, PR #113. Validación y Preview pendientes de cierre; sin merge ni producción. Cascais conserva REVIEW por el cluster y D-055 sigue vigente. Después: correcciones puntuales de Festivales, no fusión ni cambio de año automático.

## 20 octubre 2026 — aprobada la conservación temporal de las cuatro URLs

José responde «sí, ahora dime qué sigue» a mantener separadas por ahora Restaurantes/Pareja y Novedades/Festivales. Queda resuelta esa decisión pendiente de D-054: no ejecutar sus dos 301 mientras siga vigente esta excepción. Conservar los cuatro 200 y canonicals propios; las dudas factuales permanecen pendientes y los otros casos REVIEW no reciben autorización de migración. D-055. Próximo lote recomendado: correcciones puntuales de utilidad y exactitud (Cascais, Festivales, Monumentos y Vinos/Gastronomía), con Preview antes de publicación; después propuesta de navegación y portada editorial del blog. Esta respuesta solicita el orden siguiente; no inicia todavía una reescritura ni autoriza merge/producción.

## 20 octubre 2026 — Fase 7 revisada; dos fusiones WAIT por equivalencia incompleta

Siete casos comparados completos con contenido, producción, enlaces y GSC/Windsor hasta 17/10. Restaurantes/Pareja y Novedades/Festivales mantienen WAIT: los destinos no entregan toda la respuesta de las fuentes, y no hay señal suficiente de canibalización. No se revoca la orden de fusión ni se cambian destinos; se reportan las excepciones y el mapa de conservación. Cascais: artículo recomendado para intención general; discrepancia entre enlace comercial y ficha de transporte público. Pastéis: artículo recomendado como referencia, sin retirar ficha ni reactivar alias. [Informe](../docs/editorial-phase7-consolidation-review.md), D-054. [PR #113](https://github.com/josetabares24-png/portugal-autentico-v2/pull/113) borrador; Preview 50c5311 READY, CI correcta, 108 controles y 26 vistas sin fallos. Solo documentación/evidencia; sin nuevas migraciones ni publicación. Resolver esas decisiones antes de avanzar a navegación/Home.

## 20 octubre 2026 — producción verificada tras PR #112

PR #112 fusionada a las 20:47, hora de Lisboa. Producción **5ad2c4083934c2f35e81aba12275566341f219ee**, Vercel **dpl_BdGSFAuvGY1dudTfLHSU6MYdoWes**, READY y alias estabaenlisboa.com verificados. QA posterior: plantilla 1.670/1.670, migración 1.426/1.426, sitemap 64/64 (98 URLs), blog 828 invariantes y 64 vistas responsive sin fallos. Registro definitivo: [cierre del PR #112](https://github.com/josetabares24-png/portugal-autentico-v2/pull/112). Esto supera las notas históricas de solo Preview de Fases 1–6 para el candidato publicado, incluidos D-045 a D-053; no autoriza futuras fases en producción. Aún no existe ventana posterior suficiente para medir efecto SEO.

## 19 octubre 2026 — publicación del candidato autorizada

José solicita publicar todo lo revisado antes de seguir. Alcance: PR #112, aplicación comprobada 3f47e5b y cierres documentales; no nuevas fases, fusiones o correcciones factuales. La restricción previa de solo Preview queda sustituida para este candidato por la instrucción de publicación. [Autorización y protocolo](seo/EDITORIAL-REBUILD-RELEASE-2026-10-19.md). Estado definitivo, SHA/deployment y QA de producción: [registro de cierre de PR #112](https://github.com/josetabares24-png/portugal-autentico-v2/pull/112). Consultarlo antes de afirmar que la publicación terminó o medir impacto; las notas históricas siguientes describen el estado previo.

## 19 octubre 2026 — Fase 6G, historia y cultura

José indica continuar tras eventos. Historia de Lisboa y Fado reciben perfiles culture de seis/cuatro pares; originales/orden/SEO conservados, 27 perfiles en total. Manuelino y Olaias protegidos KEEP. Azulejos, Terremoto y Descubrimientos REVIEW por dudas concretas, sin cambios de contenido ni migración. Preview READY 3f47e5b / dpl_6X8YrbSNybjDXFQwqc97zwTFSyLq: plantilla 1.670 y migración remota 1.328 sin fallos, sitemap 64/64, 36 vistas remotas sin overflow y CI success. [Informe](../docs/editorial-phase6-culture-review.md), D-053. Producción conserva 83ca369. Sin merge ni producción; Fase 7 no se ejecuta automáticamente.

## 19 octubre 2026 — Fase 6F, eventos y temporada

Siete guías vivas y un cuerpo histórico revisados. Se conservan respuestas iniciales útiles: cero cambios de aplicación y 25 perfiles. Óbidos y festivales REVIEW por dudas de edición/comparación; detener solo esas URLs, sin cambios de contenido o SEO. Navidad/Nochevieja protegidas KEEP; Novedades WAIT. Invierno ya es 308 directo a Mejor época y se registra ese alias existente en manifest. Preview de aplicación 9d704c2: QA puntual 76/76 y 28 vistas responsive sin overflow. [Informe y fuentes](../docs/editorial-phase6-events-review.md), D-052. Sin merge ni producción. Siguiente grupo: historia/cultura.

## 19 octubre 2026 — Fase 6E, itinerarios

José indica seguir tras atracciones. Tres perfiles de cuatro/cinco/siete días, seis pares cada uno, conservando reparto, originales y SEO. Uno/dos/tres días, Portugal en una semana e índice KEEP; sin cambios a mapas, cronologías o paradas. Preview READY 9d704c2 / dpl_GZnSH5mkuV75s16x7458GzG1EwwE: plantilla 1.662 y migración remota 1.328 sin fallos; sitemap 64/64 e itinerarios 26/26 tras reintentar dos pruebas interrumpidas por red; 32 vistas responsive sin overflow; CI success. Sin merge ni producción. [Informe](../docs/editorial-phase6-itineraries-review.md). Siguiente grupo: eventos, protegiendo páginas estacionales.

## 19 octubre 2026 — Fase 6D, elección de atracciones

José indica seguir tras comida. Cuatro perfiles manuales: miradores, mercados, lluvia y planes gratuitos, seis pares cada uno. Originales/orden/SEO conservados; sin adaptación masiva de fichas. Oceanário y Castelo REVIEW por campaña de descuento y aviso fechado; Pena/Jerónimos protegidos sin cambios. Preview READY cf8961f / dpl_GTzyYtMsjbRNJHxW6nfvLVGtsEw3: plantilla 1.653 y migración remota 1.328 sin fallos; 40 vistas responsive sin overflow; CI success. Sin merge ni producción. [Informe](../docs/editorial-phase6-attractions-review.md). Siguiente grupo: itinerarios, sin consolidaciones automáticas.

## 19 octubre 2026 — Fase 6C, comida

Continuación de José tras barrios; trabajo iniciado el 18/10 y reanudado el 19/10. Dos perfiles manuales: comer barato y Pastéis, seis pares cada uno, sin reescribir originales ni SEO. Time Out conserva el piloto. Café y gastronomía REVIEW por dudas documentadas; consolidaciones de Fase 7 pendientes. Preview READY ace0d6d / dpl_HTMzZzkyKhak3K3fjSSgvYTwJpes: plantilla 1.641 y migración remota 1.328 sin fallos; 24 vistas responsive sin overflow; CI success. Sin merge ni producción. [Informe](../docs/editorial-phase6-food-review.md). Siguiente grupo: atracciones; proteger páginas recientes y dudas anteriores.

## 18 octubre 2026 — Fase 6B, barrios

José indica seguir tras transporte. Seis perfiles manuales de visita: Baixa, Alfama, Graça, Chiado/Bairro Alto, Mouraria y Parque das Nações. Originales/orden/SEO conservados. Alojamiento KEEP; comparativa general y Belém REVIEW por dudas concretas, sin migración ni cambios en esas páginas. Preview READY 3cad0d8 / dpl_3a2pae6c2bs2K7BgPdBHEbpzfzoC: plantilla 1.635 y migración remota 1.328 sin fallos; 36 vistas responsive sin overflow; CI success. Sin merge ni producción. [Informe](../docs/editorial-phase6-neighborhoods-review.md). Siguiente grupo: comida; conservar pendientes de Fase 7.

## 18 octubre 2026 — Fase 6A, transporte

José autoriza continuar tras la entrega del piloto. Tres adiciones explícitas: aeropuerto, 28E y patinetes. La guía nacional conserva su tabla; Olaias queda para cultura. Sin cambios de URLs, datos originales ni reglas SEO. Preview READY 130b792 / dpl_CHaajzvU7so6wrRCwPCk6gLKyHY4: plantilla 1.617, migración remota 1.328, sitemap 64/64 y 16 vistas responsive sin fallos; CI success. Sin merge ni producción. [Informe](../docs/editorial-phase6-transport-review.md). Siguiente lote: barrios.

## 18 octubre 2026 — Fases 3/4, piloto de siete guías

José autoriza seguir tras Fase 2. Componente Lo esencial semántico y perfiles revisados en Metro, Navegante, pagos, movilidad, Time Out, Oriente y vida nocturna. Sin cambio de URLs/metadata ni rollout. Se conservan artículos originales; Oriente adelanta uso y pagos desplaza disclaimer. Preview READY f51e4ce / dpl_CdFs9k2esuhRaB3jZ9QbC7bYVRyt: plantilla 1.608, migración remota 1.328, sitemap 64/64, 28 vistas responsive sin overflow; CI success. [Informe](../docs/editorial-phase4-review.md). STOP en Fase 5 antes de Fase 6; no merge ni producción.

## 18 octubre 2026 — Fase 2, candidato para revisión

Continuación autorizada por José: fuentes e índice únicos, reservas después de cuerpo y FAQ, retirada del banner editorial automático. 72 superficies comprobadas; sin cambios de URLs ni reglas SEO de Fase 1. Build y QA local/remoto pasan: plantilla 1.443, migración remota 1.328, sitemap 64/64. Preview READY `643683b` / `dpl_HNvQk6YGd1Zx8Wac91G2AUry168K`; CI success. D-045 reemplaza D-039 solo en este candidato. STOP antes de Fase 3, sin merge ni producción. [Informe](../docs/editorial-phase2-review.md).

## 17 octubre 2026 — Fase 1 editorial en rama, revisión de Preview

Las continuaciones de José autorizan Fase 1 con dos límites: fusiones de restaurantes románticos/novedades en WAIT hasta Fase 7 y checkout ya retirado sin reconstrucción. Candidato en `editorial-rebuild`, PR #112: 16 redirects 301, ocho noindex/follow, 98 URLs en sitemap y 17 fichas indexables conservadas. QA local y remoto pasan: Preview `861aa95` / `dpl_Fswp4Rgmsho56SfoF5HRsbFbwfCq`, 1.328 checks remotos de migración sin fallos y sitemap 64/64, más revisión responsive. El enlace temporal fue autorizado expresamente; no se guarda su token en el repo. No merge ni producción. STOP antes de Fase 2. Decisión, evidencia y límites: [[seo/EDITORIAL-REBUILD-PHASE-1-2026-10-17]].

## 17 octubre 2026 — reconstrucción editorial, Fase 0

Auditoría terminada en `editorial-rebuild`, base `83ca369`. No se han cambiado páginas, URLs ni configuración de producción. La instrucción de José es evolucionar hacia una publicación editorial, con fases pequeñas y gates de revisión. Fase 1 no arranca automáticamente por el orden contradictorio de dos consolidaciones y la petición de noindex sobre checkout ya retirado. Informe y plan: [editorial-rebuild-audit](../docs/editorial-rebuild-audit.md). Baseline y decisión: [[seo/EDITORIAL-REBUILD-PHASE-0-2026-10-17]].

Producción confirmada en `83ca369`, READY desde **15/10, 14:21:48 Lisboa**, deployment `dpl_FcVmwVr8u8p5zzdwiUmDNeNo36jz`. Por tanto, E-016 ya está publicado, aunque las notas contemporáneas del 15/10 que siguen abajo aún lo describan como preparado. Clerk ya devuelve noindex/nofollow en su propio host; no introducir un proxy por SEO.

## Actualización 15 octubre 2026 — mejoras del blog en preparación

Petición de José: revisar artículos débiles en Search y mejorarlos. E-016 prepara aeropuerto al centro (96 impresiones / 0 clics / posición 24,11), Metro (1.023 / 3 / 8,77) y Time Out (608 / 4 / 8,80), con datos cerrados 14 sep–11 oct. Rutas/costes, mapa oficial y oferta de puestos, respectivamente; sin cambiar títulos/metas ni URLs. Baseline, criterios y fuentes: [[seo/BLOG-SEARCH-IMPROVEMENTS-2026-10-15]]. Aún sin despliegue; no contar ventana de evaluación desde el push.

La corrección GA4 de PR #109 ya se fusionó en `50be9c2` y se verificó en producción. La revisión visual de Portugal permanece separada en PR #110, pendiente de aprobación de José.

Updated: **2026-10-15**

## GA4 correction published — 2026-10-14

The GA4 history includes localhost and Vercel preview traffic. The finalized-window comparison shows Google clicks growing (52 → 109) while recorded Google organic sessions fall (75 → 45). Collection changed on 2026-09-23 at 15:26 Europe/Lisbon to require explicit consent; do not treat the GA4 drop as proof of an SEO decline. The correction from `codex/ga4-production-consent` restricts tracking to public hostnames and fixes revoke/reaccept behavior while preserving D-024. PR #109 was approved by José, merged as `50be9c2`, and verified on the production deployment `dpl_CjX1k6174H5AE1NedGKqXU4XwYwV` (READY). Baseline, decision, limitations and validation: [[privacy/ANALYTICS-PRODUCTION-HOSTS-2026-10-14]].

## Home PC candidate — 2026-10-07

The desktop audit led to a requested preview on branch `preview/home-pc-rhythm`. It preserves the eight canonical destinations and the brand, reduces the opening and changes the desktop photographic/editorial hierarchy. **José approved publishing the reviewed preview on 2026-10-08 ("Entonces hacemos deploy?").** The approved visual implementation is `8b7040e`; release follows PR #101 and Vercel's normal production deployment from `main`. Approval includes the existing mobile treatment, not a new mobile redesign. E-010's measurement clock starts only after the production deployment is verified. Evidence, baseline and release authorization: [[ux/HOME-PC-PREVIEW-2026-10-07]]. Final merge and deployment evidence belongs to [PR #101](https://github.com/josetabares24-png/portugal-autentico-v2/pull/101).

## Technical base

- Next.js 16.3.5
- React 19.2.3
- TypeScript
- Public article pages are designed to be prerendered/SSG.
- Blog has dedicated article components, related-content logic and a smoke test.
- The repository still contains multiple non-blog product surfaces: itineraries, activities, calculator, ticket hub, planning form, packs and supporting APIs.

## Editorial base

Existing project documentation records **60 published blog entries with explicit editorial content**.

The immediate problem is therefore not "we need hundreds of articles". The first problem is extracting more value from pages that Google already tests.

## Fresh Search Console snapshot

Source: domain property `sc-domain:estabaenlisboa.com`, fetched 2026-09-23 with fresh data enabled.

### 28 days: 2026-08-26 → 2026-09-22

- Clicks: **47**
- Impressions: **6,111**
- CTR: **0.77%**
- Average position: **12.84**

### Previous 28 days: 2026-07-29 → 2026-08-25

- Clicks: **49**
- Impressions: **4,749**
- CTR: **1.03%**
- Average position: **11.62**

### Direction

- Impressions: **+28.7%**
- Clicks: **-4.1%**
- CTR: **-0.26 percentage points**
- Average position: about **1.22 positions worse**

Interpretation: visibility expanded, but clicks did not keep pace. This reinforces the need to improve query fit, snippets and page-1/page-2 opportunities rather than redesigning the site.

## Last 7 days vs previous 7

### 2026-09-16 → 2026-09-22
- 1,120 impressions
- 13 clicks
- 1.16% CTR
- 9.73 average position

### 2026-09-09 → 2026-09-15
- 1,085 impressions
- 10 clicks
- 0.92% CTR
- 11.52 average position

Short-term direction improved, but one week is not enough to declare recovery.

## Blog dominance

In page-dimension rows for the 28-day window:
- blog URLs: **5,301 visible page-impressions and 42 clicks**
- non-blog URLs: **962 visible page-impressions and 5 clicks**

That is roughly **85% of visible page-impressions** coming from blog URLs.

Search Console aggregation can differ by dimension, so use this as directional evidence, not as a property-total reconciliation.

## Highest-value current opportunities

| Page | Impressions | Clicks | CTR | Position | Initial class |
|---|---:|---:|---:|---:|---|
| /blog/como-moverse-por-lisboa | 788 | 4 | 0.51% | 9.79 | high impressions / low CTR |
| /blog/como-pagar-en-portugal | 708 | 6 | 0.85% | 6.99 | page 1 / low CTR |
| /blog/time-out-market-lisboa | 518 | 6 | 1.16% | 8.75 | page 1 / observe |
| /blog/estacion-oriente-lisboa | 494 | 4 | 0.81% | 9.74 | page 1 / low CTR |
| /blog/arquitectura-manuelina-lisboa | 242 | 1 | 0.41% | 8.99 | page 1 / low CTR |
| /blog/aeropuerto-lisboa-al-centro | 201 | 1 | 0.50% | 15.77 | page 2 push |
| /blog/tram-28-historia-guia | 183 | 0 | 0% | 17.53 | page 2 push |
| /blog/barrios-imprescindibles | 161 | 3 | 1.86% | 16.86 | page 2 push |
| /blog/mejores-apps-lisboa | 143 | 1 | 0.70% | 5.56 | protect / CTR opportunity |
| /blog/lisboa-vs-porto | 122 | 0 | 0% | 13.69 | page 2 push |

## Important caution

Several priority pages were changed around 2026-09-21 according to existing project documentation. Do not immediately rewrite them again. First verify the production SHA/date and collect a clean post-change observation window.

Production/deployment status is a variable to verify before assigning causality to Search Console movement.

# Sprint SEO del 18/12/2026: indexación, artículos rescatados y snippets

**Encargo de José** (con el export de Indexación, `Estaba_indexa.zip`): «Según todo lo analizado haz todas las mejoras […] actuar como líder seo para que mi página multiplique y tengamos ingresos reales utiliza apis aprobadas y tu decide lo que quieras solo dame propuesta visual antes de main».

Va en la rama `claude/peaceful-galileo-7kbdde`, sin merge. Decisión D-098 y experimentos E-033 y E-034.

## 1. Qué dice el export de Indexación (HECHO)

El export solo trae recuentos por motivo, no la lista de URL. A 14/12/2026 había 150 páginas indexadas y 44 sin indexar.

| Motivo | Páginas | Validación |
|---|---:|---|
| Página con redirección | 14 | No iniciada |
| Excluida por `noindex` | 3 | No iniciada |
| No encontrada (404) | 2 | No iniciada |
| Rastreada: actualmente sin indexar | 15 | Iniciada |
| Descubierta: actualmente sin indexar | 10 | — |
| Indexada sin contenido (no crítico) | 1 | No iniciada |

- El 8/12 se pasa de 33 a 44 sin indexar, justo cuando Google descubre las páginas en inglés y portugués. Las indexadas suben de 117 (24/11) a 150.
- **Las redirecciones (14) y los `noindex` (3) son intencionados.** Las 13 URL antiguas con impresiones se comprobaron con curl el 18/12 y redirigen bien. Los `noindex` son páginas legales, /faq y utilidades.

## 2. Diagnóstico por motivo

| Motivo | Lectura | Tipo | Acción |
|---|---|---|---|
| 404 (2) | /quiz, retirado en junio, y `/blog/oriente-estacion-estacao-lisboa-tren-autobus-metro-es.html`, que tenía 1 impresión. | HECHO, según el export de Rendimiento. | Oriente .html pasa a 301 hacia /blog/estacion-oriente-lisboa. /quiz se queda en 404: el embudo ya no existe y no hay destino equivalente. |
| Indexada sin contenido (1) | Casi seguro `clerk.estabaenlisboa.com`, con 219 impresiones y 5 clics, que no tiene contenido propio. | HIPÓTESIS fuerte. | Lo tiene que hacer José: borrar el registro DNS de Clerk y la cuenta, pendiente desde D-077. |
| Rastreada sin indexar (15) | Encaja con el lote de marzo de 2026 escrito con IA. Señales: títulos en Title Case, entradas genéricas, seoTitle débil y pocos enlaces de entrada. | HIPÓTESIS, porque el export no trae URL. | Se rescatan los artículos con interés de búsqueda y se fusiona el que duplica a otro. Ver el apartado 3. |
| Descubierta sin indexar (10) | Probablemente las 11 páginas en/pt de diciembre que no tienen ninguna impresión. | HIPÓTESIS. | Esperar. Son recientes y en Preview no se puede hacer nada útil. |

**Síntomas en el export de Rendimiento a 6 meses:**
- Cero impresiones: gastronomia-portuguesa-guia, terremoto-lisboa-1755, novedades-lisboa-2026 y vinos-portugueses-guia.
- Casi cero: monumentos (2), pasteles-de-belem (3), festivales (4), excursiones (17), historia y lisboa-en-pareja.

**Rastreo propio de producción, 150 URL del sitemap:**
- todas responden 200;
- ningún enlace interno apunta a una redirección o a un 404;
- canonical y hreflang correctos, con x-default;
- ningún título duplicado.

El problema no es técnico. Es de calidad y de señal.

## 3. Autoprompt y cuestionamiento

**«¿Reescribo los 15 artículos?»** No. Sin la lista de URL sería trabajar a ciegas y meter mucho cambio a la vez, que no se puede atribuir (L-004). Se eligen los que tienen demanda demostrable en las consultas o encajan con la venta:
- gastronomía, terremoto y vinos, que tienen cero impresiones;
- bacalhau, con 900 impresiones y posición 9,6.

**«¿Borro novedades-lisboa-2026?»** Tiene 0 impresiones en 6 meses y ningún enlace de entrada. Su contenido (qué pasa en Lisboa en 2026) ya lo cubre mejor /blog/festivales-eventos-lisboa-2026. AGENTS.md pide revisar Search Console, enlaces y destino antes de redirigir:
- sin demanda;
- sin enlaces;
- destino equivalente.

Se fusiona con un 301 y no se borra contenido útil. Estaba en `deferredRedirects` como «WAIT: revisión editorial completa en Fase 7». Esa revisión es esta.

**«¿Cambio el título de metro y transporte, que tienen el peor CTR?»** No. Codex los tocó el 17/12 (`6bba57e`). Cambiarlos ahora mezclaría dos cambios en la misma ventana. El CTR del metro (0,22 %) se explica porque el snippet ya da el horario, así que hay cero clics, y porque las consultas de «mapa/plano» no encuentran un plano en la página. Queda como propuesta: un plano propio en SVG o el de Commons, «Lisbon metro.svg» (CC BY-SA 3.0, 2014; la red no cambia desde 2012). Commons respondió 429 desde este entorno.

**«¿Mantengo las mayúsculas inglesas porque el slug no cambia?»** Las paso a frase normal: «Los 15 Monumentos de Lisboa que No Te Puedes Perder» suena a traducción automática, y L-002 dice que si José no lo diría así, no se publica así.
- Se descartó el conversor automático porque destrozaba nombres portugueses («cais do sodré»).
- Se aplicaron 25 cambios revisados uno a uno. Cada uno comprueba que el `id` del encabezado, y por tanto el ancla, no cambia.
- Los encabezados con «—» conservan la raya: la plantilla parte el título en título y entradilla. Los dos puntos cambiaban el aspecto.

**«¿Meto widgets de GetYourGuide en todos los artículos de comida?»** No (L-009 y D-097). Solo se añade el tour gastronómico, un producto que ya existe, en el módulo final de la guía de gastronomía. Es exactamente lo que trata el artículo. Ningún proveedor ni producto nuevo.

**«¿Toco los experimentos protegidos?»** No: E-006 (cafés) y E-007 (comer barato) no cambian. Solo cambia el texto de dos tarjetas «Relacionadas», que viene del catálogo, y no afecta al bloque de reservas que se mide.

## 4. Cambios en la rama

**Redirecciones** (`src/data/seo-url-policy.json`):
- `/blog/oriente-estacion-estacao-lisboa-tren-autobus-metro-es.html` → `/blog/estacion-oriente-lisboa`
- `/blog/novedades-lisboa-2026` → `/blog/festivales-eventos-lisboa-2026`. Sale del catálogo y de «Relacionadas». El sitemap pasa de 150 a 149 URL.

**Artículos rescatados**, con título, seoTitle, meta, entrada reescrita con voz humana y dateModified a 18/12:
- **Terremoto de 1755.**
  - Magnitud corregida a «estimada en torno a 8,7» en lugar de «8,5».
  - Nuevo párrafo sobre Quake con el precio oficial verificado el 4/12: de 23,50 a 29,50 €, hora reservada, sin menores de 4 años.
  - Enlace a la Baixa.
- **Comida típica portuguesa.** Nuevo enfoque de consulta («comida típica») y tour gastronómico en el módulo final (GetYourGuide, afiliado, producto existente).
- **Vinos portugueses.** Se quitó un superlativo sin fuente y se reescribió un párrafo del Oporto que se contradecía.

**Snippets** (motor de decisión A, posición 4–10 con CTR flojo):
- bacalhau: 900 impresiones, 2 clics, posición 9,6;
- monumentos;
- descubrimientos: 218 impresiones, posición 7,5;
- pasteles de Belém.

**Enlaces internos hacia páginas con poca señal o con venta:**

| Desde | Hacia |
|---|---|
| Manuelino | Jerónimos entradas |
| Manuelino | Torre de Belém |
| Baixa | Terremoto |
| Time Out Market | Comida típica |
| Cómo pagar | Volta (devolución de envases) |

**Títulos en frase normal:** H1 y encabezados de descubrimientos, azulejos, monumentos, Belém, festivales, mejor época, terremoto, vinos y bacalhau. El catálogo `blog-posts.ts` queda sincronizado.

**Tests:** `test-blog-chronology` baja el mínimo a 76 artículos, con un comentario que remite a D-098.

## 5. Qué es cambio visual (L-003)

Los bloques de enlace nuevos y el módulo de reserva de gastronomía añaden elementos a la página. Las capturas antes/después en móvil (390) y ordenador (1440) están en `docs/qa/2026-12-18-seo/`:
- `compare-*`: misma sección y mismo tamaño, producción a la izquierda y rama a la derecha;
- `antes-*` y `despues-*` por separado.

Los títulos en frase normal solo cambian el texto, pero también se ven en las capturas. **Nada se fusiona sin el visto bueno visual y la autorización de José.**

## 6. Comprobaciones

- `tsc`, `lint` y `build` correctos (con `GURUWALK_AFFILIATE_REF`).
- Smokes contra el build local, todos correctos: seo-migration, sitemap, titles, blog, editorial-navigation, technical-quality, free-tours, tiqets, grok-redesign, grok-rendered, english-pilot, activities y traveler-guides.
- Tests correctos: booking-search, analytics, editorial-date, blog-chronology, free-tour-options, english-bookings y english-tours.
- `smoke:editorial-template` necesita una foto previa que no está en el repositorio. Se hizo una de producción y se comparó el DOM de los 80 artículos. Solo cambian:
  - las páginas tocadas;
  - los títulos de las tarjetas «Relacionadas»;
  - Nochevieja, por D-097.
- 301 comprobados en local; la página de gastronomía responde 200.

## 7. Lo que no se hizo y por qué

- **Plano del metro.** Es una propuesta visual y Commons limita las descargas desde aquí.
- **Consolidar /actividades.** Son 300–550 palabras y la pareja /blog/pasteles-de-belem y /actividades/pasteis-de-belem canibaliza. Requiere decidir qué hace /actividades: hoy tiene `noindex` como índice y sus fichas tienen poca demanda.
- **Torre de Belém en /actividades.** Tiene 1.919 palabras pero solo 20 impresiones, en posición 52. Hay que investigar la intención («torre de belém entradas» lo ganan la web oficial y los marketplaces) antes de tocarla.
- **Guías de febrero y marzo de 2027.** La evidencia es que lisboa-en-enero tiene 1.864 impresiones. Es contenido nuevo y va en propuesta aparte.
- **Traslado desde el aeropuerto como producto.** Hay 1.274 impresiones sin producto. Es un producto comercial nuevo y, por L-009, necesita la aprobación de José.
- **/quiz.** Se queda en 404 intencionado.
- **DNS de Clerk.** Acción de José.

## 8. Valoración y siguientes pasos (respuesta a José, 18/12)

**Revisión página a página en Notion:** «Estaba en Lisboa → Revisión 18/12 · Páginas cambiadas (pendientes de tu OK)», con 21 páginas: 15 de este sprint y 6 de D-097.

**Nota por área (OPINIÓN, no métrica).** Antes = producción el 18/12; después = la rama si se aprueba. La prueba real es Search Console a +28 días (E-033, E-034).

| Área | Antes | Después | Motivo |
|---|---:|---:|---|
| SEO técnico | 8 | 8,5 | Rastreo limpio y la 404 de Oriente arreglada; falta el DNS de Clerk |
| Indexación y calidad del catálogo | 5 | 6 | 3 de unos 15 rescatados y novedades fusionado |
| Snippets y CTR | 6 | 6,5 | 4 snippets; metro, el peor CTR, sin tocar a propósito |
| Enlaces internos | 6,5 | 7 | 6 enlaces hacia páginas débiles o con venta |
| Contenido y voz humana | 6,5 | 7 | Las guías nuevas son buenas; el lote de marzo sigue sonando a IA |
| Conversión e ingresos | 5 | 6 | Con D-097. Los free tours son la única señal comercial clara |
| Medición | 6,5 | 7 | Evento `search` de D-097; Search Console sigue a mano |
| Diseño y experiencia | 8 | 8 | Sin rediseño |
| Idiomas (en/pt) | 5 | 5 | 11 páginas sin impresiones todavía |
| Identidad de marca | 7 | 7 | La voz de José está en las guías nuevas y falta en el lote antiguo |

**Cuánto se reescribió de verdad (HECHO):**

| Artículo | Palabras nuevas o reescritas |
|---|---|
| gastronomía | 71 de 682 (10 %) |
| terremoto | 136 de 1.073 (13 %) |
| vinos | 111 de 487 (23 %) |

El resto del cuerpo es el texto anterior. Los títulos y las mayúsculas son un cambio mecánico, no de voz.

**Lo que se pasó por alto:**
- Superlativos sin fuente en descripciones que ve Google:
  - descubrimientos: «Lisboa era la capital del mundo»;
  - Belém: «la pastelería más famosa del mundo».
- El cuerpo de monumentos y descubrimientos sigue siendo el texto antiguo.
- Ninguno de los artículos rescatados tiene una experiencia propia de José, y no se puede inventar.
- Fotos poco propias: descubrimientos usa un paseo en barco; vinos, una foto genérica.

**Repositorios:** solo `josetabares24-png/portugal-autentico-v2`. No hizo falta ningún repositorio externo ni dependencias nuevas.

**Propuestas siguientes**, por orden de evidencia:
1. Plano del metro: 3.602 impresiones y 0,22 % de CTR.
2. Search Console por API, para dejar de depender de ZIP manuales. Requiere la autorización de José.
3. Rescate del resto del lote de marzo y quitar los superlativos.
4. Guías de febrero y marzo de 2027. Evidencia: enero tiene 1.864 impresiones.
5. Festivales 2027, porque la página actual dice 2026.
6. Lisboa en Semana Santa 2027. HIPÓTESIS: el pico del puente de diciembre sugiere que los puentes españoles tiran de la demanda.
7. Fusionar las dos páginas de los Pastéis.
8. Producto de traslado desde el aeropuerto: 1.274 impresiones. Requiere aprobación por L-009.

## 9. Tanda 2: guías viejas con voz humana (D-099, E-035)

José, después de la valoración: «Puedes rescatar más artículos? Soluciona guías viejas darle voz humana, mejórame ventas».

**Autoprompt usado en cada guía:**
- ¿Lo diría José hablando con alguien? Si no, fuera.
- ¿Cada dato está en una fuente del repo (`bookings.ts`, otra guía revisada, la lista de fuentes)? Si no, se quita o se dice con cautela.
- ¿Qué buscaba la persona que llegó desde Google y lo encuentra en las dos primeras líneas?
- ¿Hay una entrada que ya vendemos y que resuelve lo que cuenta la guía?

**Cuestionamiento:** se descartó tocar el snippet de alojamiento. Está en posición ~60 para «dónde alojarse en Lisboa», y un título nuevo no arregla eso. Pide una reescritura propia en la tanda 3.

**Lo que cambia:**
- **Monumentos:** cuerpo reescrito.
  - Torre 1514–1520.
  - Precios del castillo, Padrão y Carmo, con los datos de `bookings.ts`.
  - Tip de «cierran los lunes» arriba.
  - Enlace a Sintra.
  - Módulo final Jerónimos + Torre.
- **Descubrimientos:** de mito a historia.
  - Sagres contado como leyenda.
  - Sección «Lo que costó a otros pueblos».
  - Qué ver en Belém con precios.
  - Enlace a «Belém antes de 1940».
  - Módulo final Jerónimos + Torre.
- **Belém:** título a «qué ver en Belém».
  - Cómo llegar (15E o tren).
  - Tip de los lunes.
  - Torre 1514–1520.
  - Pastéis sin mitos.
  - Ruta de medio día sin el restaurante sin verificar.
- **Excursiones:** la descripción ya no promete Fátima; título y meta nuevos; fuera clichés.

**Capturas:** `docs/qa/2026-12-18-tanda2/` (4 vistas × móvil y ordenador, antes y después).

**Comprobaciones:**
- typecheck, lint y build;
- cronología (76);
- smokes: titles, seo-migration (149 URL), sitemap, blog, editorial-navigation, technical-quality, free-tours, tiqets, grok-redesign, grok-rendered, english-pilot, activities, traveler-guides e itineraries. Todos sin fallos.

**Hoja de ruta hacia 1.000 clics al día y la web a 9:** [ROADMAP-1000-CLICS](2026-12-18-ROADMAP-1000-CLICS.md).

## 10. Tanda 3: guías de entradas con datos de 2027 (D-100, E-036)

José: «Si» a la tanda 3 propuesta (Regaleira, Pena, Jerónimos y manuelino) y «Continua».

**Por qué estas cuatro:** son las guías sin revisar con más impresiones (6.249 entre las cuatro) y todas están en posición 7–8. Ahí el título y la meta mandan en el clic. Tres son de compra de entrada.

**Autoprompt usado:**
- ¿El precio, el horario y las condiciones son los de la web oficial de hoy, y lo serán dentro de dos semanas?
- Si algo cambia el 1 de enero, ¿lo digo con las dos fechas en lugar de esconderlo?
- ¿El título responde a la consulta con un dato (precio, «oficial», «menores gratis») en lugar de un año?
- ¿Recomiendo comprar donde le conviene al lector, aunque no sea donde gano comisión?

**Cuestionamiento:**
- ¿Poner «2027» en el título de la Pena el 18/12? Sí. Los precios de 2027 ya son oficiales y quien busca ahora viaja en enero o después. Para quien va antes del 31/12, el cuerpo dice qué vale hasta esa fecha.
- ¿Avisar de que con menores conviene la web oficial, y no Tiqets? Sí. Es verdad, y una recomendación que luego no se cumple cuesta más confianza que una comisión.
- ¿Reescribir el manuelino entero? No. Ya tenía voz humana y datos con fuente desde septiembre. Su problema es el CTR: definición arriba, título y meta.
- ¿Un módulo nuevo en el manuelino? Solo como alternativa plegada del módulo que ya existe, y con capturas para que José decida.

**Lo nuevo y verificado:**
- Parques de Sintra: menores de 18 gratis desde el 1/1/2027; parque a 15 €; sin billete familia en la essencial y la de parque; las entradas compradas en 2026 se pueden mover hasta el 31/03/2027.
- Regaleira: los mismos precios de enero de 2026; no aplica la gratuidad de Parques de Sintra; el aviso del acuario ya no está en la portada.
- Jerónimos: 18 €, mismos horarios y cierres. Torre: 15 €.
- Tiqets: los precios en USD que devuelve la ficha equivalen a los mismos euros de octubre (22,40 €, 19,50 € y 34 €). No se cambian las fechas de consulta de Tiqets porque no se vieron en euros.

**Capturas:** `docs/qa/2026-12-18-tanda3/` (Pena arriba, tabla de la Pena, Regaleira arriba y final del manuelino; móvil y ordenador; antes y después).

**Comprobaciones:**
- typecheck, lint y build; cronología (76);
- smokes sin fallos: titles, seo-migration (149 URL), sitemap, blog, editorial-navigation, technical-quality, free-tours, tiqets, grok-redesign, grok-rendered, english-pilot, activities, traveler-guides e itineraries;
- `smoke:editorial-template` no arranca porque falta `.snapshots/editorial-phase2-dom-base.json` en el repo. Ya pasaba antes de esta tanda.

## 11. Tanda 4: Óbidos, alojamiento y retirada de la casa de Cristiano Ronaldo (D-101, E-037)

**Autoprompt usado:**
- ¿Esta página la busca alguien que va a viajar? Si no, ¿por qué la mantenemos?
- ¿El dato de transporte es el de hoy (horario de CP desde el 13/12) y no el de cuando se escribió?
- ¿Respondo arriba, en una línea, lo que pregunta la consulta («cómo llegar», «qué zona elegir»)?
- ¿Recomiendo algo que José no ha probado? Si es así, fuera.

**Cuestionamiento:**
- ¿Borrar la casa de Cristiano con 1.580 impresiones? Sí. Son búsquedas de famosos, sin intención de viaje, y diluyen el tema del sitio. Una 301 a Cascais conserva lo poco que tenga de enlaces sin prometer lo mismo.
- ¿Cambiar el H2 de Óbidos que nombra la Rápida Verde? No. Tiene impresiones y el bloque de Óbidos se ancla en él.
- ¿Poner la cifra de la tasa turística? No. La web municipal no se pudo leer y no se inventa; se dice que existe y que hay que mirarla en la reserva.
- ¿Recomendar hoteles concretos? No. José no ha dormido en ellos; el módulo Stay22 busca por barrio.
- ¿Tabla de 12 zonas en móvil? Se queda, pero sin la columna «Va bien para», que repetía la respuesta corta. Así cada tarjeta es más corta.

**Capturas:** `docs/qa/2026-12-18-tanda4/` (alojamiento arriba y final; Óbidos arriba; móvil y ordenador; antes y después).

**Comprobaciones:**
- typecheck, lint y build; cronología (75);
- smokes sin fallos: titles, seo-migration (148 URL, 20 redirecciones), sitemap, blog, editorial-navigation, technical-quality, free-tours, tiqets, grok-redesign, grok-rendered (26: una comprobación menos porque salió la ficha de fotos de Cristiano), english-pilot, activities, traveler-guides, itineraries y calculadora;
- tests: booking-search, editorial-date, analytics y free-tour-options;
- la URL de Cristiano responde 301 a `/blog/que-ver-cascais-desde-lisboa`.

## 12. Tanda 5, parte 1 (D-104, E-039), 19/12/2026

- **Lisboa u Oporto.** Título y meta con «Oporto», que es como se busca en España, y una respuesta en la primera frase: «Primera vez y cuatro días o menos: Lisboa». Tiempos de tren del horario de CP del 13/12. Antes: 218 impresiones en 6 meses, posición 13.
- **15 errores.** Meta con cuatro errores concretos en lugar de «Consejos actualizados para 2026», que caducaba el 1/1.
- **Enlaces:** tres nuevos, cada uno donde responde a la siguiente pregunta del lector.
- **Operación 2027.** No se cambia ningún título con precio: falta la tarifa suelta de 2027 de Carris y Metro. Checklist en `07-NEXT-ACTIONS.md`.

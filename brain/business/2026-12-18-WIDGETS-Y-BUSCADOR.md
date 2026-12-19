# Reservas en el punto de decisión: buscador, horas de free tour y alojamiento en Nochevieja

**Fecha:** 18/12/2026 · **Decisión:** D-097 · **Experimento:** E-032 · **Estado:** Preview, sin merge.
**Petición de José:** después de la propuesta estratégica de Codex («de un 8,1 a un 9»), «Hazlo e incluye widget de ticket guruwalk o getyourguide donde creas conveniente para mejorar conversión».

Parte de main en `833ada8`, el último cambio de Codex: buscador conectado a 30 productos, `affiliate_view` y `booking_slot`. Ver [2026-12-18-RESERVAS](2026-12-18-RESERVAS.md). Esta nota no repite ese trabajo.

## Diagnóstico

| Superficie | HECHO antes del cambio | Problema |
|---|---|---|
| Buscador de la portada | De las consultas de ejemplo de Codex, cinco daban «No encontré una coincidencia»: «Entradas para el Oceanário mañana», «… con niños», «Dónde escuchar fado en Lisboa», «Reservar entradas para los Jerónimos mañana» y «Tours por Belém en español». Lo mismo pasaba con «tour en español», «entradas castillo hoy», «mejores miradores» y «tram 28». «navidad» abría antes «Dulces de Navidad» que la guía de Navidad. | Las palabras de día, compañía o idioma no estaban en el catálogo y anulaban la búsqueda entera. |
| Navidad (2.º artículo por clics en noviembre, 44) | El free tour por el centro solo aparecía al final, después de las preguntas frecuentes. Era un botón a la lista de GuruWalk, sin horas. | El texto propone un paseo de tarde para ver las luces, pero la reserva estaba unas doce pantallas de móvil más abajo. |
| Nochevieja (3.º, 32 clics) | El bloque de alojamiento por barrio salía al final. La sección «Dónde dormir» terminaba con «al final de esta guía puedes ver qué queda libre». | El lector que decide dónde dormir tenía que saltarse el resto de la guía. |

Fuente de los clics: el resumen de Search Console de noviembre que pegó José (propuesta de Codex). Total: 317 clics.

## Qué se hace (Preview)

1. **Buscador** (`src/lib/booking-search.ts`, `GrokQuickSearch.tsx`)
   - Día, compañía, idioma y palabras de pregunta matizan la búsqueda en vez de bloquearla.
   - «tour/visita guiada/recorrido» con un barrio lleva a la ruta de free tours de ese barrio.
   - «hotel» o «dormir» con «Nochevieja» lleva al bloque de alojamiento de Nochevieja.
   - «entradas con niños» lleva a la guía con niños, al Oceanário y al zoo.
   - Nuevas entradas de guía para Navidad, Nochevieja y el tranvía 28.
   - Un título que empieza por lo buscado se ordena antes. Ahora «miradores» abre «Miradores de Lisboa».
   - Nuevo evento `search` (con consentimiento) con el texto normalizado, si hubo resultado y el destino.
   - Test: `npm run test:booking-search`, con 12 casos nuevos.
2. **Horas de free tour dentro del artículo** (`ArticleFreeTourDates.tsx`, opción `liveDates`)
   - Es el buscador por fecha de /free-tours-lisboa en pequeño: misma API, mismos tres recorridos en español y los enlaces de GuruWalk con nuestro ref, sin tocarlos.
   - Se activa solo donde el bloque ya vendía «Lisboa imprescindible»: Navidad, Barrios imprescindibles y Chiado y Bairro Alto.
   - El botón de siempre sigue debajo y funciona sin JavaScript ni cookies.
3. **Posición** (`contextual-booking-placements.ts`, mecanismo de D-067/D-075)
   - Navidad: el free tour pasa al cierre de «Las luces de Navidad».
   - Nochevieja: el alojamiento pasa al cierre de «Dónde dormir si vienes por la Nochevieja», y la frase de esa sección dice ahora «aquí debajo».
   - Cada artículo sigue con un bloque en el cuerpo y uno al final.

## Por qué GuruWalk y no un widget de GetYourGuide

- **Datos.** Free tours es la única señal comercial clara (23 de 33 clics de afiliado medidos, [AFFILIATE-STRATEGY](AFFILIATE-STRATEGY.md)). De GetYourGuide no hay datos de conversión.
- **Consentimiento.** El widget de GetYourGuide solo carga si se aceptan las cookies. Quien las rechaza ve un hueco. Las horas de GuruWalk vienen de nuestra API y se ven siempre (los eventos sí exigen consentimiento).
- **Diseño.** El iframe de GetYourGuide trae su propio diseño. D-031 y D-042 lo limitan a «Qué ver» y lo sacan del catálogo.
- **Productos.** El widget de GuruWalk no da de alta nada nuevo (L-009): son los recorridos que ya vendemos.
- **Cuándo revisarlo.** Si los datos de E-032 o del panel de GetYourGuide muestran reservas en algún producto suyo (fado, crucero, tour gastronómico), se puede probar su widget en esa ficha concreta, con aprobación visual.

## Qué no se ha hecho y por qué

- **17 páginas sin indexar.** Hace falta la exportación de Search Console (Indexación → Páginas) con la lista de URL y el motivo. Sin ella sería adivinar.
- **Datos de Navidad y Nochevieja.** Codex los actualizó el 17/12 (`5953266`). Quedan pendientes el cierre del mercado del Rossio (22/12) y los avisos de transporte de Nochevieja (antes del 31/12).
- **Imágenes de redes de más de 1 MB.** Están anotadas por Codex y quedan para otra tanda; no cambian lo que ve el lector.

## Validación local

- `npm run build` con el ref público de GuruWalk.
- API de free tours simulada con la respuesta real de producción del 19/12. En local no hay credenciales de GuruWalk.
- Capturas antes/después en `docs/qa/2026-12-18-reservas/` (JPEG):
  - El «antes» es producción (`833ada8`, idéntico a main).
  - El «después» es esta rama.
  - Las de «horas» muestran el estado tras pulsar «Ver horas en español». No tienen pareja «antes» porque ese estado no existía.
- Pruebas del widget: 36 casos, todos bien. Tres artículos, tres estados (horas, día sin salidas, error de la API) y anchos de 320, 390, 768 y 1440 px. En todos: un solo buscador, el botón de siempre presente, sin desbordes horizontales ni errores de consola, y enlaces con `ref`, `sponsored` y nueva pestaña.
- typecheck y lint sin errores.
- Tests unitarios: `test:booking-search`, `test:analytics`, `test:free-tour-options`, `test:blog-chronology` y `test:editorial-date`.
- Smokes:
  - técnico: 165 páginas, 1.980 comprobaciones, 0 fallos;
  - títulos: 19/19;
  - blog: todas las invariantes;
  - free tours: 66/66;
  - navegación editorial: 205 comprobaciones, 0 fallos;
  - Grok: 45/0;
  - sitemap: 69/69 (150 URL);
  - migración SEO: 2.011 comprobaciones, 0 fallos.
- `smoke:editorial-template` sigue sin poder ejecutarse porque falta `.snapshots/editorial-phase2-dom-base.json`, como ya pasaba antes (D-088).

## Maqueta del widget de GetYourGuide (solo Preview)

José pidió ver los widgets: «me interesa los widgets mándame una previa a ver».

- **Dónde.** Para comparar, la Preview pinta el widget oficial de GetYourGuide de la excursión a Sintra, Pena, Regaleira, Cabo da Roca y Cascais (`t440176`, la misma actividad que el botón). Va en «Excursiones desde Lisboa», dentro del bloque y encima del botón. Opción `gygWidgetTourId`; campaña `blog_excursiones-desde-lisboa_widget`.
- **Consentimiento.** Solo aparece tras aceptar las cookies, porque su script mide. Sin aceptarlas, el bloque queda como siempre.
- **Medición.** Los clics dentro del iframe no llegan a nuestro `affiliate_click`; solo los ve el panel de GetYourGuide, por la campaña.
- **Estado.** Es maqueta para decidir. No está autorizada para producción.

- **Retirada antes del merge (18/12, D-102).** José autorizó publicar D-097 a D-101, pero la maqueta no formaba parte de esas decisiones y GetYourGuide sigue descartado por ahora (L-009). El código se quitó antes de fusionar; vuelve revirtiendo el commit de retirada si José lo aprueba.
- **Vuelve a la rama (19/12, D-103).** José pidió «Súbelo». El código está restaurado y probado; se fusiona cuando confirme, sabiendo que contradice la regla de «widget solo en Qué ver».
- **Publicado (19/12, D-103).** José vio las capturas («así sí») y lo quiere por toda la web. Va en los 7 bloques que venden una actividad de GetYourGuide; medición en E-038.

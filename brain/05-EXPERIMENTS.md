# Experiments

### 24 octubre — E019 inicia observación en producción

PR116/headf53ba4b autorizado expresamente, mergeffe27e6 y Vercel producción READY con alias públicos. D0 **24/10/2026**. Inglés222/preservación1.659/migración1.490/Free tours66 pasan en dominio. No demuestra indexación, incremento de tráfico ni reservas. Revisiones propuestas30/60/90d:23/11,23/12 y22/01/2027, ampliando si no hay muestra. Clerk privado sigue pendiente por decisión explícita; móvil no certificado. [Evidencia](../docs/english-pilot-production.md).

### 23 octubre — D072, estética inglesa igualada al español

Preferencia explícita de José: usar cabecera compartida y tarjetas fotográficas españolas, conservando los cinco productos ingleses de D071. Preview76c37d6 verificada; estilos comparados en escritorio y reservas por fecha/ref comprobadas. Móvil pendiente, no certificarlo. E019 continúa sin D0; seis CI correctos no demuestran ingresos ni autorizan producción. [Contrato](../docs/english-tours-visual-alignment.md).

### 23 octubre — D071, selección inglesa de cinco recorridos

E019 sigue sin D0. PR116 en Preview ofrece cinco recorridos concretos, consulta hasta cinco disponibilidades y muestra hasta tres confirmadas; edición de fecha retira resultados anteriores. QA prueba utilidad técnica, no ventas. No declarar mejora de conversión ni expansión del piloto hasta publicación aprobada y reservas reconciliadas. Escritorio observado; móvil pendiente por fallo del control de viewport, documentado en docs/english-tours-selection.md.

This is the active learning register.

## Status vocabulary

- PLANNED
- OBSERVE
- RUNNING
- WIN
- LOSS
- INCONCLUSIVE
- CANCELLED

## Active / observation queue

| ID | Page | Hypothesis | Primary metric | Status | Do not evaluate before |
|---|---|---|---|---|---|
| E-001 | /blog/como-moverse-por-lisboa | Recent snippet/intent work can turn strong impressions near position 10 into more clicks without losing coverage | CTR + clicks, with impressions protected | INCONCLUSIVE (cerrado 25/10) | confirmed production deployment + 7 finalized days |
| E-002 | /blog/como-pagar-en-portugal | Existing page-1 visibility has room for higher CTR if recent changes align with dominant payment intent | CTR + clicks | LOSS (cerrado 25/10) | confirmed production deployment + 7 finalized days |
| E-003 | /blog/time-out-market-lisboa | Query-aligned title/content should lift clicks while holding page-1 visibility | CTR + clicks | LOSS en CTR (cerrado 25/10) | confirmed production deployment + 7 finalized days |
| E-004 | /blog/estacion-oriente-lisboa | Better match to Gare do Oriente / transport intent should improve clicks at stable visibility | CTR + clicks | INCONCLUSIVE (cerrado 25/10) | confirmed production deployment + 7 finalized days |
| E-005 | /blog/arquitectura-manuelina-lisboa | Reorientation to "qué es el estilo manuelino" should broaden/recover relevant query coverage | impressions + query coverage + clicks | LOSS (cerrado 25/10) | confirmed production deployment + 14 finalized days |
| E-006 | /blog/donde-tomar-cafe-lisboa | Replacing stale/unsupported coffee claims with verified, intent-aligned content should protect page-1 momentum and improve useful query coverage | position + clicks + query coverage, with CTR protected | INCONCLUSIVE (cerrado 25/10) | deployed 2026-09-23 10:59 Lisbon; +14 finalized days |
| E-007 | /blog/donde-comer-barato-lisboa | Replacing invented local-authority copy with dated, verifiable cheap-eating options should improve relevance for "comer barato" queries and recover page-2 visibility | position + impressions + clicks + query coverage | LOSS (cerrado 25/10) | deployed 2026-09-23 11:12 Lisbon; +14 finalized days |
| E-008 | Home traveler gateway | A need-first editorial directory will help visitors reach a useful answer more often than a blog-index Home without weakening the publication identity | portal selection rate + downstream guide/support clicks | PLANNED | explicit visual approval + production deployment + 14 finalized days |
| E-009 | /free-tours-lisboa live date finder | A single date-aware availability tool will produce more qualified outbound clicks than asking every visitor to browse generic inventory | live-date-finder affiliate clicks + partner bookings, with existing static clicks protected | PLANNED | explicit visual approval + production deployment + 14 finalized days |
| E-011 | Blog: bloques de reserva en 16 artículos | Un bloque de reserva dentro de la sección que lo justifica genera clics de afiliado cualificados sin empeorar SEO ni lectura | affiliate_click (article-body) por artículo | PLANNED (rama local, pendiente de aprobación L-003) | producción verificada + 28 días finalizados |
| E-012 | Títulos/metas de 7 páginas + horario del Metro + botón free tours en Home | Títulos con la consulta principal delante y metas que dicen qué resuelve la página suben el CTR sin perder posición | CTR + clics por página y consulta | CANCELLED (25/10, sustituido por E-022/E-023) | producción verificada + 28 días finalizados |
| E-013 | 9 páginas con bloque de reserva nuevo + 4 botones subidos | Ofrecer la entrada exacta en las páginas con intención de compra que no la tenían, y subir el botón a las primeras pantallas, sube los clics de afiliado sin empeorar la lectura | affiliate_click por página | PLANNED (rama local `feat/reserva-20`, pendiente de aprobación L-003) | producción verificada + 28 días finalizados |
| E-014 | Stay22: alojamiento por barrio en donde-alojarse + script LinkSwap | Un bloque de alojamiento por barrio en la guía de alojamiento genera reservas de hotel sin tocar las comisiones de GetYourGuide, Tiqets ni GuruWalk | clics `affiliate_click` partner stay22 + reservas en Stay22 Hub | PLANNED (rama local `feat/stay22`, pendiente de aprobación L-003 y de confirmar con Stay22 la exclusión de GetYourGuide) | producción verificada + 28 días finalizados |
| E-016 | Blog: aeropuerto, Metro y Time Out Market | Responder rutas/coste, mapa oficial y menú/puestos dentro de las URLs existentes mejora el ajuste a consultas | clics + impresiones + CTR + posición + consultas por página | PREPARADO, sin desplegar | producción confirmada + 14/28 días finalizados; ampliar con bajo volumen |
| E-021 | Óbidos, Navidad, Nochevieja, Regaleira nueva, título de dónde-alojarse | Datos 2026 verificados en las páginas de temporada con impresiones, una guía de entradas con intención de compra y alojamiento por barrio en Nochevieja suben clics orgánicos y clics de afiliado sin canibalizar | clics + impresiones + posición por página; affiliate_click (Stay22, Tiqets) | LIVE desde el despliegue del 25/10/2026 | producción + 14 días finalizados |
| E-022 | Títulos/metas de Metro, Navegante, Navidad y meta de Óbidos + 4 enlaces internos a guías de entradas | Un título que responde a la consulta dominante con un dato comprobado (horario, precio, qué incluye) sube el CTR en posición 6–9 sin perder impresiones | CTR + clics por página y consulta; clics a /actividades/oceanario-lisboa y /actividades/torre-de-belem | LIVE desde el despliegue del 25/10/2026 | producción + 28 días finalizados |
| E-023 | Títulos/metas de cómo pagar, cómo moverse, Oriente, Time Out, manuelino, Graça, vida nocturna y /free-tours-lisboa | Poner delante la consulta dominante (o la pregunta) con un dato del cuerpo sube el CTR en posición 6–10 sin perder impresiones | CTR + clics por página y consulta | LIVE desde el despliegue del 25/10/2026 | producción + 28 días finalizados |
| E-024 | Títulos con precio/fecha (Navidad, Navegante, Óbidos, Oceanário, Regaleira) + plano oficial del Metro (24/11) + Navidad «luces hasta el 6 de enero» y bloque de temporada en Home (1/12, Preview) | En temporada, un título con el dato que se busca (precio, fecha) sube el CTR, y un acceso directo desde la Home lleva lectores a las guías de temporada | CTR + clics por página (GSC); `select_content` `home_seasonal` | 24/11 LIVE; cambios del 1/12 publicados con D-081 | producción + 28 días finalizados; baseline GSC del 24/11 sin guardar |
| E-025 | Dos guías navideñas nuevas: pesebres de Lisboa y dulces de Navidad en Portugal, enlazadas desde Navidad | Cubrir subtemas del grupo de temporada que no tenían página atrae impresiones nuevas y lleva lectores de Navidad a páginas útiles sin canibalizarla | impresiones + clics de las dos URL; clics internos desde /blog/lisboa-en-navidad; consultas de Navidad que se reparten entre URLs | LIVE desde el 1/12 (D-081) | producción + 28 días finalizados; temporada corta: leer también la semana del 15–21/12 |
| E-026 | Tanda inglesa 2: 10 guías con más demanda en español | Las guías prácticas que ya funcionan en español también atraen búsquedas en inglés | indexación 30 d; impresiones y clics 28 d por URL /en/ | Preview (2/12) | producción + 28 días |
| E-027 | Piloto en portugués de Brasil: 6 páginas bajo /pt-br/ | Un mercado del tamaño del español (Brasil 7,8 % de huéspedes extranjeros en hoteles de Lisboa, 2025) encuentra las guías prácticas en su idioma | indexación 30 d; impresiones y clics 28/60 d; desde D-083 también clics de afiliado (`web_ptbr_*`, `free-tours-lisboa-pt-br`) | Preview (2/12) | producción + 60 días |
| E-028 | Tanda inglesa 3: 10 guías (Olaias, Parque das Nações, Baixa, barrios, miradores, café, Lisboa Card, fado, manuelino, Belém) | Más guías prácticas y culturales con demanda en español amplían las consultas inglesas que encuentra la web | indexación a 2–3 semanas; impresiones y clics 28/60 d por URL /en/; clics de afiliado `web_en_*` | Preview (2/12) | producción + 21 días (indexación) y + 28 días |
| E-029 | Tanda portuguesa 2: 10 guías bajo /pt-br/ (transporte, Oriente, pagar, Time Out, Volta, Graça, bonde 28, aplicativos, patinetes, free tours) | Con 15 guías, la edición pt-BR tiene masa suficiente para recibir búsquedas brasileñas | indexación a 2–3 semanas; impresiones y clics 28/60 d; clics `free-tours-lisboa-pt-br` | Preview (2/12) | producción + 21 días (indexación) y + 60 días |
| E-030 | Reportaje «Belém antes de 1940» (historia con fuentes primarias, sin afiliación) | Un reportaje de historia sin competencia para viajeros en español capta consultas de cola larga y enlaces, y da a la guía de Belém un artículo hermano | indexación a 2–3 semanas; impresiones, consultas y clics 28/60 d; clics desde la guía de Belém y Pastéis (GA4 page_referrer) | LIVE (4/12) | 25/12 (indexación) y 1/1/2027 (+28 d) |
| E-032 | Navidad, Nochevieja, Barrios, Chiado y buscador de la portada | Una reserva en la sección que la justifica, y con horas reales para una fecha, convierte más que un botón al final; un buscador que entiende «mañana», «con niños» o «en español» deja menos búsquedas vacías | affiliate_click / affiliate_view por artículo y `booking_slot`; clics con `affiliate_link_placement=article-dates`; eventos `search` con `has_results=false` | PROPUESTO (Preview, D-097) | +28 d desde D0 (separar Navidad y Nochevieja de los días normales) |

### E-008 visual iteration note — 2026-09-26

The equal bordered portal grid was rejected during mobile visual review because it still read as an AI-made dashboard. The current candidate is the distributed photographic gateway on `design/home-tourism-editorial-v4`: itinerary decision first, three primary photo-led choices, three quieter secondary choices and an editorial story close.

Keep E-008 as `PLANNED`. The Preview being technically ready is not visual approval, and no production observation window starts until the branch is explicitly approved and deployed to production.

### E-008 visual iteration note — 2026-09-29

The itinerary-duration band and editorial-story close were removed after mobile review. They added decisions and mixed practical trip planning with the Blog. The current candidate uses seven independent first-party photographs, seven literal need titles and exactly one destination per block: days, sights, movement, food, drinks, photographs and mistakes.

The keeper is the photographic tourism direction, not the previous composition. Direct language replaces rhetorical headlines, and Blog/Free Tours remain available through global navigation instead of being repeated inside the gateway. Keep E-008 as `PLANNED` until this simplified candidate receives explicit visual approval and a production deployment.

### E-008 canonical-owner iteration — 2026-09-30

Desktop review exposed a structural problem rather than a styling detail: seven entrances left the photographic directory visually unbalanced. `Dónde alojarte` was added as the eighth need because it resolves a genuine trip decision and can reuse the existing ranking article instead of inventing content.

The candidate now uses an 8-entry 4 × 2 desktop directory and direct canonical links. Six established destinations are preserved; only `/que-ver-en-lisboa` and `/donde-comer-en-lisboa` are new broad pillars. All former `/guia/*` paths redirect permanently to an intent owner, so they cannot become thin bridge pages or competing search results.

Keep E-008 as `PLANNED`. The visual and SEO implementation is ready for Preview review, but the experiment clock starts only after explicit approval and production deployment.

### E-008 premium-pillar iteration — 2026-09-30

The 4 × 2 grid solved balance but still repeated one visual module eight times. The candidate now uses a 2 + 3 + 3 desktop rhythm while preserving the same eight canonical destinations and analytics identifiers.

The experiment also closes an SEO dependency found during review: the two new pillars no longer rely only on the Home and sitemap. They receive limited contextual backlinks, visible author/review signals and precise Article markup. FAQs stay visible but FAQPage markup is removed because it has no ordinary travel-site rich-result opportunity.

Keep E-008 as PLANNED. Local checks and Preview QA do not start the measurement window; only an explicitly approved production deployment does.

### E-009 Preview note — 2026-09-30

The candidate uses GuruWalk's official affiliate MCP only after the visitor submits a date. It shows at most three tours and three times each, keeps the current static category links as fallback/control and does not request live inventory on initial page load.

This is not a GetYourGuide widget experiment: paid activity inventory must not be presented as free-tour availability. Keep E-009 as `PLANNED` until visual approval and production deployment. Compare live-result clicks and partner bookings against the established static funnel; do not declare a win from interaction volume alone.

### E-009 tourism-surface iteration — 2026-10-01

The branch `design/tickets-free-tours-tourism-v1` turns the two booking surfaces into a hybrid editorial/direct-booking experience without creating another marketplace. `/comprar-entradas` keeps its existing attributable partner URLs and presents eight curated options in a photographic 4 × 2 desktop grid. `/free-tours-lisboa` keeps five static route owners plus one general browsing option and gives the date finder a real provider image when the API supplies one, with a first-party Lisbon photograph as fallback.

The live request still occurs only after the visitor submits a date and remains capped at three tours and three times per tour. Provider images are sanitized as HTTPS, loaded only with the submitted results and never replace the referral-validated booking URL. No price, scarcity or urgency claim is inferred.

Both existing canonical URLs remain indexable and in the sitemap; their `lastModified` value is updated to the real implementation date. Local responsive review found one H1 per page, no horizontal overflow and a 4 × 2 ticket grid on desktop / one column on mobile. Typecheck, lint, build, affiliate smoke tests and sitemap smoke tests pass.

Keep E-009 as `PLANNED`. Preview readiness is not a result. After explicit visual approval and production deployment, compare `live-date-finder` outbound clicks and partner bookings with static free-tour clicks. Evaluate `/comprar-entradas` through attributable affiliate clicks segmented by provider, product and page path; do not claim improvement from card views or search/filter use alone.

### E-009 Tiqets live-data iteration — 2026-10-01

The ticket candidate now enriches only the three already selected Tiqets products: Oceanário, Palacio da Pena and Lisboa Card. A server-only adapter retrieves current starting price, general sale status, mobile-ticket support and the partner-attributed product URL. The API response never changes editorial order, images or copy, and a failed or missing API response falls back to the existing direct link without leaving an empty card.

The visible treatment is deliberately small: one quiet row with “Desde”, the current amount and “Entrada móvil”. It does not add a date picker, review content, urgency, extra products or a Tiqets-styled marketplace. First-party photographs remain the visual source. API URLs are accepted only over HTTPS from a Tiqets host and only when they contain partner `estaba_en_lisboa-189233`; the existing product campaign is then preserved.

Keep E-009 as `PLANNED`. The API token is an environment secret and is never committed or serialized to the browser. Start measurement only after explicit Preview approval and production deployment. Compare Tiqets outbound clicks and completed partner bookings by product/campaign; price visibility alone is not a success metric.

### E-009 mobile simplification — 2026-10-01

Mobile review showed that search and category chips made an eight-item editorial selection feel like a large marketplace, clipped the last category and delayed the first useful recommendation. They were removed. The eight products now follow the editorial introduction directly, in fixed editorial order, while Tiqets enrichment and attributed destinations remain unchanged.

The free-tour date finder remains because it answers a genuinely date-dependent question. Its heading is now direct and upright, the explanation is shorter, and provider/payment context plus affiliate disclosure are combined into one compact note. Mobile spacing between the finder and route comparison is reduced; desktop keeps enough separation without treating them as unrelated sections.

Keep E-009 as `PLANNED`. This refinement reduces friction but is not evidence of conversion improvement until production measurement begins.

### E-009 transactional clarity and search-intent iteration — 2026-10-01

The ticket and free-tour candidates now state the action the traveler can actually complete. Ticket cards use product-specific labels such as “Comprar entrada al Oceanário” and “Comprar Lisboa Card”; free-tour routes and live time slots use explicit reservation labels. Hero copy, title metadata and trust signals align with the same intent while keeping checkout on Tiqets, GetYourGuide or GuruWalk.

The pages must remain editorial selectors rather than simulated merchant pages. Do not add fabricated urgency, stock, rankings or `Product`/`Offer` structured data when Estaba en Lisboa is not the seller and does not control the final offer. Keep visible provider/payment context, affiliate disclosure and “Desde” qualification for API prices.

The date finder records only coarse days-ahead buckets, result count and success/error state; it never sends the exact travel date. These events diagnose finder usefulness. The commercial result remains attributable outbound clicks and confirmed partner bookings by page, provider and product/campaign.

Keep E-009 as `PLANNED` until explicit visual approval and production deployment. A stronger CTA is a hypothesis, not conversion proof.

### E-009 production activation — 2026-10-01

José explicitly approved execution. The candidate was fast-forwarded to `main` at `a2d7472` and deployed to production as `dpl_AyqmSZ5yaHiTr2E67jDR2rsdZtqH`. `TIQETS_API_TOKEN` is configured as a Vercel Production secret; GuruWalk Production credentials were already present.

Post-deployment verification confirmed eight product-specific ticket CTAs, three live Tiqets starting prices, valid Tiqets partner attribution, three GuruWalk tours with nine bookable times, valid GuruWalk referral parameters, and both canonical URLs in the 100-URL production sitemap. The full Free Tours HTTP suite passes 65/65 after correcting its remote-mode expectation so it accepts the configured production ref while still requiring the exact synthetic ref in local tests.

E-009 is now `RUNNING`. Do not claim a conversion result yet. Compare attributable outbound clicks and confirmed partner bookings against the pre-change baseline after a finalized observation window; finder submissions and page views remain diagnostic only.

## Next candidate pool

Do not edit all of these at once.

- /blog/aeropuerto-lisboa-al-centro — page 2, 201 impressions, position 15.77.
- /blog/tram-28-historia-guia — page 2, 183 impressions, position 17.53.
- /blog/lisboa-vs-porto — 122 impressions, 0 clicks, position 13.69.
- /blog/chiado-bairro-alto-guia — 104 impressions, 0 clicks, position 14.91.
- /blog/vida-nocturna-lisboa — 91 impressions, position 10.79.
- /blog/mejores-mercados-lisboa — 87 impressions, position 14.98.

Pick the next candidate only after the observation queue has a clean baseline.

## Experiment lifecycle

1. Write baseline.
2. Write one-sentence hypothesis.
3. Make smallest meaningful change.
4. Record commit SHA.
5. Confirm production deployment.
6. Wait for finalized data window.
7. Compare equivalent windows.
8. Write result.
9. Keep/revert/iterate.

Use [[templates/EXPERIMENT]] for detailed experiments.


## E-006 baseline — dónde tomar café en Lisboa

Pre-change Search Console:

| Window | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| 2026-08-26 → 2026-09-22 | 3 | 121 | 2.48% | 12.21 |
| 2026-07-29 → 2026-08-25 | 1 | 140 | 0.71% | 9.01 |
| 2026-09-16 → 2026-09-22 | 1 | 19 | 5.26% | 8.42 |
| 2026-09-09 → 2026-09-15 | 0 | 31 | 0% | 11.65 |

Important confound: the page was already improving in the latest 7-day window before this change. Do not attribute continued improvement automatically to E-006.

Editorial debt found before change:
- unsupported "best" claims;
- "como un local" framing;
- stale exact prices without source context;
- incorrect simplification of Portuguese coffee terms;
- generic/trendy language;
- no source list.

The experiment preserves the URL and topic while repairing trust and usefulness.


## E-007 baseline — dónde comer barato en Lisboa

Pre-change Search Console:

| Window | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| 2026-08-26 → 2026-09-22 | 0 | 194 | 0% | 22.72 |
| 2026-07-29 → 2026-08-25 | 3 | 262 | 1.15% | 18.16 |
| 2026-09-16 → 2026-09-22 | 0 | 16 | 0% | 19.50 |
| 2026-09-09 → 2026-09-15 | 0 | 30 | 0% | 22.43 |

90-day page total: 525 impressions / 5 clicks / position 19.55.

Query evidence:
- "comer barato en lisboa" — 20 impressions / position ~34.8 over 90d.
- variants around restaurantes baratos / dónde comer bien y barato cluster mostly around positions 33–43.
- "cuanto cuesta comer en lisboa 2026" appeared with very low volume but position 5.

Editorial debt before change:
- invented first-person restaurant story;
- unsupported claim of mapping where locals "really eat";
- vague authenticity framing;
- stale prices without source/date;
- no source list.

The change keeps the URL and intent, but rebuilds the page around dated examples, official consumer-price rules, zone fit and verification.


## Candidate recheck — 2026-09-23 PM

Fresh Search Console triage stored in:
[[seo/NEXT-EXPERIMENT-SCORECARD-2026-09-23]].

Important update:
- vida-nocturna-lisboa is the first **diagnostic** candidate because 90d visibility is already near page 1 with zero clicks;
- tram-28, Lisboa vs Porto and Chiado all show notable last-7-day position improvement;
- therefore do not assume they need another edit;
- airport core exact queries rank materially lower than its page-level average position suggests.

The queue is now an inspection order, not an edit order.

## E-010 — Home PC composition preview, 2026-10-07

**Status: APPROVED FOR RELEASE on 2026-10-08 / START MEASUREMENT AT VERIFIED PRODUCTION DEPLOYMENT.**

José requested a concrete preview after the desktop audit and approved publishing it on 2026-10-08 after seeing the Vercel preview and clarifying that the larger visual improvement is on desktop. Preserve D-033's eight photographic canonical entrances and 2 + 3 + 3 rhythm; reduce opening height, align sections, show secondary photography with cream captions on desktop, and use one main story plus two secondary reads. Mobile retains direct photographic entrances. The approved visual code is `8b7040e`; release is tracked in PR #101. Do not attribute SEO growth or preliminary Search Console data to this change.

Baseline, candidate details, limits, validation and measurement plan: [[ux/HOME-PC-PREVIEW-2026-10-07]]. Pre-preview local checks passed: typecheck, targeted lint and sitemap smoke 51/51, including 100 sitemap URLs. Release checks must pass before merge. Start E-010's 14/28-day observation window at the verified production deployment; evaluate Home navigation by device, not property-wide impressions alone. Final merge and deployment evidence: [PR #101](https://github.com/josetabares24-png/portugal-autentico-v2/pull/101).

## E-011 — Bloques de reserva en artículos del blog, 2026-10-08

**Status: PLANNED. Preparado en rama local `feat/blog-affiliate-ctas`; no publicado. Necesita aprobación visual de José (L-003).** Detalle, artículos, ofertas y medición: [[business/BLOG-BOOKING-BLOCKS-2026-10-08]]. Toca páginas de E-001, E-003, E-004 y E-005 sin cambiar título ni descripción; E-006 y E-007 quedan fuera.

## E-012 — Títulos/metas y free tours en la Home, 2026-10-08

**Status: PLANNED. Rama local `feat/seo-titles-top-pages`; no publicado.** Toca E-001 a E-004 (reinicia su lectura) y la Home de E-010. Detalle: [[seo/SEO-SNIPPETS-HOME-FREE-TOURS-2026-10-08]].

## E-013 — Bloques de reserva en páginas sin ninguno y botones subidos, 2026-10-09

**Status: LIVE desde 2026-10-09 (commit b86b436).** Detalle: [[business/RESERVA-20-2026-10-09]]. Mueve bloques en páginas de E-001 y E-003; E-006 y E-007 quedan fuera.

## E-014 — Stay22, 2026-10-09

**Status: LIVE desde 2026-10-09 (commit 8f63889).** El script de Stay22 tal cual reescribe los enlaces de GetYourGuide; va con `excludes: ['getyourguide']`. Detalle: [[business/STAY22-2026-10-09]].

## E-015 — Guía de entradas del Castelo en la URL de su ficha, 2026-10-10

**Status: LIVE desde 2026-10-10. Aprobado por José.** /actividades/castelo-sao-jorge pasa de ficha corta a guía completa de entradas (formato de Pena y Jerónimos) para atacar «castillo san jorge entradas» sin abrir una URL nueva. Medir en GSC a 28 días: impresiones, CTR y posición de la ficha frente a los 28 días anteriores, y clics al bloque `guia-castelo-sao-jorge-castelo-sao-jorge-arriba`. Detalle: [[seo/CASTELO-ENTRADAS-2026-10-10]].

## E-016 — Respuestas a consultas del blog, 2026-10-15

**Status: PREPARADO; no desplegado.** Tres páginas, conservando títulos/metas, URLs y diseño. Aeropuerto pierde visibilidad; Metro tiene demanda de mapa/horario y Time Out de menú. Se desarrollan esas respuestas con fuentes oficiales. Baseline cerrado 14 sep–11 oct frente a 17 ago–13 sep y límites de atribución: [[seo/BLOG-SEARCH-IMPROVEMENTS-2026-10-15]]. Datos: [[data/BLOG-SEARCH-2026-10-15.json]]. Iniciar observación solo al confirmar despliegue de producción. No evaluar E-003/E-012 como cambios aislados después de este lote; E-006/E-007 quedan intactos.


## E-018 — Reserva contextual y horario honesto, 22/10/2026

**Status: CANDIDATO, D0 no iniciado.** D-067, rama `commercial-booking-paths`. Tres páginas explícitas: Pena/Jerónimos/Alfama; una oferta existente tras responder, otra final. Buscador agrupa solo URLs idénticas sin perder fechas/ref. Baseline de HTML/layout guardado; baseline de conversiones no disponible (Windsor bloqueado, partner dashboards desconocidos). No evaluar contra ceros de sustitución. Si se publica con aprobación, registrar D0/SHA y comparar14/28 días, por página/proveedor/dispositivo; bajo volumen → inconcluso. No atribuir variaciones orgánicas a placement. [Contrato y límites](../docs/commercial-booking-audit-2026-10-22.md).

Cierre E-018: Preview48b778d READY/PR115, cinco checks correctos y QA remota sin fallos; tres resultados reales conservan referido y fecha. Producción5d3573d intacta, D0 no iniciado. Capturas y contratos en el informe comercial.


Actualización E018 —22/10/2026: LIVE tras autorización exacta de PR115/head68898f2. Producción4be9054 / dpl_aftEFD6LdCAJ44UviPvs1Aa27sUx READY. Iniciar lectura posterior desde este D0; reservas siguen desconocidas y Windsor bloqueado, no cero.

## E-019 — Piloto inglés, 22/10/2026

**Status: OBSERVE; D0 24/10/2026.** Seis páginas bajo/en/, sin nueva marca o dominio. Baseline español de72superficies posterior aPR115 conservado tras publicar. [Producción verificada](../docs/english-pilot-production.md), D081 (antes D073 en PR118). No demanda inglesa cuantificada: GSC/Windsor bloqueados en ese corte. Medir rastreo/indexación30d, consultas/clics60d y reservas verificadas90d; muestra escasa=>inconcluso. Mantener URLs españolas y equivalencias explícitas. Los registros de Preview siguientes son históricos.


**E019 — Preview verificada:** PR116/app4bffd9c. Inglés149, preservación1659/72, técnico1190 y tours reales por idioma pasan. D0 sigue SIN EMPEZAR; no hay efecto SEO o ventas atribuible al inglés. Gate visual/editorial y configuración privada pendientes. [Evidencia](../docs/english-pilot-phase1.md).


**E019 — Actualización23/10/2026:** D-070, aplicación8d3ff35 pulida en Preview, inglés208/preservación1.659 y24vistas remotas sin fallos. Pena abre ficha inglesa; GuruWalk conserva idioma/fecha/ref. booking_guide_click cubre solo dos accesos de Home y dos del itinerario; affiliate_click sigue como paso posterior. D0 inglés SIN INICIAR; las ventas siguen desconocidas. No atribuir efecto al diseño sin datos posteriores y costes de mantenimiento. [Contrato](../docs/english-pilot-polish.md).

## E-020 — Guías de entradas de Oceanário y Torre de Belém + «Lisboa en enero», 25/10/2026

**Status: PREPARADO en la rama local `feat/guias-entradas-2`; no desplegado, sin push.** Mismo formato que E-015: /actividades/oceanario-lisboa y /actividades/torre-de-belem pasan de ficha corta a guía completa en su URL (título, meta, FAQ y lastmod nuevos; canónica sin cambios). Artículo nuevo /blog/lisboa-en-enero (plan: publicar antes del 15/11). Baseline: GSC de las dos fichas a 25/10 antes de publicar; medir clics e impresiones a 28 y 56 días. Detalle y fuentes en [la nota](content/2026-10-25-GUIAS-ENTRADAS-2.md). Necesita L-003 (visto bueno visual de José) antes de merge.

## E-021 — Temporada de invierno + Regaleira, 25/10/2026

**Status: PREPARADO en la rama local `feat/seo-posicionamiento`; no desplegado, sin push.** Óbidos Vila Natal con datos oficiales 2026, Navidad y Nochevieja actualizadas (Stay22 por barrio en Nochevieja), artículo nuevo `/blog/quinta-da-regaleira-entradas` y título/meta de `donde-alojarse-en-lisboa`. Baseline: 142 clics/28 días en todo el sitio, sin desglose por página en esta sesión: pedir export de GSC antes de desplegar. Detalle: [[seo/AUDITORIA-POSICIONAMIENTO-2026-10-25]]. Toca la página de E-014 solo en título y meta (no el bloque Stay22).

## E-022 — Títulos por CTR con datos de GSC de 3 meses, 25/10/2026

**Status: PREPARADO en la rama local `feat/seo-titulos-ctr` (sobre `feat/seo-posicionamiento`); no desplegado, sin push.** Baseline (GSC, 3 meses hasta el 25/10, web): Metro 3/1.155/0,26 %/8,8; Navegante 34/1.667/2,04 %/6,5; Navidad 9/911/0,99 %/8,0; Óbidos 21/860/2,44 %/7,0; Nochevieja 16/379/4,22 %/6,7 (solo enlace). No se tocan como-pagar (E-002), como-moverse (E-001), Time Out (E-003) ni Oriente (E-004): las propuestas para ellas quedan escritas en `/workspace/titulos-ctr-antes-despues.md` hasta que José decida cerrar esos experimentos, cuya ventana de 7 días ya pasó. Óbidos, Navidad y Nochevieja también son de E-021: medir las dos cosas juntas, sin atribuir el cambio solo al título. Google puede reescribir títulos: mirar la SERP real antes de juzgar.

## Cierre E-001 a E-007 y E-012, 25/10/2026

José pidió terminar los experimentos y ver si funcionaron. Con los datos que hay (GSC por página en dos ventanas de 28 días hasta el 11/10 y un export de 3 meses sin serie por página): **E-002, E-003 (en CTR), E-005 y E-007 no funcionaron; E-001, E-004 y E-006 no son concluyentes; E-012 se cancela.** Cifras, límites y método en [[seo/2026-10-25-CIERRE-EXPERIMENTOS-Y-SEO]]. No se revierte nada; la siguiente iteración de las páginas de E-001 a E-005 es E-023.

## E-023 — Títulos por CTR en páginas que estaban en observación, 25/10/2026

**Status: LIVE desde el despliegue del 25/10/2026.** Baseline (GSC, 3 meses hasta el 23/10, web): cómo pagar 20/2.476/0,81 %/7,1; cómo moverse 14/2.438/0,57 %/9,4; Oriente 11/1.282/0,86 %/9,3; Time Out 9/1.040/0,87 %/8,9; manuelino 4/631/0,63 %/8,9; Graça 2/406/0,49 %/10,1; vida nocturna 0/371/0 %/9,8; /free-tours-lisboa 0/117/0 %/28,6 («free walking tour lisboa» 25 impr. en pos. 3,5, 0 clics; «free tour belem/belen» 55 impr. en pos. ~29). Comparar 28 días cerrados tras el despliegue con los 28 anteriores por página y por consulta. Google puede reescribir títulos: mirar la SERP real antes de juzgar. Detalle: [[seo/2026-10-25-CIERRE-EXPERIMENTOS-Y-SEO]].

## E-024 — Títulos de temporada (24/11) y bloque de temporada en Home (1/12)

**Status: títulos del 24/11 LIVE desde el despliegue de `d8f6845`; cambios del 1/12 solo en Preview (`claude/peaceful-galileo-7kbdde`).** El 24/11 se cambiaron títulos de páginas de E-021/E-022 «tras el último export de Search Console», pero ese export y la evaluación de E-022 no se guardaron en el repositorio: **resultado de E-022 DESCONOCIDO** y **E-024 sin baseline**. Para poder medirlo, José debe aportar el export por página de la fecha del cambio (o, en su defecto, se toma como baseline la ventana de 28 días cerrada el 23/11). El título de Navidad del 24/11 («luces el 29 de noviembre») caducaba con el encendido; el 1/12 pasa a «luces hasta el 6 de enero». No atribuir a los títulos lo que es estacionalidad: comparar con Nochevieja y Óbidos en la misma ventana. El bloque de temporada se mide por `select_content` con `content_type` `home_seasonal`; se oculta solo después del 6/1.

## E-025 — Guías de pesebres y dulces de Navidad, 1/12/2026

**Status: LIVE desde el despliegue del 1/12/2026 (D-081).** Baseline: las dos URL no existían (0 impresiones). URLs: /blog/pesebres-lisboa y /blog/dulces-navidad-portugal. «Pesebre» se eligió por la voz de José aunque «belén» es la palabra de España: vigilar qué consultas trae. Riesgo a vigilar: que «bolo-rei» o «qué abre en Navidad» repartan consultas con /blog/lisboa-en-navidad; si Navidad pierde impresiones en sus consultas principales mientras las nuevas suben, revisar enlaces y enfoque antes de la temporada siguiente. Publicar cuanto antes importa: la demanda de Navidad cae después del 6/1.

## E-030 — Reportaje «Belém antes de 1940», 4/12/2026

**Status: LIVE desde el 4/12/2026.** José dijo «Publica» y se fusionó la PR #148 (D-088). D0 = 4/12/2026. Revisar a +21 días (indexación, hacia el 25/12) y a +28 días (impresiones y consultas, hacia el 1/1/2027). Baseline: la URL no existía, así que parte de 0 impresiones. URL: /blog/belem-antes-de-1940, en la categoría Cultura y con el H1 «Enfrente de los Pastéis de Belém había un barrio». Enlaces de entrada: un bloque en la guía de Belém, justo después de los Pastéis, y la lista de lecturas del artículo de los Pastéis. Consultas a vigilar: «Belém antes de 1940», «Exposição do Mundo Português demolições», «mercado de Belém antigo», «Chafariz dos Golfinhos» y «qué había en la Praça do Império». HIPÓTESIS: volumen bajo y valor en diferenciación, enlaces y redes. Riesgo a vigilar: que la guía de Belém pierda impresiones en «Belém historia». Si pasa, revisar el enlace y la intención. D0 = despliegue en producción.


## E-031 — Guías «Dónde aparcar en Lisboa» y «Dónde dejar las maletas en Lisboa» (propuesto), 5/12/2026

**Status: PROPUESTO, en Preview (D-089).** No empieza hasta que José apruebe y se publique: D0 = despliegue en producción. Baseline: las URL /blog/donde-aparcar-en-lisboa y /blog/donde-dejar-maletas-lisboa no existen (0 impresiones). Consultas a vigilar: «dónde aparcar en lisboa», «aparcar en lisboa barato/gratis/centro», «parking lisboa», «emel tarifas», «consigna lisboa», «consigna rossio/oriente», «dejar maletas aeropuerto lisboa», «taquillas maletas lisboa». HIPÓTESIS: las SERP las ocupan marketplaces y una guía independiente con datos oficiales puede entrar en primera página en 60–90 días; sin volúmenes medidos, no hay previsión de clics. Medir a +28 y +56 días: impresiones, posición y consultas por URL, y clics hacia Metro, Navegante, aeropuerto, Oriente y dónde alojarse. Riesgo: precios que cambian (tarifas de EMEL por fases); revisar cada trimestre.

## E-032 — Reservas en el punto de decisión (en marcha), 18/12/2026

**Estado: EN MARCHA (D-097, publicado con D-102).** D0 = 18/12/2026, merge en main y despliegue en producción.

**Baseline.**
- Desde el despliegue de `833ada8` (18/12) ya se miden `affiliate_view`, `affiliate_click` y `booking_slot`. Los días entre el 18/12 y D0 son el periodo «antes», con la misma instrumentación: Navidad y Nochevieja con el bloque en `final`, y sin horas en el artículo.
- En GA4 hay que leer, por `article_slug` y `booking_slot`, los clics por cada 100 vistas del enlace.
- Buscador: antes del cambio no había evento de búsqueda. La referencia son las consultas de prueba de Codex, de las que cinco no daban resultado; quedan en `scripts/test-booking-search.mjs`.

**Qué medir a +28 días.**
- Clics por cada 100 vistas en Navidad (`body` contra el `final` del periodo anterior) y en Nochevieja (alojamiento).
- Búsquedas por fecha (`free_tour_search` con `placement=article-dates`) y clics con `affiliate_link_placement=article-dates`.
- Proporción de `search` sin resultado y sus términos.
- En GuruWalk, reservas por la campaña `free-tour-centro` (utm_content con `-fecha-`).

**Hipótesis.** Ninguno de estos datos demuestra una venta. Las reservas confirmadas se cruzan con el panel de GuruWalk y de Stay22.

**Riesgos.**
- Diciembre mezcla estacionalidad: comparar con la misma semana del periodo anterior cuando la haya.
- Si la API de GuruWalk falla, el bloque lo dice y deja el botón de siempre.


## E-033 — Rescate del lote antiguo y limpieza de indexación (en marcha), 18/12/2026

**Estado: EN MARCHA (D-098, publicado con D-102).** D0 = 18/12/2026, merge en main y despliegue en producción.

**Baseline (HECHO):**
- En Search Console, a 14/12: 44 sin indexar, de las cuales 15 «Rastreada» y 10 «Descubierta», 2 en 404 y 1 sin contenido; 150 indexadas.
- Rendimiento a 6 meses: gastronomia-portuguesa-guia, terremoto-lisboa-1755, vinos-portugueses-guia y novedades-lisboa-2026 con 0 impresiones.

**Qué medir:**
- **A +14 días:** inspección de URL de los tres artículos rescatados (¿indexados?) y si «Rastreada: actualmente sin indexar» baja de 15.
- **A +28 días:** impresiones y consultas de los tres, que hoy están en 0; la 404 de Oriente fuera del informe; si festivales recoge alguna consulta de «novedades Lisboa 2026».

**Hipótesis:** la calidad y los enlaces, no un fallo técnico, explican «Rastreada sin indexar». Si a +28 días siguen sin indexar, se revisa si conviene fusionarlos con guías más fuertes en lugar de insistir.

**Riesgo:** atribuir a esto la indexación de las páginas en/pt, que siguen su propio ritmo. Leerlas aparte.

## E-034 — Snippets en posición 4–10 (en marcha), 18/12/2026

**Estado: EN MARCHA (D-098, publicado con D-102).** D0 = 18/12/2026, merge en main y despliegue en producción.

**Baseline (6 meses hasta el 16/12):**

| Página | Clics | Impresiones | CTR | Posición |
|---|---:|---:|---:|---:|
| bacalhau-plato-portugal | 2 | 900 | 0,22 % | 9,64 |
| descubrimientos-portugueses-lisboa | 2 | 218 | 0,92 % | 7,49 |
| monumentos-de-lisboa | 0 | 2 | — | 8,5 |
| pasteles-de-belem | 0 | 3 | — | 9,33 |

**Qué medir:** comparar 28 días tras D0 con los 28 días anteriores, en CTR y posición por página y en las consultas «bacalhau», «bacalao portugués» y «descubrimientos portugueses».

**Señales de éxito:**
- bacalhau por encima del 1 % de CTR sin perder posición;
- descubrimientos con más clics a igual posición.

**Riesgos:**
- Monumentos y pasteles casi no tienen impresiones: ahí lo que se mide es si entran en el índice (E-033), no el CTR.
- **18/12 (D-099):** monumentos y descubrimientos salen de este experimento y pasan a E-035, porque también cambia el cuerpo. E-034 queda con bacalhau y pasteles.
- Pasteles comparte intención con /actividades/pasteis-de-belem. Si una pierde lo que gana la otra, se revisa la canibalización (D-098, pendiente).

## E-035 — Tanda 2 de guías viejas reescritas (en marcha), 18/12/2026

**Estado: EN MARCHA (D-099, publicado con D-102).** D0 = 18/12/2026, merge en main y despliegue en producción.

**Baseline (GSC, 6 meses hasta el 16/12):**

| Página | Clics | Impresiones | CTR | Posición |
|---|---:|---:|---:|---:|
| belem-barrio-guia | 3 | 260 | 1,15 % | 17,82 |
| descubrimientos-portugueses-lisboa | 2 | 218 | 0,92 % | 7,49 |
| excursiones-desde-lisboa | 0 | 17 | 0 % | 35,41 |
| monumentos-de-lisboa | 0 | 2 | — | 8,5 |

Consultas de Belém sin clics y con posición por encima de 28: «free tour belem» (102 impresiones), «belem lisboa», «que ver en belem», «barrio belem lisboa».

**Qué medir:** 28 días tras D0 frente a los 28 anteriores, en impresiones, posición y clics por página. Hay que mirar también los clics en el módulo Jerónimos + Torre de Monumentos y Descubrimientos (`affiliate_click` por `page_path`).

**Señales de éxito:**
- Belém entra en la primera página (posición ≤ 10) para «que ver en belem» o «belem lisboa».
- Descubrimientos gana clics a igual posición.
- Monumentos y Excursiones entran en el índice y suben de impresiones.
- Al menos un clic de afiliado desde los módulos nuevos en 28 días.

**Riesgos:**
- Diciembre y enero son temporada baja para Belém: comparar con prudencia.
- Los clics en el módulo no son ventas (L-009). La venta solo se confirma en el panel de Tiqets.


## E-036 — Tanda 3: guías de entradas con datos de 2027 (en marcha), 18/12/2026

**Estado: EN MARCHA (D-100, publicado con D-102).** D0 = 18/12/2026, merge en main y despliegue en producción.

**Baseline (GSC, 6 meses hasta el 16/12):**

| Página | Clics | Impresiones | CTR | Posición |
|---|---:|---:|---:|---:|
| monasterio-jeronimos-entradas | 39 | 2.260 | 1,73 % | 6,93 |
| arquitectura-manuelina-lisboa | 18 | 2.095 | 0,86 % | 8,18 |
| quinta-da-regaleira-entradas | 5 | 1.061 | 0,47 % | 7,93 |
| palacio-da-pena-entradas | 7 | 833 | 0,84 % | 7,55 |

Consultas de referencia:
- «estilo manuelino»: 478 impresiones, posición 7,89, 0 clics.
- «estilo manuelino portugal»: 165 impresiones, 2 clics.
- «regaleira.byblueticket»: 13 impresiones, posición 8,6.
- «entradas oficiales palacio da pena»: 7 impresiones, posición 9,7.
- «monasterio de los jeronimos»: 11 impresiones, posición 5,8.

**Qué medir:** 28 días tras D0 frente a los 28 anteriores, en CTR, clics y posición por página. Hay que mirar también los clics de afiliado (`affiliate_click` por `page_path`) en la Pena, la Regaleira y el manuelino.

**Señales de éxito:**
- CTR del manuelino ≥ 1,5 % con posición parecida.
- Regaleira y Pena ≥ 1,5 % de CTR.
- Jerónimos mantiene o sube clics.

**Riesgos:**
- Enero es temporada baja, y el aviso de menores gratis puede restar clics de familias a Tiqets en la Pena. Es una decisión de honestidad, no un error.
- Los clics no son ventas (L-009).

## E-037 — Tanda 4: Óbidos y alojamiento (en marcha), 18/12/2026

**Estado: EN MARCHA (D-101, publicado con D-102).** D0 = 18/12/2026, merge en main y despliegue en producción.

**Baseline (GSC, 6 meses hasta el 16/12):**

| Página | Clics | Impresiones | CTR | Posición |
|---|---:|---:|---:|---:|
| obidos-vila-natal | 45 | 4.102 | 1,10 % | 8,03 |
| donde-alojarse-en-lisboa | 4 | 585 | 0,68 % | 33,09 |
| casa-cristiano-ronaldo-portugal-quinta-da-marinha (retirada, 301) | 17 | 1.580 | 1,08 % | 7,72 |

Consultas de referencia:
- «óbidos vila natal como llegar»: 176 impresiones, posición 7,5, 0 clics.
- «óbidos navidad como llegar»: 151 impresiones, 1 clic.
- «obidos vila natal 2026»: 171 impresiones, posición 5,65.
- «donde alojarse en lisboa»: 84 impresiones, posición 63.
- «mejor zona para alojarse en lisboa»: 20 impresiones, posición 52.
- «mejores barrios de lisboa»: 28 impresiones, posición 18,9.

**Qué medir:**
- Óbidos: CTR y clics hasta el 3 de enero, cuando acaba Vila Natal. La ventana es corta; si no da para comparar, se mide en la temporada de 2027.
- Alojamiento: posición y clics 28 y 56 días tras D0. Clics en el módulo Stay22 (`affiliate_click` por `page_path`).
- Cascais: que la 301 no le quite posición (hoy 180 impresiones, posición 27,6).

**Señales de éxito:**
- Óbidos: CTR ≥ 2 % en las consultas de «cómo llegar».
- Alojamiento: posición media por debajo de 25 a los 56 días.

**Riesgos:**
- «Dónde alojarse en Lisboa» es una consulta muy disputada (medios grandes y Booking). Puede no moverse aunque la guía sea mejor.
- Los clics no son ventas (L-009).
- En noviembre de 2027, el título de Óbidos debe pasar a la edición 2027.

## E-038 — Widget oficial de GetYourGuide en 7 bloques (en marcha), 19/12/2026

**Estado: EN MARCHA (D-103).** D0 = 19/12/2026, merge en main y despliegue en producción.

**Hipótesis:** con foto, nota y duración a la vista, más gente que acepta las cookies entra en la ficha y reserva que con el botón solo.

**Baseline:** pendiente del export de 90 días del panel de GetYourGuide que José tiene que descargar (clics, reservas y comisión por campaña de cada bloque antes del 19/12). Sin ese export no hay comparación honesta.

**Qué medir (panel de GetYourGuide, 28 días tras D0):**
- clics y reservas de las campañas `blog_<slug>_widget` de los 7 artículos;
- clics y reservas de la campaña del botón de esos bloques, antes y después;
- en nuestra analítica, `affiliate_click` del botón en esos bloques: si cae mucho y el widget no lo compensa en reservas, se quita.

**Señal de éxito:** las reservas de esos 7 bloques (widget + botón) suben frente a los 28 días anteriores, con temporada comparable.

**Riesgos:**
- Diciembre y enero no son comparables con el resto del año.
- Quien rechaza las cookies no ve el widget.
- Los clics no son ventas (L-009).

## E-039 — Tanda 5 (parte 1): Lisboa u Oporto y los 15 errores (en marcha), 19/12/2026

**Hipótesis:** una comparación con respuesta directa, datos de tren y el nombre «Oporto» en el título sube a Lisboa u Oporto de la posición 13 a la primera página. Los 15 errores concretos mejoran el CTR de la guía de errores frente a la versión genérica.

**Baseline:**
- lisboa-vs-porto: 218 impresiones en 6 meses (17/06–16/12/2026), posición 13 (export de José del 18/12). En septiembre: 122 impresiones, 0 clics, posición 13,69.
- errores-turistas-lisboa: no figura en el resumen guardado del export. Hay que sacar su fila del próximo export por página.

**Qué mirar a 28 y 56 días desde el despliegue:** posición, impresiones y CTR de las dos URL. En Lisboa u Oporto, consultas con «oporto» frente a «porto». Clics a Cómo moverse por Portugal y a Portugal en 7 días (GA4 `article_inline_link`). Clics que llegan desde las tres páginas que ahora enlazan (Portugal, Lisboa y Gastronomía).

**Riesgos:**
- Navidad y Reyes cambian la demanda de viaje.
- «porto» puede perder algo de visibilidad si Google ata la página a «oporto»; el texto mantiene «Porto Campanhã» y la URL.

## E-040 — Widget de disponibilidad de Tiqets en Pena y Jerónimos (en marcha), 19/12/2026

**Estado: EN MARCHA (D-105).** José dio el visto bueno el 19/12 («Perfecto main»). D0 = 19/12/2026, despliegue en producción.

**Hipótesis:** en las dos guías donde el texto ya pide elegir día y hora, ver el calendario y las horas sin salir de la página hace que más gente que acepta las cookies llegue a reservar que con el botón solo.

**Baseline:** pendiente del export de 90 días del panel de Tiqets (ventas y comisión por `tq_campaign`), que José tiene que descargar: `web_blog_palacio-da-pena-entradas` y `web_blog_monasterio-jeronimos-entradas` antes de D0. Sin ese export no hay comparación honesta: las ventas de Tiqets son hoy DESCONOCIDAS, no cero.

**Qué medir (panel de Tiqets, 28 y 56 días tras D0):**
- ventas de las campañas `web_blog_<slug>_widget` de las dos guías;
- ventas de la campaña del botón (`web_blog_<slug>`) antes y después;
- en nuestra analítica, `affiliate_click` del botón en esos dos bloques: si cae mucho y el widget no lo compensa en ventas, se quita.

**Señal de éxito:** las ventas de esos dos bloques (widget + botón) suben frente a los 28 días anteriores, con temporada comparable. Solo entonces se plantea ampliarlo a otro bloque, uno a uno.

**Riesgos:**
- Diciembre, Reyes y Semana Santa no son comparables con el resto del año.
- Quien rechaza las cookies no ve el widget.
- Los clics dentro del iframe no llegan a GA4; el dato bueno es el del panel de Tiqets.
- Un bloque más alto puede restar lectura a lo que va debajo (horarios y cierres).


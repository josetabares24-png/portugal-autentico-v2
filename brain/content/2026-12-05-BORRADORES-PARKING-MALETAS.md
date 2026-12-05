# Borradores «Dónde aparcar» y «Dónde dejar las maletas» — investigación y reescritura, 2026-12-05

**Estado:** Preview en `editorial/borradores-parking-maletas-20261205`, `noindex, nofollow`, fuera del sitemap, sin merge. Decisión: [D-089](../06-DECISIONS.md). Medición prevista: E-031 (se activa al publicar).
**URL de revisión:** `/borradores/donde-aparcar-en-lisboa` y `/borradores/donde-dejar-maletas-lisboa`. URL propuesta al publicar: `/blog/<slug>`.
**Datos:** `src/data/editorial-drafts.ts` (mismo tipo `Article` que el blog). Publicar = mover cada objeto a `articles` en `/blog/[slug]`, añadirlo a `blogPosts` y revisar fecha (el campo `pendiente` ya no existe desde D-094).
**Pendientes, datos verificados y preguntas a operadores:** [registro de verificación](2026-12-05-REGISTRO-VERIFICACION-PARKING-MALETAS.md).

## Versión 2 (5/12, noche, D-090): humanizado y con fotos propias

- Texto reescrito con BLOG-HUMANO-AUTOPROMPT 1.1 y los patrones de `blader/humanizer`. Detalle en [D-090](../06-DECISIONS.md).
- H1: «Dónde aparcar en Lisboa sin dejarte 25 € al día» y «Dónde dejar las maletas en Lisboa».
- Fotos de José: Rua da Adiça (portada de aparcar), Baixa con cartel de aparcamiento (matrículas difuminadas en copia), Oriente de noche (maletas).
- Pendiente de José: una frase suya en primera persona para cada artículo, si la tiene; si no, se publican sin ella.

## Versión 4 (5/12, noche, D-092): dudas resueltas con fuentes

Navidad 2026, siete Parques Navegante, precios de taquillas contrastados (Stasher, LuggageHero además de LUGGit), sección de City Lockers para varios días y «Lo esencial» sin repetir la entrada. Detalle y lo que sigue sin resolver en [D-092](../06-DECISIONS.md).

## Versión 3 (5/12, noche, D-091): auditoría de fotos

José: «Hazle auditoría, yo creo que faltan más fotos». En el blog publicado solo cinco artículos llevan fotos dentro del texto (mediana 2, máximo 4); «Belém antes de 1940» lleva 5. Objetivo: una foto real en cada sección donde enseña algo, ninguna de adorno.

- **Aparcar (5 fotos):** portada Alfama (Rua da Adiça); «Junto al metro» → vestíbulo de Olaias con máquinas y torniquetes; «En el centro» → Baixa con cartel de aparcamiento; «Aparcar en la calle» → calle con coches aparcados (`barrio-calle-residencial.jpg`); «Barrios donde no se entra en coche» → calle del ascensor da Bica.
- **Maletas (4 fotos):** portada Rossio (Commons); estaciones → Oriente; aeropuerto → T1 (Commons); «Si tu vuelo sale por la noche» pasa de subsección a sección (H2) para poder llevar foto: andén de Olaias, línea Roja.
- **Sin foto a propósito:** tablas de precios (24/48/72 h, «según tu plan»), «Dónde se puede aparcar gratis», «Consignas en tiendas y hoteles», «Servicios que recogen…», «Antes de cerrar la taquilla». No hay foto real que enseñe algo ahí; una de relleno iría contra MENTE-LISBOA §6.
- **Procedencia:** Alfama, Olaias, Oriente y Baixa están en `lisboa-originales` (fotos de José, D-027). `barrio-calle-residencial.jpg` y `funicular-bica-turistas.jpg` son copias con nombre de `reserva/img_5893.jpg` e `img_4587.jpg` (nombres de iPhone) y ya salen publicadas en 3 y 8 páginas, pero no hay nota que diga que son de José: pendiente de confirmar. Las fotos de Unsplash y Pexels de `public/images` son rectángulos negros (vaciadas): no sirven.
- **Candidatas de Commons para lo que falta** (vistas solo en el buscador; licencia por comprobar en la ficha antes de usar; desde la sesión no se pueden descargar, José tiene que adjuntarlas):
  - Puente Vasco da Gama: «Vasco da Gama Bridge aerial view.jpg» (Till Niermann, 2010) o «Ponte Vasco Da Gama, Lisbon, Portugal.jpg» (joeri-c, Flickr, 2011).
  - Cais do Sodré: «Cais do Sodré train station 02.jpg», vestíbulo de la estación (Simon Burchell, 2023).
  - Campo das Cebolas: «Campo das Cebolas 01.jpg».
  - Parquímetro de EMEL: no hay foto útil en Commons (solo el logotipo). Tiene que ser propia.

## Qué había en el borrador de partida (commit `66bccc3`)

- Página propia con estilos genéricos (slate/teal/amber, `rounded-xl`), no la plantilla del blog: no se podía juzgar cómo quedaría publicado.
- `canonical` heredado de la portada.
- Aparcar: tabla con Colégio Militar (2,60 €, 8:00–2:00) que hoy no se puede comprobar: su ficha de EMEL está «em manutenção». Sin la subida de tarifas de la calle, sin colores, sin multas, sin ZAAC concretas.
- Maletas: sin operador de las taquillas de CP, sin medidas, sin el límite de 24 h ni el horario de estación; tarifas del aeropuerto solo de las 3 primeras horas.

## Qué cambia (HECHO)

- La vista previa usa los componentes reales del blog (`ArticleHero`, `ArticleBody` con «Lo esencial», `ArticleToc`, `ArticleRelated`, `ArticleSources`, `ArticleFooter`). No hay diseño nuevo: es la plantilla existente (L-003). Solo son de borrador la caja de aviso de arriba y la de pendientes de abajo.
- `canonical` a la URL del borrador; sigue `noindex, nofollow` y 404 en producción.
- Aparcar: 1.743 palabras (antes ~600). Maletas: 1.436 (antes ~550). Suben porque José pidió profundizar; cada sección responde a una pregunta del autocompletado o de los foros.
- Sin fotos: no hay ninguna foto real de aparcamientos ni taquillas en el repo. Mejor sin portada que con una foto que no representa el tema (misma política que `aeropuerto-lisboa-al-centro`).
- Sin bloques comerciales ni enlaces de afiliado. LUGGit aparece como ejemplo neutral, sin código ni enlace de afiliado (la colaboración no está confirmada).

## Datos comprobados (5/12/2026)

**EMEL, aparcamientos (fichas oficiales):**
| Aparcamiento | Horario / pago | 1 h | Máximo diario |
|---|---|---:|---:|
| Campo Grande (superficie) | L–V 7–24; sáb. y dom. gratis | 1,10 € | 2,60 € |
| Universidade (superficie) | L–V 7–24, sáb. 8–14; dom. gratis | 1,10 € | 2,60 € |
| Calçada do Combro | 24 h | 1,45 € | 13,05 € |
| Chão do Loureiro | 24 h | 1,45 € | 20 € |
| Campo das Cebolas | 24 h | 1,50 € | 25 € |

- EMEL no dice si el máximo diario es por 24 h o por día natural. El artículo lo explica y calcula 24/48/72 h solo como estimación.
- **Calle (EMEL + Lusa/RR 22/7/2026 + SAPO 24):** verde 0,80→0,85; amarilla 1,20→1,25; roja 1,60→1,70; marrón 2,00→2,10 €/h; preta 3,00→3,15 (no se aplica en ninguna calle). Aprobado el 22/7/2026; EMEL lo aplica «a partir de 4 de agosto de 2026» por fases. Máximos: 4 h verde/amarilla, 2 h roja/marrón (4gnews). Billete diario 2,15 € (verde) y 3,15 € (amarilla), L–V 9–19, solo con señal vertical.
- **Pago:** efectivo, MB Way, ePark, Via Verde Estacionar, Telpark, EasyPark, paySimplex (menú de EMEL). Telpark y EasyPark son apps que ya usa mucho conductor español: dato útil y poco contado.
- **Multas:** 30–150 € (art. 71 Código da Estrada, RFM). Bloqueo: 117 € = 30 € + 87 € de tasa, según varias reclamaciones de 2026 en Portal da Queixa (fuente de usuarios, no oficial).
- **Parques Navegante:** gratis 7:30–21:00 con «cartão navegante com passe válido» registrado en cada parque. La Navegante ocasional no lleva pase: no sirve al turista.
- **ZAAC:** Bairro Alto, Alfama, Santa Catarina/Bica y Castelo, control remoto 24 h. El reglamento permite autorizaciones puntuales.
- **ZER:** zona 1 (Av. Liberdade–Baixa) sin coches anteriores a 2000; zona 2, anteriores a 1996; días laborables 7–21 (RTP).
- **Ascensores gratuitos:** Chão do Loureiro → Costa do Castelo y Fanqueiros → Madalena (Time Out); Campo das Cebolas → Sé, gestionado por EMEL (Lisboa para Pessoas). Horario actual sin comprobar.
- **Aeropuerto (ANA, web y reglamento 2026):** 234 taquillas fuera de la T1, Salidas, 24 h, máximo 72 h. Base 3 h: S 3,60 / M 6 / L 9,60 / XL 14,40 €. Suplemento al recoger (no total): S 8,40/14,40/43,20; M 10,80/19,20/45,60; L 16,80/31,20/57,60; XL 24/40,80/67,20 € hasta 24/48/72 h. Totales calculados en el artículo. Más de 72 h: 25,20 €/día hasta 30 días (tope 400 €). Reabrir dentro del periodo = alquiler nuevo. Tarjeta, Apple Pay, Google Pay.
- **CP / Portugal Luggage:** CP lista Cais do Sodré, Oriente, Rossio, Sete Rios y Cascais; 24 h máximo; horario de la estación. Operador: Portugal Luggage (504 taquillas en 10 estaciones). Medidas de Lisboa: 34×43,3×79,8 / 34×58,8×79,8 / 51,2×89,7×79,8 cm. Ubicación en cada estación publicada por el operador. **No publica precios.** Terceros no coinciden: LUGGit dice 3–5 € (julio) y 6/7,50/9 € (agosto). Santa Apolónia: la cita Portugal Luggage, no CP.
- **City Lockers** (metro Rossio y Praça da Figueira, -1, 24 h): precios solo de terceros (LUGGit, nov. 2026: 6 € hasta 12 h, 7,50/9/11,50 € día).

## Investigación SEO (HECHO salvo lo marcado)

No hay acceso a Search Console ni a Google Trends desde la sesión: **no hay volúmenes**. Lo que sigue es demanda observada, no medida.

- **Autocompletado de Google (es-ES, 5/12/2026):**
  - «aparcar en lisboa» → en la calle, barato, 2025, zona azul, gratis, centro, centro gratis, **aparcar en belem lisboa**.
  - «parking lisboa» → aeropuerto, centro, barato, **telpark**, **marques de pombal**, gratis.
  - «lisboa en coche» → tiempo, desde madrid/sevilla/barcelona/valencia, recomendaciones, cómo llegar, dónde aparcar.
  - «consigna lisboa» → centro, **oriente**, aeropuerto, **rossio**, maletas. «dejar maletas lisboa» → aeropuerto, taquillas.
- **Los Viajeros:** hilo «Aparcamiento en Lisboa» con 60 páginas, 1.184 mensajes y ~977.000 lecturas; hilo «Viajar a Lisboa en coche» de más de 60 páginas. Es la mejor señal de demanda sostenida del público español que tenemos.
- **SERP:** «dónde aparcar en Lisboa» y «dónde dejar maletas» los ocupan marketplaces (Parclick, parking.ai, Stasher, Radical Storage, Bounce, LuggageHero, Nannybag, Qeepl, LUGGit) y alguna guía genérica. No aparece una guía editorial independiente con datos oficiales. HIPÓTESIS: hay hueco para una página que no venda plazas y explique las reglas.
- **Canibalización:** ningún artículo trata aparcamiento ni consignas. `como-moverse-por-portugal` habla de coche y peajes en general: se enlaza, no compite.

## Comprobaciones presenciales pendientes

Están en `pendiente` de cada borrador (se ven en la Preview). Las que más valor dan, porque no las publica nadie: precio real de las taquillas de CP en las cuatro estaciones (foto de la tabla), City Lockers, si Campo Grande/Universidade se pueden usar de noche, si el máximo diario es por 24 h, altura máxima de entrada de los parkings del centro, estado de los ascensores del Castelo y de la Sé, y fotos propias para portada.

## Monetización (propuesta, no implementada, L-009)

- Aparcar: la necesidad real es «alojamiento con parking». Lo natural es el enlace a `/blog/donde-alojarse-en-lisboa`, que ya tiene su bloque de alojamiento. No se añade nada nuevo.
- Maletas: si se confirma LUGGit por escrito, un único bloque en «Servicios que recogen y entregan las maletas», con aviso de afiliado, después del texto que explica cuándo compensa. Nunca arriba ni en «Lo esencial».

## Próximos artículos: orden recomendado (ver D-089)

1. **Viajar a Lisboa en coche desde España** — demanda clara (autocompletado por ciudad de origen, hilo de Los Viajeros) y forma cluster con el de aparcar. Debe centrarse en el trayecto (rutas desde Badajoz/Vilar Formoso/Galicia, peajes electrónicos y Easytoll, puentes, ZER) y enlazar a `como-moverse-por-portugal` sin repetirlo.
2. **Tranvía 28: mejorar el artículo existente** (ruta, mapa, precio, horario salen en el autocompletado). Bajo esfuerzo, URL con historial.
3. **Aparcar en Belém** (autocompletado «aparcar en belem lisboa»): primero como sección del artículo de aparcar tras comprobarlo en persona; artículo propio solo si GSC lo pide.
4. **Qué reservar antes de viajar a Lisboa y Sintra** — alta intención comercial, pero hay que construirlo como guía de calendario (qué se agota y con cuánta antelación) que reparte a las fichas y a `/comprar-entradas`, no como otro catálogo. Ya existe `docs/lead-magnet/que-reservar-antes-de-ir-a-lisboa.html`.
5. **Escala en el aeropuerto de Lisboa** — autocompletado con «que hacer», «visa» y «requisitos». Público latinoamericano además del español; se apoya en el de maletas.
6. **Lisboa en crucero por libre** — el autocompletado de «lisboa crucero» lo copan los paseos por el Tajo: la intención está repartida. Hacerlo después, con datos de la terminal.
7. **Puentes y festivos de 2027** — demanda enorme de «puentes 2027 <región>», pero no ligada a Lisboa. Solo como pieza de temporada (enero), cruzando puentes españoles con festivos y cierres portugueses.
8. **Qué hacer en Lisboa un lunes** — utilidad real (los monumentos nacionales cierran), demanda baja (el autocompletado no amplía). Mejor como bloque en guías existentes.
9. **Cómo llegar al Cristo Rei** — **no como artículo nuevo**: ya existe `/actividades/cristo-rei` («Cristo Rei desde Lisboa: horario, ferry y cómo subir»). Mejorar esa ficha (entradas, altura, si se puede subir, Lisboa Card).
10. **Costumbres gastronómicas / Lisboa sin cuestas** — el couvert ya está explicado en una guía y el estado de los elevadores en otra. Mejorar lo existente antes que abrir URL nuevas.

Detectado aparte: «parking lisboa aeropuerto» sale segundo en el autocompletado en español (posible público extremeño y andaluz que vuela desde Lisboa). HIPÓTESIS, a comprobar en GSC antes de escribir nada.

## Fotos (5/12, tarde)

**Actualización:** José adjuntó tres archivos de Commons. Licencias comprobadas en sus fichas. Colocadas en el borrador de maletas:

- Portada: «Lisboa - Estação do Rossio (8226898473).jpg», IngolfBLN, CC BY-SA 2.0, 2012 → `public/images/commons/rossio-andenes-ingolfbln-wikimedia.webp`.
- Sección «Taquillas del aeropuerto»: «Aeroporto Lisboa - panoramio.jpg», Mister No, CC BY 3.0, 2014 → `public/images/commons/aeropuerto-lisboa-terminal-1-wikimedia.webp`.
- No usada: «Rossio Station interior.jpg» (Murgatroyd49, CC BY-SA 4.0). Repite los andenes de Rossio de la portada y solo mide 850 px.

Créditos en `src/data/photo-credits.ts` (se añadieron los tipos de licencia «CC BY-SA 2.0» y «CC BY 3.0») y en `public/images/commons/CREDITOS.md`. El borrador de parking sigue sin fotos. Siguen faltando fotos propias de taquillas, tablas de precios, parquímetros y aparcamientos.

Nota histórica de la búsqueda:


José pide fotos. En esta sesión no se pudo traer ninguna de Wikimedia Commons: el entorno bloquea commons.wikimedia.org y upload.wikimedia.org (403 desde la shell y desde WebFetch), y Vercel rechaza crear un Sandbox (403 «no permission»). Para fotos de Commons hace falta el entorno «portugal-autentico-v2» que se usó para Belém y Navidad, o que José adjunte los archivos. Candidatas encontradas por búsqueda (sin poder verlas ni confirmar licencia en su ficha): Rossio de noche, «Lisboa - Estação do Rossio (8226898473).jpg» (IngolfBLN, vía Flickr); «Rossio Station interior.jpg» (Murgatroyd49, solo 850 px); «Aeroporto Lisboa - panoramio.jpg» (CC BY 3.0, 2014); «LIS T1.jpg»; «Campo das Cebolas 01.jpg». No hay en Commons fotos útiles de taquillas, tablas de precios ni parquímetros de EMEL: para eso, fotos propias (lista en `pendiente`).

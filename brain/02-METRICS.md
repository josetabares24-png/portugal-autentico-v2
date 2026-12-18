# Metrics system

## 18 diciembre 2026 — GSC, Indexación → Páginas (export manual de José)

A 14/12/2026: **150 indexadas, 44 sin indexar**. Evolución: 117 indexadas y 33 sin indexar el 24/11; el 8/12 se pasa a 44 sin indexar, al descubrirse las páginas en/pt.

| Motivo | Páginas |
|---|---:|
| Página con redirección (intencionado) | 14 |
| `noindex` (intencionado) | 3 |
| 404 | 2 |
| Rastreada: actualmente sin indexar (validación iniciada) | 15 |
| Descubierta: actualmente sin indexar | 10 |
| Indexada sin contenido (no crítico) | 1 |

El export no trae la lista de URL; la atribución por motivo es HIPÓTESIS. Lectura y acciones en [el sprint del 18/12](seo/2026-12-18-SPRINT-INDEXACION-Y-SNIPPETS.md). Se vuelve a medir en E-033.

## 18 diciembre 2026 — GSC, rendimiento a 6 meses (export manual de José)

**Fuente:** export del informe Rendimiento que José subió el 18/12. Va del 17/06 al 16/12/2026, búsqueda web. Es dato directo de Search Console, no una cifra contada en conversación.

- **28 días:** 390 clics y 34.491 impresiones, frente a 261 clics y 22.929 impresiones en los 28 anteriores.
- **6 meses:** 907 clics y 93.631 impresiones.
- **Semana 10–16/12:** 80 clics y 6.919 impresiones. Es la vuelta al nivel previo tras el pico del puente del 6–8/12, no una caída (hipótesis, sin comprobar).
- **Baseline a 6 meses para E-032 (D-097):**
  - /blog/lisboa-en-navidad: 74 clics, 7.619 impresiones, posición 7,41.
  - /blog/nochevieja-lisboa: 81 clics, 2.513 impresiones, posición 7,07.
- Este export no es el de Indexación y no identifica las 17 URL no indexadas.

Detalle: [data/GSC-RENDIMIENTO-2026-12-16.md](data/GSC-RENDIMIENTO-2026-12-16.md).

## 1 diciembre 2026 — Fuentes disponibles desde una sesión

- **Vercel Web Analytics:** no activado en `portugal-autentico-v2` ni en `portugal-autentico-v2-prod-merge-phase2` (la API responde 404). No hay pageviews desde Vercel.
- **Logs de Vercel:** el plan Hobby guarda los logs de ejecución 1 hora; solo los grupos de errores de 7 días sirven para diagnosticar después.
- **Search Console:** sin acceso directo; el último dato es el manual del 11/11. El export usado para los títulos del 24/11 no está en el repositorio (ver E-024).
- **Nuevo evento:** `select_content` con `content_type` `home_seasonal` (bloque de temporada de la Home, en Preview).

## 11 noviembre 2026 — GSC, 28 días móviles (reporte manual de José)

**Fuente:** cifras compartidas expresamente por José en conversación el 2026-11-11; aún **no verificadas directamente** con extracción de Search Console.

- **Clics orgánicos de Google:** 208.
- **Impresiones orgánicas de Google:** 19.817.
- **Ventana:** últimos 28 días de la vista consultada por José (el corte exacto de días finalizados no consta).
- **CTR derivado aproximado:** 1,05 % (208 / 19.817).
- **Posición media:** no proporcionada.
- **Pageviews, sesiones, usuarios, reservas y facturación:** no proporcionados; no inferir de clics ni impresiones.
- **Uso comercial autorizado de las métricas:** mencionar valores y su fuente/período al responder a clientes que pidan datos de alcance; aclarar que no son pageviews. No repetir cifras históricas en respuestas si el interlocutor ya las recibió, salvo actualización expresamente relevante.
- **Advertencia de comparación:** los 180 clics y 15.300 impresiones citados para octubre de 2026 pertenecen a un período mensual, no necesariamente comparable con esta ventana móvil de 28 días. No presentar su diferencia como crecimiento causal ni como crecimiento estrictamente equivalente.

## 24 octubre 2026 — Lectura posterior solicitada, sin datos nuevos válidos

José prioriza puntos4/5/6/7. Windsor descubre cuentas/campos pero bloquea lectura por3cuentas frente a1del plan; descartar fila cero con aviso explícito. GSCWizard sigue subscription_required. No cambios de plan/conexiones. [Registro y ventanas](data/SEARCH-ACCESS-2026-10-24.json). Último dato válido sigue17/10; no medir el efecto de PR116 ni contar /en como fracaso el día de publicar. Comparaciones7/28/90d hasta21/10 preparadas, no ejecutadas con datos válidos. Reservas/comisiones desconocidas.

## 22 octubre 2026 — Límites del diagnóstico comercial

Inventario HTML, no conversiones: 69 enlaces reconocidos en 100 páginas (GuruWalk14, Tiqets27, GetYourGuide28); identificadores presentes/patrocinio correcto. Producción base5d3573d. Buscador real devuelve tres tours/siete horarios para23/10 con referido. Windsor rechaza lecturas: tres conexiones con plan gratuito de una; sus ceros son sustitución inválida. No desconectar fuentes ni actualizar plan automáticamente. José desconoce reservas/comisiones: DESCONOCIDAS, no cero. El recuento histórico33 hasta septiembre no representa rendimiento actual. [Informe y fuentes](../docs/commercial-booking-audit-2026-10-22.md). Medidas de scroll son layout de QA, no comportamiento de usuarios.


## Latest snapshot — 20 octubre 2026

[GSC/Windsor, consolidaciones y baseline de publicación](data/CONSOLIDATION-SEARCH-2026-10-20.json). Corte conservador hasta 17/10, web, datos finalizados solicitados. Totales de propiedad: 28 días 125 clics / 10.023 impresiones / 1,25 % CTR / 9,48 posición frente a 55 / 6.565 / 0,84 % / 12,80. En 7 días: 33 clics frente a 40, con 2.989 frente a 2.955 impresiones. No resumir la última semana como mejora uniforme. 35,8 % del hito de 28.000 impresiones/28 días. Todo precede al despliegue del 20/10: no atribuirlo a PR #112. Filas ausentes de candidatas no son demanda medida cero. Periodos, posiciones ponderadas y límites en el JSON y el informe de Fase 7.

## Primary scoreboard

Always report these together for the same period:

1. Organic impressions
2. Organic clicks
3. Organic CTR
4. Average position

Never celebrate impressions alone.

## Standard windows

### Strategic
**Finalized 28 days vs previous finalized 28 days**

Use for trend and milestone tracking.

### Operational
**Finalized 7 days vs previous finalized 7 days**

Use to detect direction, not to prove causality.

### Page experiment
Use 7- and 14-day equivalent windows after a confirmed production deployment. Prefer a longer window when volume is low.

## 1,000/day milestone

The milestone is:

`28-day impressions >= 28,000`

Do not use a single day above 1,000 as success.

## Page-level triage fields

For every page under review capture:

- URL
- clicks
- impressions
- CTR
- average position
- top visible queries
- query count/coverage when available
- date last materially edited
- deployed production date/SHA
- internal links in
- internal links out
- monetization/action clicks if relevant

## Commercial metric for the blog

Once organic growth is stable enough to evaluate conversion, track:

`affiliate_clicks from blog / organic blog sessions * 100`

Also preserve placement/provider context so a click can be traced to the content that created it.

Do not increase affiliate density solely to increase clicks.

## Guardrails

- Search Console fresh data can be revised.
- Query rows are incomplete because Google anonymizes some queries.
- Page-dimension sums can differ from property totals.
- Average position is not a rank tracker; interpret it with impressions and query mix.
- A lower CTR can be normal if the site expands into broader/lower-ranking queries.
- Never attribute a movement to a code/content change unless the production deployment date is known.

## Minimum evidence before a conclusion

Prefer:
- at least 7 finalized days after deployment;
- 14 days when volume is low;
- enough impressions to make the change observable.

If a page has fewer than roughly 200 post-change impressions, label the result **inconclusive** rather than forcing a verdict.

## Weekly scorecard template

| Metric | Current 28d | Previous 28d | Change |
|---|---:|---:|---:|
| Impressions | | | |
| Clicks | | | |
| CTR | | | |
| Avg position | | | |
| Blog impressions | | | |
| Blog clicks | | | |
| Pages with >=50 impressions | | | |
| Pages positions 4–10 | | | |
| Pages positions 11–20 | | | |

Then write only three conclusions:
1. What clearly improved?
2. What clearly worsened?
3. What single area deserves the next experiment?


## Affiliate segmentation quality

Commercial reporting is not complete if it only reports total `affiliate_click`.

Preferred breakdown:
- page_path
- link_domain
- link_url
- UTM campaign/content parsed from link_url
- activity/provider context when available

Historical baseline through 2026-09-22 has empty `link_url` / `link_domain` for affiliate_click events.

From the 2026-09-23 instrumentation change onward, verify that those standard dimensions populate before making provider/placement conclusions.

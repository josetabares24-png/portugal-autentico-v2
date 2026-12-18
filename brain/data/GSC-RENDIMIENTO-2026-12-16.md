# Search Console: rendimiento a 6 meses (export de José, 18/12/2026)

**Fuente:** export manual que José subió el 18/12/2026 («Estaba_diciembre_2026.zip»). Informe **Rendimiento**, búsqueda web, últimos 6 meses: del 17/06 al 16/12/2026. El ZIP no se guarda en el repositorio. Los dos últimos días (15–16/12) pueden revisarse al alza.

**No es el informe de Indexación.** No dice cuáles son las 17 URL «no indexadas». Para saberlo hace falta: Indexación → Páginas → «Por qué no se indexan las páginas» → abrir cada motivo → Exportar.

## Totales

- 6 meses: **907 clics, 93.631 impresiones**.
- 28 días hasta el 16/12: **390 clics y 34.491 impresiones**, frente a 261 clics y 22.929 impresiones en los 28 días anteriores.
- Por dispositivo: el móvil suma 640 clics con 59.779 impresiones (posición 8,3). El ordenador suma 251 clics (posición 18,96).
- Por país: España 615 clics. Portugal 192 clics con 23.940 impresiones (CTR 0,8 %).

| Mes | Clics | Impresiones |
|---|---:|---:|
| Julio | 16 | 2.585 |
| Agosto | 63 | 6.389 |
| Septiembre | 65 | 6.809 |
| Octubre | 180 | 15.298 |
| Noviembre | 317 | 28.485 |
| Diciembre (1–16) | 261 | 22.517 |

## Diciembre: pico y vuelta al nivel anterior

| Semana | Clics | Impresiones |
|---|---:|---:|
| 26/11–02/12 | 93 | 7.305 |
| 03/12–09/12 | 144 | 13.414 |
| 10/12–16/12 | 80 | 6.919 |

**Hecho:** el pico del 5 al 7 de diciembre (entre 2.364 y 2.994 impresiones al día) coincide con el puente español de la Constitución y la Inmaculada. La semana del 10 al 16 queda un 5 % por debajo de la semana anterior al pico en impresiones (6.919 frente a 7.305). En clics queda en 80 frente a 93.

**Hipótesis:** es estacional y no una caída. No se ha comprobado. Todo es anterior al despliegue de Codex del 17/12 y no se le atribuye.

## Páginas que más traen (6 meses)

| Página | Clics | Impresiones | CTR | Posición |
|---|---:|---:|---:|---:|
| /blog/tarjeta-navegante-lisboa | 212 | 10.385 | 2,04 % | 5,24 |
| /blog/nochevieja-lisboa | 81 | 2.513 | 3,22 % | 7,07 |
| /blog/lisboa-en-navidad | 74 | 7.619 | 0,97 % | 7,41 |
| /blog/como-pagar-en-portugal | 46 | 4.754 | 0,97 % | — |
| /blog/obidos-vila-natal | 45 | 4.102 | — | — |

**Mucha impresión y poco clic:**
- /blog/metro-lisboa-guia: 3.602 impresiones, CTR 0,22 %, posición 8,5.
- /blog/como-moverse-por-lisboa: 3.088 impresiones, CTR 0,55 %.
- Estación de Oriente: 2.514 impresiones, CTR 0,6 %.

**Consultas cerca del top 10 (posición 8–20):**
- «time out market lisboa»: 505 impresiones, posición 10,6.
- «bacalhau»: 483 impresiones, posición 8,7.
- «estilo manuelino»: 478 impresiones, posición 7,9, 0 clics.
- «horario metro lisboa»: 151 impresiones, posición 9,3.
- «cuando encienden las luces de navidad en lisboa»: 112 impresiones, posición 9,0.

Google anonimiza buena parte de las consultas: la suma de la tabla de consultas no llega al total de clics.

## URL con impresiones que no están en el sitemap (98)

- **74 son anclas** (`#seccion`) de páginas que sí están en el sitemap. El canonical apunta a la página principal. Es como Search Console informa los enlaces de salto, **no es un problema**.
- **13 son URL antiguas con redirección 301/308 hacia la URL actual.** Comprobado con curl el 18/12. La dirección es correcta y las redirecciones se definen en `next.config.mjs`. Con más impresiones:
  - /transporte → /blog/como-moverse-por-lisboa: 1.481 impresiones, posición 58,8.
  - /presupuesto → /calculadora-presupuesto-lisboa: 285.
  - /apps → /blog/mejores-apps-lisboa: 135.
  - /blog/barrios-lisboa-donde-alojarse → /blog/donde-alojarse-en-lisboa: 81.
  - /blog/tarjeta-lisboa-card-vale-pena → /blog/lisboa-card-vale-la-pena: 54.
  - /actividades/tranvia-28 → /blog/tram-28-historia-guia: 53.
- **2 dan 404:** /quiz (9 impresiones) y /blog/oriente-estacion-estacao-lisboa-tren-autobus-metro-es.html (1).
- **6 son noindex a propósito:** /actividades, /planifica-tu-viaje, las tres páginas legales y /faq.
- **1 es una paginación:** /blog?page=2.
- **1 es `clerk.estabaenlisboa.com`:** 5 clics y 219 impresiones. Clerk se quitó en D-077. El DNS y la cuenta quedaron pendientes de José después del deploy (ver la entrada de D-077 en `06-DECISIONS.md`). Desde aquí no se puede consultar porque el proxy no resuelve ese host.

## URL del sitemap sin ninguna impresión en 6 meses (15)

- **11 páginas en inglés y portugués** publicadas a primeros de diciembre. Todavía es pronto para leerlas.
- **4 artículos en español publicados el 2/11** (commit `67e1119`), que llevan 6 semanas sin una sola impresión:

| Artículo | Respuesta | Robots | Canonical | Enlaces desde otros artículos |
|---|---|---|---|---:|
| gastronomia-portuguesa-guia | 200 | index | propio | 5 |
| terremoto-lisboa-1755 | 200 | index | propio | 2 |
| novedades-lisboa-2026 | 200 | index | propio | 0 |
| vinos-portugueses-guia | 200 | index | propio | 0 |

Los cuatro están en el sitemap. **Hipótesis:** son parte de las 17 «no indexadas», en «Rastreada/Descubierta: actualmente sin indexar». Se confirma con el export de Indexación o con la inspección de URL.

## Qué no se hizo

No se cambió nada en código ni en producción. Según AGENTS.md, no se borra, noindexa ni redirige una URL con demanda sin revisar Search Console, enlaces y destino. Las redirecciones existentes son correctas y no necesitan cambios.

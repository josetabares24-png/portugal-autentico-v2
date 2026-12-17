# Transporte y SEO · 17 de diciembre de 2026

La referencia de esta fase es el [piloto de dos artículos](2026-12-17-PILOTOS-LECTURA.md) en ec1e153. Main permanece en 2307525. La propuesta se limita a la rama local codex/seo-transporte. No hay fusión, publicación, modificación de las cuentas de medición ni activación general de la plantilla. Falta la aprobación visual de la extensión.

## Riesgos y alcance

- **Alto, intención y posicionamiento.** La guía de Navegante destaca en el resumen mensual de Search Console de noviembre. Se conserva el título. Se aclara qué cubre el soporte y se corrige la frase que confundía validación y cobro en la FAQ y el JSON-LD. Las cifras de los informes privados quedan fuera del repositorio. La exportación histórica por URL y el resumen del mes no tienen la misma ventana. Falta el desglose actual por consulta y página, el estado de indexación detallado y GA4.
- **Alto, utilidad del viaje.** Se separan las preguntas del lector. Metro explica cómo leer la correspondencia, la guía general elige transporte según destino y desnivel, Aeropuerto ofrece la ruta a Rossio y el 208 nocturno, Lisboa Card compara la cuenta de Belém y el 28E aclara en qué sentido subir. Solo Aeropuerto, Lisboa Card y 28E cambian la metadescripción. Quedan intactos títulos SEO, H1, anclas, URL, redirecciones, fotos y destinos comerciales de las cinco.
- **Alto, datos variables.** No se debe sugerir al visitante que cuente con el 55E durante el cierre anunciado. Se elimina una promoción sin respaldo en el precio publicado. En Lisboa Card se mantienen los escenarios de compra con y sin transporte y se distingue la recogida de la reserva. Se incorporan ocho referencias y cuatro enlaces internos sin retirar los anteriores. Las guías de aparcamiento y consignas pasan a recibir enlaces desde otras guías. Evaluar la utilidad de un enlace a Sinchi y otro a la casa de Cristiano desde páginas afines.
- **Medio, legibilidad.** En compilaciones privadas con EEL_PREVIEW_TRANSPORTE=1 las cinco guías reutilizan el módulo de lectura existente. La variable solo controla el estilo de estas cinco, las ediciones de contenido pertenecen a la rama. Sin ella continúan los dos pilotos visuales originales. Sin nuevos estilos, fuentes, paleta, fotos ni cambios de navegación. A 390 px las cinco entradillas pasan de 322 a 358 px y empiezan entre 125 y 168 px antes. Las capturas emparejadas de móvil y ordenador se entregan fuera de git.
- **Medio, pruebas y rastreo.** Dos artículos generados con map escapaban a las expresiones regulares del sitemap y la cronología. Los controles ahora cargan el catálogo real y comprueban su orden. El sitemap leía la fecha del catálogo mientras BlogPosting usaba la ficha del artículo. La ausencia de una comparación entre ambos dejaba pasar revisiones desincronizadas. La nueva prueba falló en Navidad, Nochevieja, planes gratis, fado, mercados, excursiones y Alfama. Solo se trasladaron sus fechas de revisión ya declaradas al catálogo. En estos siete casos el HTML editorial bajo control permaneció idéntico. No se asignó una fecha de actualización a los seis artículos que carecían de ella.

## Fuentes y reservas

Consultas del 17 de diciembre de 2026. [Tarifas de Carris](https://www.carris.pt/descubra/novo-tarifario-2026/), [títulos y condiciones de transbordo](https://carris.pt/compre/viagens-ocasionais/), [208](https://www.carris.pt/viaje/carreiras/208/), [15E](https://www.carris.pt/en/travel/carreiras/15e/), [28E](https://www.carris.pt/viaje/carreiras/28e/) y [aviso de Graça del 15 al 18 de diciembre](https://www.carris.pt/viaje/alteracoes-de-servico/osdo3392026/). Revisar este aviso si se publica después del 18 de diciembre.

[Turismo de Lisboa](https://shop.visitlisboa.com/pt/products/lisboa-card) indica 31, 51 y 62 € por adulto y 21, 28 y 35 € por niño hasta el 31 de marzo de 2027. [CP](https://www.cp.pt/info/w/lisboa-card) detalla los trenes. El ejemplo suma la entrada de adulto a [Jerónimos](https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo) y a la [Torre de Belém](https://www.museusemonumentos.pt/pt/museus-e-monumentos/torre-de-belem). Los 2 € de ahorro requieren ambas visitas y tarifa completa. Confirmar reservas y disponibilidad.

El plano de la red se contrastó con la copia oficial de 2026 en el proyecto. El servidor de Metro devolvió 403 y ANA no entregó texto informativo. Antes de publicar, revalidar el pago bancario de 1,92 €, el horario y los tiempos del trayecto. Revisar todas las tarifas de transporte al cambiar de año.

## Prueba y decisión

Usar dos servidores con la misma configuración pública de afiliación. Tomar la referencia en ec1e153 antes de comparar. En la copia de prueba activar EEL_PREVIEW_TRANSPORTE=1 tanto al compilar como al arrancar. La comprobación transporte solo admite las seis revisiones de texto descritas y mantiene el control estricto sobre las otras rutas.

```sh
SMOKE_BASE_URL=http://127.0.0.1:3391 npm run smoke:editorial-template -- snapshot /tmp/pilotos.json
SMOKE_BASE_URL=http://127.0.0.1:3000 npm run smoke:editorial-template -- transporte /tmp/pilotos.json
SMOKE_BASE_URL=http://127.0.0.1:3000 npm run smoke:sitemap
npm run test:blog-chronology
```

- Compilación, lint, typecheck y 31 scripts correctos. 69 controles del sitemap y 71 fechas de revisión coincidentes. 2.109 verificaciones de DOM en 81 rutas. Frente a main, los 77 artículos de catálogo mantienen títulos, encabezados, índices, canónicas, destinos y atributos de sus 65 enlaces patrocinados. Entre los 150 destinos del sitemap no se detectaron enlaces internos rotos, títulos ni descripciones exactamente duplicados.
- En copias en memoria, ocho cambios simulados provocaron fallo como se esperaba. Se ensayaron la pérdida de un enlace comercial, una campaña distinta, canónica alterada, texto eliminado, respuesta estructurada distinta, pérdida de fuente, pérdida de imagen social y texto alterado fuera del lote.
- Los 77 artículos públicos respondieron 200 con canónica propia, H1 único y sin noindex detectado. Esto no demuestra su indexación en Google. El aviso de validación por rastreo sin indexación requiere obtener las URL concretas antes de proponer cambios.
- Chromium local en siete artículos y cinco anchos, teclado, índices y consentimiento simulado. Los seis enlaces patrocinados de la muestra emitieron solo los eventos locales esperados. Sin tráfico comercial ni medición real de conversiones. Se validaron 48 recursos sociales distintos para 77 páginas. Doce fichas apuntan a imágenes sociales de más de 1 MB. El tamaño de ese recurso no equivale al coste de la imagen optimizada en el cuerpo.
- **Hipótesis.** La respuesta temprana y las comparaciones de precio pueden facilitar la decisión. No se ha medido un cambio de tráfico o ventas. Tras aprobación y eventual publicación, comparar ventanas completas de 28 días, controlar dispositivo, posición y estacionalidad, y revisar consultas que comparten varias URL. Antes de ampliar la plantilla, revisar las comparativas. Priorizar información festiva y reservas entre las 70 guías restantes.

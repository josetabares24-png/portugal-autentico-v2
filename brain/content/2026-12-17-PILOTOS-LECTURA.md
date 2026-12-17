# Lectura en móvil y escritorio · dos prototipos

José aprobó la dirección del [primer prototipo](2026-12-17-PROTOTIPO-MANUELINO.md) y pidió contrastarla con un artículo práctico. La propuesta sigue en la rama local, sin fusión, publicación ni autorización para extender la plantilla. La referencia de ambas capturas es main 2307525. El prototipo anterior fue 086f1b0.

## Diagnóstico y decisiones

- **Alta, decisión de compra.** En Navegante la apertura y la tabla sugerían cuatro viajes para elegir el billete diario. El cálculo del propio cuerpo daba 6,88 € por cuatro cobros de zapping frente a 7,25 € por 24 horas. La guía confundía subidas, transbordos y cobros. Se explica el caso del 15E y se distinguen cuatro billetes sencillos de cinco cobros de zapping. Se conservan las ocho opciones, todos los importes, las siete fuentes y los dos enlaces Tiqets, uno tras Lisboa Card y otro al final.
- **Alta, regresiones.** Una expresión regular ignoraba dos fichas generadas con map. Al faltar ambas, el orden esperado se desplazaba, la paginación parecía rota y el noveno archivo quedaba sin comprobar. Se recorre el catálogo real, las páginas especiales y la ficha noindex de evitar turistadas. Se protege cada enlace patrocinado, incluidos los ajenos al módulo de reservas. El enlace oficial del Castelo debe seguir sin campaña.
- **Media, lectura.** A 390 px las dos fichas tenían una entrada de 322 px y capitular de 47,5 px. Ahora la entrada mide 358 px y su inicial tiene los mismos 19 px que el texto. La tabla de Navegante pasa de 2249 a 1625 px de altura con las mismas ocho filas. Cada opción se entiende sin recurrir a la anterior. Se mantiene la tabla semántica. En pantallas bajas de escritorio el índice largo se desplaza con la página. El manuelino recupera los siglos XV y XVI, el significado de la cruz y la duración orientativa del paseo.
- **Media, tarjetas y datos.** Diez portadas se retiraron con intención. Su ausencia se propagaba a las redes. Se reserva og-default.jpg de la marca para compartir esos artículos, sin mostrarla en el cuerpo. ByBoat recibe un BlogPosting coherente con la ficha. Las nueve respuestas de /faq quedan en el HTML dentro del acordeón, con el botón asociado a su panel. Se han corregido ARIA en el buscador y las dependencias del seguimiento de itinerarios sin alterar su presentación.
- **Límite del experimento.** Solo las fichas del manuelino y Navegante activan lectura.module.css. Se mantienen Abril Fatface y Heebo, los colores, fotografías y créditos. La portada y azulejos, a 390 y 1440 px, dieron capturas idénticas a main.

## Contraste de información

El 17 de diciembre de 2026 se contrastaron el [soporte](https://www.metrolisboa.pt/comprar/cartao-navegante-ocasional/), el [tarifario de Carris](https://www.carris.pt/descubra/novo-tarifario-2026/), [los transbordos](https://carris.pt/compre/viagens-ocasionais/), [los precios de CP](https://cp.pt/info/documents/d/cp/precos-comboios-urbanos-lisboa), [Lisboa Card](https://shop.visitlisboa.com/pt/products/lisboa-card), [Jerónimos](https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo) y [Torre de Belém](https://www.museusemonumentos.pt/pt/museus-e-monumentos/torre-de-belem). Se conservó el importe previo de 1,92 € para el pago bancario en Metro. La tarifa específica no se pudo reconfirmar por HTTP 403. Requiere contraste antes de publicar. No se actualizaron las fechas editoriales.

## Evidencia y reproducibilidad

- Usar las mismas variables públicas de afiliación en las dos compilaciones. Desde la rama, con dos servidores locales y un directorio de evidencia fuera de git, ejecutar los dos comandos siguientes. El modo ordinario check sigue exigiendo coincidencia de contenido. lectura admite únicamente las revisiones identificadas, con huellas exactas de los textos y bloques. Una edición posterior exige revisar esas diferencias.

```sh
SMOKE_BASE_URL=http://127.0.0.1:3391 npm run smoke:editorial-template -- snapshot /tmp/lectura-main.json
SMOKE_BASE_URL=http://127.0.0.1:3000 npm run smoke:editorial-template -- lectura /tmp/lectura-main.json
```

- 31 de 31 scripts de test, smoke y lint editorial correctos. Build con 189 páginas estáticas, lint y typecheck correctos. 2109 controles sobre 81 páginas, incluidos 77 artículos de catálogo, una ficha noindex y tres rutas de referencia. Los 65 enlaces patrocinados de los 77 artículos conservan URL, texto, rel, destino de apertura y ubicación de reserva. El comparador detectó los 13 cambios de control introducidos en copias en memoria, incluidos un precio, una fuente, texto, fotografía, posición, canonical y esquema.
- 150 rutas del sitemap, sin cambios de inventario, sin enlaces internos rotos detectados. El blog pasa de 67 a 77 fichas con og:image. No se han probado las cachés de redes sociales. Se mantienen cuatro fichas sin enlaces desde otro artículo, accesibles desde otras rutas.
- Chromium local a 320, 360, 390, 414, 640, 768, 1024 y 1440 px. Sin desbordamiento de página ni destinos de índice ausentes. Los nueve acordeones abren y cierran con teclado. Se interceptaron las solicitudes para que el navegador solo recibiera HTML y recursos locales. Con consentimiento simulado, los tres eventos de afiliación de las dos fichas coincidieron con la referencia. Sin consentimiento hubo cero eventos. No se transmitieron clics a socios o GA4.
- **Hipótesis.** Resolver antes la compra y permitir comparar más precios por pantalla puede facilitar la decisión. No se ha medido la experiencia en campo, el tráfico, la posición ni la conversión. No hubo acceso a datos actuales de Search Console ni Analytics.

## Siguiente decisión

Revisar ambos pilotos antes de ampliar. Proponer un primer grupo de cinco guías sobre Metro, transporte general, aeropuerto, Lisboa Card y tranvía 28. Después, siete grupos de diez con una revisión individual, contraste de fuentes y control de cambios por URL. Adelantar la información estacional cuando sea necesario. Mantener la revisión de producción como decisión independiente.

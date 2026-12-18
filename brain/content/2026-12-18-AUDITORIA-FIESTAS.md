# Segunda auditoría · Navidad y Nochevieja

Referencia 6bba57e. El resumen de noviembre de Search Console justifica priorizar estas guías por temporada. La rama codex/auditoria-fiestas queda en prueba privada, pendiente de aprobación de publicación. La variable EEL_PREVIEW_FIESTAS=1 activa la composición de lectura solo en estas dos páginas. EEL_PREVIEW_TRANSPORTE=1 conserva el grupo de prueba anterior. Ambas se usan durante la compilación y el arranque. Los cambios de contenido forman parte de la rama.

## Hallazgos y resolución

- La respuesta y FAQ de Nochevieja aún afirmaban que no había programa. [Visit Lisboa](https://www.visitlisboa.com/pt-pt/eventos/new-year-s-eve-lisboa-1) identifica la edición 2026/27 y publica los horarios de M80, drones, fuegos y Mizzy Miles. Se conserva la tabla de 2025 como referencia explícita. Revalidar el dispositivo de transporte antes de publicar.
- El [Oceanário](https://oceanario.pt/planear-visita/) abre a las 09:30 el 24 y el 31 de diciembre. La tabla decía 10:00. El 1 de enero figura de 11:00 a 20:00 con última entrada a las 19:00. Se distingue el cierre del [Rossio](https://www.adbaixapombalina.pt/rossio-christmas-market.html) del final de [Wonderland](https://www.visitlisboa.com/pt-pt/eventos/wonderland-lisboa_) y de las [luces](https://www.visitlisboa.com/pt-pt/eventos/iluminaces-de-natal-2). Se retiró solo el enlace de agenda con 404. La [noticia municipal](https://www.lisboa.pt/cidade-informa/noticias/detalhe/cidade-celebra-chegada-do-natal-no-terreiro-do-paco) ya enlazada acredita el encendido.
- Una regla aplicaba el ancho de una columna de precios a tablas de dos a cinco columnas. Su alcance queda limitado a tablas de tres columnas del módulo de lectura. Sin cambio de fuentes, paleta, logotipo ni imágenes.

## Pruebas y siguiente decisión

Los 77 artículos se examinaron a 320 px. Las cabeceras de tabla visualmente ocultas daban falsos positivos. No se halló desbordamiento de página ni celdas visibles del cuerpo. Quedan 65 entradas con capitular y 12 páginas con recursos sociales mayores de 1 MB. No se extiende automáticamente la edición. Las dos páginas se verificaron también a 390, 768, 1024 y 1440 px. La entrada a 390 px pasó de 322 a 358 px. Hubo 31 scripts correctos, build de 189 páginas estáticas, lint y typecheck correctos. Comparación de HTML en 81 rutas, sin diferencias en los campos controlados de las otras 79. Se preservan las canónicas, índices y los 65 enlaces patrocinados de los 77 artículos.

El aviso de Google acredita el inicio de una validación de 17 páginas sin aportar sus direcciones. El conector de inspección no devolvió la propiedad. No inferir el listado a partir de la ausencia de clics o de las redirecciones. Pendiente el informe de cobertura. No se han enviado solicitudes de indexación ni se ha tocado producción.

Tras aprobación, aislar primero las guías estacionales. Revisar Rossio el 22 de diciembre y los avisos especiales antes del 31. Comprobar enlaces, etiquetas y afiliación a las 24 horas. Evaluar por consulta, dispositivo y ventana de 28 días, teniendo en cuenta la estacionalidad. La mejora de utilidad es una hipótesis.

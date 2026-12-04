# LOCKED DECISIONS — Mente Lisboa

Este archivo contiene decisiones que no pueden ser sustituidas silenciosamente por un agente, una sesión nueva o una interpretación distinta de los datos.

Si la evidencia sugiere que una decisión LOCKED debería cambiar:
1. señalar el conflicto;
2. mostrar la evidencia;
3. explicar el coste/beneficio de cambiarla;
4. esperar una instrucción explícita de José antes de sustituirla.

## L-001 — Mente Lisboa v2 es el marco operativo
**Estado:** LOCKED  
**Fecha:** 2026-09-23

Antes de proponer cambios importantes hay que revisar memoria, decisiones LOCKED, métricas, aprendizajes y estado real de la web/código.

No diseñar desde una hoja en blanco.

## L-002 — Voz humana
**Estado:** LOCKED  
**Fecha:** 2026-09-23

Si José no diría una frase hablando con una persona, no debe publicarse así.

Evitar slogans abstractos, copy corporativo, clichés turísticos y lenguaje reconociblemente generado por IA.

## L-003 — Aprobación visual
**Estado:** LOCKED  
**Fecha:** 2026-09-23

Ningún cambio en diseño, estética, tipografía, colores, distribución de elementos o identidad visual de Estaba en Lisboa se implementa sin aprobación explícita previa de José, sea cual sea su tamaño. Se puede investigar y preparar una propuesta o maqueta separada; no se modifica el código del sitio para implementar la propuesta antes del visto bueno.

Toda propuesta visual incluye cuatro vistas: antes y después en móvil, y antes y después en ordenador. Usar la misma página, estado y dimensiones dentro de cada pareja; indicar el punto de partida y distinguir maqueta de implementación.

Aprobación estratégica, comercial o editorial no equivale a aprobación visual. La aprobación para implementar tampoco autoriza publicar o fusionar a producción: deben constar los permisos correspondientes.

**Actualización:** 2026-12-04, instrucción explícita de José.

## L-004 — Evidencia antes de causalidad
**Estado:** LOCKED  
**Fecha:** 2026-09-23

Registrar baseline antes de cambios importantes y no atribuir mejoras o caídas a una modificación sin evidencia suficiente.

## L-005 — No conservar por coste hundido
**Estado:** LOCKED  
**Fecha:** 2026-09-23

Nada se conserva solo porque ya fue construido. Producto, sección o página debe justificar su existencia por utilidad, demanda, aprendizaje, confianza, conversión o valor como activo.

Esto no autoriza borrar URLs con demanda orgánica sin revisar impacto SEO y destino.


## L-006 — GitHub + memoria en cada cambio importante
**Estado:** LOCKED  
**Fecha:** 2026-09-23

Todo cambio importante de producto, SEO, contenido, arquitectura, medición o negocio debe:

1. partir del estado real del repositorio;
2. ejecutarse mediante rama/commit/PR en GitHub;
3. pasar las validaciones aplicables antes de merge;
4. actualizar Mente Lisboa con el diagnóstico, decisión, baseline, experimento o aprendizaje relevante.

El trabajo no se considera terminado si solo existe en el chat o en código sin memoria operativa.

Cambios triviales de texto o correcciones menores pueden agruparse, pero las decisiones que afecten rumbo deben quedar registradas.


## L-007 — Service leads are not newsletter subscribers
**Estado:** LOCKED  
**Fecha:** 2026-09-23

Enviar un formulario de contacto, pedir un presupuesto o solicitar un plan personalizado no autoriza por sí solo a añadir ese email a la newsletter.

Marketing y prestación/respuesta del servicio son finalidades separadas.

Si en el futuro queremos ofrecer newsletter dentro de un formulario de servicio:
- debe existir una opción separada, clara y voluntaria;
- no puede venir marcada por defecto;
- el sistema debe poder demostrar qué consentimiento se obtuvo y en qué contexto.

Nunca reutilizar silenciosamente una lista transaccional o de leads como lista de marketing.


## L-008 — Hilos comerciales: continuidad, no repetición
**Estado:** LOCKED  
**Fecha:** 2026-11-11

Antes de redactar o enviar respuestas desde Estaba en Lisboa, recuperar el historial **enviado y recibido**, no solo el último correo ni la etiqueta «no leído». Distinguir respuesta realmente pendiente de seguimiento y de tareas que requieren ejecución sin otro email.

- Registrar para la redacción: oferta/condiciones ya explicadas, preguntas respondidas, preguntas nuevas, compromisos vigentes y siguiente paso.
- No repetir presentación de la web, precio, cifras Search Console, propuesta editorial, disculpas o preguntas ya resueltas, salvo necesidad explícita.
- Dar prioridad a contestar preguntas concretas; no inventar tráfico ni equiparar impresiones con visitas o pageviews.
- Ajustar idioma, formalidad y longitud a la persona; borrar frases de relleno y respetar el estilo humano de L-002.
- Aplicar una comprobación de novedad frase a frase y una única acción útil al cierre. Si no hay información nueva ni una decisión que desbloquear, no enviar por inercia.
- No enviar correos sin autorización. No almacenar contenido de emails privados, contactos personales ni contratos en el repositorio público.

Aprendizaje: los borradores comerciales del 2026-11-11 repetían datos y argumentos que el destinatario ya había recibido; se corrigió el procedimiento antes del envío.

## L-009 — Coordinación, medición y altas comerciales
**Estado:** LOCKED  
**Fecha:** 2026-12-04

- Revisar ramas y PR activos antes de editar. Coordinar con Claude quién lleva cada parte y trabajar en ramas separadas. No modificar su rama ni duplicar implementaciones. Si no se puede acordar un solapamiento, dejarlo pendiente y continuar solo lo independiente.
- La medición, automatización y el análisis comercial pueden prepararse fuera de producción. No fusionar ni desplegar cambios que afecten a producción sin autorización explícita de José.
- Ningún producto comercial nuevo se incorpora hasta que haya datos reales que justifiquen la propuesta y José apruebe la incorporación. Documentar demanda e intención de compra, calidad editorial y, cuando haya datos, reservas realizadas y comisión neta. Los clics o las proyecciones no prueban ventas.

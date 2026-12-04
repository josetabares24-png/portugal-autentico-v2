# Belém antes de 1940 — auditoría y reescritura, 2026-12-04

**Estado:** aprobado por José y listo para publicar en `preview/belem-antes-de-1940` (PR #148): indexable, en el catálogo, en el sitemap y con enlaces internos. Falta su confirmación para el merge. Decisiones: [D-086](../06-DECISIONS.md), D-087 y D-088.

**Aprobado por José (4/12, D-088):** publicación preparada en la rama (indexable, catálogo, sitemap, enlaces desde la guía de Belém y Pastéis); falta su confirmación para fusionar. Medición: E-030.

**Versión 3 (4/12, tarde, [D-087](../06-DECISIONS.md)):** a petición de José, sin mapa, créditos plegados al final y texto humanizado con [BLOG-HUMANO-AUTOPROMPT](../prompts/BLOG-HUMANO-AUTOPROMPT.md). Lo de abajo sobre el mapa queda como registro del método; el mapa ya no está en la página (se puede recuperar del commit `f462df1`).

Origen: borrador de ChatGPT (`b44753b`) a partir de la investigación de Pongo (Notion privado, no se enlaza en el repo). José pidió auditarlo desde cero como director editorial, diseñador, historiador, SEO y desarrollador.

## Qué estaba mal en el borrador (HECHO)

- **Técnico:** `canonical` heredado de la portada (`https://estabaenlisboa.com`), Open Graph genérico de la web, sin `BlogPosting` ni `BreadcrumbList`. Imágenes enlazadas en caliente desde Wikimedia (una JPG de 2.764 px y ~1,6 MB). Mapa con 8 teselas remotas (OSM + ArcGIS) a zoom 17, cuadrado, sin escala útil para caminar. La foto de la fuente y el geolocalizador no existían; con la cabecera global `Permissions-Policy: geolocation=()` tampoco habrían funcionado.
- **Mapa:** la fuente de los delfines estaba 35 m al sur de donde la dibuja el plano de 1909 (en la calle, no en el largo). Paradas 1 y 2 a 15 m: se solapaban en móvil. El deslizador cambiaba opacidad; no había comparación real ni marcas de lo derribado.
- **Texto:** correcto pero plano y sin la historia humana. Sin portada. Etiqueta «Borrador editorial» visible.

## Correcciones a la investigación de Pongo (HECHO, comprobado en la fuente)

- El grabado de 1882 es de «Macedo e **Christino**» (no «Curiatino»), grabado por Alberto. *O Occidente* n.º 130, 1 de agosto de 1882.
- No era un «grifo»: un **depósito de agua salada en tanque de hierro** para lavar el pescado y un *marco fontenario* de agua salada.
- **Quien nació de una reunión de comerciantes fue *O Comércio da Ajuda***, no *Écos de Belém*. Lo que sí dice ese número (4/1/1936): *Écos de Belém* lo dirigía João Bastos Nunes y entraba en su 5.º año.
- No verificado y retirado del texto: «2 escrituras y 9 depósitos judiciales» (Anales 1939) y el realojo en Bairro da Boa Vista (Anales 1941). La hemeroteca y el Archivo Municipal están tras un desafío de Cloudflare; no se forzó.
- No verificados y no usados: los nombres antiguos «Travessa do Mercado» y «Rua do Bahuto e Gonçalves» (los rótulos del plano no se leen a la resolución del servicio).

## Hallazgos nuevos que entran en el reportaje (HECHO)

- *O Occidente* 1882: el mercado se levantó en el **solar de la antigua cárcel** (de ahí Rua da Cadeia), expropiando tres casas; primera piedra 21/7/1880; abre 29/6/1882; 40 puestos, dos naves, 106 columnas; «assente sobre a margem do Tejo»; antes se vendía en un largo junto al muelle, «pomposamente *a praça*». Belém era municipio propio.
- Plano de 1909 + OSM: el **aterro** ya separa el mercado del río y la dársena de 1909 tiene la misma forma que la Doca de Belém actual. Hoy el agua más cercana está a ~190 m.
- Fonseca (tesis Lusíada, citando a Marina Tavares Dias, *Lisboa Desaparecida*, 1996): la respuesta del secretario de Cottinelli («¿de este lado de los Pastéis o del otro?»); obras desde el 15/2/1939; lista de calles derribadas; 10/3/1939 «indemnizaciones irrisorias»; casos de Julian Prado Rodriguez (Travessa do Chafariz da Bola 13, 14 días de aviso, 7.941$36) y Graça Rabaça Loureiro (zapatería A Favorita de Belém, 13.200$00); «solo faltan tres»; carteles de Cottinelli; «ciclón centenario»; el mercado rehecho dentro de la Exposición; la zona derribada es hoy el césped junto a Vieira Portuense y el aparcamiento frente a los Pastéis.
- Hoja de sala del Padrão (2020, comisario Pedro Rito Nobre): «metade do bairro desapareceu», Ramalho Ortigão 1876, *Écos de Belém* 10/7/1940 («luces de mil colores»), Casa de Belém que se pensaba reconstruir, 442.000 m², 163 días.
- Toponimia municipal: la fuente de 1848 en el Chão Salgado (palacio del duque de Aveiro arrasado y salado en 1759), de Malaquias Ferreira Leal y Alexandre Gomes; retirada en 1940, en el Largo do Mastro desde 1947. La columna de 1759 sigue en el Beco do Chão Salgado.
- Padrão dos Descobrimentos: el de 1940 era efímero (hierro, cemento, estafe); el de piedra es de 1960.

## Decisiones editoriales

- **Titular (H1):** «Enfrente de los Pastéis de Belém había un barrio». Ancla la historia en el sitio que todo visitante conoce; la entrada abre con la frase de Cottinelli. **Title SEO:** «Belém antes de 1940: el barrio derribado para la Exposición» (58). **Descripción** de 146 caracteres.
- Voz: sin primera persona inventada; una sola frase real de José (LADO-HUMANO): «Yo no me voy de Belém sin comerme unos pastéis de nata». Repasado con `lint-editorial-natural` (0 avisos) y a mano: fuera «lleno de vida», «Hubo decisiones difíciles de creer» y la mayoría de estructuras «X, no Y».
- Nombres propios de 1939 (Julian Prado Rodriguez, Graça Rabaça Loureiro): figuras históricas ya publicadas en investigación académica. José puede decidir quitarlos.
- Sección «Lo que no sabemos» breve, sin tono de tesis. Fuentes integradas en el texto y lista completa al final.

## Imágenes y derechos

- Portada e interior: grabados de 1882 (autores fallecidos hace más de 70 años; dominio público), recortados de la digitalización de la Hemeroteca, sin retoque. Solo existen a ~830 px: se muestran como láminas a su tamaño, no a pantalla completa.
- Exposición de noche, 1940: *Gazeta dos Caminhos de Ferro*, anónima, dominio público (Commons).
- Rua Vieira Portuense 2017: Dguendel, CC BY 4.0. Fuente en Arroios 2023: GualdimG, CC BY-SA 4.0. Ambas reducidas a WebP y acreditadas.
- No se reproducen las fotos de Eduardo Portugal (AML, derechos reservados) ni las de Horácio Novais (CC BY-NC-ND): solo enlaces a la hoja de sala.
- Acuarela de Roque Gameiro (dominio público): Wikimedia devolvió 429 durante toda la sesión. Queda enlazada; añadirla en otra sesión.
- Comparaciones: **deslizador solo en el mapa**, donde la correspondencia geométrica es real. La foto de 2017 y el plano de 1909 van en paralelo, etiquetados como encuadres distintos. Ninguna imagen manipulada.

## Mapa (RETIRADO en v3; método, por si se repite)

- Mismo rectángulo (N 38.6982, S 38.6950, O −9.2063, E −9.2010) a zoom 19 en Web Mercator: 1976 × 1529 px, versiones 988 y 1976 en WebP (~80–250 KB por capa). Plano: servicio de teselas «CartografiaHistoricaSilvaPinto1911» de la CML (EPSG:3857, hasta z19). Hoy: teselas OSM descargadas una vez (≈130, con User-Agent identificado) y servidas en local con atribución ODbL. Overpass no fue accesible desde el entorno.
- Alineación comprobada superponiendo capas: monasterio, vías y dársena coinciden; margen estimado 10–15 m.
- «Lo que se derribó» (`derribos-1939.png`, 18 KB): edificios oscuros del plano de 1909 que hoy no son edificio en OSM, recortado al núcleo y sin componentes pequeños. Aproximación, no catastro.
- Paradas: confirmadas (existen hoy) frente a aproximadas (leídas en el plano: mercado y fuente), con marcador discontinuo y etiqueta. La fuente se corrigió a 38.69771, −9.20411.
- Controles: línea arrastrable (dedo y ratón) + deslizador accesible por teclado, modos 1909/Hoy/Comparar, «Ver de cerca» (2,2×, desplazamiento nativo), «Ver dónde estoy» (solo en el dispositivo; `Permissions-Policy` con `geolocation=(self)` únicamente en esta ruta, en `next.config.mjs`), lista del paseo con enlace a Google Maps por parada. Sin JS se ven las dos capas y la lista.
- Eventos: `select_content` / `belem_map` (`mode_*`, `zoom_in/out`, `locate`).

## Validación (local, mismo código que la Preview)

typecheck, lint (0 errores) y build correctos. 320/390/430/768/1440 px: sin desplazamiento horizontal, sin errores de consola, CLS 0, ninguna imagen rota. Táctil: arrastre de la línea 50 % → 24 %; ratón 50 % → 72 %; teclado OK; ubicación simulada dentro y fuera de Belém («Estás a 6,3 km…»). Smokes: técnico 1.610/0, migración SEO 1.973/0, sitemap 67/67 (147 URL, este borrador fuera), títulos 19/19, Grok 45/0 y 27/0, inglés 880/0, free tours 66/66. Evidencias en `docs/qa/2026-12-04-belem/`.

**No probado:** Safari/WebKit real (solo Chromium instalado; el CSS usado —`aspect-ratio`, `clip-path: inset`, `touch-action`, pointer events— es compatible con Safari 15+), ni la preview protegida de Vercel con navegador (se revisó su HTML con la herramienta de Vercel).

## SEO y negocio (HECHO / HIPÓTESIS)

- Sin acceso a Search Console en esta sesión. Competencia en español y portugués: solo PDF académicos, la exposición del Padrão y Wikipedia; ningún reportaje para viajeros. Intención: «Belém antes de 1940», «qué había en la Praça do Império», «Exposición del Mundo Portugués demoliciones», «mercado de Belém antiguo».
- No canibaliza con `belem-barrio-guia` (planificación: qué ver, entradas). Enlaza a ella, a manuelino y a Pastéis. **Tras aprobar:** quitar `noindex`, añadir a `blogPosts` y al sitemap, y enlazar desde la guía de Belém, manuelino, descubrimientos y pasteles.
- HIPÓTESIS: volumen de búsqueda bajo; valor en diferenciación, enlaces, redes (grabado de 1882 + «enfrente de los Pastéis») y en uso in situ. Sin afiliación.
- **Pendiente antes de publicar:** confirmar la licencia CC0 del plano en dados.cm-lisboa.pt (bloqueado desde aquí); revisar los términos de OSM para teselas en local si la página recibe mucho tráfico; probar en un iPhone real; fecha y byline.

## Versión 3: qué cambió y por qué

- **Mapa fuera.** José lo vio innecesario. El texto ya contaba dónde estaba todo, y el mapa añadía peso (cinco capas, JS, permiso de ubicación) para un uso que no hemos medido. Lo útil queda en «Dónde mirar la próxima vez»: el hueco frente a los Pastéis, el mercado bajo el parque infantil del Jardim Vasco da Gama (más o menos), las casas que se salvaron, la columna del Chão Salgado y la Praça do Império. Fuera también el recorte del plano de 1909 y la etiqueta «1909 · plano». Se mantiene la foto de 2017 de las casas que quedan.
- **Créditos.** Pies de una frase con el año. El crédito completo va en el desplegable «Créditos de las imágenes», con el estilo de «Datos verificados». Cerrado por defecto.
- **Texto.** La frase de José («Yo no me voy de Belém sin comerme unos pastéis de nata») pasa al segundo párrafo y abre el paseo. Fuera la cronología, el nombre del comisario en el cuerpo (sigue en Fuentes) y la lista de travesías (ahora «cuatro travesías»). Quitadas por no tener fuente directa: «en su lugar está hoy el Centro Cultural de Belém», «sin el mercado mucha gente dejó de ir» y la fecha de la acuarela de Gameiro. Corregido: la Exposición se hizo «en 11 meses» con «estuque, madeira, gesso e papel» (Fonseca); Augusto de Castro: «no es más que una ciudad de ilusiones» (hoja de sala del Padrão). Nuevo, con fuente: el vacío «durou décadas» hasta que el CCB «despertou Belém» (hoja de sala).
- **Medida:** cuerpo de 2.207 a 1.544 palabras; 7 min de lectura. Lint editorial sin avisos. 320–1440 px sin desbordes, CLS 0, sin errores de consola. Capturas en `docs/qa/2026-12-04-belem/v3-*`.

## Aprendizajes

1. Leer la fuente primaria entera cambia el relato: la crónica de 1882 y la tesis de Fonseca dieron la entrada, los nombres y la orilla del río que no estaban en el borrador.
2. Las investigaciones de terceros (y la de Pongo) mezclan medios: un pie de grabado mal transcrito y un periódico confundido con otro. Contrastar cada cita antes de publicarla.
3. Para mapas históricos: superponer capas a la misma proyección y extraer la diferencia es más honesto que dibujar a mano, y sirve como evidencia.
4. Una cabecera de seguridad global puede romper una función sin que se vea en capturas: probar la interacción real, no solo el aspecto.
5. Un interactivo tiene que ganarse el sitio. Si el texto ya responde «dónde estaba», el mapa es peso. Preguntar antes de construirlo, no después.
6. Créditos: completos, pero recogidos. El lector ve una frase. Quien quiere comprobar abre el desplegable.

# Ampliación de Comprar entradas · 4 de diciembre de 2026

**Estado:** propuesta aprobada para revisión en un PR aislado; pendiente de aprobación de producción. No fusionar por inferencia. Las otras propuestas del inventario permanecen en Operación Conversión.

## Alcance y baseline

La web muestra 16 tarjetas en 5 secciones. Se añaden 14 fichas nativas al final de las cuatro secciones correspondientes; Experiencias y las 16 fichas originales se mantienen. No se toca el renderer, CSS, tipografías, estructura, scripts de seguimiento, widgets ni el registro de peticiones a la API de Tiqets. Las nuevas tarjetas pasan por el enlazado y los créditos existentes. Fotos locales, WebP y lazy-loading de las tarjetas que quedan bajo el área visible.

## Tarifas y canales

Importes oficiales publicados el día de revisión, no cotización del carrito ni promesa de disponibilidad. En 2027, [Parques de Sintra](https://www.parquesdesintra.pt/pt/planear-a-visita/horarios-e-precos/) aplica 15 € a Monserrate Esencial (Total 20 €, guiada 25 €) y 20 € a Queluz Esencial con parterres (Total 25 €, jardines 10 €). Desde el 1 de enero de 2027, [visita esencial gratuita para menores de 18](https://www.parquesdesintra.pt/pt/planear-a-visita/bilhetes-menores-18-anos/); los circuitos completos tienen tarifas propias. No asumir equivalencia de recorrido o nueva tarifa del revendedor. [Tarifas de 2026](https://www.parquesdesintra.pt/pt/planear-a-visita/horarios-e-precos-2026/). [Tarifa de Story Centre](https://www.lisboastorycentre.pt/es/content/lista-de-precios-lisboa-story-centre) hasta 31/03/2027. Los demás son importes hoy publicados; no etiquetarlos como garantías para todo 2027. El [pase](https://www.lisboacard.org/wp-content/uploads/lisboa-card-guide.pdf) cubre Carrozas y Story Centre; no comprar entrada aparte. El Padrão también figura incluido (nota de edades de 13 a 15). En Queluz no se fija un porcentaje porque guía y ficha de turismo discrepan.

| Ficha | Precio oficial | CTA elegido |
| --- | --- | --- |
| Quinta da Regaleira | [20 €](https://www.regaleira.pt/pt/visitas) | [Oficial](https://regaleira.byblueticket.pt/) |
| Museo Nacional de Carrozas | [15 €](https://www.mncoches.gov.pt/visita) | [Tiqets](https://www.tiqets.com/es/atracciones-lisboa-c76528/entradas-para-museo-nacional-de-las-carrozas-museu-dos-coches-entrada-p1031614/) |
| Jardín Zoológico de Lisboa | [31 €](https://www.zoo.pt/pt/visitar/precos/) | [Oficial](https://bilhetes.zoo.pt/pt/event/4183) |
| Estádio da Luz + Museo Benfica | [Desde 24 €](https://www.slbenfica.pt/pt-pt/loja/bilhetes/estadio-e-museu/precos) | [Tiqets](https://www.tiqets.com/es/atracciones-lisboa-c76528/entradas-para-estadio-da-luz-y-museo-del-benfica-entrada-oferta-bufanda-p1100928/) |
| Palacio y Parque Biester | [16 €](https://www.biester.pt/visitas) | [Tiqets](https://www.tiqets.com/es/atracciones-sintra-c76496/entradas-para-biester-palace-and-park-p1049838/) |
| Estádio José Alvalade + Museo Sporting | [24,90 €](https://sportingexperience.pt/pt/products) | [GetYourGuide](https://www.getyourguide.com/en-gb/lisbon-l42/sporting-clube-de-portugal-stadium-tour-t973449/) |
| MAAT: arte, arquitectura y tecnología | [16 €](https://www.maat.pt/pt/planear-visita) | [GetYourGuide](https://www.getyourguide.com/en-au/lisbon-l42/lisbon-maat-gallery-and-maat-central-entry-tickets-t478063/) |
| Palacio y Parque de Monserrate | [15 € en 2027](https://www.parquesdesintra.pt/pt/planear-a-visita/horarios-e-precos/) | [Tiqets](https://www.tiqets.com/es/atracciones-sintra-c76496/entradas-para-palacio-de-monserrate-entrada-p975028/) |
| Lisboa Story Centre | [8 €](https://www.lisboastorycentre.pt/es/content/lista-de-precios-lisboa-story-centre) | [Tiqets](https://www.tiqets.com/es/atracciones-lisboa-c76528/entradas-para-lisboa-story-centre-audioguia-p974841/) |
| Catedral de Lisboa (Sé) | [7 €](https://www.sedelisboa.pt/bilheteira/) | [Oficial](https://www.sedelisboa.pt/bilheteira/) |
| Quake: el terremoto de Lisboa | [23,50–29,50 €](https://lisbonquake.com/planeie-a-sua-visita/perguntas-frequentes) | [Oficial](https://lisbonquake.com/) |
| Padrão dos Descobrimentos | [10 €](https://padraodosdescobrimentos.pt/bilheteira/) | [Información de taquilla oficial](https://padraodosdescobrimentos.pt/bilheteira/) |
| Convento do Carmo: ruinas y museo | [7 €](https://www.museuarqueologicodocarmo.pt/info.html) | [Oficial](https://www.museuarqueologicodocarmo.pt/info.html) |
| Palacio Nacional de Queluz | [20 € en 2027](https://www.parquesdesintra.pt/pt/planear-a-visita/horarios-e-precos/) | [Tiqets](https://www.tiqets.com/es/atracciones-queluz-c76506/entradas-para-palacio-nacional-y-jardines-de-queluz-entrada-p975026/) |

El Zoo conserva enlace oficial: la ficha individual de Tiqets p1013647 abre sin parámetros, pero con nuestro enlace de afiliación redirige al catálogo del recinto en vez de abrir el producto. No se afirma atribución en ese salto.

Se usan las cuentas existentes de Tiqets y GetYourGuide, con campaña local separada por ficha y parámetros publicados para Tiqets. [GetYourGuide admite el parámetro partner_id en enlaces directos](https://partner.getyourguide.support/hc/en-us/articles/13830964721693-Trouble-with-unique-link-not-found-error); no se inventan enlaces cortos ni parámetros de campaña del portal. Consultar atribución, disponibilidad por fecha y comisión con los paneles de cada proveedor. El enlace público de cada ficha se ha contrastado; los bloqueos 403 del acceso automatizado GetYourGuide no equivalen a producto retirado ni prueban atribución. No se hizo ninguna reserva. El PR no presupone mejores ventas.

## Copia localizada lista para revisión

El catálogo existente es en español. Las versiones PT-BR e inglés se documentan aquí sin crear rutas nuevas, sin publicar versiones parciales del catálogo y sin traducir las URL por heurística.

### Quinta da Regaleira

- **ES:** Jardines, grutas y el Pozo Iniciático. Reserva la hora de entrada y deja tiempo para recorrer la quinta sin prisa.
- **PT-BR · Quinta da Regaleira:** Jardins, grutas e o Poço Iniciático. Reserve o horário e deixe tempo para explorar a quinta com calma.
- **EN · Quinta da Regaleira:** Gardens, grottos and the Initiation Well. Book a time slot and give yourself room to explore the estate.

### Museo Nacional de Carrozas

- **ES:** Las carrozas de la corte portuguesa, de cerca. Si tienes Lisboa Card, úsala en el museo en vez de comprar otra entrada.
- **PT-BR · Museu Nacional dos Coches:** Veja de perto as carruagens da corte portuguesa. Se tiver Lisboa Card, use o cartão no museu sem comprar outro ingresso.
- **EN · National Coach Museum:** See the Portuguese court’s carriages up close. If you have a Lisboa Card, use it here instead of buying a separate ticket.

### Jardín Zoológico de Lisboa

- **ES:** Un plan en Sete Rios para ir con niños. Si llevas Lisboa Card, tienes un 15 % de descuento solo en la taquilla del zoo.
- **PT-BR · Jardim Zoológico de Lisboa:** Um passeio com crianças em Sete Rios. O desconto de 15% do Lisboa Card só vale na bilheteria do zoológico.
- **EN · Lisbon Zoo:** A family outing in Sete Rios. The 15% Lisboa Card discount is only available at the zoo’s ticket office.

### Estádio da Luz + Museo Benfica

- **ES:** Entra al estadio y conoce la historia del Benfica en el museo. Es una visita, no una entrada para ver un partido.
- **PT-BR · Estádio da Luz + Museu Benfica:** Entre no estádio e conheça a história do Benfica no museu. É uma visita, não um ingresso para assistir a um jogo.
- **EN · Estádio da Luz + Benfica Museum:** Go inside the stadium and get to know Benfica at its museum. This is a stadium visit, not a match ticket.

### Palacio y Parque Biester

- **ES:** Un palacio entre árboles, a un paseo del centro de Sintra. Con Lisboa Card, pide el 10 % de descuento en taquilla.
- **PT-BR · Palácio e Parque Biester:** Um palácio cercado por árvores, a uma caminhada do centro de Sintra. Com o Lisboa Card, peça o desconto de 10% na bilheteria.
- **EN · Biester Palace and Park:** A palace among the trees, a walk from central Sintra. Ask for the 10% Lisboa Card discount at the box office.

### Estádio José Alvalade + Museo Sporting

- **ES:** La visita al estadio se combina con el museo del Sporting. Consulta el recorrido antes de ir: las obras han cambiado el acceso.
- **PT-BR · Estádio José Alvalade + Museu Sporting:** A visita ao estádio inclui o museu do Sporting. Confira o percurso antes de ir: as obras mudaram o acesso.
- **EN · José Alvalade Stadium + Sporting Museum:** The stadium visit includes the Sporting museum. Check the route before going: building works have changed access.

### MAAT: arte, arquitectura y tecnología

- **ES:** Entre la antigua central eléctrica y el edificio junto al Tajo, la visita mezcla exposiciones y patrimonio industrial.
- **PT-BR · MAAT: arte, arquitetura e tecnologia:** Entre a antiga usina e o prédio à beira do Tejo, a visita combina exposições e patrimônio industrial.
- **EN · MAAT: Art, Architecture and Technology:** Between a former power station and the new building on the Tagus, this visit combines exhibitions and industrial history.

### Palacio y Parque de Monserrate

- **ES:** Aquí el jardín merece tanto tiempo como el palacio. Parques de Sintra anuncia andamios en el exterior hasta finales del primer trimestre de 2027.
- **PT-BR · Parque e Palácio de Monserrate:** Aqui, o jardim merece tanto tempo quanto o palácio. A Parques de Sintra prevê andaimes no exterior até o primeiro trimestre de 2027.
- **EN · Monserrate Palace and Park:** Give the garden as much time as the palace. Parques de Sintra expects exterior scaffolding until the first quarter of 2027.

### Lisboa Story Centre

- **ES:** En la Praça do Comércio, un recorrido con audioguía para entender cómo creció Lisboa y qué cambió en 1755. Con Lisboa Card ya está incluido.
- **PT-BR · Lisboa Story Centre:** Na Praça do Comércio, um percurso com audioguia para entender como Lisboa cresceu e o que mudou em 1755. Já está incluído no Lisboa Card.
- **EN · Lisboa Story Centre:** An audio-guided visit on Praça do Comércio to see how Lisbon grew and what changed in 1755. Admission is included with the Lisboa Card.

### Catedral de Lisboa (Sé)

- **ES:** Si quieres visitar el coro alto y el Tesoro de la Sé, compra la entrada de visita. No es lo mismo que acudir a misa.
- **PT-BR · Catedral de Lisboa (Sé):** Para conhecer o coro alto e o Tesouro da Sé, escolha o ingresso de visita. Não é o mesmo que ir à missa.
- **EN · Lisbon Cathedral (Sé):** Choose the visitor ticket to see the upper choir and treasury. It is not the same as attending Mass.

### Quake: el terremoto de Lisboa

- **ES:** Una experiencia inmersiva sobre 1755, con simulación. Se entra con hora y conviene leer las restricciones antes de reservar.
- **PT-BR · Quake: o terremoto de Lisboa:** Uma experiência imersiva sobre 1755, com simulação. A entrada tem hora marcada; confira as restrições antes de reservar.
- **EN · Quake: The Lisbon Earthquake:** An immersive look at 1755, with a simulator. Entry is timed, so read the restrictions before booking.

### Padrão dos Descobrimentos

- **ES:** El monumento se ve gratis desde el paseo de Belém. La entrada es para subir al mirador y ver la exposición.
- **PT-BR · Padrão dos Descobrimentos:** O monumento pode ser visto de graça da orla de Belém. O ingresso dá acesso ao mirante e à exposição.
- **EN · Padrão dos Descobrimentos:** You can see the monument for free from Belém’s waterfront. The ticket is for the viewpoint and exhibition.

### Convento do Carmo: ruinas y museo

- **ES:** La iglesia sin techo del Chiado y su museo arqueológico se visitan con la misma entrada. Los domingos cierra.
- **PT-BR · Convento do Carmo: ruínas e museu:** A igreja sem teto do Chiado e o museu arqueológico fazem parte da mesma visita. Fecha aos domingos.
- **EN · Carmo Convent: Ruins and Museum:** One ticket covers Chiado’s roofless church and its archaeological museum. It’s closed on Sundays.

### Palacio Nacional de Queluz

- **ES:** Salones rococó y jardines en una visita aparte del centro histórico de Sintra. Puedes elegir el palacio con jardines o solo el jardín.
- **PT-BR · Palácio Nacional de Queluz:** Salões rococós e jardins em um passeio separado do centro histórico de Sintra. Você pode optar pelo palácio com jardins ou só pelos jardins.
- **EN · National Palace of Queluz:** Rococo rooms and gardens on a separate outing from central Sintra. Choose between the palace and gardens or just the gardens.

Créditos en [CREDITOS.md](../../public/images/commons/CREDITOS.md). Próximo paso: revisión explícita en la vista previa móvil y aprobación antes de publicar, más verificación de clic y reserva real cuando vuelvan los informes.

## Comprobaciones antes de publicar

El catálogo es monolingüe: `/comprar-entradas` responde en español; `/en/comprar-entradas` redirige y la ruta equivalente en PT-BR no existe. Las páginas de Pena traducidas son guías individuales, no equivalentes del catálogo. Se respetan las URL y el canonical y no se añaden hreflang sin equivalentes. Se actualiza la descripción al compartir y la fecha de esta ficha en el sitemap.

La verificación de los destinos exactos arrojó 200 en taquillas y Tiqets, con parámetros de afiliación conservados. GetYourGuide devuelve protección anti-bots en la comprobación automatizada; se confirmaron los identificadores y las fichas públicas, no un checkout ni una reserva atribuida. La disponibilidad, el precio y las condiciones de la opción elegida se confirman con cada vendedor.

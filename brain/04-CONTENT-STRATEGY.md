# Content strategy

## Principle

The site already has a meaningful editorial base. Growth should come first from **stronger existing pages + coherent clusters**, not mass publishing.

## Core editorial clusters

### 1. Moving around Lisbon
Examples:
- metro
- Navegante
- tram 28
- airport
- Oriente
- Sintra/Cascais transport
- practical apps

### 2. Planning and cost
Examples:
- paying in Portugal
- budget
- where to stay
- Lisbon Card
- best time to visit
- rainy-day planning

### 3. Neighbourhoods and areas
Examples:
- Alfama
- Baixa
- Graça
- Chiado/Bairro Alto
- Parque das Nações
- Cais do Sodré
- Estrela / Príncipe Real when demand justifies them

### 4. Itineraries as editorial content
The concept "Lisbon in 1/2/3/4/5/7 days" belongs in the editorial system.

A legacy itinerary URL that already ranks should not be moved solely to make the URL structure look cleaner. Preserve demand first; simplify architecture second.

### 5. Culture and history
Examples:
- fado
- Manueline architecture
- 1755 earthquake
- azulejos
- Portuguese discoveries

### 6. Food and local practical choices
Examples:
- Time Out Market
- markets
- coffee
- affordable eating
- Pastéis de Belém

### 7. Day trips
Examples:
- Sintra
- Cascais
- Óbidos
- Nazaré
- Costa da Caparica

## Editorial quality rules

- Answer the search intent early.
- Distinguish stable facts from changing details.
- Date or source volatile information.
- Do not invent local experience.
- Do not use "secret", "authentic", "best", "locals do X" as factual claims without evidence.
- Avoid generic filler sections added only for word count.
- Each article should link to the next genuinely useful article, not just a random related post.
- Before writing any new text, read `brain/content/2026-10-09-VOZ-JOSE.md` (the only first-person facts José has given) and `brain/content/2026-10-09-LADO-HUMANO.md` (no first screen that says the same thing twice, no repeated caution, no unconfirmed first person), then run `node scripts/lint-editorial-natural.mjs` on the text. Don't write as if José were from Spain: he is Venezuelan.
- Photos inside an article go in `sectionPhotos` (site photo style), not in an `imagen` block, which is for official maps and diagrams.

## Internal-link rule

Every priority article should have:
- at least one meaningful link from a stronger/related page;
- useful outgoing links within its cluster;
- anchors that describe the destination naturally.

Do not manufacture dozens of repetitive exact-match anchors.

## Publishing cadence

No fixed quota.

Publish only when:
- the content gate in [[03-SEO-DECISION-ENGINE]] is satisfied;
- existing high-opportunity pages are not being neglected;
- the new page has a planned place in the cluster.

Quality and measured demand beat volume.

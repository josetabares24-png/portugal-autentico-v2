// Contrato de revisión entre ec1e153 y la propuesta de transporte.
// Los resúmenes fijan tanto la referencia como los párrafos y celdas revisados.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const digest = ({ text, blocks }) => createHash('sha256').update(JSON.stringify([text, blocks])).digest('hex');
const revisions = {
  "/blog/metro-lisboa-guia": {
    "from": "429c09fb7c25852f01194cdc1fd82a7ceec63639e287ca752e8c3e03c70c68d2",
    "to": "9616c3ed7516eb5bba2344651b6a94585c1972e0965a762aba6b943b1bad5edc",
    "sources": [
      {
        "href": "https://www.carris.pt/descubra/novo-tarifario-2026/",
        "labels": [
          "Carris · tarifas de 2026"
        ]
      }
    ]
  },
  "/blog/tarjeta-navegante-lisboa": {
    "from": "09b2849b66b70bb0dd433b3d6ba3ada7b868297f8b7566d4ef43e67e7c477baa",
    "to": "e6b2e75fd30905dbe4322d78ed016a7d894800817781d3f3491f72a26129f87b",
    "answer": "Es saldo que cargas en la Navegante, desde 3 € hasta un máximo de 40 €. Cada viaje cuesta 1,72 € en Metro o Carris y 2,05 € en los trenes de CP. En la red regular de Carris puedes cambiar de autobús o tranvía durante una hora con un solo cobro. Valida en cada vehículo. Si cambias de operador, se cobra otro viaje."
  },
  "/blog/lisboa-card-vale-la-pena": {
    "from": "1a5dee1b4935d50cbe5d916c0214901d8d1bba26fbb3fd0c02e266f26cd72992",
    "to": "11dab4a8253e3f25c1fca3b0c8a4916677e97172b4b7a6ed3c3e0f1cef2994a5",
    "link": [
      3,
      {
        "href": "/blog/tarjeta-navegante-lisboa",
        "text": "Qué cargar en la tarjeta Navegante →"
      }
    ],
    "description": "La Lisboa Card de 24 horas cuesta 31 €. Compara el precio con las entradas a los Jerónimos y la Torre de Belém, el transporte y las reservas de hora.",
    "sources": [
      {
        "href": "https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo",
        "labels": [
          "Museus e Monumentos de Portugal · Mosteiro dos Jerónimos"
        ]
      },
      {
        "href": "https://www.museusemonumentos.pt/pt/museus-e-monumentos/torre-de-belem",
        "labels": [
          "Museus e Monumentos de Portugal · Torre de Belém"
        ]
      },
      {
        "href": "https://www.carris.pt/descubra/novo-tarifario-2026/",
        "labels": [
          "Carris · precios de transporte en 2026"
        ]
      }
    ]
  },
  "/blog/como-moverse-por-lisboa": {
    "from": "bcb046beab5e7ed3ce899ce8cb455beccdc5b4d9182782c8bb0c670f67d0802c",
    "to": "7e9070e3b6a2e84cecc987903b5bb48ca416ed87f82a4c819dcad93098fb9b04",
    "link": [
      8,
      {
        "href": "/blog/donde-aparcar-en-lisboa",
        "text": "Dónde aparcar en Lisboa →"
      }
    ],
    "sources": [
      {
        "href": "https://carris.pt/compre/viagens-ocasionais/",
        "labels": [
          "Carris · validez de los billetes y transbordos"
        ]
      },
      {
        "href": "https://www.carris.pt/viaje/alteracoes-de-servico/osdo3392026/",
        "labels": [
          "Carris · aviso del 55E de Graça del 15 al 18 de diciembre de 2026"
        ]
      }
    ]
  },
  "/blog/aeropuerto-lisboa-al-centro": {
    "from": "dffa787a66a11f142ed190c562d5599654699e90735e304695816f047eca4ab6",
    "to": "6ed01f627ef7abf77a353c94c9a73d3d4a706dba60f23bbbfd8c088bd1ebeba6",
    "link": [
      6,
      {
        "href": "/blog/donde-dejar-maletas-lisboa",
        "text": "Dónde dejar las maletas en Lisboa →"
      }
    ],
    "description": "Del aeropuerto de Lisboa a Rossio y Baixa-Chiado, cambia de la línea Roja a la Verde en Alameda. Compara metro, bus 208, taxi y Uber según la hora y el equipaje.",
    "sources": [
      {
        "href": "https://www.carris.pt/descubra/novo-tarifario-2026/",
        "labels": [
          "Carris · tarifa del billete Carris/Metro"
        ]
      }
    ]
  },
  "/blog/tram-28-historia-guia": {
    "from": "809dab738b1a087ce67d631d455a10d4fd291ba6c044478074665568f1db4ab5",
    "to": "72bd41287058acd9c5bb6cf8c0cd72fdf71ca70d0673654de4a1be328b48be06",
    "link": [
      2,
      {
        "href": "/blog/tarjeta-navegante-lisboa",
        "text": "Cómo cargar la tarjeta Navegante →"
      }
    ],
    "description": "Tranvía 28E de Lisboa entre Martim Moniz y Campo de Ourique. Paradas para Alfama y Estrela, precio a bordo y alternativas si hay cola.",
    "sources": [
      {
        "href": "https://carris.pt/compre/viagens-ocasionais/",
        "labels": [
          "Carris — condiciones de transbordo"
        ]
      }
    ]
  }
};

export function checkScope(before, paths) {
  assert.equal(paths.length, 81);
  assert.deepEqual(Object.keys(before).sort(), [...paths].sort());
  for (const route of Object.keys(revisions)) assert.ok(before[route], route);
}

export function reviewedPage(route, original, page) {
  const expected = structuredClone(original);
  const review = revisions[route];
  const data = expected.protected;
  if (review) {
    assert.equal(digest(data), review.from, 'Referencia distinta del piloto de dos artículos');
    assert.equal(digest(page.protected), review.to, 'Texto o estructura de bloques sin revisar');
    data.blocks = page.protected.blocks;
    data.text = page.protected.text;
    const post = data.schemas.find(item => item['@type'] === 'BlogPosting');
    post.dateModified = '2026-12-17';
    data.metadata.find(m => m.property === 'article:modified_time').content = post.dateModified;
    if (review.description) {
      post.description = review.description;
      for (const key of ['description', 'og:description', 'twitter:description']) {
        data.metadata.find(m => (m.property || m.name) === key).content = review.description;
      }
    }
    if (review.answer) {
      assert.ok(data.text.includes(review.answer), 'La respuesta debe figurar en el texto visible');
      data.schemas.find(s => s['@type'] === 'FAQPage').mainEntity[1].acceptedAnswer.text = review.answer;
    }
    if (review.link) data.links.splice(review.link[0], 0, review.link[1]);
    if (review.sources) {
      expected.sources.push(...review.sources);
      expected.structure.sourceLinks += review.sources.length;
    }
  }
  // Next puede cambiar el orden de las etiquetas. Comparamos todas, incluidas las repetidas.
  const sorted = tags => tags.map(tag => JSON.stringify(tag)).sort();
  assert.deepEqual(sorted(page.protected.metadata), sorted(data.metadata));
  assert.deepEqual(page, { ...expected, protected: { ...data, metadata: page.protected.metadata } });
  return expected;
}

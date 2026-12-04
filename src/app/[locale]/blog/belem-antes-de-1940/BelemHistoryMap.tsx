'use client';

import { useState } from 'react';

const points = [
  { title: 'Travessa da Praça', lat: 38.69734, lon: -9.20340, text: 'Mira al sur desde la boca norte de la calle. La foto de 1939 muestra el mercado al fondo. Es un punto de partida, no la posición confirmada de la cámara.' },
  { title: 'Antiguo mercado', lat: 38.69664, lon: -9.20341, text: 'Centro aproximado del mercado en el plano histórico. Los cimientos se documentaron en 2013; no están expuestos.' },
  { title: 'Rua Vieira Portuense', lat: 38.69669, lon: -9.20183, text: 'Mira hacia las casas del lado norte, una parte del barrio que sobrevivió.' },
  { title: 'Antiguo largo de la fuente', lat: 38.69739, lon: -9.20410, text: 'Zona aproximada del antiguo emplazamiento de la fuente de los delfines.' },
  { title: 'Praça do Império', lat: 38.69594, lon: -9.20602, text: 'Desde el jardín, mira hacia Jerónimos para entender la escala de la transformación.' },
];
const z = 17;
const originX = 62184;
const originY = 50234;
const tiles = [0, 1, 2, 3];
const historic = 'https://tiles.arcgis.com/tiles/1dSrzEWVQn5kHHyK/arcgis/rest/services/CartografiaHistoricaSilvaPinto1911/MapServer/tile/';
const xy = (lat: number, lon: number) => ({
  x: (((lon + 180) / 360) * 2 ** z - originX) * 50,
  y: (((1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2) * 2 ** z - originY) * 50,
});

export default function BelemHistoryMap() {
  const [loaded, setLoaded] = useState(false);
  const [opacity, setOpacity] = useState(100);
  const [selected, setSelected] = useState(0);
  const [failed, setFailed] = useState(false);
  const point = points[selected];
  return (
    <section aria-label="Mapa histórico de Belém" className="my-8 border-y border-border-soft py-6">
      <h2 className="font-display text-2xl mb-3">Belém, 1909 y hoy</h2>
      <p className="text-sm mb-4">Compara las calles actuales con el levantamiento municipal de Silva Pinto (1904–1911; hoja del mercado de 1909). Los marcadores son aproximados.</p>
      {!loaded ? (
        <button type="button" className="min-h-12 border border-current px-4 py-2 font-semibold" onClick={() => setLoaded(true)}>Abrir mapa comparativo</button>
      ) : (
        <>
          <div className="relative w-full aspect-square overflow-hidden bg-[#F5EFE6] border border-border-soft" aria-label="Superposición de cartografía">
            {[false, true].map((old) => (
              <div key={String(old)} className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none" style={{ opacity: old ? opacity / 100 : 1 }}>
                {tiles.map(i => {
                  const x = originX + i % 2, y = originY + Math.floor(i / 2);
                  const src = old ? historic + z + '/' + y + '/' + x : 'https://tile.openstreetmap.org/' + z + '/' + x + '/' + y + '.png';
                  // eslint-disable-next-line @next/next/no-img-element
                  return <img key={i} src={src} alt="" width={256} height={256} className="block h-full w-full" onError={() => setFailed(true)} />;
                })}
              </div>
            ))}
            {points.map((p, i) => {
              const {x, y} = xy(p.lat, p.lon);
              return <button type="button" key={p.title} onClick={() => setSelected(i)} aria-label={p.title} aria-pressed={selected === i} className="absolute rounded-full w-9 h-9 border-2 border-white font-bold shadow-sm text-white -translate-x-1/2 -translate-y-1/2" style={{left: x + '%', top: y + '%', backgroundColor: selected === i ? '#B8472E' : '#1A2B4A'}}>{i+1}</button>;
            })}
          </div>
          <div className="flex items-center gap-3 mt-4 text-sm">
            <span>Hoy</span><input aria-label="Opacidad del plano histórico" type="range" min={0} max={100} value={opacity} onChange={e => setOpacity(Number(e.target.value))} className="w-full accent-[#B8472E]" /><span>1909</span>
          </div>
          <p className="text-xs mt-2"><a className="underline" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a> · <a className="underline" href="https://dados.cm-lisboa.pt/dataset/cartografia-historica-de-lisboa">Câmara Municipal de Lisboa, CC0</a></p>
          {failed && <p role="status" className="text-sm">Alguna tesela no se ha cargado. Puedes consultar el <a className="underline" href="https://arquivomunicipal3.cm-lisboa.pt/X-arqWEB/Result.aspx?id=191162&type=PCD">plano original</a> o abrir cada parada en Mapas.</p>}
        </>
      )}
      <div className="flex flex-wrap gap-2 mt-4">
        {points.map((p,i) => <button key={p.title} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)} className="min-h-11 border border-border-soft px-3 py-2 text-sm" style={{fontWeight: selected === i ? 700 : 400}}>{i+1}. {p.title}</button>)}
      </div>
      <div className="mt-4" aria-live="polite">
        <p className="font-semibold">{point.title}</p>
        <p className="text-sm mt-1">{point.text}</p>
        <a className="inline-block underline mt-2 py-2" href={'https://maps.apple.com/?ll=' + point.lat + ',' + point.lon + '&q=' + encodeURIComponent(point.title)}>Abrir esta parada en Mapas</a>
      </div>
      <p className="text-xs mt-4">El plano no representa un censo de 1939. La alineación tiene diferencias locales y no permite identificar portales con precisión.</p>
    </section>
  );
}

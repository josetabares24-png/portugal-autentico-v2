'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { LOST_STREETS, MAP, MARKET_BOX, STOPS, toPixel } from './map-data';
import s from './belem.module.css';

type Mode = 'compare' | 'old' | 'today';
type Located = { x: number; y: number; r: number } | { outside: number } | { error: string } | null;

const pct = (v: number, total: number) => `${(v / total) * 100}%`;
const METERS_PER_PX = (156543.03392 * Math.cos((38.6966 * Math.PI) / 180)) / 2 ** MAP.zoom;
const ZOOM = 2.2;

function distanceKm(lat: number, lon: number, lat2: number, lon2: number) {
  const r = 6371;
  const dLat = ((lat2 - lat) * Math.PI) / 180;
  const dLon = ((lon2 - lon) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(a));
}

/**
 * Mapa para usar caminando por Belém: plano de 1909 y mapa actual en el mismo
 * encuadre, con una línea que se arrastra (o un deslizador accesible), los
 * edificios que ya no existen, el paseo en seis paradas y, si el lector quiere,
 * su posición. Todo es local: sin teselas remotas ni librerías de mapas.
 */
export default function BelemHistoryMap() {
  const [mode, setMode] = useState<Mode>('compare');
  const [split, setSplit] = useState(50);
  const [showLost, setShowLost] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [selected, setSelected] = useState(STOPS[0].id);
  const [located, setLocated] = useState<Located>(null);
  const [watching, setWatching] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const watchId = useRef<number | null>(null);
  const firstFix = useRef(true);

  const visibleSplit = mode === 'compare' ? split : mode === 'old' ? 100 : 0;

  useEffect(() => () => {
    if (watchId.current !== null) navigator.geolocation?.clearWatch(watchId.current);
  }, []);

  const centerOn = (x: number, y: number) => {
    const f = frame.current;
    const c = canvas.current;
    if (!f || !c) return;
    f.scrollTo({ left: (x / MAP.width) * c.clientWidth - f.clientWidth / 2, top: (y / MAP.height) * c.clientHeight - f.clientHeight / 2 });
  };

  useEffect(() => {
    if (!zoomed) return;
    const stop = STOPS.find((item) => item.id === selected) ?? STOPS[1];
    const { x, y } = toPixel(stop.lat, stop.lon);
    centerOn(x, y);
    // Solo al activar el zoom: después manda el dedo del lector.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomed]);

  const moveSplit = (clientX: number) => {
    const c = canvas.current;
    if (!c) return;
    const rect = c.getBoundingClientRect();
    setSplit(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  };

  const select = (id: string) => {
    setSelected(id);
    if (zoomed) {
      const stop = STOPS.find((item) => item.id === id);
      if (stop) {
        const { x, y } = toPixel(stop.lat, stop.lon);
        centerOn(x, y);
      }
    }
  };

  const locate = () => {
    if (watching && watchId.current !== null) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
      setWatching(false);
      setLocated(null);
      return;
    }
    if (!('geolocation' in navigator)) {
      setLocated({ error: 'Tu navegador no permite saber dónde estás.' });
      return;
    }
    trackEvent('select_content', { content_type: 'belem_map', content_id: 'locate' });
    firstFix.current = true;
    setWatching(true);
    watchId.current = navigator.geolocation.watchPosition(
      ({ coords }) => {
        const { latitude: lat, longitude: lon, accuracy } = coords;
        if (lat > MAP.north || lat < MAP.south || lon < MAP.west || lon > MAP.east) {
          setLocated({ outside: distanceKm(lat, lon, 38.69664, -9.20341) });
          return;
        }
        const { x, y } = toPixel(lat, lon);
        setLocated({ x, y, r: Math.min(accuracy, 120) / METERS_PER_PX });
        // Con el mapa ampliado, la primera posición centra la vista en el lector.
        if (firstFix.current) {
          firstFix.current = false;
          centerOn(x, y);
        }
      },
      () => {
        setWatching(false);
        watchId.current = null;
        setLocated({ error: 'No hemos podido obtener tu ubicación. Revisa el permiso de localización del navegador.' });
      },
      { enableHighAccuracy: true, maximumAge: 15000, timeout: 15000 },
    );
  };

  const changeMode = (next: Mode) => {
    setMode(next);
    trackEvent('select_content', { content_type: 'belem_map', content_id: `mode_${next}` });
  };

  return (
    <section className={s.mapSection} aria-labelledby="mapa-belem-titulo">
      <div className={s.mapIntro}>
        <h2 id="mapa-belem-titulo">Un paseo de veinte minutos con el plano de 1909</h2>
        <p>
          Arrastra la línea para pasar del plano municipal de 1909 al mapa de hoy. En rojo, los edificios de 1909 que ya no
          existen. Si estás en Belém, activa tu ubicación y el punto azul te seguirá por el plano antiguo.
        </p>
      </div>

      <div className={s.mapToolbar} role="group" aria-label="Qué mapa ver">
        {(
          [
            ['compare', 'Comparar'],
            ['old', '1909'],
            ['today', 'Hoy'],
          ] as const
        ).map(([value, label]) => (
          <button key={value} type="button" aria-pressed={mode === value} onClick={() => changeMode(value)} className={s.chip}>
            {label}
          </button>
        ))}
        <label className={s.check}>
          <input type="checkbox" checked={showLost} onChange={(e) => setShowLost(e.target.checked)} />
          Lo que se derribó
        </label>
        <button
          type="button"
          aria-pressed={zoomed}
          className={s.chip}
          onClick={() => {
            setZoomed((z) => !z);
            trackEvent('select_content', { content_type: 'belem_map', content_id: zoomed ? 'zoom_out' : 'zoom_in' });
          }}
        >
          {zoomed ? 'Ver todo' : 'Ver de cerca'}
        </button>
      </div>

      <div ref={frame} className={`${s.mapFrame} ${zoomed ? s.mapFrameZoomed : ''}`} style={{ aspectRatio: `${MAP.width} / ${MAP.height}` }}>
        <div
          ref={canvas}
          className={s.mapCanvas}
          style={{ width: zoomed ? `${ZOOM * 100}%` : '100%', aspectRatio: `${MAP.width} / ${MAP.height}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/belem-1909/hoy-osm-988.webp"
            srcSet="/images/belem-1909/hoy-osm-988.webp 988w, /images/belem-1909/hoy-osm-1976.webp 1976w"
            sizes={zoomed ? '(max-width: 1100px) 220vw, 2200px' : '(max-width: 1100px) 100vw, 1040px'}
            alt="Mapa actual de la zona entre los Jerónimos, la Rua de Belém y la Doca de Belém"
            width={MAP.width}
            height={MAP.height}
            loading="lazy"
            decoding="async"
            className={s.layer}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/belem-1909/plano-1909-988.webp"
            srcSet="/images/belem-1909/plano-1909-988.webp 988w, /images/belem-1909/plano-1909-1976.webp 1976w"
            sizes={zoomed ? '(max-width: 1100px) 220vw, 2200px' : '(max-width: 1100px) 100vw, 1040px'}
            alt="Plano municipal de 1909 de la misma zona: el mercado de Belém y las manzanas que había delante del monasterio"
            width={MAP.width}
            height={MAP.height}
            loading="lazy"
            decoding="async"
            className={s.layer}
            style={{ clipPath: `inset(0 ${100 - visibleSplit}% 0 0)` }}
          />
          {showLost ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/images/belem-1909/derribos-1939.png" alt="" aria-hidden="true" width={MAP.width} height={MAP.height} loading="lazy" className={`${s.layer} ${s.lostLayer}`} />
          ) : null}
          <svg className={s.overlay} viewBox={`0 0 ${MAP.width} ${MAP.height}`} aria-hidden="true" preserveAspectRatio="none">
            {LOST_STREETS.map((street) => (
              <polyline
                key={street.name}
                points={street.points.map(([lat, lon]) => {
                  const p = toPixel(lat, lon);
                  return `${p.x},${p.y}`;
                }).join(' ')}
                className={s.lostStreet}
              />
            ))}
            <rect x={MARKET_BOX.x} y={MARKET_BOX.y} width={MARKET_BOX.w} height={MARKET_BOX.h} rx={24} className={s.marketBox} />
            {located && 'x' in located ? (
              <circle cx={located.x} cy={located.y} r={Math.max(located.r, 14)} className={s.accuracy} />
            ) : null}
          </svg>

          {mode === 'compare' ? (
            <div className={s.divider} style={{ left: `${visibleSplit}%` }}>
              <span className={s.dividerLabelLeft}>1909</span>
              <span className={s.dividerLabelRight}>Hoy</span>
              <button
                type="button"
                className={s.handle}
                aria-label="Arrastra para comparar 1909 y hoy"
                tabIndex={-1}
                onPointerDown={(e) => {
                  dragging.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  if (dragging.current) moveSplit(e.clientX);
                }}
                onPointerUp={() => {
                  dragging.current = false;
                }}
                onPointerCancel={() => {
                  dragging.current = false;
                }}
              >
                <span aria-hidden="true">‹ ›</span>
              </button>
            </div>
          ) : null}

          {STOPS.map((stop, index) => {
            const { x, y } = toPixel(stop.lat, stop.lon);
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => select(stop.id)}
                aria-pressed={selected === stop.id}
                aria-label={`${index + 1}. ${stop.title}${stop.precision === 'approx' ? ' (ubicación aproximada)' : ''}`}
                className={`${s.stop} ${stop.precision === 'approx' ? s.stopApprox : ''}`}
                style={{ left: pct(x, MAP.width), top: pct(y, MAP.height) }}
              >
                {index + 1}
              </button>
            );
          })}
          {located && 'x' in located ? (
            <span className={s.me} style={{ left: pct(located.x, MAP.width), top: pct(located.y, MAP.height) }} aria-hidden="true" />
          ) : null}
        </div>
      </div>

      {mode === 'compare' ? (
        <label className={s.range}>
          <span>1909</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(split)}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Cuánto plano de 1909 se ve"
            aria-valuetext={`${Math.round(split)} % del plano de 1909`}
          />
          <span>Hoy</span>
        </label>
      ) : null}

      <div className={s.mapActions}>
        <button type="button" className={s.locate} onClick={locate} aria-pressed={watching}>
          {watching ? 'Dejar de mostrar mi ubicación' : 'Ver dónde estoy'}
        </button>
        <p className={s.status} role="status">
          {located && 'outside' in located
            ? `Estás a ${located.outside < 10 ? located.outside.toFixed(1).replace('.', ',') : Math.round(located.outside)} km del antiguo mercado. El punto aparecerá cuando estés en esta zona de Belém.`
            : located && 'error' in located
              ? located.error
              : watching
                ? 'Tu ubicación solo se usa en tu teléfono para dibujar el punto; no se guarda ni se envía.'
                : ''}
        </p>
      </div>

      <ul className={s.legend} aria-label="Leyenda">
        <li><span className={`${s.key} ${s.keyLost}`} /> Edificios de 1909 que ya no existen (cálculo aproximado)</li>
        <li><span className={`${s.key} ${s.keyMarket}`} /> Mercado de Belém, 1882–1939</li>
        <li><span className={`${s.key} ${s.keyStreet}`} /> Rua da Cadeia y Rua Paulo da Gama, desaparecidas</li>
        <li><span className={`${s.key} ${s.keyStop}`} /> Lugar que existe hoy</li>
        <li><span className={`${s.key} ${s.keyApprox}`} /> Lugar aproximado, leído en el plano de 1909</li>
      </ul>

      <ol className={s.stops}>
        {STOPS.map((stop, index) => (
          <li key={stop.id} className={selected === stop.id ? s.stopItemActive : s.stopItem}>
            <button type="button" className={s.stopTitle} onClick={() => select(stop.id)} aria-pressed={selected === stop.id}>
              <span className={`${s.stopNumber} ${stop.precision === 'approx' ? s.stopNumberApprox : ''}`} aria-hidden="true">
                {index + 1}
              </span>
              {stop.title}
              {stop.precision === 'approx' ? <span className={s.approxTag}>aproximado</span> : null}
            </button>
            <p>{stop.text}</p>
            <a
              className={s.directions}
              href={`https://www.google.com/maps/search/?api=1&query=${stop.lat}%2C${stop.lon}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Cómo llegar a esta parada
            </a>
          </li>
        ))}
      </ol>

      <p className={s.mapCredit}>
        Plano: levantamiento municipal de Silva Pinto y Sá Correia (1904–1911), hoja de 1909, servicio de cartografía histórica de
        la Câmara Municipal de Lisboa. Mapa actual: ©{' '}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
          colaboradores de OpenStreetMap
        </a>{' '}
        (ODbL). Las dos capas coinciden con un margen de unos 10–15 metros: sirven para orientarse, no para señalar un portal.
      </p>
    </section>
  );
}

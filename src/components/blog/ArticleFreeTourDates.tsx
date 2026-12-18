'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CalendarDays, LoaderCircle, Star } from 'lucide-react';
import { BookingAnchor } from '@/components/afiliados/BookingAnchor';
import { trackEvent } from '@/lib/analytics';
import { freeTourBookingOptions, formatFreeTourTime, remainingDepartures } from '@/lib/free-tour-booking-options';
import type { LiveFreeTour, LiveFreeToursResponse } from '@/types/guruwalk-live';

/*
 * Horas reales de GuruWalk dentro del bloque de free tour de un artículo.
 *
 * Es el mismo buscador por fecha de /free-tours-lisboa (misma API, misma
 * selección de hasta tres recorridos en español, mismos enlaces con nuestro
 * ref), en pequeño: quien lee la guía de Navidad puede ver qué recorridos
 * salen el día que estará en Lisboa sin salir del artículo. No hay producto
 * nuevo (L-009): son los free tours que ya vendemos.
 *
 * El botón del bloque sigue debajo y funciona sin JavaScript ni cookies. Si
 * la API falla o no hay salidas, se dice y queda ese enlace.
 */

function lisbonDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date);
}

function addDays(date: string, days: number) {
  const value = new Date(`${date}T12:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

function formatDay(date: string) {
  return new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
    .format(new Date(`${date}T12:00:00Z`));
}

type State = 'idle' | 'loading' | 'success' | 'error';

export function ArticleFreeTourDates({
  articleSlug,
  contentId,
  campaign,
  slot,
}: {
  articleSlug: string;
  contentId: string;
  campaign: string;
  slot: 'body' | 'final' | 'alternative';
}) {
  const [date, setDate] = useState('');
  const [bounds, setBounds] = useState({ min: '', max: '' });
  const [state, setState] = useState<State>('idle');
  const [tours, setTours] = useState<LiveFreeTour[]>([]);
  const [resultDate, setResultDate] = useState('');
  const inputId = `fechas-${contentId}`;

  // La fecha se calcula en el navegador, en hora de Lisboa: el HTML estático
  // no puede saber qué día es mañana.
  useEffect(() => {
    const today = lisbonDate();
    setBounds({ min: today, max: addDays(today, 180) });
    setDate(addDays(today, 1));
  }, []);

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!date) return;
    setState('loading');
    trackEvent('free_tour_search', { placement: 'article-dates', article_slug: articleSlug, language: 'es' });
    try {
      const response = await fetch(`/api/free-tours?date=${encodeURIComponent(date)}`, {
        cache: 'no-store',
        signal: AbortSignal.timeout?.(15000),
      });
      const payload = (await response.json()) as LiveFreeToursResponse | { error?: string };
      if (!response.ok || !('tours' in payload)) throw new Error();
      const available = remainingDepartures(payload.tours, payload.date, new Date());
      setTours(available);
      setResultDate(payload.date);
      setState('success');
      trackEvent('free_tour_search_result', {
        placement: 'article-dates', article_slug: articleSlug, result_count: available.length, has_results: available.length > 0,
      });
    } catch {
      setTours([]);
      setState('error');
      trackEvent('free_tour_search_error', { placement: 'article-dates', article_slug: articleSlug });
    }
  }

  return (
    <div className="article-tour-dates">
      <form onSubmit={search} className="article-tour-dates-form">
        <label htmlFor={inputId} className="article-tour-dates-label">¿Qué día vas a estar en Lisboa?</label>
        <div className="article-tour-dates-row">
          <span className="article-tour-dates-field">
            <CalendarDays size={17} aria-hidden="true" />
            <input
              id={inputId}
              type="date"
              value={date}
              min={bounds.min || undefined}
              max={bounds.max || undefined}
              required
              disabled={state === 'loading'}
              onChange={(event) => { setDate(event.target.value); setState('idle'); setTours([]); }}
            />
          </span>
          <button type="submit" disabled={state === 'loading'} className="btn-outline article-tour-dates-submit">
            {state === 'loading' && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
            {state === 'loading' ? 'Buscando' : 'Ver horas en español'}
          </button>
        </div>
      </form>

      <div aria-live="polite" aria-busy={state === 'loading'}>
        {state === 'error' && (
          <p className="article-tour-dates-note">Ahora no puedo consultar las horas. Mira los recorridos en GuruWalk con el botón de abajo.</p>
        )}
        {state === 'success' && tours.length === 0 && (
          <p className="article-tour-dates-note">No hay salidas en español confirmadas para ese día. Prueba otra fecha o mira todos los recorridos abajo.</p>
        )}
        {state === 'success' && tours.length > 0 && (
          <>
            <p className="article-tour-dates-day">Salen el {formatDay(resultDate)}</p>
            <ul className="article-tour-dates-list" role="list">
              {tours.map((tour) => (
                <li key={tour.id}>
                  <p className="article-tour-dates-name">{tour.name}</p>
                  <p className="article-tour-dates-meta">
                    {tour.rating && tour.reviews ? (
                      <>
                        <Star size={13} fill="currentColor" aria-hidden="true" />
                        {tour.rating.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                        {' · '}{tour.reviews.toLocaleString('es-ES')} opiniones{' · '}
                      </>
                    ) : null}
                    {tour.slots.map((slot) => formatFreeTourTime(slot.time)).join(' · ')}
                  </p>
                  {freeTourBookingOptions(tour).map((option) => (
                    <BookingAnchor
                      key={option.url}
                      href={option.url}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      aria-label={option.accessibleLabel}
                      className="article-tour-dates-book"
                      tracking={{
                        affiliate_partner: 'guruwalk',
                        affiliate_campaign: campaign,
                        affiliate_content: `${contentId}-fecha-${option.content}`,
                        affiliate_placement: slot === 'body' ? 'article-body' : 'article-final',
                        affiliate_link_placement: 'article-dates',
                        article_slug: articleSlug,
                        tour_id: String(tour.id),
                        booking_slot: 'confirmed',
                      }}
                    >
                      {option.label}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </BookingAnchor>
                  ))}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

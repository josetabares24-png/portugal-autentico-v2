'use client';

import { ArrowUpRight } from 'lucide-react';
import { BookingAnchor } from '@/components/afiliados/BookingAnchor';
import Link from 'next/link';
import { ArticleFreeTourDates } from './ArticleFreeTourDates';
import GetYourGuideScript from '@/components/afiliados/GetYourGuideScript';
import { GetYourGuideWidget } from '@/components/afiliados/GetYourGuideWidget';
import TiqetsScript from '@/components/afiliados/TiqetsScript';
import { TiqetsWidget } from '@/components/afiliados/TiqetsWidget';
import { TIQETS_PARTNER_ID } from '@/data/bookings';
import { useCookieConsent } from '@/lib/consent';

/*
 * Bloque de reserva dentro de un artículo.
 *
 * Mismo marco que `BookingCta` en las fichas de actividad (filete
 * terracota→oro, botón primario), en versión más contenida porque aparece
 * dentro de la lectura. La URL llega ya resuelta desde el servidor: los
 * free tours necesitan leer el ref de GuruWalk del entorno, que no existe en
 * el cliente. Sin URL, no se pinta nada.
 */

export interface ArticleBookingBlockProps {
  intro: string;
  /** Tipo visible: «Entrada», «Excursión», «Free tour»… */
  kind: string;
  name: string;
  ctaLabel: string;
  url: string;
  partner: 'getyourguide' | 'tiqets' | 'guruwalk' | 'stay22' | 'official';
  campaign: string;
  /** `blog-<slug>-<producto>`: identifica artículo y oferta en la medición. */
  contentId: string;
  linkPlacement: string;
  articleSlug: string;
  /**
   * `full`: nota de afiliado completa, en primera persona. Va una sola vez por
   * página, en el primer bloque. `short`: solo dice dónde se reserva; la nota
   * ya se ha leído más arriba. Por defecto `full`, para que una página con un
   * único bloque nunca se quede sin aviso.
   */
  disclosure?: 'full' | 'short';
  /** Actual visual placement; historical content/campaign identifiers stay intact. */
  slot?: 'body' | 'final' | 'alternative';
  /**
   * Varias opciones en un mismo bloque (alojamiento por barrio). Si viene,
   * sustituye al botón único: un botón por opción, mismo marco.
   */
  options?: { id: string; label: string; url: string; campaign: string }[];
  /** Free tour: horas de GuruWalk para una fecha antes del botón (D-097). */
  liveDates?: boolean;
  /**
   * Widget oficial de GetYourGuide de la misma actividad que el botón. Solo
   * con consentimiento (su script mide); sin él, el bloque queda como siempre.
   */
  gygWidget?: { tourId: string; campaign: string; fallbackHref: string };
  /**
   * Widget oficial de disponibilidad de Tiqets (día y hora) del mismo
   * producto que el botón. Solo con consentimiento; sin él, el bloque queda
   * como siempre. Propuesta D-105.
   */
  tiqetsWidget?: { productId: string; campaign: string };
}

const PARTNER_LABEL: Record<ArticleBookingBlockProps['partner'], string> = {
  getyourguide: 'GetYourGuide',
  tiqets: 'Tiqets',
  guruwalk: 'GuruWalk',
  stay22: 'Stay22',
  official: 'taquilla oficial',
};

export function ArticleBookingBlock({
  intro,
  kind,
  name,
  ctaLabel,
  url,
  partner,
  campaign,
  contentId,
  linkPlacement,
  articleSlug,
  disclosure = 'full',
  options,
  liveDates = false,
  gygWidget,
  tiqetsWidget,
  slot = 'body',
}: ArticleBookingBlockProps) {
  const consent = useCookieConsent();
  return (
    <aside id={`reserva-${contentId}`} data-cta-slot={slot} className="article-booking not-prose my-6 scroll-mt-28 border-l-2 border-terracotta pl-5">
      <div>
        <p className="article-booking-label flex items-center gap-2 font-semibold uppercase tracking-widest">
          {kind} · {name}
        </p>
        <p className="article-booking-intro">{intro}</p>
        {liveDates && partner === 'guruwalk' && (
          <ArticleFreeTourDates articleSlug={articleSlug} contentId={contentId} campaign={campaign} slot={slot} />
        )}
        {gygWidget && partner === 'getyourguide' && consent && (
          <div className="article-gyg-widget">
            <GetYourGuideScript />
            <GetYourGuideWidget tourIds={gygWidget.tourId} campaign={gygWidget.campaign} fallbackHref={gygWidget.fallbackHref} />
          </div>
        )}
        {tiqetsWidget && partner === 'tiqets' && consent && (
          <div className="article-tiqets-widget">
            <TiqetsWidget
              productId={tiqetsWidget.productId}
              partner={TIQETS_PARTNER_ID}
              campaign={tiqetsWidget.campaign}
              layout="compact"
              orientation="vertical"
              language="es"
            />
            <TiqetsScript />
          </div>
        )}
        {options && options.length > 0 ? (
          <ul className="article-booking-options grid grid-cols-2 gap-2" role="list">
            {options.map((option) => (
              <li key={option.id} className="h-full">
                <BookingAnchor
                  href={option.url}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="article-booking-option btn-outline h-full w-full px-3 py-2.5 text-sm"
                  tracking={{
                    affiliate_partner: partner,
                    affiliate_campaign: option.campaign,
                    affiliate_content: `${contentId}-${option.id}`,
                    affiliate_placement: slot === 'body' ? 'article-body' : 'article-final',
                    affiliate_link_placement: linkPlacement,
                    article_slug: articleSlug,
                    booking_slot: slot,
                  }}
                >
                  <span className="sr-only">Buscar alojamiento en </span>{option.label}
                  <ArrowUpRight aria-hidden="true" size={15} className="inline-block shrink-0 align-middle" />
                  <span className="sr-only"> ({partner === 'official' ? 'taquilla oficial' : 'enlace de afiliado'}, se abre en una pestaña nueva)</span>
                </BookingAnchor>
              </li>
            ))}
          </ul>
        ) : (
          <BookingAnchor
            href={url}
            target="_blank"
            rel={partner === 'official' ? 'noopener noreferrer' : 'sponsored noopener noreferrer'}
            className="article-booking-button btn-primary w-full px-6 py-3 text-base sm:w-auto"
            tracking={{
              affiliate_partner: partner,
              affiliate_campaign: campaign,
              affiliate_content: contentId,
              affiliate_placement: slot === 'body' ? 'article-body' : 'article-final',
              affiliate_link_placement: linkPlacement,
              article_slug: articleSlug,
              booking_slot: slot,
            }}
          >
            {ctaLabel.replace(/^Comprar\b/, 'Ver')}
            <ArrowUpRight aria-hidden="true" size={15} className="inline-block shrink-0 align-middle" />
            <span className="sr-only"> ({partner === 'official' ? 'taquilla oficial' : 'enlace de afiliado'}, se abre en una pestaña nueva)</span>
          </BookingAnchor>
        )}
        {partner === 'official' ? <p className="article-booking-disclosure">Entrada sencilla en la taquilla oficial.</p> : partner === 'stay22' ? (
          <p className="article-booking-disclosure">
            Stay22 abre Booking u otra web de reservas con la zona elegida. Comprueba la dirección en el mapa.
            Si reservas, recibo una comisión sin coste adicional para ti.{' '}
            <Link
              href="/aviso-legal#3-afiliados-y-enlaces-a-terceros"
              className="underline underline-offset-2 hover:text-terracotta"
            >
              Cómo funciona
            </Link>
            .
          </p>
        ) : disclosure === 'full' ? (
          <p className="article-booking-disclosure">
            La reserva se hace en {PARTNER_LABEL[partner]}. Si reservas desde aquí, recibo una comisión sin coste adicional para ti.{' '}
            <Link
              href="/aviso-legal#3-afiliados-y-enlaces-a-terceros"
              className="underline underline-offset-2 hover:text-terracotta"
            >
              Cómo funciona
            </Link>
            .
          </p>
        ) : (
          <p className="article-booking-disclosure">Reservas en {PARTNER_LABEL[partner]}.</p>
        )}
      </div>
    </aside>
  );
}

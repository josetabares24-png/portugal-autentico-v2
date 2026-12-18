'use client';


import { BookingAnchor } from '@/components/afiliados/BookingAnchor';
import Icon from '@/components/Icon';
import type { BookableProduct, BookingLinkResolved } from '@/data/bookings';

/*
 * Enlace de reserva dentro de una parada del itinerario.
 *
 * Es lo único de la página que se ejecuta en el navegador, y sólo porque hay
 * que medir el clic. Todo lo demás —el itinerario entero— se pinta en
 * servidor.
 *
 * De diseño: un botón del sistema, no un bloque comercial. Comparte fila y
 * tamaño con el enlace al mapa, porque en un itinerario dónde sacar la entrada
 * es un dato de planificación más, al lado de dónde está el sitio. La tarjeta,
 * el borde de color y el precio grande son de una tienda, y esto no lo es.
 *
 * Nunca se pinta solo: la parada sólo lo monta si declara un `productId` con
 * enlace resuelto.
 */

interface ItineraryStopCtaProps {
  product: BookableProduct;
  link: BookingLinkResolved;
  /** Slug del itinerario, para separar en la medición de dónde vino el clic. */
  itinerarySlug: string;
  /** Título de la parada, para saber cuál convierte. */
  stopTitle: string;
}

export function ItineraryStopCta({ product, link, itinerarySlug, stopTitle }: ItineraryStopCtaProps) {
  return (
    <BookingAnchor
      href={link.url}
      target="_blank"
      rel={link.provider === 'official' ? 'noopener noreferrer' : 'sponsored noopener noreferrer'}
      className="btn-primary"
      tracking={{
        affiliate_partner: link.provider,
        affiliate_campaign: link.campaign,
        affiliate_content: product.id,
        affiliate_placement: `itinerario-${itinerarySlug}`,
        affiliate_link_placement: link.usedPlacement,
        itinerary_stop: stopTitle,
      }}
    >
      <Icon name="confirmation_number" size={15} aria-hidden="true" className="flex-shrink-0" />
      {product.ctaLabel}
      <Icon name="open_in_new" size={13} aria-hidden="true" className="flex-shrink-0" />
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </BookingAnchor>
  );
}

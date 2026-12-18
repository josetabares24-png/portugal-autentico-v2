'use client';

import { ArrowUpRight } from 'lucide-react';
import { BookingAnchor } from '@/components/afiliados/BookingAnchor';
import { trackEvent } from '@/lib/analytics';
import { findProductById, resolveBookingLink } from '@/data/bookings';

/*
 * Enlace de entradas para una atracción marcada en la calculadora.
 *
 * Es deliberadamente discreto: una línea de texto debajo del resultado, no
 * una tarjeta ni un botón. Quien está calculando un presupuesto está
 * decidiendo, no comprando, y la página no debe cambiar de registro a mitad.
 *
 * Tres reglas que lo mantienen honesto:
 *
 *   - Sólo aparece si la atracción tiene un producto EXACTO en
 *     `src/data/bookings.ts`. Sin producto no hay botón; nunca se enlaza al
 *     producto parecido de al lado.
 *   - No lleva ninguna URL escrita aquí. La URL, la cuenta y la campaña
 *     salen del registro central, que es el único sitio donde viven.
 *   - No dice «mejor precio», «oferta» ni «ahorra X €». No tenemos datos
 *     para sostener ninguna de las tres.
 *
 * Se mide con `placement: 'article'` porque el enlace que existe para estos
 * productos es el de artículo y esta página es editorial, no el hub de
 * compra. `affiliate_content` distingue el origen dentro de esa campaña.
 */

interface AttractionTicketLinkProps {
  /** `id` del producto en `src/data/bookings.ts`. */
  productId: string;
  /** Nombre de la atracción tal y como se llama en la calculadora. */
  nombre: string;
  /**
   * Texto visible corto, para cuando el nombre de la atracción ya está justo
   * al lado y repetirlo sería ruido. El nombre completo se conserva siempre
   * para lectores de pantalla, que no ven esa proximidad visual.
   */
  etiqueta?: string;
  /** Evento de producto adicional para medir el contexto que originó el clic. */
  trackingEvent?: string;
  trackingPosition?: string;
}

export function AttractionTicketLink({ productId, nombre, etiqueta, trackingEvent, trackingPosition }: AttractionTicketLinkProps) {
  const product = findProductById(productId);
  const link = product ? resolveBookingLink(product, 'article') : null;

  if (!product || !link) return null;

  return (
    <BookingAnchor
      href={link.url}
      target="_blank"
      rel={link.provider === 'official' ? 'noopener noreferrer' : 'sponsored noopener noreferrer'}
      className="font-body text-sm font-semibold text-terracotta underline-offset-4 hover:underline"
      onClick={() => {
        if (trackingEvent) {
          trackEvent(trackingEvent, {
            page_path: typeof window !== 'undefined' ? window.location.pathname : '',
            activity: productId,
            provider: link.provider,
            position: trackingPosition ?? 'recommendations',
          });
        }
      }}
      tracking={{
        affiliate_partner: link.provider,
        affiliate_campaign: link.campaign,
        affiliate_content: `calculadora-${productId}`,
        affiliate_placement: 'calculadora',
        affiliate_link_placement: link.usedPlacement,
      }}
    >
      {etiqueta ? (
        <>
          <span aria-hidden="true">{etiqueta}</span>
          <span className="sr-only">Ver entradas para {nombre}</span>
        </>
      ) : (
        <>Ver entradas para {nombre}</>
      )}
      <ArrowUpRight aria-hidden="true" size={15} className="inline-block shrink-0 align-middle" />
      <span className="sr-only"> ({link.provider === 'official' ? 'taquilla oficial' : 'enlace de afiliado'}, se abre en una pestaña nueva)</span>
    </BookingAnchor>
  );
}

'use client';

import { ArrowUpRight } from 'lucide-react';
import { BookingAnchor } from '@/components/afiliados/BookingAnchor';
import { buildAffiliateUrl, type AffiliatePlacement } from '@/lib/affiliate';

interface AffiliateLinkProps {
  /**
   * Enlace afiliado tal y como lo entrega el partner, o `null` si todavía
   * no hay ninguno configurado. Con `null` el CTA se renderiza inerte: no
   * enlazamos a la URL pública de GuruWalk porque perdería la atribución.
   */
  href: string | null;
  campaign: string;
  /** Identificador de contenido para `utm_content`. Por defecto, la ubicación. */
  content?: string;
  placement: AffiliatePlacement;
  /** Slug de la ficha de actividad, cuando el clic sale de una. */
  activitySlug?: string;
  children: React.ReactNode;
  className?: string;
}

export function AffiliateLink({
  href,
  campaign,
  content,
  placement,
  activitySlug,
  children,
  className = '',
}: AffiliateLinkProps) {
  const utmContent = content ?? placement;

  // Sin enlace afiliado configurado el CTA se muestra, pero desactivado:
  // conserva su etiqueta real para poder revisar el diseño, sin enlazar a
  // ningún sitio que rompa la atribución.
  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={`cursor-not-allowed opacity-55 ${className}`}
      >
        {children}
        <span className="sr-only"> (reserva no disponible todavía)</span>
      </span>
    );
  }

  const finalUrl = buildAffiliateUrl(href, campaign, utmContent);

  return (
    <BookingAnchor
      href={finalUrl}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className={className}
      tracking={{
        affiliate_partner: 'guruwalk',
        affiliate_campaign: campaign,
        affiliate_content: utmContent,
        affiliate_placement: placement,
        activity_slug: activitySlug,
      }}
    >
      {children}
      <ArrowUpRight aria-hidden="true" size={15} className="inline-block shrink-0 align-middle" />
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </BookingAnchor>
  );
}

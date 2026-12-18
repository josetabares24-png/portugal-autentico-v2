'use client';

import { trackEvent } from '@/lib/analytics';

export type AffiliateContext = {
  affiliate_partner: string;
  affiliate_campaign: string;
  affiliate_content: string;
  affiliate_placement: string;
  affiliate_link_placement?: string;
  article_slug?: string;
  activity_slug?: string;
  itinerary_stop?: string;
  cta_position?: string;
  tour_id?: string;
  booking_slot?: string;
};

/** A view or an outbound click is never a confirmed purchase. */
export function trackAffiliateEvent(
  event: 'affiliate_view' | 'affiliate_click',
  href: string,
  context: AffiliateContext,
) {
  if (context.affiliate_partner === 'official' || typeof window === 'undefined') return;
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:') return;
    trackEvent(event, {
      ...context,
      destination: 'lisboa',
      page_path: window.location.pathname,
      link_domain: url.hostname,
      ...(event === 'affiliate_click' ? { link_url: href, outbound: 'true' } : {}),
    });
  } catch {
    // A malformed analytics field must never prevent navigation.
  }
}

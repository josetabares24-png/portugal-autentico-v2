'use client';

import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { trackAffiliateEvent, type AffiliateContext } from '@/lib/affiliate-analytics';
import { useCookieConsent } from '@/lib/consent';
import { isProductionAnalyticsHost } from '@/lib/analytics-runtime';

type Props = ComponentPropsWithoutRef<'a'> & { href: string; tracking: AffiliateContext };

/** Keep the real server-rendered anchor usable without JavaScript or consent. */
export function BookingAnchor({ href, tracking, onClick, ...props }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const seen = useRef<string | null>(null);
  const consent = useCookieConsent();

  useEffect(() => {
    const anchor = ref.current;
    if (!anchor || !consent || tracking.affiliate_partner === 'official' ||
        !isProductionAnalyticsHost(window.location.hostname) ||
        typeof IntersectionObserver === 'undefined' || seen.current === href) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || entry.intersectionRatio < 0.5 ||
          !anchor.isConnected || anchor.closest('details:not([open])') || seen.current === href) return;
      seen.current = href;
      trackAffiliateEvent('affiliate_view', href, tracking);
      observer.disconnect();
    }, { threshold: 0.5 });
    observer.observe(anchor);
    return () => observer.disconnect();
  }, [consent, href, tracking]);

  return (
    <a
      {...props}
      ref={ref}
      href={href}
      onClick={event => {
        onClick?.(event);
        if (!event.defaultPrevented) trackAffiliateEvent('affiliate_click', href, tracking);
      }}
    />
  );
}

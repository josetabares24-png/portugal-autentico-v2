import { findProductById, TIQETS_PARTNER_ID } from '@/data/bookings';
import { buildAffiliateUrl, withGuruwalkRef } from '@/lib/affiliate';

/**
 * The same Tiqets product in English and Portuguese. Paths read from the
 * hreflang links of the Spanish product page and opened one by one on
 * 2 December 2026. Explicit mapping; never an automatic URL translation.
 * Tiqets' Portuguese pages are written in European Portuguese.
 */
const TIQETS_PATHS = {
  'pena-tiqets': {
    product: 'p1120392',
    en: '/en/sintra-attractions-c76496/tickets-for-national-palace-of-pena-park-entry-ticket-p1120392/',
    pt: '/pt/atracoes-sintra-c76496/bilhetes-para-palacio-nacional-da-pena-e-parque-bilhete-de-entrada-p1120392/',
  },
  oceanario: {
    product: 'p975260',
    en: '/en/lisbon-attractions-c76528/tickets-for-oceanario-de-lisboa-p975260/',
    pt: '/pt/atracoes-lisboa-c76528/bilhetes-para-oceanario-de-lisboa-bilhete-de-entrada-p975260/',
  },
  jeronimos: {
    product: 'p1012358',
    en: '/en/lisbon-attractions-c76528/tickets-for-jeronimos-monastery-entry-p1012358/',
    pt: '/pt/atracoes-lisboa-c76528/bilhetes-para-mosteiro-dos-jeronimos-bilhete-de-entrada-p1012358/',
  },
  'lisboa-card': {
    product: 'p974847',
    en: '/en/lisbon-attractions-c76528/tickets-for-lisbon-card-p974847/',
    pt: '/pt/atracoes-lisboa-c76528/bilhetes-para-lisboa-card-51-atracoes-e-transportes-publicos-p974847/',
  },
  'castelo-sao-jorge': {
    product: 'p1106063',
    en: '/en/lisbon-attractions-c76528/tickets-for-castelo-de-sao-jorge-entry-audio-guide-p1106063/',
    pt: '/pt/atracoes-lisboa-c76528/bilhetes-para-castelo-de-sao-jorge-entrada-audioguia-p1106063/',
  },
} as const;

export type LocalizedTiqetsProduct = keyof typeof TIQETS_PATHS;

/** Affiliate URL of a Tiqets product in another language, keeping our partner ID. */
export function localizedTiqetsUrl(
  productId: LocalizedTiqetsProduct,
  language: 'en' | 'pt',
  campaign: string,
): string | null {
  const links = findProductById(productId)?.links;
  const original = links?.article?.url ?? links?.activities?.url;
  const paths = TIQETS_PATHS[productId];
  if (!original) return null;
  try {
    const url = new URL(original);
    if (
      url.protocol !== 'https:' ||
      !['www.tiqets.com', 'tiqets.com'].includes(url.hostname) ||
      !url.pathname.endsWith(`-${paths.product}/`) ||
      url.searchParams.get('partner') !== TIQETS_PARTNER_ID
    )
      return null;
    url.pathname = paths[language];
    url.searchParams.set('tq_campaign', campaign);
    return url.toString();
  } catch {
    return null;
  }
}

/** GuruWalk's own page of Lisbon free tours in Portuguese (/ft/pt-br/lisboa, checked 2 December 2026). */
export const GURUWALK_PT_BR_LISBON = 'https://www.guruwalk.com/ft/pt-br/lisboa';
export const PORTUGUESE_TOURS_CAMPAIGN = 'free-tours-lisboa-pt-br';

/** GuruWalk URL with our referral ID; null when the ID is not configured. */
export function guruwalkAffiliateUrl(publicUrl: string, campaign: string, placement: string): string | null {
  const ref = process.env.GURUWALK_AFFILIATE_REF?.trim();
  if (!ref) return null;
  return buildAffiliateUrl(withGuruwalkRef(publicUrl, ref), campaign, placement);
}

import type { ReactNode } from 'react';
import EditionBooking, { type EditionBookingOption } from '@/components/editions/EditionBooking';
import englishTours from '@/data/english-walking-tours.json';
import {
  GURUWALK_PT_BR_LISBON,
  PORTUGUESE_TOURS_CAMPAIGN,
  guruwalkAffiliateUrl,
  localizedTiqetsUrl,
} from '@/lib/edition-bookings';
import { ENGLISH_TOURS_CAMPAIGN } from '@/lib/english-bookings';

/*
 * Booking options for guides in English and Portuguese: only where the guide
 * already leads to that visit and the product exists in the reader's
 * language (checked 2 December 2026). Everything else stays without links.
 */
const CHECKED_ISO = '2026-12-02';

function englishDisclosure(provider: string) {
  return (
    <>
      Booking with {provider}. If you book through this link, this publication may receive a commission at no extra cost
      to you.{' '}
      <a className="underline underline-offset-2" href="#affiliate-policy">
        How these links work
      </a>
      . Conditions checked <time dateTime={CHECKED_ISO}>2 December 2026</time>.
    </>
  );
}

function portugueseDisclosure(provider: string) {
  return (
    <>
      Reserva com o {provider}. Se você reservar por este link, esta publicação pode receber uma comissão, sem custo
      extra para você.{' '}
      <a className="underline underline-offset-2" href="#links-de-reserva">
        Como funcionam estes links
      </a>
      . Condições conferidas em <time dateTime={CHECKED_ISO}>2 de dezembro de 2026</time>.
    </>
  );
}

const tour = (key: string) => englishTours.find((item) => item.key === key);
const viewpoints = tour('viewpoints');

function englishOceanario(campaign: string, placement: string): EditionBookingOption {
  return {
    id: 'booking',
    label: 'Ticket · Oceanário de Lisboa',
    title: 'Oceanário tickets',
    facts: [
      ['Included', 'Entry to the Oceanário, with its permanent and temporary exhibitions.'],
      ['Last admission', 'One hour before closing.'],
      ['Changes and refunds', 'This ticket is non-refundable and cannot be rescheduled.'],
    ],
    note: 'Select your date on Tiqets to see the final price.',
    href: localizedTiqetsUrl('oceanario', 'en', campaign),
    partner: 'tiqets',
    campaign,
    placement,
    content: 'oceanario-english',
    cta: 'Check Oceanário dates on Tiqets',
    disclosure: englishDisclosure('Tiqets'),
  };
}

function englishJeronimos(id: string, campaign: string, placement: string): EditionBookingOption {
  return {
    id,
    label: 'Ticket · Jerónimos Monastery',
    title: 'Jerónimos Monastery tickets',
    facts: [
      ['Included', 'The monastery, the 16th-century cloister and the former monks’ refectory.'],
      ['Not included', 'The National Archaeology Museum and fast-track entry.'],
      ['Opening', '09:30 to 17:30, closed on Mondays.'],
      ['Changes and refunds', 'This ticket is non-refundable and cannot be rescheduled.'],
    ],
    note: 'Select your date and time on Tiqets to see the final price.',
    href: localizedTiqetsUrl('jeronimos', 'en', campaign),
    partner: 'tiqets',
    campaign,
    placement,
    content: 'jeronimos-english',
    cta: 'Check Jerónimos dates on Tiqets',
    disclosure: englishDisclosure('Tiqets'),
  };
}

function englishWalk(key: string, id: string, label: string, route: string, placement: string): EditionBookingOption[] {
  const walk = tour(key);
  if (!walk) return [];
  return [
    {
      id,
      label,
      title: walk.name,
      facts: [
        ['Route', route],
        ['Duration', `${walk.duration}, in English.`],
        ['Before you book', walk.consideration],
        ['Payment', 'Reserve without paying in advance and tip your guide after the walk.'],
      ],
      href: guruwalkAffiliateUrl(walk.url, ENGLISH_TOURS_CAMPAIGN, placement),
      partner: 'guruwalk',
      campaign: ENGLISH_TOURS_CAMPAIGN,
      placement: `${placement}-after-guide`,
      content: walk.key,
      cta: 'Check English dates on GuruWalk',
      disclosure: englishDisclosure('GuruWalk'),
    },
  ];
}

const ENGLISH: Record<string, () => EditionBookingOption[]> = {
  'lisbon-oriente-station': () => [englishOceanario('web_en_oriente_oceanario', 'oriente-after-guide')],
  'parque-das-nacoes-lisbon': () => [englishOceanario('web_en_parque-das-nacoes_oceanario', 'parque-das-nacoes-after-guide')],
  'baixa-lisbon': () =>
    englishWalk(
      'first-visit',
      'booking',
      'Walking tour · Lisbon centre in English',
      'An introduction across Chiado, Baixa and the old city.',
      'baixa',
    ),
  'belem-lisbon': () => [
    englishJeronimos('booking', 'web_en_belem_jeronimos', 'belem-after-guide'),
    ...englishWalk(
      'belem',
      'booking-walk',
      'Walking tour · Belém in English',
      'A riverside walk in Belém about the Age of Discoveries.',
      'belem',
    ),
  ],
  'manueline-style': () => [englishJeronimos('booking', 'web_en_manueline_jeronimos', 'manueline-after-guide')],
  'lisboa-card': () => [
    {
      id: 'booking',
      label: 'Card · Lisboa Card',
      title: 'Lisboa Card on Tiqets',
      facts: [
        ['Validity', '24, 48 or 72 hours from activation.'],
        ['Included', 'Public transport (bus, Metro, tram and lifts) and entry to 51 museums and monuments, including the Jerónimos, Belém Tower and São Jorge Castle.'],
        ['Voucher', 'Exchange it for the physical card at a redemption point, up to 28 days after the date you choose.'],
        ['Changes and refunds', 'Cancellation and rescheduling are possible until 23:59 the day before.'],
      ],
      note: 'Tiqets’ conditions can differ from the official shop’s, for example in how long the voucher lasts. Select your card on Tiqets to see the final price.',
      href: localizedTiqetsUrl('lisboa-card', 'en', 'web_en_lisboa-card'),
      partner: 'tiqets',
      campaign: 'web_en_lisboa-card',
      placement: 'lisboa-card-after-guide',
      content: 'lisboa-card-english',
      cta: 'Check the Lisboa Card on Tiqets',
      disclosure: englishDisclosure('Tiqets'),
    },
  ],
  'graca-lisbon': () =>
    viewpoints
      ? [
          {
            id: 'booking',
            label: 'Walking tour · Viewpoints in English',
            title: 'A viewpoints walking tour in English',
            facts: [
              ['Route', `${viewpoints.name}: Miradouro da Graça and Senhora do Monte are among its stops.`],
              ['Duration', `${viewpoints.duration}, in English. It starts at Praça Luís de Camões.`],
              ['Before you book', viewpoints.consideration],
              ['Payment', 'Reserve without paying in advance and tip your guide after the walk.'],
            ],
            href: guruwalkAffiliateUrl(viewpoints.url, ENGLISH_TOURS_CAMPAIGN, 'graca-viewpoints'),
            partner: 'guruwalk',
            campaign: ENGLISH_TOURS_CAMPAIGN,
            placement: 'graca-after-guide',
            content: viewpoints.key,
            cta: 'Check English dates on GuruWalk',
            disclosure: englishDisclosure('GuruWalk'),
          },
        ]
      : [],
};

function portugueseFreeTours(placement: string): EditionBookingOption {
  return {
    id: 'reserva',
    label: 'Free tour · Em português',
    title: 'Free tours em português em Lisboa',
    facts: [
      ['Onde', 'Página do GuruWalk com free tours em Lisboa em português do Brasil: centro histórico, Alfama, mirantes e outros.'],
      ['Pagamento', 'Você reserva sem pagar antes e dá uma gorjeta ao guia no fim.'],
      ['Antes de reservar', 'Confira o idioma, o ponto de encontro e o nível de caminhada de cada passeio.'],
    ],
    href: guruwalkAffiliateUrl(GURUWALK_PT_BR_LISBON, PORTUGUESE_TOURS_CAMPAIGN, placement),
    partner: 'guruwalk',
    campaign: PORTUGUESE_TOURS_CAMPAIGN,
    placement: `${placement}-after-guide`,
    content: 'guruwalk-pt-br',
    cta: 'Ver free tours em português',
    disclosure: portugueseDisclosure('GuruWalk'),
  };
}

const PORTUGUESE: Record<string, () => EditionBookingOption[]> = {
  'free-tours-em-lisboa': () => [portugueseFreeTours('free-tours')],
  'palacio-da-pena-ingressos': () => [
    {
      id: 'reserva',
      label: 'Ingresso · Palácio da Pena e parque',
      title: 'Ingressos para o Palácio da Pena',
      facts: [
        ['Entrada', 'Palácio e parque. Confira o tipo de ingresso que você escolher.'],
        ['Opções', 'Só a entrada, entrada com transfer opcional ou entrada prioritária.'],
        ['Alterações e reembolso', 'Este ingresso não é reembolsável e não pode ser remarcado.'],
      ],
      note: 'Escolha a data e a opção no Tiqets para ver o preço final. A página do Tiqets está em português de Portugal.',
      href: localizedTiqetsUrl('pena-tiqets', 'pt', 'web_ptbr_pena-ingressos'),
      partner: 'tiqets',
      campaign: 'web_ptbr_pena-ingressos',
      placement: 'pena-after-guide',
      content: 'palace-park-portuguese',
      cta: 'Ver datas da Pena no Tiqets',
      disclosure: portugueseDisclosure('Tiqets'),
    },
  ],
  'lisboa-em-3-dias': () => [
    portugueseFreeTours('3-dias'),
    {
      id: 'reserva-castelo',
      label: 'Ingresso · Castelo de São Jorge',
      title: 'Ingressos para o Castelo de São Jorge',
      facts: [
        ['Inclui', 'Entrada no castelo e audioguia. Confira os idiomas do audioguia na página.'],
        ['Cancelamento', 'Grátis até 24 horas antes da visita; também dá para remarcar até 24 horas antes.'],
      ],
      note: 'Escolha a data no Tiqets para ver o preço final. A página do Tiqets está em português de Portugal.',
      href: localizedTiqetsUrl('castelo-sao-jorge', 'pt', 'web_ptbr_3-dias_castelo'),
      partner: 'tiqets',
      campaign: 'web_ptbr_3-dias_castelo',
      placement: '3-dias-castelo',
      content: 'castelo-portuguese',
      cta: 'Ver datas do castelo no Tiqets',
      disclosure: portugueseDisclosure('Tiqets'),
    },
  ],
};

export function englishGuideBooking(slug: string): ReactNode {
  const options = ENGLISH[slug]?.();
  if (!options?.length) return undefined;
  return (
    <EditionBooking
      ariaLabel="Booking options"
      unavailableText="Booking links are temporarily unavailable. Use the official information linked above."
      options={options}
    />
  );
}

export function portugueseGuideBooking(slug: string): ReactNode {
  const options = PORTUGUESE[slug]?.();
  if (!options?.length) return undefined;
  return (
    <EditionBooking
      ariaLabel="Opções de reserva"
      unavailableText="Os links de reserva estão indisponíveis no momento. Use as informações oficiais citadas acima."
      newTabText="link de afiliado, abre em outra aba"
      options={options}
    />
  );
}

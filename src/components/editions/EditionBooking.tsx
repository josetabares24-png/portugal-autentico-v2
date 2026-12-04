import type { ReactNode } from 'react';
import EnglishBookingLink from '@/components/english/EnglishBookingLink';

/*
 * Booking option at the end of a guide in another language, with the frame
 * of the booking blocks of the Spanish articles. Only products checked in
 * that language; one or two options, never a list of widgets.
 */
export type EditionBookingOption = {
  id: string;
  label: string;
  title: string;
  facts: readonly (readonly [string, string])[];
  note?: string;
  href: string | null;
  partner: 'guruwalk' | 'tiqets' | 'official';
  campaign: string;
  placement: string;
  content: string;
  cta: string;
  disclosure: ReactNode;
};

export default function EditionBooking({
  ariaLabel,
  unavailableText,
  newTabText,
  options,
}: {
  ariaLabel: string;
  unavailableText: string;
  newTabText?: string;
  options: readonly EditionBookingOption[];
}) {
  return (
    <section
      data-editorial-cta="final"
      aria-label={ariaLabel}
      className="article-content article-reading mt-9 border-t border-border-soft pt-3"
    >
      {options.map((option) => (
        <aside
          key={option.id}
          id={option.id}
          aria-labelledby={`${option.id}-title`}
          className="article-booking not-prose my-6 scroll-mt-28 border-l-2 border-terracotta pl-5"
        >
          <div>
            <p className="article-booking-label flex items-center gap-2 font-semibold uppercase tracking-widest">
              {option.label}
            </p>
            <h3 id={`${option.id}-title`} className="sr-only">
              {option.title}
            </h3>
            <ul className="article-booking-intro space-y-1">
              {option.facts.map(([label, value]) => (
                <li key={label}>
                  <strong>{label}:</strong> {value}
                </li>
              ))}
            </ul>
            {option.note ? <p className="article-booking-intro">{option.note}</p> : null}
            <EnglishBookingLink
              href={option.href}
              partner={option.partner}
              campaign={option.campaign}
              placement={option.placement}
              content={option.content}
              unavailableText={unavailableText}
              newTabText={newTabText}
              className="article-booking-button btn-primary w-full px-6 py-3 text-base sm:w-auto"
            >
              {option.cta}
            </EnglishBookingLink>
            <p className="article-booking-disclosure">{option.disclosure}</p>
          </div>
        </aside>
      ))}
    </section>
  );
}

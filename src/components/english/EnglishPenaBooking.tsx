import { englishPenaTicket } from "@/data/english-pena-ticket";
import { ENGLISH_PENA_CAMPAIGN } from "@/lib/english-bookings";
import EnglishBookingLink from "./EnglishBookingLink";

/*
 * Pena booking option in the English guide, with the same frame as the
 * booking blocks of the Spanish articles (final module after the content).
 * Facts, campaign and affiliate URL are unchanged.
 */
export default function EnglishPenaBooking({ url }: { url: string | null }) {
  return (
    <section
      data-editorial-cta="final"
      aria-label="Booking options"
      className="article-content article-reading mt-9 border-t border-border-soft pt-3"
    >
      <aside
        id="booking"
        aria-labelledby="pena-booking-title"
        className="article-booking not-prose my-6 scroll-mt-28 border-l-2 border-terracotta pl-5"
      >
        <div>
          <p className="article-booking-label flex items-center gap-2 font-semibold uppercase tracking-widest">
            Ticket · Pena Palace and park
          </p>
          <h3 id="pena-booking-title" className="sr-only">
            Palace and park tickets
          </h3>
          <ul className="article-booking-intro space-y-1">
            {englishPenaTicket.facts.map(([label, value]) => (
              <li key={label}>
                <strong>{label}:</strong> {value}
              </li>
            ))}
          </ul>
          <p className="article-booking-intro">{englishPenaTicket.priceNote}</p>
          <EnglishBookingLink
            href={url}
            partner="tiqets"
            campaign={ENGLISH_PENA_CAMPAIGN}
            placement="pena-after-comparison"
            content="palace-park-english"
            className="article-booking-button btn-primary w-full px-6 py-3 text-base sm:w-auto"
          >
            Check Pena dates on Tiqets
          </EnglishBookingLink>
          <p className="article-booking-disclosure">
            Booking with Tiqets. If you book through this link, this publication
            may receive a commission at no extra cost to you.{" "}
            <a className="underline underline-offset-2" href="#affiliate-policy">
              How these links work
            </a>
            . Ticket conditions checked{" "}
            <time dateTime={englishPenaTicket.checkedAt}>25 October 2026</time>.
          </p>
        </div>
      </aside>
    </section>
  );
}

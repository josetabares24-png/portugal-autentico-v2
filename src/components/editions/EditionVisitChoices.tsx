import Image from 'next/image';
import { PhotoAttribution } from '@/components/ui/PhotoAttribution';
import EnglishGuideLink from '@/components/english/EnglishGuideLink';
import EnglishBookingLink from '@/components/english/EnglishBookingLink';
import type { Edition } from '@/lib/editions';
import s from '@/components/home/GrokHome.module.css';

/*
 * Visits to plan ahead on the home of an edition in another language, with
 * the activity cards of the Spanish home. A card leads to a guide of that
 * edition or, when there is no guide, straight to the provider (affiliate).
 */
type Base = {
  id: string;
  photo: string;
  alt: string;
  badge: string;
  kicker: string;
  title: string;
  text: string;
  note: string;
  cta: string;
};
export type EditionVisit = Base &
  (
    | { href: string; placement: string; affiliate?: never }
    | {
        href?: never;
        placement: string;
        affiliate: { href: string | null; partner: 'guruwalk' | 'tiqets'; campaign: string; content: string };
      }
  );

export default function EditionVisitChoices({
  edition,
  script,
  title,
  lead,
  unavailableText,
  newTabText,
  visits,
}: {
  edition: Edition;
  script: string;
  title: string;
  lead: string;
  unavailableText: string;
  newTabText?: string;
  visits: readonly EditionVisit[];
}) {
  const lang = edition.labels.photoLang;
  return (
    <section id="book-your-visit" className={s.activitySection} aria-labelledby="visits-title">
      <div className={s.container}>
        <div className={s.centerHeading}>
          <p className={s.scriptLabel}>{script}</p>
          <h2 id="visits-title" className={s.sectionHeading}>
            {title}
          </h2>
          <p className={s.sectionLead}>{lead}</p>
        </div>
        <div className={s.activityGrid}>
          {visits.map((visit) => {
            const photo = (
              <div className={s.activityPhoto}>
                <Image src={visit.photo} alt={visit.alt} fill sizes="(max-width: 640px) 100vw, 33vw" />
                <span className={s.activityBadge}>{visit.badge}</span>
              </div>
            );
            return (
              <article className={s.activityCard} key={visit.id}>
                {visit.affiliate ? (
                  photo
                ) : (
                  <EnglishGuideLink href={visit.href} placement={visit.placement} language={edition.lang}>
                    {photo}
                  </EnglishGuideLink>
                )}
                <div className={s.activityBody}>
                  <span className={s.activityKicker}>{visit.kicker}</span>
                  <h3>{visit.title}</h3>
                  <p>{visit.text}</p>
                  <div className={s.activityAction}>
                    <small>{visit.note}</small>
                    {visit.affiliate ? (
                      <EnglishBookingLink
                        href={visit.affiliate.href}
                        partner={visit.affiliate.partner}
                        campaign={visit.affiliate.campaign}
                        placement={visit.placement}
                        content={visit.affiliate.content}
                        unavailableText={unavailableText}
                        newTabText={newTabText}
                        className={`${s.tealButton} gap-1.5`}
                      >
                        {visit.cta}
                      </EnglishBookingLink>
                    ) : (
                      <EnglishGuideLink
                        href={visit.href}
                        placement={`${visit.placement}-button`}
                        language={edition.lang}
                        className={s.tealButton}
                      >
                        {visit.cta}
                      </EnglishGuideLink>
                    )}
                  </div>
                </div>
                <PhotoAttribution image={visit.photo} lang={lang} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

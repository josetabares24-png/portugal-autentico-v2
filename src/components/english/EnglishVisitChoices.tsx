import Image from "next/image";
import { PhotoAttribution } from "@/components/ui/PhotoAttribution";
import EnglishGuideLink from "./EnglishGuideLink";
import s from "@/components/home/GrokHome.module.css";

/*
 * Visits to plan ahead from the English home, with the activity cards of the
 * Spanish home. Destinations and tracking placements are unchanged.
 */
const visits = [
  {
    id: "walking-tours",
    href: "/en/lisbon-free-walking-tours#disponibilidad",
    placement: "home-walking-tours",
    photo: "/images/lisboa-originales/rua-augusta-arco-lisboa.webp",
    alt: "Rua Augusta and the arch in the centre of Lisbon",
    badge: "On foot",
    kicker: "Explore on foot",
    title: "A walking tour in English",
    text: "Check departures for your date. Reserve without paying in advance and leave a tip for your guide after the walk.",
    note: "Tip after the walk",
    cta: "Find a tour",
  },
  {
    id: "pena",
    href: "/en/pena-palace-tickets",
    placement: "home-pena-tickets",
    photo: "/images/commons/sintra-palacio-pena-wikimedia.webp",
    alt: "The yellow and red towers of Pena Palace in Sintra",
    badge: "Full day",
    kicker: "A day in Sintra",
    title: "Choose your Pena Palace visit",
    text: "Palace rooms or park only? Compare admission, change conditions and the journey up from Sintra before choosing your ticket.",
    note: "Timed entry",
    cta: "Compare tickets",
  },
  {
    id: "three-days",
    href: "/en/lisbon-3-day-itinerary",
    placement: "home-three-days",
    photo: "/images/lisboa-originales/alfama-rua-da-adica-lisboa.jpg",
    alt: "A street in Alfama, Lisbon",
    badge: "Route",
    kicker: "First visit",
    title: "Three days, planned by neighbourhood",
    text: "Baixa and Chiado, Alfama and the castle hill, then Belém, with a clear choice about adding Sintra.",
    note: "Free guide",
    cta: "See the route",
  },
];

export default function EnglishVisitChoices() {
  return (
    <section id="book-your-visit" className={s.activitySection} aria-labelledby="visits-title">
      <div className={s.container}>
        <div className={s.centerHeading}>
          <p className={s.scriptLabel}>Tours & tickets</p>
          <h2 id="visits-title" className={s.sectionHeading}>
            Visits to plan ahead
          </h2>
          <p className={s.sectionLead}>
            Reservations are completed with the named provider. Some booking links in the guides are affiliate links.
          </p>
        </div>
        <div className={s.activityGrid}>
          {visits.map((visit) => (
            <article className={s.activityCard} key={visit.id}>
              <EnglishGuideLink href={visit.href} placement={visit.placement}>
                <div className={s.activityPhoto}>
                  <Image src={visit.photo} alt={visit.alt} fill sizes="(max-width: 640px) 100vw, 33vw" />
                  <span className={s.activityBadge}>{visit.badge}</span>
                </div>
              </EnglishGuideLink>
              <div className={s.activityBody}>
                <span className={s.activityKicker}>{visit.kicker}</span>
                <h3>{visit.title}</h3>
                <p>{visit.text}</p>
                <div className={s.activityAction}>
                  <small>{visit.note}</small>
                  <EnglishGuideLink href={visit.href} placement={`${visit.placement}-button`} className={s.tealButton}>
                    {visit.cta}
                  </EnglishGuideLink>
                </div>
              </div>
              <PhotoAttribution image={visit.photo} lang="en" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

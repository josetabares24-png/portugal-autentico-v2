import type { Metadata } from "next";
import EnglishVisitChoices from "@/components/english/EnglishVisitChoices";
import EditionHome, { type EditionHomeContent } from "@/components/editions/EditionHome";
import { ENGLISH_EDITION } from "@/lib/editions";
import homeStyles from "@/components/home/GrokHome.module.css";
import { languageAlternates } from "@/lib/language-alternates";
export const metadata: Metadata = {
  title: {
    absolute:
      "Lisbon guides: transport, routes, tickets | Estaba en Lisboa",
  },
  description:
    "Plan a Lisbon trip with practical guides by José Tabares: airport transfers, Metro tickets, three-day routes, Pena Palace and English walking tours.",
  alternates: {
    canonical: "https://estabaenlisboa.com/en",
    languages: languageAlternates("/en"),
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://estabaenlisboa.com/en",
    title: "Lisbon, with time to enjoy it",
    description:
      "Transport, walking routes and booking decisions, explained from Lisbon.",
    images: [
      {
        url: "/images/lisboa-originales/alfama-lisboa-tejados-rio-tejo.jpg",
        alt: "Alfama rooftops above the River Tagus",
      },
    ],
  },
};
const content: EditionHomeContent = {
  script: "Guides, tickets and tours",
  heroAlt: "Alfama rooftops and the Tagus river in Lisbon",
  title: (
    <>
      Everything to plan your trip to <span className={homeStyles.city}>Lisbon</span>
    </>
  ),
  text: "Clear guides, routes and advice from the city. Check your options before you book.",
  quickLinksLabel: "Popular guides",
  quickLinks: [
    { href: "/en/lisbon-3-day-itinerary", label: "Three days" },
    { href: "/en/pena-palace-tickets", label: "Pena tickets" },
    { href: "/en/lisbon-free-walking-tours", label: "Walking tours" },
    { href: "/en/lisbon-navegante-card", label: "Navegante card" },
  ],
  categoriesLabel: "Explore Lisbon by topic",
  categories: [
    { href: "/en/lisbon-airport-to-city-centre", label: "Arriving", subtitle: "From the airport" },
    { href: "/en/getting-around-lisbon", label: "Getting around", subtitle: "Metro, trams, trains" },
    { href: "/en/lisbon-3-day-itinerary", label: "Three days", subtitle: "A first route" },
    { href: "/en/pena-palace-tickets", label: "Sintra", subtitle: "Pena Palace tickets" },
    { href: "/en/lisbon-free-walking-tours", label: "Walking tours", subtitle: "With a local guide" },
  ],
  guidesScript: "Guides",
  guidesTitle: "Guides to plan your trip",
  guidesLead: "Practical answers first, with official sources for anything that changes.",
  readLink: "Read the guide",
  trustLabel: "How we prepare our recommendations",
  trust: [
    { title: "Prices with a date", text: "We show amounts only when they are checked. If not, we send you to the source." },
    { title: "Affiliate links flagged", text: "Some bookings are affiliate links. We say so before you book." },
    { title: "Reviewed before publishing", text: "We update advice when we find changes; check each guide for the details." },
  ],
  aboutText: "These guides are written and reviewed in Lisbon by José Tabares.",
  aboutLink: "Meet José (in Spanish)",
};

export default function EnglishHome() {
  return <EditionHome edition={ENGLISH_EDITION} content={content} visits={<EnglishVisitChoices />} />;
}

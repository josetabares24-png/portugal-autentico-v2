import type { Metadata } from "next";
import { notFound } from "next/navigation";
import articles from "@/data/english-pilot-articles.json";
import { languageAlternates } from "@/lib/language-alternates";
import Link from "next/link";
import EditionArticle, { type EditionArticleData } from "@/components/editions/EditionArticle";
import { englishGuideBooking } from "@/components/editions/guide-bookings";
import EnglishPenaBooking from "@/components/english/EnglishPenaBooking";
import EnglishTourSelection from "@/components/english/EnglishTourSelection";
import FreeTourLiveFinder from "@/components/free-tours/FreeTourLiveFinder";
import { TourismBookingHero } from "@/components/booking/TourismBookingHero";
import { ENGLISH_EDITION } from "@/lib/editions";
import { findProductById } from "@/data/bookings";
import { withGuruwalkRef, buildAffiliateUrl } from "@/lib/affiliate";
import { englishPenaBookingUrl, ENGLISH_TOURS_CAMPAIGN } from "@/lib/english-bookings";
import { englishPenaTicket } from "@/data/english-pena-ticket";
export const dynamicParams = false;
const BRAND_SUFFIX = " | Estaba en Lisboa";
const MAX_TITLE_LENGTH = 60;
/** Shorter <title> where the H1 alone would still be over 60 characters. */
const SEO_TITLES: Record<string, string> = {
  "pena-palace-tickets": "Pena Palace tickets: choose the visit, then the time",
};
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { robots: { index: false, follow: false } };
  const path = `/en/${slug}`;
  // Same rule as the Spanish blog: if the brand pushes the title past 60
  // characters, Google cuts the end, so the page goes out without it.
  const seoTitle = SEO_TITLES[slug] ?? article.title;
  return {
    title: `${seoTitle}${BRAND_SUFFIX}`.length > MAX_TITLE_LENGTH ? { absolute: seoTitle } : seoTitle,
    description: article.description,
    alternates: {
      canonical: "https://estabaenlisboa.com" + path,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "article",
      locale: "en_GB",
      title: article.title,
      description: article.description,
      url: "https://estabaenlisboa.com" + path,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.image],
    },
  };
}
export default async function EnglishGuide({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const data = article as EditionArticleData;
  // Dates of the pilot guides (22–26/10); later guides carry their own.
  const ownReviewed = "reviewed" in article ? article.reviewed : undefined;
  const ownChecked = "checked" in article ? article.checked : undefined;
  const reviewed: string = ownReviewed ?? (slug === "lisbon-free-walking-tours" ? "2026-10-23" : "2026-10-22");
  const checked: string = ownChecked ?? reviewed;

  if (slug === "pena-palace-tickets") {
    const ticket = findProductById("pena-tiqets")?.links.article?.url;
    return (
      <EditionArticle
        edition={ENGLISH_EDITION}
        article={data}
        reviewed={englishPenaTicket.checkedAt}
        checked={englishPenaTicket.checkedAt}
        dateModified={englishPenaTicket.updatedAt}
        afterContent={<EnglishPenaBooking url={englishPenaBookingUrl(ticket)} />}
      />
    );
  }

  if (slug === "lisbon-free-walking-tours") {
    const tourRef = process.env.GURUWALK_AFFILIATE_REF?.trim();
    const withRef = (href: string, placement: string) =>
      tourRef ? buildAffiliateUrl(withGuruwalkRef(href, tourRef), ENGLISH_TOURS_CAMPAIGN, placement) : href;
    const toursUrl = tourRef ? withRef("https://www.guruwalk.com/lisbon", "final-cta") : null;
    // GuruWalk as a source keeps the ref (25/10/2026): without it, a booking from here does not count.
    const withSourceRef: EditionArticleData = {
      ...data,
      sources: data.sources.map(([label, href]) =>
        /(^|\.)guruwalk\.com$/.test(new URL(href).hostname) ? [label, withRef(href, "sources")] : [label, href],
      ),
    };
    return (
      <EditionArticle
        edition={ENGLISH_EDITION}
        article={withSourceRef}
        reviewed={reviewed}
        checked={checked}
        skipSections={["choose-a-route"]}
        mainClassName="article-page article-v2 grok-booking-page"
        hero={
          <header data-english-tours-hero>
            <TourismBookingHero
              image={article.image}
              imageAlt={article.imageAlt}
              objectPosition="center 45%"
              eyebrow="Walking tours in English"
              title="Free walking tours in Lisbon"
              description={article.answer}
              primaryHref="#disponibilidad"
              primaryLabel="Find English tours"
              secondaryHref="#choose-a-route"
              secondaryLabel="Compare the walks"
              signals={["English departures", "No advance payment", "Tip after the walk"]}
              breadcrumb={
                <nav
                  aria-label="Breadcrumb"
                  className="mb-auto flex flex-wrap items-center gap-2 pt-1 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70"
                >
                  <Link href="/en" className="transition-colors hover:text-gold">
                    English guides
                  </Link>
                  <span aria-hidden="true">/</span>
                  <span className="text-white">Free tours</span>
                  <Link
                    href="/free-tours-lisboa"
                    hrefLang="es"
                    lang="es"
                    className="ml-auto inline-flex min-h-11 items-center underline hover:text-gold"
                  >
                    Leer en español
                  </Link>
                </nav>
              }
            />
          </header>
        }
        beforeBody={
          <>
            <FreeTourLiveFinder language="en" />
            <section id="choose-a-route" className="scroll-mt-20 bg-background-light pb-8 pt-7 md:pb-10 md:pt-7">
              <div className="mx-auto max-w-6xl px-4">
                <p className="mb-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
                  Choose your walk
                </p>
                <h2 className="mb-4 max-w-2xl font-display text-3xl not-italic leading-tight text-text-main md:text-4xl">
                  Choose your walking tour
                </h2>
                <EnglishTourSelection directoryUrl={toursUrl} />
              </div>
            </section>
          </>
        }
      />
    );
  }

  return (
    <EditionArticle
      edition={ENGLISH_EDITION}
      article={data}
      reviewed={reviewed}
      checked={checked}
      afterContent={englishGuideBooking(slug)}
    />
  );
}

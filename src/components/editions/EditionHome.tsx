import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { PhotoAttribution } from '@/components/ui/PhotoAttribution';
import type { Edition } from '@/lib/editions';
import s from '@/components/home/GrokHome.module.css';

/*
 * Portada de una edición en otro idioma con el diseño de la portada española
 * (GrokHome): foto con titular, accesos por tema, guías en tarjetas, un
 * bloque opcional de visitas y la nota de confianza. Solo cambian textos.
 */

type LinkItem = { href: string; label: string };
export type EditionHomeContent = {
  script: string;
  heroAlt: string;
  title: ReactNode;
  text: string;
  quickLinksLabel: string;
  quickLinks: readonly LinkItem[];
  categoriesLabel: string;
  categories: readonly (LinkItem & { subtitle: string })[];
  guidesScript: string;
  guidesTitle: string;
  guidesLead: string;
  readLink: string;
  trustLabel: string;
  trust: readonly { title: string; text: string }[];
  aboutText: string;
  aboutLink: string;
};

export default function EditionHome({
  edition,
  content,
  visits,
}: {
  edition: Edition;
  content: EditionHomeContent;
  /** Optional block with booking-related visits (English edition). */
  visits?: ReactNode;
}) {
  const guides = edition.articles;
  // Same rule as the Spanish home: never repeat a photo in the guide grid.
  const used = new Set<string>();
  const images = new Map(
    guides.map((guide) => {
      const image = used.has(guide.image) ? null : guide.image;
      if (image) used.add(image);
      return [guide.slug, image] as const;
    }),
  );
  return (
    <main id="main-content" className={s.page}>
      <section className={s.hero} aria-labelledby="edition-home-title">
        <div className={s.heroPhoto}>
          <Image
            src="/images/lisboa-originales/alfama-lisboa-tejados-rio-tejo.jpg"
            alt={content.heroAlt}
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
          />
        </div>
        <div className={s.heroTint} aria-hidden="true" />
        <div className={s.heroContent}>
          <p className={s.scriptLabel}>{content.script}</p>
          <h1 id="edition-home-title">{content.title}</h1>
          <p className={s.heroText}>{content.text}</p>
          <nav className={s.quickLinks} aria-label={content.quickLinksLabel}>
            {content.quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <nav className={s.categories} aria-label={content.categoriesLabel}>
        {content.categories.map((item) => (
          <Link className={s.category} href={item.href} key={item.href}>
            <strong>{item.label}</strong>
            <span>{item.subtitle}</span>
          </Link>
        ))}
      </nav>

      <section id="guides" className={s.section} aria-labelledby="edition-guides-title">
        <div className={s.container}>
          <div className={s.centerHeading}>
            <p className={s.scriptLabel}>{content.guidesScript}</p>
            <h2 id="edition-guides-title" className={s.sectionHeading}>
              {content.guidesTitle}
            </h2>
            <p className={s.sectionLead}>{content.guidesLead}</p>
          </div>
          <div className={s.blogGrid}>
            {guides.map((guide) => {
              const image = images.get(guide.slug);
              const href = `${edition.base}/${guide.slug}`;
              return (
                <article className={s.articleCard} key={guide.slug}>
                  <Link href={href} aria-label={guide.title}>
                    {image ? (
                      <div className={s.articlePhoto}>
                        <Image
                          src={image}
                          alt={guide.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 42vw"
                        />
                      </div>
                    ) : (
                      <span className={s.visuallyHidden}>{guide.title}</span>
                    )}
                  </Link>
                  <div className={s.articleBody}>
                    <span className={s.articleCategory}>{guide.category}</span>
                    <h3>
                      <Link href={href}>{guide.title}</Link>
                    </h3>
                    <p>{guide.description}</p>
                    <Link className={s.readLink} href={href}>
                      {content.readLink}
                    </Link>
                  </div>
                  {image ? <PhotoAttribution image={image} lang={edition.labels.photoLang} /> : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {visits}

      <section className={s.itinerarySection}>
        <div className={s.container}>
          <p className={s.authorNote}>
            {content.aboutText}{' '}
            <Link href="/sobre-nosotros" className={s.readLink}>
              {content.aboutLink}
            </Link>
          </p>
        </div>
      </section>

      <aside className={s.trust} aria-label={content.trustLabel}>
        <div className={s.container}>
          <div className={s.trustGrid}>
            {content.trust.map((item) => (
              <p key={item.title}>
                <strong>{item.title}</strong> {item.text}
              </p>
            ))}
          </div>
        </div>
      </aside>
    </main>
  );
}

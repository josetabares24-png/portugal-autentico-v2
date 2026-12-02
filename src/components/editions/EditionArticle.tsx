import Image from 'next/image';
import type { ReactNode } from 'react';
import TrackedInternalLink from '@/components/TrackedInternalLink';
import { PhotoAttribution } from '@/components/ui/PhotoAttribution';
import { ArticleHero } from '@/components/blog/ArticleHero';
import { ArticleBody } from '@/components/blog/ArticleBody';
import { ArticleToc } from '@/components/blog/ArticleToc';
import { ArticleSources } from '@/components/blog/ArticleSources';
import { ArticleFooter } from '@/components/blog/ArticleFooter';
import { fillLabel } from '@/components/blog/article-labels';
import { slugify } from '@/components/blog/article-utils';
import type { Article, ArticleBlock } from '@/components/blog/article-types';
import type { EditorialPilot } from '@/data/editorial-pilot';
import type { Edition } from '@/lib/editions';

/*
 * Guía de una edición en otro idioma (inglés, portugués de Brasil) con la
 * misma plantilla que los artículos en español: cabecera editorial, foto,
 * «Lo esencial», índice, cuerpo, fuentes y autor. Los datos de cada guía se
 * convierten aquí al formato de los artículos españoles; no se duplica el
 * diseño en componentes propios.
 */

type Pair = readonly string[];
export type EditionArticleData = {
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  answer: string;
  essentials: readonly Pair[];
  sections: readonly {
    id: string;
    title: string;
    paragraphs: readonly string[];
    columns?: readonly string[];
    rows?: readonly Pair[];
    links?: readonly Pair[];
  }[];
  sources: readonly Pair[];
  caption?: string;
};

const SITE = 'https://estabaenlisboa.com';
const AUTHOR = 'José Tabares';

function formatDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

function toBlocks(article: EditionArticleData): ArticleBlock[] {
  const blocks: ArticleBlock[] = [{ tipo: 'parrafo', texto: article.answer }];
  for (const section of article.sections) {
    blocks.push({ tipo: 'subtitulo', texto: section.title });
    for (const paragraph of section.paragraphs) blocks.push({ tipo: 'parrafo', texto: paragraph });
    if (section.rows?.length) {
      blocks.push({
        tipo: 'tabla',
        texto: section.title,
        columnas: [...(section.columns ?? ['', ''])],
        filas: section.rows.map((row) => [...row]),
      });
    }
    for (const [label, href] of section.links ?? []) blocks.push({ tipo: 'enlace', label, href });
  }
  return blocks;
}

function readingMinutes(article: EditionArticleData) {
  const text = [article.answer, ...article.sections.flatMap((s) => s.paragraphs)].join(' ');
  return Math.max(2, Math.round(text.split(/\s+/).length / 200));
}

export default function EditionArticle({
  edition,
  article,
  reviewed,
  checked,
  dateModified,
  afterContent,
  hero,
  beforeBody,
  skipSections = [],
  mainClassName = 'article-page article-v2 bg-background-light',
}: {
  edition: Edition;
  article: EditionArticleData;
  /** When this edition of the guide was written (YYYY-MM-DD). */
  reviewed: string;
  /** When the facts were last checked in the source (YYYY-MM-DD). */
  checked: string;
  dateModified?: string;
  /** Page-specific block after the body, such as a booking option. */
  afterContent?: ReactNode;
  /** Replaces the editorial header (the walking-tours page has a booking hero). */
  hero?: ReactNode;
  /** Blocks between the header and the article, such as a tour finder. */
  beforeBody?: ReactNode;
  /** Sections already shown elsewhere on the page. */
  skipSections?: readonly string[];
  mainClassName?: string;
}) {
  const { labels } = edition;
  const sections = article.sections.filter((section) => !skipSections.includes(section.id));
  const shown: EditionArticleData = { ...article, sections };
  const path = `${edition.base}/${article.slug}`;
  const url = SITE + path;
  const data: Article = {
    titulo: article.title,
    descripcion: article.description,
    imagen: article.image,
    imageAlt: article.imageAlt,
    categoria: article.category,
    fecha: formatDate(reviewed, labels.dateLocale),
    fechaActualizacion: fillLabel(labels.verifiedOn, { date: formatDate(checked, labels.dateLocale) }),
    minutos: readingMinutes(shown),
    contenido: toBlocks(shown),
  };
  const essentials: EditorialPilot = {
    type: 'practical',
    title: labels.essentials,
    rows: article.essentials.map(([label, value]) => ({ label, value })),
    sourceBlocks: [],
  };
  const headings = sections.map((section) => ({ title: section.title, id: slugify(section.title) }));
  const related = edition.routes
    .slice(1)
    .filter((route) => route.path !== path)
    .slice(0, 3);
  const usedImages = new Set<string>();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.description,
    image: { '@type': 'ImageObject', url: SITE + article.image },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: edition.lang,
    dateModified: dateModified ?? reviewed,
    author: { '@type': 'Person', '@id': `${SITE}/sobre-nosotros#jose-tabares`, name: AUTHOR, url: `${SITE}/sobre-nosotros` },
    publisher: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Estaba en Lisboa', url: SITE },
    articleSection: article.category,
    isAccessibleForFree: true,
  };
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: edition.guidesLabel, item: SITE + edition.base },
      { '@type': 'ListItem', position: 2, name: article.title, item: url },
    ],
  };
  return (
    <main id="main-content" className={mainClassName}>
      {hero ?? (<ArticleHero
        article={data}
        authorName={AUTHOR}
        heroImage={article.image}
        heroImageAlt={article.imageAlt}
        isEditorialV2
        editorialPilot
        breadcrumb={{ href: `${edition.base}#guides`, label: edition.guidesLabel }}
        labels={labels}
      />)}
      {beforeBody}
      {!hero && article.caption ? (
        <p className="max-w-6xl mx-auto px-4 -mt-2 mb-2 text-xs text-text-secondary">{article.caption}</p>
      ) : null}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-[1fr,320px] gap-10">
          <ArticleBody
            article={data}
            faqs={[]}
            isEditorialV2
            photos={{}}
            seoDescription={article.description}
            takeaways={[]}
            editorial={essentials}
            labels={labels}
            afterContent={afterContent}
            hideLead={Boolean(hero)}
          />
          <ArticleToc headings={headings} title={labels.toc} navLabel={labels.tocNav} />
        </div>

        {related.length > 0 ? (
          <section className="article-related border-t border-border-soft mt-12 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-8">
              <h3>{edition.related.title}</h3>
              <TrackedInternalLink href={`${edition.base}#guides`} contentType="edition_related_all" contentId={edition.lang} className="article-related-link">
                {edition.related.all}
              </TrackedInternalLink>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
              {related.map((route) => {
                const target = edition.articles.find((item) => `${edition.base}/${item.slug}` === route.path);
                // Same rule as the Spanish related block: never repeat a photo.
                const image = target && !usedImages.has(target.image) ? target.image : null;
                if (image) usedImages.add(image);
                return (
                  <article key={route.path}>
                    <TrackedInternalLink href={route.path} contentType="edition_related" contentId={route.path} className="group">
                      {target && image ? (
                        <div className="relative aspect-[16/10] overflow-hidden mb-3">
                          <Image
                            src={image}
                            alt={target.title}
                            fill
                            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : null}
                      <p className="article-related-category uppercase tracking-widest mb-1">{target?.category ?? route.label}</p>
                      <h4 className="transition-colors">{target?.title ?? route.label}</h4>
                    </TrackedInternalLink>
                    {image ? <PhotoAttribution image={image} lang={labels.photoLang} /> : null}
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        <div className="article-compact-ending max-w-2xl mx-auto mt-10">
          <ArticleFooter
            authorName={AUTHOR}
            labels={labels}
            beforeAuthor={
              <ArticleSources
                sources={article.sources.map(([label, href]) => ({ label, href }))}
                verifiedDate={checked}
                labels={labels}
              />
            }
          />
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </main>
  );
}

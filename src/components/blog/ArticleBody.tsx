import { Fragment } from 'react';
import Image from 'next/image';
import TrackedInternalLink from '@/components/TrackedInternalLink';
import { resolveInternalHref } from '@/lib/seo-url-policy';
import type {
  Article,
  ArticleExtras,
  ArticleFaq,
  SectionPhoto,
} from './article-types';
import type { ArticleBookingBlockProps } from './ArticleBookingBlock';
import { ArticleBookingBlock } from './ArticleBookingBlock';
import { CONTEXTUAL_BOOKING_PLACEMENTS } from '@/data/contextual-booking-placements';
import { ArticleBookingRecommendations } from './ArticleBookingRecommendations';
import { ArticleCallout } from './ArticleCallout';
import { ArticleFigure } from './ArticleFigure';
import { PhotoAttribution } from '@/components/ui/PhotoAttribution';
import { ArticleEssentials } from './ArticleEssentials';
import type { EditorialPilot } from '@/data/editorial-pilot';
import { renderEditorialHeading, slugify } from './article-utils';
import { SPANISH_ARTICLE_LABELS, type ArticleLabels } from './article-labels';

type ArticleBodyProps = {
  article: Article;
  extras?: ArticleExtras;
  faqs: ArticleFaq[];
  isEditorialV2: boolean;
  photos: Record<string, SectionPhoto>;
  seoDescription: string;
  takeaways: string[];
  editorial?: EditorialPilot;
  /**
   * Ofertas resueltas en servidor. Fallback final tras contenido y FAQ;
   * D-067 permite un único traslado contextual en tres páginas explícitas.
   */
  bookings?: (ArticleBookingBlockProps & { beforeHeading?: string; position?: 'after-summary' })[];
  /** Propiedad heredada por compatibilidad; sin formulario mientras la newsletter esté pausada. */
  newsletterSlug?: string;
  /** Textos fijos; las ediciones en otros idiomas pasan los suyos. */
  labels?: ArticleLabels;
  /** Contenido propio de una página (p. ej. un bloque de reserva) tras el cuerpo. */
  afterContent?: React.ReactNode;
  /** Sin párrafo de entrada cuando la cabecera propia de la página ya lo muestra. */
  hideLead?: boolean;
};

export function ArticleBody({
  article,
  extras,
  faqs,
  isEditorialV2,
  photos,
  seoDescription,
  takeaways,
  bookings = [],
  editorial,
  labels = SPANISH_ARTICLE_LABELS,
  afterContent,
  hideLead = false,
}: ArticleBodyProps) {
  let bodyBlocks = article.contenido.slice(1);
  const originalLead = article.contenido.find((block) => block.tipo === 'parrafo');
  if (editorial?.answer && originalLead) bodyBlocks = [originalLead, ...bodyBlocks];
  if (editorial?.prioritizeHeading) {
    const start = bodyBlocks.findIndex((block) => block.tipo === 'subtitulo' && block.texto === editorial.prioritizeHeading);
    if (start >= 0) {
      const next = bodyBlocks.findIndex((block, index) => index > start && block.tipo === 'subtitulo');
      const end = next < 0 ? bodyBlocks.length : next;
      bodyBlocks = [...bodyBlocks.slice(start, end), ...bodyBlocks.slice(0, start), ...bodyBlocks.slice(end)];
    }
  }
  if (editorial?.deferOpeningDisclaimer && bodyBlocks[0]?.tipo === 'parrafo') {
    bodyBlocks = [...bodyBlocks.slice(1), bodyBlocks[0]];
  }
  const placement = CONTEXTUAL_BOOKING_PLACEMENTS[bookings[0]?.articleSlug ?? ''];
  const contextualBooking = placement ? bookings.find((booking) => booking.contentId === placement.contentId) : undefined;
  const contextualIndex = contextualBooking ? bodyBlocks.findIndex((block) =>
    block.tipo === 'subtitulo' && slugify(block.texto || '') === placement.beforeHeading
  ) : -1;
  // Never put a commercial option before the first answer or silently drop it.
  const hasContextualBooking = contextualIndex > 0 && Boolean(contextualBooking);
  const finalBookings = hasContextualBooking ? bookings.filter((booking) => booking !== contextualBooking) : bookings;
  const renderBlock = (bloque: (typeof bodyBlocks)[number], index: number) => {
    if (bloque.tipo === 'parrafo') {
      const paragraphIndex = article.contenido
        .slice(1, index + 1)
        .filter((item) => item.tipo === 'parrafo').length;
      // Cada 3 párrafos, añadir destacado estilo cita.
      // En la maquetación v2 no se aplica: convertía en cita un
      // párrafo corriente solo por su posición.
      if (!isEditorialV2 && paragraphIndex % 4 === 0 && bloque.texto && bloque.texto.length > 50) {
        return (
          <blockquote key={index} className="article-quote border-l-4 border-gold">
            <p>
              {bloque.texto}
            </p>
          </blockquote>
        );
      }
      return (
        <p key={index}>
          {bloque.texto}
        </p>
      );
    }
    if (bloque.tipo === 'subtitulo') {
      const headingId = slugify(bloque.texto || '');
      const photo = isEditorialV2 ? photos[headingId] : undefined;
      return (
        <Fragment key={index}>
          <h2 id={headingId} className="scroll-mt-28">
            {isEditorialV2 ? renderEditorialHeading(bloque.texto || '') : bloque.texto}
          </h2>
          {photo && <ArticleFigure photo={photo} lang={labels.photoLang} />}
        </Fragment>
      );
    }
    if (bloque.tipo === 'subseccion') {
      const headingId = slugify(bloque.texto || '');
      return (
        <Fragment key={index}>
          <h3 id={headingId} className="scroll-mt-28">
            {bloque.texto}
          </h3>
        </Fragment>
      );
    }
    if (bloque.tipo === 'lista') {
      return (
        <ul key={index} className="article-list">
          {bloque.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-terracotta mt-0.5 flex-shrink-0">&#10003;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    }
    if (bloque.tipo === 'tip') {
      return (
        <ArticleCallout
          key={index}
          label={labels.tip}
          className="article-info-box article-tip border-l-2 border-gold"
        >
          <p>{bloque.texto}</p>
        </ArticleCallout>
      );
    }
    if (bloque.tipo === 'nota') {
      return (
        <ArticleCallout key={index} label={labels.note}>
          <p>{bloque.texto}</p>
        </ArticleCallout>
      );
    }
    // Lista personal de José, con enlaces a las páginas del sitio.
    if (bloque.tipo === 'personal' && bloque.label && bloque.enlaces?.length) {
      return (
        <ArticleCallout
          key={index}
          label={bloque.label}
          className="article-info-box article-tip border-l-2 border-gold"
        >
          {bloque.texto ? <p>{bloque.texto}</p> : null}
          <ul className="mt-2 space-y-1.5">
            {bloque.enlaces.map((link) => (
              <li key={link.href + link.label}>
                <TrackedInternalLink
                  href={resolveInternalHref(link.href)}
                  contentType="article_personal_link"
                  contentId={link.href}
                  className="underline underline-offset-2 hover:text-terracotta"
                >
                  {link.label}
                </TrackedInternalLink>
              </li>
            ))}
          </ul>
        </ArticleCallout>
      );
    }
    // Advertencia sobre el estado de un lugar: cierres, obras o
    // cualquier cosa que convenga comprobar antes de ir. Reutiliza
    // los estilos de `nota`; solo cambia la etiqueta.
    if (bloque.tipo === 'aviso') {
      return (
        <ArticleCallout key={index} label={labels.warning}>
          <p>{bloque.texto}</p>
        </ArticleCallout>
      );
    }
    // Comparativas con datos (precios, opciones). En pantallas
    // estrechas (<640px) cada fila se apila como una tarjeta y cada
    // celda muestra su cabecera (data-label), sin scroll horizontal.
    if (bloque.tipo === 'tabla' && bloque.columnas && bloque.filas) {
      return (
        <div key={index} className="article-table-wrap">
          <table className="article-table">
            {bloque.texto ? <caption>{bloque.texto}</caption> : null}
            <thead>
              <tr>
                {bloque.columnas.map((col, i) => (
                  <th key={i} scope="col">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bloque.filas.map((fila, r) => (
                <tr key={r}>
                  {fila.map((celda, c) =>
                    c === 0 ? (
                      <th key={c} scope="row">{celda}</th>
                    ) : (
                      <td key={c} data-label={bloque.columnas?.[c] ?? ''}>{celda}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    /*
     * Sugerencia dentro del texto, para los free tours. Va deliberadamente
     * sobria —un filete lateral y un enlace, sin botón ni fondo— porque
     * aparece en mitad de la lectura y un banner ahí resta credibilidad
     * al artículo. Enlaza siempre a una sección de la web propia, nunca
     * a un afiliado directo.
     */
    if (bloque.tipo === 'imagen' && bloque.imagen) {
      const caption = bloque.caption || bloque.texto || '';
      return (
        <figure key={index} className="article-figure article-figure-diagram">
          <Image
            src={bloque.imagen}
            alt={caption || labels.imageFallbackAlt}
            width={1800}
            height={1273}
            className="article-figure-diagram-img"
            sizes="(max-width: 768px) 100vw, 700px"
          />
          {caption ? (
            <figcaption className="article-figure-caption">
              {caption}
              {bloque.href && bloque.label ? (
                <>
                  {' '}
                  <a href={bloque.href} target="_blank" rel="noopener noreferrer">
                    {bloque.label}
                  </a>
                </>
              ) : null}
            </figcaption>
          ) : null}
          {/* Fotos de terceros con licencia libre: autor, licencia y enlace al original. */}
          <PhotoAttribution image={bloque.imagen} lang={labels.photoLang} />
        </figure>
      );
    }
    if (bloque.tipo === 'enlace' && bloque.href && bloque.label) {
      return (
        <aside key={index} className="article-inline-cta border-l-2 border-terracotta">
          {bloque.texto ? <p>{bloque.texto}</p> : null}
          <TrackedInternalLink
            href={resolveInternalHref(bloque.href)}
            contentType="article_inline_link"
            contentId={bloque.href}
            className="article-inline-cta-link"
          >
            {bloque.label} →
          </TrackedInternalLink>
        </aside>
      );
    }
    return null;
  };

  return (
    <article className="article-surface min-w-0">
      {/* Lead paragraph - primer párrafo destacado */}
      {hideLead ? null : (
        <p className="article-lead" data-editorial-answer={editorial?.answer ? 'adapted' : undefined}>
          {editorial?.answer ?? originalLead?.texto ?? seoDescription}
        </p>
      )}

      {editorial && <ArticleEssentials rows={editorial.rows} type={editorial.type} title={editorial.title} />}

      {/* Resumen */}
      {!editorial && takeaways.length > 0 && (
        <ArticleCallout
          label={labels.essentials}
          className="article-info-box article-reading border-l-2 border-gold"
          labelClassName="article-box-label uppercase tracking-widest mb-3"
        >
          <ul className="article-list article-list-compact">
            {takeaways.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-terracotta mt-0.5 flex-shrink-0">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ArticleCallout>
      )}

      {/* Cómo llegar / Mejor hora */}
      {(extras?.comoLlegar || extras?.mejorHora) && (
        <div className="article-facts article-reading border-t border-border-soft grid sm:grid-cols-2 gap-6">
          {extras.comoLlegar && (
            <div>
              <h2 id="como-llegar" className="scroll-mt-28">Cómo llegar</h2>
              <p>{extras.comoLlegar}</p>
            </div>
          )}
          {extras.mejorHora && (
            <div>
              <h2 id="mejor-hora" className="scroll-mt-28">Mejor hora para ir</h2>
              <p>{extras.mejorHora}</p>
            </div>
          )}
        </div>
      )}

      {/* Contenido del artículo */}
      <div className="article-content article-reading">
        {bodyBlocks.map((block, index) => (
          <Fragment key={index}>
            {hasContextualBooking && index === contextualIndex && contextualBooking && (
              <ArticleBookingBlock
                {...contextualBooking}
                ctaLabel={(contextualBooking.partner === 'guruwalk' || contextualBooking.preserveContextualCta) ? contextualBooking.ctaLabel : 'Ver disponibilidad y reservar'}
                slot="body"
                disclosure="full"
              />
            )}
            {renderBlock(block, index)}
          </Fragment>
        ))}
      </div>

      {faqs.length > 0 && (
        <>
          <hr className="my-12 border-border-soft" />
          <section className="article-faq article-reading">
            <h3>{labels.faq}</h3>
            <div className="space-y-0">
              {faqs.map((faq, i) => (
                <details key={i} className="group border-t border-border-soft">
                  <summary className="flex items-start justify-between cursor-pointer gap-4">
                    <h4>{faq.q}</h4>
                    <span className="article-faq-icon flex-shrink-0 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <div className="article-faq-answer">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </section>
        </>
      )}
      {afterContent}
      <ArticleBookingRecommendations bookings={finalBookings} />
    </article>
  );
}

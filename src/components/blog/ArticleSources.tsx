import type { ArticleSource } from './article-types';
import { deduplicateArticleSources, formatSourceVerificationDate } from '@/lib/article-sources';
import styles from './ArticleSources.module.css';
import { SPANISH_ARTICLE_LABELS, fillLabel, type ArticleLabels } from './article-labels';

type ArticleSourcesProps = {
  sources: ArticleSource[];
  /** Explicit verification date in YYYY-MM-DD; never inferred from a publication/update. */
  verifiedDate?: string;
  labels?: ArticleLabels;
};

// Una fuente que es también un enlace de afiliado (con ref) se marca como tal.
const AFFILIATE_HOSTS = /(^|\.)(guruwalk|tiqets|getyourguide)\.com$/;
const relFor = (href: string) => {
  try {
    return AFFILIATE_HOSTS.test(new URL(href).hostname) ? 'sponsored noopener noreferrer' : 'noopener noreferrer';
  } catch {
    return 'noopener noreferrer';
  }
};

const SourceList = ({ sources }: { sources: ArticleSource[] }) => (
  <ul>
    {sources.map((source) => (
      <li key={source.href}>
        <a href={source.href} target="_blank" rel={relFor(source.href)}>
          {source.label}
        </a>
      </li>
    ))}
  </ul>
);

export function ArticleSources({ sources, verifiedDate, labels = SPANISH_ARTICLE_LABELS }: ArticleSourcesProps) {
  const uniqueSources = deduplicateArticleSources(sources);
  if (uniqueSources.length === 0) return null;

  const primarySources = uniqueSources.slice(0, 5);
  const otherSources = uniqueSources.slice(5);
  const verificationDate = formatSourceVerificationDate(verifiedDate, labels.dateLocale);

  return (
    <details className={`article-sources article-sources-compact article-reading ${styles.sources}`}>
      <summary>
        <span className={styles.summaryText}>
          <span>{fillLabel(labels.sources, { n: uniqueSources.length })}</span>
          {verificationDate && <time className={styles.reviewDate} dateTime={verifiedDate}>{fillLabel(labels.verifiedOn, { date: verificationDate })}</time>}
        </span>
        <span className="article-sources-icon" aria-hidden="true">+</span>
      </summary>
      <SourceList sources={primarySources} />
      {otherSources.length > 0 && (
        <details className={styles.moreSources}>
          <summary>
            <span>{fillLabel(labels.allSources, { n: uniqueSources.length })}</span>
            <span aria-hidden="true">+</span>
          </summary>
          <SourceList sources={otherSources} />
        </details>
      )}
    </details>
  );
}

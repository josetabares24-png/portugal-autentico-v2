import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleBody } from '@/components/blog/ArticleBody';
import { ArticleEditorialLinks } from '@/components/blog/ArticleEditorialLinks';
import { ArticleFooter } from '@/components/blog/ArticleFooter';
import { ArticleHero } from '@/components/blog/ArticleHero';
import { ArticleRelated } from '@/components/blog/ArticleRelated';
import { ArticleSources } from '@/components/blog/ArticleSources';
import { ArticleToc } from '@/components/blog/ArticleToc';
import { slugify } from '@/components/blog/article-utils';
import { blogPosts } from '@/data/blog-posts';
import { EDITORIAL_DRAFTS } from '@/data/editorial-drafts';

/*
 * Vista previa de borradores con la misma plantilla que /blog/[slug]: cabecera,
 * «Lo esencial», cuerpo, índice, relacionadas, fuentes y autor. Solo se sirve
 * fuera de producción, con noindex/nofollow y fuera del sitemap. La caja de
 * aviso de arriba y la de pendientes de abajo no forman parte del artículo.
 */

const SITE_URL = 'https://estabaenlisboa.com';
const AUTHOR_NAME = 'José Tabares';

type Props = { params: Promise<{ locale: string; slug: string }> };

function getDraft(slug: string) {
  return Object.prototype.hasOwnProperty.call(EDITORIAL_DRAFTS, slug) ? EDITORIAL_DRAFTS[slug] : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const draft = getDraft(slug);
  const article = draft?.article;
  return {
    title: article ? 'Borrador — ' + (article.seoTitle ?? article.titulo) : 'Borrador editorial',
    description: article?.metaDescription ?? article?.descripcion,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    // Sin esto heredaba el canonical de la portada del layout.
    alternates: { canonical: `${SITE_URL}/borradores/${slug}` },
  };
}

export default async function EditorialDraft({ params }: Props) {
  const { slug } = await params;
  const draft = getDraft(slug);
  if (process.env.VERCEL_ENV === 'production' || !draft) notFound();

  const { article, essentials, pendiente } = draft;
  const headings = article.contenido
    .filter((block) => block.tipo === 'subtitulo' && block.texto)
    .map((block) => ({ title: block.texto as string, id: slugify(block.texto as string) }));

  // Mismo criterio que el blog: relacionadas desde los enlaces declarados,
  // completadas con artículos publicados de la misma categoría.
  const linkedIds = (article.links ?? []).flatMap((link) => {
    const match = link.href.match(/^\/blog\/([^/#?]+)/);
    return match ? [match[1]] : [];
  });
  const relatedPosts = [...linkedIds, ...blogPosts.filter((post) => post.categoria === article.categoria).map((post) => post.id)]
    .filter((id, index, ids) => id !== slug && ids.indexOf(id) === index)
    .flatMap((id) => blogPosts.filter((post) => post.id === id))
    .slice(0, 3);
  const rendered = new Set([
    ...relatedPosts.map((post) => `/blog/${post.id}`),
    ...article.contenido.flatMap((block) => (block.tipo === 'enlace' && block.href ? [block.href] : [])),
  ]);
  const editorialLinks = (article.links ?? []).filter((link) => !rendered.has(link.href));

  return (
    <main id="main-content" className="article-page bg-background-light article-v2">
      <div className="max-w-6xl mx-auto px-4 pt-4">
        <aside className="rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950" data-draft-notice>
          <p className="font-semibold">Vista previa editorial · No publicar</p>
          <p className="mt-1">Fuentes consultadas el 5 de diciembre de 2026. Fuera del sitemap y con noindex. URL propuesta: /blog/{slug}</p>
          <nav className="mt-2 flex flex-wrap gap-x-4 gap-y-1" aria-label="Borradores">
            {Object.entries(EDITORIAL_DRAFTS).map(([id, entry]) => (
              <a key={id} href={'/borradores/' + id} className="underline" aria-current={id === slug ? 'page' : undefined}>
                {id === slug ? 'Este borrador' : entry.article.seoTitle ?? entry.article.titulo}
              </a>
            ))}
          </nav>
        </aside>
      </div>

      <ArticleHero
        article={article}
        authorName={AUTHOR_NAME}
        heroImage={article.imagen || null}
        heroImageAlt={article.imageAlt}
        isEditorialV2
        editorialPilot
      />

      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-[1fr,320px] gap-10">
          <ArticleBody
            article={article}
            faqs={[]}
            isEditorialV2
            photos={draft.fotos ?? {}}
            seoDescription={article.metaDescription ?? article.descripcion}
            takeaways={[]}
            editorial={essentials}
          />
          <ArticleToc headings={headings} />
        </div>

        <ArticleRelated posts={relatedPosts} />
        <ArticleEditorialLinks links={editorialLinks} />

        <div className="article-compact-ending max-w-2xl mx-auto mt-10">
          <ArticleFooter
            authorName={AUTHOR_NAME}
            beforeAuthor={article.fuentes?.length ? <ArticleSources sources={article.fuentes} verifiedDate={article.dateModified} /> : null}
          />
        </div>

        <aside className="max-w-2xl mx-auto mt-10 rounded-md border border-slate-300 bg-slate-50 p-5 text-sm leading-relaxed text-slate-800" data-draft-checks>
          <h2 className="mb-2 font-semibold">Pendiente antes de publicar (no forma parte del artículo)</h2>
          <ul className="list-disc space-y-1 pl-5">
            {pendiente.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </aside>
      </div>
    </main>
  );
}

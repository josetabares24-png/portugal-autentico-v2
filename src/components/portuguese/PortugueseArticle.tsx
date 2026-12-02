import Link from "next/link";
import Image from "next/image";
import articles from "@/data/portuguese-pilot-articles.json";
import { getPhotoCredit } from "@/data/photo-credits";
import { portuguesePilotRoutes } from "@/lib/language-alternates";
import PortugueseContents from "./PortugueseContents";

/*
 * Guia do piloto em português do Brasil. Mesma composição das guias em
 * inglês (resposta, o essencial, seções e fontes), sem blocos de reserva:
 * o piloto mede primeiro se há procura neste idioma.
 */

type Article = (typeof articles)[number];
const SITE = "https://estabaenlisboa.com";
const portugueseDate = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** "2026-12-02" → "2 de dezembro de 2026". */
function formatPortugueseDate(iso: string) {
  return portugueseDate.format(new Date(`${iso}T00:00:00Z`));
}

function Essentials({ article }: { article: Article }) {
  return (
    <section
      id="o-essencial"
      aria-labelledby="o-essencial-titulo"
      className="mb-8 scroll-mt-24 border-y border-border-soft py-5"
    >
      <h2
        id="o-essencial-titulo"
        className="mb-4 font-display text-2xl font-semibold not-italic"
      >
        O essencial
      </h2>
      <dl>
        {article.essentials.map(([label, value]) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] gap-4 border-t border-border-soft py-3 text-sm leading-relaxed first:border-0"
          >
            <dt className="font-semibold">{label}</dt>
            <dd className="min-w-0 break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function PortugueseArticle({ article }: { article: Article }) {
  const path = `/pt-br/${article.slug}`;
  const url = SITE + path;
  const equivalent = portuguesePilotRoutes.find((r) => r.path === path)!;
  const credit = getPhotoCredit(article.image);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: SITE + article.image,
    url,
    mainEntityOfPage: url,
    inLanguage: "pt-BR",
    dateModified: article.reviewed,
    author: {
      "@type": "Person",
      "@id": SITE + "/sobre-nosotros#jose-tabares",
      name: "José Tabares",
      url: SITE + "/sobre-nosotros",
    },
    publisher: {
      "@type": "Organization",
      "@id": SITE + "/#organization",
      name: "Estaba en Lisboa",
    },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Guias em português", item: SITE + "/pt-br" },
      { "@type": "ListItem", position: 2, name: article.title, item: url },
    ],
  };
  return (
    <main id="main-content" className="bg-cream text-night">
      <article>
        <header className="mx-auto max-w-6xl px-6 pb-8 pt-8 [font-family:var(--font-article)] md:pt-12">
          <nav
            aria-label="Trilha de navegação"
            className="flex flex-wrap items-center gap-3 text-xs text-text-secondary"
          >
            <Link href="/pt-br" className="inline-flex min-h-11 items-center underline">
              Guias em português
            </Link>
            <span aria-hidden="true">/</span>
            <span>{article.category}</span>
            <Link
              href={equivalent.es}
              hrefLang="es"
              lang="es"
              className="ml-auto inline-flex min-h-11 items-center underline"
            >
              Leer en español
            </Link>
          </nav>
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
                {article.category}
              </p>
              <h1 className="mt-3 font-display text-[2rem] font-semibold not-italic leading-[1.12] sm:text-4xl xl:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-night md:text-lg">
                {article.answer}
              </p>
              <p className="mt-5 text-xs leading-relaxed text-text-secondary">
                Por{" "}
                <Link href="/sobre-nosotros" className="underline">
                  José Tabares
                </Link>{" "}
                · Edição em português de{" "}
                <time dateTime={article.reviewed}>{formatPortugueseDate(article.reviewed)}</time>
              </p>
              <nav aria-label="Atalhos do guia" className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
                <a
                  href="#o-essencial"
                  className="inline-flex min-h-11 items-center gap-2 border-b border-border-soft"
                >
                  O essencial <span aria-hidden="true">↓</span>
                </a>
              </nav>
            </div>
            <figure className="lg:pt-1">
              <div className="relative aspect-[2/1] overflow-hidden sm:aspect-[16/10] lg:aspect-[4/3]">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width:1024px) 100vw, 520px"
                  priority
                  className="object-cover"
                />
              </div>
              {credit ? (
                <figcaption className="mt-2 text-xs leading-relaxed text-text-secondary">
                  Foto: {credit.author} /{" "}
                  <Link className="underline" href={credit.sourceUrl}>
                    Wikimedia Commons
                  </Link>
                  ,{" "}
                  <Link className="underline" href={credit.licenseUrl || credit.sourceUrl}>
                    {credit.license}
                  </Link>
                  . Usada neste recorte.
                </figcaption>
              ) : "caption" in article && article.caption ? (
                <figcaption className="mt-2 text-xs text-text-secondary">{article.caption}</figcaption>
              ) : null}
            </figure>
          </div>
        </header>
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-12 lg:grid-cols-[minmax(0,740px)_1fr] lg:gap-16">
          <aside className="min-w-0 lg:col-start-2 lg:row-start-1">
            <PortugueseContents sections={article.sections} />
          </aside>
          <div className="min-w-0 [font-family:var(--font-article)] lg:col-start-1 lg:row-start-1">
            <Essentials article={article} />
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-t border-border-soft py-7"
              >
                <h2 className="mb-4 font-display text-2xl font-semibold not-italic leading-tight md:text-3xl">
                  {section.title}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="mb-4 text-base leading-[1.85] text-night">
                    {p}
                  </p>
                ))}
                {"rows" in section && section.rows ? (
                  <dl className="my-5 border-y border-border-soft">
                    {section.rows.map(([label, value]) => (
                      <div
                        key={label}
                        className="grid gap-1 border-b border-border-soft py-3 text-sm last:border-0 sm:grid-cols-2 sm:gap-5"
                      >
                        <dt className="font-semibold">{label}</dt>
                        <dd className="leading-relaxed text-text-secondary">{value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {"links" in section && section.links ? (
                  <ul className="space-y-2">
                    {section.links.map(([label, href]) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="inline-flex min-h-11 items-center text-sm font-semibold text-terracotta underline underline-offset-4"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            <details className="mt-6 border-y border-border-soft py-5">
              <summary className="min-h-11 cursor-pointer text-sm font-semibold">
                Dados conferidos · {formatPortugueseDate(article.checked)}
              </summary>
              <ul className="mt-3 space-y-3 text-sm">
                {article.sources.map(([label, href]) => (
                  <li key={href}>
                    <Link className="underline underline-offset-4" href={href}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                Preços, horários e regras de acesso podem mudar. Siga o aviso
                oficial para a data da sua visita. As fontes oficiais estão em
                inglês ou português de Portugal.
              </p>
            </details>
          </div>
        </div>
      </article>
      <section className="mx-auto max-w-6xl border-t border-border-soft px-6 py-10">
        <h2 className="mb-4 font-display text-2xl font-semibold not-italic">
          Planeje a próxima parte da viagem
        </h2>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {portuguesePilotRoutes
            .slice(1)
            .filter((r) => r.path !== path)
            .map((r) => (
              <Link
                key={r.path}
                href={r.path}
                className="flex min-h-14 items-center justify-between border-b border-border-soft py-3 text-sm font-semibold"
              >
                {r.label}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </main>
  );
}

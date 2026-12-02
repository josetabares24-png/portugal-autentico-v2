import type { Metadata } from "next";
import { notFound } from "next/navigation";
import articles from "@/data/portuguese-pilot-articles.json";
import { languageAlternates } from "@/lib/language-alternates";
import EditionArticle, { type EditionArticleData } from "@/components/editions/EditionArticle";
import { PORTUGUESE_EDITION } from "@/lib/editions";
import { portugueseGuideBooking } from "@/components/editions/guide-bookings";
import { PORTUGUESE_TOURS_CAMPAIGN, guruwalkAffiliateUrl } from "@/lib/edition-bookings";

export const dynamicParams = false;
const BRAND_SUFFIX = " | Estaba en Lisboa";
const MAX_TITLE_LENGTH = 60;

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
  const path = `/pt-br/${slug}`;
  // Mesma regra do blog em espanhol: se a marca passa de 60 caracteres, o
  // título sai sem ela para o Google não cortar o final.
  return {
    title: `${article.title}${BRAND_SUFFIX}`.length > MAX_TITLE_LENGTH ? { absolute: article.title } : article.title,
    description: article.description,
    alternates: {
      canonical: "https://estabaenlisboa.com" + path,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "article",
      locale: "pt_BR",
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

export default async function PortugueseGuide({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const data = article as EditionArticleData;
  // GuruWalk as a source keeps the referral, as on the English tours page.
  const withSourceRef: EditionArticleData = {
    ...data,
    sources: data.sources.map(([label, href]) =>
      /(^|\.)guruwalk\.com$/.test(new URL(href).hostname)
        ? [label, guruwalkAffiliateUrl(href, PORTUGUESE_TOURS_CAMPAIGN, "sources") ?? href]
        : [label, href],
    ),
  };
  return (
    <EditionArticle
      edition={PORTUGUESE_EDITION}
      article={withSourceRef}
      reviewed={article.reviewed}
      checked={article.checked}
      afterContent={portugueseGuideBooking(slug)}
    />
  );
}

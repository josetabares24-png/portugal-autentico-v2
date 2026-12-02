import type { Metadata } from "next";
import DocumentShell from "@/components/DocumentShell";
import CookieBanner from "@/components/CookieBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PORTUGUESE_EDITION as EDITION } from "@/lib/editions";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://estabaenlisboa.com"),
  title: {
    default: "Guias de Lisboa | Estaba en Lisboa",
    template: "%s | Estaba en Lisboa",
  },
  description:
    "Guias práticos de Lisboa por José Tabares: transporte, roteiros, ingressos com horário e decisões antes da viagem.",
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://estabaenlisboa.com/pt-br#website",
  name: "Estaba en Lisboa",
  url: "https://estabaenlisboa.com/pt-br",
  inLanguage: "pt-BR",
  publisher: {
    "@type": "Organization",
    "@id": "https://estabaenlisboa.com/#organization",
    name: "Estaba en Lisboa",
    url: "https://estabaenlisboa.com",
  },
};

export default function PortugueseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DocumentShell
      language="pt-BR"
      schema={
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
        />
      }
    >
      <Navbar
        links={EDITION.nav.links}
        homeHref={EDITION.base}
        homeLabel={EDITION.nav.homeLabel}
        cta={EDITION.nav.cta}
        labels={EDITION.nav.labels}
        languageSwitch={{ label: EDITION.nav.spanish, hrefLang: "es", routes: EDITION.routes, fallback: "/" }}
      />
      {children}
      <Footer
        homeHref={EDITION.base}
        homeLabel={EDITION.footer.homeLabel}
        description={EDITION.footer.description}
        planTitle={EDITION.footer.planTitle}
        planLinks={EDITION.footer.planLinks}
        siteTitle={EDITION.footer.siteTitle}
        siteLinks={EDITION.footer.siteLinks}
        legalTitle={EDITION.footer.legalTitle}
        legalLinks={EDITION.footer.legalLinks}
        language="pt-BR"
        note={EDITION.footer.note}
      />
      <CookieBanner language="pt-BR" />
      <GoogleAnalytics />
    </DocumentShell>
  );
}

import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import articles from "@/data/portuguese-pilot-articles.json";
import { languageAlternates } from "@/lib/language-alternates";

export const metadata: Metadata = {
  title: {
    absolute: "Lisboa: transporte, roteiro e ingressos | Estaba en Lisboa",
  },
  description:
    "Planeje Lisboa com guias práticos de José Tabares: chegada do aeroporto, metrô e cartão Navegante, roteiro de três dias e ingressos do Palácio da Pena.",
  alternates: {
    canonical: "https://estabaenlisboa.com/pt-br",
    languages: languageAlternates("/pt-br"),
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://estabaenlisboa.com/pt-br",
    title: "Lisboa, com tempo para aproveitar",
    description: "Transporte, roteiros e decisões de reserva, explicados de Lisboa.",
    images: [
      {
        url: "/images/lisboa-originales/alfama-lisboa-tejados-rio-tejo.jpg",
        alt: "Telhados de Alfama acima do rio Tejo",
      },
    ],
  },
};

const homeGuideTitles: Record<string, string> = {
  "aeroporto-de-lisboa-ao-centro": "Do aeroporto até a hospedagem",
  "metro-de-lisboa": "Passagens e linhas do metrô",
  "cartao-navegante-lisboa": "Cartão Navegante: o que carregar",
  "lisboa-em-3-dias": "Três dias, organizados por bairro",
  "palacio-da-pena-ingressos": "Palácio da Pena: qual ingresso comprar",
};

export default function PortugueseHome() {
  return (
    <main id="main-content" className="bg-cream text-night">
      <section className="mx-auto grid max-w-7xl gap-7 px-6 py-8 md:grid-cols-2 md:items-center md:gap-14 md:px-8 md:py-14">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
            Estaba en Lisboa · Guias em português
          </p>
          <h1 className="max-w-xl font-display text-[2.35rem] font-semibold not-italic leading-[1.08] sm:text-5xl lg:text-6xl">
            A Lisboa que eu mostro aos amigos que vêm me visitar.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed md:text-lg text-text-secondary">
            Ajuda prática com transporte, lugares para visitar e um roteiro que
            deixa tempo para aproveitar Lisboa. Escrito por José Tabares, que
            mora na cidade.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="#comece-a-planejar"
              className="inline-flex min-h-12 items-center gap-3 border-b-2 border-terracotta text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Ver os guias <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
        <div className="relative aspect-[2/1] overflow-hidden sm:aspect-[4/3] md:aspect-[5/4]">
          <Image
            src="/images/lisboa-originales/alfama-lisboa-tejados-rio-tejo.jpg"
            alt="Telhados de Alfama e o rio Tejo em Lisboa"
            fill
            priority
            sizes="(max-width:768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>
      <section id="comece-a-planejar" className="scroll-mt-20 border-y border-border-soft bg-white/35">
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
            Antes de chegar
          </p>
          <h2 className="max-w-xl font-display text-3xl font-semibold not-italic leading-tight md:text-4xl">
            Cinco decisões que facilitam a viagem.
          </h2>
          <div className="mt-7">
            {articles.map((a, i) => (
              <Link
                key={a.slug}
                href={"/pt-br/" + a.slug}
                className="group grid grid-cols-[24px_minmax(0,1fr)_16px] gap-3 border-t border-border-soft py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:grid-cols-[32px_minmax(0,1fr)_24px] sm:gap-5"
              >
                <span className="pt-1 text-xs font-semibold text-text-secondary">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold not-italic leading-tight transition-colors group-hover:text-terracotta sm:text-2xl">
                    {homeGuideTitles[a.slug] ?? a.title}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-secondary">{a.description}</p>
                </div>
                <span aria-hidden="true" className="self-center text-terracotta">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-2 md:gap-16 md:py-14">
        <h2 className="max-w-md font-display text-3xl font-semibold not-italic leading-tight">
          Um bom ponto de partida, com espaço para mudar de planos.
        </h2>
        <div className="space-y-4 leading-relaxed text-text-secondary">
          <p>
            Agrupe lugares próximos, confira a caminhada final desde a estação e
            reserve só as visitas que você quer de verdade. As ladeiras de
            Lisboa e a subida a Sintra pesam mais que uma lista longa.
          </p>
          <p>
            Estes guias separam a informação oficial das recomendações. Preços
            e regras de acesso têm fonte e data de conferência. Por enquanto, a
            edição em português tem cinco guias; o resto do site está em
            espanhol, e parte dele em inglês.
          </p>
          <Link href="/sobre-nosotros" className="inline-flex min-h-11 items-center text-sm font-semibold text-terracotta underline">
            Conheça o José e a linha editorial (em espanhol)
          </Link>
        </div>
      </section>
    </main>
  );
}

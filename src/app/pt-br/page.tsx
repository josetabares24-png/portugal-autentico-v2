import type { Metadata } from "next";
import { languageAlternates } from "@/lib/language-alternates";
import EditionHome, { type EditionHomeContent } from "@/components/editions/EditionHome";
import { PORTUGUESE_EDITION } from "@/lib/editions";
import homeStyles from "@/components/home/GrokHome.module.css";
import EditionVisitChoices, { type EditionVisit } from "@/components/editions/EditionVisitChoices";
import { GURUWALK_PT_BR_LISBON, PORTUGUESE_TOURS_CAMPAIGN, guruwalkAffiliateUrl } from "@/lib/edition-bookings";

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

const content: EditionHomeContent = {
  script: "Guias, roteiros e transporte",
  heroAlt: "Telhados de Alfama e o rio Tejo em Lisboa",
  title: (
    <>
      Tudo para planejar sua viagem a <span className={homeStyles.city}>Lisboa</span>
    </>
  ),
  text: "Guias claros, roteiros e dicas de quem mora na cidade. Confira as opções antes de reservar.",
  quickLinksLabel: "Guias mais procurados",
  quickLinks: [
    { href: "/pt-br/lisboa-em-3-dias", label: "Lisboa em 3 dias" },
    { href: "/pt-br/palacio-da-pena-ingressos", label: "Palácio da Pena" },
    { href: "/pt-br/metro-de-lisboa", label: "Metrô" },
    { href: "/pt-br/cartao-navegante-lisboa", label: "Navegante" },
  ],
  categoriesLabel: "Explore Lisboa por tema",
  categories: [
    { href: "/pt-br/aeroporto-de-lisboa-ao-centro", label: "Chegada", subtitle: "Do aeroporto" },
    { href: "/pt-br/metro-de-lisboa", label: "Metrô", subtitle: "Linhas e passagens" },
    { href: "/pt-br/cartao-navegante-lisboa", label: "Navegante", subtitle: "Qual cartão" },
    { href: "/pt-br/lisboa-em-3-dias", label: "Três dias", subtitle: "Primeiro roteiro" },
    { href: "/pt-br/palacio-da-pena-ingressos", label: "Sintra", subtitle: "Palácio da Pena" },
  ],
  guidesScript: "Guias",
  guidesTitle: "Guias para planejar a viagem",
  guidesLead: "Primeiro as respostas práticas, com fontes oficiais para o que muda.",
  readLink: "Ler o guia",
  trustLabel: "Como preparamos as recomendações",
  trust: [
    { title: "Preços com data", text: "Só mostramos valores conferidos. Se não, mandamos você à fonte." },
    { title: "Links de afiliado avisados", text: "Algumas reservas são links de afiliado. Avisamos antes de você reservar." },
    { title: "Revisado antes de publicar", text: "Atualizamos as dicas quando algo muda; confira os detalhes em cada guia." },
  ],
  aboutText: "Estes guias são escritos e revisados em Lisboa por José Tabares. Por enquanto, a edição em português tem cinco guias; o resto do site está em espanhol.",
  aboutLink: "Conheça o José (em espanhol)",
};

const visits: EditionVisit[] = [
  {
    id: "free-tours",
    placement: "home-free-tours",
    affiliate: {
      href: guruwalkAffiliateUrl(GURUWALK_PT_BR_LISBON, PORTUGUESE_TOURS_CAMPAIGN, "home"),
      partner: "guruwalk",
      campaign: PORTUGUESE_TOURS_CAMPAIGN,
      content: "guruwalk-pt-br",
    },
    photo: "/images/lisboa-originales/rua-augusta-arco-lisboa.webp",
    alt: "Rua Augusta e o arco no centro de Lisboa",
    badge: "A pé",
    kicker: "Passeio a pé",
    title: "Free tours em português",
    text: "O GuruWalk reúne passeios a pé em português do Brasil pelo centro, Alfama e mirantes. Você reserva sem pagar antes e dá uma gorjeta ao guia no fim.",
    note: "Gorjeta no fim",
    cta: "Ver passeios",
  },
  {
    id: "pena",
    href: "/pt-br/palacio-da-pena-ingressos",
    placement: "home-pena",
    photo: "/images/commons/sintra-palacio-pena-wikimedia.webp",
    alt: "As torres amarela e vermelha do Palácio da Pena, em Sintra",
    badge: "Dia inteiro",
    kicker: "Um dia em Sintra",
    title: "Escolha sua visita à Pena",
    text: "Palácio por dentro ou só o parque? Compare a entrada, as condições de alteração e a subida desde a vila antes de escolher o ingresso.",
    note: "Horário marcado",
    cta: "Comparar ingressos",
  },
  {
    id: "three-days",
    href: "/pt-br/lisboa-em-3-dias",
    placement: "home-3-dias",
    photo: "/images/lisboa-originales/alfama-rua-da-adica-lisboa.jpg",
    alt: "Uma rua de Alfama, em Lisboa",
    badge: "Roteiro",
    kicker: "Primeira visita",
    title: "Três dias, bairro por bairro",
    text: "Baixa e Chiado, Alfama e o castelo, depois Belém, com uma escolha clara sobre incluir Sintra.",
    note: "Guia grátis",
    cta: "Ver o roteiro",
  },
];

export default function PortugueseHome() {
  return (
    <EditionHome
      edition={PORTUGUESE_EDITION}
      content={content}
      visits={
        <EditionVisitChoices
          edition={PORTUGUESE_EDITION}
          script="Passeios e ingressos"
          title="Visitas para planejar antes"
          lead="A reserva é feita com o fornecedor indicado. Alguns links de reserva são de afiliado."
          unavailableText="Os links de reserva estão indisponíveis no momento."
          newTabText="link de afiliado, abre em outra aba"
          visits={visits}
        />
      }
    />
  );
}

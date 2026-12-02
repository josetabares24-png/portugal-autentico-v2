import englishRoutes from '@/data/english-pilot-routes.json';
import portugueseRoutes from '@/data/portuguese-pilot-routes.json';
import englishArticles from '@/data/english-pilot-articles.json';
import portugueseArticles from '@/data/portuguese-pilot-articles.json';
import { ENGLISH_ARTICLE_LABELS, PORTUGUESE_ARTICLE_LABELS, type ArticleLabels } from '@/components/blog/article-labels';

/**
 * Ediciones en otros idiomas con el mismo diseño que la web en español
 * (cabecera, pie, plantilla de artículo). Solo cambian textos y enlaces.
 */
type Link = { href: string; label: string };
export type Edition = {
  lang: 'en' | 'pt-BR';
  base: string;
  ogLocale: string;
  labels: ArticleLabels;
  routes: readonly { path: string; es: string; label: string }[];
  articles: readonly { slug: string; title: string; category: string; image: string; imageAlt: string; description: string }[];
  nav: {
    links: readonly Link[];
    cta: Link;
    homeLabel: string;
    labels: { nav: string; openMenu: string; closeMenu: string };
  };
  footer: {
    homeLabel: string;
    description: string;
    planTitle: string;
    planLinks: readonly Link[];
    siteTitle: string;
    siteLinks: readonly Link[];
    legalTitle: string;
    legalLinks: readonly Link[];
    note: { id: string; title: string; text: string };
  };
  guidesLabel: string;
  related: { title: string; all: string };
};

export const ENGLISH_EDITION: Edition = {
  lang: 'en',
  base: '/en',
  ogLocale: 'en_GB',
  labels: ENGLISH_ARTICLE_LABELS,
  routes: englishRoutes,
  articles: englishArticles,
  nav: {
    links: [
      { href: '/en', label: 'Guides' },
      { href: '/en/lisbon-airport-to-city-centre', label: 'Arriving' },
      { href: '/en/getting-around-lisbon', label: 'Getting around' },
      { href: '/en/lisbon-3-day-itinerary', label: 'Three days' },
      { href: '/en/pena-palace-tickets', label: 'Pena Palace' },
    ],
    cta: { href: '/en/lisbon-free-walking-tours', label: 'Walking tours' },
    homeLabel: 'Estaba en Lisboa — English guides',
    labels: { nav: 'Main navigation', openMenu: 'Open the menu', closeMenu: 'Close the menu' },
  },
  footer: {
    homeLabel: 'Estaba en Lisboa — English guides',
    description: 'Lisbon guides by José Tabares, who lives in the city. Practical decisions first, with official sources for changing information.',
    planTitle: 'Plan',
    planLinks: [
      { href: '/en/getting-around-lisbon', label: 'Getting around Lisbon' },
      { href: '/en/lisbon-navegante-card', label: 'Navegante card' },
      { href: '/en/paying-in-portugal', label: 'Paying in Portugal' },
      { href: '/en/lisbon-3-day-itinerary', label: 'Three days in Lisbon' },
    ],
    siteTitle: 'The site',
    siteLinks: [
      { href: '/en', label: 'English guides' },
      { href: '/', label: 'Spanish edition' },
      { href: '/sobre-nosotros', label: 'About José (in Spanish)' },
    ],
    legalTitle: 'Legal information',
    legalLinks: [
      { href: '/politica-privacidad', label: 'Privacy (Spanish)' },
      { href: '/politica-cookies', label: 'Cookies (Spanish)' },
      { href: '/aviso-legal', label: 'Legal notice (Spanish)' },
    ],
    note: {
      id: 'affiliate-policy',
      title: 'About booking links',
      text: 'Some links are affiliate links. If you book through them, this publication may receive a commission. The provider handles your reservation, prices, changes and cancellation terms.',
    },
  },
  guidesLabel: 'English guides',
  related: { title: 'Related guides', all: 'All English guides' },
};

export const PORTUGUESE_EDITION: Edition = {
  lang: 'pt-BR',
  base: '/pt-br',
  ogLocale: 'pt_BR',
  labels: PORTUGUESE_ARTICLE_LABELS,
  routes: portugueseRoutes,
  articles: portugueseArticles,
  nav: {
    links: [
      { href: '/pt-br', label: 'Guias' },
      { href: '/pt-br/aeroporto-de-lisboa-ao-centro', label: 'Chegada' },
      { href: '/pt-br/como-se-locomover-em-lisboa', label: 'Transporte' },
      { href: '/pt-br/lisboa-em-3-dias', label: 'Três dias' },
      { href: '/pt-br/palacio-da-pena-ingressos', label: 'Palácio da Pena' },
    ],
    cta: { href: '/pt-br/free-tours-em-lisboa', label: 'Free tours' },
    homeLabel: 'Estaba en Lisboa — guias em português',
    labels: { nav: 'Navegação principal', openMenu: 'Abrir o menu', closeMenu: 'Fechar o menu' },
  },
  footer: {
    homeLabel: 'Estaba en Lisboa — guias em português',
    description: 'Guias de Lisboa por José Tabares, que mora na cidade. Primeiro as decisões práticas, com fontes oficiais para o que muda.',
    planTitle: 'Planejar',
    planLinks: [
      { href: '/pt-br/aeroporto-de-lisboa-ao-centro', label: 'Do aeroporto ao centro' },
      { href: '/pt-br/metro-de-lisboa', label: 'Metrô de Lisboa' },
      { href: '/pt-br/cartao-navegante-lisboa', label: 'Cartão Navegante' },
      { href: '/pt-br/como-pagar-em-portugal', label: 'Como pagar em Portugal' },
      { href: '/pt-br/lisboa-em-3-dias', label: 'Lisboa em 3 dias' },
    ],
    siteTitle: 'O site',
    siteLinks: [
      { href: '/pt-br', label: 'Guias em português' },
      { href: '/', label: 'Edição em espanhol' },
      { href: '/sobre-nosotros', label: 'Sobre o José (em espanhol)' },
    ],
    legalTitle: 'Informações legais',
    legalLinks: [
      { href: '/politica-privacidad', label: 'Privacidade (em espanhol)' },
      { href: '/politica-cookies', label: 'Cookies (em espanhol)' },
      { href: '/aviso-legal', label: 'Aviso legal (em espanhol)' },
    ],
    note: {
      id: 'links-de-reserva',
      title: 'Sobre os links de reserva',
      text: 'Alguns links de reserva são de afiliado. Se você reservar por eles, esta publicação pode receber uma comissão, sem custo extra para você. O fornecedor cuida da reserva, dos preços, das alterações e do cancelamento.',
    },
  },
  guidesLabel: 'Guias em português',
  related: { title: 'Guias relacionados', all: 'Todos os guias' },
};

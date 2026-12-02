/**
 * Textos fijos de la plantilla de artículo. Las páginas españolas usan los
 * valores por defecto; las ediciones en inglés y portugués de Brasil pasan
 * los suyos para tener el mismo diseño sin duplicar componentes.
 * `{n}` y `{date}` se sustituyen en el componente.
 */
export type ArticleLabels = {
  home: string;
  homeHref: string;
  readingTime: string;
  by: string;
  essentials: string;
  tip: string;
  note: string;
  warning: string;
  faq: string;
  imageFallbackAlt: string;
  toc: string;
  tocNav: string;
  sources: string;
  verifiedOn: string;
  allSources: string;
  dateLocale: string;
  writtenBy: string;
  authorBio: string;
  aboutAuthor: string;
  photoCredits: string;
  photo: string;
  photoLang: 'es' | 'en' | 'pt-BR';
};

export const SPANISH_ARTICLE_LABELS: ArticleLabels = {
  home: 'Inicio',
  homeHref: '/',
  readingTime: '{n} min lectura',
  by: 'Por',
  essentials: 'Lo esencial',
  tip: 'Tip local',
  note: 'Dato verificado',
  warning: 'Antes de ir',
  faq: 'Preguntas frecuentes',
  imageFallbackAlt: 'Imagen del artículo',
  toc: 'En este artículo',
  tocNav: 'Índice del artículo',
  sources: 'Datos verificados ({n})',
  verifiedOn: 'Verificado el {date}',
  allSources: 'Ver todas las fuentes ({n})',
  dateLocale: 'es-ES',
  writtenBy: 'Escrito por',
  authorBio: 'Vivo en Lisboa y escribo estas guías combinando experiencia propia con investigación y fuentes oficiales.',
  aboutAuthor: 'Más sobre mí',
  photoCredits: 'Créditos de la foto',
  photo: 'Foto',
  photoLang: 'es',
};

export const ENGLISH_ARTICLE_LABELS: ArticleLabels = {
  home: 'Home',
  homeHref: '/en',
  readingTime: '{n} min read',
  by: 'By',
  essentials: 'The essentials',
  tip: 'Local tip',
  note: 'Checked fact',
  warning: 'Before you go',
  faq: 'Frequently asked questions',
  imageFallbackAlt: 'Article image',
  toc: 'In this guide',
  tocNav: 'Guide contents',
  sources: 'Facts checked ({n})',
  verifiedOn: 'Checked on {date}',
  allSources: 'See all sources ({n})',
  dateLocale: 'en-GB',
  writtenBy: 'Written by',
  authorBio: 'I live in Lisbon and write these guides from my own experience, research and official sources.',
  aboutAuthor: 'About me (in Spanish)',
  photoCredits: 'Photo credits',
  photo: 'Photo',
  photoLang: 'en',
};

export const PORTUGUESE_ARTICLE_LABELS: ArticleLabels = {
  home: 'Início',
  homeHref: '/pt-br',
  readingTime: '{n} min de leitura',
  by: 'Por',
  essentials: 'O essencial',
  tip: 'Dica local',
  note: 'Dado conferido',
  warning: 'Antes de ir',
  faq: 'Perguntas frequentes',
  imageFallbackAlt: 'Imagem do guia',
  toc: 'Neste guia',
  tocNav: 'Índice do guia',
  sources: 'Dados conferidos ({n})',
  verifiedOn: 'Conferido em {date}',
  allSources: 'Ver todas as fontes ({n})',
  dateLocale: 'pt-BR',
  writtenBy: 'Escrito por',
  authorBio: 'Moro em Lisboa e escrevo estes guias com a minha experiência, pesquisa e fontes oficiais.',
  aboutAuthor: 'Sobre mim (em espanhol)',
  photoCredits: 'Créditos da foto',
  photo: 'Foto',
  photoLang: 'pt-BR',
};

export function fillLabel(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

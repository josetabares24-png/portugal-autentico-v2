import englishRoutes from '@/data/english-pilot-routes.json';
import portugueseRoutes from '@/data/portuguese-pilot-routes.json';

/**
 * Idiomas del selector de la cabecera. Cada enlace lleva a la misma página
 * en el otro idioma si existe en el registro de equivalencias; si no, a la
 * portada de ese idioma (y el menú lo dice).
 */
export type SiteLanguage = 'es' | 'en' | 'pt-BR';

export const SITE_LANGUAGES: readonly {
  code: SiteLanguage;
  short: string;
  name: string;
  home: string;
  /** Texto bajo el nombre cuando no hay versión de la página actual. */
  homeNote: string;
  /** Nombre accesible del botón cuando la página está en este idioma. */
  switchLabel: string;
}[] = [
  { code: 'es', short: 'ES', name: 'Español', home: '/', homeNote: 'Web en español', switchLabel: 'Cambiar idioma' },
  { code: 'en', short: 'EN', name: 'English', home: '/en', homeNote: 'English guides', switchLabel: 'Change language' },
  { code: 'pt-BR', short: 'PT', name: 'Português (Brasil)', home: '/pt-br', homeNote: 'Guias em português', switchLabel: 'Mudar idioma' },
];

const REGISTRY: Record<Exclude<SiteLanguage, 'es'>, readonly { path: string; es: string }[]> = {
  en: englishRoutes,
  'pt-BR': portugueseRoutes,
};

export function languageLinks(pathname: string, current: SiteLanguage) {
  const path = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  const spanish = current === 'es' ? path : REGISTRY[current].find((route) => route.path === path)?.es;
  return SITE_LANGUAGES.map((language) => {
    let href: string | undefined;
    if (language.code === current) href = path;
    else if (language.code === 'es') href = spanish;
    else if (spanish) href = REGISTRY[language.code].find((route) => route.es === spanish)?.path;
    return { ...language, href: href ?? language.home, samePage: Boolean(href) };
  });
}

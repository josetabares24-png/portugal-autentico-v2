import englishRoutes from '@/data/english-pilot-routes.json';
import portugueseRoutes from '@/data/portuguese-pilot-routes.json';

const SITE = 'https://estabaenlisboa.com';

type LanguageRoute = { path: string; es: string; label: string; nav?: boolean };

/**
 * Only completed, explicitly reviewed counterparts enter these registries.
 * Every registry is keyed by the Spanish path, so a page in any language can
 * list all of its translations (reciprocal hreflang).
 */
const REGISTRIES: ReadonlyArray<readonly [string, readonly LanguageRoute[]]> = [
  ['en', englishRoutes],
  ['pt-BR', portugueseRoutes],
];

function spanishPathFor(path: string) {
  for (const [, routes] of REGISTRIES) {
    const route = routes.find((item) => item.es === path || item.path === path);
    if (route) return route.es;
  }
  return undefined;
}

export function languageAlternates(path: string) {
  const es = spanishPathFor(path);
  if (!es) return undefined;
  const languages: Record<string, string> = { es: SITE + es };
  for (const [language, routes] of REGISTRIES) {
    const route = routes.find((item) => item.es === es);
    if (route) languages[language] = SITE + route.path;
  }
  languages['x-default'] = SITE + es;
  return languages;
}

export function englishCounterpart(path: string) {
  return englishRoutes.find((item) => item.es === path)?.path;
}

export { englishRoutes as englishPilotRoutes, portugueseRoutes as portuguesePilotRoutes };

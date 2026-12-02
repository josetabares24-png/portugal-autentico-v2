import type { SiteLanguage } from '@/lib/language-switch';

/*
 * Banderas simplificadas para el selector de idioma (decorativas: el idioma
 * siempre va también en texto). España para el español, Reino Unido para el
 * inglés (la edición usa inglés británico) y Brasil para el portugués de
 * Brasil, como hace GuruWalk en su selector.
 */
export default function LanguageFlag({ language, className = '' }: { language: SiteLanguage; className?: string }) {
  const common = {
    'aria-hidden': true as const,
    focusable: 'false' as const,
    className: `block h-[14px] w-[21px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/15 ${className}`,
  };
  if (language === 'es')
    return (
      <svg viewBox="0 0 3 2" preserveAspectRatio="none" {...common}>
        <rect width="3" height="2" fill="#AA151B" />
        <rect y="0.5" width="3" height="1" fill="#F1BF00" />
      </svg>
    );
  if (language === 'en')
    return (
      <svg viewBox="0 0 60 30" preserveAspectRatio="none" {...common}>
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0L60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2" />
        <path d="M30 0V30M0 15H60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0V30M0 15H60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    );
  return (
    <svg viewBox="0 0 30 21" preserveAspectRatio="none" {...common}>
      <rect width="30" height="21" fill="#009C3B" />
      <path d="M15 2.5L27.5 10.5L15 18.5L2.5 10.5Z" fill="#FFDF00" />
      <circle cx="15" cy="10.5" r="5" fill="#002776" />
      <path d="M10.2 9.4C13.3 8.9 16.9 9.7 19.8 11.6" stroke="#fff" strokeWidth="1" fill="none" />
    </svg>
  );
}

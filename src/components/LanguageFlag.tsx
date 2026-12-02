import type { SiteLanguage } from '@/lib/language-switch';

/*
 * Banderas simplificadas para el selector de idioma (decorativas: el idioma
 * siempre va también en texto). España para el español, Reino Unido para el
 * inglés (la edición usa inglés británico) y Portugal para el portugués
 * (decisión de José, 2/12/2026: el selector no menciona Brasil).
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
    <svg viewBox="0 0 30 20" preserveAspectRatio="none" {...common}>
      <rect width="30" height="20" fill="#DA291C" />
      <rect width="12" height="20" fill="#046A38" />
      <circle cx="12" cy="10" r="4.4" fill="none" stroke="#FFE900" strokeWidth="1.5" />
      <path d="M10 7.4H14V11.2C14 12.4 13.1 13.2 12 13.2C10.9 13.2 10 12.4 10 11.2Z" fill="#fff" />
      <path d="M10.8 8.2H13.2V11.1C13.2 11.8 12.7 12.3 12 12.3C11.3 12.3 10.8 11.8 10.8 11.1Z" fill="#DA291C" />
    </svg>
  );
}

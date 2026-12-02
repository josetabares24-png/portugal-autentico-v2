import Link from 'next/link';
import Image from 'next/image';
import { CookiePreferencesButton } from '@/components/CookieBanner';

/**
 * Cierre editorial compartido. Sin patrón decorativo ni dependencias extra:
 * navegación útil, marca legible y enlaces legales de primer nivel.
 * Los mismos destinos permanecen para conservar el enlazado interno.
 */
const PLAN_LINKS = [
  { href: '/portugal', label: 'Viajar por Portugal' },
  { href: '/que-ver-en-lisboa', label: 'Qué ver en Lisboa' },
  { href: '/blog/como-moverse-por-lisboa', label: 'Transporte en Lisboa' },
  { href: '/donde-comer-en-lisboa', label: 'Dónde comer en Lisboa' },
];

const SITE_LINKS = [
  { href: '/blog', label: 'Guías' },
  { href: '/free-tours-lisboa', label: 'Free tours' },
  { href: '/contacto', label: 'Contacto' },
];

const LEGAL_LINKS = [
  { href: '/politica-privacidad', label: 'Privacidad' },
  { href: '/politica-cookies', label: 'Cookies' },
  { href: '/aviso-legal', label: 'Aviso legal' },
  { href: '/terminos-condiciones', label: 'Términos y condiciones' },
];

const linkClass =
  'inline-flex min-h-8 items-center py-0.5 text-xs leading-snug text-white/85 transition-colors hover:text-[#fcc603] hover:underline hover:underline-offset-4 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fcc603] md:min-h-9 md:text-sm';
const headingClass =
  'text-[10px] font-bold not-italic uppercase tracking-[0.14em] text-white/80 sm:text-[11px]';
const legalClass =
  'inline-flex min-h-8 items-center text-[11px] leading-5 text-white/75 transition-colors hover:text-[#fcc603] hover:underline hover:underline-offset-4 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fcc603] sm:text-xs';

type FooterLink = { href: string; label: string };
type FooterProps = {
  homeHref?: string;
  homeLabel?: string;
  description?: string;
  planTitle?: string;
  planLinks?: readonly FooterLink[];
  siteTitle?: string;
  siteLinks?: readonly FooterLink[];
  legalTitle?: string;
  legalLinks?: readonly FooterLink[];
  language?: 'es' | 'en' | 'pt-BR';
  /** Texto extra (p. ej. la nota de afiliados de otra edición). */
  note?: { id: string; title: string; text: string };
};

/** Por defecto, el pie de la web en español. Las otras ediciones pasan sus textos. */
export default function Footer({
  homeHref = '/',
  homeLabel = 'Estaba en Lisboa — inicio',
  description = 'Guías de Lisboa y Portugal en español, con información práctica para organizar tu visita.',
  planTitle = 'Planificar',
  planLinks = PLAN_LINKS,
  siteTitle = 'La web',
  siteLinks = SITE_LINKS,
  legalTitle = 'Información legal',
  legalLinks = LEGAL_LINKS,
  language = 'es',
  note,
}: FooterProps = {}) {
  return (
    <footer className="border-t border-[#0b2a3d] bg-[#0b2a3d] text-white" style={{ fontFamily: 'var(--grok-body), Arial, sans-serif' }}>
      <div className="mx-auto max-w-6xl px-5 py-5 sm:px-6 md:px-8 md:py-8">
        <div className="grid gap-y-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.78fr)] md:gap-x-10">
          <div>
            <Link
              href={homeHref}
              className="inline-block max-w-full rounded-sm transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fcc603]"
            >
              <Image
                src="/brand/logo-v1-inverso.png"
                alt={homeLabel}
                width={1200}
                height={500}
                sizes="(max-width: 767px) 104px, 150px"
                className="h-auto w-[104px] max-w-full md:w-[150px]"
              />
            </Link>
            <p className="mt-2 hidden max-w-[19rem] text-[13px] leading-[1.55] text-white/75 md:block">
              {description}
            </p>
          </div>

          <nav aria-labelledby="footer-plan-title">
            <h2 id="footer-plan-title" className={`sr-only md:not-sr-only ${headingClass}`}>{planTitle}</h2>
            <ul className="flex flex-wrap gap-x-4 md:mt-2 md:block">
              {planLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-site-title">
            <h2 id="footer-site-title" className={`sr-only md:not-sr-only ${headingClass}`}>{siteTitle}</h2>
            <ul className="flex flex-wrap gap-x-4 md:mt-2 md:block">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>{link.label}</Link>
                </li>
              ))}
              <li>
                <a
                  href="https://instagram.com/estabaenlisboa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {note ? (
          <div id={note.id} className="mt-4 max-w-3xl border-t border-white/20 pt-3 md:mt-6">
            <h2 className={headingClass}>{note.title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-white/75">{note.text}</p>
          </div>
        ) : null}

        <div className="mt-4 flex flex-col gap-1 border-t border-white/20 pt-3 md:mt-6 md:flex-row md:items-center md:justify-between md:gap-6 md:pt-4">
          <p className="text-[11px] text-white/70 sm:text-xs">© 2026 Estaba en Lisboa</p>
          <nav aria-label={legalTitle} className="flex flex-wrap gap-x-4 gap-y-0.5 sm:gap-x-5">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className={legalClass}>
                {link.label}
              </Link>
            ))}
            <CookiePreferencesButton language={language} className={legalClass} />
          </nav>
        </div>
      </div>
    </footer>
  );
}

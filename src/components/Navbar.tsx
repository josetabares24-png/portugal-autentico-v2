'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icon';

// Mantener enlaces internos reales; no replicar las rutas .html de Grok.
const SPANISH_LINKS = [
  { href: '/blog', label: 'Blog' },
  { href: '/comprar-entradas', label: 'Entradas' },
  { href: '/free-tours-lisboa', label: 'Free tours' },
  { href: '/blog/excursiones-desde-lisboa', label: 'Excursiones' },
  { href: '/itinerarios', label: 'Itinerarios' },
  { href: '/blog/donde-alojarse-en-lisboa', label: 'Alojamiento' },
] as const;

type NavLink = { href: string; label: string };
type NavbarProps = {
  /** Enlaces del menú; por defecto, los de la web en español. */
  links?: readonly NavLink[];
  homeHref?: string;
  homeLabel?: string;
  cta?: NavLink;
  /**
   * Enlace a la versión española de la página actual, al final del menú.
   * `routes` relaciona cada ruta de esta edición con su página española.
   */
  languageSwitch?: { label: string; hrefLang: string; routes: readonly { path: string; es: string }[]; fallback: string };
  labels?: { nav: string; openMenu: string; closeMenu: string };
};

const SPANISH_LABELS = { nav: 'Navegación principal', openMenu: 'Abrir menú de navegación', closeMenu: 'Cerrar menú de navegación' };

export default function Navbar({
  links: navLinks = SPANISH_LINKS,
  homeHref = '/',
  homeLabel = 'Estaba en Lisboa — Inicio',
  cta = { href: '/comprar-entradas', label: 'Ver entradas' },
  languageSwitch,
  labels = SPANISH_LABELS,
}: NavbarProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuToggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const publicPathname = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  const isActive = (href: string) =>
    href === homeHref ? publicPathname === href : publicPathname === href || publicPathname.startsWith(href + '/');
  const languageLink = languageSwitch
    ? {
        label: languageSwitch.label,
        hrefLang: languageSwitch.hrefLang,
        href: languageSwitch.routes.find((route) => route.path === pathname)?.es ?? languageSwitch.fallback,
      }
    : undefined;

  return (
    <nav
      aria-label={labels.nav}
      className="sticky top-0 z-50 border-b border-[#015a5c] bg-[#016d6f] text-white"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileMenuToggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="flex min-h-[68px] items-center justify-between gap-3 lg:min-h-[88px]">
          <Link href={homeHref} onClick={() => setMobileMenuOpen(false)} aria-label={homeLabel}
            className="shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffcb05]">
            <Image src="/brand/logo-v1-inverso.png" alt="Estaba en Lisboa" width={1200} height={500} sizes="(max-width: 1023px) 135px, 212px" priority className="h-[56px] w-auto lg:h-[88px]" />
          </Link>

          <div className="hidden items-center justify-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}
                className="inline-flex min-h-11 items-center border-b-2 border-transparent font-body text-[13px] font-semibold text-white transition-colors hover:border-[#ffcb05] hover:text-[#ffec94] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffcb05] aria-[current=page]:border-[#ffcb05] aria-[current=page]:text-[#ffec94]">
                {link.label}
              </Link>
            ))}
            {languageLink ? (
              <Link href={languageLink.href} hrefLang={languageLink.hrefLang} lang={languageLink.hrefLang}
                className="inline-flex min-h-11 items-center border-l border-white/30 pl-5 font-body text-[12px] font-bold text-white/90 hover:text-[#ffec94] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffcb05]">
                {languageLink.label}
              </Link>
            ) : null}
          </div>

          <Link href={cta.href} className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-[4px] bg-[#fcc603] px-2.5 font-body text-[11px] font-extrabold text-[#103442] transition-colors hover:bg-[#ffe276] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-[13px]">
            {cta.label}
          </Link>
          <button ref={mobileMenuToggle} type="button" onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-sm text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffcb05] lg:hidden"
            aria-label={mobileMenuOpen ? labels.closeMenu : labels.openMenu}
            aria-controls="main-mobile-menu" aria-expanded={mobileMenuOpen}>
            <Icon name={mobileMenuOpen ? 'close' : 'menu'} size={27} aria-hidden="true" />
          </button>
        </div>
        <div id="main-mobile-menu" hidden={!mobileMenuOpen} className="border-t border-white/20 pb-4 pt-2 lg:hidden">
          {navLinks.map((link) => (
            <Link href={link.href} key={link.href} onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className="flex min-h-12 items-center border-b border-white/15 px-2 font-body text-sm font-semibold text-white hover:bg-white/10 aria-[current=page]:text-[#ffec94]">
              {link.label}
            </Link>
          ))}
          {languageLink ? (
            <Link href={languageLink.href} hrefLang={languageLink.hrefLang} lang={languageLink.hrefLang} onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-12 items-center px-2 font-body text-sm font-semibold text-white/90 hover:bg-white/10">
              {languageLink.label}
            </Link>
          ) : null}
        </div>
      </div>
    </nav>
  );
}

'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icon';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import type { SiteLanguage } from '@/lib/language-switch';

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
  /** Idioma de la página, para el selector de idioma con banderas. */
  language?: SiteLanguage;
  labels?: { nav: string; openMenu: string; closeMenu: string };
};

const SPANISH_LABELS = { nav: 'Navegación principal', openMenu: 'Abrir menú de navegación', closeMenu: 'Cerrar menú de navegación' };

export default function Navbar({
  links: navLinks = SPANISH_LINKS,
  homeHref = '/',
  homeLabel = 'Estaba en Lisboa — Inicio',
  cta = { href: '/comprar-entradas', label: 'Ver entradas' },
  language = 'es',
  labels = SPANISH_LABELS,
}: NavbarProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuToggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const publicPathname = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  const isActive = (href: string) =>
    href === homeHref ? publicPathname === href : publicPathname === href || publicPathname.startsWith(href + '/');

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
            <Image src="/brand/logo-v1-inverso.png" alt="Estaba en Lisboa" width={1200} height={500} sizes="(max-width: 1023px) 135px, 212px" priority className="h-[48px] w-auto min-[380px]:h-[56px] lg:h-[88px]" />
          </Link>

          <div className="hidden items-center justify-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}
                className="inline-flex min-h-11 items-center border-b-2 border-transparent font-body text-[13px] font-semibold text-white transition-colors hover:border-[#ffcb05] hover:text-[#ffec94] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffcb05] aria-[current=page]:border-[#ffcb05] aria-[current=page]:text-[#ffec94]">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <Link href={cta.href} className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-[4px] bg-[#fcc603] px-2.5 font-body text-[11px] font-extrabold text-[#103442] transition-colors hover:bg-[#ffe276] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-[13px]">
              {cta.label}
            </Link>
            <LanguageSwitcher current={language} />
            <button ref={mobileMenuToggle} type="button" onClick={() => setMobileMenuOpen((open) => !open)}
              className="flex min-h-11 min-w-10 items-center justify-center rounded-sm text-white hover:bg-white/10 sm:min-w-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffcb05] lg:hidden"
              aria-label={mobileMenuOpen ? labels.closeMenu : labels.openMenu}
              aria-controls="main-mobile-menu" aria-expanded={mobileMenuOpen}>
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} size={27} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div id="main-mobile-menu" hidden={!mobileMenuOpen} className="border-t border-white/20 pb-4 pt-2 lg:hidden">
          {navLinks.map((link) => (
            <Link href={link.href} key={link.href} onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className="flex min-h-12 items-center border-b border-white/15 px-2 font-body text-sm font-semibold text-white hover:bg-white/10 aria-[current=page]:text-[#ffec94]">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

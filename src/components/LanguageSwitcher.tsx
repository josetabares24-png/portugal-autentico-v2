'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icon';
import LanguageFlag from '@/components/LanguageFlag';
import { trackEvent } from '@/lib/analytics';
import { languageLinks, SITE_LANGUAGES, type SiteLanguage } from '@/lib/language-switch';

/**
 * Selector de idioma de la cabecera: bandera y código del idioma actual; al
 * abrirlo, los tres idiomas con la misma página en cada uno cuando existe.
 */
export default function LanguageSwitcher({ current }: { current: SiteLanguage }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const links = languageLinks(pathname, current);
  const active = SITE_LANGUAGES.find((language) => language.code === current) ?? SITE_LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  return (
    <div
      ref={wrapper}
      className="relative shrink-0"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${active.switchLabel}: ${active.name}`}
        className="flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-[4px] border border-white/35 px-2 font-body text-[12px] font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffcb05] sm:px-2.5"
      >
        <LanguageFlag language={current} />
        <span className="hidden sm:inline" aria-hidden="true">{active.short}</span>
        <Icon name="expand_more" size={16} aria-hidden="true" className="hidden sm:block" />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-md border border-[#dfe7e7] bg-white py-1 text-[#103442] shadow-[0_14px_30px_#0b31402e]"
      >
        <ul>
          {links.map((link) => (
            <li key={link.code}>
              <Link
                href={link.href}
                hrefLang={link.code}
                lang={link.code}
                aria-current={link.code === current ? 'true' : undefined}
                onClick={() => {
                  setOpen(false);
                  if (link.code !== current)
                    trackEvent('select_content', {
                      content_type: 'language_switch',
                      content_id: `${current}>${link.code}`,
                      destination_path: link.href,
                      same_page: link.samePage,
                    });
                }}
                className="flex min-h-12 items-center gap-3 px-4 py-2 font-body text-sm font-semibold hover:bg-[#eef6f6] focus-visible:bg-[#eef6f6] focus-visible:outline-none aria-[current=true]:text-[#016d6f]"
              >
                <LanguageFlag language={link.code} />
                <span className="flex min-w-0 flex-col leading-tight">
                  <span>{link.name}</span>
                  {!link.samePage ? <span className="text-xs font-normal text-[#5c7076]">{link.homeNote}</span> : null}
                </span>
                {link.code === current ? <Icon name="check" size={18} aria-hidden="true" className="ml-auto" /> : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

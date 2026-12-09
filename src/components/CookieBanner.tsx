'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { GYG_CONSENT_KEY, GYG_CONSENT_SCOPE, hasGetYourGuideConsent } from '@/lib/consent';

type BannerLanguage = 'es' | 'en' | 'pt-BR';

const TEXT = {
  es: {
    title: 'Privacidad y cookies',
    close: 'Cerrar banner de cookies',
    body: 'Usamos cookies opcionales para analizar las visitas, medir las recomendaciones de afiliados (como GetYourGuide en toda la web) y mostrar módulos de reserva. Puedes aceptarlas o rechazarlas.',
    cookiePolicy: 'Política de cookies',
    privacy: 'Privacidad',
    rejectLabel: 'Rechazar cookies',
    reject: 'Rechazar',
    acceptLabel: 'Aceptar cookies',
    accept: 'Aceptar',
    preferencesLabel: 'Cambiar preferencias de cookies',
    preferences: 'Preferencias de cookies',
  },
  en: {
    title: 'Privacy and cookies',
    close: 'Close cookie banner',
    body: 'We use optional cookies to analyse visits, measure affiliate recommendations (such as GetYourGuide across the website) and display booking widgets. You can accept or reject them.',
    cookiePolicy: 'Cookie policy (Spanish)',
    privacy: 'Privacy policy (Spanish)',
    rejectLabel: 'Reject cookies',
    reject: 'Reject',
    acceptLabel: 'Accept cookies',
    accept: 'Accept',
    preferencesLabel: 'Change cookie preferences',
    preferences: 'Cookie preferences',
  },
  'pt-BR': {
    title: 'Privacidade e cookies',
    close: 'Fechar o aviso de cookies',
    body: 'Usamos cookies opcionais para analisar visitas, medir recomendações de afiliados (como GetYourGuide em todo o site) e mostrar módulos de reserva. Você pode aceitar ou recusar.',
    cookiePolicy: 'Política de cookies (em espanhol)',
    privacy: 'Privacidade (em espanhol)',
    rejectLabel: 'Recusar cookies',
    reject: 'Recusar',
    acceptLabel: 'Aceitar cookies',
    accept: 'Aceitar',
    preferencesLabel: 'Alterar as preferências de cookies',
    preferences: 'Preferências de cookies',
  },
} as const;

export default function CookieBanner({ language = 'es' }: { language?: BannerLanguage }) {
  const t = TEXT[language];
  const [show, setShow] = useState(false);

  useEffect(() => {
    let storedConsent: string | null = null;
    let explicit: string | null = null;
    let gygScope: string | null = null;
    try {
      storedConsent = localStorage.getItem('cookieConsent');
      explicit = localStorage.getItem('cookieConsentExplicit');
      gygScope = localStorage.getItem(GYG_CONSENT_KEY);
    } catch { /* Sin almacenamiento disponible no hay consentimiento válido. */ }
    const hasValidConsent = storedConsent === 'accepted' || storedConsent === 'rejected';

    if (hasValidConsent && explicit === 'true') {
      document.documentElement.dataset.cookieConsent = storedConsent === 'accepted' ? 'accepted' : 'rejected';
      // Una aceptación anterior no autoriza el nuevo alcance global. No se
      // vuelve a pedir permiso a quien ya rechazó.
      setShow(storedConsent === 'accepted' && gygScope !== GYG_CONSENT_SCOPE);
    } else {
      setShow(true);
    }
  }, []);

  useEffect(() => {
    const showCookiePreferences = () => setShow(true);
    window.addEventListener('open-cookie-preferences', showCookiePreferences);
    return () => window.removeEventListener('open-cookie-preferences', showCookiePreferences);
  }, []);

  const applyConsent = (value: 'accepted' | 'rejected') => {
    const hadGygConsent = hasGetYourGuideConsent();
    try {
      localStorage.setItem('cookieConsent', value);
      localStorage.setItem('cookieConsentExplicit', 'true');
      if (value === 'accepted') localStorage.setItem(GYG_CONSENT_KEY, GYG_CONSENT_SCOPE);
      else localStorage.removeItem(GYG_CONSENT_KEY);
    } catch { /* Los consumidores mantienen analytics desactivado si no pueden leerlo. */ }
    document.documentElement.dataset.cookieConsent = value;
    setShow(false);

    if (value === 'rejected') {
      (window as any).disableAnalytics = true;
      window.dispatchEvent(new CustomEvent('cookie-consent', { detail: value }));
      // Un script de terceros ya ejecutado no se puede desactivar retirando
      // su etiqueta. Reiniciar el documento al revocar el permiso ampliado.
      if (hadGygConsent || document.getElementById('getyourguide-analytics')) window.location.reload();
    } else {
      (window as any).disableAnalytics = false;
      window.dispatchEvent(new CustomEvent('cookie-consent', { detail: value }));
    }
  };

  const acceptCookies = () => applyConsent('accepted');
  const rejectCookies = () => applyConsent('rejected');
  const closeBanner = () => setShow(false);

  return (
    <>
      {show && (
        <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[60] mx-auto max-w-[480px] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:mx-0 sm:w-[420px]">
          <section
            role="region"
            aria-labelledby="cookie-banner-title"
            className="relative overflow-hidden rounded-[9px] border border-[#d7e8e8] border-t-[3px] border-t-[#016d6f] bg-white px-4 pb-4 pt-3.5 text-[#0b2a3d] shadow-[0_12px_42px_rgba(5,36,45,0.22)] sm:px-5 sm:pb-5 sm:pt-4"
            style={{ fontFamily: 'var(--grok-body), Arial, sans-serif' }}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="cookie-banner-title" className="pr-2 font-semibold text-[15px] leading-6 text-[#0b2a3d]">
                {t.title}
              </h2>
              <button
                type="button"
                onClick={closeBanner}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] text-[#52666b] transition-colors hover:bg-[#e6f1f1] hover:text-[#0b2a3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#016d6f]"
                aria-label={t.close}
              >
                <span aria-hidden="true" className="text-lg leading-none">×</span>
              </button>
            </div>
            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#52666b] sm:text-[13px]">
              {t.body}
              {' '}
              <Link href="/politica-cookies" className="font-semibold text-[#016d6f] underline decoration-[#016d6f]/40 underline-offset-[3px] hover:decoration-[#016d6f]">
                {t.cookiePolicy}
              </Link>
              {' · '}
              <Link href="/politica-privacidad" className="font-semibold text-[#016d6f] underline decoration-[#016d6f]/40 underline-offset-[3px] hover:decoration-[#016d6f]">
                {t.privacy}
              </Link>.
            </p>
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={rejectCookies}
                className="min-h-11 rounded-[5px] border border-[#016d6f] bg-white px-3 py-2 text-[13px] font-bold text-[#015a5c] transition-colors hover:bg-[#e6f1f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#016d6f]"
                aria-label={t.rejectLabel}
              >
                {t.reject}
              </button>
              <button
                type="button"
                onClick={acceptCookies}
                className="min-h-11 rounded-[5px] bg-[#fcc603] px-3 py-2 text-[13px] font-bold text-[#0b2a3d] transition-colors hover:bg-[#ffe273] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#016d6f]"
                aria-label={t.acceptLabel}
              >
                {t.accept}
              </button>
            </div>
          </section>
        </div>
      )}

    </>
  );
}

/** Acceso permanente sin cubrir la lectura ni las acciones en móvil. */
export function CookiePreferencesButton({ language = 'es', className }: { language?: BannerLanguage; className?: string }) {
  const openPreferences = () => window.dispatchEvent(new Event('open-cookie-preferences'));
  return (
    <button type="button" onClick={openPreferences} className={className}
      aria-label={TEXT[language].preferencesLabel}>
      {TEXT[language].preferences}
    </button>
  );
}

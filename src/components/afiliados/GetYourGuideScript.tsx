'use client';

import Script from 'next/script';
import { useGetYourGuideConsent } from '@/lib/consent';

/**
 * Integration Analyzer: una sola instancia en DocumentShell, para ES/EN/PT-BR.
 * También inicializa los widgets existentes. Nunca se solicita antes de la
 * aceptación explícita del nuevo alcance de medición de afiliación.
 * Los enlaces directos mantienen su partner/campaña aun sin este script.
 */
export default function GetYourGuideScript() {
  const granted = useGetYourGuideConsent();
  if (!granted) return null;

  return (
    <Script
      id="getyourguide-analytics"
      src="https://widget.getyourguide.com/dist/pa.umd.production.min.js"
      strategy="afterInteractive"
      data-gyg-partner-id="J2Z24GU"
      async
    />
  );
}

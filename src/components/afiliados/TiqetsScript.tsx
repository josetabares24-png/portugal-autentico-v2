'use client';

import { useEffect } from 'react';
import { useCookieConsent } from '@/lib/consent';

export const TIQETS_LOADER_SRC = 'https://widgets.tiqets.com/loader.js';

/**
 * Carga del script de Tiqets, condicionada al consentimiento.
 *
 * Los widgets de Tiqets no se inicializan sin su loader. Como es un tercero
 * con finalidad comercial y medición de atribución, se trata igual que el
 * resto de scripts sujetos al aviso de cookies.
 *
 * No usa `next/script`: el loader busca los `div[data-tiqets-widget]` una
 * sola vez, al ejecutarse, y `next/script` con `id` solo lo ejecuta una vez
 * por visita. Al pasar de un artículo a otro sin recargar, el widget del
 * segundo se quedaría vacío. Por eso se añade de nuevo cada vez que se monta
 * un widget. Es seguro repetirlo: el loader salta los widgets que ya marcó
 * con `data-initialized`, y el navegador sirve el archivo desde su caché.
 */
export default function TiqetsScript() {
  const consent = useCookieConsent();

  useEffect(() => {
    if (!consent) return;
    const script = document.createElement('script');
    script.src = TIQETS_LOADER_SRC;
    script.async = true;
    document.body.appendChild(script);
    // Quitar la etiqueta no deshace nada (un script ejecutado no se retira);
    // solo evita acumular copias al navegar.
    return () => script.remove();
  }, [consent]);

  return null;
}

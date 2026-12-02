import { getPhotoCredit, photoAdaptation } from '@/data/photo-credits';

/** Atribución accesible a un toque, fuera del enlace principal de la foto. */
const TEXT = {
  es: { summary: 'Créditos de la foto', photo: 'Foto' },
  en: { summary: 'Photo credits', photo: 'Photo' },
  'pt-BR': { summary: 'Créditos da foto', photo: 'Foto' },
} as const;

export function PhotoAttribution({ image, lang = 'es' }: { image: string; lang?: 'es' | 'en' | 'pt-BR' }) {
  const credit = getPhotoCredit(image);
  const t = TEXT[lang];
  if (!credit) return null;
  return (
    <details className="photo-attribution">
      <summary>{t.summary}</summary>
      <p>
        {t.photo}: <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">{credit.author} / Wikimedia Commons</a>
        {' · '}{credit.licenseUrl ? <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license">{credit.license}</a> : credit.license}
        {photoAdaptation(credit, lang) ? ` · ${photoAdaptation(credit, lang)}` : ''}
      </p>
    </details>
  );
}

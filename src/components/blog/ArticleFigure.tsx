import Image from 'next/image';
import type { SectionPhoto } from './article-types';
import { PhotoAttribution } from '@/components/ui/PhotoAttribution';

type ArticleFigureProps = {
  photo: SectionPhoto;
  lang?: 'es' | 'en' | 'pt-BR';
};

export function ArticleFigure({ photo, lang = 'es' }: ArticleFigureProps) {
  return (
    <figure className="article-figure">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={1200}
        height={800}
        className="article-figure-img"
        sizes="(max-width: 768px) 100vw, 700px"
        loading="lazy"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
      {/* Solo aparece en fotos de terceros registradas en photo-credits.ts. */}
      <PhotoAttribution image={photo.src} lang={lang} />
    </figure>
  );
}

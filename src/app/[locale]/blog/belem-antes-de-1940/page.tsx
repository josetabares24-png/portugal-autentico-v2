import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleHero } from '@/components/blog/ArticleHero';
import { ArticleSources } from '@/components/blog/ArticleSources';
import { ArticleRelated } from '@/components/blog/ArticleRelated';
import { ArticleFooter } from '@/components/blog/ArticleFooter';
import type { Article } from '@/components/blog/article-types';
import { blogPosts } from '@/data/blog-posts';
import BelemHistoryMap from './BelemHistoryMap';

const art = 'https://upload.wikimedia.org/wikipedia/commons/1/10/Roque_Gameiro_%28Lisboa_Velha%2C_n.%C2%BA_12%29_Rua_do_Vieira_Portuense_%28Bel%C3%A9m%29.png';
const artSource = 'https://commons.wikimedia.org/wiki/File:Roque_Gameiro_(Lisboa_Velha,_n.%C2%BA_12)_Rua_do_Vieira_Portuense_(Bel%C3%A9m).png';
const photo = 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Lisbon_%28Bel%C3%A9m%29%2C_a_row_of_houses_on_the_street_Rua_Vieira_Portuense.JPG';
const photoSource = 'https://commons.wikimedia.org/wiki/File:Lisbon_(Bel%C3%A9m),_a_row_of_houses_on_the_street_Rua_Vieira_Portuense.JPG';
const catalogue = 'https://padraodosdescobrimentos.pt/wp-content/uploads/2020/01/FOLHA-DE-SALA-PT.pdf';
const sources = [
  {label:'Padrão dos Descobrimentos: Belém, Demolir para Encenar', href:'https://padraodosdescobrimentos.pt/evento/exposicao-demolir-belem/'},
  {label:'Catálogo de la exposición: foto de Travessa da Praça, 1939 (página 6)', href:catalogue+'#page=6'},
  {label:'Neoépica: intervención arqueológica de Rua Vieira Portuense, 2013', href:'https://www.neoepica.pt/index.php/projetos/ano2013/item/791-rua-vieira-portuense-lisboa'},
  {label:'Pedro Rito Nobre, Universidade NOVA de Lisboa: Belém e a Exposição do Mundo Português', href:'https://run.unl.pt/entities/publication/b8fbcb2b-6d45-4323-b65d-3f79a7d5bb6d'},
  {label:'O Occidente, agosto de 1882: crónica del mercado',href:'https://hemerotecadigital.cm-lisboa.pt/obras/ocidente/1882/N130/N130_master/N130.pdf#page=3'},
  {label:'Arquivo Municipal: plano de mayo de 1909',href:'https://arquivomunicipal3.cm-lisboa.pt/X-arqWEB/Result.aspx?id=191162&type=PCD'},
  {label:'Arquivo Municipal: fuente de Belém, retirada en 1940',href:'https://arquivomunicipal3.cm-lisboa.pt/x-arqweb/Result.aspx?id=293159&type=PCD'},
  {label:'Arquivo Municipal: fuente en Largo do Mastro, 8 de septiembre de 1947',href:'https://arquivomunicipal3.cm-lisboa.pt/X-arqWeb/Result.aspx?id=202813&type=PCD'},
];
const article: Article = {
  titulo: 'El Belém que desapareció: el barrio que Lisboa demolió en 1940',
  descripcion: 'Cómo era Belém antes de la Exposición de 1940: su antiguo mercado, las calles desaparecidas y un mapa para reconocerlas hoy.',
  subtitulo: 'Un mercado de pescado, calles que ya no existen y una fuente que acabó en Arroios. Así cambió el barrio que rodea los Jerónimos.',
  imagen: '/images/actividades/mosteiro-dos-jeronimos-claustro.webp',
  categoria: 'Cultura', fecha: '4 Dic 2026', minutos: 4, contenido: [],
};
export const metadata: Metadata = {
  title: 'Belém antes de 1940: el barrio desaparecido de Lisboa',
  description: article.descripcion,
  robots: { index: false, follow: false },
};
const related = ['belem-barrio-guia','pasteles-de-belem','historia-de-lisboa'].flatMap(id => blogPosts.filter(p => p.id === id));

export default function BelemHistoryPreview() {
  return (
    <main id="main-content" className="article-page article-v2 bg-background-light">
      <ArticleHero article={article} authorName="José Tabares" heroImage={null} isEditorialV2={true} />
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="max-w-2xl mx-auto article-reading leading-relaxed">
          <p className="text-xs font-semibold tracking-widest uppercase mb-5">Borrador editorial · No indexable</p>
          <p className="mb-5">Si has estado en Belém, probablemente hayas pasado por delante de los Jerónimos, comido unos pastéis de nata y atravesado los jardines para llegar al río. Parte de esos espacios estuvo ocupada por casas, comercios y calles que hoy ya no existen.</p>
          <figure className="my-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={art} alt="Acuarela de las casas de Rua Vieira Portuense, en Belém, antes de las demoliciones" width={600} height={439} className="w-full h-auto" />
            <figcaption className="text-sm mt-2">Rua Vieira Portuense, Roque Gameiro, c. 1910–1920. Acuarela, no fotografía. <a className="underline" href={artSource}>Dominio público · Wikimedia Commons</a>.</figcaption>
          </figure>
          <h2 className="font-display text-2xl mt-9 mb-4">El mercado que ya no está</h2>
          <p className="mb-4">El antiguo Mercado de Belém tenía un grifo de agua salada para lavar el pescado. Una crónica publicada por O Occidente en agosto de 1882 describía las naves y las 106 columnas de hierro del mercado renovado.</p>
          <p className="mb-4">En una <a className="underline" href={catalogue+'#page=6'}>fotografía de 1939</a>, tomada por Eduardo Portugal desde la Travessa da Praça hacia el sur, se distingue el mercado al fondo. Hoy, desde esa calle, lo que ves es el jardín.</p>
          <h2 className="font-display text-2xl mt-9 mb-4">Por qué cambió Belém en 1940</h2>
          <p className="mb-4">Portugal celebró la Exposición del Mundo Portugués en 1940. El régimen de Salazar eligió Belém por su relación con la historia marítima portuguesa. Entre 1939 y 1940 se derribaron viviendas, comercios y calles para preparar el recinto.</p>
          <p className="mb-4">La investigación del historiador Pedro Rito Nobre sitúa las demoliciones en aproximadamente la mitad del área del antiguo núcleo urbano estudiado. No se refiere a la mitad de todo el barrio actual. Los desalojos están documentados, pero no sabemos adónde fue cada familia.</p>
          <h2 className="font-display text-2xl mt-9 mb-4">Lo que encontraron bajo la calle en 2013</h2>
          <p className="mb-4">Durante unas obras junto a Rua Vieira Portuense, el equipo arqueológico de Neoépica localizó una estructura vinculada al mercado: más de 16 metros de cimientos de caliza y basalto. No son ruinas abiertas al público. Puedes acercarte a la zona, pero no verlas directamente.</p>
          <BelemHistoryMap />
          <h2 className="font-display text-2xl mt-9 mb-4">Una fuente que terminó en Arroios</h2>
          <p className="mb-4">El Chafariz dos Golfinhos estaba cerca de los Jerónimos y fue retirado en 1940. Una fotografía del Archivo Municipal, fechada el 8 de septiembre de 1947, lo muestra ya instalado en Largo do Mastro, cerca del Campo dos Mártires da Pátria.</p>
          <p className="mb-4">Si quieres verlo hoy, <a className="underline" href="https://maps.apple.com/?ll=38.721392,-9.138867&q=Chafariz+do+Largo+do+Mastro">aquí está su ubicación</a>. Es otra parada, fuera de Belém.</p>
          <h2 className="font-display text-2xl mt-9 mb-4">Lo que queda del antiguo barrio</h2>
          <p className="mb-4">Baja por Travessa da Praça desde Rua de Belém y gira hacia la Rua Vieira Portuense. Las casas del lado norte son una de las pistas más fáciles de reconocer. Compáralas con la acuarela de Roque Gameiro de arriba.</p>
          <figure className="my-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt="Hilera de casas conservadas en Rua Vieira Portuense en 2017" width={2764} height={1843} className="w-full h-auto" loading="lazy" />
            <figcaption className="text-sm mt-2">La calle en 2017, desde otro encuadre. Dguendel, <a className="underline" href={photoSource}>Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Sin edición.</figcaption>
          </figure>
          <p className="mb-4">Si te interesa cómo era la ciudad, también puedes <a className="underline" href="https://www.cinemateca.pt/Cinemateca-Digital/Ficha.aspx?obraid=2950&type=Video">ver una película en color de la exposición de 1940</a> conservada en la Cinemateca Portuguesa.</p>
          <p className="mb-6">Para organizar el resto de la visita, aquí tienes la <Link className="underline" href="/blog/belem-barrio-guia">guía de Belém</Link>, con los monumentos y el recorrido habitual.</p>
          <ArticleSources sources={sources} />
          <ArticleFooter authorName="José Tabares" />
        </div>
        <ArticleRelated posts={related} />
      </div>
    </main>
  );
}

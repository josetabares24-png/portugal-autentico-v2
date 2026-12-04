import { Abril_Fatface, Heebo, Caveat } from 'next/font/google';
import RootDocument from './RootDocument';
import GetYourGuideScript from '@/components/afiliados/GetYourGuideScript';
import '@/app/grok-redesign.css';
const grokDisplay = Abril_Fatface({ subsets: ["latin"], weight: "400", variable: "--grok-display", display: "swap" });
const grokBody = Heebo({ subsets: ["latin"], variable: "--grok-body", display: "swap" });
const grokScript = Caveat({ subsets: ["latin"], variable: "--grok-script", display: "swap" });


/** Documento con el sistema visual del rediseño. Las ediciones en inglés y
 *  portugués de Brasil lo usan con su idioma y su propio esquema WebSite. */
export default function DocumentShell({ children, language = 'es', schema }: {
  children: React.ReactNode;
  language?: 'es' | 'en' | 'pt-BR';
  schema?: React.ReactNode;
}) {
  return (
    <RootDocument language={language} schema={schema} bodyClassName={`${grokDisplay.variable} ${grokBody.variable} ${grokScript.variable} brand-es`}>
      {children}
      <GetYourGuideScript />
    </RootDocument>
  );
}

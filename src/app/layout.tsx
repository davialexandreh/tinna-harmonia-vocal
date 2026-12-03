import type { Metadata, Viewport } from 'next';
import { Archivo, Inter_Tight } from 'next/font/google';
import { BannerConsentimento } from '@/components/analytics/BannerConsentimento';
import { Medicao } from '@/components/analytics/Medicao';
import { WhatsAppFlutuante } from '@/components/cta/WhatsAppFlutuante';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { site } from '@/content/site';
import '@/styles/globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nome} · ${site.tagline}`,
    template: `%s · ${site.nome}`,
  },
  description: site.descricao,
  openGraph: {
    /*
     * Imagem do preview de link. Provisória: é o quadro do vídeo do hero, que
     * ao menos dá rosto ao link no WhatsApp, que é por onde o site circula.
     * Troque por uma peça própria quando houver foto da Tinna para isso.
     */
    images: [
      {
        url: "/midia/hero-desktop-poster.jpg",
        width: 1280,
        height: 720,
        alt: "Tinna Silva, harmonia vocal na prática",
      },
    ],
    type: 'website',
    locale: 'pt_BR',
    siteName: site.nome,
    title: `${site.nome} · ${site.tagline}`,
    description: site.descricao,
  },
};

export const viewport: Viewport = {
  // O site tem um tema só: escuro.
  themeColor: '#140a10',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${interTight.variable} ${archivo.variable}`}>
      {/*
        suppressHydrationWarning só no <body>, e só por causa de extensão de
        navegador: elas escrevem atributos aqui antes do React carregar
        (cz-shortcut-listen do ColorZilla, entre outras). A supressão vale para
        o atributo deste elemento, não para a árvore abaixo, então erro de
        verdade dentro da página continua aparecendo.
      */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <WhatsAppFlutuante />
        <BannerConsentimento />
        <Medicao />
      </body>
    </html>
  );
}

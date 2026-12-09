import { Manrope } from 'next/font/google';
import '../styles/globals.css';
import { getYearsSinceFounded } from '../data/company';
import { organizationJsonLd } from '../data/schema';
import { Providers } from './providers';
import NavBar from '../layouts/NavBar';
import Footer from '../layouts/Footer';
import ContactSection from '../components/ContactSection';
import MobileCallBar from '../components/MobileCallBar';
import { JsonLd } from '../components/ui';

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-manrope',
});

const TITLE = 'Kácení stromů Praha a jižní Čechy | Arbovert – certifikovaní arboristé';
const DESCRIPTION = `Rizikové kácení, prořez a ošetřování stromů v Praze, středních a jižních Čechách. Certifikovaní arboristé (ETW), ${getYearsSinceFounded()} let praxe. Prohlídka a cenová nabídka zdarma. Volejte 739 969 933.`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'kácení stromů',
    'kácení stromů Praha',
    'kácení stromů jižní Čechy',
    'kácení stromů Šumava',
    'rizikové kácení stromů',
    'prořez stromů',
    'ošetřování stromů',
    'arborista Praha',
    'arborista jižní Čechy',
    'frézování pařezů',
    'štěpkování',
  ],
  authors: [{ name: 'Arbovert s.r.o.' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    siteName: 'Arbovert',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: 'https://arbovert.cz/images/welcome.jpg',
        width: 700,
        height: 700,
        alt: 'Arborista při práci v koruně stromu',
      },
    ],
  },
  icons: {
    icon: '/favicon.ico',
  },
  metadataBase: new URL('https://arbovert.cz'),
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs" className={manrope.variable}>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5V7DRKB"
            height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
      </head>
      <body>
        <Providers>
          <JsonLd data={organizationJsonLd} />
          <NavBar />
          <main>{children}</main>
          <ContactSection />
          <Footer />
          <MobileCallBar />
        </Providers>
      </body>
    </html>
  );
}

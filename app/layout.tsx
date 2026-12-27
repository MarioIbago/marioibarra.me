import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { siteUrl } from '@/lib/site';
import '@fontsource-variable/host-grotesk';
import './globals.css';

const siteDescription = 'Mario Ibarra, estudiante de Economía y developer. Proyectos de software, IA, datos y sistemas.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Mario Ibarra — Economía, software e inteligencia artificial',
    template: '%s | Mario Ibarra',
  },
  description: siteDescription,
  applicationName: 'Mario Ibarra',
  alternates: { canonical: '/' },
  keywords: ['Mario Ibarra', 'desarrollo de software', 'sistemas web', 'inteligencia artificial', 'infraestructura', 'integración de procesos'],
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: '/',
    siteName: 'Mario Ibarra',
    title: 'Mario Ibarra — Economía, software e inteligencia artificial',
    description: siteDescription,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Portafolio de Mario Ibarra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mario Ibarra — Economía, software e inteligencia artificial',
    description: siteDescription,
    images: ['/opengraph-image'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#f7f1e8',
  colorScheme: 'light',
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mario Ibarra',
  url: siteUrl,
  email: 'mailto:mario.ibarra@jarnes.mx',
  sameAs: ['https://www.linkedin.com/in/marioibarrag/', 'https://github.com/MarioIbago'],
  knowsAbout: ['Desarrollo de software', 'Inteligencia artificial aplicada', 'Integración de sistemas', 'Datos', 'Infraestructura web'],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html lang="es-MX">
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}

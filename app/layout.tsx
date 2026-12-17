import './globals.css';
import type { Metadata } from 'next';
import { Providers } from './providers';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://brigittescorihuela.com'),
  title: 'Brigitte Escorihuela | Social Media Manager',
  description:
    'Brigitte Escorihuela — Social Media Manager y diseñadora gráfica: estrategias, comunidades e identidades de marca. / Social Media Manager and graphic designer. / Social Media Manager e graphic designer.',
  keywords: ['social media manager', 'community manager', 'branding', 'diseño gráfico', 'graphic design', 'Italia'],
  openGraph: {
    title: 'Brigitte Escorihuela | Social Media Manager',
    description: 'Estrategias, comunidades e identidades de marca.',
    type: 'website',
    url: '/',
    siteName: 'Brigitte Escorihuela',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Brigitte Escorihuela | Social Media Manager' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brigitte Escorihuela | Social Media Manager',
    description: 'Estrategias, comunidades e identidades de marca.',
    images: ['/og.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

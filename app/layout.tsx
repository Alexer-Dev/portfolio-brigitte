import './globals.css';
import type { Metadata } from 'next';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Studio. | Social Media Manager & Content Creator',
  description:
    'Creative social media manager specializing in brand strategy, content creation, and community building. Cat-approved results.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body>
        <div className="grain-overlay" />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

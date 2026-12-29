import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RED HOOD — Independent Artist',
  description: 'RED HOOD. Independent sound, unfiltered perspective. Music, identity, culture and art.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://redhood.ir'),
  openGraph: {
    title: 'RED HOOD — Independent Artist',
    description: 'Independent sound. Unfiltered perspective.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

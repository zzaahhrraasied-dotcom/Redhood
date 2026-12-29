import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'رد هود — هنرمند مستقل',
  description: 'رد هود؛ موسیقی، هویت، فرهنگ و هنر با نگاهی مستقل و بی‌واسطه.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://redhood.ir'),
  openGraph: {
    title: 'RED HOOD — Independent Artist',
    description: 'صدایی مستقل؛ نگاهی بی‌واسطه.',
    type: 'website',
    locale: 'fa_IR',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}

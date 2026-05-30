import type { Metadata } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import './globals.css'; // Global styles

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['700', '800'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'Openaire Resto Bar Market',
  description: 'Café ala Bali di Semarang. Resto, Bar, dan Market dengan vibes tropis.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${syne.variable} ${dmSans.variable}`}>
      <body className="bg-obsidian text-warm-cream font-sans antialiased selection:bg-golden selection:text-obsidian overflow-x-hidden min-h-screen flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

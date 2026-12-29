import type { Metadata, Viewport } from 'next';
import {
  Instrument_Serif,
  JetBrains_Mono,
  Outfit,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { MotionProvider } from '@/components/layout/MotionProvider';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'ORBITAL — Beyond the Ordinary.',
    template: '%s · ORBITAL',
  },
  description:
    'ORBITAL is an interactive cinematic 3D space explorer featuring realistic planetary models of Earth, Mars, Jupiter, and Saturn alongside verified cosmic phenomena.',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23030509'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%2338D9FF' fill-opacity='0.22' stroke='%2338D9FF' stroke-width='1.5'/%3E%3Cellipse cx='16' cy='16' rx='13' ry='5.2' transform='rotate(-24 16 16)' fill='none' stroke='%23F2F5FA' stroke-width='1.3'/%3E%3Ccircle cx='25.5' cy='11.8' r='1.7' fill='%2338D9FF'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: '#030509',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="flex min-h-screen flex-col bg-[#030509] text-[#F2F5FA] antialiased selection:bg-[#38D9FF]/25 selection:text-[#F2F5FA]">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#38D9FF] focus:px-4 py-2 focus:text-xs focus:font-semibold focus:text-[#030509]"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}

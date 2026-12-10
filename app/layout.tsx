import type { Metadata } from 'next';
import { Space_Grotesk, Syne, Inter, Montserrat } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/app/components/common/Navbar';
import Footer from '@/app/components/common/Footer';
import SmoothScroll from '@/app/components/common/SmoothScroll';
import Preloader from '@/app/components/common/Preloader';
import SwirlTransition from '@/app/components/common/SwirlTransition';

const syne = Syne({
  weight: ['600', '700'],
  variable: '--font-syne',
  subsets: ['latin'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  weight: ['400', '500'],
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
  subsets: ['latin'],
  display: 'swap',
});

const qurova = localFont({
  src: [
    { path: '../fonts/qurova-font-family/QurovaDEMO-Light-BF67a5c6380ebd4.otf', weight: '300', style: 'normal' },
    { path: '../fonts/qurova-font-family/QurovaDEMO-Regular-BF67a5c637a5dc9.otf', weight: '400', style: 'normal' },
    { path: '../fonts/qurova-font-family/QurovaDEMO-Medium-BF67a5c6382651c.otf', weight: '500', style: 'normal' },
    { path: '../fonts/qurova-font-family/QurovaDEMO-SemiBold-BF67a5c637bcd0b.otf', weight: '600', style: 'normal' },
    { path: '../fonts/qurova-font-family/QurovaDEMO-Bold-BF67a5c637eed62.otf', weight: '700', style: 'normal' },
  ],
  variable: '--font-qurova',
  display: 'swap',
});

const grift = localFont({
  src: [
    { path: '../fonts/grift/Web-TT/Grift-Light.woff2', weight: '300', style: 'normal' },
    { path: '../fonts/grift/Web-TT/Grift-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/grift/Web-TT/Grift-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/grift/Web-TT/Grift-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/grift/Web-TT/Grift-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/grift/Web-TT/Grift-BoldItalic.woff2', weight: '700', style: 'italic' },
    { path: '../fonts/grift/Web-TT/Grift-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: '../fonts/grift/Web-TT/Grift-Black.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-grift',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Tedcool Media — Creative Agency',
    template: '%s | Tedcool Media',
  },
  description:
    'Tedcool Media is a premium creative agency specializing in social media marketing, influencer marketing, talent management, and video production.',
  openGraph: {
    title: 'Tedcool Media — Creative Agency',
    description:
      'A premium creative agency specializing in social media marketing, influencer marketing, talent management, and video production.',
    url: 'https://tedcoolmedia.com',
    siteName: 'Tedcool Media',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tedcool Media — Creative Agency',
    description:
      'A premium creative agency specializing in social media marketing, influencer marketing, talent management, and video production.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${spaceGrotesk.variable} ${montserrat.variable} ${qurova.variable} ${grift.variable} antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
                window.scrollTo(0, 0);
              }
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=BBH+Bogle&family=Momo+Signature&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        {/* Grainy red / black hero gradient SVG filters */}
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
          <defs>
            <filter id="dither-ink" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves={1} seed={4} result="t"/>
              <feColorMatrix in="t"  type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.2 0 0 0 -0.6" result="t1"/>
              <feColorMatrix in="t1" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0.2" result="t2"/>
              <feComposite in="SourceGraphic" in2="t2" operator="arithmetic" k1="0" k2="2.4" k3="-2.4" k4="0.5" result="m"/>
              <feFlood floodColor="#080808" result="c"/>
              <feComposite in="c" in2="m" operator="in"/>
            </filter>

            <filter id="dither-hot" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={9} result="t"/>
              <feColorMatrix in="t"  type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.2 0 0 0 -0.6" result="t1"/>
              <feColorMatrix in="t1" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0.2" result="t2"/>
              <feComposite in="SourceGraphic" in2="t2" operator="arithmetic" k1="0" k2="2.5" k3="-2.5" k4="0.5" result="m"/>
              <feFlood floodColor="#FF0000" result="c"/>
              <feComposite in="c" in2="m" operator="in"/>
            </filter>
          </defs>
        </svg>

        <Preloader />
        <SwirlTransition>
          <SmoothScroll>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </SmoothScroll>
        </SwirlTransition>
      </body>
    </html>
  );
}

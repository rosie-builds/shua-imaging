import './globals.css';
import { Cairo, Inter } from 'next/font/google';
import { LanguageProvider } from '@/components/Providers';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PwaRegister from '@/components/PwaRegister';
import SkipLink from '@/components/SkipLink';
import { BASE_PATH } from '@/lib/base';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-latin',
  weight: ['400', '500', '600', '700'],
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-arabic',
  weight: ['400', '500', '600', '700'],
});

const title = "Shu'a Imaging — radiology centers you can actually book";
const description =
  "A bilingual demo of a radiology and imaging network in Egypt: seven scans explained in plain language, nine centers with machine lists and hours, and a working booking flow. All data is invented for the demo.";

export const metadata = {
  metadataBase: new URL('https://rosie-builds.github.io'),
  title: {
    default: title,
    template: "%s · Shu'a Imaging",
  },
  description,
  applicationName: "Shu'a Imaging",
  manifest: `${BASE_PATH}/manifest.webmanifest`,
  icons: {
    icon: [
      { url: `${BASE_PATH}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' },
    ],
    apple: [{ url: `${BASE_PATH}/icons/apple-touch-icon.png`, sizes: '180x180' }],
  },
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: "Shu'a Imaging",
    images: [{ url: `${BASE_PATH}/img/hero.jpg`, width: 1536, height: 1024, alt: "Shu'a Imaging center lobby" }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export const viewport = {
  themeColor: '#08243c',
  width: 'device-width',
  initialScale: 1,
};

const langScript = `try{var l=localStorage.getItem('shua-lang');if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';document.documentElement.dataset.lang='ar';}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className={`${inter.variable} ${cairo.variable}`}>
        <LanguageProvider>
          <SkipLink />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <PwaRegister />
        </LanguageProvider>
      </body>
    </html>
  );
}

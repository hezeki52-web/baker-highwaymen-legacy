import type { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import './globals.css';
import Header from '@/components/Header';
import { CartProvider } from '@/components/CartProvider';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata: Metadata = {
 metadataBase: new URL(site.url),
 title: { default: 'Hezekiah Baker Jr. | The Baker Highwaymen Legacy', template: '%s | The Baker Highwaymen Legacy' },
 description: 'Discover artist Hezekiah Baker Jr. and The Baker Highwaymen Legacy: a family story honoring original Florida Highwaymen artist Hezekiah Baker Sr., with landscape art inspired by Florida and Maine.',
 openGraph: { type: 'website', url: site.url, siteName: site.name, title: 'The Baker Highwaymen Legacy — Past & Present', description: 'Two generations. One artistic legacy. Discover the story and landscape paintings of Hezekiah Baker Jr.' },
 twitter: { card: 'summary_large_image', title: 'The Baker Highwaymen Legacy', description: 'Two generations. One artistic legacy.' },
};

const jsonLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url, publisher: { '@type': 'Person', name: site.artist, url: `${site.url}/hezekiah-baker-jr` } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return (
  <html lang="en">
   <body>
    <Script src="https://www.googletagmanager.com/gtag/js?id=G-M075RBSLH3" strategy="afterInteractive" />
    <Script id="google-analytics-4" strategy="afterInteractive">
     {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-M075RBSLH3');`}
    </Script>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M76P6ZXL" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" /></noscript>
    <Script id="google-tag-manager" strategy="afterInteractive">
     {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-M76P6ZXL');`}
    </Script>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <CartProvider>
     <aside aria-label="Gallery launch announcement" style={{ background: 'var(--green)', color: 'var(--paper)', padding: '11px 5vw', textAlign: 'center', fontSize: '13px', lineHeight: 1.6, borderBottom: '1px solid var(--gold)' }}>
      <strong>Our website is still under construction.</strong>{' '}
      <Link href="/gallery" style={{ color: 'var(--gold)', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}>Preview the paintings</Link>{' '}
      while we prepare our online store. Online purchases are expected to open around <strong>January 5, 2027.</strong>
     </aside>
     <Header />
     <main>{children}</main>
     <Footer />
    </CartProvider>
   </body>
  </html>
 );
}

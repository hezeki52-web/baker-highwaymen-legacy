import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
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
 return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><Header/><main>{children}</main><Footer/></body></html>;
}
import type { Metadata } from 'next';
import InteractiveGallery from '@/components/InteractiveGallery';
export const metadata: Metadata = { title: 'Original Artwork Gallery', description: 'Browse the Florida and Maine landscape artwork of Hezekiah Baker Jr. in the Baker Highwaymen Legacy interactive gallery.' };
export default function GalleryPage() {
 return <><section className="page-hero gallery-page-hero"><p className="eyebrow">THE COLLECTION · ORIGINAL ARTWORK</p><h1>Every painting has<br/><em>a place and a story.</em></h1><p className="page-lead">Explore the landscapes, color, and light that connect Florida and Maine through the Baker family artistic legacy.</p></section><section className="section-pad gallery-page-section"><div className="section-heading"><div><p className="eyebrow">THE ARTWORK</p><h2>Explore the <em>collection.</em></h2></div><p className="gallery-count-note">A growing collection of original paintings.</p></div><InteractiveGallery /></section></>;
}

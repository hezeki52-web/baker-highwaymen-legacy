import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { artworks, site } from '@/lib/site';

export const metadata: Metadata = {
 title: 'Contact Hezekiah Baker Jr. — Artwork Inquiries',
 description: 'Contact artist Hezekiah Baker Jr. about original paintings, availability, collecting, shipping, exhibitions, press, or the Baker Highwaymen family legacy.',
};

export default function Contact() {
 return <>
  <section className="page-hero">
   <p className="eyebrow">CONTACT THE ARTIST</p>
   <h1>Start a conversation<br/><em>about the art.</em></h1>
   <p className="page-lead">Interested in an original painting or the Baker Highwaymen family legacy? I would love to hear from you.</p>
  </section>
  <section className="artist-contact-layout section-pad" aria-label="Artist contact and inquiries">
   <aside className="artist-contact-info">
    <p className="eyebrow">GET IN TOUCH</p>
    <h2>{site.artist}</h2>
    <p className="contact-affiliation">{site.name}</p>
    <p>Maine, United States</p>
    <div className="artist-contact-detail">
     <span>Email</span>
     <a href={`mailto:${site.email}`}>{site.email}</a>
     <span className="contact-phone-label">Studio phone</span>
     <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
    </div>
    <p>For artwork availability, pricing, shipping, exhibitions, media inquiries, or questions about the family legacy, please get in touch directly.</p>
    <Link className="under-link" href="/gallery">Browse the original paintings ↗</Link>
    <Link className="under-link" href="/hezekiah-baker-jr">Meet the artist ↗</Link>
   </aside>
   <div className="artist-contact-card" id="inquiry">
    <h2>Contact the artist</h2>
    <p className="contact-form-intro">Tell me what you are interested in.</p>
    <ContactForm recipient={site.email} artworks={artworks.map(({ id, title }) => ({ id, title }))} />
   </div>
  </section>
  <section className="contact-more section-pad">
   <div>
    <p className="eyebrow">ORIGINAL ARTWORK</p>
    <h2>Find something you love.</h2>
    <p>Explore the Florida and Maine collections, with sizes, prices and the stories behind the paintings.</p>
    <Link className="button button-dark" href="/gallery">Explore the gallery ↗</Link>
   </div>
   <div>
    <p className="eyebrow">PRESS & STORY</p>
    <h2>Discover the family story.</h2>
    <p>Learn more about the artist's journey and connection to the family legacy in the Bangor Daily News feature.</p>
    <a className="under-link" href={site.press} target="_blank" rel="noreferrer">Read the article ↗</a>
   </div>
  </section>
 </>;
}

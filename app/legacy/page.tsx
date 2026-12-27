import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { seniorBiography, juniorBiography, foxBangorFeature } from '@/lib/legacyBiography';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'The Baker Legacy — Hezekiah Baker Sr. & Hezekiah Baker Jr.',
  description: 'Read the complete biographies of original Florida Highwaymen artist Hezekiah Baker Sr. and second-generation artist Hezekiah Baker Jr., with family photographs, military service, original paintings, and media recognition.',
};

const archivePhotos = [
  {
    image: '/images/legacy/hezekiah-baker-sr-studio.webp',
    alt: 'Hezekiah Baker Sr. standing at his easel in his painting studio',
    caption: 'At the easel',
    width: 1500, height: 2234,
  },
  {
    image: '/images/legacy/hezekiah-baker-sr-gallery.webp',
    alt: 'Hezekiah Baker Sr. standing among framed Florida landscape paintings',
    caption: 'Surrounded by his art',
    width: 1500, height: 1009,
  },
  {
    image: '/images/legacy/hezekiah-baker-sr-with-painting.webp',
    alt: 'Hezekiah Baker Sr. with another person holding a framed palm landscape',
    caption: 'Sharing a painting',
    width: 200, height: 206,
  },
];

const privateCollection = [
  {
    image: '/images/legacy/emerald-tide-moonrise.webp',
    alt: 'Framed original painting Emerald Tide Moonrise by Hezekiah Baker Sr., depicting moonlight over a turquoise ocean',
    caption: 'Emerald Tide Moonrise',
    medium: 'Oil on canvas',
    width: 1500, height: 1056,
  },
  {
    image: '/images/legacy/poinciana-homestead-road.webp',
    alt: 'Framed original painting Poinciana Homestead Road by Hezekiah Baker Sr., depicting a flowering poinciana beside a winding road',
    caption: 'Poinciana Homestead Road',
    medium: 'Oil on board',
    width: 1500, height: 1101,
  },
];


const juniorPhotos = [
  {
    image: '/images/legacy/hezekiah-baker-jr-service-winter.webp',
    alt: 'An archival photograph from Hezekiah Baker Jr.’s military service in a snowy setting',
    caption: 'From the years of military service',
    width: 923, height: 2000,
  },
  {
    image: '/images/legacy/hezekiah-baker-jr-military-service.webp',
    alt: 'An additional archival photograph from Hezekiah Baker Jr.’s military career',
    caption: 'Military service archive',
    width: 923, height: 2000,
  },
];

const recognitionPhotos = [
  {
    image: '/images/legacy/portfolio-magazine-like-father-like-son.webp',
    alt: 'Framed Portfolio Magazine cover and Like Father, Like Son feature spread',
    caption: '“Like Father, Like Son”',
    detail: 'Portfolio Magazine (Florida)',
    width: 1500, height: 1244,
  },
  {
    image: '/images/legacy/manor-auctions-catalog.webp',
    alt: 'Framed Manor Auctions catalog cover and showcase of Hezekiah Baker Jr.’s artwork',
    caption: 'Public Catalog Showcase',
    detail: 'Manor Auctions (Florida)',
    width: 1500, height: 1252,
  },
];

export default function Legacy() {
  return (
    <>
      <section className="page-hero legacy-hero">
        <p className="eyebrow">THE BAKER LEGACY · FLORIDA ART HISTORY</p>
        <h1>Two generations.<br/><em>One enduring legacy.</em></h1>
        <p className="page-lead">The life of original Florida Highwaymen artist Hezekiah Baker Sr. and the story of his son, Hezekiah Baker Jr., a veteran and second-generation artist carrying the family’s artistic heritage forward.</p>
      </section>
      <section className="prose-layout legacy-page-layout section-pad">
        <aside className="legacy-page-aside">
          <p className="side-label">EXPLORE THE LEGACY</p>
          <nav aria-label="Legacy page sections">
            <a href="#legacy-pioneer">Hezekiah Baker Sr.</a>
            <a href="#legacy-original-works">Original works</a>
            <a href="#legacy-junior">Hezekiah Baker Jr.</a>
            <a href="#legacy-recognition">Recognition &amp; media</a>
            <a href="#legacy-history">Highwaymen history</a>
          </nav>
        </aside>
        <article className="prose">
          <section className="legacy-archive" aria-labelledby="legacy-pioneer">
            <p className="eyebrow">THE PIONEER</p>
            <h2 id="legacy-pioneer">Hezekiah Baker Sr. (1940–2007)</h2>
            <div className="legacy-biography-copy">{seniorBiography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            <p>These photographs from the Baker family archive honor the man behind the paintings and the creative legacy he left to his family.</p>
            <div className="legacy-photo-grid">
              {archivePhotos.map(photo => (
                <figure className="legacy-archive-figure" key={photo.image}>
                  <a className="legacy-archive-image" href={photo.image} target="_blank" rel="noreferrer" aria-label={'View photograph: ' + photo.caption}>
                    <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"/>
                  </a>
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
            <h2 id="legacy-original-works">Historical archives: original works by Hezekiah Baker Sr.</h2>
            <p>Two treasured paintings by Hezekiah Baker Sr., preserved in the private Baker legacy collection. These historical works are not for sale.</p>
            <div className="legacy-painting-grid">
              {privateCollection.map(painting => (
                <figure className="legacy-archive-figure" key={painting.image}>
                  <a className="legacy-archive-image" href={painting.image} target="_blank" rel="noreferrer" aria-label={'View original artwork: ' + painting.caption}>
                    <img src={painting.image} alt={painting.alt} width={painting.width} height={painting.height} loading="lazy" decoding="async"/>
                  </a>
                  <figcaption><strong>{painting.caption}</strong><span>{painting.medium} · Private collection</span></figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="legacy-biography-section legacy-junior-section" aria-labelledby="legacy-junior">
            <p className="eyebrow">THE NEXT GENERATION</p>
            <h2 id="legacy-junior">Hezekiah Baker Jr.: <em>A Second-Generation Legacy Defined by Devotion</em></h2>
            <div className="legacy-biography-portrait">
              <figure className="legacy-archive-figure">
                <a className="legacy-archive-image legacy-portrait-link" href="/images/legacy/hezekiah-baker-jr-at-easel.webp" target="_blank" rel="noreferrer" aria-label="View photograph: Painting in the studio">
                  <img src="/images/legacy/hezekiah-baker-jr-at-easel.webp" alt="Hezekiah Baker Jr. smiling beside his easel and a landscape painting in his studio" width={1500} height={1500} loading="lazy" decoding="async"/>
                </a>
                <figcaption>Painting in the studio</figcaption>
              </figure>
              <div className="legacy-biography-copy">
                {juniorBiography.slice(0, 2).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
            <div className="legacy-biography-copy">
              {juniorBiography.slice(2).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="legacy-photo-grid legacy-junior-photos">
              {juniorPhotos.map(photo => (
                <figure className="legacy-archive-figure" key={photo.image}>
                  <a className="legacy-archive-image" href={photo.image} target="_blank" rel="noreferrer" aria-label={'View photograph: ' + photo.caption}>
                    <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"/>
                  </a>
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className="legacy-biography-links"><Link className="under-link" href="/hezekiah-baker-jr">Explore the artist's profile ↗</Link><Link className="under-link" href="/gallery">View Hezekiah Baker Jr.'s paintings ↗</Link></p>
          </section>
          <section className="legacy-biography-section legacy-media-section" aria-labelledby="legacy-recognition">
            <h2 id="legacy-recognition">Second-Generation Recognition &amp; Public Acquisitions</h2>
            <div className="legacy-painting-grid legacy-recognition-grid">
              {recognitionPhotos.map(photo => (
                <figure className="legacy-archive-figure" key={photo.image}>
                  <a className="legacy-archive-image" href={photo.image} target="_blank" rel="noreferrer" aria-label={'View recognition archive: ' + photo.caption}>
                    <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"/>
                  </a>
                  <figcaption><strong>{photo.caption}</strong><span>{photo.detail}</span></figcaption>
                </figure>
              ))}
            </div>
            <p>All modern works verified and authenticated under the Baker Highwaymen Legacy.</p>
            <div className="legacy-broadcast-card">
              <a className="legacy-archive-image" href={foxBangorFeature} target="_blank" rel="noreferrer" aria-label="Open the FOX Bangor broadcast media feature">
                <img src="/images/legacy/fox-bangor-profile.webp" alt="FOX Bangor profile preview: Hampden artist preserves history" width={1055} height={1297} loading="lazy" decoding="async"/>
              </a>
              <div>
                <p className="eyebrow">BROADCAST MEDIA FEATURE</p>
                <h3>Hampden Artist Preserves History</h3>
                <p>Featured television profile — FOX Bangor News. Documenting the second-generation preservation of the Florida Highwaymen Art Movement.</p>
                <a className="under-link" href={foxBangorFeature} target="_blank" rel="noreferrer">View the FOX Bangor feature ↗</a>
              </div>
            </div>
          </section>
          <h2 id="legacy-history">Who were the Florida Highwaymen?</h2>
          <p>The Florida Highwaymen were a group of 26 African American artists associated with Fort Pierce and Florida's Treasure Coast. Beginning in the 1950s, they painted vivid landscapes of Florida—palms, waterways, beaches, marshes, skies, and sunsets—and sold their work directly to businesses and individuals, often traveling from place to place with paintings in their cars.</p>
          <p>Their story is inseparable from the social and economic realities of segregation. Through skill, enterprise, and persistence, the artists built independent careers and created a lasting chapter in American art history. The group was inducted into the Florida Artists Hall of Fame in 2004.</p>
          <p className="callout">Historical care matters. We aim to distinguish verified history, family recollection, and the contemporary artist's own story.</p>
          <h2>Further reading</h2>
          <ul>
            <li><a href="https://www.floridahighwaymenpaintings.com/highwaymen/hezekiah-baker/" target="_blank" rel="noreferrer">Hezekiah Baker — Florida Highwaymen Paintings</a></li>
            <li><a href="https://highwaymen.com/" target="_blank" rel="noreferrer">Florida Highwaymen — artist movement overview</a></li>
            <li><a href="https://www.thewalkercollection.org/" target="_blank" rel="noreferrer">The Walker Collection of Florida Self-Taught Art</a></li>
            <li><a href={site.press} target="_blank" rel="noreferrer">Bangor Daily News — artist feature</a></li>
            <li><a href={foxBangorFeature} target="_blank" rel="noreferrer">FOX Bangor — Hampden Artist Preserves History</a></li>
          </ul>
        </article>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Hezekiah Baker Sr. & the Florida Highwaymen Legacy',
  description: 'Explore family photographs and original paintings by Hezekiah Baker Sr., one of the original Florida Highwaymen artists, and the legacy carried forward by his son.',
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

export default function Legacy() {
  return (
    <>
      <section className="page-hero legacy-hero">
        <p className="eyebrow">THE LEGACY · FLORIDA ART HISTORY</p>
        <h1>Honoring an original<br/><em>Florida Highwayman.</em></h1>
        <p className="page-lead">Hezekiah Baker Sr. was among the 26 artists recognized as the Florida Highwaymen. His work and the movement's history form the foundation of this family story.</p>
      </section>
      <section className="prose-layout section-pad">
        <aside className="side-label">HISTORY &amp; CONTEXT</aside>
        <article className="prose">
          <section className="legacy-archive" aria-labelledby="legacy-pioneer">
            <p className="eyebrow">THE PIONEER</p>
            <h2 id="legacy-pioneer">Hezekiah Baker Sr. (1940–2007)</h2>
            <p>Hezekiah Baker Sr. is recognized as one of the original 26 Florida Highwaymen artists. These photographs from the Baker family archive honor the man behind the paintings and the creative legacy he left to his family.</p>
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
            <h2>Original works from the family archive</h2>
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
          <h2>Who were the Florida Highwaymen?</h2>
          <p>The Florida Highwaymen were a group of 26 African American artists associated with Fort Pierce and Florida's Treasure Coast. Beginning in the 1950s, they painted vivid landscapes of Florida—palms, waterways, beaches, marshes, skies, and sunsets—and sold their work directly to businesses and individuals, often traveling from place to place with paintings in their cars.</p>
          <p>Their story is inseparable from the social and economic realities of segregation. Through skill, enterprise, and persistence, the artists built independent careers and created a lasting chapter in American art history. The group was inducted into the Florida Artists Hall of Fame in 2004.</p>
          <h2>Past and present</h2>
          <p>The Baker Highwaymen Legacy is a family-centered project. It preserves the connection to Hezekiah Baker Sr. and introduces visitors to Hezekiah Baker Jr.'s paintings, inspirations, and evolving body of work.</p>
          <div className="legacy-artist-profile legacy-next-generation">
            <img src="/images/headshot.webp" alt="Hezekiah Baker Jr., contemporary artist and son of Florida Highwaymen artist Hezekiah Baker Sr."/>
            <div>
              <p className="eyebrow">THE NEXT GENERATION</p>
              <h2>Hezekiah Baker Jr.</h2>
              <p>Carrying a family connection to the Florida Highwaymen while developing his own artistic voice through the landscapes of Florida and Maine.</p>
              <a className="under-link" href="/hezekiah-baker-jr">Read the artist biography ↗</a>
            </div>
          </div>
          <p className="callout">Historical care matters. We aim to distinguish verified history, family recollection, and the contemporary artist's own story.</p>
          <h2>Further reading</h2>
          <ul>
            <li><a href="https://www.floridahighwaymenpaintings.com/highwaymen/hezekiah-baker/" target="_blank" rel="noreferrer">Hezekiah Baker — Florida Highwaymen Paintings</a></li>
            <li><a href="https://highwaymen.com/" target="_blank" rel="noreferrer">Florida Highwaymen — artist movement overview</a></li>
            <li><a href="https://www.thewalkercollection.org/" target="_blank" rel="noreferrer">The Walker Collection of Florida Self-Taught Art</a></li>
            <li><a href={site.press} target="_blank" rel="noreferrer">Bangor Daily News — artist feature</a></li>
          </ul>
        </article>
      </section>
    </>
  );
}

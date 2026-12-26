import Link from 'next/link';
import { site } from '@/lib/site';
export default function Footer() {
 const socials = Object.entries(site.socials).filter(([,url]) => url);
 return <footer className="footer"><div><p className="eyebrow">PAST & PRESENT</p><h2>Keep the legacy in motion.</h2><p>Original American landscape artistry, rooted in Florida and carried forward through a contemporary artist's eye.</p></div><div className="footer-links"><Link href="/gallery">Explore the gallery</Link><Link href="/hezekiah-baker-jr">Artist biography</Link><Link href="/legacy">Highwaymen history</Link><Link href="/florida-landscapes">Florida collection</Link><Link href="/maine-landscapes">Maine collection</Link><Link href="/collector-guide">Collector guide</Link><Link href="/contact">Artwork inquiries</Link>{socials.map(([name,url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}</div><div className="copyright">© {new Date().getFullYear()} The Baker Highwaymen Legacy. All rights reserved. <span>Independent artist website; not an official Florida Highwaymen organization.</span></div></footer>;
}

import Link from 'next/link';
import { nav, site } from '@/lib/site';
export default function Header() {
 return <header className="site-header"><Link className="brand" href="/" aria-label="The Baker Highwaymen Legacy home"><span className="brand-mark">BH</span><span><strong>THE BAKER</strong><small>HIGHWAYMEN LEGACY</small></span></Link><nav aria-label="Main navigation">{nav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav><a className="header-cta" href={site.pixels} target="_blank" rel="noreferrer">View Artwork ↗</a></header>;
}
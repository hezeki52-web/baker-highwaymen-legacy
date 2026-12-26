import Link from 'next/link';
import { nav } from '@/lib/site';
export default function Header() {
 return <header className="site-header"><Link className="brand" href="/" aria-label="The Baker Highwaymen Legacy home"><span className="brand-mark">BH</span><span><strong>THE BAKER</strong><small>HIGHWAYMEN LEGACY</small></span></Link><nav aria-label="Main navigation">{nav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav><Link className="header-cta" href="/gallery">Explore the Gallery ↗</Link></header>;
}

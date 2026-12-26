import { artworks } from '@/lib/site';
export default function ArtworkCard({ item }: { item: typeof artworks[number] }) {
 return <article className="art-card"><div className="art-placeholder"><div className="sun"/><div className="ridge ridge-one"/><div className="ridge ridge-two"/><span>ARTWORK PHOTOGRAPH TO BE ADDED</span></div><div className="art-meta"><div><p className="eyebrow">{item.region} · {item.medium}</p><h3>{item.title}</h3></div><span className="art-arrow">↗</span></div></article>;
}
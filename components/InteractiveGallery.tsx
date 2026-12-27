'use client';
import { useEffect, useMemo, useState } from 'react';
import type { Artwork } from '@/lib/site';
import { artworks } from '@/lib/site';
import { useCart } from '@/components/CartProvider';

const formatPrice = (price: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

type Props = { region?: Artwork['region']; limit?: number; compact?: boolean };
export default function InteractiveGallery({ region, limit, compact = false }: Props) {
 const cart = useCart();
 const [activeRegion, setActiveRegion] = useState< 'All' | Artwork['region'] >(region ?? 'All');
 const [search, setSearch] = useState('');
 const [selected, setSelected] = useState<Artwork | null>(null);
 const filtered = useMemo(() => artworks.filter(item => {
  const regionMatch = activeRegion === 'All' || item.region === activeRegion;
  const query = search.trim().toLowerCase();
  const searchMatch = !query || [item.title, item.region, item.medium, item.description ?? ''].join(' ').toLowerCase().includes(query);
  return regionMatch && searchMatch;
 }).slice(0, limit), [activeRegion, search, limit]);
 useEffect(() => {
  if (!selected) return;
  const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null); };
  document.addEventListener('keydown', onKeyDown);
  document.body.style.overflow = 'hidden';
  return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = ''; };
 }, [selected]);
 return <section className={`interactive-gallery ${compact ? 'gallery-compact' : ''}`} aria-label="Artwork gallery">
  <div className="gallery-toolbar">
   <div className="gallery-filters" aria-label="Filter artwork by collection">
    {(['All', 'Florida', 'Maine'] as const).map(filter => <button key={filter} type="button" className={activeRegion === filter ? 'filter-chip active' : 'filter-chip'} onClick={() => setActiveRegion(filter)} aria-pressed={activeRegion === filter}>{filter === 'All' ? 'All artwork' : filter}</button>)}
   </div>
   <label className="gallery-search"><span className="sr-only">Search artwork</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search the collection" /></label>
  </div>
  {filtered.length ? <div className="interactive-art-grid">{filtered.map(item => <button className="interactive-art-card" key={item.id} type="button" onClick={() => setSelected(item)} aria-label={`View ${item.title}${item.dimensions ? `, ${item.dimensions}` : ''}, ${item.priceUsd !== undefined ? formatPrice(item.priceUsd) : 'Price on request'}`}><span className="art-image-wrap"><img src={item.image} alt={item.alt} loading="lazy"/><span className="art-view-hint">View artwork ↗</span></span><span className="interactive-art-meta"><span className="eyebrow">{item.region} · {item.medium}</span><strong>{item.title}</strong>{item.dimensions && <span className="gallery-art-dimensions">{item.dimensions}</span>}<span className={item.priceUsd !== undefined ? "gallery-art-price" : "gallery-art-price-request"}>{item.priceUsd !== undefined ? formatPrice(item.priceUsd) : "Price on request"}</span>{item.year && <small>{item.year}</small>}</span></button>)}</div> :
   <div className="gallery-empty-state"><span className="gallery-empty-mark">BH</span><p className="eyebrow">THE COLLECTION IS BEING PREPARED</p><h3>{artworks.length ? 'No artwork matches this search.' : 'Original paintings belong here.'}</h3><p>{artworks.length ? 'Try another title or collection filter.' : 'The live site currently contains a graphic placeholder rather than uploaded painting photographs. The gallery is ready; original artwork images can now be added directly to this website so visitors can browse them here.'}</p>{(search || activeRegion !== (region ?? 'All')) && <button type="button" className="gallery-reset" onClick={() => { setSearch(''); setActiveRegion(region ?? 'All'); }}>Reset filters</button>}</div>}
  {selected && <div className="art-lightbox" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelected(null); }}><div className="art-lightbox-panel" role="dialog" aria-modal="true" aria-label={selected.title}><button className="lightbox-close" type="button" onClick={() => setSelected(null)} aria-label="Close artwork viewer">×</button><div className="lightbox-image"><img src={selected.image} alt={selected.alt}/></div><div className="lightbox-details"><p className="eyebrow">{selected.region} · {selected.medium}</p><h2>{selected.title}</h2>{selected.dimensions && <p className="lightbox-dimensions">{selected.dimensions}</p>}{selected.priceUsd !== undefined ? <p className="lightbox-price">{formatPrice(selected.priceUsd)}</p> : <p className="lightbox-price-request">Price on request</p>}{selected.year && <p>{selected.year}</p>}{selected.description && <section className="artwork-story" aria-label="Artwork story"><h3>The story</h3><p>{selected.description}</p></section>}{selected.priceUsd !== undefined && <div className="art-purchase-actions"><button className="button button-dark" type="button" disabled={!cart.ready || cart.ids.includes(selected.id)} onClick={()=>cart.add(selected.id)}>{cart.ids.includes(selected.id)?'Added to cart ✓':'Add to cart'}</button><a className="button cart-outline" href="/cart" onClick={()=>setSelected(null)}>View cart ({cart.ids.length}) ↗</a></div>}<a className="under-link art-inquiry" href={`/contact?artwork=${encodeURIComponent(selected.id)}#inquiry`}>Inquire about this artwork ↗</a></div></div></div>}
 </section>;
}

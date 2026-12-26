export const site = {
 name: 'The Baker Highwaymen Legacy',
 artist: 'Hezekiah Baker Jr.',
 url: 'https://www.thebakerhighwaymenlegacy.com',
 tagline: 'Two generations. One artistic legacy.',
 press: 'https://www.bangordailynews.com/2023/07/18/bangor-metro/broad-strokes/',
 email: '',
 socials: { instagram: '', facebook: '', pinterest: '', youtube: '', tiktok: '' },
};
export const nav = [
 { href: '/', label: 'Home' },
 { href: '/gallery', label: 'Gallery' },
 { href: '/hezekiah-baker-jr', label: 'The Artist' },
 { href: '/legacy', label: 'The Legacy' },
 { href: '/florida-landscapes', label: 'Florida' },
 { href: '/maine-landscapes', label: 'Maine' },
 { href: '/collector-guide', label: 'Collector Guide' },
 { href: '/contact', label: 'Contact' },
];
export type Artwork = {
 id: string;
 title: string;
 region: 'Florida' | 'Maine';
 medium: string;
 image: string;
 alt: string;
 description?: string;
 year?: string;
};
export const artworks: Artwork[] = [];

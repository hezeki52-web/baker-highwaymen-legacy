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
export const artworks: Artwork[] = [
 { id: 'img-2769', title: 'Florida River at Sunset', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2769.jpeg', alt: 'Florida River at Sunset — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2771', title: 'Golden Light on the Marsh', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2771.jpeg', alt: 'Golden Light on the Marsh — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2773', title: 'Lone Pine at Dusk', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2773.jpeg', alt: 'Lone Pine at Dusk — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2775', title: 'Tropical Evening Glow', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2775.jpeg', alt: 'Tropical Evening Glow — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2777', title: 'Everglades Sunset', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2777.jpeg', alt: 'Everglades Sunset — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2779', title: 'Palm Along the Shore', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2779.jpeg', alt: 'Palm Along the Shore — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2781', title: 'Poinciana in Bloom', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2781.jpeg', alt: 'Poinciana in Bloom — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2783', title: 'Moonlit Palm', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2783.jpeg', alt: 'Moonlit Palm — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2785', title: 'Rosewater Florida Sky', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2785.jpeg', alt: 'Rosewater Florida Sky — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2787', title: 'Mountain River', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2787.jpeg', alt: 'Mountain River — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2791', title: 'Autumn Waterfall', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2791.jpeg', alt: 'Autumn Waterfall — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2794', title: 'Mountain Reflection', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2794.jpeg', alt: 'Mountain Reflection — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2796', title: 'Quiet Lake at Sunset', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2796.jpeg', alt: 'Quiet Lake at Sunset — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2798', title: 'Maine Woodland Shore', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2798.jpeg', alt: 'Maine Woodland Shore — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2800', title: 'Sail on the Lake', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2800.jpeg', alt: 'Sail on the Lake — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2802', title: 'Winter Barn', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2802.jpeg', alt: 'Winter Barn — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2804', title: 'Autumn Lake', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2804.jpeg', alt: 'Autumn Lake — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2806', title: 'Blue Hour Coast', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2806.jpeg', alt: 'Blue Hour Coast — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2808', title: 'Old Barn in Winter', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2808.jpeg', alt: 'Old Barn in Winter — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2810', title: 'Golden Florida Coast', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2810.jpeg', alt: 'Golden Florida Coast — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2812', title: 'Florida Marshland', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2812.jpeg', alt: 'Florida Marshland — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2814', title: 'Fiery River Sunset', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2814.jpeg', alt: 'Fiery River Sunset — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2816', title: 'Family at Sunset', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2816.jpeg', alt: 'Family at Sunset — original landscape painting by Hezekiah Baker Jr.' }
];

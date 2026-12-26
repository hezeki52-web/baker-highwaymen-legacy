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
 priceUsd?: number;
 dimensions?: string;
};
export const artworks: Artwork[] = [
 { id: 'img-2769', title: 'Serenade of the St. Lucie Palms', region: 'Florida', medium: 'Oil on hard Ampersand board', image: '/images/IMG_2769.jpeg', alt: 'Serenade of the St. Lucie Palms — original landscape painting by Hezekiah Baker Jr.', dimensions: '16" × 20"', priceUsd: 600 },
 { id: 'img-2771', title: 'Basking Palms', region: 'Florida', medium: 'Oil on Ampersand panel', image: '/images/IMG_2771.jpeg', alt: 'Basking Palms — original landscape painting by Hezekiah Baker Jr.', dimensions: '12" × 16"', priceUsd: 400 },
 { id: 'img-2773', title: 'Vibrant Inlets', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2773.jpeg', alt: 'Vibrant Inlets — original landscape painting by Hezekiah Baker Jr.', dimensions: '12" × 24"', priceUsd: 800 },
 { id: 'img-2775', title: 'Solitude on the Indian River', region: 'Florida', medium: 'Oil on hard Ampersand board', image: '/images/IMG_2775.jpeg', alt: 'Solitude on the Indian River — original landscape painting by Hezekiah Baker Jr.', dimensions: '12" × 16"', priceUsd: 400 },
 { id: 'img-2777', title: 'Indian River Glow', region: 'Florida', medium: 'Oil on Ampersand panel', image: '/images/IMG_2777.jpeg', alt: 'Indian River Glow — original landscape painting by Hezekiah Baker Jr.', dimensions: '12" × 16"', priceUsd: 400 },
 { id: 'img-2779', title: 'St. Lucie Shoreline', region: 'Florida', medium: 'Oil on canvas board', image: '/images/IMG_2779.jpeg', alt: 'St. Lucie Shoreline — original landscape painting by Hezekiah Baker Jr.', dimensions: '9" × 12"', priceUsd: 200 },
 { id: 'img-2781', title: 'Flame of the Poinciana', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2781.jpeg', alt: 'Flame of the Poinciana — original landscape painting by Hezekiah Baker Jr.', dimensions: '10" × 20"', priceUsd: 700 },
 { id: 'img-2783', title: 'Whispering Winds of the St. Lucie', region: 'Florida', medium: 'Oil on Ampersand panel', image: '/images/IMG_2783.jpeg', alt: 'Whispering Winds of the St. Lucie — original landscape painting by Hezekiah Baker Jr.', dimensions: '11" × 14"', priceUsd: 300 },
 { id: 'img-2785', title: 'Serenity in the Shallows', region: 'Florida', medium: 'Oil on Ampersand panel', image: '/images/IMG_2785.jpeg', alt: 'Serenity in the Shallows — original landscape painting by Hezekiah Baker Jr.', dimensions: '12" × 16"', priceUsd: 400 },
 { id: 'img-2787', title: 'Mountain River', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2787.jpeg', alt: 'Mountain River — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2791', title: 'Autumn Waterfall', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2791.jpeg', alt: 'Autumn Waterfall — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2794', title: 'Mountain Reflection', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2794.jpeg', alt: 'Mountain Reflection — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2796', title: 'Quiet Lake at Sunset', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2796.jpeg', alt: 'Quiet Lake at Sunset — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2798', title: 'Maine Woodland Shore', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2798.jpeg', alt: 'Maine Woodland Shore — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2800', title: 'Cruising the Coastal Inlet', region: 'Maine', medium: 'Oil on panel', image: '/images/IMG_2800.jpeg', alt: 'Cruising the Coastal Inlet — original landscape painting by Hezekiah Baker Jr.', dimensions: '12" × 16"', priceUsd: 400 },
 { id: 'img-2802', title: 'Winter Barn', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2802.jpeg', alt: 'Winter Barn — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2804', title: 'Autumn Lake', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2804.jpeg', alt: 'Autumn Lake — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2806', title: 'Blue Hour Coast', region: 'Maine', medium: 'Oil on canvas', image: '/images/IMG_2806.jpeg', alt: 'Blue Hour Coast — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2810', title: 'Golden Florida Coast', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2810.jpeg', alt: 'Golden Florida Coast — original landscape painting by Hezekiah Baker Jr.' },
 { id: 'img-2812', title: 'St. Lucie Solitude', region: 'Florida', medium: 'Oil on linen panel', image: '/images/IMG_2812.jpeg', alt: 'St. Lucie Solitude — original landscape painting by Hezekiah Baker Jr.', dimensions: '18" × 18"', priceUsd: 650 },
 { id: 'img-2814', title: 'Copper Marshes', region: 'Florida', medium: 'Oil on linen panel', image: '/images/IMG_2814.jpeg', alt: 'Copper Marshes — original landscape painting by Hezekiah Baker Jr.', dimensions: '18" × 18"', priceUsd: 650 },
 { id: 'img-2816', title: 'Family at Sunset', region: 'Florida', medium: 'Oil on canvas', image: '/images/IMG_2816.jpeg', alt: 'Family at Sunset — original landscape painting by Hezekiah Baker Jr.' }
];

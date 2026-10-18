import { SITE } from '~/config.mjs';

export const toAbsoluteUrl = (path) => new URL(path, SITE.origin).href;

// schema.org Book + Product markup so search engines understand the page sells a digital book
export function bookJsonLd({ name, description, url, image, price }) {
	return {
		'@context': 'https://schema.org',
		'@type': ['Book', 'Product'],
		name,
		description,
		url,
		image: toAbsoluteUrl(image),
		inLanguage: 'en',
		bookFormat: 'https://schema.org/EBook',
		author: {
			'@type': 'Person',
			name: SITE.author,
			url: 'https://lirantal.com',
		},
		offers: {
			'@type': 'Offer',
			price: price.replace(/[^0-9.]/g, ''),
			priceCurrency: 'USD',
			availability: 'https://schema.org/InStock',
			url,
		},
	};
}

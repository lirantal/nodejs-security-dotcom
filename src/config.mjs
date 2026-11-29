const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const promotions = new Map([
	['E3MZY0OA', { percentage: 15 }],
	['U5NZI3MW', { percentage: 30, books: ['CodeInjection'] }],
	['U5MZE4OA', { percentage: 45, books: ['CommandInjection', 'PathTraversal', 'EssentialNodejsSecurity', 'WebSecurityHeaders'] }],
	['GYNDQ0OQ', { percentage: 30, books: ['bundle'] }],
	['C1MZE0OA', { percentage: 50, books: ['EssentialNodejsSecurity'] }],
]);

export function formatBookPrice(cents) {
	return usd.format(cents / 100);
}

export function buildCheckoutLink(link, discountCode) {
	if (!discountCode) return link;
	const url = new URL(link);
	url.searchParams.set('discount_code', discountCode);
	return url.href;
}

export function buildBookPricing({ discountCode, bookId }) {
	const book = STORE[bookId];
	const requestedCode = discountCode?.toUpperCase();
	const requested = promotions.get(requestedCode);
	const applies = requested && (!requested.books || requested.books.includes(bookId));
	const appliedCode = applies ? requestedCode : book.defaultDiscount ?? (requestedCode ? 'E3MZY0OA' : '');
	const discountPercentage = promotions.get(appliedCode)?.percentage ?? 0;
	const discount = Math.round(book.price * discountPercentage / 100);
	return {
		discountCode: appliedCode,
		discountPercentage,
		priceBeforeDiscount: discount ? formatBookPrice(book.price) : '',
		priceAfterDiscount: formatBookPrice(book.price - discount),
		linkBuy: buildCheckoutLink(book.linkBuy, appliedCode),
	};
}

export const STORE = {
	bundle: {
		price: 17280,
		defaultDiscount: 'GYNDQ0OQ',
		linkBuy: 'https://www.creem.io/product/prod_7aixvWAqDOZua3Sx7uh0wQ',
	},

	bunSecurityGuide: {
		price: 7500,
		linkBuy: 'https://www.creem.io/product/prod_4i0ZdHCZTw4moupoJm3aEO',
	},

	CommandInjection: {
		price: 5760,
		sampleBookLink: 'https://www.creem.io/product/prod_7YlAEq1TZm0mxDzkaezPx',
		linkBuy: 'https://www.creem.io/product/prod_GbB46zvivCM0GFevnglpN',
	},

	PathTraversal: {
		price: 5760,
		linkBuy: 'https://www.creem.io/product/prod_2i7t49Zt2rMtgiam51uV9U',
	},

	CodeInjection: {
		price: 5760,
		linkBuy: 'https://www.creem.io/product/prod_162BQfHuIk0C1WpHzw6ivC',
	},

	EssentialNodejsSecurity: {
		price: 2999,
		linkBuy: 'https://www.creem.io/product/prod_1kGfbnqvDxQNX126US2LXV',
	},

	WebSecurityHeaders: {
		price: 2999,
		linkBuy: 'https://www.creem.io/product/prod_4ORQWRQqdDKfSsz4irEGnz',
	},

};

export const PROFILE = {
	supportEmail: 'liran@lirantal.com',
	githubURL: 'https://github.com/lirantal',
	twitterURL: 'https://twitter.com/liran_tal',
	twitterHandle: 'liran_tal',
	linkedinURL: 'https://www.linkedin.com/in/talliran',
	mastodonURL: 'https://infosec.exchange/@lirantal',
};

export const FOOTER = {
	columns: [
		{
			title: 'Open Source Projects',
			items: [
				{
					title: 'dockly',
					link: 'https://github.com/lirantal/dockly',
				},
				{
					title: 'lockfile-lint',
					link: 'https://github.com/lirantal/lockfile-lint',
				},
				{
					title: 'is-website-vulnerable',
					link: 'https://github.com/lirantal/is-website-vulnerable',
				},
				{
					title: 'npq',
					link: 'https://github.com/lirantal/npq',
				},
				{
					title: 'Node.js CLI apps best practices',
					link: 'https://github.com/lirantal/nodejs-cli-apps-best-practices',
				},
				{
					title: 'awesome-nodejs-security',
					link: 'https://github.com/lirantal/awesome-nodejs-security',
				},
			],
		},
		{
			title: 'Published Author',
			items: [
				{
					title: 'Essential Node.js Security',
					link: 'https://leanpub.com/essential-nodejs-security',
				},
				{
					title: "O'Reilly Serverless Security",
					link: 'https://www.oreilly.com/library/view/serverless-security/9781492082538/',
				},
				// {
				// 	// @TODO update data
				// 	title: 'HTTP Security Headers',
				// 	link: ''
				// }
			],
		},
		{
			title: 'Awards',
			items: [
				{
					title: 'GitHub Star 2023',
					link: 'https://stars.github.com/profiles/lirantal/',
					// icon: 'emojione:glowing-star',
				},
				{
					title: 'Pathfinder Award for Security',
					link: 'https://openjsf.org/blog/openjs-world-2022-heres-what-you-missed',
					// icon: 'logos:openjs-foundation-icon',
				},
				{
					title: 'GitHub Star 2022',
					link: 'https://stars.github.com/profiles/lirantal/',
					// icon: 'emojione:glowing-star',
				},
				{
					title: 'GitHub Star 2021',
					link: 'https://stars.github.com/profiles/lirantal/',
					// icon: 'emojione:glowing-star',
				},
			],
		},
	],
};

export const SITE = {
	name: 'NodeJS Security & NodeJS Secure Coding',
	author: 'Liran Tal',

	origin: 'https://www.nodejs-security.com',
	basePathname: '/',

	title: 'Node.js Security starts with Node.js Secure Coding',
	description:
		'Hands-on Node.js security books: learn to find, exploit, and fix command injection, path traversal, and code injection in real-world vulnerable npm packages.',
};

export const BLOG = {
	disabled: false,
	postsPerPage: 10,

	blog: {
		disabled: false,
		pathname: 'blog', // blog main path, you can change this to "articles" (/articles)
	},

	newsletter: {
		disabled: false,
		pathname: 'newsletter', // blog main path, you can change this to "articles" (/articles)
	},

	post: {
		disabled: false,
		pathname: 'blog', // empty for /some-post, value for /pathname/some-post
	},

	category: {
		disabled: false,
		pathname: 'category', // set empty to change from /category/some-category to /some-category
	},

	tag: {
		disabled: false,
		pathname: 'tag', // set empty to change from /tag/some-tag to /some-tag
	},
};

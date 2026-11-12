import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';
import { SITE } from './src/config.mjs';
import mdx from '@astrojs/mdx';
import solid from '@astrojs/solid-js';
import remarkToc from 'remark-toc';
import { remarkReadingTime } from './src/utils/remark-frontmatter-extensions.mjs';
import vercel from '@astrojs/vercel';
import cloudflare from '@astrojs/cloudflare';

const isCloudflare = process.env.ASTRO_DEPLOY_TARGET === 'cloudflare';
import vue from '@astrojs/vue';
import AutoImport from 'astro-auto-import';
import icon from 'astro-icon';
import embed from 'astro-embed/integration';

import { CopyFilesPlugin } from './copy-files.ts';

import starlight from '@astrojs/starlight';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
	// Astro uses this full URL to generate your sitemap and canonical URLs in your final build
	site: SITE.origin,
	base: SITE.basePathname,
	output: 'static',
	adapter: isCloudflare
		? cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' })
		: vercel(),
	// No routes use sessions. Avoid provisioning an unused KV namespace.
	...(isCloudflare ? { session: { driver: { entrypoint: 'unstorage/drivers/memory' } } } : {}),
	trailingSlash: 'never',
	redirects: {
		'/business': '/security-training',
		'/enterprise': '/security-training',
	},
	integrations: [
		sitemap({
			changefreq: 'daily',
			lastmod: new Date(),
		}) /* Disable this integration if you don't use Google Analytics (or other external script). */,
		partytown({
			config: {
				forward: ['dataLayer.push'],
			},
		}),
		starlight({
			title: 'Learn Node.js Security',
			sidebar: [
				{ label: 'Home', link: '/learn' },
				{
					label: 'Node.js Runtime Security',
					autogenerate: { directory: 'learn/nodejs-runtime-security' },
				},
				// {
				// 	label: 'Docker Node.js Security',
				// 	autogenerate: { directory: 'learn/docker-nodejs-security' },
				// },
				// {
				// 	label: 'Supply Chain Security',
				// 	autogenerate: { directory: 'learn/supply-chain-security' },
				// },
			],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/lirantal' },
				{ icon: 'twitter', label: 'Twitter', href: 'https://twitter.com/liran_tal' },
			],
			disable404Route: true,
			customCss: ['src/assets/styles/starlight.css'],
			// sidebar: [
			// 	{ label: 'Home', link: '/learn' },
			// 	{
			// 		label: 'Node.js Runtime Security',
			// 		items: [
			// 			{ label: 'Node.js Security Best Practices', link: '/learn/nodejs-security/nodejs-security-best-practices' },
			// 		],
			// 	},
			// ],
		}),
		solid(),
		vue(),
		AutoImport({
			imports: ['./src/components/widgets/BlogCallToAction.vue', './src/components/widgets/BlogCallToActionBun.vue'],
		}),
		embed(),
		mdx(),
		icon({
			include: {
				tabler: ['*'],
				'flat-color-icons': [
					'template',
					'gallery',
					'approval',
					'document',
					'advertising',
					'currency-exchange',
					'voice-presentation',
					'business-contact',
					'database',
				],
			},
		}),
		...(!isCloudflare ? [CopyFilesPlugin()] : []),
	],

	vite: {
		plugins: [tailwindcss()],
		resolve: {
			alias: {
				'~': path.resolve(__dirname, './src'),
			},
		},
	},
	image: {
		service: {
			entrypoint: 'astro/assets/services/sharp',
		},
	},
	markdown: {
		remarkPlugins: [remarkToc, remarkReadingTime],
		extendDefaultPlugins: true,
	},
});

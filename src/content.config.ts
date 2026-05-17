import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const newsletterCollection = defineCollection({
	loader: glob({ pattern: ['**/*.md', '**/*.mdx'], base: './src/content/newsletter' }),
});

const postCollection = defineCollection({
	loader: glob({ pattern: ['**/*.md', '**/*.mdx'], base: './src/data/blog' }),
});

export const collections = {
	post: postCollection,
	newsletter: newsletterCollection,
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
};

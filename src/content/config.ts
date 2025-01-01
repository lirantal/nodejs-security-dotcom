import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';


const newsletterCollection = defineCollection({ /* ... */ });

const postCollection = defineCollection({
  loader: glob({ pattern: ['**/*.md', '**/*.mdx'], base: './src/data/blog' }),

  // This schema should match your existing blog post frontmatter
  // schema: z.object({
  //   title: z.string(),
  //   description: z.string().optional(),
  //   category: z.string().optional(),
  //   publishDate: z.date().or(z.string()),
  //   // Add other frontmatter fields you use
  // })
});

// with schema:
// 2. Define a `type` and `schema` for each collection
// const blogCollection = defineCollection({
//     type: 'content', // v2.5.0 and later
//     schema: z.object({
//       title: z.string(),
//       tags: z.array(z.string()),
//       image: z.string().optional(),
//     }),
//   });

// Export a single `collections` object to register your collection(s)
// This key should match your collection directory name in "src/content"
export const collections = {
  'post': postCollection,
  'newsletter': newsletterCollection,
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
};
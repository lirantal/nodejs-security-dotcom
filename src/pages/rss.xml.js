import { getRssString } from '@astrojs/rss';

import { SITE, BLOG } from '~/config.mjs';
import { fetchPosts } from '~/utils/blog';
import { getPermalink } from '~/utils/permalinks';

export const GET = async () => {
	if (BLOG.disabled) {
		return new Response(null, {
			status: 404,
			statusText: 'Not found',
		});
	}

	const posts = await fetchPosts();

	const rss = await getRssString({
		title: `${SITE.name}'s Blog`,
		description: SITE.description,
		site: import.meta.env.SITE,
		items: posts.map((post) => {
			console.log(post.permalink);
			return {
				// link: getPermalink(post.permalink, 'post'),
				link: post.permalink,
				title: post.title,
				description: post.description,
				pubDate: post.pubDate,
			};
		}),
		trailingSlash: SITE.trailingSlash,
	});

	return new Response(rss, {
		headers: {
			'Content-Type': 'application/xml',
		},
	});
};

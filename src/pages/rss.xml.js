import rss from '@astrojs/rss';
import { SITE, BLOG } from '~/config.mjs';
import { fetchPosts } from '~/utils/blog';
import { getPermalink } from '~/utils/permalinks';

export async function GET(context) {
	if (BLOG.disabled) {
		return new Response(null, {
			status: 404,
			statusText: 'Not found',
		});
	}

	const posts = await fetchPosts();

	return rss({
		title: `${SITE.name}'s Blog`,
		description: SITE.description,
		site: context.site ?? SITE.origin,
		items: posts.map((post) => ({
			link: getPermalink(post.slug, 'post'),
			title: post.title,
			description: post.description,
			pubDate: post.pubDate,
		})),
		trailingSlash: SITE.trailingSlash,
	});
}

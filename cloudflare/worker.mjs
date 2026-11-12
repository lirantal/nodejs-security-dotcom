import astro from '../dist/server/entry.mjs';
import media from './media-manifest.json' with { type: 'json' };
import { serveMedia } from './media.mjs';

export default {
  async fetch(request, env, context) {
    const entry = media[new URL(request.url).pathname];
    if (entry) return serveMedia(request, env.MEDIA, entry);
    return astro.fetch(request, env, context);
  },
};

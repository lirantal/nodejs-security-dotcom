import astro from '../dist/server/entry.mjs';
import media from './media-manifest.json' with { type: 'json' };
import { serveMedia } from './media.mjs';
import { upgradeWebsiteHttps } from './https-policy.mjs';

export default {
  async fetch(request, env, context) {
    const redirect = upgradeWebsiteHttps(request);
    if (redirect) return redirect;
    const url = new URL(request.url);
    const entry = media[url.pathname];
    const response = entry
      ? await serveMedia(request, env.MEDIA, entry)
      : await astro.fetch(request, env, context);
    if (url.hostname === 'nodejs-security.com' || url.hostname === 'www.nodejs-security.com') {
      const hardened = new Response(response.body, response);
      hardened.headers.set('Strict-Transport-Security', 'max-age=63072000');
      return hardened;
    }
    return response;
  },
};

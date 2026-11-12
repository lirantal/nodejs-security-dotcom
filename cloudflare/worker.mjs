import astro from '../dist/server/entry.mjs';
import media from './media-manifest.json' with { type: 'json' };
import { serveMedia } from './media.mjs';
import { upgradeWebsiteHttps, legacyWebsiteRedirect } from './https-policy.mjs';

export default {
  async fetch(request, env, context) {
    const redirect = upgradeWebsiteHttps(request) || legacyWebsiteRedirect(request);
    const url = new URL(request.url);
    const entry = media[url.pathname];
    let response = redirect;
    if (!response && entry) response = await serveMedia(request, env.MEDIA, entry);
    if (!response) {
      // Preserve native clean-URL/HEAD behavior without rerendering static pages.
      response = await env.ASSETS.fetch(request);
      if (response.status === 404) response = await astro.fetch(request, env, context);
    }
    if (url.hostname === 'nodejs-security.com' || url.hostname === 'www.nodejs-security.com') {
      const hardened = new Response(response.body, response);
      hardened.headers.set('Strict-Transport-Security', 'max-age=63072000');
      return hardened;
    }
    return response;
  },
};

import redirects from '../data/redirects.json' with { type: 'json' };

const websiteHosts = new Set(['nodejs-security.com', 'www.nodejs-security.com']);

export function upgradeWebsiteHttps(request) {
  const url = new URL(request.url);
  if (url.protocol !== 'http:' || !websiteHosts.has(url.hostname)) return null;
  url.protocol = 'https:';
  url.port = '';
  return new Response(null, {
    status: 308,
    headers: {
      Location: url.href,
      'Cross-Origin-Embedder-Policy': 'credentialless',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Resource-Policy': 'cross-origin',
    },
  });
}

// ASSETS bindings preserve HTML handling but do not execute the _redirects file.
export function legacyWebsiteRedirect(request) {
  const url = new URL(request.url);
  const target = redirects[url.pathname];
  if (!target) return null;
  const destination = new URL(target, url);
  destination.search = url.search;
  return new Response(null, {
    status: 301,
    headers: {
      Location: destination.href,
      'Cross-Origin-Embedder-Policy': 'credentialless',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Resource-Policy': 'cross-origin',
    },
  });
}

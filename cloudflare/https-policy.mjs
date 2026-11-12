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

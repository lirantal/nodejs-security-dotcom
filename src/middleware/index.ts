import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  response.headers.set('Cross-Origin-Embedder-Policy', 'credentialless');
  response.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  response.headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
  // Discount-sensitive SSR responses must not leak between requests.
  if (context.url.pathname === '/books' || context.url.pathname.startsWith('/book/')) {
    response.headers.set('Cache-Control', 'private, no-store');
  }
  if (context.url.hostname.endsWith('.workers.dev')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
});

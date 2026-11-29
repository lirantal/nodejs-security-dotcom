import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://127.0.0.1:8787';
const policies = {
  'cross-origin-embedder-policy': 'credentialless',
  'cross-origin-opener-policy': 'same-origin',
  'cross-origin-resource-policy': 'cross-origin',
};
async function check(path, status = 200, options = {}) {
  const response = await fetch(new URL(path, base), { redirect: 'manual', signal: AbortSignal.timeout(20000), ...options });
  assert.equal(response.status, status, `${path}: status`);
  for (const [key, value] of Object.entries(policies)) {
    assert.equal(response.headers.get(key), value, `${path}: ${key}`);
  }
  console.log(`${response.status} ${options.method || 'GET'} ${path}`);
  return response;
}
function checkoutLinks(html) {
  return Array.from(html.matchAll(/href="(https:\/\/(?:www\.)?creem\.io\/(?:product|payment)\/prod_[^"]+)"/g),
    ([, href]) => new URL(href.replaceAll('&amp;', '&')));
}
const home = await check('/');
const homeHtml = await home.text();
assert.match(homeHtml, /Node\.js/);
assert.ok(checkoutLinks(homeHtml).length);
for (const path of ['/books', '/book/code-injection', '/book/command-injection', '/book/path-traversal', '/book/essential-nodejs-security']) {
  for (const suffix of ['', '?discount_code=MIGRATION_TEST', '?discount_code=U5NZI3MW']) {
    const response = await check(path + suffix);
    assert.match(response.headers.get('cache-control'), /no-store/);
    const html = await response.text();
    const links = checkoutLinks(html);
    assert.ok(links.length, `${path}: Creem purchase links`);
    assert.doesNotMatch(html, /nodejs-security\.lemonsqueezy\.com\/(?:checkout\/)?buy\//);
    if (path === '/books' && suffix) {
      const discountCode = new URLSearchParams(suffix).get('discount_code');
      assert.ok(links.some(link => link.searchParams.get('discount_code') === discountCode));
    }
    if (path === '/book/code-injection' && suffix.includes('U5NZI3MW')) {
      assert.ok(links.some(link => link.searchParams.get('discount_code') === 'U5NZI3MW'));
    }
    if (path === '/book/path-traversal' && suffix.includes('U5NZI3MW')) {
      assert.ok(links.every(link => link.searchParams.get('discount_code') !== 'U5NZI3MW'));
    }
    assert.match(html, /canonical[^>]+nodejs-security\.com/);
  }
  const head = await check(path, 200, { method: 'HEAD' });
  assert.equal(await head.text(), '');
}
for (const path of ['/business?test=1', '/enterprise?test=1']) {
  const response = await fetch(new URL(path, base), { redirect: 'manual' });
  assert.equal(response.status, 301);
  assert.equal(new URL(response.headers.get('location'), base).pathname, '/security-training');
  assert.equal(new URL(response.headers.get('location'), base).search, '?test=1');
  console.log(`301 ${path}`);
}
for (const [path, target] of [['/index.html?x=1', '/?x=1'], ['/learn/index.html?x=1', '/learn?x=1'], ['/learn/?x=1', '/learn?x=1']]) {
  const response = await fetch(new URL(path, base), { redirect: 'manual' });
  assert.equal(response.status, 307, path);
  const location = new URL(response.headers.get('location'), base);
  assert.equal(location.pathname + location.search, target);
}
await check('/migration-route-that-does-not-exist', 404);
for (const path of ['/rss.xml', '/sitemap-index.xml', '/learn', '/games/bingo', '/games/vulnerable-or-not', '/newsletter']) await check(path);
console.log('HTTP contract checks passed. Browser interactions require separate verification.');

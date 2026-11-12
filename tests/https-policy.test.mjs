import test from 'node:test';
import assert from 'node:assert/strict';
import { upgradeWebsiteHttps, legacyWebsiteRedirect } from '../cloudflare/https-policy.mjs';

test('both website hosts upgrade HTTP and preserve encoded path/query', async () => {
  for (const host of ['nodejs-security.com', 'www.nodejs-security.com']) {
    const path = '/book/code-injection?discount_code=A0MZIZMQ&ref=a%2Fb';
    for (const method of ['GET', 'HEAD', 'POST']) {
      const response = upgradeWebsiteHttps(new Request(`http://${host}${path}`, { method }));
      assert.equal(response.status, 308);
      assert.equal(response.headers.get('location'), `https://${host}${path}`);
      assert.equal(await response.text(), '');
    }
  }
});

test('HTTPS, unrelated subdomains and preview hosts are left alone', () => {
  for (const url of ['https://nodejs-security.com/', 'https://www.nodejs-security.com/', 'http://other.nodejs-security.com/', 'http://preview.account.workers.dev/', 'http://nodejs-security.com.example.org/']) {
    assert.equal(upgradeWebsiteHttps(new Request(url)), null, url);
  }
});

test('shared Astro legacy redirects preserve query strings on production and previews', () => {
  for (const host of ['www.nodejs-security.com', 'preview.account.workers.dev']) {
    for (const path of ['/business', '/enterprise']) {
      const response = legacyWebsiteRedirect(new Request(`https://${host}${path}?ref=a%2Fb`));
      assert.equal(response.status, 301);
      assert.equal(response.headers.get('location'), `https://${host}/security-training?ref=a%2Fb`);
    }
  }
  assert.equal(legacyWebsiteRedirect(new Request('https://www.nodejs-security.com/security-training')), null);
});

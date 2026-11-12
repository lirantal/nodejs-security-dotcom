import test from 'node:test';
import assert from 'node:assert/strict';
import { serveMedia } from '../cloudflare/media.mjs';

const content = new TextEncoder().encode('0123456789');
const meta = { size: content.length, httpEtag: '"fixture"', uploaded: new Date('2026-01-01T00:00:00Z') };
const bucket = {
  async head() { return meta; },
  async get(key, options) {
    const { offset = 0, length = content.length } = options?.range || {};
    return { body: content.slice(offset, offset + length) };
  },
};
const media = { key: 'fixture.mp4', type: 'video/mp4' };
const request = (headers = {}, method = 'GET') => new Request('https://test.account.workers.dev/video.mp4', { method, headers });

test('whole video, HEAD, methods, absent object and preview policy', async () => {
  const response = await serveMedia(request(), bucket, media);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), '0123456789');
  assert.equal(response.headers.get('content-type'), 'video/mp4');
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.equal(response.headers.get('accept-ranges'), 'bytes');
  const head = await serveMedia(request({ Range: 'bytes=2-4' }, 'HEAD'), bucket, media);
  assert.equal(head.status, 200);
  assert.equal(head.headers.get('content-length'), '10');
  assert.equal(await head.text(), '');
  assert.equal((await serveMedia(request({}, 'POST'), bucket, media)).status, 405);
  assert.equal((await serveMedia(request(), { async head() { return null; } }, media)).status, 404);
});

test('initial, middle, suffix and open-ended byte ranges stream exact bodies', async () => {
  for (const [range, expected, contentRange] of [
    ['bytes=0-1', '01', 'bytes 0-1/10'],
    ['bytes=3-5', '345', 'bytes 3-5/10'],
    ['bytes=-3', '789', 'bytes 7-9/10'],
    ['bytes=8-', '89', 'bytes 8-9/10'],
    ['bytes=8-99', '89', 'bytes 8-9/10'],
  ]) {
    const response = await serveMedia(request({ Range: range }), bucket, media);
    assert.equal(response.status, 206, range);
    assert.equal(response.headers.get('content-range'), contentRange);
    assert.equal(Number(response.headers.get('content-length')), expected.length);
    assert.equal(await response.text(), expected);
  }
});

test('invalid, unsatisfiable and multipart ranges return 416', async () => {
  for (const range of ['bytes=10-', 'bytes=4-2', 'bytes=-0', 'bytes=-', 'bytes=0-1,4-5', 'bytes=wat']) {
    const response = await serveMedia(request({ Range: range }), bucket, media);
    assert.equal(response.status, 416, range);
    assert.equal(response.headers.get('content-range'), 'bytes */10');
  }
});

test('validators and If-Range protect cache and range semantics', async () => {
  for (const tag of ['"fixture"', 'W/"fixture"', '*', '"other", "fixture"']) {
    assert.equal((await serveMedia(request({ 'If-None-Match': tag }), bucket, media)).status, 304);
  }
  assert.equal((await serveMedia(request({ 'If-Modified-Since': meta.uploaded.toUTCString() }), bucket, media)).status, 304);
  for (const validator of ['"fixture"', meta.uploaded.toUTCString()]) {
    const response = await serveMedia(request({ Range: 'bytes=2-3', 'If-Range': validator }), bucket, media);
    assert.equal(response.status, 206);
    assert.equal(await response.text(), '23');
  }
  for (const validator of ['"old"', 'W/"fixture"', 'Wed, 01 Jan 2025 00:00:00 GMT']) {
    const response = await serveMedia(request({ Range: 'bytes=2-3', 'If-Range': validator }), bucket, media);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), '0123456789');
  }
});

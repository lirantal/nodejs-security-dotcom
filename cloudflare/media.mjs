// Single-range, streaming delivery for the explicitly inventoried public videos.
export async function serveMedia(request, bucket, media) {
  const method = request.method;
  const headers = new Headers({
    'Content-Type': media.type,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=3600',
    'Cross-Origin-Embedder-Policy': 'credentialless',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'cross-origin',
  });
  if (new URL(request.url).hostname.endsWith('.workers.dev')) headers.set('X-Robots-Tag', 'noindex, nofollow');
  if (!['GET', 'HEAD'].includes(method)) {
    headers.set('Allow', 'GET, HEAD');
    return new Response(null, { status: 405, headers });
  }
  const object = await bucket.head(media.key);
  if (!object) return new Response(null, { status: 404, headers });
  const size = object.size;
  headers.set('ETag', object.httpEtag);
  headers.set('Last-Modified', object.uploaded.toUTCString());
  const noneMatch = request.headers.get('If-None-Match');
  const modifiedSince = request.headers.get('If-Modified-Since');
  if ((noneMatch && noneMatch.split(',').some(tag => tag.trim() === '*' || tag.trim().replace(/^W\//, '') === object.httpEtag)) ||
      (!noneMatch && modifiedSince && Date.parse(modifiedSince) >= Math.floor(object.uploaded.getTime() / 1000) * 1000)) {
    return new Response(null, { status: 304, headers });
  }
  let range = method === 'GET' ? request.headers.get('Range') : null;
  const ifRange = request.headers.get('If-Range');
  if (range && ifRange && ifRange !== object.httpEtag &&
      !(Date.parse(ifRange) >= Math.floor(object.uploaded.getTime() / 1000) * 1000)) range = null;
  let offset = 0, length = size;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    let end;
    if (match && (match[1] || match[2])) {
      offset = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
      end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
      if (!match[1] && Number(match[2]) === 0) offset = size;
    }
    if (!match || end === undefined || !Number.isSafeInteger(offset) || !Number.isSafeInteger(end) || offset >= size || offset > end) {
      headers.set('Content-Range', `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }
    length = end - offset + 1;
    headers.set('Content-Range', `bytes ${offset}-${end}/${size}`);
  }
  headers.set('Content-Length', String(length));
  if (method === 'HEAD') return new Response(null, { headers });
  const result = await bucket.get(media.key, range ? { range: { offset, length } } : undefined);
  if (!result) return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  return new Response(result.body, { status: range ? 206 : 200, headers });
}

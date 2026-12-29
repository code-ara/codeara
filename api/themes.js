// Theme preview proxy for code-ara.ir.
// Serves the theme demo pages and their files under /themes/<slug>/ while the
// files stay in the Hugging Face Space mosiam/codeara-themes.
// Rewrites in vercel.json send /themes/<slug>/... here with ?p=<slug>/<rest>.

const ASSET_ORIGIN = 'https://mosiam-codeara-themes.static.hf.space';
const PAGE_ORIGIN = 'https://huggingface.co/spaces/mosiam/codeara-themes/resolve/main';
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
const SEG_RE = /^[A-Za-z0-9_][A-Za-z0-9._-]*$/;

const TYPES = {
  html: 'text/html; charset=utf-8',
  htm: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'application/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8',
  svg: 'image/svg+xml',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
  ico: 'image/x-icon',
  woff: 'font/woff',
  woff2: 'font/woff2',
  ttf: 'font/ttf',
  mp4: 'video/mp4',
  webm: 'video/webm'
};

function typeFor(path, fallback) {
  const m = /\.([A-Za-z0-9]+)$/.exec(path);
  return (m && TYPES[m[1].toLowerCase()]) || fallback || 'application/octet-stream';
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    res.end('Method not allowed');
    return;
  }

  const raw = String((req.query && req.query.p) || '');
  const parts = raw.split('/').filter(Boolean);
  const slug = parts[0] || '';
  const rest = parts.slice(1);

  if (!SLUG_RE.test(slug) || rest.some((s) => !SEG_RE.test(s))) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Not found');
    return;
  }

  // /themes/<slug>/        -> /<slug>.html
  // /themes/<slug>/thumb.jpg -> /themes/<slug>/thumb.jpg
  // /themes/<slug>/<path>  -> /<path>
  let file;
  if (!rest.length) file = `${slug}.html`;
  else if (rest.length === 1 && rest[0] === 'thumb.jpg') file = `themes/${slug}/thumb.jpg`;
  else file = rest.join('/');

  const isPage = /\.html?$/i.test(file);
  const encoded = file.split('/').map(encodeURIComponent).join('/');
  // Pages come from the raw Space files (clean HTML); assets from the static host.
  const upstream = isPage ? `${PAGE_ORIGIN}/${encoded}` : `${ASSET_ORIGIN}/${encoded}`;

  let r;
  try {
    r = await fetch(upstream, { headers: { Accept: '*/*' } });
  } catch (e) {
    res.statusCode = 502;
    res.end('Bad gateway');
    return;
  }

  if (!r.ok) {
    res.statusCode = r.status === 404 ? 404 : 502;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end(r.status === 404 ? 'Not found' : 'Bad gateway');
    return;
  }

  const body = Buffer.from(await r.arrayBuffer());
  res.statusCode = 200;
  res.setHeader('Content-Type', typeFor(file, r.headers.get('content-type')));
  res.setHeader('Content-Length', String(body.length));
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(req.method === 'HEAD' ? undefined : body);
};

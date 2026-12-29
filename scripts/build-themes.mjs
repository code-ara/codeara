#!/usr/bin/env node
// Scans themes/<slug>/theme.json and writes themes/index.json for the themes page.
// Run from the repo root: node scripts/build-themes.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const themesDir = join(root, 'themes');
const slugRe = /^[a-z0-9][a-z0-9-]*$/;
const MAX_PREVIEW_BYTES = 400 * 1024;
const MAX_ZIP_BYTES = 12 * 1024 * 1024;

const findFile = (dir, base, exts) => {
  for (const ext of exts) {
    const name = base + ext;
    if (existsSync(join(dir, name))) return name;
  }
  return '';
};

const items = [];
const warnings = [];

for (const folder of readdirSync(themesDir).sort()) {
  const dir = join(themesDir, folder);
  if (!statSync(dir).isDirectory()) continue;
  const infoPath = join(dir, 'theme.json');
  if (!existsSync(infoPath)) continue;

  let info;
  try {
    info = JSON.parse(readFileSync(infoPath, 'utf8'));
  } catch (err) {
    warnings.push(`${folder}: theme.json is not valid JSON (${err.message})`);
    continue;
  }

  const slug = folder;
  if (!slugRe.test(slug)) {
    warnings.push(`${folder}: folder name must be lowercase Latin letters, digits and dashes`);
    continue;
  }

  const base = `/themes/${folder}/`;
  const resolve = (value, fallbackBase, exts) => {
    if (value) {
      if (value.startsWith('/') || /^https?:\/\//.test(value)) return value;
      return base + value;
    }
    const found = findFile(dir, fallbackBase, exts);
    return found ? base + found : '';
  };

  const preview = resolve(info.preview, 'preview', ['.webp', '.jpg', '.jpeg', '.png']);
  const file = resolve(info.file, slug, ['.zip']) || resolve(info.file, 'theme', ['.zip']);

  if (!info.name) warnings.push(`${folder}: missing "name"`);
  if (!info.desc) warnings.push(`${folder}: missing "desc"`);
  if (!preview) warnings.push(`${folder}: missing preview image (preview.webp)`);
  if (!file) warnings.push(`${folder}: missing theme zip (<slug>.zip)`);

  for (const [label, url, max] of [['preview', preview, MAX_PREVIEW_BYTES], ['zip', file, MAX_ZIP_BYTES]]) {
    if (!url || !url.startsWith('/')) continue;
    const local = join(root, url.slice(1));
    if (!existsSync(local)) warnings.push(`${folder}: ${label} file not found: ${url}`);
    else if (statSync(local).size > max) warnings.push(`${folder}: ${label} is larger than ${Math.round(max / 1024)} KB`);
  }

  const tags = Array.isArray(info.tags) ? info.tags.filter((x) => typeof x === 'string' && x.trim()) : [];

  items.push({
    slug,
    name: typeof info.name === 'string' && info.name ? info.name : slug,
    desc: typeof info.desc === 'string' ? info.desc : '',
    tags,
    price: typeof info.price === 'string' ? info.price : '',
    free: info.free === true,
    demo: typeof info.demo === 'string' ? info.demo : '',
    preview,
    file,
    featured: info.featured === true,
    order: Number.isFinite(info.order) ? info.order : 100,
  });
}

items.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, 'fa'));

writeFileSync(join(themesDir, 'index.json'), JSON.stringify(items, null, 2) + '\n');
console.log(`themes/index.json: ${items.length} theme(s)`);
if (warnings.length) {
  console.warn('warnings:\n - ' + warnings.join('\n - '));
  process.exitCode = 1;
}

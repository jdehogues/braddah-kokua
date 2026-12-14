import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const docs = fileURLToPath(new URL('../docs/', import.meta.url));
const required = ['index.html', 'getting-started.html', 'faq.html', 'support.html', 'releases.html'];
const files = readdirSync(docs).filter(file => file.endsWith('.html'));

for (const file of required) {
  assert(files.includes(file), `Missing page: ${file}`);
}

for (const file of files) {
  const path = join(docs, file);
  const html = readFileSync(path, 'utf8');
  assert.match(html, /<html lang="en">/, file);
  assert.match(html, /<meta name="viewport"/, file);
  assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, file);
  assert.match(html, /<a class="skip" href="#main">/, file);
  assert.match(html, /<main id="main"/, file);
  assert.doesNotMatch(html, /<script\b|<iframe\b|<form\b|src="https?:/i, file);
  for (const [, target] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    if (target.startsWith('#') || target.startsWith('https://')) continue;
    assert(existsSync(join(dirname(path), target)), `${file} links to missing ${target}`);
  }
}
console.log(`Checked ${files.length} pages and their local links and assets.`);

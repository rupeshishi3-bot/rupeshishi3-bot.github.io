// Copies the static site into dist/ for GitHub Pages.
// No bundler, no dependencies: what you see in the repo is what ships.
import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const FILES = ['index.html', 'resume.pdf', 'robots.txt', 'sitemap.xml', 'google70d89b4070742db3.html'];
const DIRS = ['css', 'js'];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const f of FILES) {
  const src = join(root, f);
  if (existsSync(src)) await cp(src, join(dist, f));
}
for (const d of DIRS) {
  await cp(join(root, d), join(dist, d), { recursive: true });
}
console.log('Built static site → dist/');

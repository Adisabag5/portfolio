import { copyFile, access } from 'node:fs/promises';
import { join } from 'node:path';

const OUT = 'dist/portfolio-site/browser';
const from = join(OUT, '404', 'index.html');
const to = join(OUT, '404.html');

try {
  await access(from);
  await copyFile(from, to);
  console.log('emit-404: wrote 404.html');
} catch {
  console.error('emit-404: no prerendered /404 route found — static host will fall back to 200s');
  process.exitCode = 1;
}

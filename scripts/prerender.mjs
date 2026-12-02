import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, '.ssr-tmp');

try {
  const entryPath = path.join(ssrDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(entryPath).href);
  const appHtml = render();

  const indexPath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(indexPath, 'utf-8');
  const marker = '<div id="root"></div>';

  if (!template.includes(marker)) {
    throw new Error('Could not find <div id="root"></div> in dist/index.html');
  }

  const prerendered = template.replace(marker, `<div id="root">${appHtml}</div>`);
  fs.writeFileSync(indexPath, prerendered, 'utf-8');
  console.log(`Prerendered dist/index.html (${appHtml.length} bytes of static HTML)`);
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

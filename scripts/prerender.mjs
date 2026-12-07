// Puts the fully rendered page into dist/index.html so search engines and AI crawlers
// (which often don't run JavaScript) see every word of the site.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const ssr = fs.readdirSync(path.join(root, 'dist-ssr')).find((f) => /^entry-server\.(m?js)$/.test(f));
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', ssr)).href);
const html = render();
const file = path.join(root, 'dist', 'index.html');
const page = fs.readFileSync(file, 'utf8').replace('<div id="root"></div>', `<div id="root">${html}</div>`);
if (!page.includes(html.slice(0, 40))) throw new Error('root div not found');
fs.writeFileSync(file, page);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerendered ${Math.round(html.length / 1024)} KB of HTML into dist/index.html`);

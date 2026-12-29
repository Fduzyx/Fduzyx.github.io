// Rebuilds the Noto Serif heading subsets from the characters actually set in the serif face.
// Usage: npm run build, keep `npm run preview` running, then `npm run fonts:cjk` (add `-- --check` to only compare).
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { launchBrowser } from './browser-utils.mjs';

const site = process.env.TEST_URL || 'http://127.0.0.1:4322/';
const check = process.argv.includes('--check');
const fonts = { 'zh-cn': ['Noto Serif SC', 'noto-serif-sc-subset'], 'zh-tw': ['Noto Serif TC', 'noto-serif-tc-subset'], ja: ['Noto Serif JP', 'noto-serif-jp-subset'] };
const pages = ['', 'research/accelerator/', 'research/gpu-simulation/', 'research/model2gds/', 'credits/'];
const out = 'src/assets/fonts/';
const listFile = `${out}noto-serif-glyphs.json`;
const known = JSON.parse(await readFile(listFile, 'utf8').catch(() => '{}'));
const glyphs = {};

const browser = await launchBrowser();
await Promise.all(Object.keys(fonts).map(async locale => {
  const found = new Set();
  for (const path of pages) {
    const page = await browser.newPage();
    await page.route(url => url.origin !== new URL(site).origin, route => route.abort());
    const response = await page.goto(new URL(`${locale}/${path}`, site).href, { waitUntil: 'domcontentloaded' });
    if (!response?.ok()) throw new Error(`Cannot open ${locale}/${path}`);
    const text = await page.evaluate(() => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let result = '';
      while (walker.nextNode()) {
        const parent = walker.currentNode.parentElement;
        if (parent && !parent.closest('script, style') && getComputedStyle(parent).fontFamily.startsWith('"Newsreader')) result += walker.currentNode.data;
      }
      return result;
    });
    for (const character of text) if (character.codePointAt(0) >= 0x2e80) found.add(character);
    await page.close();
  }
  glyphs[locale] = [...found].sort().join('');
}));
await browser.close();

if (check) {
  const missing = Object.entries(glyphs).map(([locale, text]) => [locale, [...text].filter(character => !(known[locale] ?? '').includes(character)).join('')]).filter(([, text]) => text);
  if (missing.length) { console.error('Heading characters missing from the subsets:', Object.fromEntries(missing)); process.exit(1); }
  console.log('Heading subsets cover every serif character.');
} else {
  await mkdir(out, { recursive: true });
  for (const [locale, [family, name]] of Object.entries(fonts)) {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family.replaceAll(' ', '+')}:wght@400&text=${encodeURIComponent(glyphs[locale])}`, {
      headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140 Safari/537.36' },
    })).text();
    const urls = [...css.matchAll(/url\(([^)]+)\) format\('woff2'\)/g)].map(match => match[1]);
    if (urls.length !== 1) throw new Error(`${family}: expected one subset file, received ${urls.length}`);
    const font = Buffer.from(await (await fetch(urls[0])).arrayBuffer());
    await writeFile(`${out}${name}.woff2`, font);
    console.log(family, [...glyphs[locale]].length, 'characters', Math.round(font.length / 1024), 'KB');
  }
  await writeFile(listFile, `${JSON.stringify(glyphs, null, 2)}\n`);
}

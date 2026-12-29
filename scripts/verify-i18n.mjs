// Every language must carry the same content: same keys, links, figures and numbers as the English pages.
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { en } from '../src/i18n/en.ts';
import { zhCn } from '../src/i18n/zh-cn.ts';
import { zhTw } from '../src/i18n/zh-tw.ts';
import { ja } from '../src/i18n/ja.ts';

const site = new URL(process.env.SITE_URL || 'https://yixuanzhuang.com').origin;
const base = `/${(process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
const locales = [['zh-cn', 'zh-CN', zhCn], ['zh-tw', 'zh-TW', zhTw], ['ja', 'ja', ja]];
const mayBeEmpty = new Set(['latinName']);
const problems = [];

const leaves = (value, path = '') => typeof value === 'string' ? [[path, value]] : Object.entries(value).flatMap(([key, child]) => leaves(child, path ? `${path}.${key}` : key));
const linkKeys = text => [...text.matchAll(/\]\((\w+)\)/g)].map(match => match[1]).sort().join();
const source = new Map(leaves(en));
for (const [locale, , dictionary] of locales) {
  const target = new Map(leaves(dictionary));
  for (const [key, text] of source) {
    const translated = target.get(key);
    if (translated === undefined || (!translated.trim() && !mayBeEmpty.has(key))) problems.push(`${locale}: missing ${key}`);
    else if (linkKeys(text) !== linkKeys(translated)) problems.push(`${locale}: links differ in ${key}`);
  }
  for (const key of target.keys()) if (!source.has(key)) problems.push(`${locale}: unknown ${key}`);
}

const main = html => html.slice(html.indexOf('<main'), html.indexOf('</main>')).replace(/<details class="language-menu"[\s\S]*?<\/details>/g, '');
const text = html => main(html).replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#?\w+;/g, ' ');
const numbers = html => new Set(text(html).match(/\d[\d,]*(?:\.\d+)?/g)?.map(value => value.replace(/,$/, '')));
const attributes = (html, name, locale) => [...main(html).matchAll(new RegExp(`\\s${name}="([^"]+)"`, 'g'))]
  .map(match => match[1].replace(`${base}${locale}/`, base)).filter(value => !/^(?:mailto|data):/.test(value)).sort();
const pages = ['', 'research/accelerator/', 'research/gpu-simulation/', 'research/model2gds/', 'credits/'];
for (const page of pages) {
  const english = await readFile(join('dist', page, 'index.html'), 'utf8');
  assert.ok(english.includes('<html lang="en"'), `English page language: ${page}`);
  for (const [locale, tag] of locales) {
    const html = await readFile(join('dist', locale, page, 'index.html'), 'utf8');
    const where = `${locale}/${page}`;
    if (!html.includes(`<html lang="${tag}"`)) problems.push(`${where}: wrong lang attribute`);
    const present = numbers(html);
    const lost = [...numbers(english)].filter(value => !present.has(value));
    if (text(html).includes('|')) problems.push(`${where}: a line-break mark is visible`);
    if (lost.length) problems.push(`${where}: numbers missing: ${lost.join(' ')}`);
    for (const name of ['href', 'src', 'id']) {
      const [expected, actual] = [attributes(english, name, 'en'), attributes(html, name, locale)];
      if (expected.join('\n') !== actual.join('\n')) problems.push(`${where}: ${name} values differ: ${actual.filter(value => !expected.includes(value)).concat(expected.filter(value => !actual.includes(value))).slice(0, 4).join(' ')}`);
    }
    for (const document of [english, html]) if (!document.includes(`hreflang="${tag}" href="${site}${base}${locale}/${page}"`)) problems.push(`${where}: missing language link`);
  }
}
assert.deepEqual(problems, [], 'Translations are out of step with the English site');
console.log(`Verified ${source.size} strings and ${pages.length} pages in ${locales.length + 1} languages.`);

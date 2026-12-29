import { withBase } from '../lib/paths';
import { en, type Dictionary } from './en';
import { ja } from './ja';
import { zhCn } from './zh-cn';
import { zhTw } from './zh-tw';

/** `code` is the URL prefix; `tag` is the HTML language tag. English stays at the site root. */
export const locales = [
  { code: 'en', tag: 'en', label: 'English' },
  { code: 'zh-cn', tag: 'zh-CN', label: '简体中文' },
  { code: 'zh-tw', tag: 'zh-TW', label: '繁體中文' },
  { code: 'ja', tag: 'ja', label: '日本語' },
] as const;
export type Locale = (typeof locales)[number]['code'];

const dictionaries: Record<Locale, Dictionary> = { en, 'zh-cn': zhCn, 'zh-tw': zhTw, ja };

export const toLocale = (value?: string): Locale => locales.find(({ code }) => code === value)?.code ?? 'en';
export const useText = (value?: string) => dictionaries[toLocale(value)];

/** Site path of a page in one language, e.g. ('ja', 'credits/') → '/ja/credits/'. */
export const localePath = (value?: string, path = '') => {
  const locale = toLocale(value);
  return withBase(locale === 'en' ? path : `${locale}/${path}`);
};

/** The same page in every language; unknown pages (404) fall back to each homepage. */
export const alternates = (pathname: string) => {
  const inner = pathname.slice(withBase().length).replace(/^(?:zh-cn|zh-tw|ja)(?:\/|$)/, '');
  const page = inner.startsWith('404') ? '' : inner;
  return locales.map(locale => ({ ...locale, href: localePath(locale.code, page) }));
};

export const localeRoutes = () =>
  locales.map(({ code }) => ({ params: { locale: code === 'en' ? undefined : code }, props: { locale: code as Locale } }));

/** Plain text for titles and attributes, without the inline break marks. */
export const plain = (text: string) => text.replaceAll('|', '').replaceAll('\n', ' ');
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');

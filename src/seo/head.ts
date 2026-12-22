// Head tags for every page, built from one PageMeta object.
//
// The same tag list is used twice:
//   - at build time, renderHeadHtml() writes it into each pre-rendered
//     index.html (what crawlers and link previews read), and
//   - in the browser, applyHead() updates document.head on client-side
//     navigation, so the live title and meta always match the built HTML.

export const SITE_URL = 'https://tumlet.com';
export const SITE_NAME = 'Tumlet';
export const DEFAULT_IMAGE = `${SITE_URL}/unfurl.png`;

export type JsonLd = Record<string, unknown>;

/** The company, as structured data. Used on every page, so search engines see one complete Organization. */
export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  description: 'Nepali board game company spreading playfulness across Nepal',
  url: `${SITE_URL}/`,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/tumlet-logo.png`, width: 967, height: 266 },
  email: 'tumletgames@gmail.com',
  sameAs: [
    'https://www.instagram.com/tumlet.boardgames/',
    'https://www.youtube.com/@tumlet.boardgames',
  ],
  foundingDate: '2022',
  foundingLocation: { '@type': 'Place', name: 'Kathmandu, Nepal' },
} as const;

/** Article structured data, for blog posts, game night recaps and how-to-play guides. */
export function articleJsonLd(a: {
  type?: 'Article' | 'BlogPosting';
  path: string;
  headline: string;
  description: string;
  image: string;
  /** A person's name. Left out, the article is credited to Tumlet. */
  author?: string;
  published: string;
  modified: string;
  keywords?: string;
}): JsonLd {
  const url = canonicalUrl(a.path);
  return {
    '@context': 'https://schema.org',
    '@type': a.type ?? 'Article',
    headline: a.headline,
    description: a.description,
    image: a.image,
    author: a.author ? { '@type': 'Person', name: a.author, url: canonicalUrl('/about') } : ORGANIZATION,
    datePublished: a.published,
    dateModified: a.modified,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    publisher: ORGANIZATION,
    ...(a.keywords ? { keywords: a.keywords } : {}),
  };
}

export interface PageMeta {
  /** Route path without a trailing slash, e.g. "/about" ("/" for the homepage). */
  path: string;
  title: string;
  description: string;
  /** Absolute URL of the link-preview image. */
  image?: string;
  type?: 'website' | 'article';
  /** Optional different wording for social link previews. */
  socialTitle?: string;
  socialDescription?: string;
  /** Keep the page out of search results (and out of the sitemap). */
  noindex?: boolean;
  /** Set false for pages that must not declare a canonical URL (the 404 page). */
  canonical?: boolean;
  /** ISO date, for articles. */
  publishedTime?: string;
  /** ISO date of the last meaningful edit, for articles. */
  modifiedTime?: string;
  jsonLd?: JsonLd | JsonLd[];
  /** For pages that sell a product: adds the price and stock tags link previews read. */
  product?: { priceNpr: number; availability: 'in stock' | 'out of stock' };
  sitemap?: {
    /** Leave the page out of sitemap.xml even though it can be indexed. */
    exclude?: boolean;
    lastmod?: string;
    changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
    priority?: number;
  };
}

/** "/about/" -> "/about", "" -> "/". */
export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/** Netlify serves each page at its trailing-slash URL, so canonicals use it too. */
export function canonicalUrl(path: string): string {
  const p = normalizePath(path);
  return p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}/`;
}

type HeadTag =
  | { key: string; tag: 'title'; text: string }
  | { key: string; tag: 'meta' | 'link'; attrs: Record<string, string> }
  | { key: string; tag: 'script'; attrs: Record<string, string>; text: string };

// Every tag this module manages. Tags not produced for a page are removed on
// client-side navigation so nothing leaks from the previous page.
const MANAGED_KEYS = [
  'description',
  'robots',
  'canonical',
  'og:site_name',
  'og:type',
  'og:title',
  'og:description',
  'og:url',
  'og:image',
  'article:published_time',
  'article:modified_time',
  'product:price:amount',
  'product:price:currency',
  'product:availability',
  'twitter:card',
  'twitter:title',
  'twitter:description',
  'twitter:image',
  'jsonld',
] as const;

function selectorFor(key: string): string {
  if (key === 'canonical') return 'link[rel="canonical"]';
  if (key === 'jsonld') return 'script#page-jsonld';
  if (key.startsWith('og:') || key.startsWith('article:') || key.startsWith('product:')) return `meta[property="${key}"]`;
  return `meta[name="${key}"]`;
}

function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  // Escape "<" so a value can never close the <script> element early.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function headTags(meta: PageMeta): HeadTag[] {
  const url = canonicalUrl(meta.path);
  const image = meta.image ?? DEFAULT_IMAGE;
  const socialTitle = meta.socialTitle ?? meta.title;
  const socialDescription = meta.socialDescription ?? meta.description;
  const withCanonical = meta.canonical !== false;

  const tags: HeadTag[] = [
    { key: 'title', tag: 'title', text: meta.title },
    { key: 'description', tag: 'meta', attrs: { name: 'description', content: meta.description } },
  ];
  // Indexable pages allow large image previews, so Google can show product photos.
  tags.push({
    key: 'robots',
    tag: 'meta',
    attrs: { name: 'robots', content: meta.noindex ? 'noindex' : 'index, follow, max-image-preview:large' },
  });
  if (withCanonical) {
    tags.push({ key: 'canonical', tag: 'link', attrs: { rel: 'canonical', href: url } });
  }
  tags.push(
    { key: 'og:site_name', tag: 'meta', attrs: { property: 'og:site_name', content: SITE_NAME } },
    {
      key: 'og:type',
      tag: 'meta',
      attrs: { property: 'og:type', content: meta.type ?? (meta.product ? 'product' : 'website') },
    },
    { key: 'og:title', tag: 'meta', attrs: { property: 'og:title', content: socialTitle } },
    { key: 'og:description', tag: 'meta', attrs: { property: 'og:description', content: socialDescription } },
  );
  if (withCanonical) {
    tags.push({ key: 'og:url', tag: 'meta', attrs: { property: 'og:url', content: url } });
  }
  tags.push({ key: 'og:image', tag: 'meta', attrs: { property: 'og:image', content: image } });
  if (meta.publishedTime) {
    tags.push({
      key: 'article:published_time',
      tag: 'meta',
      attrs: { property: 'article:published_time', content: meta.publishedTime },
    });
  }
  if (meta.modifiedTime) {
    tags.push({
      key: 'article:modified_time',
      tag: 'meta',
      attrs: { property: 'article:modified_time', content: meta.modifiedTime },
    });
  }
  if (meta.product) {
    tags.push(
      { key: 'product:price:amount', tag: 'meta', attrs: { property: 'product:price:amount', content: String(meta.product.priceNpr) } },
      { key: 'product:price:currency', tag: 'meta', attrs: { property: 'product:price:currency', content: 'NPR' } },
      { key: 'product:availability', tag: 'meta', attrs: { property: 'product:availability', content: meta.product.availability } },
    );
  }
  tags.push(
    { key: 'twitter:card', tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { key: 'twitter:title', tag: 'meta', attrs: { name: 'twitter:title', content: socialTitle } },
    { key: 'twitter:description', tag: 'meta', attrs: { name: 'twitter:description', content: socialDescription } },
    { key: 'twitter:image', tag: 'meta', attrs: { name: 'twitter:image', content: image } },
  );
  if (meta.jsonLd) {
    tags.push({
      key: 'jsonld',
      tag: 'script',
      attrs: { type: 'application/ld+json', id: 'page-jsonld' },
      text: serializeJsonLd(meta.jsonLd),
    });
  }
  return tags;
}

function escapeText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(value: string): string {
  return escapeText(value).replace(/"/g, '&quot;');
}

/** Head tags as HTML, for the pre-rendered pages. */
export function renderHeadHtml(meta: PageMeta): string {
  return headTags(meta)
    .map((t) => {
      if (t.tag === 'title') return `<title>${escapeText(t.text)}</title>`;
      const attrs = Object.entries(t.attrs)
        .map(([k, v]) => `${k}="${escapeAttr(v)}"`)
        .join(' ');
      if (t.tag === 'script') return `<script ${attrs}>${t.text}</script>`;
      return `<${t.tag} ${attrs} />`;
    })
    .join('\n    ');
}

/** Update document.head in the browser to match a page. */
export function applyHead(meta: PageMeta): void {
  if (typeof document === 'undefined') return;
  const tags = headTags(meta);
  const byKey = new Map(tags.map((t) => [t.key, t]));

  const title = byKey.get('title');
  if (title && title.tag === 'title' && document.title !== title.text) {
    document.title = title.text;
  }

  for (const key of MANAGED_KEYS) {
    const wanted = byKey.get(key);
    const existing = document.head.querySelector(selectorFor(key));
    if (!wanted || wanted.tag === 'title') {
      existing?.remove();
      continue;
    }
    const el = existing ?? document.head.appendChild(document.createElement(wanted.tag));
    for (const [name, value] of Object.entries(wanted.attrs)) {
      if (el.getAttribute(name) !== value) el.setAttribute(name, value);
    }
    if (wanted.tag === 'script' && el.textContent !== wanted.text) {
      el.textContent = wanted.text;
    }
  }
}

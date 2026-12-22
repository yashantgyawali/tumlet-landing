import type { BlogPost } from '../blogs/types';
import { DEFAULT_IMAGE, SITE_URL, articleJsonLd, type PageMeta } from './head';

const MAX_TITLE = 60;

/**
 * Head tags, structured data and sitemap entry for a blog post, all from its
 * frontmatter. Optional frontmatter fields: seoTitle, seoDescription (when the
 * search snippet should differ from the on-page title and excerpt) and
 * updatedAt (sitemap lastmod after an edit).
 */
export function blogPostMeta(post: BlogPost): PageMeta {
  const path = `/blog/${post.slug}`;
  const suffixed = `${post.title} | Tumlet Blog`;
  const title = post.seoTitle ?? (suffixed.length <= MAX_TITLE ? suffixed : post.title);
  const description = post.seoDescription ?? post.excerpt;
  const preview = post.ogImage ?? post.coverImage;
  const image = preview ? `${SITE_URL}${preview}` : DEFAULT_IMAGE;
  const modified = post.updatedAt ?? post.publishedAt;

  return {
    path,
    title,
    description,
    image,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: modified,
    jsonLd: articleJsonLd({
      type: 'BlogPosting',
      path,
      headline: post.title,
      description,
      image,
      author: post.author,
      published: post.publishedAt,
      modified,
      keywords: post.tags?.join(', '),
    }),
    sitemap: { lastmod: modified, changefreq: 'monthly', priority: 0.7 },
  };
}

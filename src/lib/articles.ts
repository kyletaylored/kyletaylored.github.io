import { type CollectionEntry, getCollection } from 'astro:content';

// Posts go live on their date where Kyle lives, not at midnight UTC (which is
// the evening before in Texas).
const SITE_TIME_ZONE = 'America/Chicago';

// en-CA formats as YYYY-MM-DD, so dates compare correctly as strings.
const siteDate = new Intl.DateTimeFormat('en-CA', {
	timeZone: SITE_TIME_ZONE,
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
});

type ArticleData = CollectionEntry<'articles'>['data'];

/** True once an article isn't a draft and its `pubDate` has arrived. */
export function isPublished({ draft, pubDate }: Pick<ArticleData, 'draft' | 'pubDate'>, now = new Date()) {
	// `pubDate` is a plain date parsed as midnight UTC, so read it back in UTC.
	return !draft && pubDate.toISOString().slice(0, 10) <= siteDate.format(now);
}

/**
 * The articles the public site knows about. Use this instead of
 * `getCollection('articles')` so drafts and scheduled posts can't leak into a
 * page, feed, sitemap or image. `astro dev` returns everything, for previewing.
 */
export function getArticles() {
	return getCollection('articles', ({ data }) => import.meta.env.DEV || isPublished(data));
}

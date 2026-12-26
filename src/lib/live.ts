// Live data for links, read once when the site builds: the newest post from a feed, and a
// repository's GitHub stars. If something can't be read (offline, a typo, a rate limit), the build
// carries on: the link keeps the words you wrote, and the build log says what went wrong.
// The deploy workflow rebuilds the page every day, so this stays fresh without a commit.

const cache = new Map<string, Promise<unknown>>();
const once = <T>(key: string, load: () => Promise<T>) => {
  if (!cache.has(key)) cache.set(key, load());
  return cache.get(key) as Promise<T>;
};

async function get(url: string, headers: Record<string, string> = {}) {
  const res = await fetch(url, {
    headers: { 'user-agent': 'Mizar link-in-bio theme (build)', ...headers },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

const warn = (what: string, url: string, err: unknown) =>
  console.warn(`[mizar] Couldn't read ${what} ${url} (${err instanceof Error ? err.message : err}). Using your own words instead.`);

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();

const tag = (xml: string, name: string) => xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'))?.[1];

/** The newest post in an RSS or Atom feed: its title and address. */
export function latestPost(feed: string) {
  return once(`feed:${feed}`, async () => {
    try {
      const xml = await (await get(feed, { accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' })).text();
      const items = [...xml.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi)].map((m) => m[0]);
      const posts = items
        .map((item) => {
          const atomLink =
            item.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i)?.[1] ??
            item.match(/<link(?![^>]*rel=)[^>]*href=["']([^"']+)["']/i)?.[1];
          const url = decode(tag(item, 'link') ?? '') || atomLink || '';
          const date = Date.parse(decode(tag(item, 'pubDate') ?? tag(item, 'published') ?? tag(item, 'updated') ?? tag(item, 'dc:date') ?? ''));
          return { title: decode(tag(item, 'title') ?? ''), url: new URL(decode(url), feed).href, date: Number.isNaN(date) ? 0 : date };
        })
        .filter((p) => p.title && p.url);
      if (posts.length === 0) throw new Error('no posts found');
      // Most feeds list the newest first; sort by date in case one doesn't.
      return posts.reduce((a, b) => (b.date > a.date ? b : a), posts[0]);
    } catch (err) {
      warn('the feed', feed, err);
      return undefined;
    }
  });
}

/** A GitHub repository's star count. Uses GITHUB_TOKEN when it's set (the deploy workflow sets it). */
export function githubStars(repo: string) {
  return once(`github:${repo}`, async () => {
    try {
      const token = process.env.GITHUB_TOKEN;
      const res = await get(`https://api.github.com/repos/${repo}`, {
        accept: 'application/vnd.github+json',
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      });
      const data = (await res.json()) as { stargazers_count?: number };
      if (typeof data.stargazers_count !== 'number') throw new Error('no star count');
      return data.stargazers_count;
    } catch (err) {
      warn('the stars of', repo, err);
      return undefined;
    }
  });
}

/** Whole days from today (UTC) to a date: 0 is today, negative is past. */
export function daysUntil(date: Date) {
  const day = 86_400_000;
  const today = Math.floor(Date.now() / day);
  return Math.floor(date.getTime() / day) - today;
}

/** A date as 2027-03-01, for the page's data attributes. */
export const day = (date?: Date) => date?.toISOString().slice(0, 10);

/** Whether a link's last day has passed. */
export const isOver = (until?: Date) => until !== undefined && daysUntil(until) < 0;

/** Whether a link with from: and until: shows today. Both days are included. */
export function isOn(from?: Date, until?: Date) {
  return (!from || daysUntil(from) <= 0) && !isOver(until);
}

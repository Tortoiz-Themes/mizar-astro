import { getEntry } from 'astro:content';

// The settings from src/data/mizar.yml, already checked by src/content.config.ts.
export async function getSettings() {
  const entry = await getEntry('settings', 'mizar');
  if (!entry) throw new Error('src/data/mizar.yml is missing or empty.');
  return entry.data;
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Adds the site's sub-path (e.g. /links on GitHub Pages) to addresses inside the site.
// Web addresses, mailto: and tel: links are left as they are.
export function href(url: string) {
  return url.startsWith('/') && !url.startsWith('//') ? `${base}${url}` : url;
}

// The grey label's second half: where a link goes.
export function destination(url: string) {
  if (url.includes('://')) return url.split('://')[1].split(/[/?#]/)[0].replace(/^www\./, '');
  if (url.startsWith('mailto:')) return url.slice(7).split('?')[0];
  if (url.startsWith('tel:')) return url.slice(4);
  return '';
}

export function initials(name: string) {
  const words = name.trim().split(/\s+/);
  return (words[0]?.[0] ?? '') + (words.length > 1 ? words[words.length - 1][0] : '');
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The bio's small bit of Markdown: a blank line starts a new paragraph, **text** or *text* is bold,
// [text](url) is a link. Everything else is shown as written (HTML is escaped).
export function bioHtml(bio: string) {
  return bio
    .trim()
    .split(/\n\s*\n/)
    .map((para) => {
      const html = escape(para.trim())
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => `<a href="${href(url)}">${label}</a>`)
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>');
      return `<p>${html}</p>`;
    })
    .join('\n');
}

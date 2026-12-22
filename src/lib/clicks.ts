import { getSettings } from './mizar';

// Names a link for your analytics: { class, attrs } to put on its <a>, so a click is counted as
// "Instagram" or "The book". Both are empty when analytics: isn't set. Google counts clicks to
// other sites by itself, by address, so its links need nothing here.
export async function clickNames() {
  const { analytics } = await getSettings();
  const provider = analytics?.id.trim() ? analytics.provider : undefined;

  return (label: string): { class?: string; attrs: Record<string, string> } => {
    const name = label.trim().replace(/\s+/g, ' ');
    if (!name) return { attrs: {} };
    // Plausible reads the name from a class: + is a space, and = or -- would split it in the wrong place.
    if (provider === 'plausible') return { class: `plausible-event-name=${name.replace(/=/g, ' ').replace(/-{2,}/g, '-').trim().replace(/\s+/g, '+')}`, attrs: {} };
    // Umami's names stop at 50 characters.
    if (provider === 'umami') return { attrs: { 'data-umami-event': [...name].slice(0, 50).join('').trim() } };
    // GoatCounter's can't start with a slash.
    if (provider === 'goatcounter') return { attrs: { 'data-goatcounter-click': name.replace(/^\/+/, ''), 'data-goatcounter-title': name } };
    return { attrs: {} };
  };
}

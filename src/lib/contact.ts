import { getSettings } from './mizar';

// The contact card behind "Save my contact": a vCard 3.0 file, the version iPhone, Android and
// desktop address books all read. Undefined when contact: isn't filled in.
export async function vcard(pageUrl: string | undefined) {
  const { contact, profile } = await getSettings();
  if (!contact) return undefined;
  // One line per field; commas, semicolons and backslashes have a meaning in a vCard, so they're escaped.
  const esc = (s: string) => s.trim().replace(/\s+/g, ' ').replace(/[\\;,]/g, '\\$&');
  const name = contact.name || profile.name;
  // The last word is the family name, so address books can sort by it.
  const words = name.trim().split(/\s+/);
  const family = words.length > 1 ? words.pop()! : '';
  const website = contact.website || pageUrl;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(family)};${esc(words.join(' '))};;;`,
    `FN:${esc(name)}`,
    contact.company && `ORG:${esc(contact.company)}`,
    contact.job && `TITLE:${esc(contact.job)}`,
    contact.phone && `TEL;TYPE=CELL:${esc(contact.phone)}`,
    contact.email && `EMAIL;TYPE=INTERNET:${esc(contact.email)}`,
    website && `URL:${website.trim()}`,
    'END:VCARD',
  ];
  return lines.filter(Boolean).join('\r\n') + '\r\n';
}

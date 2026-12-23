import type { APIRoute, GetStaticPaths } from 'astro';
import { getSettings } from '../lib/mizar';
import { vcard } from '../lib/contact';

// /contact.vcf: the contact card the "Save my contact" button opens. Made only when contact: is filled in.
export const getStaticPaths = (async () => {
  const { contact } = await getSettings();
  return contact ? [{ params: { contact: 'contact' } }] : [];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ site }) =>
  new Response(await vcard(site && new URL(import.meta.env.BASE_URL, site).href), {
    headers: { 'content-type': 'text/vcard; charset=utf-8' },
  });

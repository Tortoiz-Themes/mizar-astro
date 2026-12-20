import type { APIRoute, GetStaticPaths } from 'astro';
import { getSettings } from '../lib/mizar';
import { qrSvg } from '../lib/qr';

// /qr.svg: the QR code on its own, to download and print. Made when qr: isn't false and the
// page's address is known (set url: under site:, or let the GitHub Pages workflow fill it in).
export const getStaticPaths = (async () => {
  const { qr } = await getSettings();
  return qr && import.meta.env.SITE ? [{ params: { qr: 'qr' } }] : [];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ site }) => {
  const code = await qrSvg(site, import.meta.env.BASE_URL);
  return new Response(code?.svg ?? '', { headers: { 'content-type': 'image/svg+xml' } });
};

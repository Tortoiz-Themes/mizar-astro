import type { APIRoute } from 'astro';
import { qrSvg } from '../lib/qr';
export { getStaticPaths } from './[qr].svg';

// /qr-card.svg: the QR code with your address written under it, to print.
export const GET: APIRoute = async ({ site }) => {
  const code = await qrSvg(site, import.meta.env.BASE_URL);
  return new Response(code?.card ?? '', { headers: { 'content-type': 'image/svg+xml' } });
};

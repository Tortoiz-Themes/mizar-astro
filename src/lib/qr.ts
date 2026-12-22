import { domainToUnicode } from 'node:url';
import QRCode from 'qrcode';

// The QR code of your page's address, as an SVG: black on white with a quiet border, so
// every phone camera can read it, in print or on a screen. Undefined when the address isn't known.
export async function qrSvg(site: URL | undefined, base: string) {
  if (!site) return undefined;
  const { href: url, hostname, port, pathname } = new URL(base, site);
  const svg = await QRCode.toString(url, { type: 'svg', errorCorrectionLevel: 'M', margin: 4, color: { dark: '#000000', light: '#ffffff' } });
  // The address as people type it: no https:// and no slash at the end.
  const host = (domainToUnicode(hostname) || hostname) + (port && `:${port}`);
  const address = host + pathname.replace(/\/$/, '');
  return { url, svg, address, card: cardSvg(svg, address, host) };
}

// The same code with the address written under it, for cards and posters: anyone whose
// camera won't scan it can type the address instead.
function cardSvg(svg: string, address: string, host: string) {
  const size = Number(svg.match(/viewBox="0 0 (\d+) /)?.[1]);
  // A long address with a path goes on two lines, and the text shrinks until the longest one fits.
  const lines = address.length > 26 && address !== host ? [host, address.slice(host.length)] : [address];
  const longest = Math.max(...lines.map((l) => [...l].length));
  const font = Math.min(size * 0.075, (size - 4) / (longest * 0.62));
  const height = size + lines.length * font * 1.3 + 2;
  const n = (value: number) => Number(value.toFixed(2));
  const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const text = lines.map((l, i) => `<text x="${n(size / 2)}" y="${n(size - 1 + font * (0.8 + i * 1.3))}">${escape(l)}</text>`).join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${n(height)}"><path fill="#ffffff" d="M0 0h${size}v${n(height)}H0z"/>` +
    svg.replace('<svg ', `<svg width="${size}" height="${size}" `).trim() +
    `<g fill="#000000" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${n(font)}" text-anchor="middle">${text}</g></svg>\n`
  );
}

import QRCode from 'qrcode';

// The QR code of your page's address, as an SVG: black on white with a quiet border, so
// every phone camera can read it, in print or on a screen. Undefined when the address isn't known.
export async function qrSvg(site: URL | undefined, base: string) {
  if (!site) return undefined;
  const url = new URL(base, site).href;
  const svg = await QRCode.toString(url, { type: 'svg', errorCorrectionLevel: 'M', margin: 4, color: { dark: '#000000', light: '#ffffff' } });
  return { url, svg };
}

/**
 * `GET /api/drawn/[kind]/[hex]` — a flat drawing of a garment in one colour, as SVG.
 *
 * Member Threads' own catalog (`@/lib/catalog/local`) points its images here, so a
 * style with no photograph yet still shows as a specific piece in a specific colour.
 * `hex` is six hex digits, no `#`. `?m=&mc=&ms=` adds a club name (see drawnSvg);
 * `?fit=1` crops to the garment (DRAWN_FIT), for the lookbook wall.
 * The answer never changes for a given URL.
 */

import { drawnSvg, isGarmentKind } from '@/lib/catalog/drawn';

export async function GET(request: Request, { params }: { params: Promise<{ kind: string; hex: string }> }): Promise<Response> {
  const { kind, hex } = await params;
  const clean = hex.replace(/\.svg$/i, '');
  if (!isGarmentKind(kind) || !/^[0-9a-f]{6}$/i.test(clean)) {
    return new Response('not found', { status: 404 });
  }
  // Optional decoration: ?m=club name&mc=hex&ms=varsity|script (the lookbook's concept sets).
  const q = new URL(request.url).searchParams;
  const text = (q.get('m') ?? '').slice(0, 24);
  const mc = q.get('mc') ?? '';
  const mark = text && /^[0-9a-f]{6}$/i.test(mc)
    ? { text, color: `#${mc}`, style: q.get('ms') === 'script' ? ('script' as const) : ('varsity' as const) }
    : undefined;
  return new Response(drawnSvg(kind, `#${clean}`, mark, q.get('fit') === '1'), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}

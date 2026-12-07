/**
 * `GET /api/drawn/[kind]/[hex]` — a flat drawing of a garment in one colour, as SVG.
 *
 * Member Threads' own catalog (`@/lib/catalog/local`) points its images here, so a
 * style with no photograph yet still shows as a specific piece in a specific colour.
 * `hex` is six hex digits, no `#`. The answer never changes for a given URL.
 */

import { drawnSvg, isGarmentKind } from '@/lib/catalog/drawn';

export async function GET(_request: Request, { params }: { params: Promise<{ kind: string; hex: string }> }): Promise<Response> {
  const { kind, hex } = await params;
  const clean = hex.replace(/\.svg$/i, '');
  if (!isGarmentKind(kind) || !/^[0-9a-f]{6}$/i.test(clean)) {
    return new Response('not found', { status: 404 });
  }
  return new Response(drawnSvg(kind, `#${clean}`), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}

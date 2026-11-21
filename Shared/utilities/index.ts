import type { AdminPermission, Role } from '../constants';

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

export function hasPermission(
  user: { role: Role; permissions: readonly string[] } | null | undefined,
  permission: AdminPermission,
): boolean {
  if (!user) return false;
  if (user.role === 'super_admin') return true;
  return user.role === 'admin' && user.permissions.includes(permission);
}

export function discountPercent(price: number, mrp: number | null | undefined): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

/** Money helpers — all arithmetic is done in integer paise to avoid floating-point drift. */
export const toPaise = (rupees: number): number => Math.round(rupees * 100);
export const fromPaise = (paise: number): number => paise / 100;
export const multiplyPaise = (unitRupees: number, quantity: number): number => toPaise(unitRupees) * quantity;

/** GST-inclusive price → { base, gst } in paise. */
export function splitGst(inclusivePaise: number, ratePercent: number): { base: number; gst: number } {
  const base = Math.round((inclusivePaise * 100) / (100 + ratePercent));
  return { base, gst: inclusivePaise - base };
}

/**
 * Image widths requested from Cloudflare image resizing. Kept to a few sizes so each photo produces at most
 * five variants (the free plan includes 5,000 unique transformations per month).
 */
export const IMAGE_WIDTHS = [320, 480, 640, 960, 1280] as const;

/** Smallest standard width that covers `pixels` (layout width × device pixel ratio). */
export function imageWidthFor(pixels: number): number {
  return IMAGE_WIDTHS.find((w) => w >= pixels) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
}

/**
 * Cloudflare image-resizing URL: `${cdnOrigin}/cdn-cgi/image/width=640,quality=80,format=auto,fit=scale-down/<source>`.
 * `cdnOrigin` must be a Cloudflare zone with Images → Transformations enabled (not *.workers.dev).
 * Returns `src` unchanged when no origin is configured, for non-http(s) sources, or if `src` is already resized —
 * so with resizing switched off every image keeps loading exactly as before.
 * Images on the same origin are referenced by path; other hosts by absolute URL (that host must be an allowed source).
 */
export function resizedImageUrl(src: string, width: number, cdnOrigin?: string | null, quality = 80): string {
  const origin = cdnOrigin?.trim().replace(/\/+$/, '');
  const parts = /^(https?:\/\/[^/?#]+)(\/[^?#]*)?(\?[^#]*)?/i.exec(src);
  if (!origin || !/^https?:\/\//i.test(origin) || !parts || src.includes('/cdn-cgi/image/')) return src;
  const options = `width=${Math.round(width)},quality=${quality},format=auto,fit=scale-down`;
  const sameOrigin = parts[1]!.toLowerCase() === origin.toLowerCase();
  return sameOrigin ? `${origin}/cdn-cgi/image/${options}${parts[2] ?? '/'}${parts[3] ?? ''}` : `${origin}/cdn-cgi/image/${options}/${src}`;
}

/** `srcset` for an image at the standard widths, or undefined when resizing is off (use plain `src`). */
export function imageSrcSet(src: string | null | undefined, cdnOrigin?: string | null): string | undefined {
  if (!src || resizedImageUrl(src, IMAGE_WIDTHS[0], cdnOrigin) === src) return undefined;
  return IMAGE_WIDTHS.map((w) => `${resizedImageUrl(src, w, cdnOrigin)} ${w}w`).join(', ');
}

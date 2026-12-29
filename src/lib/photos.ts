import { getImage, inferRemoteSize } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const PAYLOAD_URL = import.meta.env.PUBLIC_PAYLOAD_URL || 'https://login.hivconnectcentralnj.com';

// The slots in the admin under Page Photos.
export type PhotoSlot = 'home' | 'getTested' | 'findServices' | 'treatmentCare' | 'supportResources' | 'about';
// Subpages are rows in the same screen's Subpages list, named by their slug.

export interface Photo {
  src: string;
  srcset: string;
  width: number;
  height: number;
  alt: string;
  credit?: string;
  source?: string;
}

export interface StandardPhoto {
  image: ImageMetadata;
  alt: string;
  credit?: string;
  source?: string; // the page the photo came from
}

// What the build can resize. A phone's HEIC file, for one, is not here.
const READABLE = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

let slots: Promise<Record<string, any>> | undefined;
const loadSlots = (): Promise<Record<string, any>> =>
  (slots ??= fetch(`${PAYLOAD_URL}/api/globals/page-photos?depth=1`)
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({})));

async function resize(image: ImageMetadata | string, size: { width: number; height: number }) {
  const widths = [480, 800, 1200, 1600].filter((w) => w < size.width);
  const out = await getImage({
    src: image,
    width: size.width > 1600 ? 1600 : size.width,
    height: size.width > 1600 ? Math.round((size.height * 1600) / size.width) : size.height,
    widths,
    format: 'webp',
    quality: 84,
  });
  return { src: out.src, srcset: out.srcSet.attribute };
}

/**
 * The photo staff chose for a page, or the standard one. A photo that is
 * missing or unreadable falls back too, so a bad upload never stops the site
 * from building.
 */
export async function pagePhoto(slot: PhotoSlot | (string & {}), standard?: StandardPhoto): Promise<Photo | null> {
  const all = await loadSlots();
  const chosen = all[slot] ?? all.subpages?.find((row: any) => row.page === slot);
  const media = chosen?.photo;
  if (media?.url && READABLE.includes(media.mimeType)) {
    try {
      const url = new URL(media.url, PAYLOAD_URL).href;
      const size = await inferRemoteSize(url);
      return {
        ...(await resize(url, size)),
        width: size.width,
        height: size.height,
        alt: media.alt || '',
        credit: chosen.credit || undefined,
      };
    } catch (e) {
      console.error(`Page photo "${slot}" could not be used, showing the standard one:`, e);
    }
  }
  if (!standard) return null;
  const { image, alt, credit, source } = standard;
  return { ...(await resize(image, image)), width: image.width, height: image.height, alt, credit, source };
}

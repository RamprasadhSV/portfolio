import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import log from '../data/photos.json';

export interface PhotoEntry {
  id: string;
  file: string | null;
  place: string;
  monthYear: string;
  group: string | null;
  featured: boolean;
  onHome: boolean;
  postcard: string | null;
  caption: string | null;
  cleared: boolean;
  alt?: string;
  label: string | null;
  tint: string;
  ratio: number;
}

export const photos = log.photos as PhotoEntry[];

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
);

export function getPhoto(id: string | undefined | null): PhotoEntry | undefined {
  if (!id) return undefined;
  return photos.find((p) => p.id === id);
}

/** Resolves the image file for a log entry, or null while it is a placeholder. */
export async function loadImage(entry: PhotoEntry | undefined): Promise<ImageMetadata | null> {
  if (!entry || !entry.file || !entry.cleared) return null;
  const loader = files[`/src/assets/photos/${entry.file}`];
  if (!loader) {
    throw new Error(`photos.json: "${entry.id}" points to src/assets/photos/${entry.file}, which does not exist.`);
  }
  return (await loader()).default;
}

export function altText(entry: PhotoEntry | undefined, fallback = 'Photo'): string {
  if (!entry) return fallback;
  return entry.alt ?? `${entry.place}, ${entry.monthYear}`;
}

export function captionText(entry: PhotoEntry): string {
  return entry.caption ?? `${entry.place} · ${entry.monthYear}`;
}

/** "Place · Year" for the viewer; a visible [Year] placeholder until the date is known. */
export function shortCaption(entry: PhotoEntry): string {
  const year = entry.monthYear.match(/(\d{4})\s*$/)?.[1] ?? '[Year]';
  return `${entry.place} · ${year}`;
}

export interface ViewerItem {
  id: string;
  caption: string;
  short: string;
  alt: string;
  tint: string;
  ratio: number;
  full: string | null;
  thumb: string | null;
}

/** Data the photo viewer needs on the client: a large and a thumbnail version of each photo. */
export async function viewerItem(entry: PhotoEntry): Promise<ViewerItem> {
  const img = await loadImage(entry);
  let full: string | null = null;
  let thumb: string | null = null;
  let ratio = entry.ratio;
  if (img) {
    full = (await getImage({ src: img, width: Math.min(2000, img.width) })).src;
    thumb = (await getImage({ src: img, width: 240 })).src;
    ratio = img.width / img.height;
  }
  return {
    id: entry.id,
    caption: captionText(entry),
    short: shortCaption(entry),
    alt: altText(entry),
    tint: entry.tint,
    ratio,
    full,
    thumb,
  };
}

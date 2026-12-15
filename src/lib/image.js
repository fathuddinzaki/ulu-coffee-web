import { FALLBACK_IMAGE } from './constants';

const EXTERNAL_URL_PATTERN = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

/**
 * Resolve a public asset path against the Vite base URL so images keep
 * working when the app is served from an XAMPP subfolder.
 */
export function resolveAssetUrl(path) {
  const source = (path || '').trim() || FALLBACK_IMAGE;
  if (EXTERNAL_URL_PATTERN.test(source)) return source;
  return `${import.meta.env.BASE_URL}${source.replace(/^\.?\//, '')}`;
}

export function handleImageError(event) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = 'true';
  image.src = resolveAssetUrl(FALLBACK_IMAGE);
}

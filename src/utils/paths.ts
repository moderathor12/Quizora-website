/**
 * Prepends Astro's configured `BASE_URL` to internal paths so routes and assets
 * resolve identically on both root User Pages (`/`) and Project Pages (`/repo/`).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${normalizedBase}${cleanPath}` : normalizedBase;
}

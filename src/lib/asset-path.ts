/** public/ altındaki dosyalar — WP static export basePath ile uyumlu */
export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
  return base ? `${base}${normalized}` : normalized;
}

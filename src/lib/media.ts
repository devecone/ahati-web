export function publicImage(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("https://")) return path;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return null;
  return `${base}/storage/v1/object/public/catalogue/${path}`;
}

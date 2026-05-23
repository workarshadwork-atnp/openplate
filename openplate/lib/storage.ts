// Object storage client placeholder
// Replace with Supabase Storage or Cloudflare R2

export async function uploadFile(_file: File, _path: string) {
  throw new Error("Storage client not configured");
}

export function getPublicUrl(_path: string) {
  throw new Error("Storage client not configured");
}

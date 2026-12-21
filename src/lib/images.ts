const MAX_SIDE = 1600;

function readAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

/** Downscale large images and re-encode as WebP to keep notes light. GIFs are kept as-is (animation). */
async function compress(file: File): Promise<string> {
  if (file.type === 'image/gif') return readAsDataUrl(file);
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, w, h);
  const webp = canvas.toDataURL('image/webp', 0.88);
  // Some browsers silently fall back to PNG; keep whichever is smaller than the original.
  const original = await readAsDataUrl(file);
  return webp.startsWith('data:image/webp') && webp.length < original.length ? webp : scale < 1 ? canvas.toDataURL('image/jpeg', 0.88) : original;
}

/** Uploads an image file and returns its URL (served by the local data API). */
export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('只能上传图片文件');
  const dataUrl = await compress(file);
  const res = await fetch('/api/images', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dataUrl }) });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error ?? '上传失败');
  return json.url as string;
}

/** Replaces local image URLs in markdown with embedded data URIs, so exported notes work offline. */
export async function embedImages(md: string): Promise<string> {
  const urls = [...new Set([...md.matchAll(/\]\((\/api\/images\/[^)\s]+)\)/g)].map((m) => m[1]))];
  let out = md;
  for (const u of urls) {
    try {
      const blob = await (await fetch(u)).blob();
      out = out.split(`(${u})`).join(`(${await readAsDataUrl(blob)})`);
    } catch {
      /* leave link as-is */
    }
  }
  return out;
}

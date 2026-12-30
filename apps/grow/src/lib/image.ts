const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.72;
// Files already this small are sent as they are.
const SKIP_BELOW_BYTES = 300 * 1024;

const readAsDataURL = (file: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });

/**
 * Turns an image file into a data URL, shrinking large photos and
 * screenshots first so the upload stays small on slow connections.
 * Falls back to the original file if anything goes wrong.
 */
export const compressImageToDataURL = async (file: File): Promise<string> => {
  if (!file.type.startsWith('image/') || file.size <= SKIP_BELOW_BYTES) {
    return readAsDataURL(file);
  }
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      MAX_DIMENSION / Math.max(bitmap.width, bitmap.height)
    );
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return readAsDataURL(file);
    // JPEG has no transparency: paint white first so PNGs do not turn black.
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close?.();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY)
    );
    if (!blob || blob.size >= file.size) return readAsDataURL(file);
    return readAsDataURL(blob);
  } catch {
    return readAsDataURL(file);
  }
};

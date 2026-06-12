import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';

// ── Configuration ────────────────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// ── Types ────────────────────────────────────────────────────────────────

/** Options for image URL transformations. */
export interface TransformOptions {
  width?: number;
  height?: number;
  crop?: string;
  quality?: string | number;
  format?: string;
  gravity?: string;
}

/** Standardised result returned by upload helpers. */
export interface UploadResult {
  publicId: string;
  url: string;
  secureUrl: string;
  format: string;
  bytes: number;
  width?: number;
  height?: number;
}

// ── Internal helpers ─────────────────────────────────────────────────────

/**
 * Maps a Cloudinary API response to our leaner `UploadResult` shape.
 */
function toUploadResult(res: UploadApiResponse): UploadResult {
  return {
    publicId: res.public_id,
    url: res.url,
    secureUrl: res.secure_url,
    format: res.format,
    bytes: res.bytes,
    width: res.width,
    height: res.height,
  };
}

// ── Public API ───────────────────────────────────────────────────────────

/**
 * Uploads an image buffer to Cloudinary.
 *
 * @param file   - The image file as a Buffer.
 * @param folder - A sub-folder name (stored under `portfolio/images/{folder}`).
 * @returns The upload result containing public ID, URLs, and metadata.
 *
 * @example
 * ```ts
 * const buf = await file.arrayBuffer().then(Buffer.from);
 * const result = await uploadImage(buf, 'projects');
 * ```
 */
export async function uploadImage(
  file: Buffer,
  folder: string
): Promise<UploadResult> {
  try {
    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `portfolio/images/${folder}`,
          resource_type: 'image',
          transformation: [
            { quality: 'auto', fetch_format: 'auto' }, // automatic optimization
          ],
        },
        (error, result) => {
          if (error || !result) {
            reject(error ?? new Error('Upload returned no result'));
          } else {
            resolve(result);
          }
        }
      );
      uploadStream.end(file);
    });

    return toUploadResult(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown upload error';
    console.error(`[Cloudinary] Image upload failed: ${message}`);
    throw new Error(`Image upload failed: ${message}`);
  }
}

/**
 * Uploads a PDF buffer to Cloudinary as a raw file.
 *
 * @param file     - The PDF file as a Buffer.
 * @param filename - Desired public ID / filename (without extension).
 * @returns The upload result.
 *
 * @example
 * ```ts
 * const result = await uploadPDF(pdfBuffer, 'Vivek_Yadav_Resume');
 * ```
 */
export async function uploadPDF(
  file: Buffer,
  filename: string
): Promise<UploadResult> {
  try {
    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'portfolio/documents',
          resource_type: 'raw',
          public_id: filename,
          format: 'pdf',
          overwrite: true,
        },
        (error, result) => {
          if (error || !result) {
            reject(error ?? new Error('Upload returned no result'));
          } else {
            resolve(result);
          }
        }
      );
      uploadStream.end(file);
    });

    return toUploadResult(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown upload error';
    console.error(`[Cloudinary] PDF upload failed: ${message}`);
    throw new Error(`PDF upload failed: ${message}`);
  }
}

/**
 * Deletes an asset from Cloudinary by its public ID.
 *
 * @param publicId     - The public ID of the asset to delete.
 * @param resourceType - The resource type (defaults to `'image'`).
 * @returns `true` if the asset was deleted, `false` otherwise.
 */
export async function deleteAsset(
  publicId: string,
  resourceType: 'image' | 'raw' | 'video' = 'image'
): Promise<boolean> {
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
    return result.result === 'ok';
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown delete error';
    console.error(`[Cloudinary] Delete failed for "${publicId}": ${message}`);
    throw new Error(`Asset deletion failed: ${message}`);
  }
}

/**
 * Generates an optimized Cloudinary URL for an image.
 *
 * @param publicId - The image's public ID.
 * @param options  - Optional transformation parameters.
 * @returns The optimized image URL.
 *
 * @example
 * ```ts
 * const url = getOptimizedUrl('portfolio/images/projects/hero', {
 *   width: 800,
 *   quality: 'auto',
 *   format: 'webp',
 * });
 * ```
 */
export function getOptimizedUrl(
  publicId: string,
  options: TransformOptions = {}
): string {
  const {
    width,
    height,
    crop = 'fill',
    quality = 'auto',
    format = 'auto',
    gravity,
  } = options;

  return cloudinary.url(publicId, {
    secure: true,
    transformation: [
      {
        ...(width && { width }),
        ...(height && { height }),
        ...(width || height ? { crop } : {}),
        ...(gravity && { gravity }),
        quality,
        fetch_format: format,
      },
    ],
  });
}

/**
 * Extracts publicId and resourceType from a Cloudinary URL.
 */
export function extractCloudinaryInfo(url: string) {
  if (!url) return null;
  try {
    const parts = url.split('/upload/');
    if (parts.length < 2) return null;
    const resourceType = parts[0].includes('/raw/') ? 'raw' : 'image';
    let path = parts[1].replace(/^v\d+\//, '');
    let publicId = path;
    const lastDotIndex = publicId.lastIndexOf('.');
    if (resourceType !== 'raw' && lastDotIndex !== -1) {
      publicId = publicId.substring(0, lastDotIndex);
    }
    return { publicId, resourceType: resourceType as 'image' | 'raw' };
  } catch (e) {
    return null;
  }
}

/**
 * Deletes an asset directly via its URL.
 */
export async function deleteAssetByUrl(url: string): Promise<boolean> {
  const info = extractCloudinaryInfo(url);
  if (!info || !info.publicId) return false;
  return deleteAsset(info.publicId, info.resourceType);
}

export { cloudinary };

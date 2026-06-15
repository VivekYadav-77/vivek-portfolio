import { NextRequest, NextResponse } from 'next/server';
import { uploadImage, uploadPDF, deleteAsset } from '@/lib/cloudinary';
import { apiError } from '@/lib/api-helpers';

/** Maximum file size: 10 MB */
const MAX_SIZE_BYTES = 10 * 1024 * 1024;

/** Allowed image MIME types */
const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

/**
 * POST /api/admin/upload
 *
 * Uploads a file to Cloudinary.
 *
 * Request: multipart/form-data with:
 *  - `file`   (required) — the file to upload
 *  - `folder` (optional) — sub-folder name for images (e.g. "projects", "certificates")
 *  - `type`   (optional) — "image" | "pdf" (defaults to "image")
 *  - `filename` (optional) — public ID override for PDFs
 *
 * Response: { success: true, data: { publicId, url, secureUrl, format, bytes } }
 *
 * Security:
 *  - Protected by Next.js Middleware (requires valid admin cookie).
 *  - File size limited to 10 MB.
 *  - Only allowed MIME types are accepted for images.
 *  - PDF uploads are forced to resource_type: 'raw'.
 */
export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    if (!contentType.includes('multipart/form-data')) {
      return apiError('Content-Type must be multipart/form-data.', 400);
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    let folder = (formData.get('folder') as string) || 'general';
    const uploadType = (formData.get('type') as string) || 'image';
    let filename = (formData.get('filename') as string) || `upload_${Date.now()}`;

    // Sanitize folder and filename
    folder = folder.replace(/[^a-zA-Z0-9_-]/g, '');
    filename = filename.replace(/[^a-zA-Z0-9_-]/g, '');

    if (!file) {
      return apiError('No file provided. Include a "file" field in the form data.', 400);
    }

    // ── Size check ───────────────────────────────────────────────────────────
    if (file.size > MAX_SIZE_BYTES) {
      return apiError(
        `File too large. Maximum allowed size is ${MAX_SIZE_BYTES / 1024 / 1024} MB.`,
        413
      );
    }

    // ── Convert File to Buffer ───────────────────────────────────────────────
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // ── Magic byte validation ────────────────────────────────────────────────
    const header = buffer.toString('hex', 0, 4).toUpperCase();
    
    // ── Handle image upload ──────────────────────────────────────────────────
    if (uploadType === 'image') {
      if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
        return apiError(
          `Unsupported image type: "${file.type}". Allowed: jpeg, png, webp, gif.`,
          415
        );
      }

      const isValidImage = header.startsWith('FFD8FF') || // JPEG
                           header.startsWith('89504E47') || // PNG
                           header.startsWith('47494638') || // GIF
                           header.startsWith('52494646');   // WebP (RIFF)
                           
      if (!isValidImage) {
        return apiError('Invalid image file signature.', 415);
      }

      const result = await uploadImage(buffer, folder);
      return NextResponse.json({ success: true, data: result }, { status: 200 });
    }

    // ── Handle PDF upload ────────────────────────────────────────────────────
    if (uploadType === 'pdf') {
      if (file.type !== 'application/pdf') {
        return apiError('Only PDF files are allowed for type "pdf".', 415);
      }
      
      if (!header.startsWith('25504446')) { // %PDF
        return apiError('Invalid PDF file signature.', 415);
      }

      const result = await uploadPDF(buffer, filename);
      return NextResponse.json({ success: true, data: result }, { status: 200 });
    }

    return apiError('Invalid "type" field. Must be "image" or "pdf".', 400);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Upload failed';
    console.error('[POST /api/admin/upload]', message);
    return apiError(`Upload failed. Please try again.`, 500);
  }
}

/**
 * DELETE /api/admin/upload
 *
 * Deletes an asset from Cloudinary by its public ID.
 *
 * Body: { publicId: string, resourceType?: "image" | "raw" }
 */
export async function DELETE(request: NextRequest) {
  try {
    let body: { publicId?: string; resourceType?: 'image' | 'raw' };
    try {
      body = await request.json();
    } catch {
      return apiError('Invalid JSON body.', 400);
    }

    const { publicId, resourceType = 'image' } = body;

    if (!publicId || typeof publicId !== 'string') {
      return apiError('publicId is required.', 400);
    }
    
    if (!publicId.startsWith('portfolio/')) {
      return apiError('Invalid publicId. Asset must belong to the portfolio.', 400);
    }

    const deleted = await deleteAsset(publicId, resourceType);
    if (!deleted) {
      return apiError('Asset not found or already deleted.', 404);
    }

    return NextResponse.json(
      { success: true, data: { deleted: true, publicId } },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Delete failed';
    console.error('[DELETE /api/admin/upload]', message);
    return apiError(`Delete failed. Please try again.`, 500);
  }
}

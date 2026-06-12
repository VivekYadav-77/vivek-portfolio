export const extractCloudinaryInfo = (url: string) => {
  if (!url) return null;
  try {
    const parts = url.split('/upload/');
    if (parts.length < 2) return null;
    
    // Check resource type from the first part
    const resourceType = parts[0].includes('/raw/') ? 'raw' : 'image';
    
    // Second part is e.g. v1700000000/folder/file.ext
    let path = parts[1];
    
    // Remove version prefix if exists (starts with 'v' followed by digits and '/')
    path = path.replace(/^v\d+\//, '');
    
    let publicId = path;
    
    // Remove the extension only if it's not a raw file
    // Cloudinary requires the extension in the public_id for raw files (like PDFs)
    if (resourceType !== 'raw') {
      const lastDotIndex = publicId.lastIndexOf('.');
      if (lastDotIndex !== -1) {
        publicId = publicId.substring(0, lastDotIndex);
      }
    }
    
    return { publicId, resourceType };
  } catch (e) {
    console.error("Error parsing Cloudinary URL", e);
    return null;
  }
};

export const deleteCloudinaryAsset = async (url: string) => {
  if (!url) return false;
  const info = extractCloudinaryInfo(url);
  if (!info || !info.publicId) return false;
  
  try {
    const res = await fetch('/api/admin/upload', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publicId: info.publicId, resourceType: info.resourceType })
    });
    return res.ok;
  } catch (e) {
    console.error("Failed to delete from Cloudinary", e);
    return false;
  }
};

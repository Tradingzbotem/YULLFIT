// TODO: Integrate with S3 or Vercel Blob
// Read token from env: BLOB_READ_WRITE_TOKEN
export async function uploadBlob(file: File): Promise<{ url: string }> {
  // Placeholder mock for server: include file name for uniqueness
  const baseName = (file as unknown as { name?: string })?.name || 'upload';
  const sanitized = baseName.replace(/[^a-zA-Z0-9._-]/g, '_');
  const fakeUrl = `/uploads/mock/${Date.now()}_${sanitized}`;
  return { url: fakeUrl };
}



// The file types class files may have. Same list as the bucket's allowed types
// (supabase/migrations/20261103020000_lock_helpers.sql): change both together.
const TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  heic: 'image/heic',
  txt: 'text/plain',
  csv: 'text/csv',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  odt: 'application/vnd.oasis.opendocument.text',
  odp: 'application/vnd.oasis.opendocument.presentation',
  ods: 'application/vnd.oasis.opendocument.spreadsheet',
  zip: 'application/zip',
};

const ALLOWED = new Set(Object.values(TYPES));

// For the file picker's accept="" (a hint only: people can still pick "All files").
export const ACCEPTED_FILES = Object.keys(TYPES)
  .map((ext) => `.${ext}`)
  .join(',');

export const FILE_TYPE_ERROR =
  "That type of file can't be uploaded. Use a PDF, Word, PowerPoint, Excel, image, text or zip file.";

/**
 * The content type to upload a file with, or null when its extension isn't allowed. Browsers
 * sometimes give no type or an odd one (HEIC in Chrome, CSV as Excel on Windows), which the
 * bucket would refuse, so a type outside the list is replaced by the one for the extension.
 */
export function uploadContentType(name: string, browserType: string): string | null {
  const ext = name.includes('.') ? name.split('.').pop()!.toLowerCase() : '';
  const byExt = TYPES[ext];
  if (!byExt) return null;
  return ALLOWED.has(browserType) ? browserType : byExt;
}

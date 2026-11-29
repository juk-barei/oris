/**
 * Triggers a browser download for in-memory content. The file is built with a
 * Blob and an object URL, so no server roundtrip is involved.
 */
export function downloadFile(
  filename: string,
  mimeType: string,
  content: string,
): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);

  try {
    link.click();
  } finally {
    link.remove();
    URL.revokeObjectURL(url);
  }
}

/**
 * Placeholder text extraction.
 * In the future this will integrate with OCR providers.
 * For now it simply returns an empty string as no real extraction occurs.
 */
export async function extractText(_file: Blob): Promise<string> {
  // Suppress unused variable warning
  void _file;
  // Placeholder – return empty string; callers can provide mock text for testing.
  return "";
}

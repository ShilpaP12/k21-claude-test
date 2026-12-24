/**
 * Converts a string into a URL-safe slug: lowercased, with spaces and
 * underscores collapsed into single hyphens, non-alphanumeric/hyphen
 * characters stripped, consecutive hyphens collapsed, and leading/trailing
 * hyphens trimmed. Returns an empty string for null, undefined, or empty input.
 * @param {string} input
 * @returns {string}
 */
export function slugify(input) {
  if (input == null || input ==='') return '';

  return String(input)
    .toLowerCase()
    .replace(/[_\s]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}
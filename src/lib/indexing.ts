/**
 * The production site is indexable.
 * Set ALLOW_INDEXING=false on a preview deploy to keep it out of search results.
 */
export function allowIndexing(): boolean {
  return process.env.ALLOW_INDEXING !== "false";
}

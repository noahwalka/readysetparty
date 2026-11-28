// A return from authentication can resume one explicit choice in this tab.
// Preferences never store R, and a copied URL alone cannot choose it.
const key = "party-rating-return";
export function saveIntent(slug: string) {
  try {
    sessionStorage.setItem(
      key,
      JSON.stringify({ slug, until: Date.now() + 60 * 60 * 1000 }),
    );
  } catch {}
}
export function pendingIntent(slug: string) {
  try {
    const pending = JSON.parse(sessionStorage.getItem(key) || "null");
    return pending?.slug === slug && pending.until > Date.now();
  } catch {
    return false;
  }
}
export function consumeIntent(slug: string) {
  if (!pendingIntent(slug)) return false;
  try {
    sessionStorage.removeItem(key);
  } catch {}
  return true;
}

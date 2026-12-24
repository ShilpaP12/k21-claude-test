/**
 * Known disposable / temporary email provider domains, lowercase.
 *
 * Stored as a Set (not an array) so membership checks are O(1) instead of
 * O(n) — matters if this list grows over time. Kept private to this module
 * (not exported directly) so no consumer can mutate the shared list via
 * .add()/.delete()/.clear() — only isKnownDisposableDomain() is exposed.
 * @type {Set<string>}
 */
const disposableDomains = new Set([
  'mailinator.com',
  '10minutemail.com',
  'guerrillamail.com',
  'tempmail.com',
  'temp-mail.org',
  'throwawaymail.com',
  'yopmail.com',
  'trashmail.com',
  'getnada.com',
  'fakeinbox.com',
  'dispostable.com',
  'sharklasers.com',
  'mailnesia.com',
  'mintemail.com',
  'mohmal.com',
]);

/**
 * @param {string} domain lowercase domain to check
 * @returns {boolean}
 */
function isKnownDisposableDomain(domain) {
  return disposableDomains.has(domain);
}

module.exports = { isKnownDisposableDomain };

const { isKnownDisposableDomain } = require('./disposableDomains');

// Practical (not strict RFC 5322) format check: local-part@domain.tld,
// no whitespace. Intentionally permissive on the local part — a full RFC
// 5322 regex is notoriously unreadable and rejects many real-world
// addresses that mail providers accept. The domain labels (between dots)
// are restricted to non-dot characters so consecutive/leading/trailing
// dots (e.g. "example..com") are rejected rather than silently accepted.
const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

// Reason codes are exposed alongside human-readable messages (not just one
// or the other) so callers can branch on `code` programmatically while still
// having a message ready to show a user.
const REASONS = {
  EMPTY_INPUT: { code: 'EMPTY_INPUT', message: 'Email address is required.' },
  INVALID_FORMAT: { code: 'INVALID_FORMAT', message: 'Email address format is invalid.' },
  DISPOSABLE_DOMAIN: {
    code: 'DISPOSABLE_DOMAIN',
    message: 'Email domain is a known disposable provider.',
  },
  VALID: { code: 'VALID', message: 'Email address is valid.' },
};

/**
 * Extracts the lowercase domain from an email. Only ever called after
 * EMAIL_FORMAT_REGEX has matched, which guarantees exactly one "@" with a
 * non-empty domain after it — so there's no null case to guard against here.
 * @param {string} email
 * @returns {string} lowercase domain
 */
function extractDomain(email) {
  return email.slice(email.indexOf('@') + 1).toLowerCase();
}

/**
 * Matches the domain itself or any of its parent subdomains against the
 * disposable list, e.g. "sub.mailinator.com" matches via "mailinator.com".
 * This is a deliberate call from the plan review: subdomains of a disposable
 * provider are treated as disposable too.
 * @param {string} domain
 * @returns {boolean}
 */
function isDisposableDomain(domain) {
  const parts = domain.split('.');
  for (let i = 0; i < parts.length - 1; i++) {
    if (isKnownDisposableDomain(parts.slice(i).join('.'))) return true;
  }
  return false;
}

/**
 * Validates an email address's format and checks whether its domain is a
 * known disposable email provider.
 * @param {string} email
 * @returns {{ valid: boolean, reason: { code: string, message: string }, isDisposable: boolean }}
 */
function validateEmail(email) {
  if (email == null || String(email).trim() === '') {
    return { valid: false, reason: REASONS.EMPTY_INPUT, isDisposable: false };
  }

  const trimmed = String(email).trim();

  // Format check happens before the disposable check on purpose: an
  // invalid-format string (e.g. the bare word "mailinator.com") should never
  // report isDisposable: true, since it isn't a parseable address at all.
  if (!EMAIL_FORMAT_REGEX.test(trimmed)) {
    return { valid: false, reason: REASONS.INVALID_FORMAT, isDisposable: false };
  }

  const domain = extractDomain(trimmed);

  if (isDisposableDomain(domain)) {
    return { valid: false, reason: REASONS.DISPOSABLE_DOMAIN, isDisposable: true };
  }

  return { valid: true, reason: REASONS.VALID, isDisposable: false };
}

module.exports = { validateEmail };

const { validateEmail } = require('../src/emailValidator');

describe('validateEmail', () => {
  test('accepts a valid standard email', () => {
    const result = validateEmail('user@example.com');
    expect(result).toEqual({
      valid: true,
      reason: { code: 'VALID', message: 'Email address is valid.' },
      isDisposable: false,
    });
  });

  // Each of these fails the format regex before the domain is ever
  // extracted, so isDisposable must stay false for all of them.
  test.each([
    'plainaddress',
    'missing-at-sign.com',
    'user@',
    '@example.com',
    'user@example',
    'user name@example.com',
  ])('rejects invalid format: %s', (email) => {
    const result = validateEmail(email);
    expect(result.valid).toBe(false);
    expect(result.reason.code).toBe('INVALID_FORMAT');
    expect(result.isDisposable).toBe(false);
  });

  // %j (not %s) so the null/undefined cases print in the test name
  // instead of being coerced to empty strings.
  test.each([undefined, null, '', '   '])('rejects empty input: %j', (email) => {
    const result = validateEmail(email);
    expect(result.valid).toBe(false);
    expect(result.reason.code).toBe('EMPTY_INPUT');
    expect(result.isDisposable).toBe(false);
  });

  test.each(['test@mailinator.com', 'test@10minutemail.com'])(
    'flags known disposable domain: %s',
    (email) => {
      const result = validateEmail(email);
      expect(result.valid).toBe(false);
      expect(result.isDisposable).toBe(true);
      expect(result.reason.code).toBe('DISPOSABLE_DOMAIN');
    }
  );

  test('disposable domain match is case-insensitive', () => {
    const result = validateEmail('Test@Mailinator.COM');
    expect(result.isDisposable).toBe(true);
    expect(result.reason.code).toBe('DISPOSABLE_DOMAIN');
  });

  test('accepts a legitimate non-disposable domain', () => {
    const result = validateEmail('user@gmail.com');
    expect(result.valid).toBe(true);
    expect(result.isDisposable).toBe(false);
  });

  // Regression check for the priority rule agreed on during plan review:
  // a string with no "@" must never be reported as disposable, even if it
  // contains a disposable-looking domain name.
  test('invalid format wins over disposable-looking domain', () => {
    const result = validateEmail('mailinator.com');
    expect(result.valid).toBe(false);
    expect(result.reason.code).toBe('INVALID_FORMAT');
    expect(result.isDisposable).toBe(false);
  });

  test('trims leading/trailing whitespace before validating', () => {
    const result = validateEmail('  user@example.com  ');
    expect(result.valid).toBe(true);
  });

  // Covers the subdomain-matching decision made in emailValidator.js.
  test('detects disposable subdomain', () => {
    const result = validateEmail('user@sub.mailinator.com');
    expect(result.isDisposable).toBe(true);
    expect(result.reason.code).toBe('DISPOSABLE_DOMAIN');
  });

  // Regression test for review fix #4: the domain portion of
  // EMAIL_FORMAT_REGEX was tightened to disallow consecutive/leading/
  // trailing dots, since "example..com" previously passed as VALID.
  test.each([
    'user@example..com',
    'user@.example.com',
    'user@example.com.',
  ])('rejects malformed dot placement in domain: %s', (email) => {
    const result = validateEmail(email);
    expect(result.valid).toBe(false);
    expect(result.reason.code).toBe('INVALID_FORMAT');
    expect(result.isDisposable).toBe(false);
  });
});

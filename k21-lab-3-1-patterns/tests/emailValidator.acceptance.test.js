const { validateEmail } = require('../src/emailValidator');

// Acceptance tests for the five core scenarios. Reason assertions check
// reason.code (not a plain string), since the module returns
// reason: { code, message } — the shape confirmed during plan review.
describe('validateEmail acceptance criteria', () => {
  test('1. happy path — valid normal email', () => {
    const result = validateEmail('user@example.com');
    expect(result.valid).toBe(true);
    expect(result.isDisposable).toBe(false);
  });

  test('2. disposable detection — mailinator email', () => {
    const result = validateEmail('user@mailinator.com');
    // Confirmed behavior: disposable domains are rejected outright.
    expect(result.valid).toBe(false);
    expect(result.isDisposable).toBe(true);
  });

  test('3. invalid format — not-an-email', () => {
    const result = validateEmail('not-an-email');
    expect(result.valid).toBe(false);
    expect(result.reason.code).toBe('INVALID_FORMAT');
  });

  test('4. empty input — empty string', () => {
    const result = validateEmail('');
    expect(result.valid).toBe(false);
    expect(result.reason.code).toBe('EMPTY_INPUT');
  });

  test('5. null input', () => {
    const result = validateEmail(null);
    expect(result.valid).toBe(false);
    expect(result.reason.code).toBe('EMPTY_INPUT');
  });
});

import { describe, expect, it } from 'vitest';
import { isStrongPassword, isTaxCode, validateStep } from '../utils/validation';

describe('validation', () => {
  it('validates tax code', () => { expect(isTaxCode('RSSMRA80A01H501U')).toBe(true); expect(isTaxCode('X')).toBe(false); });
  it('validates strong password', () => { expect(isStrongPassword('Abcdefg1')).toBe(true); expect(isStrongPassword('abc')).toBe(false); });
  it('validates step errors', () => {
    const data = { firstName: '', lastName: '', taxCode: '', email: '', password: '', confirmPassword: '', phone: '', address: '', repertoires: [] };
    expect(validateStep(1, data as never).length).toBeGreaterThan(0);
  });
});

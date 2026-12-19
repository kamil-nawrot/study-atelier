import { describe, expect, it } from 'vitest';
import { m } from '#lib/i18n/i18n.ts';
import { validateEmail, validateRequiredPassword } from './validation.ts';

describe('validateEmail', () => {
	it('asks for an email and rejects an incomplete one', () => {
		expect(validateEmail('  ')).toBe(m.validation.emailRequired);
		expect(validateEmail('admin@example')).toBe(m.validation.emailInvalid);
	});

	it('accepts a full address with spaces around it', () => {
		expect(validateEmail(' admin@example.com ')).toBeUndefined();
	});
});

describe('validateRequiredPassword', () => {
	it('asks for a password', () => {
		expect(validateRequiredPassword('')).toBe(m.validation.passwordRequired);
		expect(validateRequiredPassword('secret')).toBeUndefined();
	});
});

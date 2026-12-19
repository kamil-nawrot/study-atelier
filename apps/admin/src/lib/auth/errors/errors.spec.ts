import { describe, expect, it } from 'vitest';
import { m } from '#lib/i18n/i18n.ts';
import { adminCheckMessage, authErrorMessage } from './errors.ts';

describe('authErrorMessage', () => {
	it('names wrong credentials and a failed captcha', () => {
		expect(authErrorMessage({ code: 'invalid_credentials' })).toBe(m.authErrors.invalidCredentials);
		expect(authErrorMessage({ code: 'captcha_failed' })).toBe(m.authErrors.captchaFailed);
	});

	it('tells a lost connection and too many attempts apart', () => {
		expect(authErrorMessage({ name: 'AuthRetryableFetchError' })).toBe(m.common.network);
		expect(authErrorMessage({ status: 429 })).toBe(m.authErrors.rateLimited);
	});

	it('falls back to a general message for anything else', () => {
		expect(authErrorMessage({ code: 'unknown_code', status: 500 })).toBe(m.common.unexpectedError);
	});
});

describe('adminCheckMessage', () => {
	it('names a lost connection', () => {
		expect(adminCheckMessage({ message: 'TypeError: Failed to fetch' })).toBe(m.common.network);
	});

	it('falls back to a general message for a database error', () => {
		expect(adminCheckMessage({ code: '42501', message: 'permission denied' })).toBe(
			m.common.unexpectedError
		);
		expect(adminCheckMessage({})).toBe(m.common.unexpectedError);
	});
});

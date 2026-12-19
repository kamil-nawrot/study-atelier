import { m } from '#lib/i18n/i18n.ts';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | undefined {
	const value = email.trim();
	if (!value) return m.validation.emailRequired;
	if (!EMAIL_PATTERN.test(value)) return m.validation.emailInvalid;
	return undefined;
}

export function validateRequiredPassword(password: string): string | undefined {
	if (!password) return m.validation.passwordRequired;
	return undefined;
}

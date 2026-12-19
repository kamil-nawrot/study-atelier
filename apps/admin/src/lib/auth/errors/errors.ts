import { m } from '#lib/i18n/i18n.ts';

type AuthErrorLike = {
	code?: string;
	status?: number;
	name?: string;
};

const NETWORK_FAILURE = /fetch|load failed|networkerror|aborterror|network connection/i;

const messagesByCode: Record<string, string> = {
	invalid_credentials: m.authErrors.invalidCredentials,
	email_not_confirmed: m.authErrors.emailNotConfirmed,
	over_request_rate_limit: m.authErrors.rateLimited,
	email_address_invalid: m.validation.emailInvalid,
	captcha_failed: m.authErrors.captchaFailed
};

export function authErrorMessage(error: AuthErrorLike): string {
	if (error.code && error.code in messagesByCode) return messagesByCode[error.code];
	if (error.name === 'AuthRetryableFetchError') return m.common.network;
	if (error.status === 429) return m.authErrors.rateLimited;
	return m.common.unexpectedError;
}

export function adminCheckMessage(error: { code?: string; message?: string }): string {
	return !error.code && NETWORK_FAILURE.test(error.message ?? '')
		? m.common.network
		: m.common.unexpectedError;
}

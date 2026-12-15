import { resolve } from '$app/paths';

export const AUTHORIZATION_PARAM = 'authorization_id';

function withAuthorization(path: string, authorizationId: string): string {
	return `${path}?${new URLSearchParams({ [AUTHORIZATION_PARAM]: authorizationId })}`;
}

export function consentPath(authorizationId: string): string {
	return withAuthorization(resolve('/oauth/consent'), authorizationId);
}

export function signInForConsentPath(authorizationId: string): string {
	return withAuthorization(resolve('/(auth)/sign-in'), authorizationId);
}

export function afterSignInPath(search: Pick<URLSearchParams, 'get'>): string {
	const authorizationId = search.get(AUTHORIZATION_PARAM);
	return authorizationId ? consentPath(authorizationId) : resolve('/(app)/atelier');
}

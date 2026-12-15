import { resolve } from '$app/paths';
import type { ResolvedPathname } from '$app/types';

export const AUTHORIZATION_PARAM = 'authorization_id';

function withAuthorization(path: string, authorizationId: string): ResolvedPathname {
	return `${path}?${new URLSearchParams({ [AUTHORIZATION_PARAM]: authorizationId })}` as ResolvedPathname;
}

export function consentPath(authorizationId: string): ResolvedPathname {
	return withAuthorization(resolve('/oauth/consent'), authorizationId);
}

export function signInForConsentPath(authorizationId: string): ResolvedPathname {
	return withAuthorization(resolve('/(auth)/sign-in'), authorizationId);
}

export function afterSignInPath(search: Pick<URLSearchParams, 'get'>): ResolvedPathname {
	const authorizationId = search.get(AUTHORIZATION_PARAM);
	return authorizationId ? consentPath(authorizationId) : resolve('/(app)/atelier');
}

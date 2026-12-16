import { describe, expect, it } from 'vitest';
import { afterSignInPath, consentPath, signInForConsentPath } from './consent-paths.ts';

describe('consent paths', () => {
	it('carries the authorization request to the consent page and the sign-in', () => {
		expect(consentPath('a b&c')).toBe('/oauth/consent?authorization_id=a+b%26c');
		expect(signInForConsentPath('id-1')).toBe('/sign-in?authorization_id=id-1');
	});

	it('goes back to the consent page after a sign-in that came from it', () => {
		expect(afterSignInPath(new URLSearchParams('authorization_id=id-1'))).toBe(
			'/oauth/consent?authorization_id=id-1'
		);
		expect(afterSignInPath(new URLSearchParams())).toBe('/atelier');
	});
});

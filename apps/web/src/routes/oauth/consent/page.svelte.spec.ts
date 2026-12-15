import { describe, expect, it, vi } from 'vitest';
import { page as browserPage } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { page } from '$app/state';
import { m } from '#lib/i18n/i18n.ts';
import { loadConsent } from '#lib/mcp/consent-data/consent-data.ts';
import { testSession } from '#lib/testing/auth/auth.ts';
import ConsentPage from './+page.svelte';

vi.mock('$app/state', () => ({
	page: { url: new URL('http://localhost/oauth/consent?authorization_id=id-1') }
}));
vi.mock('#lib/mcp/consent-data/consent-data.ts', () => ({
	loadConsent: vi.fn().mockReturnValue(new Promise(() => {})),
	decideConsent: vi.fn()
}));

describe('consent page', () => {
	it('passes the request of the address to the consent view', async () => {
		render(ConsentPage, { data: { session: null }, params: {} });

		await expect
			.element(browserPage.getByRole('link', { name: m.signIn.submit }))
			.toHaveAttribute('href', '/sign-in?authorization_id=id-1');
	});

	it('loads the request for a signed-in user', async () => {
		page.url = new URL('http://localhost/oauth/consent?authorization_id=id-2');
		render(ConsentPage, { data: { session: testSession() }, params: {} });

		await expect.poll(() => loadConsent).toHaveBeenCalledWith('id-2');
	});
});

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { m } from '#lib/i18n/i18n.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import { apiError } from '#lib/testing/auth/auth.ts';
import { decideConsent, loadConsent } from './consent-data.ts';

vi.mock('#lib/shared/data/supabase/supabase.ts', () => ({
	supabase: {
		auth: {
			oauth: {
				getAuthorizationDetails: vi.fn(),
				approveAuthorization: vi.fn(),
				denyAuthorization: vi.fn()
			}
		}
	}
}));

const oauth = vi.mocked(supabase.auth.oauth);

function details(name: string): Awaited<ReturnType<typeof oauth.getAuthorizationDetails>> {
	return {
		data: {
			authorization_id: 'id-1',
			redirect_uri: 'https://claude.example.test/api/mcp/auth_callback',
			client: { id: 'client', name, uri: '', logo_uri: '' },
			user: { id: 'user-id', email: 'learner@example.com' },
			scope: 'email'
		},
		error: null
	};
}

describe('consent data', () => {
	beforeEach(() => vi.clearAllMocks());

	it('loads the request to show', async () => {
		oauth.getAuthorizationDetails.mockResolvedValue(details('Claude'));

		expect(await loadConsent('id-1')).toEqual({
			request: {
				clientName: 'Claude',
				redirectHost: 'claude.example.test',
				email: 'learner@example.com'
			}
		});
		expect(oauth.getAuthorizationDetails).toHaveBeenCalledWith('id-1');
	});

	it('names a client without a name by the host it returns to', async () => {
		oauth.getAuthorizationDetails.mockResolvedValue(details(''));

		expect(await loadConsent('id-1')).toMatchObject({
			request: { clientName: 'claude.example.test' }
		});
	});

	it('shows a redirect URI that is not a URL as it is', async () => {
		const loaded = details('');
		if ('authorization_id' in loaded.data!) loaded.data.redirect_uri = 'not a url';
		oauth.getAuthorizationDetails.mockResolvedValue(loaded);

		expect(await loadConsent('id-1')).toMatchObject({ request: { redirectHost: 'not a url' } });
	});

	it('goes straight back to a client the user already allowed', async () => {
		oauth.getAuthorizationDetails.mockResolvedValue({
			data: { redirect_url: 'https://claude.example.test/cb?code=1' },
			error: null
		});

		expect(await loadConsent('id-1')).toEqual({
			redirectUrl: 'https://claude.example.test/cb?code=1'
		});
	});

	it('reports a request that cannot be loaded', async () => {
		oauth.getAuthorizationDetails.mockResolvedValue({
			data: null,
			error: apiError('not_found', 404)
		});

		expect(await loadConsent('id-1')).toEqual({ error: m.mcpConsent.loadFailed });
	});

	it('approves or denies without leaving the page itself', async () => {
		oauth.approveAuthorization.mockResolvedValue({
			data: { redirect_url: 'https://claude.example.test/cb?code=1' },
			error: null
		});
		oauth.denyAuthorization.mockResolvedValue({
			data: { redirect_url: 'https://claude.example.test/cb?error=access_denied' },
			error: null
		});

		expect(await decideConsent('id-1', true)).toEqual({
			redirectUrl: 'https://claude.example.test/cb?code=1'
		});
		expect(await decideConsent('id-1', false)).toEqual({
			redirectUrl: 'https://claude.example.test/cb?error=access_denied'
		});
		expect(oauth.approveAuthorization).toHaveBeenCalledWith('id-1', { skipBrowserRedirect: true });
		expect(oauth.denyAuthorization).toHaveBeenCalledWith('id-1', { skipBrowserRedirect: true });
	});

	it('reports a decision that failed', async () => {
		oauth.approveAuthorization.mockResolvedValue({ data: null, error: apiError('expired', 400) });

		expect(await decideConsent('id-1', true)).toEqual({ error: m.mcpConsent.decideFailed });
	});
});

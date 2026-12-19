import { beforeEach, describe, expect, it, vi } from 'vitest';
import { m } from '#lib/i18n/i18n.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import { apiError, testSession } from '#lib/testing/auth/auth.ts';
import { signIn, signOut } from './account-data.ts';

vi.mock('#lib/shared/data/supabase/supabase.ts', () => ({
	supabase: { auth: { signInWithPassword: vi.fn(), signOut: vi.fn() } }
}));

describe('account data', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('signs in with the captcha token', async () => {
		vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
			data: { user: testSession().user, session: testSession() },
			error: null
		});

		await expect(signIn('admin@example.com', 'secret', 'token')).resolves.toBeUndefined();
		expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
			email: 'admin@example.com',
			password: 'secret',
			options: { captchaToken: 'token' }
		});
	});

	it('returns the message of a failed sign-in', async () => {
		vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
			data: { user: null, session: null },
			error: apiError('invalid_credentials')
		});

		await expect(signIn('admin@example.com', 'wrong')).resolves.toBe(
			m.authErrors.invalidCredentials
		);
	});

	it('signs out only this browser', async () => {
		vi.mocked(supabase.auth.signOut).mockResolvedValue({ error: null });

		await signOut();

		expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope: 'local' });
	});
});

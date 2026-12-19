import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AuthChangeEvent, Session, SupabaseClient } from '@supabase/supabase-js';
import { currentSession, watchSession } from './session.ts';

type AuthListener = (event: AuthChangeEvent, session: Session | null) => void;

const unsubscribe = vi.fn();
let emit: AuthListener = () => {};

const auth = {
	getSession: vi.fn(),
	onAuthStateChange: vi.fn((listener: AuthListener) => {
		emit = listener;
		return { data: { subscription: { unsubscribe } } };
	})
};
const client = { auth } as unknown as Pick<SupabaseClient, 'auth'>;

function testSession(accessToken = 'access-token'): Session {
	return {
		access_token: accessToken,
		refresh_token: 'refresh-token',
		expires_in: 3600,
		token_type: 'bearer',
		user: {
			id: 'user-id',
			email: 'learner@example.com',
			aud: 'authenticated',
			app_metadata: {},
			user_metadata: {},
			created_at: '2026-01-01T00:00:00Z'
		}
	};
}

describe('session', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('reads the current session', async () => {
		const session = testSession();
		auth.getSession.mockResolvedValue({ data: { session }, error: null });

		await expect(currentSession(client)).resolves.toBe(session);
	});

	it('returns null when nobody is signed in', async () => {
		auth.getSession.mockResolvedValue({ data: { session: null }, error: null });

		await expect(currentSession(client)).resolves.toBeNull();
	});

	it('reports sign-in and sign-out', () => {
		let current: Session | null = null;
		const onChange = vi.fn();
		watchSession(client, () => current, onChange);

		emit('SIGNED_IN', testSession('first'));
		current = testSession('first');
		emit('SIGNED_OUT', null);

		expect(onChange).toHaveBeenCalledTimes(2);
	});

	it('ignores a refreshed token of the same user', () => {
		const onChange = vi.fn();
		watchSession(client, () => testSession('first'), onChange);

		emit('TOKEN_REFRESHED', testSession('second'));

		expect(onChange).not.toHaveBeenCalled();
	});

	it('reports a changed email or another user', () => {
		const onChange = vi.fn();
		watchSession(client, () => testSession(), onChange);
		const changedEmail = testSession();
		changedEmail.user = { ...changedEmail.user, email: 'new@example.com' };
		const otherUser = testSession();
		otherUser.user = { ...otherUser.user, id: 'other-user-id' };

		emit('USER_UPDATED', changedEmail);
		emit('SIGNED_IN', otherUser);

		expect(onChange).toHaveBeenCalledTimes(2);
	});

	it('treats a user without an email like one with an empty email', () => {
		const onChange = vi.fn();
		const withoutEmail = testSession();
		withoutEmail.user = { ...withoutEmail.user, email: undefined };
		watchSession(client, () => withoutEmail, onChange);

		emit('USER_UPDATED', withoutEmail);

		expect(onChange).not.toHaveBeenCalled();
	});

	it('ignores events without a session while signed out', () => {
		const onChange = vi.fn();
		watchSession(client, () => null, onChange);

		emit('INITIAL_SESSION', null);

		expect(onChange).not.toHaveBeenCalled();
	});

	it('stops listening when disposed', () => {
		const stop = watchSession(client, () => null, vi.fn());

		stop();

		expect(unsubscribe).toHaveBeenCalledOnce();
	});
});

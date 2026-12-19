import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import { testSession } from '#lib/testing/auth/auth.ts';
import { currentSession, watchSession } from './session-data.ts';

vi.mock('#lib/shared/data/supabase/supabase.ts', () => ({
	supabase: { auth: { getSession: vi.fn(), onAuthStateChange: vi.fn() } }
}));

type AuthListener = (event: AuthChangeEvent, session: Session | null) => void;

const unsubscribe = vi.fn();
let emit: AuthListener = () => {};

describe('session', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(supabase.auth.onAuthStateChange).mockImplementation((listener) => {
			emit = listener as AuthListener;
			return {
				data: { subscription: { id: 'subscription', callback: listener, unsubscribe } }
			};
		});
	});

	it('reads the current session', async () => {
		const session = testSession();
		vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session }, error: null });

		await expect(currentSession()).resolves.toBe(session);
	});

	it('reports sign-in and sign-out', () => {
		let current: Session | null = null;
		const onChange = vi.fn();
		watchSession(() => current, onChange);

		emit('SIGNED_IN', testSession('first'));
		current = testSession('first');
		emit('SIGNED_OUT', null);

		expect(onChange).toHaveBeenCalledTimes(2);
	});

	it('stops listening when disposed', () => {
		const stop = watchSession(() => null, vi.fn());

		stop();

		expect(unsubscribe).toHaveBeenCalledOnce();
	});
});

import { describe, expect, it, vi } from 'vitest';
import { currentSession, SESSION_DEPENDENCY } from '#lib/auth/session-data/session-data.ts';
import { testSession } from '#lib/testing/auth/auth.ts';
import { load, ssr } from './+layout';

vi.mock('#lib/auth/session-data/session-data.ts', () => ({
	SESSION_DEPENDENCY: 'supabase:auth',
	currentSession: vi.fn()
}));

type LoadEvent = Parameters<typeof load>[0];

describe('root layout load', () => {
	it('runs only in the browser and reloads when the session changes', async () => {
		const session = testSession();
		vi.mocked(currentSession).mockResolvedValue(session);
		const depends = vi.fn();

		await expect(load({ depends } as unknown as LoadEvent)).resolves.toEqual({ session });
		expect(depends).toHaveBeenCalledWith(SESSION_DEPENDENCY);
		expect(ssr).toBe(false);
	});
});

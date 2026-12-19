import { beforeEach, describe, expect, it, vi } from 'vitest';
import { isRedirect } from '@sveltejs/kit';
import type { Session } from '@supabase/supabase-js';
import { checkAdmin } from '#lib/auth/admin-data/admin-data.ts';
import { testSession } from '#lib/testing/auth/auth.ts';
import { load } from './+layout';

vi.mock('#lib/auth/admin-data/admin-data.ts', () => ({ checkAdmin: vi.fn() }));

type LoadEvent = Parameters<typeof load>[0];

function loadWith(session: Session | null): ReturnType<typeof load> {
	return load({ parent: async () => ({ session }) } as unknown as LoadEvent);
}

describe('(admin) layout load', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('sends a signed-out visitor to the sign-in page without asking the database', async () => {
		const error = await Promise.resolve(loadWith(null)).catch((thrown: unknown) => thrown);

		expect(isRedirect(error) && error).toMatchObject({ status: 307, location: '/sign-in' });
		expect(checkAdmin).not.toHaveBeenCalled();
	});

	it('checks whether the signed-in user is an admin', async () => {
		const session = testSession();
		vi.mocked(checkAdmin).mockResolvedValue({ admin: false });

		await expect(loadWith(session)).resolves.toEqual({ session, adminCheck: { admin: false } });
	});
});

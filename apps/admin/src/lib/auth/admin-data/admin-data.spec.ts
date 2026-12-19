import { beforeEach, describe, expect, it, vi } from 'vitest';
import { m } from '#lib/i18n/i18n.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import { checkAdmin } from './admin-data.ts';

vi.mock('#lib/shared/data/supabase/supabase.ts', () => ({ supabase: { rpc: vi.fn() } }));

type RpcResult = Awaited<ReturnType<typeof supabase.rpc>>;

function answer(
	data: boolean | null,
	error: { code?: string; message: string } | null = null
): void {
	vi.mocked(supabase.rpc).mockResolvedValue({ data, error } as unknown as RpcResult);
}

describe('checkAdmin', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('lets an admin in', async () => {
		answer(true);

		await expect(checkAdmin()).resolves.toEqual({ admin: true });
		expect(supabase.rpc).toHaveBeenCalledWith('is_admin');
	});

	it('keeps out a user who is not an admin', async () => {
		answer(false);

		await expect(checkAdmin()).resolves.toEqual({ admin: false });
	});

	it('keeps everyone out with a message when the check fails', async () => {
		answer(null, { message: 'TypeError: Failed to fetch' });

		await expect(checkAdmin()).resolves.toEqual({ admin: false, error: m.common.network });
	});
});

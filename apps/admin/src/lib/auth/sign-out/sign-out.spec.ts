import { describe, expect, it, vi } from 'vitest';
import { goto } from '$app/navigation';
import { signOut } from '#lib/auth/account-data/account-data.ts';
import { signOutAndLeave } from './sign-out.ts';

vi.mock('$app/navigation', () => ({ goto: vi.fn() }));
vi.mock('$app/paths', () => ({ resolve: (path: string) => path.replace('/(auth)', '') }));
vi.mock('#lib/auth/account-data/account-data.ts', () => ({ signOut: vi.fn() }));

describe('signOutAndLeave', () => {
	it('signs out and opens the sign-in page with fresh data', async () => {
		await signOutAndLeave();

		expect(signOut).toHaveBeenCalledOnce();
		expect(goto).toHaveBeenCalledWith('/sign-in', { invalidateAll: true });
	});
});

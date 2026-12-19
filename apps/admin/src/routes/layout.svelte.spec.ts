import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createRawSnippet } from 'svelte';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { invalidate } from '$app/navigation';
import { SESSION_DEPENDENCY, watchSession } from '#lib/auth/session-data/session-data.ts';
import { testSession } from '#lib/testing/auth/auth.ts';
import Layout from './+layout.svelte';

vi.mock('$app/navigation', () => ({ invalidate: vi.fn() }));
vi.mock('#lib/auth/session-data/session-data.ts', () => ({
	SESSION_DEPENDENCY: 'supabase:auth',
	watchSession: vi.fn()
}));

const children = createRawSnippet(() => ({ render: () => '<p>Page</p>' }));
const stop = vi.fn();

describe('root layout', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(watchSession).mockReturnValue(stop);
	});

	it('reloads its data when another user signs in or out, until it goes away', async () => {
		const session = testSession();
		const { unmount } = await render(Layout, { data: { session }, params: {}, children } as never);
		await expect.element(page.getByText('Page')).toBeVisible();

		const [current, onChange] = vi.mocked(watchSession).mock.calls[0];
		expect(current()).toBe(session);
		onChange();
		unmount();

		expect(invalidate).toHaveBeenCalledWith(SESSION_DEPENDENCY);
		expect(stop).toHaveBeenCalledOnce();
	});
});

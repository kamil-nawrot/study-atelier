import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { m } from '#lib/i18n/i18n.ts';
import Page from './+page.svelte';

vi.mock('$app/state', () => ({
	page: { url: new URL('http://localhost/announcements') },
	navigating: { to: null }
}));
vi.mock('#lib/auth/sign-out/sign-out.ts', () => ({ signOutAndLeave: vi.fn() }));

describe('announcements page', () => {
	it('holds the place of the section until it is built', async () => {
		render(Page);

		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent(m.menu.announcements);
		await expect.element(page.getByText(m.announcements.placeholder)).toBeVisible();
	});
});

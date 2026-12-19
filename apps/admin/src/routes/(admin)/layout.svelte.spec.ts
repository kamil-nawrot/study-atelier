import { describe, expect, it, vi } from 'vitest';
import { createRawSnippet } from 'svelte';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { m } from '#lib/i18n/i18n.ts';
import { testSession } from '#lib/testing/auth/auth.ts';
import type { AdminCheck } from '#lib/auth/types/admin-check.ts';
import Layout from './+layout.svelte';

vi.mock('#lib/auth/sign-out/sign-out.ts', () => ({ signOutAndLeave: vi.fn() }));

const children = createRawSnippet(() => ({ render: () => '<p>Admin section</p>' }));

function renderWith(adminCheck: AdminCheck, email?: string): void {
	const session = testSession(email);
	render(Layout, { data: { session, adminCheck }, params: {}, children } as never);
}

describe('(admin) layout', () => {
	it('shows the section to an admin', async () => {
		renderWith({ admin: true });

		await expect.element(page.getByText('Admin section')).toBeVisible();
	});

	it('shows only a refusal to a user who is not an admin', async () => {
		renderWith({ admin: false }, 'learner@example.com');

		await expect.element(page.getByText(m.refusal.body('learner@example.com'))).toBeVisible();
		await expect.element(page.getByText('Admin section')).not.toBeInTheDocument();
	});

	it('names a user without an email by nothing', async () => {
		const session = testSession();
		session.user = { ...session.user, email: undefined };
		render(Layout, {
			data: { session, adminCheck: { admin: false } },
			params: {},
			children
		} as never);

		await expect.element(page.getByText(m.refusal.body(''))).toBeVisible();
	});
});

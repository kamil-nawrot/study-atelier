import { beforeEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { signOutAndLeave } from '#lib/auth/sign-out/sign-out.ts';
import { m } from '#lib/i18n/i18n.ts';
import AdminRefusal from './AdminRefusal.svelte';

vi.mock('#lib/auth/sign-out/sign-out.ts', () => ({ signOutAndLeave: vi.fn() }));

describe('AdminRefusal', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('tells a learner the account is not an admin and lets them sign out', async () => {
		render(AdminRefusal, { email: 'learner@example.com' });

		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent(m.refusal.title);
		await expect.element(page.getByText(m.refusal.body('learner@example.com'))).toBeVisible();
		await page.getByRole('button', { name: m.menu.signOut }).click();

		expect(signOutAndLeave).toHaveBeenCalledOnce();
		await expect.element(page.getByRole('button', { name: m.menu.signingOut })).toBeDisabled();
	});

	it('says when the check itself failed', async () => {
		render(AdminRefusal, { email: 'admin@example.com', error: m.common.network });

		await expect.element(page.getByText(m.refusal.checkFailedTitle)).toBeVisible();
		await expect.element(page.getByText(m.common.network)).toBeVisible();
		await expect
			.element(page.getByText(m.refusal.body('admin@example.com')))
			.not.toBeInTheDocument();
	});
});

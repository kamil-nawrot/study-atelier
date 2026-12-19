import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createRawSnippet } from 'svelte';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import '@study-atelier/ui/styles.css';
import { signOutAndLeave } from '#lib/auth/sign-out/sign-out.ts';
import { m } from '#lib/i18n/i18n.ts';
import AdminLayout from './AdminLayout.svelte';

const state = vi.hoisted(() => ({
	page: { url: new URL('http://localhost/exhibits') },
	navigating: { to: null as object | null }
}));

vi.mock('$app/state', () => state);
vi.mock('#lib/auth/sign-out/sign-out.ts', () => ({ signOutAndLeave: vi.fn() }));

const children = createRawSnippet(() => ({ render: () => '<p>Section content</p>' }));

describe('AdminLayout', () => {
	beforeEach(async () => {
		vi.clearAllMocks();
		state.navigating.to = null;
		await page.viewport(1280, 800);
	});

	it('shows the title of the section above its content and in the tab', async () => {
		render(AdminLayout, { title: m.menu.exhibits, children });

		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent(m.menu.exhibits);
		await expect.element(page.getByText('Section content')).toBeVisible();
		await expect.poll(() => document.title).toBe(m.app.pageTitle(m.menu.exhibits));
	});

	it('signs out from the rail', async () => {
		render(AdminLayout, { title: m.menu.exhibits, children });

		await page.getByRole('button', { name: m.menu.signOut }).click();

		expect(signOutAndLeave).toHaveBeenCalledOnce();
		await expect.element(page.getByRole('button', { name: m.menu.signingOut })).toBeDisabled();
	});

	it('offers the sections in a bar at the bottom on a phone', async () => {
		await page.viewport(390, 844);
		render(AdminLayout, { title: m.menu.feedback, children });

		await expect.element(page.getByRole('navigation', { name: m.menu.bar })).toBeVisible();
		await expect
			.element(page.getByRole('navigation', { name: m.menu.label }))
			.not.toBeInTheDocument();
	});

	it('marks the content busy while a page loads', async () => {
		state.navigating.to = {};
		render(AdminLayout, { title: m.menu.exhibits, children });

		await expect.element(page.getByRole('main')).toHaveAttribute('aria-busy', 'true');
	});
});

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import '@study-atelier/ui/styles.css';
import { m } from '#lib/i18n/i18n.ts';
import AdminBottomBar from './AdminBottomBar.svelte';

const pageState = vi.hoisted(() => ({ url: new URL('http://localhost/exhibits') }));

vi.mock('$app/state', () => ({ page: pageState }));

describe('AdminBottomBar', () => {
	beforeEach(async () => {
		await page.viewport(390, 844);
	});

	it('links every section and marks the current one', async () => {
		pageState.url = new URL('http://localhost/announcements/new');
		render(AdminBottomBar, { signingOut: false, onsignout: vi.fn() });

		await expect
			.element(page.getByRole('link', { name: m.menu.announcements }))
			.toHaveAttribute('aria-current', 'page');
		await expect
			.element(page.getByRole('link', { name: m.menu.exhibits }))
			.not.toHaveAttribute('aria-current');
	});

	it('signs out from its button', async () => {
		const onsignout = vi.fn();
		render(AdminBottomBar, { signingOut: false, onsignout });

		await page.getByRole('button', { name: m.menu.signOut }).click();

		expect(onsignout).toHaveBeenCalledOnce();
	});

	it('disables signing out while it runs', async () => {
		render(AdminBottomBar, { signingOut: true, onsignout: vi.fn() });

		await expect.element(page.getByRole('button', { name: m.menu.signingOut })).toBeDisabled();
	});

	it('is hidden from 768 px, where the rail takes over', async () => {
		await page.viewport(1280, 800);
		render(AdminBottomBar, { signingOut: false, onsignout: vi.fn() });

		await expect
			.element(page.getByRole('navigation', { name: m.menu.bar }))
			.not.toBeInTheDocument();
	});
});

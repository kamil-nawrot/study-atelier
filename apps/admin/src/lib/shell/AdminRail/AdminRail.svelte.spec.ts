import { beforeEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import '@study-atelier/ui/styles.css';
import { m } from '#lib/i18n/i18n.ts';
import AdminRail from './AdminRail.svelte';

const pageState = vi.hoisted(() => ({ url: new URL('http://localhost/exhibits') }));

vi.mock('$app/state', () => ({ page: pageState }));

describe('AdminRail', () => {
	beforeEach(async () => {
		await page.viewport(1280, 800);
	});

	it('links every section and marks the current one', async () => {
		pageState.url = new URL('http://localhost/feedback');
		render(AdminRail, { signingOut: false, onsignout: vi.fn() });

		const nav = page.getByRole('navigation', { name: m.menu.label });
		await expect
			.element(nav.getByRole('link', { name: m.menu.feedback }))
			.toHaveAttribute('aria-current', 'page');
		await expect
			.element(nav.getByRole('link', { name: m.menu.exhibits }))
			.toHaveAttribute('href', '/exhibits');
		await expect
			.element(nav.getByRole('link', { name: m.menu.announcements }))
			.not.toHaveAttribute('aria-current');
	});

	it('signs out from its button', async () => {
		const onsignout = vi.fn();
		render(AdminRail, { signingOut: false, onsignout });

		await page.getByRole('button', { name: m.menu.signOut }).click();

		expect(onsignout).toHaveBeenCalledOnce();
	});

	it('disables signing out while it runs', async () => {
		render(AdminRail, { signingOut: true, onsignout: vi.fn() });

		await expect.element(page.getByRole('button', { name: m.menu.signingOut })).toBeDisabled();
	});

	it('is hidden on a phone', async () => {
		await page.viewport(390, 844);
		render(AdminRail, { signingOut: false, onsignout: vi.fn() });

		await expect
			.element(page.getByRole('navigation', { name: m.menu.label }))
			.not.toBeInTheDocument();
	});
});

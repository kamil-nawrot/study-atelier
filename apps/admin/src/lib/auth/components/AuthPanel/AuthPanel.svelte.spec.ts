import { describe, expect, it } from 'vitest';
import { createRawSnippet } from 'svelte';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { m } from '#lib/i18n/i18n.ts';
import AuthPanel from './AuthPanel.svelte';

const children = createRawSnippet(() => ({ render: () => '<p>Panel content</p>' }));

describe('AuthPanel', () => {
	it('shows the logo, the title, the lead and the content', async () => {
		render(AuthPanel, { title: m.signIn.title, lead: m.signIn.lead, children });

		await expect.element(page.getByRole('img', { name: m.app.name })).toBeVisible();
		await expect.element(page.getByRole('heading', { level: 1 })).toHaveTextContent(m.signIn.title);
		await expect.element(page.getByText(m.signIn.lead)).toBeVisible();
		await expect.element(page.getByText('Panel content')).toBeVisible();
	});

	it('leaves the lead out when there is none', async () => {
		render(AuthPanel, { title: m.refusal.title, children });

		await expect.element(page.getByText(m.signIn.lead)).not.toBeInTheDocument();
	});
});

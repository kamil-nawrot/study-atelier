import { beforeEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { m } from '#lib/i18n/i18n.ts';
import { decideConsent, loadConsent } from '#lib/mcp/consent-data/consent-data.ts';
import { leaveForClient } from '#lib/mcp/leave-for-client/leave-for-client.ts';
import { pending } from '#lib/testing/auth/auth.ts';
import ConsentView from './ConsentView.svelte';

vi.mock('#lib/mcp/consent-data/consent-data.ts', () => ({
	loadConsent: vi.fn(),
	decideConsent: vi.fn()
}));
vi.mock('#lib/mcp/leave-for-client/leave-for-client.ts', () => ({ leaveForClient: vi.fn() }));

const request = {
	clientName: 'Claude',
	redirectHost: 'claude.example.test',
	email: 'learner@example.com'
};

describe('ConsentView', () => {
	beforeEach(() => vi.clearAllMocks());

	it('says the link holds no request', async () => {
		render(ConsentView, { authorizationId: null, signedIn: true });

		await expect.element(page.getByText(m.mcpConsent.missing)).toBeVisible();
		expect(loadConsent).not.toHaveBeenCalled();
	});

	it('sends a signed-out user to the sign-in and back', async () => {
		render(ConsentView, { authorizationId: 'id-1', signedIn: false });

		await expect.element(page.getByText(m.mcpConsent.signedOut)).toBeVisible();
		await expect
			.element(page.getByRole('link', { name: m.signIn.submit }))
			.toHaveAttribute('href', '/sign-in?authorization_id=id-1');
		expect(loadConsent).not.toHaveBeenCalled();
	});

	it('shows the request while it loads and then the client asking', async () => {
		vi.mocked(loadConsent).mockResolvedValue({ request });

		render(ConsentView, { authorizationId: 'id-1', signedIn: true });

		await expect.element(page.getByText(m.mcpConsent.request('Claude'))).toBeVisible();
		await expect.element(page.getByText(m.mcpConsent.account('learner@example.com'))).toBeVisible();
		await expect
			.element(page.getByText(m.mcpConsent.returnTo('claude.example.test')))
			.toBeVisible();
		expect(loadConsent).toHaveBeenCalledWith('id-1');
	});

	it('offers no decision while the request loads', async () => {
		vi.mocked(loadConsent).mockReturnValue(pending());

		render(ConsentView, { authorizationId: 'id-1', signedIn: true });

		await expect.element(page.getByRole('heading', { name: m.mcpConsent.title })).toBeVisible();
		await expect
			.element(page.getByRole('button', { name: m.mcpConsent.approve }))
			.not.toBeInTheDocument();
	});

	it('goes straight back to a client the user already allowed', async () => {
		vi.mocked(loadConsent).mockResolvedValue({ redirectUrl: 'https://claude.example.test/cb' });

		render(ConsentView, { authorizationId: 'id-1', signedIn: true });

		await expect.poll(() => leaveForClient).toHaveBeenCalledWith('https://claude.example.test/cb');
	});

	it('shows a request that cannot be loaded', async () => {
		vi.mocked(loadConsent).mockResolvedValue({ error: m.mcpConsent.loadFailed });

		render(ConsentView, { authorizationId: 'id-1', signedIn: true });

		await expect.element(page.getByText(m.mcpConsent.loadFailed)).toBeVisible();
	});

	it('approves and returns to the client', async () => {
		vi.mocked(loadConsent).mockResolvedValue({ request });
		vi.mocked(decideConsent).mockResolvedValue({ redirectUrl: 'https://claude.example.test/cb' });
		render(ConsentView, { authorizationId: 'id-1', signedIn: true });

		await page.getByRole('button', { name: m.mcpConsent.approve }).click();

		await expect.poll(() => leaveForClient).toHaveBeenCalledWith('https://claude.example.test/cb');
		expect(decideConsent).toHaveBeenCalledWith('id-1', true);
	});

	it('shows the progress of a denial', async () => {
		vi.mocked(loadConsent).mockResolvedValue({ request });
		vi.mocked(decideConsent).mockReturnValue(pending());
		render(ConsentView, { authorizationId: 'id-1', signedIn: true });

		await page.getByRole('button', { name: m.mcpConsent.deny }).click();

		await expect.element(page.getByRole('button', { name: m.mcpConsent.denying })).toBeDisabled();
		await expect.element(page.getByRole('button', { name: m.mcpConsent.approve })).toBeDisabled();
		expect(decideConsent).toHaveBeenCalledWith('id-1', false);
	});

	it('lets the user try again after a failed decision', async () => {
		vi.mocked(loadConsent).mockResolvedValue({ request });
		vi.mocked(decideConsent).mockResolvedValue({ error: m.mcpConsent.decideFailed });
		render(ConsentView, { authorizationId: 'id-1', signedIn: true });

		await page.getByRole('button', { name: m.mcpConsent.approve }).click();

		await expect.element(page.getByText(m.mcpConsent.decideFailed)).toBeVisible();
		await expect.element(page.getByRole('button', { name: m.mcpConsent.approve })).toBeEnabled();
		expect(leaveForClient).not.toHaveBeenCalled();
	});
});

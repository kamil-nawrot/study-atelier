import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { loadTurnstile, type TurnstileApi, type TurnstileOptions } from '../../turnstile/turnstile';
import Turnstile from './Turnstile.svelte';

type TurnstileWindow = Window & { turnstile?: TurnstileApi };

vi.mock('../../turnstile/turnstile', async (importOriginal) => ({
	...(await importOriginal<typeof import('../../turnstile/turnstile')>()),
	loadTurnstile: vi.fn()
}));

let options: TurnstileOptions | undefined;
const api = {
	render: vi.fn((_container: HTMLElement, given: TurnstileOptions) => {
		options = given;
		return 'widget-1';
	}),
	reset: vi.fn(),
	remove: vi.fn()
};

beforeEach(() => {
	options = undefined;
	api.render.mockClear();
	api.reset.mockClear();
	api.remove.mockClear();
	vi.mocked(loadTurnstile).mockReset().mockResolvedValue(api);
	(window as TurnstileWindow).turnstile = api;
});

afterEach(() => {
	delete (window as TurnstileWindow).turnstile;
});

describe('Turnstile', () => {
	it('shows nothing and sends no token without a site key', async () => {
		const { component, container } = await render(Turnstile, {});

		await expect(component.getToken()).resolves.toBeUndefined();
		expect(container.querySelector('.turnstile')).toBeNull();
		expect(api.render).not.toHaveBeenCalled();
	});

	it('appears only when Cloudflare needs the user, fills the form and speaks the given language', async () => {
		await render(Turnstile, { sitekey: 'site-key', language: 'pl' });

		await vi.waitFor(() => expect(options).toBeDefined());
		expect(options).toMatchObject({
			sitekey: 'site-key',
			appearance: 'interaction-only',
			size: 'flexible',
			language: 'pl'
		});
	});

	it('lets Cloudflare pick the language when none is given', async () => {
		await render(Turnstile, { sitekey: 'site-key' });

		await vi.waitFor(() => expect(options).toBeDefined());
		expect(options?.language).toBe('auto');
	});

	it('waits for the token and hands it out until reset', async () => {
		const { component } = await render(Turnstile, { sitekey: 'site-key' });
		await vi.waitFor(() => expect(options).toBeDefined());

		const token = component.getToken();
		options?.callback('token-1');
		await expect(token).resolves.toBe('token-1');
		await expect(component.getToken()).resolves.toBe('token-1');

		component.reset();
		expect(api.reset).toHaveBeenCalledWith('widget-1');
		const next = component.getToken();
		options?.callback('token-2');
		await expect(next).resolves.toBe('token-2');
	});

	it('keeps waiting after a failed check and takes the token of the retry', async () => {
		const { component } = await render(Turnstile, { sitekey: 'site-key' });
		await vi.waitFor(() => expect(options).toBeDefined());
		expect(options?.['retry-interval']).toBe(1500);

		const token = component.getToken();
		options?.['error-callback']();
		options?.callback('token-after-retry');
		await expect(token).resolves.toBe('token-after-retry');
	});

	it('restarts a failed check at once when the learner submits', async () => {
		const { component } = await render(Turnstile, { sitekey: 'site-key', timeout: 50 });
		await vi.waitFor(() => expect(options).toBeDefined());

		options?.['error-callback']();
		const token = component.getToken();
		expect(api.reset).toHaveBeenCalledWith('widget-1');
		await expect(token).resolves.toBeUndefined();
	});

	it('takes space in the form only while Cloudflare asks the learner', async () => {
		const { container } = await render(Turnstile, { sitekey: 'site-key' });
		await vi.waitFor(() => expect(options).toBeDefined());
		const widget = container.querySelector('.turnstile');

		expect(widget).toHaveClass('visually-hidden');
		options?.['before-interactive-callback']();
		await vi.waitFor(() => expect(widget).not.toHaveClass('visually-hidden'));
		options?.['after-interactive-callback']();
		await vi.waitFor(() => expect(widget).toHaveClass('visually-hidden'));
	});

	it('does not cut off a challenge the learner is solving', async () => {
		const { component } = await render(Turnstile, { sitekey: 'site-key', timeout: 50 });
		await vi.waitFor(() => expect(options).toBeDefined());

		options?.['before-interactive-callback']();
		vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
		const token = component.getToken();
		vi.advanceTimersByTime(200);
		vi.useRealTimers();
		options?.callback('token-after-click');
		await expect(token).resolves.toBe('token-after-click');
	});

	it('sends the form at once when the script cannot load, and loads it again', async () => {
		vi.mocked(loadTurnstile).mockRejectedValueOnce(new Error('blocked'));
		const { component } = await render(Turnstile, { sitekey: 'site-key', timeout: 10_000 });
		await vi.waitFor(() => expect(loadTurnstile).toHaveBeenCalledOnce());

		await expect(component.getToken()).resolves.toBeUndefined();
		await vi.waitFor(() => expect(loadTurnstile).toHaveBeenCalledTimes(2));
		await vi.waitFor(() => expect(options).toBeDefined());
	});

	it('waits for a fresh token after the old one expires', async () => {
		const { component } = await render(Turnstile, { sitekey: 'site-key' });
		await vi.waitFor(() => expect(options).toBeDefined());

		options?.callback('token-1');
		options?.['expired-callback']();
		const token = component.getToken();
		options?.callback('token-2');
		await expect(token).resolves.toBe('token-2');
	});

	it('draws no widget when the form goes away before the script loads', async () => {
		let finish: (loaded: TurnstileApi) => void = () => {};
		const loading = new Promise<TurnstileApi>((resolve) => {
			finish = resolve;
		});
		vi.mocked(loadTurnstile).mockReturnValueOnce(loading);
		const { unmount } = await render(Turnstile, { sitekey: 'site-key' });
		await vi.waitFor(() => expect(loadTurnstile).toHaveBeenCalledOnce());

		unmount();
		finish(api);
		await loading;
		expect(api.render).not.toHaveBeenCalled();
	});

	it('removes the widget when the form goes away', async () => {
		const { unmount } = await render(Turnstile, { sitekey: 'site-key' });
		await vi.waitFor(() => expect(options).toBeDefined());

		unmount();
		expect(api.remove).toHaveBeenCalledWith('widget-1');
	});
});

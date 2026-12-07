import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import '@study-atelier/ui/styles.css';
import { render } from 'vitest-browser-svelte';
import { m } from '#lib/i18n/i18n.ts';
import type { TimelineEvent } from '#lib/timeline/types/timeline-event.ts';
import EventSidePanel from './EventSidePanel.svelte';

const war: TimelineEvent = {
	id: 'war',
	name: 'Wojna trzydziestoletnia',
	yearFrom: 1618,
	yearTo: 1648,
	yearApproximate: false,
	description: 'Wojna w Europie.',
	source: null
};

describe('EventSidePanel', () => {
	it('shows the event panel while an event is chosen', async () => {
		await render(EventSidePanel, {
			props: { event: war, height: 400, over: false, onclose: vi.fn(), onwhole: vi.fn() }
		});
		await expect.element(page.getByRole('region', { name: war.name })).toBeVisible();
	});

	it('holds no panel while no event is chosen', async () => {
		await render(EventSidePanel, {
			props: { event: undefined, height: 400, over: false, onclose: vi.fn(), onwhole: vi.fn() }
		});
		await expect
			.element(page.getByRole('button', { name: m.timeline.card.close }))
			.not.toBeInTheDocument();
	});

	it('gives the chosen event to the whole-period button', async () => {
		const onwhole = vi.fn();
		await render(EventSidePanel, {
			props: { event: war, height: 400, over: false, onclose: vi.fn(), onwhole }
		});
		await page.getByRole('button', { name: m.timeline.card.showWhole }).click();
		expect(onwhole).toHaveBeenCalledWith(war);
	});
});

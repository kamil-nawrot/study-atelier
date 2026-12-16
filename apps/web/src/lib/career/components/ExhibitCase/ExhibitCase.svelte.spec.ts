import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import '@study-atelier/ui/styles.css';
import { m } from '#lib/i18n/i18n.ts';
import type { Exhibit } from '#lib/career/types/exhibit.ts';
import type { UnlockedTier } from '#lib/career/types/unlocked-tier.ts';
import { sampleExhibitTexts } from '#lib/testing/exhibit-texts/exhibit-texts.ts';
import ExhibitCase from './ExhibitCase.svelte';

const unlocked = (tier: number, seen = true): UnlockedTier => ({
	exhibit: 'collection',
	tier,
	unlockedAt: new Date(2026, 9, tier),
	seenAt: seen ? new Date(2026, 9, 20) : undefined
});

function exhibit(overrides: Partial<Exhibit> = {}): Exhibit {
	return {
		code: 'collection',
		room: 'main_hall',
		hidden: false,
		value: 24,
		thresholds: [1, 10, 50, 100, 250],
		tiers: [unlocked(1), unlocked(2)],
		texts: sampleExhibitTexts(overrides.code ?? 'collection'),
		...overrides
	};
}

describe('ExhibitCase', () => {
	it('names the exhibit and says how far the next tier is', async () => {
		render(ExhibitCase, { props: { exhibit: exhibit() } });

		await expect
			.element(page.getByRole('heading', { level: 3 }))
			.toHaveTextContent(sampleExhibitTexts('collection').name);
		await expect.element(page.getByText(m.career.tier('II', 'V'))).toBeInTheDocument();
		expect(document.querySelector('.numeral')?.textContent).toBe('II');
		await expect.element(page.getByText(m.career.exhibits.collection.count(50))).toBeVisible();
		expect(document.querySelector('.caption strong')?.textContent).toBe('24');
		await expect
			.element(page.getByRole('meter', { name: sampleExhibitTexts('collection').name }))
			.toHaveAttribute('aria-valuemax', '50');
	});

	it('keeps the description behind the button in the corner', async () => {
		render(ExhibitCase, { props: { exhibit: exhibit() } });

		const about = page.getByText(sampleExhibitTexts('collection').about);
		await expect.element(about).not.toBeVisible();
		await page.getByRole('button', { name: m.career.about }).click();
		await expect.element(about).toBeVisible();
		await expect
			.element(page.getByText(sampleExhibitTexts('collection').curiosities[1].text))
			.not.toBeVisible();
	});

	it('marks a tier not seen yet as new', async () => {
		render(ExhibitCase, {
			props: { exhibit: exhibit({ tiers: [unlocked(1), unlocked(2, false)] }) }
		});

		const mark = document.querySelector('.picture > .mark');
		expect(mark?.textContent?.trim()).toBe(m.career.new);
		expect(mark?.getAttribute('aria-hidden')).toBe('true');
		expect(document.querySelector('.band')?.textContent?.trim()).toBe('II');
		expect(document.querySelector('header .visually-hidden')?.textContent).toBe(m.career.new);
	});

	it.each([1280, 390])(
		'keeps the button in the corner off the new badge at %i px',
		async (width) => {
			await page.viewport(width, 800);
			render(ExhibitCase, {
				props: { exhibit: exhibit({ tiers: [unlocked(1), unlocked(2, false)] }) }
			});

			const corner = document.querySelector('.corner')!.getBoundingClientRect();
			const button = page.getByRole('button', { name: m.career.about }).element();
			const mark = document.querySelector('.picture > .mark')!.getBoundingClientRect();
			const hit = document.elementFromPoint(mark.left + mark.width / 2, mark.top + mark.height / 2);

			expect(corner.width).toBe(button.getBoundingClientRect().width);
			expect(hit?.closest('.mark')).not.toBeNull();
		}
	);

	it('puts no numeral on an exhibit without a tier', async () => {
		render(ExhibitCase, { props: { exhibit: exhibit({ value: 0, tiers: [] }) } });

		expect(document.querySelector('.numeral')).toBeNull();
		await expect
			.element(page.getByRole('button', { name: m.career.about }))
			.not.toBeInTheDocument();
		await expect
			.element(
				page.getByRole('button', {
					name: m.career.tierOf('I', sampleExhibitTexts('collection').name)
				})
			)
			.not.toBeInTheDocument();
	});

	it('says when the top tier is reached', async () => {
		render(ExhibitCase, { props: { exhibit: exhibit({ value: 300 }) } });

		await expect.element(page.getByText(m.career.exhibits.collection.count())).toBeVisible();
		expect(m.career.exhibits.collection.count()).toBe('dzieł w atelier');
		expect(m.career.exhibits.collection.count(50)).toBe('z 50 dzieł w atelier');
		expect(m.career.exhibits.regular.count(30)).toBe('z 30 dni w najdłuższej serii powtórek');
		await expect.element(page.getByRole('meter')).not.toBeInTheDocument();
	});

	it('keeps an easter egg hidden behind a hint until it is found', async () => {
		render(ExhibitCase, {
			props: {
				exhibit: exhibit({
					code: 'night_watch',
					hidden: true,
					value: 0,
					thresholds: [1],
					tiers: []
				})
			}
		});

		await expect
			.element(page.getByRole('heading', { level: 3 }))
			.toHaveTextContent(m.career.hiddenName);
		await expect.element(page.getByText(m.career.exhibits.night_watch.hint)).toBeVisible();
		await expect
			.element(page.getByRole('button', { name: m.career.about }))
			.not.toBeInTheDocument();
		await expect
			.element(page.getByText(sampleExhibitTexts('night_watch').name))
			.not.toBeInTheDocument();
		expect(document.querySelector('.lamps')).toBeNull();
	});

	it('says what a found easter egg was awarded for', async () => {
		render(ExhibitCase, {
			props: {
				exhibit: exhibit({
					code: 'back_from_storage',
					hidden: true,
					value: 1,
					thresholds: [1],
					tiers: [{ ...unlocked(1), exhibit: 'back_from_storage' }]
				})
			}
		});

		await expect
			.element(page.getByRole('heading', { level: 3 }))
			.toHaveTextContent(sampleExhibitTexts('back_from_storage').name);
		await expect.element(page.getByText(m.career.exhibits.back_from_storage.awarded)).toBeVisible();
	});
});

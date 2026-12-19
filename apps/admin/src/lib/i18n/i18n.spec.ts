import { describe, expect, it } from 'vitest';
import { m } from './i18n.ts';

const SAMPLE_ARGUMENTS: unknown[] = ['admin@example.com', 'Sample'];

type Text = { key: string; text: string };

function texts(value: unknown, key: string): Text[] {
	if (typeof value === 'string') return [{ key, text: value }];
	if (typeof value === 'function') {
		return SAMPLE_ARGUMENTS.map((sample) => (value as (input: unknown) => unknown)(sample))
			.filter((result): result is string => typeof result === 'string')
			.map((text) => ({ key, text }));
	}
	if (value && typeof value === 'object') {
		return Object.entries(value).flatMap(([name, child]) =>
			texts(child, key ? `${key}.${name}` : name)
		);
	}
	return [];
}

const all = texts(m, '');

describe('the Polish dictionary of the panel', () => {
	it('reads every text', () => {
		expect(all.length).toBeGreaterThan(40);
	});

	it('uses no exclamation marks', () => {
		expect(all.filter(({ text }) => text.includes('!')).map(({ key }) => key)).toEqual([]);
	});

	it('uses the single … character instead of three dots', () => {
		expect(all.filter(({ text }) => text.includes('...')).map(({ key }) => key)).toEqual([]);
	});

	it('names the page and the panel in the title', () => {
		expect(m.app.pageTitle('Eksponaty')).toBe('Eksponaty · Panel administracyjny');
	});
});

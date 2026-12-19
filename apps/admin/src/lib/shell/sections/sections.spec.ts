import { describe, expect, it, vi } from 'vitest';
import { isCurrent, sections } from './sections.ts';

vi.mock('$app/paths', () => ({ resolve: (path: string) => path.replace('/(admin)', '') }));

describe('sections', () => {
	it('lists the exhibits, the feedback and the announcements', () => {
		expect(sections.map((section) => section.route)).toEqual([
			'/(admin)/exhibits',
			'/(admin)/feedback',
			'/(admin)/announcements'
		]);
	});

	it('marks a section current on its page and its sub-pages only', () => {
		const [exhibits] = sections;

		expect(isCurrent(exhibits, '/exhibits')).toBe(true);
		expect(isCurrent(exhibits, '/exhibits/night_watch')).toBe(true);
		expect(isCurrent(exhibits, '/exhibits-archive')).toBe(false);
		expect(isCurrent(exhibits, '/feedback')).toBe(false);
	});
});

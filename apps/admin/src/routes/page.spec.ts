import { describe, expect, it } from 'vitest';
import { isRedirect } from '@sveltejs/kit';
import { load } from './+page';

type LoadEvent = Parameters<typeof load>[0];

describe('start page load', () => {
	it('opens the exhibits', () => {
		let thrown: unknown;
		try {
			load({} as LoadEvent);
		} catch (error) {
			thrown = error;
		}

		expect(isRedirect(thrown) && thrown).toMatchObject({ status: 307, location: '/exhibits' });
	});
});

import { afterEach, describe, expect, it, vi } from 'vitest';
import { leaveForClient } from './leave-for-client.ts';

describe('leaveForClient', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('sends the browser to the client', () => {
		const assign = vi.fn();
		vi.stubGlobal('window', { location: { assign } });

		leaveForClient('https://claude.example.test/callback?code=1');

		expect(assign).toHaveBeenCalledWith('https://claude.example.test/callback?code=1');
	});
});

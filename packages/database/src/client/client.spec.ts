import { describe, expect, it } from 'vitest';
import { createDatabaseClient } from './client.ts';

describe('createDatabaseClient', () => {
	it('creates a client of the given project', () => {
		const client = createDatabaseClient('https://abcd.supabase.co', 'test-key');

		expect(client.from('profiles').select).toBeTypeOf('function');
		expect(client.auth).toBeDefined();
	});
});

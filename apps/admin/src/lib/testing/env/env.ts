import { vi } from 'vitest';

vi.mock('$app/env/public', () => ({
	SUPABASE_URL: 'https://abcd.supabase.co',
	SUPABASE_PUBLISHABLE_KEY: 'test-key',
	TURNSTILE_SITE_KEY: undefined
}));

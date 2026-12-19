import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		expect: { requireAssertions: true },
		environment: 'node',
		include: ['src/**/*.spec.ts'],
		coverage: {
			provider: 'v8',
			include: ['src/**/*.ts'],
			exclude: ['src/**/*.spec.ts', 'src/database.types.ts'],
			reporter: ['text-summary', 'json-summary', 'html'],
			thresholds: { statements: 100, branches: 100, functions: 100, lines: 100 }
		}
	}
});

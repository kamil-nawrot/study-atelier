import path from 'node:path';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import base from '../../eslint.config.base.js';

export default defineConfig(
	includeIgnoreFile(path.resolve(import.meta.dirname, '.gitignore')),
	base,
	{
		files: ['**/*.ts', '**/*.svelte'],
		ignores: ['**/*-data.ts', '**/*.spec.ts', '**/testing/**'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						{
							regex: '(^|/)supabase\\.ts$',
							message: 'Only *-data.ts files import the Supabase client (ADR-0126).'
						}
					]
				}
			]
		}
	},
	{
		files: ['src/**/*.ts', 'src/**/*.svelte'],
		rules: { 'study-atelier/import-paths': 'error' }
	}
);

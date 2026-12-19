import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	SUPABASE_URL: {
		public: true,
		static: true,
		description: 'URL of the Supabase project, for example https://abcd.supabase.co'
	},
	SUPABASE_PUBLISHABLE_KEY: {
		public: true,
		static: true,
		description: 'Publishable (client) API key of the Supabase project'
	},
	TURNSTILE_SITE_KEY: {
		public: true,
		static: true,
		schema: (value) => value || undefined,
		description: 'Cloudflare Turnstile site key; without it the sign-in form shows no captcha'
	}
});

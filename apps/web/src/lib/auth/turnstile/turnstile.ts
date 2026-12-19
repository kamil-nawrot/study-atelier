import { TURNSTILE_SITE_KEY } from '$app/env/public';
import { locale } from '#lib/i18n/i18n.ts';

export const turnstileProps = { sitekey: TURNSTILE_SITE_KEY, language: locale };

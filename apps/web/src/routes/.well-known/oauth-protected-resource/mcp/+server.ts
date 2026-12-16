import { json, type RequestHandler } from '@sveltejs/kit';
import { SUPABASE_URL } from '$app/env/public';
import { protectedResourceMetadata } from '#lib/mcp/protected-resource/protected-resource.ts';

export const GET: RequestHandler = ({ url }) =>
	json(protectedResourceMetadata(url.origin, SUPABASE_URL), {
		headers: { 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=300' }
	});

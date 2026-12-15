import type { RequestHandler } from '@sveltejs/kit';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '$app/env/public';
import { serveMcp } from '#lib/mcp/mcp-server/mcp-server.ts';

const config = { supabaseUrl: SUPABASE_URL, publishableKey: SUPABASE_PUBLISHABLE_KEY };

const handle: RequestHandler = ({ request }) => serveMcp(request, config);

export const GET = handle;
export const POST = handle;
export const DELETE = handle;

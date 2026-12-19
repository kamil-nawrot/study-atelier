import { createClient } from '@supabase/supabase-js';
import type { Database } from '@study-atelier/database/database.types.ts';
import type { McpConfig } from '#lib/mcp/types/mcp-config.ts';

type AdminResult = { admin: boolean } | { error: string };

export async function checkAdmin(token: string, config: McpConfig): Promise<AdminResult> {
	const client = createClient<Database>(config.supabaseUrl, config.publishableKey, {
		accessToken: async () => token
	});
	const { data, error } = await client.rpc('is_admin');
	if (error) return { error: error.message };
	return { admin: data === true };
}

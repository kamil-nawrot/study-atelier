import { createClient } from '@supabase/supabase-js';
import type { Database } from '#lib/shared/data/database.types.ts';
import type { McpConfig } from '#lib/mcp/types/mcp-config.ts';

export type ExhibitEntry = {
	code: string;
	name: string | null;
	room: string;
	position: number;
	hidden: boolean;
	draft: boolean;
};

type ExhibitsResult = { exhibits: ExhibitEntry[] } | { error: string };

export async function listExhibits(token: string, config: McpConfig): Promise<ExhibitsResult> {
	const client = createClient<Database>(config.supabaseUrl, config.publishableKey, {
		accessToken: async () => token
	});
	const { data, error } = await client
		.from('exhibits')
		.select('code, room_code, position, hidden, exhibit_texts(version, name)')
		.order('room_code')
		.order('position');
	if (error) return { error: error.message };
	return {
		exhibits: data.map((row) => ({
			code: row.code,
			name: row.exhibit_texts.find((texts) => texts.version === 'published')?.name ?? null,
			room: row.room_code,
			position: row.position,
			hidden: row.hidden,
			draft: row.exhibit_texts.some((texts) => texts.version === 'draft')
		}))
	};
}

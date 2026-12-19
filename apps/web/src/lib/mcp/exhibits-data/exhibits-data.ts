import { createClient } from '@supabase/supabase-js';
import type { Database } from '@study-atelier/database/database.types.ts';
import type { McpConfig } from '#lib/mcp/types/mcp-config.ts';

export type ExhibitEntry = {
	code: string;
	name: string | null;
	room: string;
	position: number;
	hidden: boolean;
};

type ExhibitsResult = { exhibits: ExhibitEntry[] } | { error: string };

export async function listExhibits(token: string, config: McpConfig): Promise<ExhibitsResult> {
	const client = createClient<Database>(config.supabaseUrl, config.publishableKey, {
		accessToken: async () => token
	});
	const { data, error } = await client
		.from('exhibits')
		.select('code, room_code, position, hidden, exhibit_texts(name)')
		.eq('exhibit_texts.version', 'published')
		.order('room_code')
		.order('position');
	if (error) return { error: error.message };
	return {
		exhibits: data.map((row) => ({
			code: row.code,
			name: row.exhibit_texts[0]?.name ?? null,
			room: row.room_code,
			position: row.position,
			hidden: row.hidden
		}))
	};
}

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '#lib/shared/data/database.types.ts';
import type { ExhibitDetails } from '#lib/mcp/types/exhibit-details.ts';
import type { ExhibitDraft } from '#lib/mcp/types/exhibit-draft.ts';
import type { ExhibitVersion } from '#lib/mcp/types/exhibit-version.ts';
import type { McpConfig } from '#lib/mcp/types/mcp-config.ts';

type ExhibitResult = { exhibit: ExhibitDetails } | { missing: true } | { error: string };
type SaveResult = { saved: boolean } | { missing: true } | { error: string };

type TextsRow = {
	version: string;
	name: string;
	about: string;
	exhibit_curiosities: ExhibitVersion['curiosities'];
};

function client(token: string, config: McpConfig): SupabaseClient<Database> {
	return createClient<Database>(config.supabaseUrl, config.publishableKey, {
		accessToken: async () => token
	});
}

function version(rows: TextsRow[], name: 'published' | 'draft'): ExhibitVersion | null {
	const row = rows.find((texts) => texts.version === name);
	if (!row) return null;
	return {
		name: row.name,
		about: row.about,
		curiosities: [...row.exhibit_curiosities]
			.sort((a, b) => a.tier - b.tier)
			.map(({ tier, text, source }) => ({ tier, text, source }))
	};
}

export async function readExhibit(
	token: string,
	config: McpConfig,
	code: string
): Promise<ExhibitResult> {
	const { data, error } = await client(token, config)
		.from('exhibits')
		.select(
			'code, thresholds, exhibit_texts(version, name, about, exhibit_curiosities(tier, text, source))'
		)
		.eq('code', code)
		.maybeSingle();
	if (error) return { error: error.message };
	if (!data) return { missing: true };
	return {
		exhibit: {
			code: data.code,
			tiers: data.thresholds.length,
			published: version(data.exhibit_texts, 'published'),
			draft: version(data.exhibit_texts, 'draft')
		}
	};
}

export async function saveExhibitDraft(
	token: string,
	config: McpConfig,
	draft: ExhibitDraft
): Promise<SaveResult> {
	const { data, error } = await client(token, config).rpc('save_exhibit_draft', {
		exhibit_code: draft.code,
		draft_name: draft.name,
		draft_about: draft.about,
		draft_curiosities: draft.curiosities.map(({ tier, text, source }) => ({ tier, text, source }))
	});
	if (error?.code === 'PT404') return { missing: true };
	if (error) return { error: error.message };
	return { saved: data };
}

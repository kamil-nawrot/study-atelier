const lower = (v) => v?.toLowerCase();
const pair = (r) => [r.from_id, r.to_id].sort().join('|');

const UNIQUES = {
	'public.artwork_fields': [(r) => lower(r.name), (r) => r.position],
	'public.artwork_relations': [pair],
	'public.author_relations': [pair],
	'public.category_values': [(r) => `${r.category_code}|${lower(r.name)}`],
	'public.extra_cards': [
		(r) => r.glossary_entry_id && `g${r.glossary_entry_id}`,
		(r) => r.symbol_id && `s${r.symbol_id}`,
		(r) => r.timeline_event_id && `t${r.timeline_event_id}`
	],
	'public.glossary_entries': [(r) => lower(r.name)],
	'public.symbols': [(r) => lower(r.name)],
	'public.point_events': [
		(r) => r.kind === 'right_answers' && `a${r.day_start}`,
		(r) => r.kind === 'easter_egg' && `e${r.code}`,
		(r) => r.kind === 'plan_day' && `d${r.day_start}`,
		(r) => r.item_id && `i${r.kind}|${r.item_id}`
	],
	'public.artworks': [(r) => r.record_number],
	'public.artwork_images': [(r) => `${r.artwork_id}|${r.position}`],
	'public.note_links': [
		(r) =>
			[
				'source_artwork_id',
				'source_value_id',
				'source_era_code',
				'source_visit_id',
				'target_artwork_id',
				'target_value_id',
				'target_era_code'
			]
				.map((c) => r[c])
				.join('|')
	],
	'public.symbol_meanings': [(r) => `${r.symbol_id}|${r.position}`],
	'public.symbol_meaning_contexts': [(r) => `${r.meaning_id}|${r.position}`]
};

export function findDuplicates(expected) {
	const found = [];
	for (const [table, keys] of Object.entries(UNIQUES)) {
		const rows = expected.get(table) ?? [];
		keys.forEach((key, n) => {
			const seen = new Map();
			for (const row of rows) {
				const k = key(row);
				if (k === false || k === null || k === undefined || k === '') continue;
				if (seen.has(k)) found.push({ table, index: n, key: k, rows: [seen.get(k), row] });
				else seen.set(k, row);
			}
		});
	}
	return found;
}

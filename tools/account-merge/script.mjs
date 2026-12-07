import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { compareTable, loadSnapshots } from './compare.mjs';
import { findDuplicates } from './uniques.mjs';

const DEV_WINS = new Set(['public.review_cards', 'public.extra_cards']);
const KEPT = new Set([
	'same',
	'kept-prod-new',
	'kept-prod-change',
	'kept-prod-delete',
	'deleted-both'
]);

const quoteIdent = (name) =>
	name
		.split('.')
		.map((p) => `"${p}"`)
		.join('.');

function json(table, row, columns) {
	const value = (c) =>
		table.jsonColumns.includes(c) && row[c] !== null ? JSON.parse(row[c]) : row[c];
	const text = JSON.stringify(Object.fromEntries(columns.map((c) => [c, value(c)])));
	if (text.includes('$j$')) throw new Error('row holds the dollar quote');
	return `$j$${text}$j$`;
}

function record(table, row, columns) {
	return `json_populate_record(null::${quoteIdent(table.name)}, ${json(table, row, columns)})`;
}

function list(columns) {
	return columns.map((c) => `"${c}"`).join(', ');
}

function insert(table, row) {
	const columns = table.columns.filter((c) => c !== table.identity);
	return `insert into ${quoteIdent(table.name)} (${list(columns)}) select ${list(columns)} from ${record(table, row, columns)};`;
}

function where(table, row) {
	return `(${list(table.key)}) = (select ${list(table.key)} from ${record(table, row, table.key)})`;
}

function update(table, current, row, columns) {
	return `update ${quoteIdent(table.name)} set (${list(columns)}) = (select ${list(columns)} from ${record(table, row, columns)}) where ${where(table, current)} and owner_id = $o$;`;
}

function remove(table, row) {
	return `delete from ${quoteIdent(table.name)} where ${where(table, row)} and owner_id = $o$;`;
}

function fixStreak(table, entry, prodRows) {
	if (table.name !== 'public.point_events' || entry.dev.kind !== 'plan_day') return entry.dev;
	const last = prodRows
		.filter((r) => r.kind === 'plan_day' && r.streak_days)
		.sort((a, b) => a.day_start.localeCompare(b.day_start))
		.at(-1);
	const days = Math.round(
		(Date.parse(entry.dev.day_start) - Date.parse(last.day_start)) / 86400000
	);
	if (days <= 0) return entry.dev;
	return { ...entry.dev, streak_days: String(Number(last.streak_days) + days) };
}

function earnedOnProd(table, row) {
	if (table.name !== 'public.point_events' || !row.item_id) return false;
	return table.rows.prod.some((r) => r.kind === row.kind && r.item_id === row.item_id);
}

export function buildMerge(root, learner) {
	const { tables } = loadSnapshots(root, learner);
	const statements = [];
	const images = [];
	const expected = new Map();
	const counts = {};
	for (const table of tables) {
		const entries = compareTable(table);
		const want = [];
		for (const entry of entries) {
			counts[entry.kind] = (counts[entry.kind] ?? 0) + 1;
			if (KEPT.has(entry.kind)) {
				if (entry.prod) want.push(entry.prod);
				continue;
			}
			if (table.name === 'storage.objects') {
				if (entry.kind !== 'insert') throw new Error(`storage.objects ${entry.kind} ${entry.key}`);
				images.push(entry.dev.name);
				want.push(entry.dev);
				continue;
			}
			if (entry.kind === 'insert' && earnedOnProd(table, entry.dev)) {
				counts['skipped-earned-on-prod'] = (counts['skipped-earned-on-prod'] ?? 0) + 1;
			} else if (entry.kind === 'insert') {
				const row = fixStreak(table, entry, table.rows.prod);
				statements.push(insert(table, row));
				want.push(row);
			} else if (entry.kind === 'update' || entry.kind === 'merge-columns') {
				statements.push(update(table, entry.prod, entry.dev, entry.columns));
				want.push({
					...entry.prod,
					...Object.fromEntries(entry.columns.map((c) => [c, entry.dev[c]]))
				});
			} else if (entry.kind === 'delete') {
				statements.push(remove(table, entry.prod));
			} else if (
				(entry.kind === 'conflict-changed-both' || entry.kind === 'conflict-new-both') &&
				DEV_WINS.has(table.name)
			) {
				const columns = table.columns.filter(
					(c) => c !== table.identity && entry.prod[c] !== entry.dev[c]
				);
				statements.push(update(table, entry.prod, entry.dev, columns));
				want.push(entry.dev);
			} else {
				throw new Error(`no rule for ${table.name} ${entry.kind} ${entry.key}`);
			}
		}
		expected.set(table.name, want);
	}
	return { statements, images, expected, counts, tables };
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
	const [root, learner, out] = process.argv.slice(2);
	const { statements, images, counts, expected } = buildMerge(root, learner);
	const duplicates = findDuplicates(expected);
	if (duplicates.length) {
		for (const d of duplicates) console.error(`duplicate in ${d.table}: ${d.key}`);
		process.exit(1);
	}
	const sql = [
		'begin;',
		'set local session_replication_role = replica;',
		...statements,
		'commit;',
		''
	]
		.join('\n')
		.replaceAll('$o$', `'${learner}'`);
	mkdirSync(out, { recursive: true });
	writeFileSync(path.join(out, 'merge.sql'), sql);
	for (const image of images) {
		const target = path.join(out, 'images', image);
		mkdirSync(path.dirname(target), { recursive: true });
		copyFileSync(path.join(root, 'dev', 'images', image), target);
	}
	console.log(counts);
	console.log(`statements: ${statements.length}, images: ${images.length}`);
}

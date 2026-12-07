import { strict as assert } from 'node:assert';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { compareTable } from './compare.mjs';
import { readDump } from './dump.mjs';
import { findDuplicates } from './uniques.mjs';

function dumpFile(text) {
	const dir = mkdtempSync(path.join(tmpdir(), 'account-merge-'));
	const file = path.join(dir, 'data.sql');
	writeFileSync(file, text);
	return file;
}

test('reads quoted and unquoted COPY blocks with escapes and nulls', () => {
	const file = dumpFile(
		[
			'COPY "public"."notes" ("id", "body", "extra") FROM stdin;',
			'1\tline\\none\\ttab\t\\N',
			'\\.',
			'COPY public.tags (id, name) FROM stdin;',
			'7\tback\\\\slash',
			'\\.',
			''
		].join('\n')
	);
	const tables = readDump(file);
	assert.deepEqual(tables.get('public.notes').rows, [
		{ id: '1', body: 'line\none\ttab', extra: null }
	]);
	assert.deepEqual(tables.get('public.tags').rows, [{ id: '7', name: 'back\\slash' }]);
});

const table = (rows) => ({
	name: 'public.cards',
	columns: ['id', 'owner_id', 'due', 'note'],
	key: ['id'],
	jsonColumns: [],
	rows
});
const row = (id, due, note) => ({ id, owner_id: 'o', due, note });
const kinds = (t) => Object.fromEntries(compareTable(t).map((e) => [e.key, e.kind]));

test('sorts every row by the side that changed it', () => {
	const t = table({
		base: [
			row('a', '1', 'x'),
			row('b', '1', 'x'),
			row('c', '1', 'x'),
			row('d', '1', 'x'),
			row('e', '1', 'x')
		],
		prod: [
			row('a', '1', 'x'),
			row('b', '2', 'x'),
			row('c', '1', 'x'),
			row('d', '1', 'x'),
			row('e', '1', 'x'),
			row('p', '1', 'x')
		],
		dev: [
			row('a', '1', 'x'),
			row('b', '1', 'x'),
			row('c', '3', 'x'),
			row('e', '1', 'x'),
			row('n', '1', 'x')
		]
	});
	assert.deepEqual(kinds(t), {
		a: 'same',
		b: 'kept-prod-change',
		c: 'update',
		d: 'delete',
		e: 'same',
		p: 'kept-prod-new',
		n: 'insert'
	});
});

test('merges changes to different columns and flags a clash on the same column', () => {
	const t = table({
		base: [row('a', '1', 'x'), row('b', '1', 'x')],
		prod: [row('a', '2', 'x'), row('b', '2', 'x')],
		dev: [row('a', '1', 'y'), row('b', '3', 'x')]
	});
	const [a, b] = compareTable(t);
	assert.equal(a.kind, 'merge-columns');
	assert.deepEqual(a.columns, ['note']);
	assert.equal(b.kind, 'conflict-changed-both');
	assert.deepEqual(b.clash, ['due']);
});

test('matches identity rows by content, whatever their ids', () => {
	const log = (id, at) => ({ id, owner_id: 'o', at });
	const t = {
		name: 'public.log',
		columns: ['id', 'owner_id', 'at'],
		key: ['id'],
		identity: 'id',
		jsonColumns: [],
		rows: {
			base: [log('1', 'mon')],
			prod: [log('1', 'mon'), log('2', 'tue')],
			dev: [log('900', 'mon'), log('2', 'thu'), log('901', 'thu')]
		}
	};
	const counts = {};
	for (const e of compareTable(t)) counts[e.kind] = (counts[e.kind] ?? 0) + 1;
	assert.deepEqual(counts, { same: 1, 'kept-prod-new': 1, insert: 2 });
});

test('finds a one-time point event earned twice', () => {
	const event = (id, day) => ({
		id,
		kind: 'settled',
		item_id: 'art',
		day_start: null,
		code: null,
		occurred_at: day
	});
	const found = findDuplicates(
		new Map([['public.point_events', [event('1', 'mon'), event('2', 'thu')]]])
	);
	assert.equal(found.length, 1);
	assert.equal(found[0].key, 'isettled|art');
});

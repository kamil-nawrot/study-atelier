import { readFileSync } from 'node:fs';
import path from 'node:path';
import { readDump } from './dump.mjs';

export const SNAPSHOTS = ['base', 'prod', 'dev'];
const SKIPPED = new Set(['private.atl734_backup']);

export function readSchema(file) {
	const sql = readFileSync(file, 'utf8');
	const keys = new Map();
	for (const m of sql.matchAll(
		/ALTER TABLE ONLY "([^"]+)"\."([^"]+)"\s+ADD CONSTRAINT "[^"]+" PRIMARY KEY \(([^)]+)\)/g
	)) {
		keys.set(
			`${m[1]}.${m[2]}`,
			m[3].split(', ').map((c) => c.replace(/"/g, ''))
		);
	}
	const identities = new Map();
	for (const m of sql.matchAll(
		/ALTER TABLE "([^"]+)"\."([^"]+)" ALTER COLUMN "([^"]+)" ADD GENERATED/g
	)) {
		identities.set(`${m[1]}.${m[2]}`, m[3]);
	}
	const jsonColumns = new Map();
	for (const m of sql.matchAll(
		/CREATE TABLE IF NOT EXISTS "([^"]+)"\."([^"]+)" \(([\s\S]*?)\n\);/g
	)) {
		const columns = [...m[3].matchAll(/^\s+"([^"]+)" "?jsonb?"?[ ,\n]/gm)].map((c) => c[1]);
		if (columns.length) jsonColumns.set(`${m[1]}.${m[2]}`, columns);
	}
	return { keys, identities, jsonColumns };
}

function ownedBy(table, learner) {
	if (table.name === 'storage.objects') {
		return (r) => r.bucket_id === 'artwork-images' && r.name.startsWith(`${learner}/`);
	}
	if (table.columns.includes('owner_id')) return (r) => r.owner_id === learner;
	return null;
}

export function loadSnapshots(root, learner) {
	const dumps = Object.fromEntries(
		SNAPSHOTS.map((s) => [s, readDump(path.join(root, s, 'database', 'data.sql'))])
	);
	const schema = readSchema(path.join(root, 'prod', 'database', 'schema.sql'));
	schema.keys.set('storage.objects', ['name']);
	const tables = [];
	for (const [name, prodTable] of dumps.prod) {
		if (SKIPPED.has(name)) continue;
		if (!name.startsWith('public.') && !name.startsWith('private.') && name !== 'storage.objects')
			continue;
		const owned = ownedBy(prodTable, learner);
		if (!owned) continue;
		const columns =
			name === 'storage.objects'
				? ['bucket_id', 'name']
				: prodTable.columns.filter((c) =>
						SNAPSHOTS.every((s) => dumps[s].get(name)?.columns.includes(c))
					);
		const rows = Object.fromEntries(
			SNAPSHOTS.map((s) => [s, (dumps[s].get(name)?.rows ?? []).filter(owned)])
		);
		tables.push({
			name,
			columns,
			droppedColumns: SNAPSHOTS.flatMap((s) =>
				(dumps[s].get(name)?.columns ?? [])
					.filter((c) => !columns.includes(c))
					.map((c) => `${s}:${c}`)
			),
			key: schema.keys.get(name),
			identity: schema.identities.get(name),
			jsonColumns: schema.jsonColumns.get(name) ?? [],
			rows
		});
	}
	return { tables, dumps };
}

const same = (a, b) => a === b;

function contentKey(table, row) {
	return table.columns
		.filter((c) => c !== table.identity)
		.map((c) => row[c])
		.join('\u0001');
}

function indexRows(table, rows) {
	const index = new Map();
	for (const row of rows) {
		const base = table.identity
			? contentKey(table, row)
			: table.key.map((c) => row[c]).join('\u0001');
		let key = base;
		for (let n = 2; index.has(key); n++) key = `${base}#${n}`;
		index.set(key, row);
	}
	return index;
}

function changedColumns(table, from, to) {
	return table.columns.filter((c) => c !== table.identity && !same(from[c], to[c]));
}

export function compareTable(table) {
	const index = Object.fromEntries(SNAPSHOTS.map((s) => [s, indexRows(table, table.rows[s])]));
	const keys = new Set(SNAPSHOTS.flatMap((s) => [...index[s].keys()]));
	const result = [];
	for (const key of keys) {
		const [base, prod, dev] = SNAPSHOTS.map((s) => index[s].get(key));
		const entry = { key, base, prod, dev };
		if (!base) {
			if (prod && dev) {
				const diff = changedColumns(table, prod, dev);
				entry.kind = diff.length ? 'conflict-new-both' : 'same';
				entry.columns = diff;
			} else entry.kind = dev ? 'insert' : 'kept-prod-new';
		} else if (!prod && !dev) entry.kind = 'deleted-both';
		else if (!prod) {
			const devChanges = changedColumns(table, base, dev);
			entry.kind = devChanges.length ? 'conflict-deleted-on-prod' : 'kept-prod-delete';
			entry.columns = devChanges;
		} else if (!dev) {
			const prodChanges = changedColumns(table, base, prod);
			entry.kind = prodChanges.length ? 'conflict-deleted-on-dev' : 'delete';
			entry.columns = prodChanges;
		} else {
			const prodChanges = changedColumns(table, base, prod);
			const devChanges = changedColumns(table, base, dev);
			if (!devChanges.length) entry.kind = prodChanges.length ? 'kept-prod-change' : 'same';
			else if (!prodChanges.length) {
				entry.kind = 'update';
				entry.columns = devChanges;
			} else {
				const clash = devChanges.filter((c) => prodChanges.includes(c) && !same(prod[c], dev[c]));
				entry.kind = clash.length ? 'conflict-changed-both' : 'merge-columns';
				entry.columns = devChanges.filter((c) => !prodChanges.includes(c));
				entry.clash = clash;
				entry.prodColumns = prodChanges;
			}
		}
		result.push(entry);
	}
	return result;
}

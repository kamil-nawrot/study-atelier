import { readDump } from './dump.mjs';
import { buildMerge } from './script.mjs';

const [root, learner, afterFile] = process.argv.slice(2);
const { expected, tables } = buildMerge(root, learner);
const after = readDump(afterFile);
let problems = 0;
for (const table of tables) {
	if (table.name === 'storage.objects') continue;
	const key = (r) =>
		table.columns
			.filter((c) => c !== table.identity)
			.map((c) =>
				table.jsonColumns.includes(c) && r[c] !== null ? JSON.stringify(JSON.parse(r[c])) : r[c]
			)
			.join('\u0001');
	const count = (rows) => {
		const m = new Map();
		for (const r of rows) m.set(key(r), (m.get(key(r)) ?? 0) + 1);
		return m;
	};
	const want = count(expected.get(table.name));
	const have = count((after.get(table.name)?.rows ?? []).filter((r) => r.owner_id === learner));
	const missing = [...want].filter(([k, n]) => (have.get(k) ?? 0) < n).length;
	const extra = [...have].filter(([k, n]) => (want.get(k) ?? 0) < n).length;
	const total = [...have.values()].reduce((a, b) => a + b, 0);
	if (missing || extra) {
		problems++;
		console.log(`${table.name}: missing ${missing}, unexpected ${extra}`);
	} else console.log(`${table.name}: ${total} rows as expected`);
}
console.log(problems ? `PROBLEMS in ${problems} tables` : 'all tables match');

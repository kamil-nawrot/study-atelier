import { compareTable, loadSnapshots } from './compare.mjs';

const [root, learner] = process.argv.slice(2);
const { tables } = loadSnapshots(root, learner);
const totals = {};
for (const table of tables) {
	const entries = compareTable(table);
	const counts = {};
	for (const e of entries) counts[e.kind] = (counts[e.kind] ?? 0) + 1;
	for (const [k, n] of Object.entries(counts)) totals[k] = (totals[k] ?? 0) + n;
	const interesting = Object.entries(counts).filter(([k]) => k !== 'same');
	if (!interesting.length) continue;
	console.log(
		table.name.padEnd(34),
		interesting.map(([k, n]) => `${k}=${n}`).join(' '),
		table.droppedColumns.length ? `(ignored: ${table.droppedColumns.join(',')})` : ''
	);
	for (const e of entries.filter(
		(e) => e.kind.startsWith('conflict') || e.kind === 'merge-columns'
	)) {
		console.log(
			'   ',
			e.kind,
			e.key.slice(0, 40),
			JSON.stringify({ dev: e.columns, clash: e.clash, prod: e.prodColumns })
		);
	}
}
console.log('\nTOTAL', totals);

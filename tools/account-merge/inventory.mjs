import path from 'node:path';
import { readDump } from './dump.mjs';

const root = process.argv[2];
const snapshots = ['base', 'prod', 'dev'];
const dumps = Object.fromEntries(
	snapshots.map((s) => [s, readDump(path.join(root, s, 'database', 'data.sql'))])
);

for (const s of snapshots) {
	const users = dumps[s].get('auth.users').rows;
	console.log(`\n== ${s}: ${users.length} users`);
	for (const u of users) {
		const owned = [...dumps[s].values()]
			.filter((t) => t.name.startsWith('public.') && t.columns.includes('owner_id'))
			.reduce((n, t) => n + t.rows.filter((r) => r.owner_id === u.id).length, 0);
		console.log(
			[u.id, u.email, u.created_at?.slice(0, 16), u.last_sign_in_at?.slice(0, 16), owned].join(
				' | '
			)
		);
	}
}

const tables = new Set(snapshots.flatMap((s) => [...dumps[s].keys()]));
const missing = [...tables].filter((t) => snapshots.some((s) => !dumps[s].has(t)));
console.log('\ntables missing in some snapshot:', missing);
for (const t of tables) {
	const cols = snapshots.map((s) => dumps[s].get(t)?.columns.join(','));
	if (new Set(cols.filter(Boolean)).size > 1) console.log('columns differ:', t);
}

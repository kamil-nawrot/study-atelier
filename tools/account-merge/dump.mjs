import { readFileSync } from 'node:fs';

const ESCAPES = { b: '\b', f: '\f', n: '\n', r: '\r', t: '\t', v: '\v', '\\': '\\' };

function unescapeField(field) {
	if (field === '\\N') return null;
	if (!field.includes('\\')) return field;
	return field.replace(/\\(x[0-9a-fA-F]{1,2}|[0-7]{1,3}|.)/g, (_, code) => {
		if (code[0] === 'x') return String.fromCharCode(parseInt(code.slice(1), 16));
		if (/^[0-7]/.test(code)) return String.fromCharCode(parseInt(code, 8));
		return ESCAPES[code] ?? code;
	});
}

export function readDump(file) {
	const tables = new Map();
	const lines = readFileSync(file, 'utf8').split('\n');
	let current = null;
	for (const line of lines) {
		if (current) {
			if (line === '\\.') {
				current = null;
				continue;
			}
			const values = line.split('\t').map(unescapeField);
			current.rows.push(Object.fromEntries(current.columns.map((c, i) => [c, values[i]])));
			continue;
		}
		const match = line.match(/^COPY "?([^".]+)"?\."?([^" ]+?)"? \((.*)\) FROM stdin;$/);
		if (!match) continue;
		current = {
			name: `${match[1]}.${match[2]}`,
			columns: match[3].split(', ').map((c) => c.replace(/^"|"$/g, '')),
			rows: []
		};
		tables.set(current.name, current);
	}
	return tables;
}

import { execFileSync, spawnSync } from 'node:child_process';
import {
	closeSync,
	existsSync,
	mkdirSync,
	openSync,
	readFileSync,
	readdirSync,
	rmSync
} from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { nodeEnv } from '../node-env/node-env.mjs';

const SHARED_PACKAGES = ['packages/ui', 'packages/database'];
const PACKAGES = [
	{
		dir: 'apps/web',
		limits: ['--layout', 'src/lib'],
		dependencies: true,
		consumes: SHARED_PACKAGES
	},
	{
		dir: 'apps/admin',
		limits: ['--layout', 'src/lib'],
		dependencies: true,
		consumes: SHARED_PACKAGES
	},
	{ dir: 'packages/ui', limits: ['--stories'], dependencies: false },
	{ dir: 'packages/database', limits: null, dependencies: false }
];
const LINTED = /\.(ts|js|mjs|cjs|svelte)$/;
const STYLED = /\.(css|svelte)$/;
const TESTED = /^src\/.*\.(ts|js|svelte)$/;
const SPEC = /\.(spec|test)\.(ts|js)$/;
const OWNERS_UNTRACKED = /^(design|supabase\/snippets)\//;
const ROOT_CONFIG =
	/^(package\.json|pnpm-lock\.yaml|pnpm-workspace\.yaml|\.nvmrc|eslint\.config\.[cm]?js|stylelint\.config\.[cm]?js|tsconfig[^/]*\.json|lint\/.*)$/;
const ISSUE_BRANCH = /^(feature|bugfix)\/atl-(\d+)-/;
const ALBUM_FILES = /^apps\/web\/(static\/albums|src\/lib\/albums)\//;

export function splitNul(text) {
	return text.split('\0').filter(Boolean);
}

export function isOwnersUntracked(file) {
	return OWNERS_UNTRACKED.test(file);
}

export function consumesChange(pkg, files) {
	return (pkg.consumes ?? []).some((dir) => files.some((file) => file.startsWith(`${dir}/`)));
}

export function touchesRootConfig(files) {
	return files.some((file) => ROOT_CONFIG.test(file));
}

export function touchesAlbums(files) {
	return files.some((file) => ALBUM_FILES.test(file));
}

export function summary(results, files, all) {
	if (results.length === 0) {
		return all
			? 'No checks ran.'
			: `No check applies to these ${files.length} changed files, so nothing was linted or type-checked. Run pnpm verify --all before pushing if the change can affect code.`;
	}
	const failed = results.filter((result) => !result.passed);
	return failed.length === 0
		? `All ${results.length} checks passed.`
		: `${failed.length} of ${results.length} checks failed.`;
}

const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const args = process.argv.slice(2);
const all = args.includes('--all');
const related = args.includes('--related');
const baseIndex = args.indexOf('--base');
const logDir = path.join(root, 'tmp', 'verify');

function git(...gitArgs) {
	return execFileSync('git', gitArgs, { cwd: root, encoding: 'utf8' }).trim();
}

function gitList(...gitArgs) {
	return splitNul(execFileSync('git', gitArgs, { cwd: root, encoding: 'utf8' }));
}

function baseRef() {
	if (baseIndex !== -1) return args[baseIndex + 1];
	const upstream = ['origin/develop', 'develop'].find((ref) => {
		try {
			git('rev-parse', '--verify', '--quiet', ref);
			return true;
		} catch {
			return false;
		}
	});
	return git('merge-base', 'HEAD', upstream);
}

function changedFiles(base) {
	const files = new Set([
		...gitList('diff', '--name-only', '-z', '--diff-filter=d', base),
		...gitList('ls-files', '--others', '--exclude-standard', '-z').filter(
			(file) => !isOwnersUntracked(file)
		)
	]);
	return [...files].filter((file) => existsSync(path.join(root, file))).sort();
}

function deletedFiles(base) {
	return gitList('diff', '--name-only', '-z', '--diff-filter=D', base);
}

function inPackage(files, dir) {
	return files
		.filter((file) => file.startsWith(`${dir}/`))
		.map((file) => file.slice(dir.length + 1));
}

function specsBeside(dir, files) {
	const folders = new Set(files.map((file) => path.posix.dirname(file)));
	return [...folders].flatMap((folder) =>
		readdirSync(path.join(root, dir, folder))
			.filter((name) => SPEC.test(name))
			.map((name) => path.posix.join(folder, name))
	);
}

function changedSteps(files, deleted, rootConfig) {
	const steps = [];
	if (files.length > 0) {
		steps.push({
			name: 'Prettier',
			cmd: 'pnpm',
			args: ['exec', 'prettier', '--check', '--ignore-unknown', ...files]
		});
	}
	for (const pkg of PACKAGES) {
		const own = inPackage(files, pkg.dir);
		const upstream = consumesChange(pkg, [...files, ...deleted]);
		if (own.length === 0 && inPackage(deleted, pkg.dir).length === 0 && !rootConfig && !upstream)
			continue;
		const label = (name) => `${name} (${pkg.dir})`;
		const linted = own.filter((file) => LINTED.test(file));
		const styled = own.filter((file) => file.startsWith('src/') && STYLED.test(file));
		const tested = related
			? own.filter((file) => TESTED.test(file))
			: specsBeside(
					pkg.dir,
					own.filter((file) => TESTED.test(file))
				);
		if (linted.length > 0)
			steps.push({
				name: label('ESLint'),
				cwd: pkg.dir,
				cmd: 'pnpm',
				args: ['exec', 'eslint', ...linted]
			});
		if (styled.length > 0) {
			steps.push({
				name: label('Stylelint'),
				cwd: pkg.dir,
				cmd: 'pnpm',
				args: ['exec', 'stylelint', '--config', '../../stylelint.config.js', ...styled]
			});
		}
		steps.push(...packageChecks(pkg, label));
		if (rootConfig && own.length === 0) {
			steps.push({ name: label('Lint'), cwd: pkg.dir, cmd: 'pnpm', args: ['lint'] });
		}
		if (tested.length > 0) {
			steps.push({
				name: label(related ? 'Vitest, related specs' : 'Vitest, specs beside the changes'),
				cwd: pkg.dir,
				cmd: 'pnpm',
				args: [
					'exec',
					'vitest',
					...(related ? ['related', '--run'] : ['run']),
					'--maxWorkers=2',
					...tested
				]
			});
		}
	}
	return steps;
}

function packageChecks(pkg, label) {
	const steps = [];
	if (pkg.limits)
		steps.push({
			name: label('Size limits and layout'),
			cwd: pkg.dir,
			cmd: 'node',
			args: ['../../lint/check-limits.js', ...pkg.limits]
		});
	if (pkg.dependencies)
		steps.push({ name: label('Dependencies'), cwd: pkg.dir, cmd: 'pnpm', args: ['lint:deps'] });
	steps.push({ name: label('Type check'), cwd: pkg.dir, cmd: 'pnpm', args: ['check'] });
	return steps;
}

function allSteps() {
	const steps = [
		{
			name: 'Prettier (Markdown, lint/)',
			cmd: 'pnpm',
			args: ['exec', 'prettier', '--check', '**/*.md', 'lint/**']
		}
	];
	for (const pkg of PACKAGES) {
		const label = (name) => `${name} (${pkg.dir})`;
		steps.push({ name: label('Lint'), cwd: pkg.dir, cmd: 'pnpm', args: ['lint'] });
		steps.push({ name: label('Type check'), cwd: pkg.dir, cmd: 'pnpm', args: ['check'] });
		steps.push({
			name: label('Vitest'),
			cwd: pkg.dir,
			cmd: 'pnpm',
			args: ['exec', 'vitest', 'run', '--maxWorkers=2']
		});
	}
	return steps;
}

function repositorySteps(files, branch) {
	const steps = [];
	if (
		all ||
		files.some((file) => /^(\.github\/scripts|\.claude\/hooks|tools)\/.*\.mjs$/.test(file))
	) {
		steps.push({
			name: 'Workflow script, hook and tool tests',
			cmd: 'node',
			args: [
				'--test',
				'.github/scripts/**/*.test.mjs',
				'.claude/hooks/*.test.mjs',
				'tools/**/*.test.mjs'
			]
		});
	}
	if (all || files.some((file) => file.endsWith('.md'))) {
		steps.push({
			name: 'Docs links and ADR index',
			cmd: 'node',
			args: ['.github/scripts/check-docs.mjs']
		});
	}
	if (!all && touchesAlbums(files)) {
		steps.push({
			name: 'Albums and their schema',
			cwd: 'apps/web',
			cmd: 'pnpm',
			args: ['exec', 'vitest', 'run', '--project', 'server', '--maxWorkers=2', 'src/lib/albums']
		});
	}
	if (all || files.some((file) => file.startsWith('supabase/migrations/'))) {
		steps.push({
			name: 'Migration order',
			cmd: 'node',
			args: ['.github/scripts/check-migration-order.mjs'],
			env: { BASE_REF: 'develop' }
		});
	}
	const issue = ISSUE_BRANCH.exec(branch);
	if (issue) {
		steps.push({
			name: 'Branch name and commit subjects',
			cmd: 'node',
			args: ['.github/scripts/check-pull-request.mjs'],
			env: { PR_TITLE: `chore: ATL-${issue[2]} - verify`, HEAD_REF: branch, BASE_REF: 'develop' }
		});
	}
	return steps;
}

function slug(name) {
	return name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

function run(step, index, env) {
	const log = path.join(logDir, `${String(index + 1).padStart(2, '0')}-${slug(step.name)}.log`);
	const fd = openSync(log, 'w');
	const started = Date.now();
	if (process.stdout.isTTY) process.stdout.write(`… ${step.name}`);
	const result = spawnSync(step.cmd, step.args, {
		cwd: path.join(root, step.cwd ?? '.'),
		env: { ...env, ...step.env },
		stdio: ['ignore', fd, fd]
	});
	closeSync(fd);
	const seconds = ((Date.now() - started) / 1000).toFixed(0);
	const passed = result.status === 0;
	if (process.stdout.isTTY) process.stdout.write('\x1b[2K\r');
	console.log(`${passed ? '✓' : '✗'} ${step.name} (${seconds} s)`);
	return { ...step, passed, log, status: result.status ?? result.signal };
}

function tail(file, count) {
	return readFileSync(file, 'utf8').trimEnd().split('\n').slice(-count).join('\n');
}

function main() {
	const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
	const base = all ? null : baseRef();
	const files = all ? [] : changedFiles(base);
	const deleted = all ? [] : deletedFiles(base);
	const rootConfig = touchesRootConfig([...files, ...deleted]);
	const steps = [
		...(all ? allSteps() : changedSteps(files, deleted, rootConfig)),
		...repositorySteps([...files, ...deleted], branch)
	];
	const { env, note } = nodeEnv(root);

	rmSync(logDir, { recursive: true, force: true });
	mkdirSync(logDir, { recursive: true });

	console.log(
		all
			? `Verifying everything on ${branch}, ${note}`
			: `Verifying ${files.length} changed and ${deleted.length} deleted files on ${branch} against ${base.slice(0, 8)}, ${note}`
	);
	const results = steps.map((step, index) => run(step, index, env));
	const failed = results.filter((result) => !result.passed);
	for (const result of failed) {
		console.log(
			`\n✗ ${result.name} exited with ${result.status}. Log: ${path.relative(root, result.log)}\n${tail(result.log, 25)}`
		);
	}
	console.log(`\n${summary(results, files, all)}`);
	if (failed.length > 0) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();

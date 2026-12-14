import assert from 'node:assert';
import { execFileSync, spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const fixtures = fileURLToPath(new URL('./fixtures/', import.meta.url));
const bin = (name) => fileURLToPath(new URL(`../node_modules/.bin/${name}`, import.meta.url));
const run = (name, args) => spawnSync(bin(name), args, { cwd: fixtures, encoding: 'utf8' });

describe('package exports', () => {
	it('resolves each config through the published export paths', async () => {
		const oxfmt = (await import('@harperfast/code-guidelines/oxfmt')).default;
		const oxlint = (await import('@harperfast/code-guidelines/oxlint')).default;
		assert.strictEqual(oxfmt.printWidth, 120);
		assert.strictEqual(oxlint.options.typeAware, true);
	});

	it('publishes every file the exports name', () => {
		const [pack] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json'], { cwd: root, encoding: 'utf8' }));
		const files = pack.files.map((f) => f.path);
		for (const file of ['oxfmt.js', 'oxfmt.d.ts', 'oxlint.js', 'oxlint.d.ts', 'tsconfig.node.json']) {
			assert.ok(files.includes(file), `${file} is missing from the package`);
		}
	});
});

describe('oxlint config', () => {
	const { stdout, status } = run('oxlint', ['-c', 'consumer.oxlint.config.ts', '--type-check', 'src/lint.ts']);

	it('fails on lint errors', () => {
		assert.notStrictEqual(status, 0);
		assert.match(stdout, /no-unused-vars/);
	});

	it('runs type-aware rules by default', () => {
		assert.match(stdout, /no-floating-promises/);
	});

	it('reports type errors when type checking is on', () => {
		assert.match(stdout, /TS2322/);
	});
});

describe('oxfmt config', () => {
	it('formats with tabs, single quotes, and consistent quote props', () => {
		const result = spawnSync(
			bin('oxfmt'),
			['-c', 'consumer.oxfmt.config.ts', '--stdin-filepath', 'src/unformatted.ts'],
			{
				cwd: fixtures,
				encoding: 'utf8',
				input: "export const greeting = { 'hello-world': 'Hello, world', other: \"value\" }\n",
			}
		);
		assert.strictEqual(result.status, 0, result.stderr);
		assert.strictEqual(result.stdout, "export const greeting = { 'hello-world': 'Hello, world', 'other': 'value' };\n");
	});
});

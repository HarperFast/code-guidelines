/**
 * Harper's shared oxlint configuration.
 * @see https://oxc.rs/docs/guide/usage/linter/config.html
 * @type {import('./oxlint.d.ts').default}
 */
const config = {
	plugins: ['typescript', 'unicorn', 'import', 'oxc'],
	categories: {
		correctness: 'error',
	},
	env: {
		node: true,
		es2024: true,
	},
	rules: {
		// node:test's describe, it, and test return promises the runner tracks, so they need no await.
		'typescript/no-floating-promises': [
			'error',
			{
				allowForKnownSafeCalls: [{ from: 'package', package: 'node:test', name: ['describe', 'it', 'suite', 'test'] }],
			},
		],
	},
	options: {
		// Type-aware rules, such as no-floating-promises, run on TypeScript 7 through oxlint-tsgolint.
		// Type checking stays opt-in: add `typeCheck: true` here, or pass `--type-check`.
		typeAware: true,
	},
};

export default config;

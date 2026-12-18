/**
 * Harper's shared oxfmt configuration.
 * @see https://oxc.rs/docs/guide/usage/formatter/config-file-reference.html
 * @type {import('./oxfmt.d.ts').default}
 */
const config = {
	printWidth: 120,
	useTabs: true,
	singleQuote: true,
	semi: true,
	trailingComma: 'es5',
	quoteProps: 'consistent',
	endOfLine: 'lf',
	insertFinalNewline: true,
	sortPackageJson: false,
};

export default config;

# @harperfast/code-guidelines

Shared formatting, linting, and TypeScript configurations for Harper repositories. Formatting and linting use [Oxc](https://oxc.rs): [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) and [oxlint](https://oxc.rs/docs/guide/usage/linter.html).

Version 1.0 replaced ESLint and Prettier with Oxc. Repositories that still use the ESLint or Prettier configurations can stay on 0.1.x until they switch.

## Quick start

1. Install the package with Oxc:

   ```bash
   npm i --save-dev @harperfast/code-guidelines oxfmt oxlint oxlint-tsgolint
   ```

2. Create `oxfmt.config.ts`:

   ```ts
   import harper from '@harperfast/code-guidelines/oxfmt';

   export default harper;
   ```

3. Create `oxlint.config.ts`:

   ```ts
   import { defineConfig } from 'oxlint';
   import harper from '@harperfast/code-guidelines/oxlint';

   export default defineConfig({ extends: [harper] });
   ```

4. Add scripts to `package.json`:

   ```json
   {
   	"scripts": {
   		"format": "oxfmt",
   		"format:check": "oxfmt --check",
   		"lint": "oxlint"
   	}
   }
   ```

TypeScript config files need Node.js 22.18 or later, or 24 or later. Both tools respect `.gitignore`.

## Formatting

The oxfmt configuration uses tabs, single quotes, semicolons, a print width of 120, and `es5` trailing commas. Import and `package.json` sorting are off.

To change an option, spread the shared configuration and override it:

```ts
import harper from '@harperfast/code-guidelines/oxfmt';

export default { ...harper, printWidth: 100 };
```

## Linting

The oxlint configuration enables the `typescript`, `unicorn`, `import`, and `oxc` plugins, reports the `correctness` category as errors, and turns on [type-aware linting](https://oxc.rs/docs/guide/usage/linter/type-aware.html). `no-floating-promises` allows `node:test`'s `describe`, `it`, `suite`, and `test` calls without `await`.

Add or override rules in your own configuration:

```ts
import { defineConfig } from 'oxlint';
import harper from '@harperfast/code-guidelines/oxlint';

export default defineConfig({
	extends: [harper],
	rules: {
		'no-console': 'error',
	},
});
```

## Type checking

Type-aware rules, such as `no-floating-promises`, need type information. oxlint gets it from `oxlint-tsgolint`, which runs TypeScript 7. You don't need to install TypeScript for these rules, but your `tsconfig.json` must follow TypeScript 7's rules (for example, no `baseUrl`).

oxlint can also report TypeScript errors in the files it lints. Turn it on with `--type-check`, or in your configuration:

```ts
export default defineConfig({ extends: [harper], options: { typeCheck: true } });
```

oxlint only checks the files it lints. To check a whole project, or to emit JavaScript, use `tsc`.

## TypeScript configuration

TypeScript configurations are available for the `extends` property of your `tsconfig.json`:

```json
{
	"extends": "@harperfast/code-guidelines/tsconfig.node.json",
	"compilerOptions": {}
}
```

- `tsconfig.node.json`: Node.js 20 or later, with Node.js type stripping. Based on [tsconfig bases](https://github.com/tsconfig/bases).

To add a configuration, create a `tsconfig.<name>.json` file, add it to `files` and `exports` in `package.json`, and list it above.

## Development

```bash
npm ci
npm run check   # format check, lint, and tests
npm run format  # format everything
```

The package checks itself with its own configurations. The tests in `test/` load each configuration the way a consuming repository does, through the published export paths.

## Releasing

Every merge to `main` publishes to npm through the [release workflow](.github/workflows/release.yaml), using npm trusted publishing. If the `package.json` version is already on npm, the workflow increments its last number (the patch, or the `N` of `-next.N`) and commits that to `main`, so a prerelease line continues until a PR sets a release version. Otherwise it publishes the version as-is, so a PR chooses a minor, major or `-next.N` prerelease by setting `version` itself. Prereleases go to the `next` dist-tag. If a release run fails, re-run it: the re-run resumes the same version.

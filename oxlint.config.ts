import { defineConfig } from 'oxlint';
import harper from './oxlint.js';

export default defineConfig({ extends: [harper], ignorePatterns: ['test/fixtures/**'] });

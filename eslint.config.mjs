import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs['flat/recommended'],
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,astro}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    // .claude/ and .codex/ hold local AI agent homes and worktrees: gitignored, never site code.
    ignores: [
      'dist/**',
      '.astro/**',
      'node_modules/**',
      '.claude/**',
      '.codex/**',
    ],
  },
);

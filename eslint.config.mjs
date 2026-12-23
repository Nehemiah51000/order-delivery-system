// @ts-check
/**
 * ESLint flat config. Enforces the rulebook: no unhandled promises, no console,
 * no environment reads outside lib/env.ts, and no provider imports outside lib/adapters.
 */
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  { ignores: ['.next/**', 'out/**', 'coverage/**', 'node_modules/**'] },

  // Start from the strict, type-aware TypeScript rules.
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ['eslint.config.mjs'],
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  {
    rules: {
      // Rulebook 10: no unhandled promises, no empty catch blocks.
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      'no-empty': ['error', { allowEmptyCatch: false }],

      // Rulebook 10: use the logger, never the console.
      'no-console': 'error',

      // Rulebook 2: no `any`.
      '@typescript-eslint/no-explicit-any': 'error',

      // Rulebook 4: only lib/env.ts reads process.env.
      'no-restricted-properties': [
        'error',
        {
          object: 'process',
          property: 'env',
          message: 'Read configuration from lib/env.ts, not process.env.',
        },
      ],
    },
  },

  {
    // lib/env.ts is the one place allowed to read process.env, and lib/logger.ts the one place for console.
    files: ['lib/env.ts'],
    rules: { 'no-restricted-properties': 'off' },
  },
  {
    files: ['lib/logger.ts'],
    rules: { 'no-console': 'off' },
  },

  {
    // Rulebook 4: components never call a provider directly.
    // Provider SDKs are imported only inside lib/adapters/.
    files: [
      'components/**',
      'app/**',
      'hooks/**',
      'stores/**',
      'features/**/components/**',
      'features/**/hooks/**',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@supabase/*'],
              message: 'Use a service, which calls an adapter in lib/adapters/.',
            },
            {
              group: ['paystack*', '**/paystack*'],
              message: 'Payments go through lib/adapters/ and services/.',
            },
          ],
        },
      ],
    },
  },
  {
    // Plain JavaScript files (config files) are not part of the TypeScript project,
    // so type-aware rules cannot run on them. Turn those rules off for JS only.
    files: ['**/*.{js,mjs,cjs}'],
    extends: [tseslint.configs.disableTypeChecked],
  },
  // Prettier last, so formatting rules never fight the lint rules.
  prettier,
);

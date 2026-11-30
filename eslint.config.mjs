import rules from '@shelf/eslint-config/typescript.js';

export default [
  ...rules,
  {
    ignores: [
      '.serverless/',
      'coverage/**',
      'lib/**',
      'renovate.json',
      'tsconfig.json',
      '.pnpm-store/',
    ],
  },
  {
    files: ['jest-postgres-config.cjs', 'jest-preset.cjs', 'src/config.ts'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
];

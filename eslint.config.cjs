const pluginQuery = require('@tanstack/eslint-plugin-query');
const pluginTs = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const pluginImport = require('eslint-plugin-import');
const pluginPrettier = require('eslint-plugin-prettier');
const pluginReact = require('eslint-plugin-react');
const pluginReactHooks = require('eslint-plugin-react-hooks');
const pluginReactNative = require('eslint-plugin-react-native');

module.exports = [
  ...pluginQuery.configs['flat/recommended'],
  {
    files: ['src/library/query/**/*.{ts,tsx}'],
    rules: {
      '@tanstack/query/exhaustive-deps': 'off',
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@tanstack/query/prefer-query-options': 'error',
    },
  },
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    ignores: [
      'src/library/database/firestoreDatabase.ts',
      'src/library/auth/firebaseAuthClient.ts',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@react-native-firebase/*'],
              message:
                'Only firestoreDatabase.ts and firebaseAuthClient.ts may import Firebase. Use database or authClient.',
            },
          ],
        },
      ],
    },
  },
  {
    ignores: [
      'commitlint.config.js',
      'node_modules/**',
      'dist/**',
      'scripts/**',
      'plugins/**',
      '.git/**',
      'README.MD',
    ],
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
        project: './tsconfig.json',
      },
      globals: {
        browser: true,
        node: true,
        es2022: true,
        'react-native/react-native': true,
      },
    },
    plugins: {
      '@typescript-eslint': pluginTs,
      react: pluginReact,
      'react-hooks': pluginReactHooks,
      'react-native': pluginReactNative,
      import: pluginImport,
      prettier: pluginPrettier,
    },
    rules: {
      'prettier/prettier': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'react/react-in-jsx-scope': 'off',
      'react-native/no-raw-text': 'off',
      'import/no-cycle': ['error', { ignoreExternal: true }],
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: './src/library',
              from: ['./src/features', './app', './src/development'],
              message: 'Library imports neither features nor routes.',
            },
            {
              target: './src/library/!(navigation)/**/*',
              from: './src/mocks',
              message: 'Only app and development start the mocks.',
            },
            {
              target: './src/features',
              from: ['./app', './src/development'],
              message: 'Features import library only.',
            },
            ...['onboarding', 'account', 'house', 'groceries', 'notes', 'money'].map(feature => ({
              target: `./src/features/${feature}`,
              from: './src/features',
              except: [`./${feature}`],
              message: 'Features do not import each other. Only home puts them together.',
            })),
            {
              target: './src/features/home',
              from: ['./src/features/onboarding', './src/features/account'],
              message: 'Home may import groceries, notes, money and house only.',
            },
            {
              target: './src/features',
              from: './src/features/home',
              except: ['../home'],
              message: 'Nothing imports home.',
            },
            {
              target: ['./src', './app'],
              from: './design',
              message: 'design/ is reference only.',
            },
          ],
        },
      ],
      'import/order': [
        'warn',
        {
          groups: [['builtin', 'external'], 'internal', ['parent', 'sibling', 'index']],
          pathGroups: [
            {
              pattern: 'react+(|-native)',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '@/**',
              group: 'internal',
              position: 'after',
            },
          ],
          pathGroupsExcludedImportTypes: ['react'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
    },
    settings: {
      react: { version: 'detect' },
      'import/resolver': {
        node: { extensions: ['.js', '.jsx', '.ts', '.tsx'] },
        typescript: {},
      },
    },
  },
];

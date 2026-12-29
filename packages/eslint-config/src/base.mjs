// @ts-check
import stylistic from '@stylistic/eslint-plugin';
import antfu from 'eslint-plugin-antfu';
import importX from 'eslint-plugin-import-x';
import perfectionist from 'eslint-plugin-perfectionist';
import unicorn from 'eslint-plugin-unicorn';

/**
 * Code style rules for any JS/TS code, regardless of the framework.
 * @returns {import('eslint').Linter.Config[]}
 */
export function base() {
  return [
    {
      name: 'repo/stylistic',
      plugins: { '@stylistic': stylistic },
      rules: {
        '@stylistic/arrow-parens': ['error', 'as-needed'],
        '@stylistic/arrow-spacing': ['error', { after: true, before: true }],
        '@stylistic/block-spacing': ['error', 'always'],
        '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: false }],
        '@stylistic/comma-dangle': ['error', 'always-multiline'],
        '@stylistic/comma-spacing': ['error', { after: true, before: false }],
        '@stylistic/comma-style': ['error', 'last'],
        '@stylistic/computed-property-spacing': ['error', 'never'],
        '@stylistic/curly-newline': ['error', 'always'],
        '@stylistic/dot-location': ['error', 'property'],
        '@stylistic/eol-last': ['error', 'always'],
        '@stylistic/function-call-spacing': ['error', 'never'],
        '@stylistic/generator-star-spacing': ['error', { after: true, before: false }],
        '@stylistic/implicit-arrow-linebreak': ['error', 'beside'],
        '@stylistic/indent': ['error', 2],
        '@stylistic/indent-binary-ops': ['error', 2],
        '@stylistic/key-spacing': ['error', { afterColon: true, beforeColon: false, mode: 'strict' }],
        '@stylistic/keyword-spacing': ['error', { after: true, before: true }],
        '@stylistic/line-comment-position': ['error', { position: 'above' }],
        '@stylistic/linebreak-style': ['error', 'unix'],
        '@stylistic/lines-between-class-members': ['error', {
          enforce: [
            { blankLine: 'always', next: 'method', prev: 'field' },
            { blankLine: 'always', next: 'method', prev: 'method' },
          ],
        }],
        // Items inside any brackets are either all on one line or each on its own line. By default
        // `{ a }` is padded with spaces, other brackets are not.
        '@stylistic/list-style': ['error', { empty: 'never' }],
        '@stylistic/max-len': ['warn', {
          code: 100,
          ignoreComments: true,
          ignoreRegExpLiterals: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreTrailingComments: true,
          ignoreUrls: true,
          tabWidth: 2,
        }],
        '@stylistic/max-statements-per-line': ['error', { max: 1 }],
        '@stylistic/member-delimiter-style': ['error', {
          multiline: {
            delimiter: 'semi',
            requireLast: true,
          },
          multilineDetection: 'brackets',
          singleline: {
            delimiter: 'semi',
            requireLast: false,
          },
        }],
        '@stylistic/multiline-ternary': ['error', 'always-multiline'],
        '@stylistic/new-parens': ['error', 'always'],
        '@stylistic/newline-per-chained-call': 'off',
        '@stylistic/no-confusing-arrow': 'error',
        '@stylistic/no-extra-parens': 'off',
        '@stylistic/no-extra-semi': 'error',
        '@stylistic/no-floating-decimal': 'error',
        '@stylistic/no-mixed-operators': 'error',
        '@stylistic/no-mixed-spaces-and-tabs': 'error',
        '@stylistic/no-multi-spaces': 'error',
        '@stylistic/no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 1 }],
        '@stylistic/no-tabs': 'error',
        '@stylistic/no-trailing-spaces': 'error',
        '@stylistic/no-whitespace-before-property': 'error',
        '@stylistic/nonblock-statement-body-position': ['error', 'beside'],
        '@stylistic/one-var-declaration-per-line': ['error', 'always'],
        '@stylistic/operator-linebreak': ['error', 'before', {
          overrides: {
            '=': 'after',
          },
        }],
        '@stylistic/padded-blocks': ['error', 'never'],
        '@stylistic/padding-line-between-statements': [
          'error',
          { blankLine: 'always', next: '*', prev: 'directive' },
          { blankLine: 'any', next: 'directive', prev: 'directive' },
          { blankLine: 'never', next: '*', prev: ['case', 'default'] },
        ],
        '@stylistic/quote-props': ['error', 'as-needed'],
        '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
        '@stylistic/rest-spread-spacing': ['error', 'never'],
        '@stylistic/semi': ['error', 'always'],
        '@stylistic/semi-spacing': ['error', { after: true, before: false }],
        '@stylistic/semi-style': ['error', 'last'],
        '@stylistic/space-before-blocks': ['error', 'always'],
        '@stylistic/space-before-function-paren': ['error', {
          anonymous: 'never',
          asyncArrow: 'always',
          named: 'never',
        }],
        '@stylistic/space-in-parens': ['error', 'never'],
        '@stylistic/space-infix-ops': 'error',
        '@stylistic/space-unary-ops': ['error', { nonwords: false, words: true }],
        '@stylistic/spaced-comment': ['error', 'always', {
          markers: ['#region', '#endregion'],
        }],
        '@stylistic/switch-colon-spacing': ['error', { after: true, before: false }],
        '@stylistic/template-curly-spacing': ['error', 'never'],
        '@stylistic/template-tag-spacing': ['error', 'never'],
        '@stylistic/type-annotation-spacing': 'error',
        '@stylistic/type-generic-spacing': 'error',
        '@stylistic/type-named-tuple-spacing': 'error',
        '@stylistic/wrap-iife': ['error', 'inside'],
        '@stylistic/yield-star-spacing': ['error', { after: true, before: false }],
      },
    },
    {
      name: 'repo/chaining',
      plugins: { antfu },
      rules: {
        // A call chain is either on one line or has every call on its own line, never a mix.
        // `@stylistic/newline-per-chained-call` can't do this: it only limits calls per line.
        'antfu/consistent-chaining': 'error',
      },
    },
    {
      name: 'repo/import',
      // Nuxt registers this same plugin as `import`. A prefix of our own avoids both depending on
      // that and clashing with it: ESLint forbids registering two plugin instances under one name.
      plugins: { 'import-x': importX, unicorn },
      rules: {
        'import-x/no-empty-named-blocks': 'error',
        'import-x/no-relative-packages': 'error',
        'import-x/no-useless-path-segments': 'error',
        'import-x/order': ['error', {
          alphabetize: {
            caseInsensitive: false,
            order: 'asc',
          },
          groups: [
            ['builtin', 'external'],
            'internal',
            'unknown',
            ['parent', 'sibling', 'index'],
            ['object'],
          ],
          'newlines-between': 'always-and-inside-groups',
          pathGroups: [{ group: 'internal', pattern: '{@,~,#}/**', position: 'after' }],
        }],
        // import-x has no `enforce-node-protocol-usage`.
        'unicorn/prefer-node-protocol': 'error',
      },
    },
    {
      name: 'repo/sort-objects',
      plugins: { perfectionist },
      rules: {
        // Object keys go in alphabetical order. A blank line starts a new group sorted on its own,
        // so keys can still be grouped by meaning. Comments move together with their keys.
        'perfectionist/sort-objects': ['error', {
          partitionByNewLine: true,
          type: 'alphabetical',
        }],
      },
    },
  ];
}

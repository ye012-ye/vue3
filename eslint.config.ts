import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import css from '@eslint/css'
import { defineConfig } from 'eslint/config'

const vueFiles = ['**/*.vue']
const tsFiles = ['**/*.{ts,mts,cts,tsx,vue}']
const jsFiles = ['**/*.{js,mjs,cjs,ts,mts,cts,tsx}']
const cssFiles = ['**/*.css']

const commonRules = {
  curly: ['error', 'multi-line'],
  eqeqeq: ['error', 'always', { null: 'ignore' }],
  'no-alert': 'warn',
  'no-console': ['warn', { allow: ['warn', 'error'] }],
  'no-debugger': 'warn',
  'no-duplicate-imports': 'error',
  'no-else-return': ['warn', { allowElseIf: true }],
  'no-var': 'error',
  'object-shorthand': ['warn', 'always'],
  'prefer-const': 'error',
  'prefer-template': 'warn',
  'sort-imports': [
    'warn',
    {
      ignoreCase: true,
      ignoreDeclarationSort: true,
      ignoreMemberSort: false,
    },
  ],
}

const tsRules = {
  '@typescript-eslint/consistent-type-imports': [
    'warn',
    { prefer: 'type-imports' },
  ],
  '@typescript-eslint/no-explicit-any': 'warn',
  '@typescript-eslint/no-non-null-assertion': 'warn',
  '@typescript-eslint/no-unused-vars': [
    'warn',
    {
      argsIgnorePattern: '^_',
      caughtErrorsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
    },
  ],
}

const vueRules = {
  'vue/attributes-order': 'warn',
  'vue/block-order': ['warn', { order: ['script', 'template', 'style'] }],
  'vue/component-name-in-template-casing': ['warn', 'PascalCase'],
  'vue/html-self-closing': [
    'warn',
    {
      html: {
        component: 'always',
        normal: 'never',
        void: 'always',
      },
      math: 'always',
      svg: 'always',
    },
  ],
  'vue/multi-word-component-names': 'off',
  'vue/no-mutating-props': 'error',
  'vue/no-v-html': 'warn',
  'vue/valid-template-root': 'warn',
}

const cssRules = {
  'css/no-duplicate-imports': 'error',
  'css/no-empty-blocks': 'error',
  'css/no-important': 'warn',
  'css/use-baseline': 'warn',
}

export default defineConfig([
  { ignores: ['dist/**'] },
  {
    files: jsFiles,
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
    rules: commonRules,
  },
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: config.files ?? tsFiles,
  })),
  { files: tsFiles, rules: tsRules },
  ...pluginVue.configs['flat/essential'].map((config) => ({
    ...config,
    files: config.files ?? vueFiles,
  })),
  {
    files: vueFiles,
    languageOptions: { parserOptions: { parser: tseslint.parser } },
    rules: vueRules,
  },
  {
    files: cssFiles,
    plugins: { css },
    language: 'css/css',
    extends: ['css/recommended'],
    rules: cssRules,
  },
])

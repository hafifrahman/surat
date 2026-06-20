import js from '@eslint/js'
import eslintPluginBetterTailwindcss from 'eslint-plugin-better-tailwindcss'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  js.configs.recommended,
  tseslint.configs.recommended,
  globalIgnores(['build/**', 'dist/**', 'vendor/**']),
  {
    ...react.configs.flat.recommended,
    ...react.configs.flat['jsx-runtime'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'better-tailwindcss': eslintPluginBetterTailwindcss,
    },
    settings: {
      'better-tailwindcss': {
        entryPoint: './resources/css/app.css',
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...eslintPluginBetterTailwindcss.configs['recommended-warn'].rules,
      'better-tailwindcss/enforce-consistent-line-wrapping': 'off',
      'better-tailwindcss/no-unknown-classes': [
        'warn',
        {
          ignore: ['tooltip', 'tooltip-arrow'],
        },
      ],
    },
  },
  {
    files: ['resources/js/lib/*', 'resources/js/components/ui/**/*'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
])
